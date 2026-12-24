const questions=[
{q:"למי אתה מוכר?",h:"בחר את קהל היעד העיקרי",o:[["לחברים ובני נוער","קהל קרוב וקל להגיע אליו",14,"קהל יעד ברור וקרוב אליך"],["ללקוחות ברשתות החברתיות","עוקבים, קבוצות וקהילות",11,"אפשר להגיע לקהל ברשתות"],["לבעלי עסקים קטנים","חנויות, קפיטריות ויזמים",12,"עסקים משלמים על פתרון טוב"],["לכולם בערך","עדיין לא החלטתי",4,"", "קהל יעד רחב מדי מקשה על המכירה"]]},
{q:"איזו בעיה הרעיון פותר?",h:"אנשים משלמים בעיקר על פתרון",o:[["בעיה ברורה וכואבת","אנשים כבר מחפשים פתרון",16,"הרעיון פותר בעיה ברורה"],["חוסך זמן או כסף","תועלת שקל להסביר",14,"התועלת קלה להסבר"],["בעיקר כיף / יפה","לא חייבים, אבל רוצים",9,"מוצר כיפי יכול להתפשט מהר"],["עדיין לא ברור","צריך לחשוב על זה",3,"","לא ברור למה שמישהו ישלם"]]},
{q:"כמה עולה להתחיל?",h:"כולל חומרים, כלים ופרסום ראשון",o:[["עד 100 ₪","אפשר לבדוק כמעט בלי סיכון",14,"עלות התחלה נמוכה"],["100–500 ₪","השקעה קטנה",11,"אפשר להתחיל בקטן"],["500–2,000 ₪","צריך תכנון",7,""],["מעל 2,000 ₪","סיכון גבוה להתחלה",3,"","השקעה גבוהה לפני בדיקת ביקוש"]]},
{q:"כמה תרוויח מכל מכירה?",h:"מחיר פחות כל העלויות",o:[["יותר מחצי מהמחיר","רווח בריא",14,"רווח טוב מכל מכירה"],["בערך שליש מהמחיר","אפשרי עם הרבה מכירות",10,""],["מעט מאוד","בעיקר בשביל הכיף",5,"","רווח קטן מכל מכירה"],["עדיין לא חישבתי","לא יודע עלויות",2,"","עדיין לא חושב הרווח"]]},
{q:"כמה תחרות יש?",h:"מי עוד מוכר משהו דומה?",o:[["כמעט אין","אני מביא משהו חדש",12,"מעט תחרות ישירה"],["יש, אבל אני שונה","יש לי יתרון ברור",13,"יש יתרון שמבדיל אותך"],["יש הרבה כמוני","קשה להתבלט",6,"","תחרות חזקה"],["לא בדקתי","לא יודע מי המתחרים",3,"","המתחרים עדיין לא נבדקו"]]},
{q:"איך אנשים ישמעו עליך?",h:"בלי לקוחות אין עסק",o:[["יש לי קהל / מקום מוכן","כיתה, קהילה או עוקבים",13,"יש דרך מוכנה להגיע ללקוחות"],["רשתות חברתיות","סרטונים ופוסטים",10,"אפשר לשווק ברשתות"],["אפרסם בתשלום","צריך תקציב פרסום",6,""],["עדיין אין תוכנית","מקווה שיגיעו",2,"","אין עדיין תוכנית להגיע ללקוחות"]]},
{q:"כמה זמן יש לך בשבוע?",h:"בצד לימודים וחיים",o:[["5 שעות ומעלה","יש זמן לבנות ולמכור",10,"יש זמן קבוע לעסק"],["2–5 שעות","אפשרי אם עובדים מסודר",8,""],["פחות משעתיים","יהיה קשה להתקדם",4,"","מעט זמן עלול לעצור את ההתקדמות"],["לא יודע","תלוי בשבוע",3,"","הזמן לעסק עדיין לא קבוע"]]},
{q:"בדקת שמישהו באמת רוצה?",h:"השאלה הכי חשובה",o:[["כן, כבר קנו / הזמינו","ביקוש אמיתי",17,"כבר יש ביקוש אמיתי"],["דיברתי עם לקוחות","הם אמרו שזה מעניין",12,"בדקת מול לקוחות אפשריים"],["חברים אמרו שזה מגניב","עדיין לא ביקוש",6,""],["עדיין לא בדקתי","רק רעיון בראש",2,"","עדיין לא נבדק ביקוש אמיתי"]]}
];
let step=0,answers=[];
const $=id=>document.getElementById(id);
function show(id){["start","quiz","result"].forEach(x=>$(x).classList.toggle("hidden",x!==id))}
$("startBtn").onclick=()=>{step=0;answers=[];show("quiz");render()};
function render(){
 const item=questions[step];
 $("stepText").textContent=`שלב ${step+1} מתוך ${questions.length}`;
 $("leftText").textContent=`עוד ${questions.length-step-1} שאלות קצרות`;
 $("bar").style.width=((step+1)/questions.length*100)+"%";
 $("question").textContent=item.q;$("hint").textContent=item.h;
 $("options").innerHTML="";
 item.o.forEach((opt,i)=>{
  const b=document.createElement("button");b.className="option"+(answers[step]===i?" selected":"");
  b.innerHTML=`${opt[0]}<small>${opt[1]}</small>`;
  b.onclick=()=>{answers[step]=i;if(step<questions.length-1){step++;render()}else result()};
  $("options").appendChild(b);
 });
 $("backBtn").style.visibility=step?"visible":"hidden";
}
$("backBtn").onclick=()=>{if(step){step--;render()}};
function result(){
 let raw=0,min=0,max=0,strengths=[],risks=[];
 questions.forEach((item,i)=>{
  const scores=item.o.map(o=>o[2]);min+=Math.min(...scores);max+=Math.max(...scores);
  const opt=item.o[answers[i]];raw+=opt[2];
  if(opt[3])strengths.push(opt[3]);if(opt[4])risks.push(opt[4]);
 });
 let score=Math.round((raw-min)/(max-min)*100);
 const ideaText=$("idea").value.trim();
 const idea=ideaText||"הרעיון שלך";
 // ניתוח ההצעה עצמה כפי שנכתבה
 if(!ideaText){score-=15;risks.unshift("לא כתבת מה ההצעה בכלל, אז אי אפשר לשפוט אותה");}
 else if(ideaText.length<12){score-=10;risks.unshift("ההצעה כתובה קצר ומעורפל מדי: לא ברור מה מוכרים ולמי");}
 else if(ideaText.length>=30){score+=4;strengths.unshift("ההצעה כתובה בצורה מפורטת יחסית");}
 const badWords=["לכולם","להתעשר","בלי עבודה","כסף קל","בחינם לכולם","מיליון"];
 const foundBad=badWords.filter(w=>ideaText.includes(w));
 if(foundBad.length){score-=8*foundBad.length;risks.unshift("ההצעה נשמעת כמו הבטחה לא ריאלית, וזה מרחיק לקוחות");}
 const goodWords=["לילדים","לנוער","לתלמידים","לעסקים","להורים","בשכונה","בבית ספר","₪","שקל"];
 if(goodWords.some(w=>ideaText.includes(w))){score+=4;strengths.unshift("בהצעה מוזכר קהל או מחיר ספציפי");}
 score=Math.max(0,Math.min(100,score));
 $("score").textContent=score;
 $("verdict").textContent=score>=75?"רעיון מבטיח!":score>=55?"יש פוטנציאל, עם תיקונים":score>=35?"צריך עוד עבודה":"כדאי לחשוב מחדש";
 $("summary").textContent=score<25?`${idea}: במצב הנוכחי זה עדיין לא עסק. צריך קהל ברור, בעיה אמיתית ובדיקת ביקוש לפני כל הוצאה.`:`${idea}: יש לך בסיס ${score>=55?"טוב":"ראשוני"}. הצעד החשוב עכשיו הוא לבדוק ביקוש אמיתי לפני שמוציאים כסף.`;
 if(!strengths.length)strengths.push("יש רעיון ראשוני שאפשר לשפר");
 if(!risks.length)risks.push("עדיין צריך לבדוק ביקוש אמיתי בשטח");
 $("strengths").innerHTML=strengths.slice(0,4).map(x=>`<li>${x}</li>`).join("");
 $("risks").innerHTML=risks.slice(0,4).map(x=>`<li>${x}</li>`).join("");
 const steps=["דבר עם 5 אנשים מהקהל ושאל מה הבעיה שלהם","צור גרסה קטנה למכירה בתקציב של עד 100 ₪","פרסם פוסט אחד ובדוק תגובות והזמנות אמיתיות"];
 $("steps").innerHTML=steps.map(x=>`<li>${x}</li>`).join("");
 show("result");window.scrollTo({top:0,behavior:"smooth"});
}
$("againBtn").onclick=()=>show("start");
$("copyBtn").onclick=async()=>{
 const text=`הרעיון שווה? הציון שלי: ${$("score").textContent}/100\n${$("verdict").textContent}\n${$("summary").textContent}`;
 try{await navigator.clipboard.writeText(text);$("copyBtn").textContent="הועתק ✓"}catch{$("copyBtn").textContent="לא הצליח להעתיק"}
};
$("aiBtn").onclick=async()=>{
 const btn=$("aiBtn"),box=$("aiThinking"),stepEl=$("aiStep"),bar=$("aiBar"),out=$("aiResult");
 btn.disabled=true;btn.textContent="מנתח…";out.textContent="";box.classList.remove("hidden");
 const steps=["קורא את הרעיון וההערות…","בודק מי הלקוח ולמה שישלם…","חושב על מחיר, עלויות ורווח…","בודק תחרות וסיכונים…","בונה תוכנית בדיקה אמיתית…"];
 let i=0;stepEl.textContent=steps[0];bar.style.width="15%";
 const timer=setInterval(()=>{i=Math.min(i+1,steps.length-1);stepEl.textContent=steps[i];bar.style.width=(15+i*18)+"%"},2200);
 try{
  const answersText=answers.length===questions.length?questions.map((q,j)=>`${q.q} ${q.o[answers[j]][0]}`).join("\n"):"המשתמש בחר ניתוח עמוק ישיר בלי שאלון";
  const res=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idea:$("idea").value.trim(),category:$("category").value,notes:$("notes").value.trim(),answers:answersText,score:$("score").textContent})});
  const data=await res.json();
  if(!res.ok)throw new Error(data.error||"הניתוח נכשל");
  bar.style.width="100%";stepEl.textContent="הניתוח מוכן ✓";
  out.textContent=data.analysis;
 }catch(e){
  out.textContent="לא הצלחתי להשלים את ניתוח ה-AI כרגע. נסה שוב בעוד רגע.";
 }finally{
  clearInterval(timer);btn.disabled=false;btn.textContent="ניתוח עמוק נוסף";
 }
};
$("directAiBtn").onclick=()=>{
 if(!$("idea").value.trim()&&!$("notes").value.trim()){$("idea").focus();$("idea").placeholder="כתוב קודם את הרעיון או הערות";return}
 answers=[];$("score").textContent="—";$("verdict").textContent="ניתוח עמוק";$("summary").textContent="ה-AI בודק את הרעיון וההערות לעומק…";
 $("strengths").innerHTML="";$("risks").innerHTML="";$("steps").innerHTML="";
 show("result");window.scrollTo({top:0,behavior:"smooth"});
 $("aiBtn").click();
};
