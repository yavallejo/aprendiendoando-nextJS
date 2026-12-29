/** The app's icon. Its mouth opens while the water falls. */
export function SipfallFace({ surprised = false, className }) {
  return (
    <svg viewBox="100 100 824 824" aria-hidden className={className}>
      <defs>
        <linearGradient id="sipfall-coral" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffa27c" />
          <stop offset="1" stopColor="#f25a7b" />
        </linearGradient>
        <linearGradient id="sipfall-water" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#4fd0f5" />
          <stop offset="1" stopColor="#1f55d8" />
        </linearGradient>
        <clipPath id="sipfall-tile">
          <rect x="100" y="100" width="824" height="824" rx="186" />
        </clipPath>
      </defs>
      <g clipPath="url(#sipfall-tile)">
        <path fill="url(#sipfall-coral)" d="M100 100h824v824H100z" />
        <path
          fill="url(#sipfall-water)"
          d="M100 100 H924 V650 C896 722 818 742 772 682 C736 634 686 640 660 714 C634 790 592 822 524 822 C452 822 410 780 384 712 C360 648 304 630 262 686 C214 748 130 724 100 640 Z"
        />
        <path d="M196 70v262M292 70v138M732 70v178M828 70v306" stroke="#fff" strokeWidth="34" strokeLinecap="round" opacity=".45" />
        <path
          d="M924 650 C896 722 818 742 772 682 C736 634 686 640 660 714 C634 790 592 822 524 822 C452 822 410 780 384 712 C360 648 304 630 262 686 C214 748 130 724 100 640"
          fill="none"
          stroke="#fff"
          strokeWidth="34"
          strokeLinecap="round"
        />
        <g fill="#fff">
          <circle cx="280" cy="806" r="27" />
          <circle cx="724" cy="816" r="33" />
          <circle cx="792" cy="870" r="15" />
        </g>
      </g>
      <g transform="translate(512 470) scale(1.14) translate(-512 -470)">
        <g fill="#ff7fa8" opacity=".8">
          <ellipse cx="322" cy="490" rx="46" ry="29" />
          <ellipse cx="702" cy="490" rx="46" ry="29" />
        </g>
        <g fill="#0b1f4d">
          <ellipse cx="400" cy="404" rx="47" ry="53" />
          <ellipse cx="624" cy="404" rx="47" ry="53" />
          {surprised ? (
            <ellipse cx="512" cy="536" rx="34" ry="44" />
          ) : (
            <path d="M440 496 C448 604 576 604 584 496 Q512 512 440 496 Z" />
          )}
        </g>
        <g fill="#fff">
          <circle cx="416" cy="384" r="18" />
          <circle cx="385" cy="428" r="8" />
          <circle cx="640" cy="384" r="18" />
          <circle cx="609" cy="428" r="8" />
        </g>
        {!surprised && <path d="M472 562 C494 536 530 536 552 562 C530 588 494 588 472 562 Z" fill="#ff7fa8" />}
      </g>
    </svg>
  )
}
