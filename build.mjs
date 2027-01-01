import fs from 'node:fs'
import {services} from './services.mjs'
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
const service=services.find(s=>s.slug===slug)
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
if(service){
 const offering={'@type':'Service','@id':url+'#service',name:service.title,serviceType:service.type,
  url,description:desc,areaServed:{'@type':'Country',name:'مصر'},provider:{'@id':root+'#firm'}}
 graph.push(offering)
 graph[2].mainEntity={'@id':offering['@id']}
 graph[2].about={'@id':offering['@id']}
 graph[2].publisher={'@id':root+'#firm'}
}
if(home)graph[2].hasPart=services.map(s=>({'@type':'WebPage',name:s.title,url:root+s.slug+'/'}))
const social=profile?['profile.jpg',200,200,'صورة حساب مؤسسة المستشار محمد رضا ندا']:['share.jpg',1200,630,'ميزان العدالة أمام أفق القاهرة']
if(!home)graph.push({'@type':'BreadcrumbList',itemListElement:['الرئيسية',title.split(' |')[0]].map((n,i)=>({'@type':'ListItem',position:i+1,name:n,item:i?url:root}))})
fs.mkdirSync(dir,{recursive:true})
fs.writeFileSync(dir+'index.html',`<!doctype html>
<html lang="ar-EG" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${home?'<meta name="google-site-verification" content="e00RA4nvm7DsOUWzoyg4kqo08kUDTzJ1TotYEC5NLKg" />':''}<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#0a1c30">
<link rel="icon" href="/favicon.png" sizes="96x96" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:site_name" content="${name}"><meta property="og:locale" content="ar_EG"><meta property="og:type" content="${profile?'profile':home||service?'website':'article'}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${root}assets/${social[0]}"><meta property="og:image:width" content="${social[1]}"><meta property="og:image:height" content="${social[2]}"><meta property="og:image:alt" content="${social[3]}"><meta name="twitter:card" content="${profile?'summary':'summary_large_image'}">
<link rel="preload" href="/assets/amiri.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script></head>
<body><header><div class="wrap bar">${brand}<button hidden aria-expanded="false" aria-controls="nav" aria-label="القائمة">☰</button><nav id="nav"><a href="/">الرئيسية</a><a href="/mohamed-reda-nada/"${profile?' aria-current="page"':''}>عن المستشار</a><a href="/#services">الخدمات</a><a href="/#guides">الأدلة القانونية</a><a href="/#faq">أسئلة شائعة</a></nav><a class="btn top" href="#contact">تواصل معنا ${icon(6)}</a></div></header>
<main>${body}</main>
<footer id="contact"><div class="wrap"><h2>تواصل مع المؤسسة</h2><a dir="ltr" href="${tel}">01122208645</a> · <a href="${fb}">صفحة المؤسسة على فيسبوك</a>${actions}<p>لا ترسل بيانات مرضى أو أوراقًا سرية في الرسالة الأولى. روابط التواصل تفتح خدمات خارجية.</p><hr>${name} · المحتوى للتعريف والتوعية العامة، وتحتاج كل حالة إلى استشارة مستقلة.</div></footer>
<script>const btn=document.querySelector('header button'),nav=document.querySelector('nav');btn.hidden=false;function toggle(on){nav.classList.toggle('open',on);btn.setAttribute('aria-expanded',on);btn.textContent=on?'×':'☰'}btn.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}</script></body></html>`)}
page('',name+' | المحاماة وقضايا الصيدليات في مصر','الاستشارات القانونية في المجال الطبي والصيدلي. تواصل مع مؤسسة المستشار محمد رضا ندا واقرأ أدلة التفتيش الصيدلي وتراخيص الصيدليات وشؤون هيئة الدواء المصرية.',`
<section class="hero"><img src="/assets/cairo.webp" srcset="/assets/small.webp 800w, /assets/cairo.webp 1800w" sizes="100vw" fetchpriority="high" alt=""><div class="wrap">
<div class="eyebrow">المحاماة والاستشارات القانونية في مصر</div>
<h1>مؤسسة المستشار <br><em>محمد رضا ندا</em></h1>
<p>استشارات قانونية في المجال الطبي والصيدلي، <br>وقضايا الصيدليات وشؤون هيئة الدواء المصرية.</p>${actions}</div></section>

<section class="wrap pad" id="services"><div class="eyebrow">استشارات قانونية للصيادلة</div><h2>ما موضوع استشارتك؟</h2>
<div class="options">${services.map(s=>`<a class="card" href="/${s.slug}/">${icon(s.icon)}<h3>${s.title}</h3><p>${s.summary}</p><b>تفاصيل الاستشارة ${icon(6)}</b></a>`).join('')}</div></section>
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
 <h2>الاستشارات القانونية</h2>
 <div class="reading">${services.map(s=>`<a href="/${s.slug}/">${s.title}${icon(6)}</a>`).join('')}</div>
 <h2>أدلة تهم أصحاب الصيدليات</h2>
 <div class="reading">${guides.slice(0,4).map(([slug,label,title])=>`<a href="/${slug}/"><span>${title}</span>${icon(6)}</a>`).join('')}</div>
 </section>`)
