import '../css/header.css'
import { useState } from 'react';
import animenews from '../AllAMN.json'
import user from '../assets/user.png'
import { useNavigate } from 'react-router-dom';
function Header() {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate()

    const filterallanime = animenews.filter((item) =>{
        return item.name.toLowerCase().includes(searchTerm.toLowerCase())
    })

  return(
    <div id='nav1'>
        <a id='Main' href="/">MangaNew</a>
        <a id='link' href="/">หน้าแรก</a>
        <a id='link' href="/Anime">หมวดหมู่</a>
        <a id='link' href="/On_Air_Anime">ตารางออนแอร์</a>
        <div className='container-search'>
          <input id='search' type="text" placeholder='ค้นหาข่าว' onChange={(e) => setSearchTerm(e.target.value)} value={searchTerm}/>
            {searchTerm && (
              <div className='top-search'>
                {filterallanime.length > 0 ? (
                    filterallanime.slice(0, 5).map((item) => (
                      <div key={item.id} className='search-item' onClick={() => {navigate(`/Anime/${item.id}`); setSearchTerm('');}}>
                        <img src={item.img} alt={item.name} className='img-search'/>
                        <p className='p-search'>{item.name}</p>
                      </div>
                    ))
                ) : (
                  <div className='search-item'>ไม่พบข้อมูลที่ค้นหา</div>
                )
              }
              </div>
            )}
        </div>
      </div>
  )
}

export default Header;