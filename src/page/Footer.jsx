import '../css/footer.css'
import { useNavigate } from 'react-router-dom'

function Footer() {
  const navigate = useNavigate()

  const goToCategory = (category) => {
    navigate('/Anime', { state: { category } })
  }

  return(
    <div id="footer">
        <div id="footer-content">
            <div className="footer-column">
                <a id="footer-brand" href="">MangaNew</a>
                <p className="descrinion">แหล่งรวมข่าวสารอนิเมะ Manga และความบันเทิงญี่ปุ่นที่ครบครันที่สุด</p>
            </div>

            <div className="footer-column">
                <p className="column-title">เมนูหลัก</p>
                <a href="/">หน้าแรก</a>
                <a href="/On_Air_Anime">ตารางออนแอร์</a>
                <a href="/Anime">ข่าวล่าสุด</a>
            </div>

            <div className="footer-column">
                <p className="column-title">หมวดหมู่</p>
                <a onClick={() => goToCategory('Anime')} style={{cursor:'pointer'}}>Anime</a>
                <a onClick={() => goToCategory('Manga')} style={{cursor:'pointer'}}>Manga</a>
                <a onClick={() => goToCategory('Novel')} style={{cursor:'pointer'}}>Novel</a>
            </div>
        </div>
        <div id="footer-copyright">
            <p>© 2024 MangaNew. All Rights Reserved.</p>
        </div>
    </div>
  )
}
export default Footer;