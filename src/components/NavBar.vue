<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="logo">富平柿子饼</router-link>
      <ul class="nav-links" :class="{ active: menuOpen }">
        <li><router-link to="/" @click="closeMenu">首页</router-link></li>
        <li><router-link to="/history" @click="closeMenu">发展历史</router-link></li>
        <li><router-link to="/gallery" @click="closeMenu">工艺展示</router-link></li>
        <li><router-link to="/quest" @click="closeMenu">常见问题</router-link></li>
        <li><router-link to="/contact" @click="closeMenu">联系我们</router-link></li>
      </ul>
      <div class="burger" :class="{ active: menuOpen }" @click="toggleMenu">
        <div class="line1"></div>
        <div class="line2"></div>
        <div class="line3"></div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<style scoped>
.navbar {
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  background-color: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  transition: all 0.3s ease;
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 15px 40px;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ff6b00;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.nav-links {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  white-space: nowrap;
  flex-shrink: 0;
}

.nav-links li {
  margin-left: 30px;
}

.nav-links a {
  text-decoration: none;
  color: #333;
  font-size: 1rem;
  transition: color 0.3s ease;
  white-space: nowrap;
  display: inline-block;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: #ff6b00;
}

.burger {
  display: none;
  flex-direction: column;
  cursor: pointer;
}

.burger div {
  width: 25px;
  height: 3px;
  background-color: #333;
  margin: 3px 0;
  transition: 0.4s;
}

@media screen and (max-width: 768px) {
  .nav-links {
    position: fixed;
    right: -100%;
    top: 60px;
    width: 100%;
    height: calc(100vh - 60px);
    flex-direction: column;
    background-color: rgba(255, 255, 255, 0.95);
    align-items: center;
    justify-content: center;
    transition: 0.3s;
    z-index: 999;
  }

  .nav-links.active {
    right: 0;
  }

  .nav-links li {
    margin: 15px 0;
  }

  .burger {
    display: flex;
  }

  .burger.active .line1 {
    transform: rotate(-45deg) translate(-5px, 6px);
  }

  .burger.active .line2 {
    opacity: 0;
  }

  .burger.active .line3 {
    transform: rotate(45deg) translate(-5px, -6px);
  }
}
</style>
