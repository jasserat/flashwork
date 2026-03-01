export const VerifyPathname = (pathname: string, href: string) => {
  if (href === '/') {
    if (pathname === '/') return true;
  } else if (pathname.startsWith(href)) return true;
  return false;
};
