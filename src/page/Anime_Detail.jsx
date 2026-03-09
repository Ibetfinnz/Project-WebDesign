import { useState, useEffect } from 'react'
import Header from './Header'
import Footer from './footer'
import '../css/Anime_Detail.css'
import animenews from '../AllAMN.json'
import { useParams } from 'react-router-dom';
import pen from '../assets/pen.png'
import { useNavigate } from 'react-router-dom'


function Anime_Detail(){
    const { id } = useParams();
    const anime = animenews.find(item => item.id === parseInt(id))
    const navigate = useNavigate()

    const [liked, setLiked] = useState(false)
    const [likeCount, setLikeCount] = useState(anime.like)
    const [animate, setAnimate] = useState(false)
    useEffect(() => {
        setLikeCount(anime.like)
        setLiked(false)
        setAnimate(false)
    }, [id])
    const handleLike = () => {
        setAnimate(true)
        setTimeout(() => setAnimate(false), 300)
        if (liked) {
            setLikeCount(prev => prev - 1)
        } else {
            setLikeCount(prev => prev + 1)
        }
        setLiked(prev => !prev)
    }

    const radom_anime = [...animenews].sort(() => Math.random() - 0.5)
    const unique_anime = radom_anime.filter((item) => {
        return item.id !== anime.id
    })
    const anime_1 = unique_anime[0]

    return (
        <>
            <Header />
            <div id='div-main'>
                <div className='div_main_detail'>
                    <div id='div_detail'>
                        <div className='back_home'>
                            <a href="/"> <span>←</span>กลับหน้าหลัก</a>
                        </div>
                        <img src={anime.img} alt="anime" id='img_detail'/>
                        <h3 id='head_detail'>{anime.name}</h3>
                        {anime.detail_list.map((item) => (
                            <p className='in_detail'>{item}</p>
                        ))}
                        <div id='summary'>
                            <div id='summary_1'>
                                <img src={pen} alt="pen" />
                                <h3>สรุป</h3>
                            </div>
                            <p>{anime.summary}</p>
                        </div>
                        <div id='comment_heart'>
                            <button
                                onClick={handleLike}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '8px 12px',
                                    borderRadius: '20px',
                                    transition: 'background 0.2s',
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: '24px',
                                        display: 'inline-block',
                                        transition: 'transform 0.15s ease',
                                        background: liked ? 'rgba(255, 255, 255)' : 'rgba(255, 255, 255)',
                                    }}
                                >
                                    {liked ? '❤️' : '🤍'}
                                </span>
                                <span style={{
                                    fontSize: '14px',
                                    color: liked ? '#e53e3e' : '#888',
                                    fontWeight: '600',
                                    transition: 'color 0.2s',
                                    background: liked ? 'rgba(255, 255, 255)' : 'rgba(255, 255, 255)',
                                }}>
                                    {likeCount.toLocaleString()}
                                </span>
                            </button>
                        </div>
                    </div>
                    <div id='detail_new'>
                        <h3>ข่าวที่เกี่ยวข้อง</h3>
                        <div id='anime_one' onClick={() => navigate(`/Anime/${anime_1.id}`)}>
                            <img src={anime_1.img} alt={anime_1.name} id='img_detail_1' />
                            <h4 id='h4_anime'>{anime_1.name}</h4>
                        </div>
                        {unique_anime.slice(1, 6).map((item, index) => (
                            <div className='card-anime' onClick={() => navigate(`/Anime/${item.id}`)}>
                                <img src={item.img} alt={item.name} />
                                <h4>{item.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Anime_Detail;