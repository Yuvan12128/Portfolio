import { useState, useEffect, useCallback } from 'react';

const PROJECT_HASH_PREFIX = '#/project/';

export function useHashRoute() {
  const getProjectSlugFromHash = () => {
    if (typeof window === 'undefined') return null;
    const hash = window.location.hash;
    if (hash.startsWith(PROJECT_HASH_PREFIX)) {
      return hash.slice(PROJECT_HASH_PREFIX.length) || null;
    }
    return null;
  };

  const [activeProjectSlug, setActiveProjectSlug] = useState(getProjectSlugFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setActiveProjectSlug(getProjectSlugFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openProject = useCallback((slug) => {
    if (!slug) return;
    window.location.hash = `${PROJECT_HASH_PREFIX}${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback((sectionId = '') => {
    if (sectionId) {
      const targetId = sectionId.startsWith('#') ? sectionId : `#${sectionId}`;
      window.history.pushState(null, '', targetId);
      setActiveProjectSlug(null);
      requestAnimationFrame(() => {
        const el = document.querySelector(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.history.pushState(null, '', '#home');
      setActiveProjectSlug(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { activeProjectSlug, openProject, goHome };
}
