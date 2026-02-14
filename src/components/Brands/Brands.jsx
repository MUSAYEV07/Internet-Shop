import './Brands.css'
import versace from './images/versace.png'
import zara from './images/zara.png'
import gucci from './images/gucci.png'
import prada from './images/prada.png'
import calvinklein from './images/calvinklein.png'

function Brands() {
  return (
    <section className="brands">
      <div className="container">
        <div className="brands-container">
          <div><img src={versace} alt="Versace" /></div>
          <div><img src={zara} alt="Zara" /></div>
          <div><img src={gucci} alt="Gucci" /></div>
          <div><img src={prada} alt="Prada" /></div>
          <div><img src={calvinklein} alt="Calvin Klein" /></div>
        </div>
      </div>
    </section>
  )
}

export default Brands