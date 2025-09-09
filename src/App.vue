<template>
  <div id="app" :style="{ background: 'var(--c-bg)', color: 'var(--c-text)' }">
    <!-- ① 暗色 + 主题切换条 -->
    <div
      id="app"
      class="min-h-screen"
      :style="{ background: 'var(--c-bg)', color: 'var(--c-text)' }"
    >
      <header
        class="p-4 flex gap-3 text-white"
        :style="{ background: 'var(--c-primary)', border: 'none' }"
      >
        <!-- 按钮也用实心 -->
        <button @click="toggleDark()">🌙/☀️</button>
        <button
          v-for="t in themes"
          :key="t"
          @click="setTheme(t)"
          class="px-3 py-1 rounded"
          :style="{
            background:
              t === theme ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.2)',
          }"
        >
          {{ t }}
        </button>
      </header>
      <main class="min-h-screen p-0">
        <!-- 去掉 p-4 默认留白 -->
        <ZhihuHotList />
      </main>
    </div>

    <!-- ② 原来的热榜组件 -->
    <ZhihuHotList />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useDark, useToggle } from '@vueuse/core'
import ZhihuHotList from './components/ZhihuHotList.vue'

const isDark = useDark({
  // 手动指定加在 html
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
})

const toggleDark = useToggle(isDark)

const themes = ['red', 'blue', 'green']
const theme = ref('blue')
function setTheme(t: string) {
  theme.value = t
  document.documentElement.setAttribute('data-theme', t)
}
onMounted(() => setTheme(theme.value))
</script>

<style scoped>
/* 你原来的 logo 样式保留即可 */
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
