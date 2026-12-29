export const email = "rezaahadishahri@gmail.com";
export const emailUrl = `mailto:${email}`;
export const phone = "09030371384";
export const phoneUrl = `tel:+98${phone.slice(1)}`;

export const telegramUrl = "https://t.me/MrRezaAhadi";

export const social = [
  { name: "mail", url: emailUrl, label: email },
  { name: "phone", url: phoneUrl, label: phone },
  { name: "github", url: "https://github.com/jit-jet", label: "گیت‌هاب" },
  { name: "linkedin", url: "https://www.linkedin.com/in/reza-ahadi/", label: "لینکدین" },
  { name: "telegram", url: telegramUrl, label: "تلگرام" },
] as const;
