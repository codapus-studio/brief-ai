export const blog = {
  "name": "AI Brief",
  "scope": "AI infrastructure and agent engineering",
  "description": "AI news, engineering write-ups and research from original sources, curated and summarised for people who build and run production systems.",
  "theme": "ai",
  "origin": "https://ai.codapus.studio",
  "sibling": {
    "name": "Quantum Brief",
    "url": "https://quantum.codapus.studio/"
  }
} as const;
export const xml = (s:string) => s.replace(/[&<>"']/g,(c)=>({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;',
}[c] ?? c));
