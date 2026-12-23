import { useEffect, useState } from "react";

// Requests currently in flight, by URL. When two components ask for the same
// URL at the same moment (e.g. the intro loader and the Hero), only one
// request is sent to Unsplash and both get the result.
const inflight = new Map()

function fetchJson(url) {
    if (!inflight.has(url)) {
        const request = (async () => {
            let response = await fetch(url, {headers : {Authorization : `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`}})

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(`HTTP ${response.status}: ${errorBody}`);
            }

            return response.json()
        })()
        inflight.set(url, request)
        request.finally(() => inflight.delete(url)).catch(() => {})
    }
    return inflight.get(url)
}

const useFetch = (url) => {

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!url) return;

        async function getImages()
        {
            try {

                const result = await fetchJson(url)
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
