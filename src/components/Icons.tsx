const paths = {
  phone:
    'M6 3h3l2 5-2.5 1.8a12 12 0 0 0 5.700 5.700L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
  chat: 'M4 20l1.300-4A8.500 8.500 0 1 1 8.400 19ZM9 10.500h6M9 14h4',
  pin: 'M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  left: 'M19 12H5M11 6l-6 6 6 6',
  down: 'M6 9l6 6 6-6',
  check: 'M5 12.500l4.500 4.500L19 7.500',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" data-name={name} viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

/**
 * Vector redraw of src/assets/apex.jpg. The original has white lettering on a dark wall;
 * on light backgrounds the lettering is navy and the swoosh a darker silver so both stay visible.
 *
 * Two layouts. `stacked` (footer) follows the real sign: COMPUTER INSTITUTE under the mark; the
 * name sets the width and the mark scales to match. `side` (header) keeps the header short: the
 * mark, a thin divider, then the name.
 */
export function Logo({
  tone = 'light',
  layout = 'stacked',
}: {
  tone?: 'light' | 'dark'
  layout?: 'stacked' | 'side'
}) {
  const ink = tone === 'light' ? '#1b2a4a' : '#fff'
  const swoosh = tone === 'light' ? '#8f9cab' : '#d5dde6'
  return (
    <span className={`logo ${layout}`} style={{ color: ink }}>
      <svg viewBox="20 15 920 460" aria-hidden="true">
        <path
          fill="#e93a22"
          d="M205 50 267 157Q165 205 100 280ZM285 200 397 388Q270 290 118 338Q225 285 285 200ZM888 210H927L880 278 853 245Z"
        />
        <path
          fill={swoosh}
          d="M620 23Q420 62 262 178C120 280 10 420 107 467 20 470 8 380 80 290Q260 85 620 23Z"
        />
        <g fill="none" stroke={ink} strokeWidth="39">
          <path d="M443 212V421" />
          <ellipse cx="509" cy="290" rx="51" ry="61" />
          <path d="M622 294H729A55 61 0 1 0 718 330" />
        </g>
        <path fill={ink} d="M775 214H829L925 367H869Z" />
        <path fill={ink} d="M763 367H818L866 298 834 254Z" />
      </svg>
      {layout === 'side' ? (
        <span className="logo-text">
          <span className="logo-name">Computer Institute</span>
        </span>
      ) : (
        <span className="logo-name">Computer Institute</span>
      )}
    </span>
  )
}
