<template>
  <div class="gallery-page">
    <section class="gallery-section">
      <div class="gallery-container">
        <h2 data-aos="fade-up">工艺展示</h2>
        <div class="gallery-grid">
          <div class="gallery-item" data-aos="fade-up">
            <img src="https://picsum.photos/seed/gallery1/600/400" alt="柿子饼制作过程" class="gallery-image">
            <div class="gallery-overlay">
              <h3>制作过程</h3>
              <p>传统手工制作工艺展示</p>
            </div>
          </div>
          <div class="gallery-item" data-aos="fade-up" data-aos-delay="100">
            <img src="https://picsum.photos/seed/gallery2/600/400" alt="成品展示" class="gallery-image">
            <div class="gallery-overlay">
              <h3>成品展示</h3>
              <p>金黄诱人的柿子饼</p>
            </div>
          </div>
          <div class="gallery-item" data-aos="fade-up" data-aos-delay="200">
            <img src="https://picsum.photos/seed/gallery3/600/400" alt="包装展示" class="gallery-image">
            <div class="gallery-overlay">
              <h3>包装展示</h3>
              <p>精美礼盒包装</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.gallery-page {
  padding-top: 80px;
  min-height: 100vh;
}

.gallery-section {
  padding: 3rem 0;
  background-color: #f9f9f9;
}

.gallery-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.gallery-container h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.gallery-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-overlay {
  position: absolute;
  bottom: -100%;
  left: 0;
  width: 100%;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  transition: bottom 0.3s ease;
}

.gallery-item:hover .gallery-overlay {
  bottom: 0;
}

.gallery-item:hover .gallery-image {
  transform: scale(1.1);
}
</style>
