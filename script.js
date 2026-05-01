const email = "sunita.pattanayak08@gmail.com";

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("copy-email").addEventListener("click", async () => {
  const status = document.getElementById("copy-status");

  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "Email copied";
  } catch {
    status.textContent = email;
  }
});
