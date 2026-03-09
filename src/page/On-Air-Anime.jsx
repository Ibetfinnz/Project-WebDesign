import '../css/On-Air-Anime.css'
import Header from './Header'
import Footer from './footer'
import anime_air from '../AnimeOn-Air.json'
import TVb from '../assets/TVblue.png'
import TVp from '../assets/TVping.png'
import arrowleft from '../assets/arrow-left.png'
import { useState } from 'react';

function OnAnime(){
    const SundayAnime = [...anime_air].filter((item) => {
        return item.day === "วันอาทิตย์"
    })
    const MondayAnime = [...anime_air].filter((item) => {
        return item.day === "วันจันทร์"
    })
    const TuesdayAnime = [...anime_air].filter((item) => {
        return item.day === "วันอังคาร"
    })
    const WednesdayAnime = [...anime_air].filter((item) => {
        return item.day === "วันพุธ"
    })
    const ThursdayAnime = [...anime_air].filter((item) => {
        return item.day === "วันพฤหัสบดี"
    })
    const FridayAnime = [...anime_air].filter((item) => {
        return item.day === "วันศุกร์"
    })
    const SaturdayAnime = [...anime_air].filter((item) => {
        return item.day === "วันเสาร์"
    })
    return(
        <>
            <Header />
            <div id='div-main'>
                <div className='back_home'>
                            <a href="/"> <span>←</span>กลับหน้าหลัก</a>
                        </div>
                <h2 id='on-air'>ตารางออนแอร ์Anime</h2>
                <div className='div-all'>
                    <div className='anime-day'>
                        <h4 className='day'>วันอาทิตย์</h4>
                        <img src={TVp} alt="TV" />
                    </div>
                    <div id='anime_onair'>
                        {SundayAnime.map((item) =>(
                            <div className='anime-news-card-air'>
                                <img src={item.img} alt={item.name} className='pageanime' />
                                <h3>{item.name}</h3>
                                <div className='type_tv'>
                                    <p>{item.type}</p>
                                    <div className='bouton-card'>
                                        {item["On-Air"].map((URLimg, id) =>(
                                            <img key={id} className='onair-logo-2' src={URLimg} alt="Platform Logo" />
                                        ))}
                                        <a href={item.trailer} target="_blank">ดูตัวอย่าง →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='div-all'>
                    <div className='anime-day'>
                        <h4 className='day'>วันจันทร์</h4>
                        <img src={TVb} alt="TV" />
                    </div>
                    <div id='anime_onair'>
                        {MondayAnime.map((item) =>(
                            <div className='anime-news-card-air'>
                                <img src={item.img} alt={item.name} className='pageanime' />
                                <h3>{item.name}</h3>
                                <div className='type_tv'>
                                    <p>{item.type}</p>
                                    <div className='bouton-card'>
                                        {item["On-Air"].map((URLimg, id) =>(
                                            <img key={id} className='onair-logo-2' src={URLimg} alt="Platform Logo" />
                                        ))}
                                        <a href={item.trailer} target="_blank">ดูตัวอย่าง →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='div-all'>
                    <div className='anime-day'>
                        <h4 className='day'>วันอังคาร</h4>
                        <img src={TVp} alt="TV" />
                    </div>
                    <div id='anime_onair'>
                        {TuesdayAnime.map((item) =>(
                            <div className='anime-news-card-air'>
                                <img src={item.img} alt={item.name} className='pageanime' />
                                <h3>{item.name}</h3>
                                <div className='type_tv'>
                                    <p>{item.type}</p>
                                    <div className='bouton-card'>
                                        {item["On-Air"].map((URLimg, id) =>(
                                            <img key={id} className='onair-logo-2' src={URLimg} alt="Platform Logo" />
                                        ))}
                                        <a href={item.trailer} target="_blank">ดูตัวอย่าง →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='div-all'>
                    <div className='anime-day'>
                        <h4 className='day'>วันพุธ</h4>
                        <img src={TVb} alt="TV" />
                    </div>
                    <div id='anime_onair'>
                        {WednesdayAnime.map((item) =>(
                            <div className='anime-news-card-air'>
                                <img src={item.img} alt={item.name} className='pageanime' />
                                <h3>{item.name}</h3>
                                <div className='type_tv'>
                                    <p>{item.type}</p>
                                    <div className='bouton-card'>
                                        {item["On-Air"].map((URLimg, id) =>(
                                            <img key={id} className='onair-logo-2' src={URLimg} alt="Platform Logo" />
                                        ))}
                                        <a href={item.trailer} target="_blank">ดูตัวอย่าง →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='div-all'>
                    <div className='anime-day'>
                        <h4 className='day'>วันพฤหัสบดี</h4>
                        <img src={TVp} alt="TV" />
                    </div>
                    <div id='anime_onair'>
                        {ThursdayAnime.map((item) =>(
                            <div className='anime-news-card-air'>
                                <img src={item.img} alt={item.name} className='pageanime' />
                                <h3>{item.name}</h3>
                                <div className='type_tv'>
                                    <p>{item.type}</p>
                                    <div className='bouton-card'>
                                        {item["On-Air"].map((URLimg, id) =>(
                                            <img key={id} className='onair-logo-2' src={URLimg} alt="Platform Logo" />
                                        ))}
                                        <a href={item.trailer} target="_blank">ดูตัวอย่าง →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='div-all'>
                    <div className='anime-day'>
                        <h4 className='day'>วันศุกร์</h4>
                        <img src={TVb} alt="TV" />
                    </div>
                    <div id='anime_onair'>
                        {FridayAnime.map((item) =>(
                            <div className='anime-news-card-air'>
                                <img src={item.img} alt={item.name} className='pageanime' />
                                <h3>{item.name}</h3>
                                <div className='type_tv'>
                                    <p>{item.type}</p>
                                    <div className='bouton-card'>
                                        {item["On-Air"].map((URLimg, id) =>(
                                            <img key={id} className='onair-logo-2' src={URLimg} alt="Platform Logo" />
                                        ))}
                                        <a href={item.trailer} target="_blank">ดูตัวอย่าง →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                    <div className='anime-day'>
                        <h4 className='day'>วันเสาร์</h4>
                        <img src={TVp} alt="TV" />
                    </div>
                    <div id='anime_onair'>
                        {SaturdayAnime.map((item) =>(
                            <div className='anime-news-card-air'>
                                <img src={item.img} alt={item.name} className='pageanime' />
                                <h3>{item.name}</h3>
                                <div className='type_tv'>
                                    <p>{item.type}</p>
                                    <div className='bouton-card'>
                                        {item["On-Air"].map((URLimg, id) =>(
                                            <img key={id} className='onair-logo-2' src={URLimg} alt="Platform Logo" />
                                        ))}
                                        <a href={item.trailer} target="_blank">ดูตัวอย่าง →</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>
            <Footer />
        </>
    )
}

export default OnAnime