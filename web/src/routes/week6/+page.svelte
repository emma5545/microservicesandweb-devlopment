<script lang="ts">
	import ResourceList from '../../lib/week6/ResourceList.svelte';
	import { isResourceList, type Resource } from '../../lib/week6/resource';

	type LoadStatus = 'idle' | 'loading' | 'ready' | 'empty' | 'error';

	let status = $state<LoadStatus>('idle');
	let items = $state<Resource[]>([]);
	let errorMessage = $state('');

	async function loadResources() {
		status = 'loading';
		errorMessage = '';

		try {
			const response = await globalThis.fetch('/week6/resources.json');
			if (!response.ok) {
				items = [];
				errorMessage = `เกิดข้อผิดพลาดจากเซิร์ฟเวอร์ (HTTP ${response.status})`;
				status = 'error';
				return;
			}

			const data: unknown = await response.json();
			if (!isResourceList(data)) {
				items = [];
				errorMessage = 'ข้อมูลสินค้าผิดรูปแบบ ไม่สามารถแสดงผลได้';
				status = 'error';
				return;
			}

			if (data.length === 0) {
				items = [];
				status = 'empty';
				return;
			}

			items = data;
			status = 'ready';
		} catch {
			items = [];
			errorMessage = 'เชื่อมต่อไม่ได้';
			status = 'error';
		}
	}
</script>

<main>
	<h1>รายการสินค้า (Week 6)</h1>

	<button type="button" onclick={loadResources} disabled={status === 'loading'}>
		{status === 'error' ? 'ลองอีกครั้ง' : 'โหลดรายการ'}
	</button>

	{#if status === 'idle'}
		<p>กรุณากดปุ่ม “โหลดรายการ” เพื่อดูข้อมูลสินค้า</p>
	{:else if status === 'loading'}
		<p>กำลังโหลด...</p>
	{:else if status === 'ready'}
		<ResourceList {items} emptyText="ไม่พบรายการ" />
	{:else if status === 'empty'}
		<ResourceList items={[]} emptyText="ไม่พบรายการ" />
	{:else if status === 'error'}
		<p role="alert">{errorMessage}</p>
	{/if}
</main>