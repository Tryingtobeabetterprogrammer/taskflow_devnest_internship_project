import { motion } from 'framer-motion'

function XPBar({ productivity }) {
  const getRank = (p) => {
    if (p >= 90) return { name: 'S-RANK', color: '#facc15' }
    if (p >= 75) return { name: 'A-RANK', color: '#f87171' }
    if (p >= 50) return { name: 'B-RANK', color: '#a855f7' }
    if (p >= 25) return { name: 'C-RANK', color: '#3b82f6' }
    return { name: 'D-RANK', color: '#94a3b8' }
  }

  const rank = getRank(productivity)

  return (
    <div className="mb-10 w-full">
      <div className="flex justify-between items-end mb-3">
        <div className="flex flex-col">
          <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">Current Status</span>
          <h2 className="text-3xl font-extrabold tracking-tighter" style={{ color: rank.color }}>
            {rank.name}
          </h2>
        </div>
        <div className="text-right">
          <span className="text-sm font-bold text-gray-400 block mb-1">Productivity Rate</span>
          <span className="text-2xl font-black text-white">{productivity}%</span>
        </div>
      </div>

      <div className="relative w-full h-4 bg-gray-900 rounded-full border border-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${productivity}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute top-0 left-0 h-full rounded-full"
          style={{ 
            backgroundColor: rank.color,
            boxShadow: `0 0 20px ${rank.color}80`
          }}
        />
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[length:10px_10px]" />
      </div>
    </div>
  )
}

export default XPBar