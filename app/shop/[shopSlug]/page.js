import { headers } from 'next/headers';
import { notFound, permanentRedirect } from 'next/navigation';
import PublicSeo from '../../lib/public-seo.cjs';
import {getShop,shopMetadata,storeProductLinks} from '../../lib/public-seo-server';
import PublicCatalogLinks from '../../../components/seo/PublicCatalogLinks';
import ShopClient from './ShopClient';
export const dynamic='force-dynamic';
export async function generateMetadata({params}){
  const {shopSlug}=await params;
  return shopMetadata(await getShop(shopSlug));
}
export default async function PublicShopPage({params,searchParams}){
  const {shopSlug}=await params;
  const query=await searchParams;
  const result=await getShop(shopSlug);
  // Legacy links with ?id and alias fallbacks are supported by the existing client.
  // A confirmed missing canonical slug is a genuine 404, not a blanket API error.
  if(result.status===404 && !query?.id)notFound();
  if(result.status===200&&PublicSeo.indexedShop(result.data)){
    const canonical=PublicSeo.canonicalStore(result.data);
    const target=new URL(canonical),host=(await headers()).get('host')?.split(':')[0]||'';
    const pathHost=['www.keralasellers.in','keralasellers.in'].includes(host);
    // Redirect only the root storefront: do not redirect login/checkout/product descendants.
    if(pathHost && target.hostname!==host && !['www.keralasellers.in','keralasellers.in'].includes(target.hostname))permanentRedirect(canonical);
    if(pathHost && target.pathname.startsWith('/shop/') && target.pathname.split('/')[2]!==shopSlug)permanentRedirect(canonical);
  }
  const links=result.status===200?storeProductLinks(result.data):[];
  return <ShopClient catalogueLinks={<PublicCatalogLinks title="Browse this shop's products" links={links}/>}/>;
}
