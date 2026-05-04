import React from 'react'
import "./Vedio.css"
import Playvideo from '../../components/Playvideo/Playvideo'
import Recommended from '../../components/Recommended/Recommended'
import { useParams } from "react-router-dom";


const Vedio = () => {
   const { videoId, categoryId } = useParams();

  return (
    <div className='play-container'>
      <Playvideo videoId={videoId}/>
      <Recommended categoryId={categoryId}/>
       
    </div>
  )
}

export default Vedio
