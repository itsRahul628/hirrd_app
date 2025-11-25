import { useSession } from "@clerk/clerk-react";
import { useState } from "react";

const useFetch = (cb, options = {}) => {
     const [data, setData] = useState(undefined);
     const [loading, setloading] = useState(null);
     const [error, setError] = useState(null);
     
      const { isLoaded, session } = useSession();
     
     //down there, logic for fetching our data
      
  const fn = async (...args) => {
    if (!isLoaded || !session) {
      console.warn("Session not ready yet");
      return;
    }
        setloading(true);
        setError(null);
          
        try{
            const supabaseAccessToken = await session.getToken();
            const response = await cb(supabaseAccessToken, options, ...args)
            setData(response)
        }catch (error) {
            setError(error);
        }finally {
            setloading(false);
        }
     }

     return {fn, data,loading,error};
}

export default useFetch