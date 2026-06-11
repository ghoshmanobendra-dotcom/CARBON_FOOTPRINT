const Tracker = () => {
  return (
    <div className="animate-[in_0.4s_ease-out]">
      <h2 className="text-3xl font-display mb-6">Activity <span className="text-primary-accent">Tracker</span></h2>
      <div className="glass-card p-6 max-w-2xl">
        <h3 className="text-xl mb-4 font-semibold">Log New Activity</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-text-muted mb-1 text-sm">Category</label>
            <select className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-text-primary glow-focus">
              <option>Transport</option>
              <option>Energy</option>
              <option>Food</option>
              <option>Goods</option>
            </select>
          </div>
          <div>
            <label className="block text-text-muted mb-1 text-sm">Value</label>
            <input type="number" className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-text-primary glow-focus" placeholder="e.g. 10" />
          </div>
          <button type="button" className="w-full bg-primary-accent text-background font-bold rounded-lg py-2 mt-4 glow-hover hover:opacity-90 transition-all">
            Log Activity
          </button>
        </form>
      </div>
    </div>
  );
};

export default Tracker;
