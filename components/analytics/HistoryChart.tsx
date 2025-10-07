
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ApplicationRequest, RequestType } from '../../types';
import { subMonths, format, isAfter } from 'date-fns';

interface HistoryChartProps {
  requests: ApplicationRequest[];
  months: number;
}

const HistoryChart: React.FC<HistoryChartProps> = ({ requests, months }) => {
  const chartData = Array.from({ length: months }).map((_, i) => {
    const monthDate = subMonths(new Date(), i);
    return {
      name: format(monthDate, 'MMM yyyy'),
      date: monthDate,
      Leave: 0,
      'On-Duty': 0,
    };
  }).reverse();

  requests.forEach(req => {
    const reqDate = new Date(req.date);
    if (isAfter(reqDate, subMonths(new Date(), months))) {
      const monthStr = format(reqDate, 'MMM yyyy');
      const monthData = chartData.find(d => d.name === monthStr);
      if (monthData) {
        if (req.type === RequestType.LEAVE) {
          monthData.Leave += 1;
        } else {
          monthData['On-Duty'] += 1;
        }
      }
    }
  });

  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="Leave" fill="#F97316" />
          <Bar dataKey="On-Duty" fill="#6366F1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HistoryChart;
