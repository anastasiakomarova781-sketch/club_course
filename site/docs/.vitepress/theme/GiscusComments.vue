<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import cfg from './giscus.config'

// Под каждой страницей: свой «чат» (обсуждение на GitHub), страница определяется по адресу
const route = useRoute()
const host = ref<HTMLElement | null>(null)
const enabled = !!cfg.repoId && !!cfg.categoryId

function mount() {
  if (!enabled || !host.value) return
  host.value.innerHTML = ''
  const s = document.createElement('script')
  s.src = 'https://giscus.app/client.js'
  s.async = true
  s.crossOrigin = 'anonymous'
  const attrs: Record<string, string> = {
    'data-repo': cfg.repo,
    'data-repo-id': cfg.repoId,
    'data-category': cfg.category,
    'data-category-id': cfg.categoryId,
    'data-mapping': 'pathname',
    'data-strict': '0',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '0',
    'data-input-position': 'top',
    'data-theme': 'dark',
    'data-lang': 'ru',
    'data-loading': 'lazy',
  }
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v))
  host.value.appendChild(s)
}

onMounted(mount)
watch(() => route.path, () => setTimeout(mount, 50))
</script>

<template>
  <section v-if="enabled" class="chat-block">
    <h2 class="chat-title">Вопросы по этой теме</h2>
    <p class="chat-note">Задайте вопрос или посмотрите, что спрашивали другие. Нужен вход через GitHub.</p>
    <div ref="host" />
  </section>
</template>

<style scoped>
.chat-block { margin-top: 56px; padding-top: 28px; border-top: 1px solid rgba(255, 255, 255, 0.1); }
.chat-title { margin: 0 0 6px; font-size: 20px; font-weight: 700; border: none; padding: 0; letter-spacing: -0.02em; }
.chat-note { margin: 0 0 16px; color: #8e8e93; font-size: 14px; }
</style>
