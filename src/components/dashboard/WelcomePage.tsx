import { Cpu, Zap, BarChart3, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const features = [
  {
    icon: Cpu,
    title: 'AI-Powered Design',
    description:
      'Generate optimized circuit parameters from target specifications using your AIDE workflow.',
  },
  {
    icon: Zap,
    title: 'SPICE Validation',
    description:
      'Validate generated designs against simulation benchmarks and catch mismatches early.',
  },
  {
    icon: BarChart3,
    title: 'Experiment Tracking',
    description:
      'Monitor iterations, compare results, and refine circuit performance faster.',
  },
]

export default function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0f1c] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.08),transparent_28%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_20%,transparent_80%,rgba(255,255,255,0.02))]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-6 py-16">
        <div className="w-full max-w-5xl text-center">
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/10 bg-gradient-to-br from-cyan-400 to-blue-600 text-4xl font-bold text-white shadow-[0_18px_50px_rgba(14,165,233,0.30)]">
            A
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
            Analog Circuit Intelligence
          </p>

          <h1 className="mx-auto mb-5 max-w-3xl text-5xl font-bold tracking-tight text-white md:text-7xl">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-amber-300 bg-clip-text text-transparent">
              AIDE
            </span>
          </h1>

          <p className="mx-auto mb-12 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            AI Design Engine for generating, validating, and tracking analog circuit
            designs in seconds.
          </p>

          <div className="mx-auto mb-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.20)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06]"
              >
                <div className="mb-5 inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-300 transition group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
                <p className="text-sm leading-7 text-slate-300">{description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
                onClick={() => navigate('/')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-8 py-4 text-base font-semibold text-slate-950 shadow-[0_14px_35px_rgba(245,158,11,0.30)] transition hover:scale-[1.02] hover:bg-amber-300"
                >
                Get Started
                <ArrowRight className="h-4 w-4" />
                </button>

                <button
                onClick={() => navigate('/dashboard')}
                className="rounded-2xl border border-white/12 bg-white/5 px-8 py-4 text-base font-medium text-slate-200 transition hover:bg-white/10"
                >
                View Optimizer
                </button>
          </div>
        </div>
      </div>
    </div>
  )
}
