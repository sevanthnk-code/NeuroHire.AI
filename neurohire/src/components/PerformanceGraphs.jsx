import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis } from 'recharts';

const PerformanceGraphs = () => {
  const [performanceData, setPerformanceData] = React.useState([
    { name: '1', score: 65 },
    { name: '2', score: 70 },
    { name: '3', score: 68 },
    { name: '4', score: 82 },
    { name: '5', score: 88 },
  ]);

  const [skillsData, setSkillsData] = React.useState([
    { subject: 'Technical', A: 85, fullMark: 100 },
    { subject: 'Confidence', A: 70, fullMark: 100 },
    { subject: 'Communication', A: 90, fullMark: 100 },
    { subject: 'Problem Solving', A: 80, fullMark: 100 },
    { subject: 'System Design', A: 60, fullMark: 100 },
  ]);

  React.useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('interviewHistory') || '[]');
    if (stored.length > 0) {
      // Map progress chart (reverse to show chronological order if needed, but here we assume history is [latest, ..., oldest])
      const reversed = [...stored].reverse();
      const mappedPerf = reversed.map((s, i) => ({
        name: `S-${i+1}`,
        score: Math.round(s.score)
      }));
      setPerformanceData(mappedPerf);

      // Map latest skills radar
      const latest = stored[0];
      setSkillsData([
        { subject: 'Logic', A: latest.stats.logic * 10, fullMark: 100 },
        { subject: 'Communication', A: latest.stats.comm * 10, fullMark: 100 },
        { subject: 'Design', A: latest.stats.design * 10, fullMark: 100 },
        { subject: 'Speed', A: 75, fullMark: 100 }, // Mocked
        { subject: 'Tone', A: 80, fullMark: 100 },  // Mocked
      ]);
    }
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '24px', marginTop: '32px' }}>
      
      {/* Line/Area Chart */}
      <div className="glass-panel" style={{ padding: '24px', height: '350px' }}>
        <h3 style={{ marginBottom: '24px', fontSize: '18px' }}>Progression Tracking</h3>
        <ResponsiveContainer width="100%" height="90%">
          <AreaChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#02C5FF" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#0ECFB4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={11} tick={{fill: 'rgba(255,255,255,0.4)'}} />
            <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} tick={{fill: 'rgba(255,255,255,0.4)'}} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(4, 10, 14, 0.95)', border: '1px solid rgba(14,207,180,0.2)', borderRadius: '12px' }}
              itemStyle={{ color: '#0ECFB4' }}
            />
            <Area type="monotone" dataKey="score" stroke="#0ECFB4" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Radar Chart */}
      <div className="glass-panel" style={{ padding: '24px', height: '350px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>Latest Skill Radar</h3>
        <ResponsiveContainer width="100%" height="90%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillsData}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="subject" stroke="rgba(255,255,255,0.4)" fontSize={11} />
            <Radar name="Proficiency" dataKey="A" stroke="#0ECFB4" fill="#0ECFB4" fillOpacity={0.2} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(4, 10, 14, 0.95)', border: '1px solid rgba(14,207,180,0.2)', borderRadius: '12px' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default PerformanceGraphs;
