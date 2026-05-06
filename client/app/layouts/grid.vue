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

    <div class="controls">
        <slot name="controls" />
    </div>

    <div class="image-gallery">
        <slot />
    </div>
</template>