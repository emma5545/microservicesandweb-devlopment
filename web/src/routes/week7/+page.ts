import type { PageLoad } from './$types';
import { isResourceList, type ResourceItem } from '../../lib/week7/resource';

export interface Week7PageData {
  items: ResourceItem[];
  error: string | null;
}

export const load: PageLoad = async ({ fetch }): Promise<Week7PageData> => {
  try {
    const response = await fetch('/week7/resources.json');
    if (!response.ok) {
      return {
        items: [],
        error: `ไม่สามารถโหลดข้อมูลได้ (HTTP ${response.status})`
      };
    }

    const payload: unknown = await response.json();
    if (!isResourceList(payload)) {
      return {
        items: [],
        error: 'รูปแบบข้อมูลไม่ถูกต้อง'
      };
    }

    return {
      items: payload,
      error: null
    };
  } catch {
    return {
      items: [],
      error: 'เกิดข้อผิดพลาดระหว่างโหลดข้อมูล'
    };
  }
};