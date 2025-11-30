<template>
  <v-navigation-drawer
    v-model="drawer"
    :rail="rail"
    app
    color="blue-grey-darken-4"
    dark
    :width="260"
  >
    <!-- LOGO -->
    <div class="pa-4 text-h6 text-center">
      <v-icon icon="mdi-home" class="me-2" />
      <span v-if="!rail">AdminLTE</span>
    </div>
    
    <v-divider></v-divider>
    <div class="pa-4 text-h6 text-center">
      <v-btn icon variant="text" v-bind="props">
        <v-avatar size="small">
          <v-img src="https://cdn.vuetifyjs.com/images/john.jpg" alt="User" ></v-img>
        </v-avatar>
      </v-btn>
      <span v-if="!rail">Alexander Pierce</span>
    </div>
    <v-divider></v-divider>  
    <!-- 🔍 搜尋區（收合時隱藏） -->
    <template v-if="!rail">
      <v-sheet color="transparent" class="pa-3">
        <v-text-field
          v-model="search"
          density="compact"
          variant="outlined"
          placeholder="Search..."
          hide-details
          class="mb-2"
        >
          <template #append-inner>
            <v-btn
              icon="mdi-magnify"
              size="small"
              color="primary"
              variant="text"
              @click="onSearch"
            ></v-btn>
          </template>
        </v-text-field>
      </v-sheet>
      <v-divider></v-divider>
    </template>

    <v-list density="compact" nav>
      <!-- 分類標題（收合時隱藏） -->
      <v-list-subheader
        v-if="!rail"
        class="text-grey-lighten-1"
      >
        MAIN NAVIGATION
      </v-list-subheader>

      <!-- Menu Items -->
      <template v-for="(item, index) in menuItems" :key="index">
        <!-- 有子選單 -->
        <v-list-group
          v-if="item.children"
          :value="item.name"
        >
          <template #activator="{ props }">
            <v-list-item
              v-bind="props"
              :prepend-icon="item.meta.icon"
              :title="!rail ? item.meta.title : ''"
            />
          </template>

          <v-list-item
            v-for="(child, i) in item.children"
            :key="i"
            :to="child.path"
            :prepend-icon="child.meta.icon"
            :title="!rail ? child.meta.title : ''"
            class="flat-item"
          />
        </v-list-group>

        <!-- 單一項目 -->
        <v-list-item
          v-else
          :to="item.path"
          :prepend-icon="item.meta.icon"
          :title="!rail ? item.meta.title : ''"
          class="flat-item"
        />
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref, watch, computed, toRaw } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  drawer: Boolean,
  rail: Boolean
})
const emit = defineEmits(['update:drawer', 'update:rail'])
const router = useRouter()

const search = ref('')
const drawer = ref(props.drawer)
const rail = ref(props.rail)

// 拿 route 資料產生 menu
const menuItems = computed(() => {
  const main = router.options.routes.find(r => r.path === '/')
  const children = toRaw(main?.children || [])
  
  // 過濾掉 meta.hidden === true 的項目
  const filterHidden = (items) => {
    return items
      .filter(item => !item.meta?.hidden) // 過濾自己
      .map(item => ({
        ...item,
        // 若有子選單，也遞迴過濾
        children: item.children ? filterHidden(item.children) : [],
      }))
  }

  return filterHidden(children)
})

// 雙向綁定
watch(() => props.drawer, val => (drawer.value = val))
watch(() => props.rail, val => (rail.value = val))
watch(drawer, val => emit('update:drawer', val))
watch(rail, val => emit('update:rail', val))

// 🔁 切換「展開 / 收合」
const toggleRail = () => {
  rail.value = !rail.value
}

const onSearch = () => {
  console.log('Search:', search.value)
}
</script>

<style scoped>
/* 讓子選單與父項目對齊 */
.flat-item {
  padding-left: 16px !important;
}

/* 移除 v-list-group 子項目的縮排 */
.v-list-group .v-list-item {
  padding-inline-start: 16px !important; /* 或 0，看你需要的對齊效果 */
}

/* 修正 Vuetify 預設縮排 */
.v-navigation-drawer .v-list-group__items {
  padding-left: 0 !important;
}

/* 修正 prepend-icon 對齊 */
.v-list-item__prepend {
  margin-inline-end: 8px !important;
}
</style>
