async function checkSpelling() {
  let text = document.getElementById("inputText").value;

  if (text.trim() === "") {
    alert("Please enter some text");
    return;
  }

  try {
    let response = await fetch("http://127.0.0.1:5000/check", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: text,
      }),
    });

    let data = await response.json();

    document.getElementById("resultText").innerText = data.corrected;
  } catch (error) {
    console.log(error);

    alert("Backend server not running!");
  }
}
function clearText() {
  document.getElementById("inputText").value = "";

  document.getElementById("resultText").innerText =
    "Your corrected text will appear here...";
}
