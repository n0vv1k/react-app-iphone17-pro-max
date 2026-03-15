import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Camera, Battery, Zap, Monitor, ShieldCheck } from 'lucide-react';
import './App.css';

// Импорт ваших фото
import heroImg from './assets/iphone17promax.avif';
import cpuImg from './assets/apple_a19_pro.jpg';
import cameraImg from './assets/d07423c864700e9429b9825c3ef33b1b.jpg';
import glassImg from './assets/d6329e0aca8619e5c1f781f88b7b94e8.jpg';

function FeatureCard({ icon, title, text, bgImg }) {
  return (
    <motion.div
      className="glass-card"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${bgImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '320px'
      }}
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div style={{ marginBottom: '15px' }}>{icon}</div>
      <h3 style={{ fontSize: '1.6rem', marginBottom: '12px', fontWeight: 'bold' }}>{title}</h3>
      <p style={{ color: '#bbb', lineHeight: '1.6', fontSize: '1rem' }}>{text}</p>
    </motion.div>
  );
}

function App() {
  return (
    <div className="app-container">
      {/* 1. Навигация */}
      <nav className="navbar">
        <div className="glass-card nav-content">
          <span className="logo">iPhone 17 Pro Max</span>
          <button className="buy-button">Предзаказ</button>
        </div>
      </nav>

      {/* 2. Hero Секция */}
      <section className="section hero">
        <motion.h1
          className="hero-title silver-text"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Чистое серебро. <br /> Чистая мощь.
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          iPhone 17 Pro Max в новом исполнении Silver. <br />
          Сочетание зеркального блеска металла и невероятной прочности.
        </motion.p>
        <div className="iphone-mockup silver-border">
          <img src={heroImg} alt="iPhone 17 Pro Max Silver" className="mockup-img" />
        </div>
      </section>

      {/* 3. Секция Сравнения (Производительность) */}
      <section className="section compare">
        <div className="glass-card compare-box">
          <h2 className="section-title">Сильнее, чем когда-либо.</h2>
          <div className="stats">
            <div className="stat-item">
              <span className="stat-val">30%</span>
              <p>Быстрее графика GPU</p>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-val">2x</span>
              <p>Эффективнее охлаждение</p>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-val">24ч</span>
              <p>Работа без подзарядки</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Секция Дисплея (Новый контент!) */}
      <section className="section display-promo">
        <div className="content-wrapper">
          <Monitor size={50} color="#d4ff00" style={{ marginBottom: '20px' }} />
          <h2 className="section-title">Дисплей ProMotion 2.0</h2>
          <p className="description-text">
            Новая панель с частотой обновления 144 Гц и пиковой яркостью 3500 нит.
            Ваш контент выглядит живым даже под прямыми солнечными лучами.
          </p>
        </div>
      </section>

      {/* 5. Сетка Характеристик */}
      <section className="section specs">
        <h2 className="section-title" style={{ marginBottom: '40px' }}>Что нового?</h2>
        <div className="specs-grid">
          <FeatureCard
            icon={<Cpu size={40} color="#d4ff00" />}
            title="Чип A19 Pro"
            text="Первый в мире 2-нанометровый процессор. Мощь, которая меняет представление о мобильных играх."
            bgImg={cpuImg}
          />
          <FeatureCard
            icon={<Camera size={40} color="#d4ff00" />}
            title="Пространственное видео"
            text="Снимайте моменты в 3D и погружайтесь в них снова с помощью Apple Vision Pro."
            bgImg={cameraImg}
          />
          <FeatureCard
            icon={<ShieldCheck size={40} color="#d4ff00" />}
            title="Liquid Glass"
            text="Новый стандарт прочности. Аэрокосмический титан и стекло, которое невозможно поцарапать."
            bgImg={glassImg}
          />
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="footer">
        <p>© 2026 Apple Inc. Все права защищены.</p>
        <div className="footer-links">
          <span>Политика конфиденциальности</span>
          <span>Условия использования</span>
        </div>
      </footer>
    </div>
  );
}

export default App;