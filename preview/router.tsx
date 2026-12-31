import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';

// Địa chỉ dạng #/button/kieu: trang, rồi tới mục trong trang
type Route = { slug: string; section?: string };
const read = (): Route => {
  const [slug, section] = decodeURIComponent(location.hash).replace(/^#\/?/, '').split('/');
  return { slug: slug || 'gioi-thieu', section };
};
const Ctx = createContext<{ route: Route }>({ route: { slug: '' } });
export const useRoute = () => useContext(Ctx).route;
export const go = (to: string) => { location.hash = '/' + to; };

export function Router({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    if (route.section) document.getElementById(route.section)?.scrollIntoView();
    else scrollTo(0, 0);
  }, [route]);
  return <Ctx.Provider value={{ route }}>{children}</Ctx.Provider>;
}

export const Link = ({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...rest} href={`#/${to}`} />;
