<script setup>
const { data: image_from_TOS } = await useFetch('/api/tosbucket', {
  query: { key: 'anon.jpg' }
})
</script>

<template>
  <NuxtImg :src="image_from_TOS.url" />
</template>