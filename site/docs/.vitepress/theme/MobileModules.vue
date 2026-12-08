<script setup lang="ts">
import { computed, inject, reactive } from 'vue'
import { useRoute } from 'vitepress'
import { useSidebar } from 'vitepress/theme'

// Список модулей внутри главного бургера: один бургер вместо двух
type Item = { text?: string; link?: string; items?: Item[] }

const { sidebar } = useSidebar()
const route = useRoute()
const closeScreen = inject<() => void>('close-screen', () => {})

const norm = (p?: string) => (p || '').replace(/(index)?(\.html)?$/, '').replace(/\/+$/, '') || '/'
const here = computed(() => norm(route.path))

function hasActive(item: Item): boolean {
  if (item.link && norm(item.link) === here.value) return true
  return (item.items || []).some(hasActive)
}

const manual = reactive<Record<string, boolean>>({})
function isOpen(key: string, item: Item) {
  return key in manual ? manual[key] : hasActive(item)
}
function toggle(key: string, item: Item) {
  manual[key] = !isOpen(key, item)
}
</script>

<template>
  <nav v-if="sidebar.length" class="mm" aria-label="Модули">
    <div class="mm-title">Модули</div>
    <template v-for="(g, i) in (sidebar as Item[])" :key="i">
      <div class="mm-group" :class="{ open: g.items && isOpen('g' + i, g), active: hasActive(g) }">
        <div class="mm-row">
          <a v-if="g.link" class="mm-link mm-l0" :class="{ on: norm(g.link) === here }" :href="g.link" @click="closeScreen">{{ g.text }}</a>
          <span v-else class="mm-link mm-l0">{{ g.text }}</span>
          <button v-if="g.items && g.items.length" class="mm-chev" type="button" :aria-label="'Раскрыть: ' + g.text" @click="toggle('g' + i, g)">
            <span />
          </button>
        </div>
        <ul v-if="g.items && g.items.length && isOpen('g' + i, g)" class="mm-sub">
          <li v-for="(s, j) in g.items" :key="j">
            <a v-if="s.link" class="mm-link mm-l1" :class="{ on: norm(s.link) === here }" :href="s.link" @click="closeScreen">{{ s.text }}</a>
            <span v-else class="mm-link mm-l1">{{ s.text }}</span>
          </li>
        </ul>
      </div>
    </template>
  </nav>
</template>
