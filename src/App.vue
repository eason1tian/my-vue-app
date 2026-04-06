<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'

const navItems = [
  { label: 'Page 1', to: '/page1' },
  { label: 'Page 2', to: '/page2' },
  { label: 'Page 3', to: '/page3' },
  { label: 'Page 4', to: '/page4' },
]
</script>

<template>
  <div class="app">
    <header>
      <h1>🚀 Vue 3 学习项目</h1>
      <p>欢迎来到前端开发的世界！</p>

      <!-- 导航菜单 -->
      <nav>
        <RouterLink to="/" class="nav-btn">首页</RouterLink>
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-btn"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </header>

    <!-- 页面内容区域 -->
    <RouterView />

    <footer>
      <p>💡 提示：使用 <code>npm run dev</code> 启动开发服务器，修改代码后页面自动热更新</p>
    </footer>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.app {
  max-width: 640px;
  margin: 0 auto;
  padding: 24px 16px;
  font-family: 'Segoe UI', 'PingFang SC', sans-serif;
  color: #213547;
}

header {
  text-align: center;
  margin-bottom: 32px;
}

header h1 {
  font-size: 2rem;
  margin-bottom: 8px;
}

header p {
  color: #666;
  margin-bottom: 20px;
}

/* 导航菜单 */
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-top: 16px;
}

.nav-btn {
  padding: 7px 20px;
  border-radius: 8px;
  background: #e5e7eb;
  color: #374151;
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  border: 1px solid #d1d5db;
  transition: background 0.15s, color 0.15s;
}

.nav-btn:hover {
  background: #d1d5db;
}

.nav-btn.router-link-active {
  background: #d1d5db;
  color: #111827;
  border-color: #9ca3af;
}

/* 卡片（给子页面用） */
:deep(.card) {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

:deep(.card h2) {
  margin: 0 0 4px;
  font-size: 1.2rem;
}

:deep(.hint) {
  color: #888;
  font-size: 0.85rem;
  margin-bottom: 16px;
}

:deep(.hint code),
:deep(code) {
  background: #f3f4f6;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 0.82rem;
  color: #e05252;
}

/* 计数器 */
:deep(.counter) {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 16px 0;
}

:deep(.counter button) {
  width: 40px;
  height: 40px;
  font-size: 1.4rem;
  border: 1px solid #d1d5db;
  background: #f9fafb;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
}

:deep(.counter button:hover) {
  background: #e5e7eb;
}

:deep(.count) {
  font-size: 2rem;
  font-weight: bold;
  min-width: 48px;
  text-align: center;
}

/* 待办 */
:deep(.input-row) {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

:deep(.input-row input) {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

:deep(.input-row input:focus) {
  border-color: #42b883;
}

:deep(button) {
  padding: 8px 18px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background 0.15s;
}

:deep(button:hover) {
  background: #33a06f;
}

:deep(ul) {
  list-style: none;
  padding: 0;
  margin: 0 0 12px;
}

:deep(li) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-radius: 8px;
  margin-bottom: 8px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
}

:deep(.remove) {
  padding: 4px 12px;
  font-size: 0.82rem;
  background: #fee2e2;
  color: #dc2626;
  border-radius: 6px;
}

:deep(.remove:hover) {
  background: #fca5a5;
}

:deep(.empty) {
  color: #888;
  text-align: center;
  padding: 16px 0;
}

:deep(.total) {
  font-size: 0.85rem;
  color: #888;
  text-align: right;
  margin: 0;
}

footer {
  margin-top: 32px;
  text-align: center;
  font-size: 0.85rem;
  color: #888;
  border-top: 1px solid #e5e7eb;
  padding-top: 20px;
}

footer code {
  background: #f3f4f6;
  padding: 1px 6px;
  border-radius: 4px;
  color: #e05252;
}
</style>
