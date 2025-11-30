// 所有側邊選單、標題、麵包屑都從這裡產生
export default [
  {
    path: '/Login',
    name: 'Login',
    component: () => import('@/pages/Login.vue'),
    meta: {
      title: 'Login',
      icon: 'mdi-circle-outline',
    },
  },
  {
    path: '/',
    component: () => import('@/layouts/default.vue'),
    meta: { requiresAuth: true } ,
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        meta: {
          title: 'Dashboard',
          icon: 'mdi-view-dashboard',
        },
        children: [
          {
            path: '/Dashboard/Index',
            name: 'Index',
            component: () => import('@/pages/Dashboard/Index.vue'),
            meta: {
              title: 'Dashboard v1',
              icon: 'mdi-circle-outline',
            },
          },
          {
            path: '/Dashboard/Index2',
            name: 'Index2',
            component: () => import('@/pages/Dashboard/Index2.vue'),
            meta: {
              title: 'Dashboard v2',
              icon: 'mdi-circle-outline',
            },
          },
        ],
      },
      {
        path: '/Widgets',
        name: 'Widgets',
        component: () => import('@/pages/Widgets.vue'),
        meta: {
          title: 'Widgets',
          icon: 'mdi-information',
        },
      },
      {
        path: '/UIElement',
        name: 'UI Element',
        meta: {
          title: 'UI Element',
          icon: 'mdi-folder-cog',
        },
        children: [
          {
            path: '/UIElement/General',
            name: 'General',
            component: () => import('@/pages/UIElement/General.vue'),
            meta: {
              title: 'General',
              icon: 'mdi-circle-outline',
            },
          },
          {
            path: '/UIElement/Buttons',
            name: 'Buttons',
            component: () => import('@/pages/UIElement/Buttons.vue'),
            meta: {
              title: 'Buttons',
              icon: 'mdi-circle-outline',
            },
          },
        ],
      },
      {
        path: '/Forms',
        name: 'Forms',
        meta:{
          title: 'Forms',
          icon: 'mdi-folder-cog',
        },
        children:[
          {
            path: '/Forms/general',
            name: 'general',
            component: () => import('@/pages/Forms/general.vue'),
            meta: {
              title: 'General Form',
              icon: 'mdi-circle-outline',
            },
          },
          {
            path: '/Forms/advanced',
            name: 'advanced',
            component: () => import('@/pages/Forms/advanced.vue'),
            meta: {
              title: 'advanced',
              icon: 'mdi-circle-outline',
            },
          },
          {
            path: '/Forms/editors',
            name: 'editors',
            component: () => import('@/pages/Forms/editors.vue'),
            meta: {
              title: 'editors',
              icon: 'mdi-circle-outline',
            },
          },
          {
            path: '/Forms/validation',
            name: 'validation',
            component: () => import('@/pages/Forms/validation.vue'),
            meta: {
              title: 'Validation',
              icon: 'mdi-circle-outline',
            },
          },
        ]
      },
      {
        path: '/Table',
        name: 'Table',
        meta:{
          title: 'Table',
          icon: 'mdi-table',
        },
        children:[
          {
            path: '/Table/Simple',
            name: 'Simple Tables',
            component: () => import('@/pages/Tables/Simple.vue'),
            meta: {
              title: 'Simple Tables',
              icon: 'mdi-circle-outline',
            },
          },
          {
            path: '/Table/Datatable',
            name: 'Datatable',
            component: () => import('@/pages/Tables/Datatable.vue'),
            meta: {
              title: 'advanced',
              icon: 'mdi-circle-outline',
            },
          },
        ]
      },
      {
        path: '/Pages',
        name: 'Pages',
        meta:{
          title: 'Pages',
          icon: 'mdi-folder-cog',
        },
        children:[
          {
            path: '/Pages/Invoice',
            name: 'Invoice',
            component: () => import('@/pages/Pages/Invoice.vue'),
            meta: {
              title: 'Invoice',
              icon: 'mdi-circle-outline',
            },
          },
          {
            path: '/Pages/Faq',
            name: 'FAQ',
            component: () => import('@/pages/Pages/Faq.vue'),
            meta: {
              title: 'FAQ',
              icon: 'mdi-circle-outline',
            },
          },
          
        ]
      },
      
      {
        path: '/Contact',
        name: 'Contact',
        component: () => import('@/pages/Contact.vue'),
        meta: {
          title: 'Contact',
          icon: 'mdi-account-box',
          hidden: true,
        },
      },
    ],
  },
]
