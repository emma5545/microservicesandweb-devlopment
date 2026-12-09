<script lang="ts">
/* global fetch */
  type CatalogItem = {
    id: string;
    name: string;
    unitPriceSatang: number;
  };

  let catalogUrl = $state('/week5/catalog.json');
  let resultText = $state('กดปุ่มเพื่อโหลดข้อมูลจำลอง');

  async function loadCatalog() {
    resultText = 'กำลังโหลดข้อมูล...';

    try {
      const response = await fetch(catalogUrl);

      if (!response.ok) {
        resultText = `HTTP error: ${response.status}`;
        return;
      }

      const items = (await response.json()) as CatalogItem[];

      if (items.length === 0) {
        resultText = 'ไม่มีรายการใน mock';
        return;
      }

      resultText = items
        .map((item) => `${item.name}: ${item.unitPriceSatang} สตางค์`)
        .join('\n');
    } catch {
      resultText = 'เชื่อมต่อไม่ได้ หรือไม่สามารถอ่านข้อมูล JSON ได้';
    }
  }
</script>

<main class="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12">
  <h1 class="text-2xl font-bold">ฝึกโหลดข้อมูลสินค้าจำลอง (Week 5)</h1>

  <div>
    <button
      type="button"
      class="rounded-lg bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800"
      onclick={loadCatalog}
    >
      โหลดข้อมูลจำลอง
    </button>
  </div>

  <pre
    id="catalog-result"
    class="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm"
    aria-live="polite"
  >{resultText}</pre>
</main>