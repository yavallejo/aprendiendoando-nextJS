/**
 * Sipfall's own waterfall, from sipfall.com. Same shader, drawn with plain WebGL
 * because the full three.js is not needed for one triangle.
 */
const DURATION = 5

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

// Colors are in sRGB and already multiplied by their opacity
const FRAGMENT = `precision highp float;uniform vec2 res;uniform float t;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
float sheet(vec2 q){float w=ns(q*3.)*1.5;return .6*ns(vec2(q.x*9.+w,q.y*1.8-t*3.))+.28*ns(vec2(q.x*21.+w,q.y*3.2-t*4.6))+.1*ns(vec2(q.x*46.,q.y*6.-t*7.));}
vec4 over(vec4 top,vec4 bottom){return top+bottom*(1.-top.a);}
vec4 paint(vec3 color,float a){return vec4(color*a,a);}
void main(){vec2 p=gl_FragCoord.xy/res;p.y=1.-p.y;vec2 q=vec2(p.x*res.x/res.y,p.y);
 float head=-.35+1.8*pow(clamp(t/1.7,0.,1.),1.5),tail=-.35+1.8*pow(clamp((t-3.)/1.9,0.,1.),1.5);
 float e=fbm(vec2(q.x*5.,t*.7))*.34+ns(vec2(q.x*26.,t*2.))*.06-.2,e2=fbm(vec2(q.x*7.+9.,t*.6))*.4-.2;
 float a=head+e-p.y,b=p.y-tail-e2;float m=smoothstep(0.,.012,a)*smoothstep(0.,.05,b);
 float d=.004;float h=sheet(q);vec2 n=vec2(sheet(q+vec2(d,0))-h,sheet(q+vec2(0,d))-h)/d;
 float sp=pow(max(dot(normalize(vec3(-n*.16,1.)),normalize(vec3(-.45,-.5,.75))),0.),26.);
 float foam=(1.-smoothstep(0.,.16,a))*smoothstep(.35,.75,fbm(q*vec2(34.,20.)-vec2(0,t*7.))+(1.-smoothstep(0.,.06,a))*.35);
 vec4 c=paint(vec3(.16,.47,.66),.3+.2*h);
 c=over(paint(vec3(.78,.91,.97),.38*smoothstep(.52,.82,h)),c);
 c=over(paint(vec3(0.),.22*(1.-smoothstep(.24,.46,h))),c);
 c=over(paint(vec3(.75,.88,.95),.65*sp),c);
 c=over(paint(vec3(.94,.98,1.),.85*foam),c);
 float shadow=.25*smoothstep(-.08,0.,a)*(1.-m)*step(0.,b);
 gl_FragColor=c*m+vec4(0.,0.,0.,shadow);}`

/**
 * Drops the water once over `canvas`, then calls `onEnd`.
 * Returns a function that stops it, or null if there is no WebGL.
 */
export function dropWater(canvas, onEnd) {
  const gl = canvas.getContext('webgl', { antialias: false, depth: false })
  if (!gl || gl.isContextLost()) return null

  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const size = gl.getUniformLocation(program, 'res')
  const time = gl.getUniformLocation(program, 't')

  const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
  canvas.width = Math.round(canvas.clientWidth * ratio)
  canvas.height = Math.round(canvas.clientHeight * ratio)
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.uniform2f(size, canvas.width, canvas.height)

  let frame = 0
  let start = null
  const draw = (now) => {
    start ??= now
    const seconds = (now - start) / 1000
    if (seconds >= DURATION || gl.isContextLost()) {
      gl.clear(gl.COLOR_BUFFER_BIT)
      onEnd()
      return
    }
    gl.uniform1f(time, seconds)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    frame = requestAnimationFrame(draw)
  }
  frame = requestAnimationFrame(draw)
  return () => cancelAnimationFrame(frame)
}
