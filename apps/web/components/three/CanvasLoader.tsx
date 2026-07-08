'use client';

export default function CanvasLoader() {
  return (
    <div className="fixed inset-0 z-0 bg-[#0a0a0f] flex items-center justify-center">
      <div className="relative">
        <div className="w-16 h-16 border-2 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
        <div className="absolute inset-0 w-16 h-16 border-2 border-purple-400/20 border-b-purple-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
      </div>
    </div>
  );
}