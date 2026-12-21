const fs = require('node:fs')
const path = require('node:path')
const { buildSync } = require('esbuild')

const outDir = path.resolve(process.argv[2] || path.join(__dirname, 'dist'))
const threeLicense = fs.readFileSync(path.join(path.dirname(require.resolve('three')), '..', 'LICENSE'), 'utf8')
buildSync({
  absWorkingDir: __dirname,
  entryPoints: ['main.js'],
  outfile: path.join(outDir, 'mecanismo.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  minify: true,
  charset: 'utf8',
  legalComments: 'inline',
  banner: { js: '/*! Three.js\n' + threeLicense.trim() + '\n*/' },
  define: {
    __GEOMETRY__: JSON.stringify(require('./modelos.json')),
    __STRAPS__: JSON.stringify(require('./correas.json'))
  }
})
fs.copyFileSync(path.join(__dirname,'mecanismo.css'), path.join(outDir,'mecanismo.css'))
console.log('Compilación de mecanismo.js y mecanismo.css terminada.')
