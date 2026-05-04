import React, { useEffect, useState } from 'react'
import "./Playvideo.css"
import video1 from "../../assets/video.mp4"
import like from "../../assets/like.png"
import dislike from "../../assets/dislike.png"
import share from "../../assets/share.png"
import save from "../../assets/save.png"
import jack from "../../assets/jack.png"
import user_profile from "../../assets/user_profile.jpg"
import {API_KEY, converter} from "../../Data"
import moment from "moment"
import { useParams } from 'react-router-dom'

const Playvideo = ({}) => { 
   
  const {videoId}=useParams()
const [apidata,setapidata]=useState(null)

const [channeldata,setchanneldata]=useState(null)
const [comment,setcomment]=useState([])

const fetchcomment=async()=>
{
  const commenturl=`https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=30&videoId=${videoId}&key=${API_KEY}`
   const res= await fetch(commenturl)
   const data=await res.json()
   setcomment(data.items)

   
}

const fetchotherdata=async()=>{
   if (!apidata || !apidata.snippet) return;
  const channeldata=`https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${API_KEY}`
  const res= await fetch(channeldata)
  let data=await res.json()
  setchanneldata(data.items[0])
}
   const fetchvideodata=async()=>
   {
     
     const videodetails=` https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`
     const res= await fetch(videodetails)
    const data=await res.json()
    setapidata(data.items[0]);
   }

   useEffect(()=>{
    fetchvideodata()
   },[videoId])
   useEffect(()=>{
    fetchotherdata()
    fetchcomment()

   },[apidata])

  return ( 
    <div className='palyvideo'>
      <iframe
  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
></iframe>
        {/* <video src={video1} controls  autoPlay muted></video> */}
        <h3>{apidata?apidata.snippet.title:"title here"}</h3>


        <div className="playvideo-info">
           <p>
  {apidata ? converter(apidata.statistics.viewCount) : "16K"} 
  &bull; {apidata ? moment(apidata.snippet.publishedAt).fromNow() : ""}
</p>
            <div className='span'>
                <span><img src={like} alt="" />{apidata?converter(apidata.statistics.likeCount):155}</span>
                <span><img src={dislike} alt="" />12</span>
                <span><img src={share} alt="" /> share</span>
              <span><img src={save} alt="" /> save</span>
                        
            </div>
        </div>

            <hr />


            <div className="publisher">
               {channeldata && channeldata.snippet && (
  <img src={channeldata.snippet.thumbnails.default.url} alt="channel thumbnail" />
)}

                <div>
                    <p>{apidata?apidata.snippet.channelTitle:"fuff"}</p>
                    <p>Grate stacks</p>
                    <span>{channeldata?converter(channeldata.statistics.subscriberCount):"1M"}</span>
                </div>
                <button>Subscribe</button>
            </div>
     

        <div className="video-description">
           
            <p>{apidata?apidata.snippet.description.slice(0,250):"desacription here"}</p>
             <hr />
            <h4>{apidata?converter(apidata.statistics.commentCount):103} comments</h4>
        
    {/* comment */}

     {
      comment.map((data,index)=>(
        <div key={index} className="comment">
        <img src={data.snippet.topLevelComment.snippet.authorProfileImageUrl} className="user" alt="" />
           <div>
              <h3>{data.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span></h3>
               <p>{data.snippet.topLevelComment.snippet.textDisplay}</p>
               <div className="comment-action">
                <img src={like} alt="" />
                <span>{converter(data.snippet.topLevelComment.snippet.likeCount)}</span>
                <img src={dislike} alt="" />
                <span>06</span>
               </div>
           
             </div>
        </div>
      ))
     }


        


     </div>
        
    </div>
  )
}

export default Playvideo
