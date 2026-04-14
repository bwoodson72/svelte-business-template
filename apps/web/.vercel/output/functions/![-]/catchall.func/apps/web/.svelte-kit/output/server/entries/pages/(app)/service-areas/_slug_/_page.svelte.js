import { e as escape_html } from "../../../../../chunks/escaping.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    $$renderer2.push(`<h1>Service Area: ${escape_html(data.slug)}</h1>`);
  });
}
export {
  _page as default
};
