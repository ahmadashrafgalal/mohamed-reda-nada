import fs from 'node:fs'
import assert from 'node:assert/strict'
import guides from './guides.mjs'
const root='https://mohamed-reda-nada.ahmadinsights.space/'
const urls=['','mohamed-reda-nada/','eda-lawyer/','pharmacy-lawyer/',...guides.map(g=>g[0]+'/')].map(x=>root+x)
const read=p=>fs.readFileSync('public/'+p,'utf8')
assert.deepEqual([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),urls)
assert(read('robots.txt').includes(root+'sitemap.xml'))
const titles=new Set()
for(const url of urls){
 const html=read(url.slice(root.length)+'index.html')
 assert(html.includes('rel="canonical" href="'+url+'"'))
 assert(html.includes('property="og:url" content="'+url+'"'))
 assert(html.includes('href="/favicon.png"'))
 assert(!html.includes('undefined'))
 assert(html.includes('href="/#services"'))
 assert.equal(html.match(/<h1>/g).length,1)
 const graph=JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/)[1])['@graph']
 assert(graph.some(g=>g['@type']==='WebSite'&&g.url===root&&g.name==='مؤسسة المستشار محمد رضا ندا'))
 assert(html.includes('href="/mohamed-reda-nada/"'))
 if(url===root+'mohamed-reda-nada/'){
  const person=graph.find(g=>g['@type']==='ProfilePage').mainEntity
  assert.equal(person.name,'محمد رضا ندا')
  assert.equal(person.url,url)
  assert.equal(person.affiliation['@id'],root+'#firm')
 }
 if(url===root)assert(html.includes('google-site-verification'))
 if(url.endsWith('-lawyer/')){
  const service=graph.find(g=>g['@type']==='Service')
  assert.equal(service.provider['@id'],root+'#firm')
  assert.equal(service.url,url)
  assert.equal(graph.find(g=>g['@type']==='WebPage').mainEntity['@id'],service['@id'])
  assert.equal(html.match(/type="checkbox"/g).length,5)
  assert(read('index.html').includes('href="/'+url.slice(root.length)+'"'))
 }
 titles.add(html.match(/<title>(.*?)<\/title>/)[1])
 for(const [,path] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
 const [local,id]=path.split('#')
 assert(fs.existsSync('public'+local),path)
 if(id)assert(read('index.html').includes('id="'+id+'"'))
 }
}
assert.equal(titles.size,urls.length)
const csv=fs.readFileSync('search-100.csv','utf8').trim().split(/\r?\n/).slice(1).map(x=>x.split(','))
assert.equal(csv.length,100)
assert.equal(new Set(csv.map(x=>x[2])).size,100)
assert(csv.every(x=>urls.includes(x[3])))
for(const [file,w] of [['favicon.png',96],['assets/logo.png',512],['apple-touch-icon.png',180]]){
 const img=fs.readFileSync('public/'+file)
 assert.equal(img.readUInt32BE(16),w)
 assert.equal(img.readUInt32BE(20),w)
}
console.log('10 canonical URLs, sitemap, links, metadata, 3 icons and 100 distinct queries verified')

