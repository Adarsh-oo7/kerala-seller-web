import ShopDirectoryClient from './ShopDirectoryClient';
import PublicCatalogLinks from '../../components/seo/PublicCatalogLinks';
import {getPublicShopLinks} from '../lib/public-seo-server';
export const dynamic='force-dynamic';
export default async function ShopPage(){
  const links=await getPublicShopLinks();
  return <ShopDirectoryClient directoryLinks={<PublicCatalogLinks title="Browse active shops" links={links}/>}/>;
}
