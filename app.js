const copy = {
 fa: {
  dedication:'برای بابام اکبر', dad:'بابای عزیزم،', wish:'روزت مبارک',
  intro:'از کارابوک تا تبریز، هر چقدر هم که دور باشیم، دلم همیشه پیشته. خیلی دوستت دارم بابا.',
  read:'نامه‌ام رو باز کن', from:'کارابوک', to:'تبریز',
  dear:'بابا جونم،',
  bodyText:`وقتی به این عکس دوتایی‌مون نگاه می‌کنم، دلم می‌خواد فقط چند دقیقه برگردم به همون لحظه. دوباره کنار هم بشینیم و دستت رو بندازی دور شونه‌م.

امروز از اینجا، از کارابوک، بیشتر از همیشه دلم می‌خواد توی تبریز کنارت باشم. اگه الان پیشت بودم، اول یه دل سیر بغلت می‌کردم.

بابا، شاید به زبون نیارم، ولی همین که می‌دونم تو رو دارم، دلم قرصه. چقدر خوشحالم که پسرتم.

روزت مبارک بابای خوبم. خیلی دوستت دارم.`,
  sign:'به عشق تو، پسرت امیرحسین ♥',
  captions:['من و بابام','لبخندت، دلگرمی من','قهرمان من'],
  alt:['من و بابا کنار هم در کافه','بابا پشت میز کافه','بابا زیر درخت‌ها در غروب'],
  labels:['عکس قبلی','عکس بعدی','نمایش عکس کامل','بستن','انتخاب زبان','عکس']
 },
 tr: {
  dedication:'Babam Ekber’e', dad:'Canım babam,', wish:'Babalar Günün kutlu olsun!',
  intro:'Karabük’ten Tebriz’e, aramızda ne kadar mesafe olursa olsun kalbim hep seninle. Seni çok seviyorum baba.',
  read:'Mektubumu aç', from:'Karabük', to:'Tebriz',
  dear:'Canım babam,',
  bodyText:`Birlikte çekildiğimiz bu fotoğrafa bakınca birkaç dakikalığına o ana dönmek istiyorum. Yine yan yana oturalım, sen kolunu omzuma at.

Bugün burada, Karabük’te, Tebriz’de yanında olmayı her zamankinden çok istiyorum. Şu an yanında olsam önce sana doya doya sarılırdım.

Baba, belki pek söylemiyorum ama senin varlığını bilmek bile bana güven veriyor. İyi ki senin oğlunum.

Babalar Günün kutlu olsun canım babam. Seni çok seviyorum.`,
  sign:'Sevgilerimle, oğlun Emirhüseyin ♥',
  captions:['Babam ve ben','Gülüşün bana güç veriyor','Benim kahramanım'],
  alt:['Babamla kafede yan yana','Babam kafede masada','Babam akşamüstü ağaçların altında'],
  labels:['Önceki fotoğraf','Sonraki fotoğraf','Tam boy göster','Kapat','Dil seçimi','Fotoğraf']
 }
};
const $ = id => document.getElementById(id);
const photos = ['07','08','10'].map(s => 'WhatsApp Image 2026-12-23 at 5.32.'+s+' PM.jpeg');
let current = 0, words;
function show(i) {
 current = (i + photos.length) % photos.length;
 for (const id of ['picture','full']) {
  $(id).src = photos[current];
  $(id).alt = words.alt[current];
 }
 $('caption').textContent = words.captions[current];
 [...$('dots').children].forEach((b,j) => {
  b.setAttribute('aria-pressed',j === current);
  b.setAttribute('aria-label',words.labels[5]+' '+(j+1));
 });
}
photos.forEach((_,i) => {
 const dot = document.createElement('button');
 dot.onclick = () => show(i);
 $('dots').append(dot);
});
function language(lang) {
 words = copy[lang];
 document.documentElement.lang = lang;
 document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
 document.title = words.dad+' '+words.wish;
 for (const key in words) if ($(key)) $(key).textContent = words[key];
 for (const code of ['fa','tr']) $(code).setAttribute('aria-pressed',code === lang);
 ['#prev','#next','#photo','.close','nav'].forEach((selector,i) =>
  document.querySelectorAll(selector).forEach(el => el.setAttribute('aria-label',words.labels[i])));
 $('note').setAttribute('aria-labelledby','dear');
 $('zoom').setAttribute('aria-label',words.labels[2]);
 show(current);
}
for (const lang of ['fa','tr']) $(lang).onclick = () => language(lang);
$('next').onclick = () => show(current+1);
$('prev').onclick = () => show(current-1);
$('openLetter').onclick = () => { $('note').showModal(); $('note').scrollTop=0; };
$('photo').onclick = () => $('zoom').showModal();
for (const dialog of document.querySelectorAll('dialog')) {
 dialog.querySelector('button').onclick = () => dialog.close();
 dialog.onclick = e => { if(e.target === dialog) dialog.close(); };
}
document.onkeydown = e => {
 if (!$('note').open && ['ArrowLeft','ArrowRight'].includes(e.key)) show(current+(e.key==='ArrowLeft'?-1:1));
};
for (const el of [$('photo'),$('full')]) {
 let x,y;
 el.ontouchstart = e => { x=e.touches[0].clientX; y=e.touches[0].clientY; };
 el.ontouchend = e => {
  const dx=e.changedTouches[0].clientX-x;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)){
   if(e.cancelable) e.preventDefault();
   show(current+(dx<0?1:-1));
  }
 };
}
language('fa');
