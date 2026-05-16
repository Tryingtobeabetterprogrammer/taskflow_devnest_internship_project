import { motion } from 'framer-motion'

function AnimeAssistant({ message }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 mb-8 flex items-start gap-6 border-l-4 border-l-purple-500 relative overflow-hidden"
    >
      {/* Decorative Background Element */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl" />
      
      <div className="flex-shrink-0">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-3xl shadow-lg shadow-purple-500/20 border border-white/20">
          👤
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-xs font-black text-purple-400 uppercase tracking-[0.2em] mb-2">System Message</h3>
        <p className="text-lg font-medium leading-relaxed text-slate-200 italic">
          "{message || "Waiting for your next move, Hunter..."}"
        </p>
      </div>

      {/* Decorative "Status" lines */}
      <div className="absolute bottom-2 right-4 flex gap-1 opacity-30">
        {[1, 2, 3].map(i => (
          <div key={i} className="w-1 h-4 bg-purple-500 rounded-full" />
        ))}
      </div>
    </motion.div>
  )
}

export default AnimeAssistant