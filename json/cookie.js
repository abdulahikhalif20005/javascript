function setCookie() {
  const name = document.getElementById("cookieName").value;
  const value = document.getElementById("cookieValue").value;

  // Cookie expires in 7 days
  const days = 7;
  const expires = new Date(Date.now() + days * 86400000).toUTCString();

  document.cookie = `${name}=${value}; expires=${expires}; path=/`;

  showCookies();
}

function getCookie() {
  const name = document.getElementById("cookieName").value + "=";
  const cookies = document.cookie.split("; ");

  for (let cookie of cookies) {
    if (cookie.startsWith(name)) {
      document.getElementById("output").innerText =
        "Cookie value: " + cookie.substring(name.length);
      return;
    }
  }

  document.getElementById("output").innerText = "Cookie not found";
}

function deleteCookie() {
  const name = document.getElementById("cookieName").value;

  // Set expiration date in the past
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;

  showCookie();
}

function showCookie() {
  document.getElementById("output").innerText =
    "All cookies:\n" + (document.cookie || "No cookies set");
}
function setCookie() {
  const name = document.getElementById("cookieName").value;
  const value = document.getElementById("cookieValue").value;

  // Cookie expires in 7 days
  const days = 7;
  const expires = new Date(Date.now() + days * 86400000).toUTCString();

  document.cookie = `${name}=${value}; expires=${expires}; path=/`;

  showCookie();
}

function getCookie() {
  const name = document.getElementById("cookieName").value + "=";
  const cookies = document.cookie.split("; ");

  for (let cookie of cookie) {
    if (cookie.startsWith(name)) {
      document.getElementById("output").innerText =
        "Cookie value: " + cookie.substring(name.length);
      return;
    }
  }

  document.getElementById("output").innerText = "Cookie not found";
}

function deleteCookie() {
  const name = document.getElementById("cookieName").value;

  // Set expiration date in the past
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;

  showCookie();
}

function showCookie() {
  document.getElementById("output").innerText =
    "All cookie:\n" + (document.cookie || "No cookie set");
}
