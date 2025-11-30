<template>
    <div>Info Box</div>
    <v-container fluid class="pa-0">
    <v-row>
      <v-col
        v-for="(info, i) in infoBoxes"
        :key="i"
        cols="12"
        sm="6"
        md="3"
      >
        <v-card class="pa-4 d-flex align-center info-box" elevation="1">
          <v-avatar
            size="48"
            class="me-4"
            :color="info.color"
          >
            <v-icon size="28" color="white">{{ info.icon }}</v-icon>
          </v-avatar>
          <div>
            <div class="text-subtitle-2 text-grey-darken-1">{{ info.title }}</div>
            <div class="text-h6 font-weight-bold">{{ info.value }}</div>
          </div>
        </v-card>
      </v-col>
    </v-row>
    <v-row justify="center">
    <v-col cols="auto">
      <v-radio-group
        v-model="color"
        hide-details
        inline
      >
        <v-radio
          color="indigo"
          label="indigo"
          value="indigo"
        ></v-radio>

        <v-radio
          color="indigo-darken-3"
          label="indigo-darken-3"
          value="indigo-darken-3"
        ></v-radio>

        <v-radio
          color="primary"
          label="primary"
          value="primary"
        ></v-radio>

        <v-radio
          color="secondary"
          label="secondary"
          value="secondary"
        ></v-radio>
      </v-radio-group>
    </v-col>

    <v-col
      v-for="(variant, i) in variants"
      :key="i"
      cols="12"
      md="6"
    >
      <v-card
        :color="color"
        :variant="variant"
        class="mx-auto"
      >
        <v-card-item>
          <div>
            <div class="text-overline mb-1">
              {{ variant }}
            </div>
            <div class="text-h6 mb-1">
              Headline
            </div>
            <div class="text-caption">Greyhound divisely hello coldly fonwderfully</div>
          </div>
        </v-card-item>

        <v-card-actions>
          <v-btn>
            Button
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
  <div>
    Cards
    <br/>
    Abilities
  </div>
  </v-container>
  <div>Card with Image Overlay</div>
  <v-container fluid class="pa-0">
    <v-row>
    <!-- 全功能 -->
    <v-col cols="12" md="6">
      <InfoBox
        title="Full Card"
        color="#4caf50"
      >
        <p>這個卡片有所有按鈕可操作。</p>
      </InfoBox>
    </v-col>

    <!-- 只有展開按鈕 -->
    <v-col cols="12" md="6">
      <InfoBox
        title="Collapse Only"
        color="#2196f3"
        :fullscreenable="false"
        :closable="false"
      >
        <p>只有展開/收合按鈕，沒有關閉和放大功能。</p>
      </InfoBox>
    </v-col>

    <!-- 禁用卡片 -->
    <v-col cols="12" md="6">
      <InfoBox
        title="Disabled Card"
        color="#f44336"
        :disabled="true"
      >
        <p>這個卡片被禁用，無法操作按鈕。</p>
      </InfoBox>
    </v-col>
  </v-row>
  </v-container>
  <v-container fluid class="pa-0">
    <v-row>
        <v-col>
            <v-card class="text-white" height="200">
            <v-img
                src="https://cdn.vuetifyjs.com/images/cards/docks.jpg"
                cover
                class="align-end"
            >
                <v-card-title>Full Background Card</v-card-title>
            </v-img>
            </v-card>
        </v-col>
        <v-col>
            <v-card class="text-white" height="200">
            <v-img
                src="https://cdn.vuetifyjs.com/images/cards/docks.jpg"
                cover
                class="align-end"
            >
                <v-card-title>Full Background Card</v-card-title>
            </v-img>
            </v-card>
        </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
import { ref } from 'vue'
import InfoBox from '@/components/InfoBox.vue'

  const variants = ['elevated', 'flat', 'tonal', 'outlined']
  const color = ref('indigo')
const infoBoxes = [
  { title: 'New Orders', value: '150', icon: 'mdi-cart', color: 'blue' },
  { title: 'Bounce Rate', value: '53%', icon: 'mdi-pulse', color: 'green' },
  { title: 'User Registrations', value: '44', icon: 'mdi-account', color: 'amber' },
  { title: 'Unique Visitors', value: '65', icon: 'mdi-chart-line', color: 'red' },
];
</script>

<style scoped>
.info-box {
  border-radius: 12px;
  transition: box-shadow 0.2s;
}
.info-box:hover {
  box-shadow: 0 3px 12px rgba(0,0,0,0.15);
}
</style>