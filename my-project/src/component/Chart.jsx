const data = [
  { day: '8/12', domain: 85, sub: 50 }, // Use percentages for height
  { day: '9/12', domain: 30, sub: 75 },
  { day: '10/12', domain: 60, sub: 25 },
  { day: '11/12', domain: 45, sub: 55 },
  { day: '12/12', domain: 48, sub: 70 },
  { day: '13/12', domain: 100, sub: 50 },
  { day: '14/12', domain: 80, sub: 50 },
  { day: '15/12', domain: 65, sub: 55 },
];

export default function Chart() {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2>Renewed Domains</h2>
        <span>Last 7 days</span>
      </div>

      <div className="chart-container">
        {/* The Grid Lines */}
        <div className="grid-lines">
          <span></span><span></span><span></span><span></span>
        </div>

        {/* The Bars */}
        <div className="bars-area">
          {data.map((item, index) => (
            <div key={index} className="bar-group">
              <div className="bar-pair">
                <div className="bar orange" style={{ height: `${item.domain}%` }}></div>
                <div className="bar blue" style={{ height: `${item.sub}%` }}></div>
              </div>
              <span className="bar-label">{item.day}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Legend */}
      <div className="legend">
        <span className="dot orange"></span> Domain
        <span className="dot blue" style={{marginLeft: '20px'}}></span> Sub Domain
      </div>
    </div>
  );
}