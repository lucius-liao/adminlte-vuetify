<template>

    <v-container fluid class="pa-0">
    <v-row>
        <v-col md="6" cols="12">
            <v-card>
              <template v-slot:title>
                <span class="font-weight-black">Bordered Table</span>
              </template>
              <v-divider class="my-2"></v-divider>
              <v-table class="bordered" height="300px">
                <thead>
                <tr>
                    <th class="text-left">
                    Name
                    </th>
                    <th class="text-left">
                    Calories
                    </th>
                </tr>
                </thead>
                <tbody>
                <tr
                    v-for="item in desserts"
                    :key="item.name"
                >
                    <td>{{ item.name }}</td>
                    <td>{{ item.calories }}</td>
                </tr>
                </tbody>
            </v-table>
            </v-card>
        </v-col>
        <v-col md="6" cols="12">
          <v-card>
              <template v-slot:title>
                <span class="font-weight-black">Fixed-Header Table</span>
              </template>
              <v-divider class="my-2"></v-divider>
             <v-table fixed-header height="300px">
                <thead>
                <tr>
                    <th class="text-left">
                    Name
                    </th>
                    <th class="text-left">
                    Calories
                    </th>
                </tr>
                </thead>
                <tbody>
                <tr
                    v-for="item in desserts"
                    :key="item.name"
                >
                    <td>{{ item.name }}</td>
                    <td>{{ item.calories }}</td>
                </tr>
                </tbody>
            </v-table>
            </v-card>
        </v-col>
        <v-col md="6" cols="12">
          <v-card>
              <template v-slot:title>
                <span class="font-weight-black">Striped Table</span>
              </template>
              <v-divider class="my-2"></v-divider>
             <v-table striped="even" height="300px">
                <thead>
                <tr>
                    <th class="text-left">
                    Name
                    </th>
                    <th class="text-left">
                    Calories
                    </th>
                </tr>
                </thead>
                <tbody>
                <tr
                    v-for="item in desserts"
                    :key="item.name"
                >
                    <td>{{ item.name }}</td>
                    <td>{{ item.calories }}</td>
                </tr>
                </tbody>
            </v-table>
            </v-card>
        </v-col>
        <v-col md="6" cols="12">
          <v-card>
              <template v-slot:title>
                <span class="font-weight-black">Dark Theme Table</span>
              </template>
              <v-divider class="my-2"></v-divider>
             <v-table theme="dark" height="300px">
                <thead>
                <tr>
                    <th class="text-left">
                    Name
                    </th>
                    <th class="text-left">
                    Calories
                    </th>
                </tr>
                </thead>
                <tbody>
                <tr
                    v-for="item in desserts"
                    :key="item.name"
                >
                    <td>{{ item.name }}</td>
                    <td>{{ item.calories }}</td>
                </tr>
                </tbody>
            </v-table>
            </v-card>
        </v-col>
    </v-row>
    </v-container>


</template>
<script>
  export default {
    data () {
      return {
        desserts: [
          {
            name: 'Frozen Yogurt',
            calories: 159,
          },
          {
            name: 'Ice cream sandwich',
            calories: 237,
          },
          {
            name: 'Eclair',
            calories: 262,
          },
          {
            name: 'Cupcake',
            calories: 305,
          },
          {
            name: 'Gingerbread',
            calories: 356,
          },
          {
            name: 'Jelly bean',
            calories: 375,
          },
          {
            name: 'Lollipop',
            calories: 392,
          },
          {
            name: 'Honeycomb',
            calories: 408,
          },
          {
            name: 'Donut',
            calories: 452,
          },
          {
            name: 'KitKat',
            calories: 518,
          },
        ],
      }
    },
  }
</script>
<style scoped>
.bordered table {
  border-collapse: collapse;
  width: 100%;
}

.bordered th,
.bordered td {
  border: 1px solid rgba(0, 0, 0, 0.12);
  padding: 8px;
}
</style>