<template>
  <v-container>
    <v-expansion-panels multiple>
      <v-expansion-panel v-for="(item, i) in items" :key="i">
        <v-expansion-panel-title>
          {{ item.title }}
        </v-expansion-panel-title>
        <v-expansion-panel-text>
          {{ item.content }}
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </v-container>
</template>

<script setup>
const items = [
  { title: 'Accordion 1', content: 'Content for panel 1' },
  { title: 'Accordion 2', content: 'Content for panel 2' },
  { title: 'Accordion 3', content: 'Content for panel 3' },
]
</script>
