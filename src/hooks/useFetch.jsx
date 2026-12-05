import React, { useEffect, useState } from "react";


const useFetch = (url) => {

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!url) return;

        async function getImages()
        {
            try {

                let response = await fetch(url, {headers : {Authorization : `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`}})
                
                if (!response.ok) {
                    const errorBody = await response.text();
                    throw new Error(`HTTP ${response.status}: ${errorBody}`);
                }

                const result = await response.json()
                setData(result)

            }
            catch (err){
                console.error(err)
            }finally{
                setLoading(false)
            }
        }

        getImages()
    }, [url])

    return [data, loading];
}

export default useFetch