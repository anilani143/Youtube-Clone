import React from 'react'
import "./Navbar.css"
import menu_icon from "../../assets/menu.png"
import logo from "../../assets/logo.png"
import search_icon from "../../assets/search.png"
import upload_icon from "../../assets/upload.png"
import more_icon from "../../assets/more.png"
import notification_icon from "../../assets/notification.png"
import profile_icon from "../../assets/jack.png"
import {Link} from "react-router-dom"

  const Navbar = ({setsidebar,sidebar}) => {
  return (
    <nav className='flex-dev'>

        {/* first */}

        <div className="navleft flex-dev">
            <img src={menu_icon} onClick={()=>setsidebar((prev)=>prev?false:true)} className='menu-icon' alt=''/>
               <Link to="/"> <img src={logo} className='logo'  alt="" /></Link>
            

        </div>

        {/* middle */}

        <div className="navmiddle flex-dev">
           <div className="input">
             <input type="text"  className="inputbox" placeholder='search' />
            <img src={search_icon} className='-iconsearch' alt="" />
           </div>
        </div>

        {/* last */}

        <div className="navright flex-dev">
            <img src={notification_icon} alt="" />
            <img src={more_icon} alt="" />
            <img src={upload_icon} alt="" />
            <img src={profile_icon}  className="profile" alt="" />
        </div>


    </nav>
  )
}

export default Navbar
