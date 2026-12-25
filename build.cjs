require('fs').mkdirSync('dist', { recursive: true });
const fs=require('fs'),code=require('esbuild').buildSync({entryPoints:['game.js'],bundle:true,minify:true,write:false}).outputFiles[0].text;fs.writeFileSync('dist/index.html',fs.readFileSync('shell.html','utf8').replace('/*GAME*/',()=>code.replaceAll('</script','<\\/script')))
