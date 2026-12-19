<script lang="ts">
	import type { Resource } from '../week6/resource';

	let {
		items,
		emptyText = 'ไม่พบรายการ'
	}: {
		items: Resource[];
		emptyText?: string;
	} = $props();
</script>

{#if items.length === 0}
	<p>{emptyText}</p>
{:else}
	<ul>
		{#each items as item (item.id)}
			<li>
				<strong>{item.name}</strong>
				<span>({item.code})</span>
				<span>- {item.isActive ? 'พร้อมใช้งาน' : 'ไม่พร้อมใช้งาน'}</span>
			</li>
		{/each}
	</ul>
{/if}