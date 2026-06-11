const Insights = () => {
  return (
    <div className="animate-[in_0.4s_ease-out]">
      <h2 className="text-3xl font-display mb-6">Personalized <span className="text-primary-accent">Insights</span></h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="glass-card p-6">
          <h3 className="text-xl mb-4 font-semibold text-warning">Top AI Tips for You</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 items-start">
              <span className="text-warning mt-1">✦</span>
              <p className="text-text-primary">Take public transport instead of driving 2 days a week to save ~8kg CO2.</p>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-warning mt-1">✦</span>
              <p className="text-text-primary">Your energy use is high. Try unplugging standby appliances.</p>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-warning mt-1">✦</span>
              <p className="text-text-primary">Great job on your diet choices! A vegetarian meal saved you 3kg CO2.</p>
            </li>
          </ul>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-xl mb-6 font-semibold">Comparison Widget</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>You (Annual Est.)</span>
                <span className="font-bold text-primary-accent">2.1 Tonnes</span>
              </div>
              <div className="w-full bg-surface h-3 rounded-full overflow-hidden">
                <div className="bg-primary-accent h-full shadow-[0_0_10px_#00e676]" style={{ width: '40%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-muted">India Average</span>
                <span className="font-bold text-text-muted">1.9 Tonnes</span>
              </div>
              <div className="w-full bg-surface h-3 rounded-full overflow-hidden">
                <div className="bg-text-muted h-full" style={{ width: '35%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-muted">Paris Agreement Target</span>
                <span className="font-bold text-text-muted">2.0 Tonnes</span>
              </div>
              <div className="w-full bg-surface h-3 rounded-full overflow-hidden">
                <div className="bg-border h-full" style={{ width: '38%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
