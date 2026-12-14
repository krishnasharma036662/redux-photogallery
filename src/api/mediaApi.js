import axios from "axios"
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY

export async function fetchPhotos(query,page=1,per_page=20){
   if (!UNSPLASH_KEY) throw new Error("Missing VITE_UNSPLASH_KEY in root .env")
   const res  = await axios.get("https://api.unsplash.com/search/photos",{
    params:{query,page,per_page},
    headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
   })
   return res.data;
}

export async function fetchVideos(query,page=1,per_page=20){
   if (!PEXELS_KEY) throw new Error("Missing VITE_PEXELS_KEY in root .env")
   const res  = await axios.get("https://api.pexels.com/videos/search",{
    params:{query,page,per_page},
    headers:{Authorization:PEXELS_KEY}
   })
   return res.data;
}
