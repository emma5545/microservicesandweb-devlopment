<script lang="ts">
  let { children } = $props();
</script>

<nav aria-label="Week 7 navigation">
  <a href="/week7">หน้าทรัพยากร</a>
  <a href="/week7/account">หน้าบัญชี</a>
</nav>

<main>
  {@render children()}
</main>