import {
  FaSearch,
  FaBell,
  FaHeadphones,
  FaCommentDots,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <>
      <div className="topBar">

        <div className="title">
          Dashboard
        </div>

        <div className="icons">

          <FaSearch />

          <FaBell />

          <FaHeadphones />

          <FaCommentDots />

          <img
            src="https://i.pravatar.cc/100"
            alt=""
          />

        </div>

      </div>

      <div className="menuBar">

        <span className="active">
          QUICK OVERVIEW
        </span>

        <span>
          STAR PERFORMER
        </span>

        <span>
          GOOGLE ANALYTICS
        </span>

        <span>
          SUPPORT TICKETS
        </span>

        <span>
          ASK KEA
        </span>

      </div>

    </>
  );
};

export default Navbar;