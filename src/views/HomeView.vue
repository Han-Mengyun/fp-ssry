<template>
  <div>
    <!-- Hero Section with Swiper -->
    <header class="hero">
      <div class="swiper hero-swiper" ref="heroSwiperRef">
        <div class="swiper-wrapper">
          <div class="swiper-slide" style="background-image: url('https://picsum.photos/seed/shizibing1/1920/1080')"></div>
          <div class="swiper-slide" style="background-image: url('https://picsum.photos/seed/shizibing2/1920/1080')"></div>
          <div class="swiper-slide" style="background-image: url('https://picsum.photos/seed/shizibing3/1920/1080')"></div>
          <div class="swiper-slide" style="background-image: url('https://picsum.photos/seed/shizibing4/1920/1080')"></div>
        </div>
        <div class="swiper-pagination hero-pagination"></div>
      </div>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1 data-aos="fade-up">富平柿子饼</h1>
        <p data-aos="fade-up" data-aos-delay="200">传承百年工艺 品味陕西美食</p>
        <a href="#about" class="cta-button" data-aos="fade-up" data-aos-delay="400">了解更多</a>
      </div>
    </header>

    <!-- About Section -->
    <section id="about" class="about-section">
      <div class="section-container">
        <h2 data-aos="fade-up">关于富平柿子饼</h2>
        <div class="about-content">
          <div class="about-text" data-aos="fade-right">
            <p>富平柿子饼是陕西省富平县传统特色美食，具有悠久的历史文化。采用当地优质柿子，经过传统工艺精心制作，口感独特，营养丰富。</p>
            <p>每一块柿子饼都凝聚着匠人的智慧和对美食的追求，是富平人引以为豪的特产。</p>
          </div>
          <div class="about-image" data-aos="fade-left">
            <img src="https://picsum.photos/seed/about-shizibing/600/400" alt="富平柿子饼">
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="section-container">
        <h2 data-aos="fade-up">产品特色</h2>
        <div class="feature-grid">
          <div class="feature-card" data-aos="fade-up">
            <div class="feature-icon">🌟</div>
            <h3>传统工艺</h3>
            <p>百年传承，精湛技艺</p>
          </div>
          <div class="feature-card" data-aos="fade-up" data-aos-delay="200">
            <div class="feature-icon">🍊</div>
            <h3>优质原料</h3>
            <p>精选当地鲜柿</p>
          </div>
          <div class="feature-card" data-aos="fade-up" data-aos-delay="400">
            <div class="feature-icon">👨‍🍳</div>
            <h3>匠心制作</h3>
            <p>纯手工打造</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="process-section">
      <div class="section-container">
        <h2 data-aos="fade-up">柿子饼制作工艺</h2>
        <div class="process-grid">
          <div class="process-card" data-aos="zoom-in">
            <div class="process-icon">🍂</div>
            <h3>选材</h3>
            <p>精选当季成熟柿子</p>
          </div>
          <div class="process-card" data-aos="zoom-in" data-aos-delay="200">
            <div class="process-icon">🔪</div>
            <h3>去核</h3>
            <p>仔细去除柿子核</p>
          </div>
          <div class="process-card" data-aos="zoom-in" data-aos-delay="400">
            <div class="process-icon">🔥</div>
            <h3>制饼</h3>
            <p>传统手工压制成型</p>
          </div>
          <div class="process-card" data-aos="zoom-in" data-aos-delay="600">
            <div class="process-icon">🌞</div>
            <h3>晾晒</h3>
            <p>自然晾晒增添风味</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Swiper from 'swiper'
import { EffectFade, Autoplay, Pagination } from 'swiper/modules'

const heroSwiperRef = ref(null)

onMounted(() => {
  new Swiper(heroSwiperRef.value, {
    modules: [EffectFade, Autoplay, Pagination],
    loop: true,
    effect: 'fade',
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.hero-pagination',
      clickable: true
    },
    speed: 1000
  })
})
</script>

<style scoped>
.hero {
  position: relative;
  height: 100vh;
  overflow: hidden;
}

.hero-swiper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.hero-swiper .swiper-slide {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 10;
}

.hero-content {
  position: relative;
  z-index: 20;
  color: white;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.hero-content h1 {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.5rem;
  margin-bottom: 2rem;
}

.cta-button {
  display: inline-block;
  padding: 12px 30px;
  background-color: #ff6b00;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.cta-button:hover {
  background-color: #ff8c00;
}

.section-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.about-section {
  padding: 5rem 0;
  background-color: #f9f9f9;
}

.about-section h2,
.features h2,
.process-section h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
}

.about-text p {
  margin-bottom: 1rem;
  line-height: 1.8;
  color: #555;
}

.about-image img {
  width: 100%;
  border-radius: 10px;
}

.features {
  padding: 5rem 0;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.feature-card {
  text-align: center;
  padding: 2rem;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.process-section {
  padding: 5rem 0;
  background-color: #f9f9f9;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.process-card {
  background-color: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.process-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.process-card h3 {
  margin-bottom: 0.5rem;
  font-weight: bold;
}

@media screen and (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }

  .hero-content p {
    font-size: 1.2rem;
  }

  .about-content {
    grid-template-columns: 1fr;
  }
}
</style>
