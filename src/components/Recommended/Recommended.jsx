import React, { useEffect, useState } from 'react'
import "./Recommended.css"
import thumbnail1 from "../../assets/thumbnail1.png"
import thumbnail2 from "../../assets/thumbnail2.png"
import thumbnail3 from "../../assets/thumbnail3.png"
import thumbnail4 from "../../assets/thumbnail4.png"
import thumbnail5 from "../../assets/thumbnail5.png"
import thumbnail6 from "../../assets/thumbnail6.png"
import thumbnail7 from "../../assets/thumbnail7.png"
import thumbnail8 from "../../assets/thumbnail8.png"
import {API_KEY, converter} from "../../Data"
import {Link} from "react-router-dom"



const Recommended = ({categoryId}) => {

    const [recomand,setrecomand]=useState([])

    const fetchdata=async()=>
    {
        const url=` https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=30&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`
        const res=await fetch(url)
        const data=await res.json()
        setrecomand(data.items)
    }
    useEffect(()=>{
        fetchdata()
    },[])
  return (
    <div className='Recommended'>
        {
            recomand.map((data,index)=>(
                <Link key={index} to={`/video/${data.snippet.categoryId}/${data.id}`} key={index} className="sidevideo-list">
            <img src={data.snippet.thumbnails.medium.url} alt="" />
            <div className="vid-info">
                <h4>{data.snippet.title}</h4>
                <p>{data.channelTiltle}</p>
                <p className='view'>{converter(data.statistics.viewCount)}Views</p>
            </div>
        </Link>
            ))
        }



       

      
    </div>
  )
}

export default Recommended
