const fs=require('fs'),path=require('path');
const {buildSync}=require('esbuild');
buildSync({
 absWorkingDir:__dirname,
 entryPoints:['objetos/objetos.js'],
 outfile:path.join(__dirname,'..','objetos.js'),
 minify:true,format:'iife',bundle:true,legalComments:'inline',
 banner:{js:'/*! Three.js\n'+fs.readFileSync(path.join(__dirname,'THREE-LICENSE.txt'),'utf8')+'\n*/'}
})
