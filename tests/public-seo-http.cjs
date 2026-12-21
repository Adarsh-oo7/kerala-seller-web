const http=require('node:http');
const {spawn}=require('node:child_process');
const assert=require('node:assert/strict');
const product={id:12,name:'Synthetic stocked product',description:'Fixture only',is_active:true,online_stock:3,total_stock:3,sale_type:'BOTH',store:{name:'Synthetic shop',seller_phone:'9999999999'}};
const store={store_slug:'synthetic-shop',name:'Synthetic shop',meta_description:'Fixture catalogue',verification_status:'verified',official_url:'https://www.keralasellers.in/shop/synthetic-shop/'};
const live={indexable:true,store,official_url:store.official_url,products:[product],can_order:true};
const gated={indexable:false,store:{...store,store_slug:'gated-shop',name:'Gated shop'},products:[]};
const api=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');let data,status=200;
  if(u.pathname==='/user/store/shops/')data={results:[store]};
  else if(u.pathname==='/api/products/')data={results:[product]};
  else if(u.pathname==='/api/products/12/')data=product;
  else if(u.pathname==='/shop/synthetic-shop/'||u.pathname==='/shop/9999999999/')data=live;
  else if(u.pathname==='/shop/gated-shop/')data=gated;
  else {data={detail:'Not found'};status=404}
  res.writeHead(status,{'content-type':'application/json'});res.end(JSON.stringify(data));
});
(async()=>{
 await new Promise(resolve=>api.listen(31832,'127.0.0.1',resolve));
 const next=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-p','31831','-H','127.0.0.1'],{env:{...process.env,KS_PUBLIC_READ_API_BASE_URL:'http://127.0.0.1:31832',NEXT_TELEMETRY_DISABLED:'1'},stdio:['ignore','ignore','inherit']});
 try{
  let ready=false;for(let i=0;i<30;i++){try{await fetch('http://127.0.0.1:31831/');ready=true;break}catch{}await new Promise(r=>setTimeout(r,500))}
  assert(ready,'server ready');
  async function page(path){let r=await fetch('http://127.0.0.1:31831'+path,{headers:{'user-agent':'Googlebot'},redirect:'manual'});return {status:r.status,body:await r.text()};}
  const test=async(name,fn)=>{await fn();console.log('PASS',name)};
  await test('SSR public shop link',async()=>{const r=await page('/shop');assert.equal(r.status,200);assert.match(r.body,/<a[^>]+href="https:\/\/www\.keralasellers\.in\/shop\/synthetic-shop"/)});
  await test('SSR public eligible product link',async()=>{const r=await page('/products');assert.equal(r.status,200);assert.match(r.body,/<a[^>]+href="https:\/\/www\.keralasellers\.in\/shop\/synthetic-shop\/product\/12"/)});
  await test('shop page indexable, canonical and item link',async()=>{const r=await page('/shop/synthetic-shop');assert.equal(r.status,200);assert.match(r.body,/<meta name="robots" content="index, follow"/);assert.match(r.body,/<link rel="canonical" href="https:\/\/www\.keralasellers\.in\/shop\/synthetic-shop"/);assert.match(r.body,/<a[^>]+href="https:\/\/www\.keralasellers\.in\/shop\/synthetic-shop\/product\/12"/)});
  await test('gated shop noindex',async()=>{const r=await page('/shop/gated-shop');assert.equal(r.status,200);assert.match(r.body,/<meta name="robots" content="noindex, nofollow"/)});
  await test('unknown shop HTTP404',async()=>{const r=await page('/shop/nonexistent-shop');assert.equal(r.status,404)});
  await test('unknown product HTTP404',async()=>{const r=await page('/product/987654');assert.equal(r.status,404)});
  await test('nested product canonical',async()=>{const r=await page('/shop/synthetic-shop/product/12');assert.equal(r.status,200);assert.match(r.body,/<link rel="canonical" href="https:\/\/www\.keralasellers\.in\/shop\/synthetic-shop\/product\/12"/)});
  await test('global duplicate product canonical',async()=>{const r=await page('/product/12');assert.equal(r.status,200);assert.match(r.body,/<link rel="canonical" href="https:\/\/www\.keralasellers\.in\/shop\/synthetic-shop\/product\/12"/)});
  await test('private login routes noindex',async()=>{for(const path of ['/shop/synthetic-shop/login','/login/seller','/cart','/checkout']){const r=await page(path);assert.equal(r.status,200);assert.match(r.body,/<meta name="robots" content="noindex, nofollow"/);assert.doesNotMatch(r.body,/<link rel="canonical" href="https:\/\/www\.keralasellers\.in\/shop\/synthetic-shop"/)}});
 }finally{next.kill('SIGTERM');await new Promise(resolve=>api.close(resolve))}
})().catch(e=>{console.error(e);process.exitCode=1});
