import { KEYS } from './layout'

const CAPS = {
  key: 'bg-[#F7FAFB] text-[#0A2233] shadow-[0_0.45cqw_0_#C9D9E0] dark:bg-[#2A566E] dark:text-[#EAF2F5] dark:shadow-[0_0.45cqw_0_#1B3D52]',
  mod: 'bg-[#ABC1CC] text-[#0A2233] shadow-[0_0.45cqw_0_#8FA9B5] dark:bg-[#183B4F] dark:text-[#EAF2F5] dark:shadow-[0_0.45cqw_0_#0B2030]',
  topic: 'bg-[hsl(var(--accent-brand))] text-[#0A2233] shadow-[0_0.45cqw_0_#C8902A]',
}
CAPS.space = CAPS.topic

// The same close-up as the 3D scene: the board is wider than its box and runs off the right.
export function KeyboardFallback() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Width 16.2/11.4 of the box; the origin is the G key, placed where the 3D scene draws it. */}
      <div className="absolute top-[44%] left-[9%] w-[143%] origin-[41.7%_50%] [transform:translateY(-50%)_perspective(600px)_rotateX(37deg)_rotateZ(11.5deg)] sm:left-[calc(50%-16rem)] sm:w-[32rem] lg:top-[49%] lg:left-[11%] lg:w-[min(142%,73rem)] lg:[transform:translateY(-50%)_perspective(1800px)_rotateX(33deg)_rotateZ(26deg)]">
        <div className="@container">
          <div className="rounded-[3cqw] bg-[#8AA6B3] p-[3.4cqw] shadow-[0_3cqw_0_#4F6875,0_5cqw_5cqw_rgb(10_34_51/0.35)] dark:bg-[#1D3F5E] dark:shadow-[0_3cqw_0_#0B1E2E,0_5cqw_5cqw_rgb(1_8_13/0.6)]">
            <div className="relative aspect-[3/1] rounded-[1cqw] bg-[#6F8B99] shadow-[0_0_0_0.3cqw_#6F8B99] dark:bg-[#061A28] dark:shadow-[0_0_0_0.3cqw_#061A28]">
              {KEYS.map((key) => (
                <span
                  key={key.id}
                  className="absolute block p-[0.22cqw]"
                  style={{
                    left: `${((key.x - key.w / 2 + 7.5) / 15) * 100}%`,
                    top: `${(key.z + 2) * 20}%`,
                    width: `${(key.w / 15) * 100}%`,
                    height: '20%',
                  }}
                >
                  <span className={`font-heading flex size-full items-center justify-center rounded-[0.9cqw] text-[2.3cqw] font-semibold ${CAPS[key.kind]}`}>
                    {key.label}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
