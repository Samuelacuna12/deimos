const fs = require('node:fs')
const path = require('node:path')
const { buildSync } = require('esbuild')
const destination = path.resolve(__dirname, '../..')
buildSync({
  absWorkingDir: __dirname,
  entryPoints: ['cine.js'],
  outfile: path.join(destination, 'cine.js'),
  define: { __ONIX__: JSON.stringify(require('../relojeria/modelos.json')['DM-C13']) },
  bundle: true, minify: true, platform: 'browser', format: 'iife', target: 'es2020',
  legalComments: 'inline', charset:'utf8',
  banner: { js:'/*! Three.js\n'+fs.readFileSync(path.resolve(__dirname,'../THREE-LICENSE.txt'),'utf8').trim()+'\n*/' }
})
fs.copyFileSync(path.join(__dirname,'cine.css'),path.join(destination,'cine.css'))
