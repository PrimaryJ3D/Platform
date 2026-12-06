// Runs in <head> before any Google tag. Basic consent mode: everything denied until the visitor accepts.
export const CONSENT_DEFAULTS_SCRIPT = `window.consentAskEverywhere=true;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"granted",security_storage:"granted",wait_for_update:500});
(function(){try{var s=JSON.parse(localStorage.getItem("cookie_consent_analytics")||"null");var ok=s&&s.choice==="granted"&&Date.now()-s.at<365*86400000&&navigator.globalPrivacyControl!==true;if(ok)gtag("consent","update",{analytics_storage:"granted"});}catch(e){}})();`;
