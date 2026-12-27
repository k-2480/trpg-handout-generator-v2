<script lang="ts">
    type Props = {
        save: () => void;
        open: (event: Event) => void;
        appName: string;
    };
    let props: Props = $props();
</script>

<header>
    <h1>{props.appName}</h1>
    <input type="file" onchange={props.open} />
    <button onclick={props.save}>保存</button>
</header>
