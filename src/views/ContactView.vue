<template>
  <div class="contact-page">
    <section class="contact-section">
      <div class="contact-container">
        <h2 data-aos="fade-up">联系我们</h2>
        <div class="contact-grid">
          <div class="contact-info" data-aos="fade-right">
            <h3>联系方式</h3>
            <ul class="contact-list">
              <li>
                <i class="ri-map-pin-line"></i>
                <span>地址：陕西省富平县某某街道</span>
              </li>
              <li>
                <i class="ri-phone-line"></i>
                <span>电话：123-456-7890</span>
              </li>
              <li>
                <i class="ri-mail-line"></i>
                <span>邮箱：info@fuping.com</span>
              </li>
            </ul>
          </div>
          <form class="contact-form" @submit.prevent="sendEmail">
            <div class="form-group">
              <label for="name">姓名</label>
              <input type="text" id="name" v-model="form.name" required>
            </div>
            <div class="form-group">
              <label for="email">邮箱</label>
              <input type="email" id="email" v-model="form.email" required>
            </div>
            <div class="form-group">
              <label for="phone">电话</label>
              <input type="tel" id="phone" v-model="form.phone">
            </div>
            <div class="form-group">
              <label for="message">留言</label>
              <textarea id="message" v-model="form.message" required></textarea>
            </div>
            <button type="submit" class="submit-btn">发送消息</button>
            <div v-if="sendStatus.show" class="send-status" :class="sendStatus.type">
              {{ sendStatus.message }}
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import emailjs from '@emailjs/browser'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const sendStatus = reactive({
  show: false,
  message: '',
  type: ''
})

onMounted(() => {
  emailjs.init('GqEWgB-Yow9V0uCOI')
})

async function sendEmail() {
  sendStatus.show = true
  sendStatus.message = '正在发送，请稍候...'
  sendStatus.type = 'send-loading'

  try {
    await emailjs.send('outlook', 'fp-ssry', {
      from_name: form.name,
      from_email: form.email,
      phone: form.phone,
      message: form.message
    })
    sendStatus.message = '消息发送成功，我们会尽快回复您！'
    sendStatus.type = 'send-success'
    // 重置表单
    form.name = ''
    form.email = ''
    form.phone = ''
    form.message = ''
  } catch (error) {
    console.error('邮件发送失败', error)
    sendStatus.message = '发送失败，请稍后重试或检查网络'
    sendStatus.type = 'send-error'
  }
}
</script>

<style scoped>
.contact-page {
  padding-top: 80px;
  min-height: 100vh;
}

.contact-section {
  padding: 3rem 0;
}

.contact-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.contact-container h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  margin-top: 2rem;
}

.contact-info {
  padding: 2rem;
  background-color: #f9f9f9;
  border-radius: 10px;
}

.contact-info h3 {
  margin-bottom: 1.5rem;
  color: #333;
}

.contact-list {
  list-style: none;
  padding: 0;
}

.contact-list li {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  color: #555;
}

.contact-list i {
  margin-right: 1rem;
  color: #ff6b00;
  font-size: 1.2rem;
}

.contact-form {
  padding: 2rem;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #ff6b00;
}

.form-group textarea {
  height: 150px;
  resize: vertical;
}

.submit-btn {
  display: inline-block;
  padding: 1rem 2rem;
  background-color: #ff6b00;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s ease;
}

.submit-btn:hover {
  background-color: #e65525;
}

.send-status {
  text-align: center;
  margin-top: 15px;
  padding: 10px;
  border-radius: 5px;
  color: white;
}

.send-loading {
  background-color: #2196f3;
}

.send-success {
  background-color: #4caf50;
}

.send-error {
  background-color: #f44336;
}

@media screen and (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
