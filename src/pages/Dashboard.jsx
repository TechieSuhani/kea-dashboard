import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import WelcomeCard from "../components/WelcomeCard";
import SubscriptionCard from "../components/SubscriptionCard";

import OverviewChart from "../components/OverviewChart";
import ContactChart from "../components/ContactChart";

import TrafficAnalysis from "../components/TrafficAnalysis";
import ActionCards from "../components/ActionCards";

import "../styles/dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="topCards">
          <WelcomeCard />
          <SubscriptionCard />
        </div>

        <div className="middleSection">

          <div className="leftSection">

            <div className="chartsRow">

              <OverviewChart />

              <ContactChart />

            </div>
            <TrafficAnalysis />

          </div>
              <div className="rightSection">
        <ActionCards />
    </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;