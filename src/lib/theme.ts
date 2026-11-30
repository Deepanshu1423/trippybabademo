const storageKey = 'trippybaba-theme';
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem('${storageKey}')}catch(e){}if(t!=='light'&&t!=='dark')t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t})()`;
