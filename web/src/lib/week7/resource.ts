export interface ResourceItem {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
}

export function isResourceList(data: unknown): data is ResourceItem[] {
  if (!Array.isArray(data)) return false;

  return data.every((item) => {
    if (typeof item !== 'object' || item === null) return false;
    const candidate = item as Record<string, unknown>;
    return (
      typeof candidate.id === 'string' &&
      typeof candidate.code === 'string' &&
      typeof candidate.name === 'string' &&
      typeof candidate.isActive === 'boolean'
    );
  });
}