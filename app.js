const ipInput = document.getElementById("ipInput");
const lookupBtn = document.getElementById("lookupBtn");
const resultBox = document.getElementById("result");

lookupBtn.addEventListener("click", async () => {
  const ip = ipInput.value.trim();
  if (!ip) {
    resultBox.textContent = "Enter an IP!";
    return;
  }
  resultBox.textContent = "Fetching...";

  try {
    const res = await fetch("/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ip }),
    });
    const data = await res.json();
    resultBox.textContent = JSON.stringify(data, null, 2);
  } catch {
    resultBox.textContent = "Error connecting to backend";
  }
});
