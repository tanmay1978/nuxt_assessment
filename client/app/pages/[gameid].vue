<template>
    <!-- Use the 'grid' layout for this page, which provides a structured layout for displaying game items and controls -->
    <div>
        <!-- Controls slot for sorting options, aligned to the right -->
        <div class="header">
            <h1>{{ game?.title }}</h1>
            <NuxtLink to="/">Back to Games</NuxtLink>
        </div>

        <!-- Display game details, including description, cover image, release date, average rating, developer, publisher, and genre -->
        <p>{{ game?.description }}</p>
        <Image :src="imageUrl" alt="Game Image" width="100%" height="300" class="game-image" />
        <p>Release Date: {{ game?.release_date }}</p>
        <p>Average Rating: {{ avg_rating }}</p>
        <p>Developer: {{ game?.developer.name }}</p>
        <p>Publisher: {{ game?.publisher.name }}</p>
        <p>Genre: {{ game?.genre.name }}</p>

        <hr>

        <!-- Reviews section, displaying a list of reviews for the game, including review text, rating, and the username of the reviewer -->
        <div class="reviews">
            <h2>Reviews</h2>
            <ul>
                <li v-for="review in reviews" :key="review.id">
                    <p class="review_text">{{ review.review_text }}</p>
                    <p>Rating: {{ review.rating }}</p>
                    <p>By: {{ review.user.username }}</p>
                </li>
            </ul>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import { computed } from 'vue'
    
    // Import the fetchGameById function from the useGames composable to fetch game details based on the game ID from the route parameters
    const gameid = useRoute().params.gameid

    // Fetch game data using useAsyncData, which allows for server-side rendering and reactive data fetching. The key for the cache is based on the game ID to ensure unique caching for each game.
    const { data: game, pending, error } = await useAsyncData(`game-${gameid}`, () => fetchGameById(Number(gameid)))

    // Compute the average rating for the game by calculating the mean of the ratings from the reviews, and format it to one decimal place. If there are no reviews, return 'N/A'.
    const avg_rating = computed(() => {
        const rating = game.value?.reviews.reduce((sum, review) => sum + review.rating, 0) / game.value?.reviews.length
        if (rating === null || rating === undefined) {
            return 'N/A'
        }
        return rating.toFixed(1)
    })

    // Base URL for the API, read from environment variables for flexibility across different environments (development, staging, production)
    const API_BASE = import.meta.env.VITE_API_BASE_URL

    // Compute the image URL for the game by constructing it from the API base URL and the game's cover image. If there is no cover image, it will fallback to an empty string, which will trigger the Image component's fallback mechanism.
    const imageUrl = computed(() => `${API_BASE}${game.value?.images?.find(img => img.image_type === 'Cover')?.image_url}`)

    // Compute the reviews for the game, returning an empty array if there are no reviews to ensure that the reviews section can still render without errors.
    const reviews = computed(() => game.value?.reviews || [])

    // Define the page metadata, specifying that this page should use the 'details' layout, which is a simple layout for displaying detailed information about a single game.
    definePageMeta({
        layout: 'details'
    })
</script>

<style lang="scss" scoped>
    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;

        a {
            color: #61dafb;
            text-decoration: none;
            font-weight: bold;
            transition: color 0.3s ease;

            &:hover {
                color: #21a1f1;
            }
        }
    }

    h1 {
        color: #fff;
        margin-bottom: 16px;
    }

    p {
        color: #ccc;
        font-size: 18px;
    }

    hr {
        margin: 24px 0;
        border: none;
        border-top: 1px solid #5d7aa5;
    }

    .reviews {
        color: #fff;

        ul {
            list-style: none;
            padding: 0;

            li {
                margin-bottom: 12px;
                padding: 12px;
                background-color: #294f6e;
                border-radius: 8px;
                padding: 15px;
            }
        }

        .review_text {
            font-style: italic;
            margin-bottom: 8px;
            background-color: lightsteelblue;
            border-radius: 8px;
            padding: 10px;
            color: #294f6e;
        }
    }
</style>