export interface Template {
  id: 'teal' | 'terracotta' | 'obsidian';
  name: string;
  colors: readonly [string, string, string];
  background: readonly [string, string];
  plate: string;
  crestLine: string;
}
