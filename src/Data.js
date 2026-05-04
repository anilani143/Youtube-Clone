export const API_KEY="AIzaSyCSAo_llsgxKY5Dofm_GPH_75ST532VIm4"


 export const converter=(value)=>
{
   if(value>1000000)
   {
    return Math.floor(value/1000000)+"M"
   }
   else if(value>=1000)
   {
    return Math.floor(value/1000)+"K"
   }
   else{
    return value
   }
}