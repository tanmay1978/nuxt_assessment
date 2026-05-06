<template>
    <NuxtLayout>
        <!-- Using a named slot to inject sorting controls into the layout -->
        <template #controls>
            <div>
                <label for="fruit-select">Sort by:</label>
                <select v-model="selectedSortOption" id="fruit-select">
                    <option disabled value="">Please select one</option>
                    <option v-for="sortOption in sortOptions" :key="sortOption.id" :value="sortOption.value">
                        {{ sortOption.label }}
                    </option>
                </select>
            </div>
        </template>


        <!-- Display loading, error, or games based on the state of the data fetching -->
        <div v-if="pending">Loading games...</div>
        <div v-else-if="error">{{ error?.message || 'Unable to load games. Please try again.' }}</div>
        <div v-else-if="games?.length === 0">No games found for 2015–2017.</div>

        <!-- Render GameCard components for each game, sorted based on the selected option -->
        <GameCard v-else v-for="game in selectedSortOption === 'rating' ? sortedGamesByAvgRating: sortedGamesByReleaseDate || []" :key="game.id" :game="game"/>
    </NuxtLayout>
</template>

<script setup lang="ts">
import { fetchRandomGamesFromDateRange } from '../composables/useGames';
import { ref } from 'vue';


// State for selected sort option
const selectedSortOption = ref('rating') 


// Sort options for the dropdown
const sortOptions = ref([
    {id:1, value: 'rating', label: 'Average Rating' },
    {id:2, value: 'release_date', label: 'Release Date' }
]);


// Fetch games data using useAsyncData
const { data: games, pending, error } = await useAsyncData(
  'random-games',
  () => fetchRandomGamesFromDateRange(15)
);


// Computed properties for sorted games
const sortedGamesByAvgRating = computed(() => {
  return (games.value ?? [])
    .slice()
    .sort((a, b) => {
      const avgA = Array.isArray(a.reviews) ? (a.reviews.reduce((sum, r) => sum + r.rating, 0) / (a.reviews.length || 1)) : 0
      const avgB = Array.isArray(b.reviews) ? (b.reviews.reduce((sum, r) => sum + r.rating, 0) / (b.reviews.length || 1)) : 0
      return avgB - avgA
    })
})

// Sort by release date (newest first)
const sortedGamesByReleaseDate = computed(() => {
  return (games.value ?? [])
    .slice()
    .sort((a, b) => {
      return new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
    })
})


// Set the layout for this page to 'grid' which is defined in app/layouts/grid.vue
definePageMeta({ 
  layout: 'grid'
});
</script>
