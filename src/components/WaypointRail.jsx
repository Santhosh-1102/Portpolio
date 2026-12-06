const WAYPOINTS = [
  { id: 'hero', num: '00', label: 'Portal' },
  { id: 'materials', num: '01', label: 'Optics' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'architecture', num: '03', label: 'Systems' },
  { id: 'projects', num: '04', label: 'Works' },
  { id: 'experience', num: '05', label: 'Stack' },
  { id: 'contact', num: '06', label: 'Contact' },
]

export default function WaypointRail({ activeSection }) {
  const jumpTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.25 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      aria-label="Scroll Waypoints"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-2.5"
    >
      {WAYPOINTS.map((wp) => {
        const active = activeSection === wp.id
        return (
          <button
            key={wp.id}
            type="button"
            onClick={() => jumpTo(wp.id)}
            className="group flex items-center gap-2.5 py-1 cursor-pointer focus:outline-none"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-widest transition-all duration-300 ${
                active
                  ? 'opacity-100 text-t-primary font-bold translate-x-0'
                  : 'opacity-0 group-hover:opacity-100 text-t-muted translate-x-2 group-hover:translate-x-0'
              }`}
            >
              {wp.num} · {wp.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-3 w-3 bg-t-primary shadow-[0_0_12px_rgba(255,255,255,0.5)]'
                  : 'h-2 w-2 bg-t-muted/40 group-hover:bg-t-primary group-hover:scale-125'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}
