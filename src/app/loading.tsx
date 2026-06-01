export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="flex gap-2 justify-center">
          <div className="w-3 h-3 bg-black rounded-full animate-bounce [animation-delay:-0.3s]" />
          <div className="w-3 h-3 bg-black rounded-full animate-bounce [animation-delay:-0.15s]" />
          <div className="w-3 h-3 bg-black rounded-full animate-bounce" />
        </div>
        <p className="text-xs font-black uppercase tracking-widest text-gray-400">
          Loading...
        </p>
      </div>
    </div>
  );
}
