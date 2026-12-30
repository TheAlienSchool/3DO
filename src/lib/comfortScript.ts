export const COMFORT_KEY = '3do-comfort'

/** Runs before the first paint, so a saved choice is there from the first moment. */
export const COMFORT_SCRIPT = `try{var c=JSON.parse(localStorage.getItem('${COMFORT_KEY}')||'{}'),d=document.documentElement.dataset;['movement','scene','reading','size'].forEach(function(k){if(typeof c[k]==='string')d[k]=c[k]})}catch(e){}`
