// Guardar este archivo, sesion.js y centros.json en fuente/relojeria junto a watch.js.
// Con las dependencias de la carpeta, playwright-core y Chrome instalados,
// ejecutar node genera-enteros.cjs. Opcionalmente se puede añadir --alfa o uno o varios SKU.
const fs=require('node:fs'),path=require('node:path')
const {chromium}=require('playwright-core')
const args=process.argv.slice(2)
const valor=(flag,otra)=>args.includes(flag)?args[args.indexOf(flag)+1]:otra
const source=path.resolve(valor('--fuente',__dirname)),media=path.resolve(source,'../../media')
const dest=path.join(media,'enteros')
const modelos=require(path.join(source,'modelos.json')),centros=require('./centros.json')
const alphaOnly=args.includes('--alfa'),skus=args.filter(value=>/^DM-[A-Z]\d\d$/.test(value))
const bundle=require('esbuild').buildSync({
  stdin:{contents:fs.readFileSync(path.join(__dirname,'sesion.js'),'utf8'),resolveDir:source},
  bundle:true,write:false,format:'iife',nodePaths:require.resolve.paths('three')
}).outputFiles[0].text
;(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try{
   const page=await browser.newPage()
   page.on('pageerror',console.error)
   await page.addScriptTag({content:bundle})
   fs.mkdirSync(dest,{recursive:true})
   for(const model of Object.values(modelos)){
     const sku=model.ref
     if(skus.length&&!skus.includes(sku))continue
     const url='data:image/webp;base64,'+fs.readFileSync(path.join(media,'relojes',sku+'-frente.webp')).toString('base64')
     const results=await page.evaluate(async data=>await window.shoot(...data),[model,url,centros[sku],alphaOnly?750:1200,alphaOnly])
     for(const [key,data] of Object.entries(results)){
       if(!data.startsWith('data:image/webp;base64,'))throw Error('WebP no disponible en el navegador')
       fs.writeFileSync(path.join(dest,sku+(key==='frente'?'':'-'+key)+'.webp'),Buffer.from(data.split(',')[1],'base64'))
     }
     console.log(sku)
   }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
