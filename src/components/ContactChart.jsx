import "../styles/charts.css";

const ContactChart = () => {
  return (
    <div className="contactCard">

      <h2>Recent Contacts</h2>

      <p>
        Recent: <b>0</b> &nbsp;&nbsp; Total: <b>0</b>
      </p>

      <div className="donut">

        <div className="circle">

          <h1>100%</h1>

        </div>

      </div>

    </div>
  );
};

export default ContactChart;