// Meta (Facebook) pixel, site-wide. The stub queues events immediately so the
// first PageView is never lost; the library itself loads after page load to protect LCP.
export const META_PIXEL_ID = "891075880121488";

export const metaPixelBootstrap = `!function(f,n){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');
(function(){function l(){var s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(s)}if(document.readyState==='complete')setTimeout(l,1500);else window.addEventListener('load',function(){setTimeout(l,1500)})})();`;
