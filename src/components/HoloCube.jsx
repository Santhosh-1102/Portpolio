export default function HoloCube() {
  const faces = [
    { label: 'JAVA 21', transform: 'translateZ(42px)' },
    { label: 'SPRING 3', transform: 'rotateY(180deg) translateZ(42px)' },
    { label: 'PGVECTOR', transform: 'rotateY(90deg) translateZ(42px)' },
    { label: 'GEMINI AI', transform: 'rotateY(-90deg) translateZ(42px)' },
    { label: 'DOCKER', transform: 'rotateX(90deg) translateZ(42px)' },
    { label: 'REDIS 7', transform: 'rotateX(-90deg) translateZ(42px)' },
  ]

  return (
    <div
      className="holo-scene h-[84px] w-[84px] cursor-pointer select-none"
      title="Hover to accelerate 3D holographic core"
    >
      <div className="holo-cube">
        {faces.map((face) => (
          <div
            key={face.label}
            style={{ transform: face.transform }}
            className="holo-face rounded-xl font-mono text-[10px] font-bold tracking-wider text-cyan-200"
          >
            {face.label}
          </div>
        ))}
      </div>
    </div>
  )
}
