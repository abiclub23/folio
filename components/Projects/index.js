import Link from 'next/link'

export default function Projects() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Projects</h1>
      <p className="text-lg text-ink-soft mb-8">
        Side projects and experiments. Some old, some broken, all fun.
      </p>

      <div className="space-y-4 border-t border-ink pt-6">
        <div className="block">
          <a 
            href="https://abiclub23.github.io/BreakingBadFont/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-olive hover:italic"
          >
            <h2 className="text-xl font-semibold">Breaking Bad Font Generator</h2>
          </a>
          <p className="text-sm text-ink-muted">Generate names in the Breaking Bad style.</p>
        </div>

        <div className="block">
          <a 
            href="https://abiclub23.github.io/Southpark/southpark.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-olive hover:italic"
          >
            <h2 className="text-xl font-semibold">South Park CSS</h2>
          </a>
          <p className="text-sm text-ink-muted">South Park characters built entirely with CSS.</p>
        </div>

        <div className="block">
          <Link
            href="/projects/easter-egg"
            className="hover:text-olive hover:italic"
          >
            <h2 className="text-xl font-semibold">A Fun Website Easter Egg</h2>
          </Link>
          <p className="text-sm text-ink-muted">Enter the Konami Code to discover a hidden surprise!</p>
        </div>

        <div className="block">
          <Link
            href="/projects/dublin-parks"
            className="hover:text-olive hover:italic"
          >
            <h2 className="text-xl font-semibold">Dublin Parks, Kid Edition</h2>
          </Link>
          <p className="text-sm text-ink-muted">A custom map of our neighborhood parks, named by the kids.</p>
        </div>

        <div className="block">
          <Link
            href="/projects/roadster"
            className="hover:text-olive hover:italic"
          >
            <h2 className="text-xl font-semibold">Roadster Launch</h2>
          </Link>
          <p className="text-sm text-ink-muted">0–60 in under a second, off a ramp into the sky. Land it.</p>
        </div>

        <div className="block">
          <Link
            href="/projects/starship-catch"
            className="hover:text-olive hover:italic"
          >
            <h2 className="text-xl font-semibold">Starship Catch</h2>
          </Link>
          <p className="text-sm text-ink-muted">Bring the ship home like Flight 15: belly-flop, flip, and ease into the chopsticks.</p>
        </div>

        <div className="block">
          <Link
            href="/projects/space-invaders"
            className="hover:text-custom-green hover:italic"
          >
            <h2 className="text-xl font-semibold">Claude Invaders</h2>
          </Link>
          <p className="text-sm text-gray-500">Space Invaders, but the aliens are Claude Code bots. They think, dodge, and drop code on you.</p>
        </div>
      </div>
    </div>
  )
} 