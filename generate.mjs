import {build} from 'vite'
import {readFileSync,writeFileSync} from 'node:fs'
await build({build:{ssr:'render.tsx',emptyOutDir:false,outDir:'dist-ssr'}})
const {render}=await import('./dist-ssr/render.js')
const shell=readFileSync('dist/index.html','utf8')
const meta=JSON.parse(readFileSync('seo.json','utf8'))
const origin='https://ikkulim-itscare.vercel.app'
const paths=[...readFileSync('public/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
for(const path of paths){
 const [title,desc]=meta[path], url=origin+path
 const body=render(path)
 if(!body.includes('<h1')) throw Error(path+' missing heading')
 let html=shell.replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>')
 .replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
 .replace(/<link rel="canonical"[^>]+>/,'<link rel="canonical" href="'+url+'">')
 for(const [key,value] of Object.entries({'description':desc,'og:title':title,'og:description':desc,'og:url':url,'twitter:title':title,'twitter:description':desc}))
 html=html.replace(new RegExp('((?:name|property)="'+key+'"\\s+content=")[^"]*"'),'$1'+value+'"')
 writeFileSync('dist'+(path==='/'?'/index':path)+'.html',html)
}
