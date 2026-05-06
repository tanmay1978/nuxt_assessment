<template>
    <div>
        <div class="header">
            <h1>{{ game?.title }}</h1>
            <NuxtLink to="/">Back to Games</NuxtLink>
        </div>
        <p>{{ game?.description }}</p>
        <Image :src="imageUrl" alt="Game Image" width="100%" height="300" class="game-image" />
        <p>Release Date: {{ game?.release_date }}</p>
        <p>Average Rating: {{ avg_rating }}</p>
        <p>Developer: {{ game?.developer.name }}</p>
        <p>Publisher: {{ game?.publisher.name }}</p>
        <p>Genre: {{ game?.genre.name }}</p>

        <hr>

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
    const gameid = useRoute().params.gameid

    const { data: game, pending, error } = await useAsyncData(`game-${gameid}`, () => fetchGameById(Number(gameid)))

    const avg_rating = computed(() => {
        const rating = game.value?.reviews.reduce((sum, review) => sum + review.rating, 0) / game.value?.reviews.length
        if (rating === null || rating === undefined) {
            return 'N/A'
        }
        return rating.toFixed(1)
    })

    console.log('Fetched game data:', game.value)

    const API_BASE = import.meta.env.VITE_API_BASE_URL

    const imageUrl = computed(() => `${API_BASE}${game.value?.images?.find(img => img.image_type === 'Cover')?.image_url}`)

    const reviews = computed(() => game.value?.reviews || [])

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