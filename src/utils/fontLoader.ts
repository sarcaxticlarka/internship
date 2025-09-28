export const loadHinglishFonts = () => {
  if (typeof window === 'undefined') return;
  
  // Check if fonts are already loaded
  if (document.querySelector('link[href*="Noto+Sans"]')) return;
  
  const link1 = document.createElement('link');
  link1.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&display=swap';
  link1.rel = 'stylesheet';
  document.head.appendChild(link1);
  
  const link2 = document.createElement('link');
  link2.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&display=swap';
  link2.rel = 'stylesheet';
  document.head.appendChild(link2);
};

export const hinglishFontStyle = {
  fontFamily: '"Noto Sans", "Noto Sans Devanagari", sans-serif',
  fontFeatureSettings: '"liga" 1, "clig" 1, "kern" 1',
  textRendering: 'optimizeLegibility' as const,
  fontVariantLigatures: 'common-ligatures'
};
