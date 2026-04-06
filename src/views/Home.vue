<script setup lang="ts">
import { ref, computed } from 'vue'

const count = ref<number>(0)
const inputText = ref<string>('')
const todos = ref<string[]>(['学习 Vue 3', '掌握 TypeScript', '熟悉 Vite'])

const doubleCount = computed(() => count.value * 2)
const todoCount = computed(() => todos.value.length)

function increment() { count.value++ }
function decrement() { if (count.value > 0) count.value-- }

function addTodo() {
  const text = inputText.value.trim()
  if (text) {
    todos.value.push(text)
    inputText.value = ''
  }
}

function removeTodo(index: number) {
  todos.value.splice(index, 1)
}
</script>

<template>
  <div>
    <!-- 📦 模块一：响应式数据 & 事件绑定 -->
    <section class="card">
      <h2>📦 响应式计数器</h2>
      <p class="hint">演示 <code>ref</code> 和 <code>computed</code></p>
      <div class="counter">
        <button @click="decrement">−</button>
        <span class="count">{{ count }}</span>
        <button @click="increment">+</button>
      </div>
      <p>双倍值（computed）：<strong>{{ doubleCount }}</strong></p>
    </section>

    <!-- 📋 模块二：列表渲染 & 条件渲染 -->
    <section class="card">
      <h2>📋 待办事项列表</h2>
      <p class="hint">演示 <code>v-for</code>、<code>v-if</code>、<code>v-model</code></p>

      <div class="input-row">
        <input
          v-model="inputText"
          type="text"
          placeholder="输入新的待办事项..."
          @keyup.enter="addTodo"
        />
        <button @click="addTodo">添加</button>
      </div>

      <p v-if="todoCount === 0" class="empty">暂无待办事项 🎉</p>
      <ul v-else>
        <li v-for="(todo, index) in todos" :key="index">
          <span>{{ todo }}</span>
          <button class="remove" @click="removeTodo(index)">删除</button>
        </li>
      </ul>
      <p class="total">共 {{ todoCount }} 项待办</p>
    </section>
  </div>
</template>
