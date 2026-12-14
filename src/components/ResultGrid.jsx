
import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos, fetchVideos } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useEffect } from 'react'
import ResultCard from './ResultCard'

const ResultGrid = () => {

    const dispatch = useDispatch()
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

    useEffect(function() {
        if (!query) return
        let cancelled = false
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = []
                if (activeTab == 'photos') {
                    let response = await fetchPhotos(query)                    
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        url:item.links.html
                    }))
                }
                if (activeTab == 'videos') {
                    let response = await fetchVideos(query)
                    

                    data = response.videos.filter(item => item.video_files?.some(file => file.link)).map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.user.name || 'video',
                        thumbnail: item.image,
                        src: item.video_files.find(file => file.link)?.link,
                        url:item.url
                    }))
                }
                if (!cancelled) dispatch(setResults(data))

            } catch (err) {
                if (!cancelled) dispatch(setError(err.response?.data?.errors?.join?.(", ") || err.message))
            }
        }
        getData()
        return () => { cancelled = true }
    }, [query, activeTab,dispatch])

    if (error) return <h1 className="px-10 text-red-400">Error: {error}</h1>
    if (loading) return <h1>Loading...</h1>

    return (
        <div className='flex justify-between w-full flex-wrap gap-6 overflow-auto px-10'>
            {results.map((item, idx) => {
                return <div key={idx}>
                    <ResultCard item={item} />
                </div>
            })}
        </div>
    )
}

export default ResultGrid