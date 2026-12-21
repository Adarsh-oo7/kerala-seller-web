import {notFound} from 'next/navigation';
import {getShop,getProduct,productMetadata} from '../../../../lib/public-seo-server';
import ShopProductClient from './ShopProductClient';
export const dynamic='force-dynamic';
export async function generateMetadata({params}){
  const {shopSlug,productId}=await params;
  const result=await getShop(shopSlug);
  return productMetadata(result.status===200?result.data:null,productId);
}
export default async function ShopProductPage({params,searchParams}){
  const {shopSlug,productId}=await params;
  const query=await searchParams;
  const [shop,product]=await Promise.all([getShop(shopSlug),getProduct(productId)]);
  if(product.status===404 || (shop.status===404 && !query?.id))notFound();
  return <ShopProductClient/>;
}
