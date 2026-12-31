declare module "bibtex-parse-js" {
  export function toJSON(raw: string): {
    citationKey: string;
    entryTags: Record<string, string>;
  }[];
}
