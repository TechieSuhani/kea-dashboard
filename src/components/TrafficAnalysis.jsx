import "../styles/charts.css";
import {
  FaUserFriends,
  FaCalendarAlt,
  FaArrowLeft,
  FaArrowRight,
  FaEye,
  FaMousePointer,
  FaKeyboard,
} from "react-icons/fa";

const cards = [
  {
    title: "Page Views",
    value: "0",
    change: "+0 (0%)",
    icon: <FaEye />,
  },
  {
    title: "Total Clicks",
    value: "0",
    change: "+0 (0%)",
    icon: <FaMousePointer />,
  },
  {
    title: "Key Events",
    value: "0",
    change: "+0 (0%)",
    icon: <FaKeyboard />,
  },
];

const TrafficAnalysis = () => {
  return (
    <div className="traffic-card">

      <div className="traffic-header">

        <div>
          <h2>Traffic Analysis</h2>

          <p className="visitorText">
            <FaUserFriends />
            Active Visitors
            <strong>0</strong>
          </p>
        </div>

        <div className="dateBox">
          <span>From Date</span>
          <span>To Date</span>
          <FaCalendarAlt />
        </div>

      </div>

      <div className="traffic-tabs">
        <button className="active">Today</button>
        <button>Yesterday</button>
        <button>Last Week</button>
        <button>Last 2 Weeks</button>
        <button>Last Month</button>
      </div>

      <div className="trafficDivider"></div>

      <div className="arrowBox">
        <FaArrowLeft />
        <FaArrowRight />
      </div>

      <div className="trafficStats">

        {cards.map((card) => (
          <div className="trafficStatCard" key={card.title}>

            <div className="statTop">

              <h3>{card.title}</h3>

              <span>{card.icon}</span>

            </div>

            <h1>{card.value}</h1>

            <div className="statBottom">

              <p>{card.change}</p>

              <span>⬆</span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default TrafficAnalysis;