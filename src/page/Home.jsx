import '../css/Home.css'
import Header from './Header'
import Footer from './footer'
import animenews from '../AllAMN.json'
import onair from '../AnimeOn-Air.json'
import star from '../assets/star.png'
import grap from '../assets/grap.png'
import eye from '../assets/eye.png'
import time from '../assets/Time.png'
import on_air from '../assets/on_air.png'
import { useNavigate } from 'react-router-dom'

function Home() {
  const firstanime = animenews[0];
  const navigate = useNavigate();

  const sortanime = [...animenews].sort((a, b) => {
    return new Date(b.Time) - new Date(a.Time);
  })
  const viwesort = [...animenews].sort((a, b) => {
    return b.view - a.view
  })

  const getDayname = () => {
    const day = [
      "วันอาทิตย์",
    "วันจันทร์",
    "วันอังคาร",
    "วันพุธ",
    "วันพฤหัสบดี",
    "วันศุกร์",
    "วันเสาร์"
    ];
    const today = new Date();
    return day[today.getDay()];
  };

  const today_anime = [...onair].filter((item) => {
    return getDayname() == item.day;
  })

  return (
    <>
      <Header />
      <div id='div-main'>
        <div className='first-anime' onClick={() => navigate(`/Anime/${firstanime.id}`)}>
          <img src={firstanime.img} alt="First Anime" />
          <p id='news-top'>ข่าวเด่น</p>
          <h2 id="first-anime-title">{firstanime.name}</h2>
          <p>{firstanime.detail}</p>
        </div>
        <div id='detail_1'>
          <div id='detail_2'>
            <div id='detail_head'>
              <img src={star} alt="star" id='star'/>
              <h2>ข่าวล่าสุด</h2>
              <div className='back_home'>
                <a href="/Anime"> ดูทั้งหมด<span>→</span></a>
              </div>
            </div>
            <div id='detail_content'>
              {sortanime.slice(0, 6).map((item) =>(
                <div className='anime-news-card' onClick={() => navigate(`/Anime/${item.id}`)}>
                  <img src={item.img} alt={item.name} />
                  <h5 id='type'>{item.categories}</h5>
                  <h3>{item.name}</h3>
                  <p id='detail'>{item.detail}</p>
                  <div className='time_view'>
                    <img src={time} alt="time" />
                    <p className='time'>{item.Time}</p>
                    <img src={eye} alt="eye" />
                    <p className='time'>{item.view}</p>
                  </div>
                </div>
            ))}
            </div>
          </div>
          <div id ='detail_ad'>
            <div id='ad1'>
              <div id='news-grap'>
                <img src={grap} alt="grap" id='grap' />
                <h3>ข่าวยอดนิยม</h3>
              </div>
              {viwesort.slice(0,4).map((item , index) => (
                <div className='popular-news-card' onClick={() => navigate(`/Anime/${item.id}`)}>
                  <h4>{index + 1}</h4>
                  <img src={item.img} alt={item.name} className='img_name'/>
                  <h5>{item.name}</h5>
                </div>
              ))}
            </div>
            <div id='ad2'>
              <div id='news-grap-2'>
                <img src={on_air} alt="b1" id='b1' />
                <h3>ตารางออนแอร์ Anime ประจำวัน</h3>
              </div>
              {today_anime.slice(0,4).map((item, index) => (
                  <div className='schedule-card' onClick={() => navigate("/On_Air_Anime")}>
                      <h4>{index + 1}</h4>
                      <img className='onair-logo-1' src={item.img} alt={item.name} />
                      <div className='schedule-card-name'>
                        <h5>{item.name}</h5>
                        <p>{item.type}</p>
                        <div className='schedule-card-img'>
                          {item["On-Air"].map((URLimg, id) =>(
                            <img key={id} className='onair-logo' src={URLimg} alt="Platform Logo" />
                          ))}
                        </div>
                      </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}



export default Home
