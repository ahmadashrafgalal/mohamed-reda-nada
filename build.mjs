import fs from 'node:fs'
import guides from './guides.mjs'
const root='https://mohamed-reda-nada.ahmadinsights.space/', name='مؤسسة المستشار محمد رضا ندا', fb='https://www.facebook.com/profile.php?id=61589272907347', tel='tel:+201122208645', wa='https://wa.me/201122208645'
const paths=['M3 21h18M5 18h14M6 9v9m4-9v9m4-9v9m4-9v9M2 7h20L12 2Z','M14 3H5v18h8M8 7h6M8 11h3M18 3v5M15 3h3M19 17l3 4M20 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M3 10v11h18V10M2 9l2-6h16l2 6q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0M12 13v6m-3-3h6','M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3m-5 5v2','M4 21v-3q0-5 8-5t8 5v3M16 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 16v5m-2.5-2.5h5','M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5m-10 5v10M7 4.5l10 5v5','M20 12H4m6-6-6 6 6 6','M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q-1 3-8 0Q4 16 3 6Q3 3 4 3Z','M4 16a9.5 9.5 0 1 1 4 4L2 22ZM8 8q0 6 7 8l2-2-3-1-1 1-3-3 1-1-1-3Z']
const icon=i=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[i]}"/></svg>`
const actions=`<div class="actions"><a class="btn" href="${wa}">${icon(8)} تواصل عبر واتساب</a><a class="btn outline" href="${tel}">${icon(7)} اتصل بالمكتب</a></div>`
const brand=`<a class="brand" href="/"><img src="/assets/mark.svg" width="58" height="58" alt=""><span>${name}<small>للمحاماة والاستشارات القانونية</small></span></a>`
const cards=(omit='')=>guides.map(([slug,label,title],i)=>slug===omit?'':`<a class="card" href="/${slug}/">${icon(i)}<h3>${label}</h3><p>${title}</p><b>اقرأ الدليل ${icon(6)}</b></a>`).join('')
const faq=[
['هل المؤسسة تابعة لهيئة الدواء المصرية؟','المؤسسة مكتب محاماة مستقل. للتواصل مع هيئة الدواء نفسها اتصل بالخط الساخن 15301 أو راجع <a href="https://edaegypt.gov.eg/ar/">موقع الهيئة</a>.'],
['كيف أتواصل مع محامٍ بخصوص صيدليتي؟','اتصل بالمؤسسة على <a dir="ltr" href="'+tel+'">01122208645</a> أو اكتب على واتساب نوع المشكلة والمحافظة وأقرب موعد مذكور في أوراقك، دون بيانات مرضى أو مستندات حساسة.'],
['ما عنوان المكتب وتكلفة الاستشارة؟','تواصل مع المكتب لتأكيد العنوان وموعد المقابلة والأتعاب قبل الزيارة. يفضّل توضيح ما إذا كان المطلوب سؤالًا محددًا أم مراجعة ملف كامل.'],
['هل أحتاج إلى تجهيز كل الأوراق قبل الاتصال؟','يمكنك البدء بملخص قصير. إذا كان لديك إخطار يتضمن موعدًا قريبًا، اذكره في بداية الاتصال ولا تنتظر اكتمال الأوراق.']]
function page(slug,title,desc,body){
const dir='public/'+(slug?slug+'/':''),url=root+(slug?slug+'/':''), home=!slug
const graph=[{'@type':'Organization','@id':root+'#firm',name,url:root,telephone:'+201122208645',sameAs:[fb],logo:root+'assets/logo.png',image:root+'assets/profile.jpg',areaServed:'EG',knowsAbout:['المحاماة','الشؤون القانونية الطبية والصيدلية']},
{'@type':'WebSite','@id':root+'#site',url:root,name,alternateName:'محمد رضا ندا',inLanguage:'ar-EG',publisher:{'@id':root+'#firm'}},
{'@type':'WebPage',url,name:title,description:desc,inLanguage:'ar-EG',isPartOf:{'@id':root+'#site'},about:{'@id':root+'#firm'}}]
const profile=slug==='mohamed-reda-nada'
const person={
 '@type':'Person','@id':root+'#mohamed-reda-nada',name:'محمد رضا ندا',
 honorificPrefix:'المستشار',url:root+'mohamed-reda-nada/',
 image:root+'assets/profile.jpg',affiliation:{'@id':root+'#firm'}
}
if(profile){
 Object.assign(graph[2],{'@type':'ProfilePage',mainEntity:person,about:{'@id':person['@id']}})
}else if(home){
 graph.push(person)
 graph[2].mentions=[{'@id':person['@id']}]
}
const social=profile?['profile.jpg',200,200,'صورة حساب مؤسسة المستشار محمد رضا ندا']:['share.jpg',1200,630,'ميزان العدالة أمام أفق القاهرة']
if(!home)graph.push({'@type':'BreadcrumbList',itemListElement:['الرئيسية',title.split(' |')[0]].map((n,i)=>({'@type':'ListItem',position:i+1,name:n,item:i?url:root}))})
fs.mkdirSync(dir,{recursive:true})
fs.writeFileSync(dir+'index.html',`<!doctype html>
<html lang="ar-EG" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${home?'<meta name="google-site-verification" content="e00RA4nvm7DsOUWzoyg4kqo08kUDTzJ1TotYEC5NLKg" />':''}<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#0a1c30">
<link rel="icon" href="/favicon.png" sizes="96x96" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:site_name" content="${name}"><meta property="og:locale" content="ar_EG"><meta property="og:type" content="${profile?'profile':home?'website':'article'}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${root}assets/${social[0]}"><meta property="og:image:width" content="${social[1]}"><meta property="og:image:height" content="${social[2]}"><meta property="og:image:alt" content="${social[3]}"><meta name="twitter:card" content="${profile?'summary':'summary_large_image'}">
<link rel="preload" href="/assets/amiri.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script></head>
<body><header><div class="wrap bar">${brand}<button hidden aria-expanded="false" aria-controls="nav" aria-label="القائمة">☰</button><nav id="nav"><a href="/">الرئيسية</a><a href="/mohamed-reda-nada/"${profile?' aria-current="page"':''}>عن المستشار</a><a href="/#guides">الأدلة القانونية</a><a href="/#faq">أسئلة شائعة</a></nav><a class="btn top" href="#contact">تواصل معنا ${icon(6)}</a></div></header>
<main>${body}</main>
<footer id="contact"><div class="wrap"><h2>تواصل مع المؤسسة</h2><a dir="ltr" href="${tel}">01122208645</a> · <a href="${fb}">صفحة المؤسسة على فيسبوك</a>${actions}<p>لا ترسل بيانات مرضى أو أوراقًا سرية في الرسالة الأولى. روابط التواصل تفتح خدمات خارجية.</p><hr>${name} · المحتوى للتعريف والتوعية العامة، وتحتاج كل حالة إلى استشارة مستقلة.</div></footer>
<script>const btn=document.querySelector('button'),nav=document.querySelector('nav');btn.hidden=false;function toggle(on){nav.classList.toggle('open',on);btn.setAttribute('aria-expanded',on);btn.textContent=on?'×':'☰'}btn.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}</script></body></html>`)}
page('',name+' | المحاماة وقضايا الصيدليات في مصر','الاستشارات القانونية في المجال الطبي والصيدلي. تواصل مع مؤسسة المستشار محمد رضا ندا واقرأ أدلة التفتيش الصيدلي وتراخيص الصيدليات وشؤون هيئة الدواء المصرية.',`
<section class="hero"><img src="/assets/cairo.webp" srcset="/assets/small.webp 800w, /assets/cairo.webp 1800w" sizes="100vw" fetchpriority="high" alt=""><div class="wrap">
<div class="eyebrow">المحاماة والاستشارات القانونية في مصر</div>
<h1>مؤسسة المستشار <br><em>محمد رضا ندا</em></h1>
<p>استشارات قانونية في المجال الطبي والصيدلي، <br>وقضايا الصيدليات وشؤون هيئة الدواء المصرية.</p>${actions}</div></section>

<section id="about"><div class="wrap about pad"><img src="/assets/profile.jpg" alt="صورة حساب مؤسسة المستشار محمد رضا ندا" width="200" height="200" loading="lazy"><div><div class="eyebrow">عن المؤسسة</div><h2>${name}</h2><p>تقدّم مؤسسة المستشار محمد رضا ندا في مصر استشارات قانونية في المجال الطبي والصيدلي. لحجز استشارة مع المكتب، اتصل على <a href="${tel}" dir="ltr">01122208645</a> أو استخدم <a href="${wa}">واتساب المؤسسة</a>.</p><p>اقرأ <a href="/eda/">دليل التواصل بشأن هيئة الدواء المصرية</a> إذا كان استفسارك عن خطاب أو محضر يخص صيدليتك.</p><p>وتذكر المؤسسة في <a href="/assets/cover.jpg">غلاف صفحتها</a> أن خبرتها القانونية تمتد لأكثر من عشرين عامًا.</p><a href="/mohamed-reda-nada/">تعرّف على المستشار محمد رضا ندا ←</a></div></div></section>
<section id="guides" class="wrap pad"><div class="eyebrow">دليل الصيدلي</div><h2>الأدلة القانونية</h2><div class="grid">${cards()}</div></section>
<section class="narrow pad" id="faq"><h2>أسئلة شائعة</h2>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`)
const post='https://www.facebook.com/61589272907347/posts/مؤسسة_المستشار_محمد_رضا_ندا-مؤسسة-قانونية-مختصة-بكل-ما-يتعلق-بالحقل-الطبي-والصيد/122132109909309096/'
page('mohamed-reda-nada','محمد رضا ندا المحامي | الاستشارات القانونية في مصر',
 'تعرّف على المستشار محمد رضا ندا ومجال عمل مؤسسته في الشؤون الطبية والصيدلية بمصر. تواصل مع المكتب على 01122208645 بالهاتف أو عبر واتساب.',
 `<section class="portrait"><div class="wrap">
 <div><div class="eyebrow">المحاماة والاستشارات القانونية في مصر</div>
 <h1>المستشار محمد رضا ندا</h1>
 <p>محمد رضا ندا محامٍ في مصر. للتواصل معه بشأن استشارة قانونية في المجال الطبي أو الصيدلي، يمكنك الاتصال بالمكتب أو مراسلته عبر واتساب.</p>
 <div class="actions"><a class="btn" href="${tel}">${icon(7)} <bdi dir="ltr">01122208645</bdi></a>
 <a class="btn outline" href="${wa}">${icon(8)} واتساب المكتب</a></div></div>
 <img width="200" height="200" src="/assets/profile.jpg" alt="صورة المستشار محمد رضا ندا المنشورة على صفحة المؤسسة">
 </div></section>
 <section class="narrow pad bio">
 <h2>مجال عمل المؤسسة</h2>
 <p>توضح مؤسسة المستشار محمد رضا ندا للاستشارات القانونية وأعمال المحاماة الدولية في <a href="${post}">منشورها التعريفي بتاريخ 30 ديسمبر 2026</a> أن فريقها يقدّم الاستشارات القانونية في مجال الطب والصيدلة. وتذكر في <a href="/assets/cover.jpg">غلاف صفحتها</a> أن خبرتها القانونية تتجاوز عشرين عامًا.</p>
 <h2>كيف أحجز استشارة مع المستشار؟</h2>
 <p>للتواصل مع مكتب محمد رضا ندا، اتصل على <a dir="ltr" href="${tel}">01122208645</a> أو راسل <a href="${wa}">المؤسسة عبر واتساب</a>. إذا كنت ترغب في مقابلة المستشار شخصيًا، اسأل عن توافر موعد معه وأكّد عنوان اللقاء والأتعاب قبل الزيارة.</p>
 <aside><strong>مثال لرسالة حجز من صيدلي</strong><p>وصلني إخطار يخص صيدليتي وفيه موعد للرد. هل يمكن حجز استشارة مع المستشار محمد رضا ندا لمراجعة الخطاب؟ وما الأوراق التي أحتاجها قبل الموعد؟</p></aside>
 <p>اكتفِ بوصف عام في الرسالة الأولى، واحتفظ بالمستندات وبيانات المرضى إلى أن تتفق مع المكتب على وسيلة آمنة لمراجعتها.</p>
 <a href="${fb}">صفحة مؤسسة المستشار محمد رضا ندا على فيسبوك ←</a>
 <h2>أدلة تهم أصحاب الصيدليات</h2>
 <div class="reading">${guides.slice(0,4).map(([slug,label,title])=>`<a href="/${slug}/"><span>${title}</span>${icon(6)}</a>`).join('')}</div>
 </section>`)
