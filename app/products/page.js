import ProductListing from '../../components/home/ProductListing';
import PublicCatalogLinks from '../../components/seo/PublicCatalogLinks';
import {getPublicProductLinks} from '../lib/public-seo-server';
export const dynamic='force-dynamic';
export default async function ProductsPage(){
  const links=await getPublicProductLinks();
  return <ProductListing catalogueLinks={<PublicCatalogLinks title="Browse listed products" links={links}/>}/>;
}
