import profile from "@/assets/profile.webp";

// The outline is in the original portrait's 800 × 1000 coordinate system.
const outline = `M0 712 Q14 535 66 454 Q79 427 119 420 L135 411 L177 406
 Q194 398 236 401 L244 394 L285 392 L293 352 L288 340
 Q263 337 259 287 L253 266 Q252 255 278 250 L296 249
 L291 216 L282 210 L286 202 L277 205 L280 190 L274 196
 L281 174 L277 172 L283 159 L275 164 L286 143 L284 136
 L294 124 L295 105 L303 98 L308 85 L307 79 L319 72
 L317 68 L329 58 L323 57 L344 49 L341 42 L357 43 L349 33
 L373 36 L362 25 L383 30 L376 22 L401 23 L394 16 L414 18
 Q433 7 457 9 L443 4 Q479 7 495 5 Q541 0 567 16 L558 8
 Q593 14 609 42 Q619 63 630 64 L620 46 Q634 54 642 78
 L644 70 L655 104 L655 95 Q667 115 665 145 L671 139
 L666 179 L671 170 L662 223 L666 220 L650 272 L632 279
 Q661 269 652 310 Q643 359 620 370 L618 376
 Q644 375 671 394 L715 411 L740 413 L800 478 L800 1000 H0Z`;

export function Portrait() {
  return (
    <svg
      className="portrait"
      viewBox="0 0 540 525"
      role="img"
      aria-label="Portrait of Ritankar Jana"
    >
      <defs>
        <clipPath id="silhouette">
          <path d={outline} />
        </clipPath>
        <clipPath id="frame">
          <circle cx="270" cy="269" r="213" />
          <rect x="136" width="280" height="215" />
        </clipPath>
        <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="currentColor" />
        </pattern>
        <pattern id="print" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".65" fill="white" />
        </pattern>
        <path id="cross" d="M-8 0H8M0-8V8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          id="star"
          d="M0 -25 Q2 -2 23 0 Q2 2 0 25 Q-2 2 -23 0 Q-2 -2 0 -25"
          fill="currentColor"
        />
        <ellipse id="orbit" cx="270" cy="269" rx="281" ry="90" transform="rotate(-32 270 269)" />
      </defs>
      <g color="var(--signal)">
        <path fill="url(#dots)" d="M58 102h96v86H58zM400 332h96v104h-96z" />
        <use href="#cross" x="34" y="296" />
        <use href="#cross" x="449" y="64" />
        <use href="#cross" x="121" y="461" />
        <use href="#star" x="87" y="80" className="spark" />
      </g>
      <circle
        cx="270"
        cy="269"
        r="230"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".23"
        strokeDasharray="2 5"
      />
      <circle cx="270" cy="269" r="213" fill="#204bff" />
      <circle cx="270" cy="269" r="213" fill="url(#print)" opacity=".28" />
      <use href="#orbit" stroke="currentColor" strokeWidth="1.1" fill="none" opacity=".68" />
      <g clipPath="url(#frame)">
        <g transform="translate(42 14) scale(.565)">
          <image
            clipPath="url(#silhouette)"
            href={profile}
            width="800"
            height="1000"
            style={{ filter: "grayscale(1) contrast(1.16) brightness(1.09)" }}
          />
        </g>
        <g
          transform="translate(155 373) rotate(-10)"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.1"
        >
          <path
            className="autograph"
            pathLength="1"
            d="M23 61 Q42 19 52 8 C26 73 -9 78 10 38 C23 11 79 -14 82 8 C85 23 55 36 37 37 Q63 43 83 90 M63 50 Q82 32 83 37 C70 57 84 55 101 35 L122 10 Q82 79 122 39 Q113 51 122 51 Q129 49 138 37 Q118 37 125 48 Q128 51 140 38 Q132 63 158 36 L151 50 Q180 22 166 44 Q157 60 189 36 L211 8 L181 53 Q198 32 206 36 L190 45 Q201 64 226 37 Q220 30 210 45 Q206 61 230 36 Q219 64 246 34 Q240 45 251 42 L271 36 M75 27 L150 24 M72 68 Q127 55 245 60 L137 65"
          />
          <path d="M91 24l2 -3" />
        </g>
      </g>
      <circle cx="501" cy="113" r="6" fill="var(--signal)" />
      <circle cx="37" cy="424" r="5.5" fill="currentColor" />
    </svg>
  );
}
