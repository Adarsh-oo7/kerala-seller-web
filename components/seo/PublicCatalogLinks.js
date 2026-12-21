export default function PublicCatalogLinks({title,links=[]}) {
  if(!links.length)return null;
  return <section aria-label={title} style={{maxWidth:1100,margin:'16px auto',padding:'12px 16px'}}>
    <h2 style={{fontSize:'1.125rem',color:'#1a4845'}}>{title}</h2>
    <ul style={{display:'flex',flexWrap:'wrap',gap:'8px 20px',paddingInlineStart:20}}>
      {links.map(({href,label})=><li key={href}><a href={href} style={{color:'#1a4845',overflowWrap:'anywhere'}}>{label}</a></li>)}
    </ul>
  </section>;
}
