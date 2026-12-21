import {notFound} from 'next/navigation';
import {getProduct,findProductShop,productMetadata} from '../../lib/public-seo-server';
import ProductClient from './ProductClient';
export const dynamic='force-dynamic';
export async function generateMetadata({params}){
  const {productId}=await params;
  const result=await getProduct(productId);
  const shop=result.status===200?await findProductShop(result.data,productId):null;
  return productMetadata(shop,productId);
}
export default async function ProductPage({params}){
  const {productId}=await params;
  const result=await getProduct(productId);
  if(result.status===404)notFound();
  return <ProductClient/>;
}
