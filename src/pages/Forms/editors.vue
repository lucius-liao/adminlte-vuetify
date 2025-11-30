<template>
  <v-container>
    <!-- Quill Editor -->
    <v-card class="pa-4" elevation="2">
      <div class="text-h6 mb-2">Article Content</div>
      <quill-editor
        v-model="content"
        theme="snow"
        toolbar="full"
        style="height: 300px;"
      />
    </v-card>

    <!-- CodeMirror Editor -->
    <v-card class="pa-4 my-2" elevation="2" style="border-radius:16px;">
      <div
        class="text-h6 mb-2 pa-2"
        style="background-color:#1976d2;color:white;border-radius:8px;"
      >
        JS Editor
      </div>
      <div
        ref="editorEl"
        style="height:300px;border:1px solid #ccc;border-radius:8px;overflow:hidden;"
      ></div>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

// ✅ CodeMirror imports
import { EditorView, basicSetup } from 'codemirror'
import { EditorState } from '@codemirror/state'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'

// ✅ Quill 內容
const content = ref('<p>Hello world!</p>')

// ✅ CodeMirror 初始化
const editorEl = ref(null)
let view = null

onMounted(() => {
  if (editorEl.value) {
    const customTheme = EditorView.theme({
      '&': {
        height: '100%',
        borderRadius: '8px',
        backgroundColor: '#1e1e1e',
      },
      '.cm-content': {
        fontFamily: 'monospace',
        padding: '10px',
      },
      '.cm-gutters': {
        backgroundColor: '#2d2d2d',
        color: '#aaa',
      },
    })

    view = new EditorView({
      state: EditorState.create({
        doc: `// Hello CodeMirror 6\nconsole.log('Vuetify + CodeMirror!');`,
        extensions: [basicSetup, javascript(), oneDark, customTheme],
      }),
      parent: editorEl.value,
    })
  }
})

onBeforeUnmount(() => {
  if (view) view.destroy()
})
</script>
