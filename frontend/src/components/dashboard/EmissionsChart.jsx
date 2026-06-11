import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', co2: 4 },
  { name: 'Tue', co2: 6 },
  { name: 'Wed', co2: 3 },
  { name: 'Thu', co2: 8 },
  { name: 'Fri', co2: 5 },
  { name: 'Sat', co2: 12 },
  { name: 'Sun', co2: 4 },
];

const EmissionsChart = () => {
  return (
    <div className="h-64 w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="name" stroke="#81c784" />
          <YAxis stroke="#81c784" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#162018', border: '1px solid rgba(0, 230, 118, 0.15)', borderRadius: '8px' }}
            itemStyle={{ color: '#00e676' }}
          />
          <Line 
            type="monotone" 
            dataKey="co2" 
            stroke="#00e676" 
            strokeWidth={3}
            dot={{ r: 4, fill: '#00e676', strokeWidth: 2, stroke: '#111a14' }}
            activeDot={{ r: 8, fill: '#69f0ae' }}
            style={{ filter: 'drop-shadow(0px 0px 8px rgba(0,230,118,0.5))' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmissionsChart;
