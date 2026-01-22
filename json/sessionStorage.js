function saveBtn() {
  const value = document.getElementById("dataInput").value;
  sessionStorage.setItem("data", value);
}

function displayBtn() {
  const storedValue =sessionStorage.getItem("data");
  document.getElementById("output").innerText = storedValue;
}

function clearBtn() {
  sessionStorage.removeItem("data");
  document.getElementById("output").innerText = "";
}