const edaContact=`<div class="office"><strong><a href="/mohamed-reda-nada/">${name}</a></strong>
<div class="actions"><a class="btn" href="${tel}">${icon(7)} <bdi dir="ltr">01122208645</bdi></a><a class="btn outline" href="${wa}">${icon(8)} واتساب المكتب</a></div></div>
<p>المكتب مستقل عن هيئة الدواء المصرية. للاستعلام عن خدمة حكومية اتصل بالهيئة على <a href="tel:15301">15301</a> أو راجع <a href="https://edaegypt.gov.eg/ar/عن-الهيئة/تواصل-معنا/">قنوات الهيئة الرسمية</a>.</p>
<h2>أيّ ورقة معك؟</h2>
<ul><li><a href="/inspection/">محضر تفتيش صيدلي</a> · حدّد الملاحظة والصنف المذكور قبل جمع الفواتير.</li>
<li><a href="/licensing/">طلب استكمال ترخيص</a> · قارن المطلوب بإيصال تسليم الأوراق ونتيجة المعاينة.</li>
<li><a href="/closure/">إخطار غلق صيدلية</a> · اذكر فورًا أي موعد للتنفيذ وطريقة استلام الإخطار.</li></ul>`
for(const [slug,label,title,lead,q,answer,q2,example,para,items,ref,href] of guides)
page(slug,(slug==='eda'?'استشارة محامٍ في شؤون هيئة الدواء المصرية':label)+' | '+name,slug==='eda'?'تواصل مع مؤسسة المستشار محمد رضا ندا على 01122208645 للاستفسار عن استشارة تخص صيدليتك، وتعرّف على أوراق التفتيش والتراخيص وإخطارات الغلق.':lead.split('.')[0]+'.',`<article class="narrow pad"><a href="/">الرئيسية</a> / ${label}<h1>${title}</h1><p class="lead">${lead}</p>${slug==="eda"?edaContact:""}<h2>${q}</h2><p>${answer}</p><h2>${q2}</h2><aside><strong>${example}</strong><p>${para}</p></aside><h2>قائمة التحضير للاستشارة</h2><ul>${items.split('|').map(x=>'<li>'+x+'</li>').join('')}</ul><p>للمراجعة على الموقع الرسمي · <a href="${href}">${ref}</a></p><small>هذه أمثلة لتنظيم الملف وليست قائمة متطلبات رسمية أو رأيًا قانونيًا في واقعة محددة.</small></article><section class="wrap pad"><h2>أدلة أخرى</h2><div class="grid">${cards(slug)}</div></section>`)
fs.writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'sitemap.xml\n')
fs.writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','mohamed-reda-nada/',...guides.map(g=>g[0]+'/')].map(p=>'<url><loc>'+root+p+'</loc></url>').join('')+'</urlset>')
fs.writeFileSync('public/404.html','<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="robots" content="noindex"><title>صفحة غير موجودة</title><h1>الصفحة غير موجودة</h1><a href="/">العودة للرئيسية</a></html>')


