import React from 'react'
import "./Sidebar.css"
import home from "../../assets/home.png"
import sports from "../../assets/sports.png"
import game_icon from "../../assets/game_icon.png"
import automobiles from "../../assets/automobiles.png"
import entertainment from "../../assets/entertainment.png"
import tech from "../../assets/tech.png"
import music from "../../assets/music.png"
import blogs from "../../assets/blogs.png"
import news from "../../assets/news.png"
import jack from "../../assets/jack.png"
import simon from "../../assets/simon.png"
import tom from "../../assets/tom.png"
import megan from "../../assets/megan.png"
import cameron from "../../assets/cameron.png"

const Sidebar = ({sidebar,category,setcategory}) => {
    // console.log(sidebar)
  return (
   <div className={`sidebar ${sidebar ? "" : "small-sidebar"}`}>


        <div className="shortcut-links">
            <div className={`sidelinks ${category===0?"active":""}`} onClick={()=>setcategory(0)}> 
                <img src={home} alt="" />
                <p>Home</p>
            </div>
             <div className={`sidelinks ${category===20?"active":""}`}  onClick={()=>setcategory(20)}>
                <img src={game_icon} alt="" />
                <p>Game</p>
            </div>
             <div className={`sidelinks ${category===2?"active":""}`}  onClick={()=>setcategory(2)}>
                <img src={automobiles} alt="" />
                <p>Automobiles</p>
            </div>
             <div className={`sidelinks ${category===17?"active":""}`}  onClick={()=>setcategory(17)}>
                <img src={sports} alt="" />
                <p>Sports</p>
            </div>
             <div className={`sidelinks ${category===24?"active":""}`}  onClick={()=>setcategory(24)}>
                <img src={entertainment} alt="" />
                <p>Entertainment</p>
            </div>
             <div className={`sidelinks ${category===28?"active":""}`}  onClick={()=>setcategory(28)}>
                <img src={tech} alt="" />
                <p>Tecnology</p>
            </div>
             <div className={`sidelinks ${category===10?"active":""}`}  onClick={()=>setcategory(10)}>
                <img src={music} alt="" />
                <p>Music</p>
            </div>
             <div className={`sidelinks ${category===22?"active":""}`} onClick={()=>setcategory(22)}>
                <img src={blogs} alt="" />
                <p>Blocks</p>
            </div>
             <div className={`sidelinks ${category===25?"active":""}`} onClick={()=>setcategory(25)}>
                <img src={news} alt="" />
                <p>News</p>
            </div>
          
            
        </div>
          <hr style={{width:"80%"}}/>


        <div className="subscribelist">
            <h3>Subscibed</h3>
            <div className="sidelinks">
                <img src={jack} alt="" />
                <p>pewDiePie</p>
            </div>
             <div className="sidelinks">
                <img src={simon} alt="" />
                <p>mr Beast</p>
            </div>
             <div className="sidelinks">
                <img src={tom} alt="" />
                <p>Justin Bieber</p>
            </div>
             <div className="sidelinks">
                <img src={megan} alt="" />
                <p>mr Jacksoine</p>
            </div>
             <div className="sidelinks">
                <img src={cameron} alt="" />
                <p>Nas Deli</p>
            </div>
        </div>
      
    </div>
  )
}

export default Sidebar
