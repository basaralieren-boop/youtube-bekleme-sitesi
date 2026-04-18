const FUNCTION_URL = "https://ggahzlicsvxosfwcdnck.supabase.co/functions/v1/join-waitlist";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnYWh6bGljc3Z4b3Nmd2NkbmNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0ODkyMDEsImV4cCI6MjA5MjA2NTIwMX0.Kb4dvhElP2eeX9uwdUBuaUwuKOtH5N4-MEWL2ToPx-0";

const form = document.getElementById("waitlist-form");
const fullNameInput = document.getElementById("full_name");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();

  if (!fullName) {
    message.textContent = "Ad gir.";
    return;
  }

  if (!email) {
    message.textContent = "E-posta gir.";
    return;
  }

  message.textContent = "Kaydediliyor...";

  try {
    const response = await fetch(FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "apikey": SUPABASE_ANON_KEY
      },
      body: JSON.stringify({ fullName, email })
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.error || "Hata oluştu.";
      return;
    }

    if (data?.data?.full_name) {
      message.textContent = data.message + " | İsim: " + data.data.full_name;
    } else {
      message.textContent = data.message || "Başarıyla kaydedildi.";
    }

    form.reset();
  } catch (error) {
    message.textContent = "Bağlantı hatası.";
  }
});