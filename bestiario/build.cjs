const fs=require('fs')
eval(['engine.js','works.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\ngallery.forEach((g,i)=>fs.writeFileSync("works/"+(i+1)+".html",html(g)))')
