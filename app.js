const $=id=>document.getElementById(id);
$("againBtn").onclick=()=>{$("result").classList.add("hidden");$("start").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})};
$("aiBtn").onclick=async()=>{
 const idea=$("idea").value.trim(),notes=$("notes").value.trim();
 if(!idea&&!notes){$("idea").focus();$("idea").placeholder="כתוב קודם את הרעיון או הערות";return}
 const btn=$("aiBtn"),box=$("aiThinking"),stepEl=$("aiStep"),bar=$("aiBar"),out=$("aiResult");
 $("start").classList.add("hidden");$("result").classList.remove("hidden");
 window.scrollTo({top:0,behavior:"smooth"});
 btn.disabled=true;out.textContent="";box.classList.remove("hidden");
 const steps=["קורא את הרעיון וההערות…","בודק מי הלקוח ולמה שישלם…","חושב על מחיר, עלויות ורווח…","בודק תחרות וסיכונים…","בונה תוכנית בדיקה אמיתית…"];
 let i=0;stepEl.textContent=steps[0];bar.style.width="15%";
 const timer=setInterval(()=>{i=Math.min(i+1,steps.length-1);stepEl.textContent=steps[i];bar.style.width=(15+i*18)+"%"},2200);
 try{
  const res=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idea,category:$("category").value,notes,answers:"",score:""})});
  const data=await res.json();
  if(!res.ok)throw new Error(data.error||"הניתוח נכשל");
  bar.style.width="100%";stepEl.textContent="הניתוח מוכן ✓";
  out.textContent=data.analysis;
 }catch(e){
  stepEl.textContent="משהו השתבש";
  out.textContent="לא הצלחתי להשלים את הניתוח כרגע. נסה שוב בעוד רגע.";
 }finally{
  clearInterval(timer);btn.disabled=false;
 }
};
