const Loader = ({ text = 'Loading...' }: { text?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20">
      <div className="w-10 h-10 border-4 border-[#E5E7EB] border-t-[#15803D] rounded-full animate-spin" />
      <p className="text-[#475569] text-sm">{text}</p>
    </div>
  )
}

export default Loader