for(const s of services){
 const other=services.find(o=>o!==s)
 page(s.slug,s.title+' | '+name,s.description,`
 <section class="consult"><div class="wrap">
 <div><div class="eyebrow"><a href="/">الرئيسية</a> / <a href="/#services">الاستشارات القانونية</a></div>
 <h1>${s.heading}</h1><p>${s.intro}</p></div>
 <div class="booking"><a href="/mohamed-reda-nada/">${name}</a>
 <a class="number" dir="ltr" href="${tel}">01122208645</a>
 <a class="btn" href="${wa}?text=${encodeURIComponent(s.prompt)}">${icon(8)} استفسر عبر واتساب</a>
 <small>تفتح رسالة قابلة للتعديل. لا تُرفق مستندات سرية أو بيانات مرضى.</small></div>
 </div></section>
 <div class="wrap casework">
 <section><h2>${s.question}</h2><p>${s.answer}</p>
 ${s.cases.map(([heading,text,guide,link],i)=>`<div class="situation"><span>٠${['١','٢','٣'][i]}</span><div><h3>${heading}</h3><p>${text}</p><a href="/${guide}/">${link} ←</a></div></div>`).join('')}
 <aside><div class="eyebrow">مثال توضيحي</div><h3>${s.exampleTitle}</h3><p>${s.example}</p></aside>
 <p class="source">${s.evidence}</p></section>
 <section class="listbox"><h2>قبل الاستشارة</h2><p>علّم على ما جهّزته. اختياراتك تظل في الصفحة ولا تُرسل إلى المكتب.</p>
 ${s.checklist.map(item=>`<label><input type="checkbox">${item}</label>`).join('')}
 <button class="btn" type="button" onclick="window.print()">طباعة القائمة</button>
 <small>قائمة تحضيرية عامة. قد تختلف الأوراق المطلوبة في حالتك.</small></section>
 </div>
 <section class="wrap service-end"><h2>أسئلة قبل الحجز</h2>
 ${s.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
 <a class="related" href="/${other.slug}/">${icon(other.icon)} ${other.title} ${icon(6)}</a></section>`)
}
const edaContact=`<div class="office"><strong><a href="/mohamed-reda-nada/">${name}</a></strong>
<div class="actions"><a class="btn" href="${tel}">${icon(7)} <bdi dir="ltr">01122208645</bdi></a><a class="btn outline" href="${wa}">${icon(8)} واتساب المكتب</a></div></div>
<p>المكتب مستقل عن هيئة الدواء المصرية. للاستعلام عن خدمة حكومية اتصل بالهيئة على <a href="tel:15301">15301</a> أو راجع <a href="https://edaegypt.gov.eg/ar/عن-الهيئة/تواصل-معنا/">قنوات الهيئة الرسمية</a>.</p>
<h2>أيّ ورقة معك؟</h2>
<ul><li><a href="/inspection/">محضر تفتيش صيدلي</a> · حدّد الملاحظة والصنف المذكور قبل جمع الفواتير.</li>
<li><a href="/licensing/">طلب استكمال ترخيص</a> · قارن المطلوب بإيصال تسليم الأوراق ونتيجة المعاينة.</li>
<li><a href="/closure/">إخطار غلق صيدلية</a> · اذكر فورًا أي موعد للتنفيذ وطريقة استلام الإخطار.</li></ul>`
const review={
 eda:['كيف أربط الرد بالطلب الأصلي؟','رتّب نسخة من كل رد بجوار إيصال تسليمه. إذا كان الإيصال يحمل رقمًا مختلفًا عن الطلب الأصلي، اكتب الرقمين في ملخصك حتى يسهل تتبع المراسلات.','licensing'],
 inspection:['هل تخص الملاحظة الصنف نفسه؟','إذا ورد اسم تجاري واحد بتركيزين، اكتب لكل تركيز سطرًا منفصلًا يشمل حجم العبوة ورقم التشغيلة والكمية. سجّل أي بيانات غائبة كما هي دون تخمين.','supply'],
 licensing:['ما آخر نسخة من المستند؟','عند تعديل رسم أو بيان بناء على ملاحظة، احتفظ بالنسخة السابقة وبالمعدلة. سمّ كل ملف بتاريخ إرساله، واربطه برقم الطلب الذي رفعته عليه.','eda'],
 closure:['ماذا لو اختلفت التواريخ؟','ضع تاريخ تحرير المحضر وتاريخ إصدار القرار وتاريخ استلامه والموعد الوارد للتنفيذ في خانات مستقلة. اطلب مراجعة كل تاريخ مع دليله فورًا، ولا تحسب الميعاد من أول تاريخ تراه.','inspection'],
 manager:['كيف أوضح الفارق بين العمل والقيد؟','قارن آخر يوم حضور موثق بتاريخ تسليم طلب التغيير وتاريخ الرد. إذا لم يصلك رد، اذكر ذلك بوضوح بدلًا من اعتبار يوم تقديم الطلب تاريخًا لتعديل القيد.','inspection'],
 supply:['كيف أفصل فرق الكمية عن فرق القيمة؟','اعمل كشفين للفاتورة نفسها. في الأول دوّن عدد العبوات المستلمة والمرتجعة، وفي الثاني قيمة الفاتورة وما خُصم منها. بذلك تستطيع تحديد البند المختلف عليه عند عرض الملف.','inspection']
}
function reviewPoint(slug){
 const [question,text,related]=review[slug]
 const label=guides.find(g=>g[0]===related)[1]
 return `<h2>${question}</h2><p>${text}</p><p>للمزيد، راجع دليل <a href="/${related}/">${label}</a>.</p>`
}
function consultLink(slug){
 const s=services[['eda','licensing','closure'].includes(slug)?0:1]
 return `<div class="consult-link"><strong>هل تحتاج إلى مراجعة ملفك؟</strong><a href="/${s.slug}/">${s.title} ←</a></div>`
}
for(const [slug,label,title,lead,q,answer,q2,example,para,items,ref,href] of guides)
page(slug,(slug==='eda'?'تجهيز ملف استشارة بشأن هيئة الدواء المصرية':label)+' | '+name,slug==='eda'?'كيف ترتب خطابات هيئة الدواء المصرية وإيصالات التسليم؟ مثال عملي لتلخيص طلب استكمال ترخيص الصيدلية وقائمة بالأوراق قبل الاتصال بالمكتب.':lead.split('.')[0]+'.',`<article class="narrow pad"><a href="/">الرئيسية</a> / ${label}<h1>${title}</h1><p class="lead">${lead}</p>${slug==="eda"?edaContact:""}<h2>${q}</h2><p>${answer}</p><h2>${q2}</h2><aside><strong>${example}</strong><p>${para}</p></aside>${reviewPoint(slug)}<h2>قائمة التحضير للاستشارة</h2><ul>${items.split('|').map(x=>'<li>'+x+'</li>').join('')}</ul><p>للمراجعة على الموقع الرسمي · <a href="${href}">${ref}</a></p><small>هذه أمثلة لتنظيم الملف وليست قائمة متطلبات رسمية أو رأيًا قانونيًا في واقعة محددة.</small>${consultLink(slug)}</article><section class="wrap pad"><h2>أدلة أخرى</h2><div class="grid">${cards(slug)}</div></section>`)
fs.writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'sitemap.xml\n')
fs.writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','mohamed-reda-nada/',...services.map(s=>s.slug+'/'),...guides.map(g=>g[0]+'/')].map(p=>'<url><loc>'+root+p+'</loc></url>').join('')+'</urlset>')
fs.writeFileSync('public/404.html','<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="robots" content="noindex"><title>صفحة غير موجودة</title><h1>الصفحة غير موجودة</h1><a href="/">العودة للرئيسية</a></html>')


