import { tools } from '../config/tools';
import type { ToolConfig } from '../types/config';

export function getEnabledTools(): ToolConfig[] {
  return tools.filter((tool) => tool.enabled !== false);
}

export function getToolBySlug(slug: string): ToolConfig | undefined {
  return getEnabledTools().find((tool) => tool.slug === slug);
}

export function getCategories(): string[] {
  return Array.from(new Set(getEnabledTools().map((tool) => tool.category))).sort((a, b) => a.localeCompare(b, 'de'));
}

export function getToolsByCategory(): Array<[string, ToolConfig[]]> {
  return getCategories().map((category) => [
    category,
    getEnabledTools().filter((tool) => tool.category === category),
  ]);
}

export function getRelatedTools(tool: ToolConfig, limit = 4): ToolConfig[] {
  const all = getEnabledTools().filter((item) => item.slug !== tool.slug);
  const preferred = (tool.relatedSlugs || [])
    .map((slug) => all.find((item) => item.slug === slug))
    .filter((item): item is ToolConfig => Boolean(item));

  const sameCategory = all.filter(
    (item) => item.category === tool.category && !preferred.some((preferredTool) => preferredTool.slug === item.slug),
  );

  const remaining = all.filter(
    (item) => !preferred.some((preferredTool) => preferredTool.slug === item.slug) && !sameCategory.some((same) => same.slug === item.slug),
  );

  return [...preferred, ...sameCategory, ...remaining].slice(0, limit);
}
