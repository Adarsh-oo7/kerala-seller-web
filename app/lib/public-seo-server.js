import { cache } from 'react';
import PublicSeo from './public-seo.cjs';
const {BASE,canonicalStore,indexedShop,safeProductId,shopProductUrl,eligibleProduct,noindex}=PublicSeo;
const API=process.env.KS_PUBLIC_READ_API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.keralasellers.in';
export const getPublic = cache(async (path) => {
  try {
    const res=await fetch(API+path,{cache:'no-store',signal:AbortSignal.timeout(5000),headers:{Accept:'application/json'}});
    if(res.status===404)return {status:404};
    if(!res.ok)return {status:res.status};
    return {status:200,data:await res.json()};
  } catch {return {status:503};}
});
export const getShop=cache(async slug=>getPublic('/shop/'+encodeURIComponent(slug)+'/'));
export const getProduct=cache(async id=>safeProductId(id)?getPublic('/api/products/'+encodeURIComponent(id)+'/'):{status:404});
const list = value => Array.isArray(value)?value:Array.isArray(value?.results)?value.results:[];
export async function getPublicShopLinks() {
  const r=await getPublic('/user/store/shops/');
  if(r.status!==200)return [];
  return list(r.data).flatMap(s=>{
    const href=canonicalStore(s);
    return href && typeof s.name==='string'?[{href,label:s.name}]:[];
  });
}
export async function getPublicProductLinks() {
  const r=await getPublic('/api/products/?in_stock=true');
  if(r.status!==200)return [];
  const products=list(r.data).filter(p=>safeProductId(p.id) && p.is_active!==false && Number(p.online_stock)>0 && p.sale_type!=='OFFLINE' && typeof p.name==='string').slice(0,12);
  const verified=await Promise.all(products.map(async p=>{
    const detail=await getProduct(p.id);
    if(detail.status!==200)return null;
    const shop=await findProductShop(detail.data,p.id);
    const href=shopProductUrl(shop,p.id);
    return href?{href,label:p.name}:null;
  }));
  return verified.filter(Boolean);
}
export function shopMetadata(result) {
  if(result.status!==200||!indexedShop(result.data))return {title:'Shop | Kerala Sellers',...noindex};
  const {data}=result;
  const store=data.store, canonical=canonicalStore(data);
  return {title:store.meta_title||store.name+' | Kerala Sellers',description:store.meta_description||store.description||'Browse '+store.name+' on Kerala Sellers.',alternates:{canonical},robots:{index:true,follow:true}};
}
export function productMetadata(shop,id) {
  const p=eligibleProduct(shop,id);
  if(!p)return {title:'Product | Kerala Sellers',...noindex};
  return {title:p.name+' | '+shop.store.name,description:typeof p.description==='string'?p.description.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,160):'View product details at '+shop.store.name+'.',alternates:{canonical:shopProductUrl(shop,id)},robots:{index:true,follow:true}};
}
export async function findProductShop(product,id) {
  // Existing public detail payload contains store.seller_phone; use only to resolve the
  // already-existing product's store internally. Never emit the identifier to metadata/markup.
  const identifier=product?.store?.seller_phone;
  if(!identifier || !/^\d{10,15}$/.test(String(identifier)))return null;
  const result=await getShop(identifier);
  return result.status===200&&eligibleProduct(result.data,id)?result.data:null;
}
export function storeProductLinks(data) {
  return (data?.products||[]).flatMap(p=>{
    const href=shopProductUrl(data,p.id);
    return href&&eligibleProduct(data,p.id)?[{href,label:p.name}]:[];
  });
}
