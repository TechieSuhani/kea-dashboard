import {
  FaThLarge,
  FaGlobe,
  FaFunnelDollar,
  FaBook,
  FaEnvelopeOpenText,
  FaMoneyBillWave,
  FaUsers,
  FaCog
} from "react-icons/fa";

import { BsStars } from "react-icons/bs";

const Sidebar = () => {

  const menu = [
    {icon:<FaThLarge/>,text:"Dashboard"},
    {icon:<BsStars/>,text:"Ask Kea"},
    {icon:<FaGlobe/>,text:"Websites"},
    {icon:<FaFunnelDollar/>,text:"Funnels"},
    {icon:<FaBook/>,text:"Courses"},
    {icon:<FaEnvelopeOpenText/>,text:"CRM"},
    {icon:<FaMoneyBillWave/>,text:"Sales Hub"},
    {icon:<FaUsers/>,text:"Team"},
    {icon:<FaGlobe/>,text:"Domains"},
    {icon:<FaCog/>,text:"Settings"},
  ];

  return (

<div className="sidebar">

<div className="logo">

<h1>K</h1>

</div>

<div className="menu">

{
menu.map((item,index)=>(
<div className="menuItem" key={index}>

<div className="icon">
{item.icon}
</div>

<span>{item.text}</span>

</div>
))
}

</div>

</div>

  );
};

export default Sidebar;