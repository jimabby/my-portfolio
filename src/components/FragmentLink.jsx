import { useLinkClickHandler, useLocation } from 'react-router';

// A native fragment jump drops the history state that points back to the
// filtered index. Let the router handle ordinary clicks and keep the fragment
// href for copying the link and opening it in another tab.
export default function FragmentLink({ href, children, ...props }) {
  const { search, state } = useLocation();
  const navigate = useLinkClickHandler({ search, hash: href }, { state });
  const onClick = (event) => {
    navigate(event);
    if (!event.defaultPrevented) return; // Leave modified clicks to the browser.

    // RouteScrollManager scrolls after navigation. Move keyboard focus too,
    // so the next Tab starts at the destination instead of the old link.
    const section = document.getElementById(href.slice(1));
    const target = section?.querySelector('section:scope > h2') ?? section;
    if (!target) return;
    if (!target.hasAttribute('tabindex')) {
      target.tabIndex = -1;
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    target.focus({ preventScroll: true });
  };
  return <a {...props} href={href} onClick={onClick}>{children}</a>;
}
