import { $ as attr, a0 as ensure_array_like, a1 as stringify } from "../../../chunks/renderer.js";
import { e as escape_html } from "../../../chunks/escaping.js";
function Header($$renderer) {
  const BUSINESS_NAME = "Your Business Name";
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Service Areas", href: "/service-areas" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" }
  ];
  let isMenuOpen = false;
  $$renderer.push(`<header class="sticky top-0 z-50 bg-surface-base border-b border-border-default shadow-sm"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16 lg:h-20"><a href="/" class="font-display text-xl font-bold text-text-primary hover:text-brand-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 rounded-sm"${attr("aria-label", `${stringify(BUSINESS_NAME)} — home`)}>Your Business Name</a> <nav aria-label="Main navigation" class="hidden lg:flex items-center gap-1"><!--[-->`);
  const each_array = ensure_array_like(navLinks);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let link = each_array[$$index];
    $$renderer.push(`<a${attr("href", link.href)} class="px-3 py-2 rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary">${escape_html(link.label)}</a>`);
  }
  $$renderer.push(`<!--]--></nav> <a href="/contact" class="hidden lg:inline-flex items-center px-5 py-2.5 bg-brand-primary text-text-on-brand rounded-md text-sm font-semibold hover:bg-brand-primary-hover transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2">Get a Free Quote</a> <button type="button" class="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary" aria-label="Toggle navigation menu"${attr("aria-expanded", isMenuOpen)} aria-controls="mobile-menu">`);
  {
    $$renderer.push("<!--[-1-->");
    $$renderer.push(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`);
  }
  $$renderer.push(`<!--]--></button></div></div> `);
  {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]--></header>`);
}
function Footer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    $$renderer2.push(`<footer class="bg-surface-raised border-t border-border-default mt-auto"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"><div class="lg:col-span-1"><p class="font-display text-xl font-bold text-text-primary mb-2">Your Business Name</p> <p class="text-body-sm text-text-muted mb-5 leading-relaxed">Professional Service You Can Trust</p> <address class="not-italic space-y-1.5 text-sm text-text-secondary mb-6"><p><a href="tel:+15551234567" class="hover:text-text-primary transition-colors">(555) 123-4567</a></p> <p><a href="mailto:hello@yourbusiness.com" class="hover:text-text-primary transition-colors">hello@yourbusiness.com</a></p> <p>123 Main Street, City, ST 00000</p></address> <div class="flex items-center gap-4"><span role="link" tabindex="0" aria-label="Facebook (link coming soon)" class="text-sm text-text-muted cursor-pointer">Facebook</span> <span role="link" tabindex="0" aria-label="Instagram (link coming soon)" class="text-sm text-text-muted cursor-pointer">Instagram</span> <span role="link" tabindex="0" aria-label="Google (link coming soon)" class="text-sm text-text-muted cursor-pointer">Google</span></div></div> <div><h3 class="text-xs font-semibold text-text-primary uppercase tracking-widest mb-4">Services</h3> <ul class="space-y-2.5"><li><a href="/services" class="text-sm text-text-muted hover:text-text-primary transition-colors">All Services</a></li></ul></div> <div><h3 class="text-xs font-semibold text-text-primary uppercase tracking-widest mb-4">Company</h3> <ul class="space-y-2.5"><li><a href="/about" class="text-sm text-text-muted hover:text-text-primary transition-colors">About Us</a></li> <li><a href="/service-areas" class="text-sm text-text-muted hover:text-text-primary transition-colors">Service Areas</a></li> <li><a href="/blog" class="text-sm text-text-muted hover:text-text-primary transition-colors">Blog</a></li> <li><a href="/faq" class="text-sm text-text-muted hover:text-text-primary transition-colors">FAQ</a></li> <li><a href="/contact" class="text-sm text-text-muted hover:text-text-primary transition-colors">Contact</a></li></ul></div> <div><h3 class="text-xs font-semibold text-text-primary uppercase tracking-widest mb-4">Legal</h3> <ul class="space-y-2.5"><li><a href="/privacy" class="text-sm text-text-muted hover:text-text-primary transition-colors">Privacy Policy</a></li> <li><a href="/terms" class="text-sm text-text-muted hover:text-text-primary transition-colors">Terms of Service</a></li></ul></div></div> <div class="mt-12 pt-8 border-t border-border-subtle"><p class="text-sm text-text-muted text-center">© ${escape_html(year)} Your Business Name. All rights reserved.</p></div></div></footer>`);
  });
}
function _layout($$renderer, $$props) {
  let { children } = $$props;
  Header($$renderer);
  $$renderer.push(`<!----> <main id="main-content" tabindex="-1">`);
  children($$renderer);
  $$renderer.push(`<!----></main> `);
  Footer($$renderer);
  $$renderer.push(`<!---->`);
}
export {
  _layout as default
};
