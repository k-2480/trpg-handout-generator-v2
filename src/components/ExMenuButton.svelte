<script lang="ts">
    let { isExMenuOpen = $bindable() }: { isExMenuOpen: boolean } = $props();
</script>

<label class="ex-menu-button">
    <span class="switch-text-label">拡張設定</span>
    <div class="switch-text">
        <input type="checkbox" role="switch" bind:checked={isExMenuOpen} />
        <span class="switch-text-track"></span>
    </div>
</label>

<style>
    .ex-menu-button {
        display: flex;
        align-items: center;
    }

    .switch-text-label {
        padding: 0;
        margin: 0;
        margin-right: 3px;
        margin-left: 7px;
    }

    .switch-text {
        display: inline-block;
        cursor: pointer;

        input {
            position: absolute;
            opacity: 0;
            width: 1px;
            height: 1px;

            &:checked {
                + .switch-text-track {
                    background-color: #008060;

                    &::before {
                        content: "ON";
                        right: auto;
                        left: 8px;
                    }
                    &::after {
                        transform: translateX(20px);
                    }
                }
            }
        }

        input {
            &:focus-visible {
                + .switch-text-track {
                    outline: 1px solid #111;
                    outline-offset: 1px;
                }
            }
        }
    }

    .switch-text-track {
        position: relative;
        display: block;
        width: 38px;
        height: 18px;
        border-radius: 999px;
        background-color: #bbb;
        transition: background-color 0.25s;

        &::before {
            content: "OFF";
            position: absolute;
            top: 50%;
            right: 4px;
            transform: translateY(-50%);
            font-size: 8px;
            font-weight: 700;
            color: #fff;
        }

        &::after {
            content: "";
            position: absolute;
            top: 2px;
            left: 2px;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #fff;
            transition: transform 0.25s;
        }
    }
</style>
