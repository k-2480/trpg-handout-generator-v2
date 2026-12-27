<script>
    let { title = $bindable() } = $props();
</script>

<input bind:value={title} />
