<!-- This is a layout component for the index page. It includes a header, a section for controls (like filters or sorting options), and a grid layout for displaying game items. The controls and game items are passed in as slots, allowing for flexible content insertion. -->
<style lang="scss">
    h1 {
        color: #75a5ec;
    }
    .image-gallery {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
        gap: 16px;
        margin-top: 20px;
    }
    .controls {
        display: flex;
        justify-content: flex-end;
        margin-bottom: 20px;
        color:#75a5ec;

        label {
            margin-right: 8px;
        }
    }
</style>

<template>
    <h1>Index page</h1>

    <!-- Slot for controls, such as filters or sorting options, aligned to the right -->
    <div class="controls">
        <slot name="controls" />
    </div>

    <!-- Slot for the game items, displayed in a responsive grid layout -->
    <div class="image-gallery">
        <slot />
    </div>
</template>