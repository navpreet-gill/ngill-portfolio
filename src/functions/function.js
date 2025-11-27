import htmlContent from '../index.html?raw';  // if using Wrangler v2 with modules

export function onRequest(context) {
    return new Response(htmlContent, {
        headers: { "Content-Type": "text/html" }
    });
}