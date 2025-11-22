const scriptURL = "https://script.google.com/macros/s/AKfycbzGKRFIMk0u1lCtPtinzlGK0H4dhRvWTI2CLZSQFlj2O2nXHLmRWFIOWS0VMflPF0mPJg/exec";

function subscribeEmail() {
  const email = document.getElementById("emailInput").value.trim();
  if (!email) {
    document.getElementById("emailMsg").innerText = "Please enter an email.";
    return;
  }

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify({ type: "email_subscribe", email })
  })
  .then(response => response.text())
  .then(() => {
    document.getElementById("emailMsg").innerText = "Subscribed Successfully!";
    document.getElementById("emailInput").value = "";
  })
  .catch(err => {
    console.error("Subscribe error:", err);
    document.getElementById("emailMsg").innerText = "Error — try again.";
  });
}