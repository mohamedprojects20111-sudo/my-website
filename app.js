const client = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
const form = document.getElementById("messageForm");
const statusBox = document.getElementById("status");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.getElementById("message").value.trim();
  const sender = document.getElementById("sender").value.trim() || "مجهول";
  if (!message) return;
  sendBtn.disabled = true; sendBtn.textContent = "جاري إرسال رسالتك...";
  statusBox.textContent = "";
  const { error } = await client.from("christmas_messages").insert({
    owner_id: window.TREE_OWNER_ID,
    sender_name: sender,
    message
  });
  if (error) {
    statusBox.textContent = "حصلت مشكلة في الإرسال. راجع إعدادات الموقع أو حاول مرة تانية.";
    console.error(error);
  } else {
    statusBox.textContent = "وصلت رسالتك للشجرة بنجاح ❤️";
    form.reset();
  }
  sendBtn.disabled = false; sendBtn.textContent = "علّق رسالتك على الشجرة ✨";
});