function _layout($$renderer, $$props) {
  let { children } = $$props;
  $$renderer.push(`<a href="#main-content" class="skip-link">Skip to main content</a> `);
  children($$renderer);
  $$renderer.push(`<!---->`);
}
export {
  _layout as default
};
