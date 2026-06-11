const Assistant = () => {
  return (
    <div className="h-full flex flex-col animate-[in_0.4s_ease-out]">
      <h2 className="text-3xl font-display mb-6">EcoTrace <span className="text-primary-accent">AI</span></h2>
      <div className="flex-1 glass-card p-6 flex flex-col mb-4">
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {/* Mock message */}
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-primary-accent border border-primary-accent/30">AI</div>
            <div className="flex-1 bg-surface rounded-2xl rounded-tl-none p-4 text-text-primary text-sm leading-relaxed border border-border">
              Hello! I'm EcoTrace AI. Based on your recent activities, you've done a great job keeping transport emissions low! How can I help you reduce your footprint today?
            </div>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap mb-4">
          <button className="text-xs bg-surface border border-border rounded-full px-3 py-1 hover:bg-primary-accent/10 hover:text-primary-accent transition-colors">How am I doing this week?</button>
          <button className="text-xs bg-surface border border-border rounded-full px-3 py-1 hover:bg-primary-accent/10 hover:text-primary-accent transition-colors">Tips to reduce transport</button>
        </div>
        <div className="relative">
          <input 
            type="text" 
            className="w-full bg-surface border border-border rounded-full pl-6 pr-12 py-3 text-text-primary glow-focus" 
            placeholder="Ask anything about your carbon footprint..." 
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary-accent hover:text-secondary-accent">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
