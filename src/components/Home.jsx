import { Link } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'
import { money, products } from '../data/products'
import { Arrow } from './Ui'

export function Home() {
  useTitle('')

  return (
    <>
      <section className="hero">
        <div className="hero__meta"><span>WARSZTAT CYFROWY / 2026</span><span>PL / EU</span></div>
        <h1>RÓB<br /><em>RZECZY.</em></h1>
        <div className="hero__image">
          <img src={`${import.meta.env.BASE_URL}assets/bambu-lab-p1s-drukarka-3d.webp`} alt="Drukarka 3D Bambu Lab" />
          <div className="hero__stamp">DRUKUJ<br />COŚ</div>
        </div>
        <div className="hero__copy">
          <p>Maszyny, filament i brutalna precyzja do produkcji wszystkiego — od prototypu po zamówienie.</p>
          <Link to="/shop" className="cta">ZOBACZ SPRZĘT <Arrow /></Link>
        </div>
      </section>
      <section className="top-products">
        <div className="top-products__head">
          <h2>TOP 3</h2>
          <Link to="/shop">Wszystkie modele ↗</Link>
        </div>
        <div className="top-products__grid">
          {products.slice(0, 3).map((product, index) => (
            <article className="top-product" key={product.id}>
              <div className="top-product__top"><span>{String(index + 1).padStart(2, '0')}</span><span className="tag">{product.tag}</span></div>
              <Link className="top-product__image" to={`/shop/${product.id}`}><img loading="lazy" src={product.image} alt={`${product.maker} ${product.name}`} /></Link>
              <div className="top-product__info">
                <div><small>{product.maker}</small><h3>{product.name}</h3></div>
                <strong>{money(product.price)}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="landing-panels">
        <article className="landing-panel landing-panel--orange">
          <span className="landing-panel__index">01 / USE CASE</span>
          <h2>PROTOTYPUJ<br />BEZ<br />ZWŁOKI.</h2>
          <p>Od pomysłu na serwetce do działającego prototypu w kilka godzin.</p>
        </article>
        <article className="landing-panel landing-panel--image">
          <img loading="lazy" src={`${import.meta.env.BASE_URL}assets/drukarka-3d-bambu-lab-a2l.webp`} alt="Drukarka 3D w warsztacie" />
          <span className="landing-panel__caption">Warsztat / biuro / fablab</span>
        </article>
        <article className="landing-panel landing-panel--acid">
          <span className="landing-panel__index">02 / PRODUKCJA</span>
          <h2>MAŁE SERIE.<br />DUŻY IMPACT.</h2>
          <p>Projektuj części użytkowe, narzędzia i elementy wymieniane na żądanie.</p>
        </article>
      </section>
      <section className="process-panel">
        <div className="process-panel__head">
          <span>JAK TO DZIAŁA</span>
          <h2>OD MODELU<br />DO WYDRUKU.</h2>
        </div>
        <ol className="process-panel__steps">
          <li><b>01</b><strong>WYBIERZ</strong><p>Dobierz maszynę do materiału i skali projektu.</p></li>
          <li><b>02</b><strong>PRZYGOTUJ</strong><p>Załaduj model i ustaw parametry druku.</p></li>
          <li><b>03</b><strong>DRUKUJ</strong><p>Uruchom wydruk i kontroluj postęp zdalnie.</p></li>
          <li><b>04</b><strong>WYKORZYSTAJ</strong><p>Wykończ część i wprowadź ją do pracy.</p></li>
        </ol>
      </section>
      <section className="signal-panel">
        <p>NOWY PROJEKT?</p>
        <h2>WYDRUKUJMY<br />GO.</h2>
        <Link to="/contact">Porozmawiajmy ↗</Link>
      </section>
      <section className="manifest">
        <div className="manifest__number">01</div>
        <div className="manifest__text"><h2>NIC NIE<br />ZOSTAJE<br /><em>WIRTUALNE.</em></h2><p>Nie sprzedajemy gadżetów do szuflady. Dobieramy maszyny do realnych pomysłów i pracy.</p></div>
        <img loading="lazy" src={`${import.meta.env.BASE_URL}assets/drukarka-3d-original-prusa-xl-5-glowic-zmontowana-critical-infrastructure-edition.webp`} alt="Prusa XL" />
      </section>
    </>
  )
}
