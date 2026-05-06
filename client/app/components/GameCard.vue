<template>
    <!-- A card component that displays game information, including an image, title, release date, rating, and genre. The card is clickable and links to the game's detail page. -->
    <NuxtLink :to="`/${props.game.id}`" class="card-link">
        <div class="game-card">
            <Image :src="imageUrl" alt="Generated Image 1" class="my-image" width="400" height="300" />

            <h4>{{ game.title }}</h4>

            <p>Release Date: {{ game.release_date }}</p>

            <p>Rating: {{ avg_rating }}</p>

            <p>Genre: {{ props.game.genre.name }}</p>
        </div>
    </NuxtLink>
    
</template>

<script setup lang="ts">
    import { computed } from 'vue'
    import type { GameResponse } from '../composables/useGames'

    // Define the structure of the props expected by the GameCard component, which includes a game object of type GameResponse
    interface GameCardProperties {
        game: GameResponse
    }
    
    // Base URL for the API, read from environment variables for flexibility across different environments (development, staging, production)
    const API_BASE = import.meta.env.VITE_API_BASE_URL
    
    // Define the props for the GameCard component using defineProps, which allows us to access the game data passed to this component
    const props = defineProps<GameCardProperties>()

    // Compute the image URL for the game by constructing it from the API base URL and the game's ID, specifying dimensions for the image
    const imageUrl = computed(() => `${API_BASE}/media/${props.game.id}?w=400&h=300`)


    // Compute the average rating for the game by calculating the mean of the ratings from the reviews, and format it to one decimal place. If there are no reviews, return 'N/A'.
    const avg_rating = computed(() => {
        const rating = props.game.reviews.reduce((sum, review) => sum + review.rating, 0) / props.game.reviews.length
        if (rating === null || rating === undefined) {
            return 'N/A'
        }
        return rating.toFixed(1)
    })
        


</script>

<style lang="scss" scoped>
    .game-card {
        // border: 2px solid rgba(161, 46, 255, 0.4);
        background-color: #121212;
        border-radius: 12px;
        padding: 16px;
        box-shadow: inset 0 0 10px rgba(173, 216, 230, 0.1),
                    0 0 15px rgba(161, 46, 255, 0.4),
                    0 0 30px rgba(173, 216, 230, 0.1);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        transition: all 0.3s ease;

        &:hover {
            border-color: rgba(173, 216, 230, 0.8);
            box-shadow: 
                0 0 20px rgba(142, 192, 250, 0.5),
                0 0 40px rgba(173, 216, 230, 0.2);
            transform: translateY(-5px);
        }

        h4 {
            color: #ecf0f1;
            margin-top: 12px;
            text-align: left;
        }

        p {
            color: #bdc3c7;
            margin: 4px 0;
            text-align: left;
        }
    }


    .my-image {
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        margin-top: 10px;
    }

    .card-link {
        text-decoration: none;
    }
</style>