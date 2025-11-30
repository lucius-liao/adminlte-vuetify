<template>
    <v-container fluid class="pa-0">
        <v-row>
            <v-col md="12" cols="12">
                <v-card>
                <template v-slot:title>
                    <span class="font-weight-black">Buttons</span>
                </template>
                <v-divider class="my-2"></v-divider>
                    <v-table class="bordered">
                        <thead>
                        <tr>
                            <th class="text-left">Color \ Variant</th>
                            <th v-for="variant in variants" :key="variant" class="text-left">
                            {{ variant }}
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="color in colors" :key="color">
                            <td><strong>{{ color }}</strong></td>
                            <td v-for="variant in variants" :key="variant">
                            <v-btn :color="color" :variant="variant">{{ variant }}</v-btn>
                            </td>
                        </tr>
                        </tbody>
                    </v-table>
                </v-card>
            </v-col>
            <v-col md="12" cols="12">
                <v-table class="bordered">
                    <thead>
                        <tr>
                        <th>Variant</th>
                        <th v-for="(g, i) in gradients" :key="i">{{ g.name }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="variant in variants" :key="variant">
                        <td><strong>{{ variant }}</strong></td>
                        <td v-for="(g, i) in gradients" :key="i">
                            <v-btn
                            :variant="variant"
                            class="text-white gradient-btn"
                            :style="{ background: g.value }"
                            >
                            {{ g.name }}
                            </v-btn>
                        </td>
                        </tr>
                    </tbody>
                    </v-table>
            </v-col>
            <v-row align="center" justify="center">
                <v-col cols="auto">
                    <v-btn density="compact" icon="mdi-plus"></v-btn>
                </v-col>

                <v-col cols="auto">
                    <v-btn density="comfortable" icon="mdi-tag"></v-btn>
                </v-col>

                <v-col cols="auto">
                    <v-btn density="default" icon="mdi-open-in-new"></v-btn>
                </v-col>
            </v-row>

    
        </v-row>
                <v-row align="center" justify="center">
            <v-col cols="auto">
                <v-btn icon="mdi-account" size="x-small"></v-btn>
            </v-col>

            <v-col cols="auto">
                <v-btn icon="mdi-plus" size="small"></v-btn>
            </v-col>

            <v-col cols="auto">
                <v-btn icon="mdi-tag"></v-btn>
            </v-col>

            <v-col cols="auto">
                <v-btn icon="mdi-open-in-new" size="large"></v-btn>
            </v-col>

            <v-col cols="auto">
                <v-btn icon="mdi-calendar" size="x-large"></v-btn>
            </v-col>
            </v-row>
            <v-row>
                <div class="d-flex align-center flex-column pa-6">
                    <v-btn-group
                    variant="outlined"
                    divided
                    >
                    <v-btn icon="mdi-format-align-left"></v-btn>
                    <v-btn icon="mdi-format-align-center"></v-btn>
                    <v-btn icon="mdi-format-align-right"></v-btn>
                    <v-btn icon="mdi-format-align-justify"></v-btn>
                    </v-btn-group>
                </div>
            </v-row>
    </v-container>
</template>
<script setup>
const variants = ['elevated', 'flat', 'tonal', 'outlined', 'text', 'plain']
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
const gradients = [
  { name: "Blue", value: "linear-gradient(90deg, #42a5f5, #478ed1)" },
  { name: "Pink", value: "linear-gradient(90deg, #ff6b6b, #f06595)" },
  { name: "Purple", value: "linear-gradient(90deg, #8e2de2, #4a00e0)" },
  { name: "Orange", value: "linear-gradient(90deg, #f6d365, #fda085)" },
]
</script>
<style scoped>
.bordered {
  border: 1px solid #ccc;
  border-radius: 8px;
}

.gradient-btn {
  color: white;
  transition: 0.3s;
}
.gradient-btn:hover {
  filter: brightness(1.1);
}
</style>