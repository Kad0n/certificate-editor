const fs=require('fs');const b=f=>fs.readFileSync(f).toString('base64');
let s=fs.readFileSync('template.html','utf8');
for (const [k,f] of [['__IMG__','img1.jpg'],['__SWASHEXT__','swash-ext.woff2'],['__SWASH__','swash.woff2'],['__LATOEXT__','lato-ext.woff2'],['__LATO__','lato.woff2']]) s=s.replace(k,b(f));
if (/__[A-Z]+__/.test(s)) throw new Error('placeholder left');
fs.writeFileSync(process.argv[2],s);
