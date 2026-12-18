import { Bell, MessageCircle, MapPin, ChevronRight } from "lucide-react";
import { s } from "./styles";

const pins = [
  { label: "속마음", id: "thoughts", icon: MessageCircle },
  { label: "발걸음", id: "walks", icon: MapPin },
  { label: "기다림", id: "alerts", icon: Bell },
];
export function Seoul() {
  return (
    <div className={s.scene}>
      <svg viewBox="0 0 600 430" aria-hidden="true" className={s.landscape}>
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#c6dcff" />
            <stop offset=".64" stopColor="#fff8e9" />
          </linearGradient>
          <linearGradient id="river" x2="0" y2="1">
            <stop stopColor="#aedafa" />
            <stop offset="1" stopColor="#80b5ee" />
          </linearGradient>
          <clipPath id="horizon">
            <path d="M29 254C30 140 120 34 267 28S551 100 569 247Q592 392 309 399Q7 400 29 254" />
          </clipPath>
          <g id="tree">
            <rect x="-3" y="-23" width="6" height="32" rx="3" fill="#466f6c" />
            <path
              d="M0 -65 C-16 -65 -31 -10 -10 -10 H10 C31 -10 16 -65 0 -65"
              fill="currentColor"
            />
            <path
              d="M0 -42V0M0 -20L8 -30"
              stroke="#32695f"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity=".6"
            />
          </g>
          <g id="house">
            <rect width="50" height="41" rx="2" fill="#fff9e8" />
            <path d="M-5 0L4 -16H46L55 0" fill="currentColor" />
            <path
              stroke="#6c86ae"
              strokeWidth="7"
              d="M11 9v10m14 -10v10m14 -10v10M10 30v6m15 -6v11m13 -11v6"
            />
          </g>
        </defs>
        <g clipPath="url(#horizon)">
          <rect width="600" height="430" fill="url(#sky)" />
          <circle cx="425" cy="137" r="41" fill="#ffdd8e" />
          <g fill="white" opacity=".88" className={s.cloud}>
            <path d="M108 114a19 19 0 0 1 23-17a30 30 0 0 1 57 0a17 17 0 0 1 20 17Z" />
            <path d="M356 157a16 16 0 0 1 19-16a24 24 0 0 1 46-1a20 20 0 0 1 27 17Z" />
          </g>
          <path
            d="M10 250 Q90 116 207 209 Q320 124 431 215 Q530 138 600 221V340H0"
            fill="#b9cdef"
          />
          <path d="M205 245Q383 150 488 210L600 164V280H20" fill="#91b4db" />
          {Array.from({ length: 24 }, (_, i) => (
            <g
              key={i}
              transform={`translate(${i * 26} ${224 - ((i * 31) % 48)})`}
            >
              <rect
                width="24"
                height="95"
                fill={i % 3 ? "#d7e3f6" : "#f7faff"}
              />
              <path
                stroke="#adc5e7"
                strokeDasharray="3 6"
                strokeWidth="4"
                d="M7 6v53m9 -53v53"
              />
            </g>
          ))}
          <g transform="translate(273 68)">
            <path d="M0 0V52" stroke="#596faf" strokeWidth="3" />
            <path
              stroke="#f48f70"
              strokeWidth="4"
              strokeDasharray="6"
              d="M0 0V35"
            />
            <rect x="-5" y="34" width="10" height="26" fill="#698ac2" />
            <path d="M-4 74L-8 139H8L4 74" fill="white" />
            <path d="M-15 54H15L10 78H-10Z" fill="#526da7" />
            <path d="M-16 60H16M-14 69H14" stroke="#fff" strokeWidth="4" />
          </g>
          <path
            d="M-12 239Q84 181 133 209C223 206 227 144 318 200Q378 247 466 259H0"
            fill="#75ae9f"
          />
          <path d="M0 211Q127 248 225 222T430 254H0" fill="#54948b" />
          <path d="M0 253H600V430H0" fill="url(#river)" />
          <path
            d="M162 290h55m-19 8h60m174-27h55M76 308h42m212-22h22m-87 32h54"
            stroke="white"
            strokeWidth="3"
            opacity=".65"
            strokeLinecap="round"
          />
          <path
            d="M4 251H595M365 250L393 213L422 250L451 213L481 250L513 213L542 250M394 213V273M512 213V273"
            fill="none"
            stroke="#677faa"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M0 286Q113 239 202 314Q303 379 600 258V440H0"
            fill="#a7d6a7"
          />
          <use href="#house" x="99" y="269" color="#f49a73" />
          <use href="#house" x="158" y="281" color="#697fba" />
          <path d="M0 329Q99 267 224 339T600 279V440H0" fill="#76b899" />
          <path
            d="M277 415Q459 349 359 337T415 299Q516 286 567 252"
            stroke="#ffedc5"
            fill="none"
            strokeWidth="22"
          />
          {[
            [66, 332],
            [85, 308],
            [192, 354],
            [218, 346],
            [471, 326],
            [508, 334],
            [539, 311],
            [131, 348],
            [425, 373],
          ].map(([x, y], i) => (
            <use
              key={x}
              href="#tree"
              color={["#428c78", "#579c84", "#397b74"][i % 3]}
              transform={`translate(${x} ${y}) scale(${0.55 + (i % 4) * 0.18})`}
            />
          ))}
          <g
            stroke="#536e9f"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M310 117q6 -1 10 5q4 -7 10 -6M336 103q5 0 8 4q4 -5 9 -4" />
          </g>
        </g>
        <path
          className={s.route}
          d="M126 168C131 242 312 179 423 154S562 260 324 332"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeDasharray="5 10"
          strokeLinecap="round"
        />
      </svg>
      {pins.map(({ id, icon: Icon, label }, i) => (
        <a key={id} href={"#" + id} className={s.pins[i]}>
          <span className={s.symbols[i]}>
            <Icon size={20} />
          </span>
          {label}
          <ChevronRight size={15} />
        </a>
      ))}
    </div>
  );
}
