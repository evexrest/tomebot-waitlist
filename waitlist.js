(function () {
  var SUPABASE_URL = "https://ugvsuaoiwwjbngkotbti.supabase.co";
  var SUPABASE_KEY = "sb_publishable_TM1J_nRbXyPDLdBbyfkn0g_ssLBZW2b";
  var FORMAT = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  var form = document.getElementById("form");
  var email = document.getElementById("email");
  var trap = document.getElementById("website");
  var button = document.getElementById("submit");
  var msg = document.getElementById("msg");

  function say(text, kind) {
    msg.className = "msg" + (kind ? " " + kind : "");
    msg.textContent = text;
  }

  function done() {
    form.hidden = true;
    say(form.dataset.done, "done");
    msg.focus();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (button.disabled) return;
    if (trap && trap.value) return done();

    var address = email.value.trim().toLowerCase();
    if (address.length > 254 || !FORMAT.test(address)) {
      say("Enter a valid email address.", "error");
      email.focus();
      return;
    }

    button.disabled = true;
    say("");
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);

    fetch(SUPABASE_URL + "/rest/v1/rpc/" + form.dataset.action, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email: address }),
      signal: controller.signal
    })
      .then(function (response) {
        if (response.ok) return done();
        throw new Error("status " + response.status);
      })
      .catch(function () {
        say("Something went wrong. Please try again.", "error");
        button.disabled = false;
      })
      .then(function () { clearTimeout(timer); });
  });
})();
