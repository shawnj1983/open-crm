// The browser tab's title: the page's name, then the product's. The product's
// name is the manifest's (everyapp.config.ts).

/** The tab's title on a page without a name of its own. */
export const PRODUCT_NAME = "Alfred CRM";

/** A route's `head`: its page's title in the tab, as "Companies · Alfred CRM". */
export function pageHead(name: string) {
  return { meta: [{ title: `${name} · ${PRODUCT_NAME}` }] };
}
