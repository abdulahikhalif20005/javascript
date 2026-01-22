function saveBtn() {
  const value = document.getElementById("dataInput").value;
  localStorage.setItem("data", value);
}

function displayBtn() {
  const storedValue = localStorage.getItem("data");
  document.getElementById("output").innerText = storedValue;
}

function clearBtn() {
  localStorage.removeItem("data");
  document.getElementById("output").innerText = "";
}
