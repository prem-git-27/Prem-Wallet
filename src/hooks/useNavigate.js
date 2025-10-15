import { useState, useEffect } from 'react';

export const useNavigate = () => {
  return (path) => {
    window.location.hash = path;
  };
};

export const useLocation = () => {
  const [pathname, setPathname] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleHashChange = () => {
      setPathname(window.location.hash.slice(1) || '/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return { pathname };
};
