<template>
  <div class="quest-page">
    <div class="page-container">
      <div class="page-header">
        <h1 class="page-title">常见问题解答</h1>
        <p class="page-subtitle">找到您想了解的柿子饼知识</p>
      </div>

      <div class="faq-search">
        <input type="text" placeholder="搜索您的问题" v-model="searchInput" @keyup.enter="searchFAQ">
        <button @click="searchFAQ">
          <i class="ri-search-line"></i>搜索
        </button>
      </div>

      <div class="faq-categories">
        <button
          v-for="cat in categories"
          :key="cat.value"
          class="category-btn"
          :class="{ active: activeCategory === cat.value }"
          @click="filterByCategory(cat.value)"
        >
          {{ cat.label }}
        </button>
      </div>

      <div class="faq-list">
        <div
          v-for="(faq, index) in filteredFaqs"
          :key="index"
          class="faq-item"
          :class="{ active: activeIndex === index }"
        >
          <div class="faq-question" @click="toggleFAQ(index)">
            <h3>{{ faq.question }}</h3>
            <i class="ri-arrow-down-s-line toggle-icon"></i>
          </div>
          <div class="faq-answer">{{ faq.answer }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchInput = ref('')
const activeCategory = ref('all')
const activeIndex = ref(-1)

const categories = [
  { label: '全部问题', value: 'all' },
  { label: '产品相关', value: 'product' },
  { label: '订购问题', value: 'order' },
  { label: '配送问题', value: 'delivery' }
]

const faqs = [
  {
    question: '富平柿子饼的保质期是多久？',
    answer: '我们的柿子饼在密封保存的情况下，可以保存3-6个月。建议放在阴凉干燥的地方，避免阳光直射。',
    category: 'product'
  },
  {
    question: '柿子饼的原料是什么？',
    answer: '我们的柿子饼采用富平当地新鲜柿子，精选优质原料，不添加任何防腐剂，保持传统制作工艺。',
    category: 'product'
  },
  {
    question: '如何在线订购？',
    answer: '您可以通过我们的官方网站或微信小程序进行在线订购。选择您需要的规格和数量，填写收货信息即可完成订单。',
    category: 'order'
  },
  {
    question: '支持全国配送吗？',
    answer: '目前我们支持全国大部分城市的配送。偏远地区可能会有额外的配送费用，具体情况请联系客服。',
    category: 'delivery'
  },
  {
    question: '柿子饼适合什么人群食用？',
    answer: '富平柿子饼营养丰富，适合大多数人群。特别适合喜欢传统美食的人，以及追求健康的消费者。老人和儿童也可以适量食用。',
    category: 'product'
  }
]

const filteredFaqs = computed(() => {
  let result = faqs
  if (activeCategory.value !== 'all') {
    result = result.filter(faq => faq.category === activeCategory.value)
  }
  if (searchInput.value.trim()) {
    const keyword = searchInput.value.toLowerCase()
    result = result.filter(faq =>
      faq.question.toLowerCase().includes(keyword) ||
      faq.answer.toLowerCase().includes(keyword)
    )
  }
  return result
})

function filterByCategory(category) {
  activeCategory.value = category
  activeIndex.value = -1
}

function toggleFAQ(index) {
  activeIndex.value = activeIndex.value === index ? -1 : index
}

function searchFAQ() {
  activeIndex.value = -1
}
</script>

<style scoped>
.quest-page {
  padding-top: 80px;
  min-height: 100vh;
  background-color: #fff5e6;
}

.page-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 3rem 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 2.5rem;
  color: #ff6b00;
  margin-bottom: 15px;
}

.page-subtitle {
  color: #ff8c33;
  font-size: 1.1rem;
}

.faq-search {
  display: flex;
  margin-bottom: 30px;
}

.faq-search input {
  flex-grow: 1;
  padding: 12px 20px;
  border: 2px solid #ff6b00;
  border-radius: 30px 0 0 30px;
  font-size: 1rem;
  outline: none;
  transition: all 0.3s ease;
}

.faq-search input:focus {
  box-shadow: 0 0 10px rgba(255, 110, 0, 0.2);
}

.faq-search button {
  padding: 12px 25px;
  background-color: #ff6b00;
  color: white;
  border: none;
  border-radius: 0 30px 30px 0;
  cursor: pointer;
  transition: background-color 0.3s;
  display: flex;
  align-items: center;
  gap: 5px;
}

.faq-search button:hover {
  background-color: #ff8c33;
}

.faq-categories {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 10px;
}

.category-btn {
  padding: 8px 16px;
  background-color: transparent;
  border: 2px solid #ff6b00;
  border-radius: 20px;
  color: #ff6b00;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.category-btn.active,
.category-btn:hover {
  background-color: #ff6b00;
  color: white;
}

.faq-item {
  background-color: white;
  border-radius: 15px;
  margin-bottom: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transition: all 0.3s;
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 25px;
  cursor: pointer;
  background-color: white;
  transition: background-color 0.3s;
}

.faq-question:hover {
  background-color: #f9f9f9;
}

.faq-question h3 {
  flex-grow: 1;
  margin-right: 15px;
  font-size: 1.1rem;
  color: #333;
}

.faq-answer {
  display: none;
  padding: 20px 25px;
  background-color: #fafafa;
  border-top: 1px solid #f0f0f0;
  color: #555;
  line-height: 1.8;
}

.faq-item.active .faq-answer {
  display: block;
}

.toggle-icon {
  transition: transform 0.3s;
  color: #ff6b00;
  font-size: 24px;
}

.faq-item.active .toggle-icon {
  transform: rotate(180deg);
}

@media screen and (max-width: 600px) {
  .page-container {
    padding: 2rem 15px;
  }

  .page-title {
    font-size: 2rem;
  }

  .faq-search {
    flex-direction: column;
  }

  .faq-search input,
  .faq-search button {
    width: 100%;
    border-radius: 30px;
    margin-bottom: 10px;
  }
}
</style>
