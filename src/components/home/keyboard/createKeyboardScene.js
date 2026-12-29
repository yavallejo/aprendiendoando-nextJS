import {
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Euler,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import { KEYS, TOPIC_KEYS, WINDOW_SLOTS } from './layout'
import { caseGeometry, keycapGeometry } from './keycapGeometry'
import { createLabelAtlas } from './labelAtlas'

const PALETTES = {
  light: { cap: '#F7FAFB', mod: '#B9CCD5', amber: '#FCBF49', case: '#8FA9B5', label: '#0A2233', onAmber: '#0A2233', button: '#6F93A6', sun: '#FFFFFF', sky: '#FFFFFF', ground: '#B9CCD5' },
  dark: { cap: '#2A566E', mod: '#19486A', amber: '#FCBF49', case: '#11395A', label: '#EAF2F5', onAmber: '#0A2233', button: '#4E7F99', sun: '#E2F1FF', sky: '#C4E4FA', ground: '#2A5C7A' },
}

const FOV = 28
const TAN = Math.tan((FOV / 2) * (Math.PI / 180))
const PRESS_DEPTH = 0.28
const MIN_HOLD = 0.09

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

export function createKeyboardScene(canvas, { theme, mobile, onTopic, onPress, onFirstFrame, onContextLost }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)
  renderer.shadowMap.enabled = !mobile
  renderer.shadowMap.type = PCFShadowMap

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 5, 200)
  const board = new Group()
  scene.add(board)

  const hemisphere = new HemisphereLight()
  const sun = new DirectionalLight(0xffffff)
  if (!mobile) {
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 45 })
    sun.shadow.bias = -0.0004
    sun.shadow.normalBias = 0.02
  }
  const rim = new DirectionalLight('#FCBF49', 0)
  rim.position.set(10, 3, -7)
  scene.add(hemisphere, sun, rim)

  // Meshes
  const capMaterial = new MeshStandardMaterial({ roughness: 0.55, metalness: 0 })
  // Amber keys skip the lights, so their tops are exactly the brand colour in every theme and pose.
  capMaterial.onBeforeCompile = (shader) => {
    shader.vertexShader = `attribute float aAmber;\nvarying float vAmber;\nvarying float vShade;\n${shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      '#include <beginnormal_vertex>\nvAmber = aAmber;\nvShade = mix(0.4, 1.0, smoothstep(0.2, 0.97, objectNormal.y)) + 0.07 * objectNormal.x;',
    )}`
    shader.fragmentShader = `varying float vAmber;\nvarying float vShade;\n${shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight = mix(outgoingLight, diffuseColor.rgb * vShade, vAmber);\n#include <opaque_fragment>',
    )}`
  }
  const geometries = []
  const widths = [...new Set(KEYS.map((key) => key.w))]
  const capMeshes = widths.map((width) => {
    const geometry = keycapGeometry(width)
    geometries.push(geometry)
    const sized = KEYS.filter((key) => key.w === width)
    const amber = Float32Array.from(sized, (key) => (key.kind === 'topic' || key.kind === 'space' ? 1 : 0))
    geometry.setAttribute('aAmber', new InstancedBufferAttribute(amber, 1))
    const mesh = new InstancedMesh(geometry, capMaterial, sized.length)
    mesh.castShadow = mesh.receiveShadow = !mobile
    mesh.frustumCulled = false
    board.add(mesh)
    return mesh
  })
  const used = widths.map(() => 0)

  const keys = KEYS.map((key, i) => {
    const width = widths.indexOf(key.w)
    return {
      ...key,
      i,
      slot: WINDOW_SLOTS[i],
      mesh: capMeshes[width],
      index: used[width]++,
      px: key.x,
      py: 0,
      pz: key.z,
      t: 0,
      press: 0,
      velocity: 0,
      held: false,
      heldFor: 0,
      released: false,
      near: 0,
      rise: 0,
    }
  })
  const byId = new Map(keys.map((key) => [key.id, key]))
  const space = byId.get('Space')

  const fontFamily = getComputedStyle(canvas).getPropertyValue('--font-rethink-sans').trim() || "'Rethink Sans'"
  const atlas = createLabelAtlas(keys.map((key) => key.label), fontFamily)
  atlas.texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
  const labelGeometry = new PlaneGeometry(0.62, 0.62).rotateX(-Math.PI / 2)
  const cells = new Float32Array(keys.flatMap((key) => [key.i % 8, 7 - Math.floor(key.i / 8)]))
  labelGeometry.setAttribute('aCell', new InstancedBufferAttribute(cells, 2))
  geometries.push(labelGeometry)
  const labelMaterial = new MeshBasicMaterial({ map: atlas.texture, transparent: true, depthWrite: false })
  labelMaterial.onBeforeCompile = (shader) => {
    shader.vertexShader = `attribute vec2 aCell;\n${shader.vertexShader.replace(
      '#include <uv_vertex>',
      '#include <uv_vertex>\nvMapUv = (uv + aCell) / 8.0;',
    )}`
  }
  const labels = new InstancedMesh(labelGeometry, labelMaterial, keys.length)
  labels.frustumCulled = false
  board.add(labels)

  const shellGeometry = caseGeometry()
  geometries.push(shellGeometry)
  const caseMaterial = new MeshStandardMaterial({ roughness: 0.7, metalness: 0, transparent: true })
  const shell = new Mesh(shellGeometry, caseMaterial)
  shell.receiveShadow = !mobile
  board.add(shell)

  // State
  let width = 1
  let height = 1
  let running = true
  let disposed = false
  let fontsReady = false
  let rendered = false
  let dirty = true
  let frame = 0
  let last = 0
  let clock = 0
  let dark = theme === 'dark' ? 1 : 0
  let darkTarget = dark
  let morph = 0
  let morphTarget = 0
  let topic = 'g'
  let blink = -1 // seconds since the window formed; -1 while it has not
  let introAt = null
  let introStep = 0
  const introHeld = []
  const pointer = new Vector2()
  let hovering = false
  const tilt = new Vector2()
  let slow = { time: 0, frames: 0, done: mobile }

  // Temporaries
  const matrix = new Matrix4()
  const labelMatrix = new Matrix4()
  const position = new Vector3()
  const rotation = new Quaternion()
  const size = new Vector3()
  const xAxis = new Vector3(1, 0, 0)
  const color = new Color()
  const other = new Color()
  const lift = new Matrix4().makeTranslation(0, 0.505, 0)
  const palette = {}
  for (const name of Object.keys(PALETTES.light)) {
    palette[name] = { light: new Color(PALETTES.light[name]), dark: new Color(PALETTES.dark[name]), now: new Color() }
  }
  // Mobile turns the board less, so the crop stays inside a short canvas.
  const heroPose = new Quaternion().setFromEuler(new Euler(mobile ? 0.92 : 1, mobile ? -0.2 : -0.46, 0, 'XYZ'))
  // YXZ turns the window around the screen's vertical, so it stays level.
  const windowPose = new Quaternion().setFromEuler(new Euler(Math.PI / 2, -0.2, 0, 'YXZ'))
  const tiltQuaternion = new Quaternion()
  const tiltEuler = new Euler()

  const hero = { x: 0, y: 0, d: 40 }
  const full = { d: 40 }

  // Close-up: the left end of the case stays on canvas and the right end runs off it.
  function frameCamera() {
    const aspect = width / height
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    const wide = 11
    // Tablets give a short, very wide canvas: there the whole board fits, centred.
    const tall = mobile ? clamp(6.6 + (aspect - 1.5) * 4, 6.6, 9.4) : 9.4
    const end = mobile && aspect > 2 ? 7.75 : 2.8
    hero.d = Math.max(wide / 2 / (TAN * aspect), tall / 2 / TAN)
    full.d = Math.max(16.5 / 2 / TAN, 17.5 / 2 / (TAN * aspect))
    let left = Infinity
    let low = Infinity
    let high = -Infinity
    // Centre vertically on the part of the board that is on canvas: its left end up to the space bar.
    for (const x of [-7.75, end]) {
      for (const z of [-2.8, 2.8]) {
        for (const y of [-0.55, 0.5]) {
          position.set(x, y, z).applyQuaternion(heroPose)
          if (x < 0) left = Math.min(left, position.x + TAN * aspect * 0.96 * (hero.d - position.z))
          const projected = position.y / (hero.d - position.z)
          low = Math.min(low, projected)
          high = Math.max(high, projected)
        }
      }
    }
    hero.x = mobile ? Math.min(left, 0) : left
    hero.y = ((low + high) / 2) * hero.d
  }

  function updateColors() {
    for (const entry of Object.values(palette)) entry.now.lerpColors(entry.light, entry.dark, dark)
    hemisphere.color.copy(palette.sky.now)
    hemisphere.groundColor.copy(palette.ground.now)
    sun.color.copy(palette.sun.now)
    caseMaterial.color.copy(palette.case.now)
    for (const key of keys) {
      const amber = key.kind === 'topic' || key.kind === 'space'
      // In the window, everything but the prompt settles into the modifier colour.
      color.copy(amber ? palette.amber.now : key.kind === 'mod' ? palette.mod.now : palette.cap.now)
      if (!key.slot.prompt) color.lerp(palette.mod.now, key.t)
      if (key.slot.button) color.lerp(palette.button.now, key.t)
      // The cursor blinks by dropping to the modifier colour.
      const off = key === space && blink >= 0 && blink < 4.24 && Math.floor(blink / 0.53) % 2 === 0
      if (off) color.copy(palette.mod.now)
      key.mesh.setColorAt(key.index, color)
      other.copy(amber ? palette.onAmber.now : palette.label.now)
      if (!key.slot.prompt) other.lerp(color, key.t * 0.85)
      labels.setColorAt(key.i, other)
    }
    for (const mesh of capMeshes) mesh.instanceColor.needsUpdate = true
    labels.instanceColor.needsUpdate = true
  }

  function updateScene() {
    const e = ease(clamp(morph))
    const opening = ease(clamp(morph * 1.5))

    for (const key of keys) {
      const { slot } = key
      const t = ease(clamp(morph * 1.8 - 0.8 * slot.delay))
      key.t = t
      const arc = Math.sin(Math.PI * t)
      key.px = mix(key.x, slot.x, t)
      key.pz = mix(key.z, slot.z, t)
      key.py = arc * 1.2 - key.press + key.rise
      position.set(key.px, key.py, key.pz)
      rotation.setFromAxisAngle(xAxis, arc * 0.35)
      matrix.compose(position, rotation, size.setScalar(slot.button ? 1 - 0.3 * t : 1))
      key.mesh.setMatrixAt(key.index, matrix)
      labelMatrix.multiplyMatrices(matrix, lift)
      // The window buttons are blank.
      if (slot.button) labelMatrix.scale(size.setScalar(1 - t))
      labels.setMatrixAt(key.i, labelMatrix)
    }
    for (const mesh of capMeshes) mesh.instanceMatrix.needsUpdate = true
    labels.instanceMatrix.needsUpdate = true
    updateColors()

    const gone = clamp(morph / 0.25)
    shell.position.y = -0.6 - 3 * gone
    shell.visible = gone < 1
    caseMaterial.opacity = 1 - gone

    board.quaternion.slerpQuaternions(heroPose, windowPose, e)
    tiltQuaternion.setFromEuler(tiltEuler.set(tilt.y, tilt.x, 0))
    board.quaternion.premultiply(tiltQuaternion)
    board.updateMatrixWorld()

    camera.position.set(mix(hero.x, 0, opening), mix(hero.y, 0, opening), mix(hero.d, full.d, opening))
    camera.updateMatrixWorld()

    // Facing the camera, the caps need a more frontal key light to keep their colour.
    hemisphere.intensity = mix(1.6, 0.95, dark)
    sun.intensity = mix(2.1, 1.8, dark)
    sun.position.set(mix(-6, -5, e), mix(12, 9, e), mix(8, 13, e))
    hemisphere.position.set(0, mix(1, 0.6, e), mix(0, 0.8, e))
    rim.intensity = 0.22 * dark
  }

  function advance(dt) {
    clock += dt
    let active = false
    const settle = (value, target, rate, epsilon = 0.001) => {
      const next = value + (target - value) * (1 - Math.exp(-rate * dt))
      return Math.abs(target - next) < epsilon ? target : next
    }
    const moved = (before, after) => {
      if (before !== after) active = true
      return after
    }

    if (dark !== darkTarget) {
      const step = dt / 0.4
      dark = darkTarget > dark ? Math.min(darkTarget, dark + step) : Math.max(darkTarget, dark - step)
      active = true
    }
    morph = moved(morph, settle(morph, morphTarget, 8))
    tilt.x = moved(tilt.x, settle(tilt.x, hovering ? pointer.x * 0.06 : 0, 6, 0.0002))
    tilt.y = moved(tilt.y, settle(tilt.y, hovering ? -pointer.y * 0.06 : 0, 6, 0.0002))

    if (introAt !== null) {
      active = true
      while (introStep < TOPIC_KEYS.length && clock >= introAt + introStep * 0.12) {
        const key = byId.get(`Key${TOPIC_KEYS[introStep].toUpperCase()}`)
        if (morph < 0.05) {
          press(key.id)
          introHeld.push({ key, until: clock + 0.11 })
        }
        introStep++
      }
      while (introHeld.length && clock >= introHeld[0].until) release(introHeld.shift().key.id)
      if (introStep === TOPIC_KEYS.length && !introHeld.length) introAt = null
    }

    for (const key of keys) {
      if (key.held) {
        key.heldFor += dt
        if (key.released && key.heldFor >= MIN_HOLD) key.held = false
        active = active || key.released
      }
      const selected = key.topic === topic
      const target = key.held ? PRESS_DEPTH : Math.max(key.near, selected ? 0.14 * (1 - morph) : 0)
      if (key.press !== target || key.velocity !== 0) {
        // Small fixed steps keep the stiff spring stable on slow frames.
        const steps = Math.ceil(dt / 0.006)
        const h = dt / steps
        for (let i = 0; i < steps; i++) {
          key.velocity += (900 * (target - key.press) - 38 * key.velocity) * h
          key.press += key.velocity * h
        }
        if (Math.abs(target - key.press) < 0.0008 && Math.abs(key.velocity) < 0.02) {
          key.press = target
          key.velocity = 0
        }
        active = true
      }
      key.rise = moved(key.rise, settle(key.rise, selected ? 0.35 * clamp((morph - 0.8) / 0.2) : 0, 10))
    }
    const changed = active || dirty
    if (morph > 0.98 && blink < 0) blink = 0
    else if (morph < 0.6) blink = -1
    if (blink >= 0 && blink < 4.24) {
      const step = Math.floor(blink / 0.53)
      blink += dt
      // Stay awake to count, but only render on the steps.
      if (Math.floor(blink / 0.53) !== step) dirty = true
      active = true
    }
    return { active, changed }
  }

  function tick(now) {
    frame = 0
    if (!running || disposed || !fontsReady) return
    const elapsed = last ? (now - last) / 1000 : 0
    last = now
    const { active, changed } = advance(Math.min(elapsed, 0.05) || 1 / 60)

    if (changed) {
      dirty = false
      updateScene()
      renderer.render(scene, camera)
      if (!rendered) {
        rendered = true
        introAt = clock + 0.6
        onFirstFrame?.()
      }
    }

    // One measurement: a machine that cannot keep up gets a lower resolution for good.
    if (!slow.done && changed && elapsed > 0 && elapsed < 0.25) {
      slow.time += elapsed
      if (++slow.frames === 40) {
        if (slow.time / 40 > 0.02 && renderer.getPixelRatio() > 1.25) {
          renderer.setPixelRatio(1.25)
          renderer.setSize(width, height, false)
          dirty = true
        }
        slow.done = true
      }
    }

    if (active || dirty || introAt !== null) invalidate()
    else last = 0
  }

  function invalidate() {
    if (!frame && running && !disposed && fontsReady) frame = requestAnimationFrame(tick)
  }

  function redraw() {
    dirty = true
    invalidate()
  }

  function press(id) {
    const key = byId.get(id)
    if (!key) return
    key.held = true
    key.heldFor = 0
    key.released = false
    redraw()
  }

  function release(id) {
    const key = byId.get(id)
    if (!key?.held) return
    key.released = true
    redraw()
  }

  // Pointer: rectangles on each key's top plane, not triangles.
  const raycaster = new Raycaster()
  const inverse = new Matrix4()
  const ndc = new Vector2()
  const down = new Map()

  function localRay(event) {
    const rect = canvas.getBoundingClientRect()
    ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((event.clientY - rect.top) / rect.height) * 2)
    raycaster.setFromCamera(ndc, camera)
    return raycaster.ray.applyMatrix4(inverse.copy(board.matrixWorld).invert())
  }

  function planePoint(ray, y) {
    const distance = (y - ray.origin.y) / ray.direction.y
    return distance > 0 ? ray.at(distance, position) : null
  }

  function hit(ray) {
    let found = null
    for (const key of keys) {
      const point = planePoint(ray, key.py + 0.5)
      if (point && Math.abs(point.x - key.px) <= key.w / 2 && Math.abs(point.z - key.pz) <= 0.5) found = key
    }
    return found
  }

  function hover(ray) {
    const point = ray && morph < 0.02 ? planePoint(ray, 0.5) : null
    for (const key of keys) {
      if (!point) key.near = 0
      else {
        const dx = Math.max(0, Math.abs(point.x - key.x) - (key.w - 1) / 2)
        key.near = 0.1 * Math.max(0, 1 - Math.hypot(dx, point.z - key.z) / 1.6)
      }
    }
  }

  function onPointerMove(event) {
    const started = down.get(event.pointerId)
    if (started && Math.hypot(event.clientX - started.x, event.clientY - started.y) > 10) started.dragged = true
    if (mobile || event.pointerType === 'touch') return
    const ray = localRay(event)
    pointer.copy(ndc)
    hovering = true
    hover(ray)
    canvas.style.cursor = hit(ray)?.topic ? 'pointer' : ''
    redraw()
  }

  function onPointerLeave() {
    hovering = false
    hover(null)
    redraw()
  }

  function onPointerDown(event) {
    if (event.button !== 0 || !rendered) return
    const key = hit(localRay(event))
    if (!key) return
    const touch = event.pointerType === 'touch'
    down.set(event.pointerId, { key, x: event.clientX, y: event.clientY, touch })
    press(key.id)
    // A touch may be the start of a scroll, so it only counts when the finger lifts.
    if (touch) return
    onPress?.()
    if (key.topic) onTopic?.(key.topic)
  }

  function onPointerEnd(event) {
    const started = down.get(event.pointerId)
    if (!started) return
    down.delete(event.pointerId)
    release(started.key.id)
    if (started.touch && event.type === 'pointerup' && !started.dragged) {
      onPress?.()
      if (started.key.topic) onTopic?.(started.key.topic)
    }
  }

  function onLost() {
    onContextLost?.()
  }

  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerleave', onPointerLeave)
  canvas.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('pointerup', onPointerEnd)
  window.addEventListener('pointercancel', onPointerEnd)
  canvas.addEventListener('webglcontextlost', onLost)

  frameCamera()
  atlas.ready.then(() => {
    if (disposed) return
    fontsReady = true
    redraw()
  })

  return {
    setTheme(next) {
      darkTarget = next === 'dark' ? 1 : 0
      if (!rendered) dark = darkTarget
      redraw()
    },
    setTopic(key) {
      topic = key
      redraw()
    },
    setMorph(p) {
      if (mobile) return
      const next = clamp(p)
      if (next === morphTarget) return
      morphTarget = next
      // Opening the page part way down starts in place instead of flying there.
      if (!rendered) morph = next
      else hover(null)
      redraw()
    },
    press,
    release,
    releaseAll() {
      for (const key of keys) if (key.held) release(key.id)
    },
    setRunning(value) {
      if (running === value) return
      running = value
      last = 0
      if (running) redraw()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    },
    resize(w, h, dpr) {
      if (!w || !h) return
      width = w
      height = h
      renderer.setPixelRatio(slow.done && !mobile && renderer.getPixelRatio() === 1.25 ? Math.min(dpr, 1.25) : dpr)
      renderer.setSize(w, h, false)
      frameCamera()
      // Resizing clears the canvas, so draw in the same task to avoid a blank flash.
      if (rendered && running) {
        updateScene()
        renderer.render(scene, camera)
      }
      redraw()
    },
    dispose() {
      if (disposed) return
      disposed = true
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerEnd)
      window.removeEventListener('pointercancel', onPointerEnd)
      canvas.removeEventListener('webglcontextlost', onLost)
      for (const mesh of [...capMeshes, labels]) mesh.dispose()
      for (const geometry of geometries) geometry.dispose()
      for (const material of [capMaterial, caseMaterial, labelMaterial]) material.dispose()
      atlas.texture.dispose()
      sun.dispose()
      rim.dispose()
      renderer.dispose()
      // Frees the context now; the caller throws the canvas away.
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss()
    },
  }
}
