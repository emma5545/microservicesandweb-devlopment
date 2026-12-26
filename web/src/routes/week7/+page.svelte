<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  let isLoggedIn = $state(false);

  function toggleLogin() {
    isLoggedIn = !isLoggedIn;
  }
</script>

<h1>รายการทรัพยากร (Week 7)</h1>

<section>
  <p>สถานะ: {isLoggedIn ? 'เข้าสู่ระบบแล้ว' : 'ยังไม่ได้เข้าสู่ระบบ'}</p>
  <button type="button" onclick={toggleLogin}>
    {isLoggedIn ? 'ออกจากระบบตัวอย่าง' : 'เข้าสู่ระบบตัวอย่าง'}
  </button>
</section>

{#if data.error}
  <p role="alert">{data.error}</p>
{:else if data.items.length === 0}
  <p>ไม่พบ resources ใน mock</p>
{:else}
  <ul>
    {#each data.items as item (item.id)}
      <li>
        <strong>{item.code}</strong> — {item.name}
        ({item.isActive ? 'ใช้งานอยู่' : 'ไม่ใช้งาน'})
      </li>
    {/each}
  </ul>
{/if}