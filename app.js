const $=id=>document.getElementById(id);
const questions=[
{q:"מה הגיל שלך?",hint:"אפשר גם לא להגיד",o:["עד 12","13–15","16–18","19 ומעלה","לא רוצה להגיד"]},
{q:"למי אתה מוכר?",hint:"קהל ברור עוזר למכור",o:["לכולם","לקבוצה כללית","לקהל ספציפי שאני מכיר","לקהל ספציפי שכבר ביקש את זה"]},
{q:"איזו בעיה זה פותר?",hint:"אנשים משלמים על פתרון, לא על רעיון",o:["לא בטוח","נחמד שיהיה","בעיה שקיימת לפעמים","בעיה כואבת ודחופה"]},
{q:"כמה יעלה להתחיל?",hint:"כולל חומרים, ציוד ופרסום",o:["מעל 1,000 ₪","300–1,000 ₪","עד 300 ₪","כמעט כלום"]},
{q:"כמה תרוויח מכל מכירה?",hint:"אחרי כל העלויות",o:["לא יודע","מעט מאוד","רווח סביר","רווח גבוה"]},
{q:"כמה תחרות יש?",hint:"גם חנויות, אתרים ואנשים אחרים",o:["המון, וכולם חזקים","יש הרבה","יש קצת","כמעט אין"]},
{q:"איך אנשים ישמעו עליך?",hint:"בלי לקוחות אין עסק",o:["לא יודע","אולי מפה לאוזן","יש לי דרך אחת ברורה","יש לי קהל או כמה דרכים"]},
{q:"כמה זמן יש לך בשבוע?",hint:"באמת, לא בערך",o:["כמעט אין","שעה–שעתיים","3–6 שעות","יותר מ-6 שעות"]},
{q:"בדקת אם אנשים רוצים את זה?",hint:"לייק לא נחשב ביקוש",o:["לא בדקתי","שאלתי חברים","אנשים אמרו שישלמו","כבר היו הזמנות או מכירות"]}
];
let step=0,answers=[],questionNotes=[],conversation="";
function show(id){["start","quiz","result"].forEach(x=>$(x).classList.toggle("hidden",x!==id))}
function render(){
 const item=questions[step];
 $("stepText").textContent=`שאלה ${step+1} מתוך ${questions.length}`;
 $("leftText").textContent=step===questions.length-1?"אחרונה, ואז ניתוח עמוק":"";
 $("bar").style.width=((step)/questions.length*100)+"%";
 $("question").textContent=item.q;$("hint").textContent=item.hint;$("questionNotes").value=questionNotes[step]||"";
 $("backBtn").style.visibility=step===0?"hidden":"visible";
 const box=$("options");box.innerHTML="";
 item.o.forEach((text,i)=>{
  const b=document.createElement("button");b.className="option"+(answers[step]===i?" selected":"");b.textContent=text;
  b.onclick=()=>{answers[step]=i;questionNotes[step]=$("questionNotes").value.trim();if(step<questions.length-1){step++;render()}else analyze()};
  box.appendChild(b);
 });
}
$("startBtn").onclick=()=>{
 if(!$("idea").value.trim()&&!$("notes").value.trim()){$("idea").focus();$("idea").placeholder="כתוב קודם את הרעיון או הערות";return}
 step=0;answers=[];questionNotes=[];show("quiz");render();window.scrollTo({top:0,behavior:"smooth"});
};
$("backBtn").onclick=()=>{questionNotes[step]=$("questionNotes").value.trim();if(step>0){step--;render()}};
$("againBtn").onclick=()=>{show("start");window.scrollTo({top:0,behavior:"smooth"})};
async function analyze(){
 show("result");window.scrollTo({top:0,behavior:"smooth"});
 const box=$("aiThinking"),stepEl=$("aiStep"),bar=$("aiBar"),out=$("aiResult");
 out.textContent="";box.classList.remove("hidden");
 const steps=["קורא את הרעיון, ההערות והתשובות…","בודק מי הלקוח ולמה שישלם…","חושב על מחיר, עלויות ורווח…","בודק תחרות וסיכונים…","בונה תוכנית בדיקה אמיתית…"];
 let i=0;stepEl.textContent=steps[0];bar.style.width="15%";
 const timer=setInterval(()=>{i=Math.min(i+1,steps.length-1);stepEl.textContent=steps[i];bar.style.width=(15+i*18)+"%"},2200);
 try{
  const answersText=questions.map((q,j)=>`${q.q} ${q.o[answers[j]]}${questionNotes[j]?`\nהערת המשתמש לשאלה: ${questionNotes[j]}`:""}`).join("\n");
  const res=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idea:$("idea").value.trim(),category:$("category").value,notes:$("notes").value.trim(),answers:answersText,score:""})});
  const data=await res.json();
  if(!res.ok)throw new Error(data.error||"הניתוח נכשל");
  bar.style.width="100%";stepEl.textContent="הניתוח מוכן ✓";
  out.textContent=data.analysis;conversation=data.analysis;$("chatLog").textContent="";$("followup").classList.remove("hidden");
 }catch(e){
  stepEl.textContent="משהו השתבש";
  out.textContent="לא הצלחתי להשלים את הניתוח כרגע. נסה שוב בעוד רגע.";
 }finally{clearInterval(timer)}
}
$("askBtn").onclick=async()=>{
 const q=$("followupText").value.trim();if(!q){$("followupText").focus();return}
 const btn=$("askBtn");btn.disabled=true;btn.textContent="ה-AI חושב…";
 $("chatLog").textContent+=($("chatLog").textContent?"\n\n":"")+"אתה: "+q+"\n\nAI: חושב…";
 try{
  const answersText=questions.map((item,j)=>`${item.q} ${item.o[answers[j]]}${questionNotes[j]?`\nהערת המשתמש לשאלה: ${questionNotes[j]}`:""}`).join("\n");
  const res=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idea:$("idea").value.trim(),category:$("category").value,notes:$("notes").value.trim(),answers:answersText,followup:q,previous:conversation})});
  const data=await res.json();if(!res.ok)throw new Error(data.error||"failed");
  $("chatLog").textContent=$("chatLog").textContent.replace("AI: חושב…","AI: "+data.analysis);
  conversation+="\n\nשאלת המשתמש: "+q+"\nתשובת AI: "+data.analysis;
  $("followupText").value="";
 }catch(e){
  $("chatLog").textContent=$("chatLog").textContent.replace("AI: חושב…","AI: לא הצלחתי לענות כרגע, נסה שוב.");
 }finally{btn.disabled=false;btn.textContent="שאל את ה-AI"}
};
