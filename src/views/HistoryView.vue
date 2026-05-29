<template>
  <div class="history-page">
    <section class="history-container">
      <div class="timeline">
        <div class="timeline-item" data-aos="fade-right">
          <div class="timeline-content">
            <h3>1920年代 - 传统工艺萌芽</h3>
            <p>在富平农村，老一辈匠人开始系统性地总结柿子饼制作技艺，将口口相传的制作方法逐步规范化</p>
          </div>
        </div>

        <div class="timeline-item" data-aos="fade-left">
          <div class="timeline-content">
            <h3>1950年代 - 技艺传承</h3>
            <p>当地农业社开始组织专业的柿子饼制作团队，系统性地保护和传承这一独特的美食工艺</p>
          </div>
        </div>

        <div class="timeline-item" data-aos="fade-right">
          <div class="timeline-content">
            <h3>1980年代 - 规模化生产</h3>
            <p>随着农业现代化发展，富平柿子饼开始实现标准化生产，同时保持传统手工制作的精髓</p>
          </div>
        </div>

        <div class="timeline-item" data-aos="fade-left">
          <div class="timeline-content">
            <h3>2000年至今 - 品牌认证</h3>
            <p>获得国家地理标志保护产品认证，成为陕西省非物质文化遗产，富平柿子饼走向全国</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.history-page {
  padding-top: 80px;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.history-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 3rem 20px;
}

.timeline {
  position: relative;
  padding: 2rem 0;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 2px;
  height: 100%;
  background-color: #ff6b00;
  transform: translateX(-50%);
}

.timeline-item {
  margin-bottom: 3rem;
  position: relative;
  width: 50%;
}

.timeline-item:nth-child(odd) {
  left: 0;
  padding-right: 3rem;
}

.timeline-item:nth-child(even) {
  left: 50%;
  padding-left: 3rem;
}

.timeline-content {
  padding: 2rem;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.timeline-content h3 {
  color: #ff6b00;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.timeline-content p {
  color: #555;
  line-height: 1.8;
}

@media screen and (max-width: 768px) {
  .timeline::before {
    left: 0;
  }

  .timeline-item {
    width: 100%;
    padding-left: 2rem !important;
    padding-right: 0 !important;
  }

  .timeline-item:nth-child(even) {
    left: 0;
  }
}
</style>
