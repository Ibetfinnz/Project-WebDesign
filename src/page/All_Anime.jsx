import '../css/All_Anime.css'
import Header from './Header'
import Footer from './Footer'
import animenews from '../AllAMN.json'
import eye from '../assets/eye.png'
import time from '../assets/Time.png'
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'
import Pagination from './Pagination.jsx'

function All_Anime() {
    const location = useLocation()
    const [selectCategory, setselectCategory] = useState('all')
    const [searchanime, setsearchanime] = useState('');
    const [sortByDate, setsortByDate] = useState('all');
    const [sortByPopular, setsortByPopular] = useState('all');
    const navigator = useNavigate()
    useEffect(() => {
        if (location.state?.category) {
            setselectCategory(location.state.category)
        }
    }, [location.state])

    const filercategory = animenews.filter((item) =>{
        const matchesCategory = selectCategory === 'all' || item.categories === selectCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchanime.toLowerCase());
        return matchesCategory && matchesSearch;
    }).sort((a, b) => {
        if (sortByDate === 'newest'){
            return new Date(b.Time) - new Date(a.Time);
        }else if (sortByDate ==='oldest'){
            return new Date(a.Time) - new Date(b.Time);
        }
        if (sortByPopular === 'mostviewed'){
            return b.view - a.view;
        }else if (sortByPopular === 'leastviewed'){
            return a.view - b.view;
        }
        return 0;
    });
    const [currentpage, setcurrentpage] = useState(1);
    const [itemsperpage] = useState(12);

    const indexoflastitem = currentpage * itemsperpage;
    const indexoffirstitem = indexoflastitem - itemsperpage;

    const currentAnime = filercategory.slice(indexoffirstitem, indexoflastitem);
  return (
    <>
      <Header />
      <div id='div-main'>
        <div className='back_home'>
            <a href="/"> <span>←</span>กลับหน้าหลัก</a>
        </div>
        <div id='filter-bar'>
            <div id='search-bar'>
                <h4>ค้นหาข่าว</h4>
                <input type="text" placeholder='ค้นหาข่าว' onChange={(e) => setsearchanime(e.target.value)}/>
            </div>
            <div id='categories-bar'>
                <h4>หมวดหมู่</h4>
                <select
                value={selectCategory}
                onChange={(e) => setselectCategory(e.target.value)}
                >
                    <option value="all">เลือกหมวดหมู่</option>
                    <option value="Anime">Anime</option>
                    <option value="Manga">Manga</option>
                    <option value="Novel">Novel</option>
                </select>
            </div>
            <div id='sord_day'>
                <h4>เรียงตามวันที่</h4>
                <select
                value={sortByDate}
                onChange={(e) => setsortByDate(e.target.value)}>
                    <option value="all">เรียงตามวัน</option>
                    <option value="newest">ใหม่ล่าสุด</option>
                    <option value="oldest">เก่าสุด</option>
                </select>
            </div>
            <div id='sord_Popular'>
                <h4>เรียงตามยอดนิยม</h4>
                <select
                value={sortByPopular}
                onChange={(e)=> setsortByPopular(e.target.value)}>
                    <option value="all">เรียงตามยอดวิว</option>
                    <option value="mostviewed">ยอดวิวสูงสุด</option>
                    <option value="leastviewed">ยอดวิวต่ำสุด</option>
                </select>
            </div>
        </div>
        <div id='anime_all'>
            {currentAnime.map((item) =>(
                <div className='anime-news-card' onClick={ () => (navigator(`/Anime/${item.id}`))}>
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
        <Pagination 
                    totalPosts={filercategory.length} 
                    postsPerPage={itemsperpage} 
                    setCurrentPage={setcurrentpage}
                    currentPage={currentpage}
                />
      </div>
      <Footer />
    </>
    )
}
export default All_Anime