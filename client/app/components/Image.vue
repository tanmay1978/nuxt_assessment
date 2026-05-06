<template>
    <!-- A simple image component that handles loading errors and displays a fallback image if the original source fails to load -->
  <img
    :src="currentImageSrc"
    :alt="alt"
    :width="width"
    :height="height"
    @error="handleImageError"
    :class="['image-component', props.class]"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Define the props for the Image component, including default values for optional props
interface Props {
  src?: string
  alt?: string
  width?: number | string
  height?: number | string
  fallback?: string
  class?: string
}

// Define the default values for the props using withDefaults
const props = withDefaults(defineProps<Props>(), {
  src: '',
  alt: 'Image',
  width: 'auto',
  height: 'auto',
  fallback: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect width="200" height="200" fill="%23e0e0e0"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="%23999"%3ENo Image%3C/text%3E%3C/svg%3E'
})

// Use a ref to track the current image source, starting with the provided src or fallback
const currentImageSrc = ref(props.src || props.fallback)

// Handle image loading errors by switching to the fallback image if the original source fails to load
const handleImageError = () => {
    console.log(`Failed to load image: ${currentImageSrc.value}. Falling back to placeholder.`)
  if (currentImageSrc.value !== props.fallback) {
    currentImageSrc.value = props.fallback
  }
}
</script>

<style scoped>
.image-component {
  display: block;
  object-fit: cover;
}
</style>
