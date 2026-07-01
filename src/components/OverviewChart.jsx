import "../styles/charts.css";

const OverviewChart = () => {
  return (
    <div className="overview-card">
      <div className="overview-header">
        <div>
          <h2>Overview</h2>
          <span>Yearly Earning</span>
        </div>

        <div className="earning">
          Total Earning: <strong>$0</strong>
        </div>
      </div>

      <div className="bars">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="bar"></div>
        ))}
      </div>

      <div className="months">
        {[
          "Jan","Feb","Mar","Apr","May","Jun",
          "Jul","Aug","Sep","Oct","Nov","Dec"
        ].map(month=>(
          <span key={month}>{month}</span>
        ))}
      </div>
    </div>
  );
};

export default OverviewChart;