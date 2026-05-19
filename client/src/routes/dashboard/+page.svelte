<script lang="ts">
    import { auth } from '../../lib/stores/auth';
    import { onMount } from 'svelte';
    
    let user = null;
    
    onMount(() => {
        const unsubscribe = auth.subscribe(state => {
        user = state.user;
        });
    
        return () => {
        unsubscribe();
        };
    });
</script>
<h1>This is the dashboard page!</h1>