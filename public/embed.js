/*
  Add the chatbot to ANY website (WordPress, Wix, Shopify, Webflow, plain HTML):
  <script src="https://YOUR-APP.vercel.app/embed.js" defer></script>
*/
(function () {
  if (window.__aiChatbotLoaded) return;
  window.__aiChatbotLoaded = true;

  var script = document.currentScript;
  var base = new URL(script.src).origin;
  var color = script.getAttribute("data-color") || "#ff6b4a";

  var btn = document.createElement("button");
  btn.setAttribute("aria-label", "Open chat");
  btn.innerHTML =
    '<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="#1b0b05"/></svg>';
  btn.style.cssText =
    "position:fixed;right:20px;bottom:20px;width:62px;height:62px;border-radius:50%;border:0;cursor:pointer;" +
    "background:" + color + ";box-shadow:0 10px 30px rgba(11,37,69,.35);z-index:2147483000;display:grid;place-items:center";

  var frame = document.createElement("iframe");
  frame.src = base + "/widget";
  frame.title = "Chat";
  frame.style.cssText =
    "position:fixed;right:20px;bottom:96px;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 120px));" +
    "border:0;border-radius:22px;box-shadow:0 24px 60px rgba(11,37,69,.4);z-index:2147483000;display:none;background:#fff";

  btn.onclick = function () {
    frame.style.display = frame.style.display === "none" ? "block" : "none";
  };

  document.body.appendChild(frame);
  document.body.appendChild(btn);
})();
