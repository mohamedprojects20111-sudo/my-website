const db = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
const loginPanel = document.getElementById("loginPanel"), messagesPanel = document.getElementById("messagesPanel");
const loginStatus = document.getElementById("loginStatus"), messages = document.getElementById("messages");
async function loadMessages(user) {
  const { data, error } = await db.from("christmas_messages").select("sender_name,message,created_at").eq("owner_id", user.id).order("created_at", {ascending:false});
  if (error) { messages.textContent = "تعذر تحميل الرسائل."; console.error(error); return; }
  messages.replaceChildren();
  if (!data.length) { messages.textContent = "لسه مفيش رسائل."; return; }
  data.forEach(item => {
    const card = document.createElement("article"); card.style.cssText = "background:#092c35;padding:15px;border-radius:12px;margin:12px 0";
    const name = document.createElement("strong"); name.textContent = item.sender_name || "مجهول";
    const body = document.createElement("p"); body.textContent = item.message;
    const date = document.createElement("small"); date.textContent = new Date(item.created_at).toLocaleString("ar-EG");
    card.append(name, body, date); messages.append(card);
  });
}
document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault(); loginStatus.textContent = "جاري تسجيل الدخول...";
  const {data,error}=await db.auth.signInWithPassword({email:document.getElementById("email").value,password:document.getElementById("password").value});
  if(error){loginStatus.textContent="بيانات الدخول غير صحيحة أو حدث خطأ.";return;}
  loginPanel.hidden=true;messagesPanel.hidden=false;await loadMessages(data.user);
});
document.getElementById("logoutBtn").addEventListener("click",async()=>{await db.auth.signOut();messagesPanel.hidden=true;loginPanel.hidden=false;});
db.auth.getSession().then(async({data})=>{if(data.session){loginPanel.hidden=true;messagesPanel.hidden=false;await loadMessages(data.session.user);}});