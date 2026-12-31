<script setup>
import { ref } from 'vue'

defineProps({ title: String })
const dialog = ref(null)
const active = ref(false)

function open() {
  active.value = true
  dialog.value.showModal()
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" :aria-label="title" @close="active = false" @click.self="dialog.close()"
    class="m-auto max-h-[92dvh] w-[94%] max-w-4xl rounded-2xl text-inherit backdrop:bg-[#0e241dcc]">
    <div class="flex max-h-[92dvh] flex-col">
      <div class="flex flex-wrap items-center justify-between gap-x-3 border-b px-5 py-2">
        <h3 class="mr-auto text-base">{{ title }}</h3>
        <slot name="actions" />
        <button class="link" autofocus @click="dialog.close()">Close ×</button>
      </div>
      <div v-if="active" class="overflow-auto overscroll-contain">
        <slot />
      </div>
    </div>
  </dialog>
</template>
