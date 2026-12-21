'use strict';
const BASE = 'https://www.keralasellers.in';
const RESERVED = new Set(['www','api','admin','app','dashboard','support','help','mail','static','media','blog','shop','store','user','login','prebook','products','contact','about']);
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && /[a-z]/.test(value) && !RESERVED.has(value);
function canonicalStore(data, fallbackSlug) {
  const store = data?.store || data || {};
  const slug = store.store_slug || fallbackSlug;
  if (!safeSlug(slug)) return null;
  const fallback = BASE + '/shop/' + slug;
  const official = data?.official_url || store.official_url;
  if (!official) return fallback;
  try {
    const u = new URL(official);
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return fallback;
    const path = u.pathname.replace(/\/+$/, '');
    if (['keralasellers.in','www.keralasellers.in'].includes(u.hostname) && path === '/shop/'+slug) return fallback;
    if (u.hostname === slug + '.keralasellers.in' && !path && !RESERVED.has(slug)) return 'https://' + u.hostname;
  } catch {}
  return fallback;
}
function indexedShop(data) {
  return data?.indexable === true && !!canonicalStore(data) && typeof data?.store?.name === 'string' && data.store.verification_status !== 'rejected';
}
function safeProductId(value) { return /^\d+$/.test(String(value ?? '')) && Number(value)>0 && Number.isSafeInteger(Number(value)); }
function shopProductUrl(data,id) {
  const shop = canonicalStore(data);
  return indexedShop(data) && shop && safeProductId(id) ? shop+'/product/'+String(id) : null;
}
function eligibleProduct(data,id) {
  if (!indexedShop(data) || !safeProductId(id) || !Array.isArray(data.products)) return null;
  const p=data.products.find(x=>String(x.id)===String(id));
  if (!p || p.is_active===false || typeof p.name!=='string') return null;
  const offline=data.reason==='OFFLINE_ONLY_NO_CHECKOUT';
  if (offline ? Number(p.total_stock||0)<=0 && Number(p.online_stock||0)<=0 : Number(p.online_stock||0)<=0 || p.sale_type==='OFFLINE') return null;
  return p;
}
const noindex = { robots: {index:false,follow:false}, alternates: {canonical:null} };
module.exports={BASE,safeSlug,canonicalStore,indexedShop,safeProductId,shopProductUrl,eligibleProduct,noindex};
