import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTaxSimulation } from '../../app/TaxSimulationContext';
import { formatCurrency } from '../../lib/formatters';

const CHART_COLORS = ['#3b82f6', '#8b5cf6'];

export const OptimizationChart = () => {
  const { simulationResults } = useTaxSimulation();
  
  if (!simulationResults) return null;

  const barData = useMemo(() => [
    {
      scenario: 'Current State',
      STCG: Math.max(0, simulationResults.current.shortTerm.net),
      LTCG: Math.max(0, simulationResults.current.longTerm.net),
    },
    {
      scenario: 'Optimized',
      STCG: Math.max(0, simulationResults.projected.shortTerm.net),
      LTCG: Math.max(0, simulationResults.projected.longTerm.net),
    }
  ], [simulationResults]);

  const pieData = useMemo(() => [
    { name: 'Short Term', value: Math.max(0, simulationResults.current.shortTerm.net) },
    { name: 'Long Term', value: Math.max(0, simulationResults.current.longTerm.net) }
  ].filter(i => i.value > 0), [simulationResults]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-12">
      <div className="bg-zinc-950 rounded-3xl p-8 border border-white/10 shadow-xl">
        <h4 className="text-lg font-bold text-white mb-6">Tax Liability Comparison</h4>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="scenario" stroke="#71717a" tick={{ fill: '#a1a1aa' }} axisLine={false} tickLine={false} />
              <YAxis stroke="#71717a" tick={{ fill: '#a1a1aa' }} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`} />
              <Tooltip 
                cursor={{ fill: '#ffffff05' }}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="STCG" name="STCG Burden" stackId="stack" fill={CHART_COLORS[0]} radius={[0, 0, 4, 4]} />
              <Bar dataKey="LTCG" name="LTCG Burden" stackId="stack" fill={CHART_COLORS[1]} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-zinc-950 rounded-3xl p-8 border border-white/10 shadow-xl">
        <h4 className="text-lg font-bold text-white mb-6">Current Tax Breakdown</h4>
        <div className="h-72 relative flex items-center justify-center">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={75}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(val) => `₹${formatCurrency(val)}`}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-zinc-600 font-medium">No tax liability</div>
          )}
        </div>
      </div>
    </div>
  );
};
