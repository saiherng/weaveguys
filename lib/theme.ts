/** Runs before the first paint, so a returning visitor never sees the wrong mode flash. */
export const themeScript = `try{if(localStorage.getItem('wg-mode')==='dark')document.documentElement.dataset.mode='dark'}catch(e){}`;
