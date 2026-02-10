let questions = [

{q:"اگر یک روز کاملاً آزاد داشته باشی چه کار میکنی؟",
a:["کتاب میخوانم یا فیلم تماشا میکنم","با دوستان وقت میگذرانم","یک تجربه یا ماجراجویی جدید امتحان میکنم"]},

{q:"در جمع دوستان معمولاً چگونه هستی؟",
a:["بیشتر شنونده هستم","فعال صحبت میکنم","رهبری جمع را به دست میگیرم"]},

{q:"وقتی تصمیم مهم داری؟",
a:["خیلی فکر میکنم","با دیگران مشوره میکنم","سریع و قاطع تصمیم میگیرم"]},

{q:"وقتی مشکل پیش بیاید؟",
a:["صبر میکنم و تحلیل میکنم","دنبال راه حل میگردم","مستقیم با مشکل روبرو میشوم"]},

{q:"کدام نوع سفر را بیشتر دوست داری؟",
a:["آرام و برنامه ریزی شده","تفریحی و آزاد","ماجراجویانه و هیجانی"]},

{q:"در کار تیمی؟",
a:["همکار آرام هستم","فعال و کمک کننده هستم","رهبری تیم را میگیرم"]},

{q:"در یادگیری چگونه هستی؟",
a:["آرام و عمیق یاد میگیرم","در گروه بهتر یاد میگیرم","سریع و عملی یاد میگیرم"]},

{q:"در زندگی چه چیز مهم تر است؟",
a:["آرامش و تعادل","خوشی و ارتباطات","موفقیت و پیشرفت"]},

{q:"وقتی تحت فشار باشی؟",
a:["آرام میمانم","وضعیت را مدیریت میکنم","کنترل کامل را میگیرم"]},

{q:"آینده خود را چگونه میبینی؟",
a:["زندگی متعادل و آرام","زندگی اجتماعی و شاد","زندگی موفق و قدرتمند"]}
];

let current=0;
let score=0;

showQuestion();

function showQuestion(){

document.getElementById("question").innerText=questions[current].q;
document.getElementById("btn1").innerText=questions[current].a[0];
document.getElementById("btn2").innerText=questions[current].a[1];
document.getElementById("btn3").innerText=questions[current].a[2];

let progress=((current+1)/questions.length)*100;
document.getElementById("progress-bar").style.width=progress+"%";
}

function answer(point){
score+=point;
current++;

if(current<questions.length){
showQuestion();
}else{
showResult();
}
}

function showResult(){

document.getElementById("question-box").style.display="none";
document.getElementById("result-box").style.display="block";

let results=[];

if(score<=15){
results=[
"🌿 شما شخصیت آرام و منطقی دارید.\nشما تصمیم‌های سنجیده میگیرید و دیگران روی شما حساب میکنند.\nثبات و آرامش برای شما ارزش بسیار زیادی دارد.",

"💚 شما فرد صبور و متفکر هستید.\nقبل از هر کار خوب فکر میکنید.\nدوستان شما را فرد قابل اعتماد میدانند."
];
}

else if(score<=22){
results=[
"🔥 شما شخصیت اجتماعی و فعال دارید.\nبه راحتی با دیگران ارتباط برقرار میکنید.\nانرژی مثبت شما باعث جذب دیگران میشود.",

"🌟 شما فرد خوش برخورد و پرانرژی هستید.\nدر جمع ها میدرخشید.\nمعمولاً روحیه دیگران را بالا میبرید."
];
}

else{
results=[
"🚀 شما شخصیت رهبر و جسور دارید.\nاز چالش ها نمیترسید و همیشه جلو میروید.\nدیگران معمولاً از شما الهام میگیرند.",

"👑 شما شخصیت قوی و با اعتماد به نفس دارید.\nهدف های بزرگ انتخاب میکنید.\nبرای رسیدن به موفقیت تلاش بسیار میکنید."
];
}

let randomResult=results[Math.floor(Math.random()*results.length)];

document.getElementById("result-text").innerText=randomResult;
}

function restartTest(){
current=0;
score=0;

document.getElementById("question-box").style.display="block";
document.getElementById("result-box").style.display="none";

showQuestion();
}