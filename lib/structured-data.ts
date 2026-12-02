import {SITE_URL,SITE_NAME,AUTHOR_NAME} from "@/lib/site";
const url=(p:string)=>new URL(p,SITE_URL).toString();
export const org={ "@context":"https://schema.org","@type":"Organization",name:SITE_NAME,url:url("/")};
export const website={ "@context":"https://schema.org","@type":"WebSite",name:SITE_NAME,url:url("/"),inLanguage:["en-US","en-GB"]};
export function article(title:string,description:string,path:string){return {"@context":"https://schema.org","@type":"Article",headline:title,description,mainEntityOfPage:url(path),datePublished:"2026-12-02",dateModified:"2026-12-02",author:{"@type":"Person",name:AUTHOR_NAME},publisher:{"@type":"Organization",name:SITE_NAME,url:url("/")}};}
export function breadcrumbs(items:{name:string;path:string}[]){return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((x,i)=>({"@type":"ListItem",position:i+1,name:x.name,item:url(x.path)}))};}
