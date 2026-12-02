import type { Metadata } from "next";
import { SITE_URL,SITE_NAME } from "@/lib/site";
export function pageMetadata(title:string,description:string,path:string):Metadata {
 return {title,description,alternates:{canonical:new URL(path,SITE_URL).toString()},
 openGraph:{type:"website",siteName:SITE_NAME,title,description,url:new URL(path,SITE_URL).toString(),locale:"en_US"},
 twitter:{card:"summary_large_image",title,description},
 robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}}};
}
