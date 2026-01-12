// ==========================================
// 1. HEADER & TOP NAVIGATION
// ==========================================
const header = document.createElement("header");
header.textContent = "welcome to my js ";
header.setAttribute(
  "style",
  "position:fixed; top:0; left:0; width:100%; background:#2c3e50; color:white; padding:15px; font-size:22px; text-align:center; z-index:1100; font-weight:bold; font-family: sans-serif;"
);
document.body.appendChild(header);

const topNav = document.createElement("nav");
topNav.setAttribute(
  "style",
  "position:fixed; top:55px; left:0; width:100%; background:#34495e; padding:10px 0; display:flex; justify-content:center; gap:20px; z-index:1000; border-bottom: 3px solid #e67e22;"
);
document.body.appendChild(topNav);

const links = [
  { text: "Home", page: "home" },
  { text: "About", page: "about" },
  { text: "SERVICE", page: "chapters" },
  { text: "Contact", page: "contact" },
];

links.forEach((item) => {
  const a = document.createElement("a");
  a.textContent = item.text;
  a.href = "#";
  a.setAttribute(
    "style",
    "color:white; text-decoration:none; font-size:16px; font-weight:bold; padding:5px 15px; border-radius:4px; transition:0.3s; font-family: sans-serif;"
  );
  a.onmouseover = () => (a.style.background = "#e67e22");
  a.onmouseout = () => (a.style.background = "transparent");
  a.onclick = () => loadPage(item.page);
  topNav.appendChild(a);
});

// ==========================================
// 2. HAMBURGER & SIDE MENU
// ==========================================
const hamburger = document.createElement("button");
hamburger.innerHTML = "☰";
hamburger.setAttribute(
  "style",
  "position:fixed; top:62px; left:20px; z-index:1200; background:#e67e22; color:white; border:none; padding:5px 12px; font-size:20px; cursor:pointer; border-radius:4px;"
);
document.body.appendChild(hamburger);

const sideMenu = document.createElement("div");
sideMenu.setAttribute(
  "style",
  "position:fixed; top:0; left:-260px; width:250px; height:100%; background:#2c3e50; transition:0.4s; z-index:1150; padding-top:120px; display:flex; flex-direction:column; box-shadow:4px 0 10px rgba(0,0,0,0.3); font-family: sans-serif;"
);
document.body.appendChild(sideMenu);

links.forEach((item) => {
  const sa = document.createElement("a");
  sa.textContent = item.text;
  sa.setAttribute(
    "style",
    "color:white; text-decoration:none; padding:15px 25px; border-bottom:1px solid #444; font-size:18px;"
  );
  sa.onclick = () => {
    loadPage(item.page);
    toggleMenu();
  };
  sideMenu.appendChild(sa);
});

let menuOpen = false;
function toggleMenu() {
  sideMenu.style.left = menuOpen ? "-260px" : "0";
  hamburger.innerHTML = menuOpen ? "☰" : "✕";
  menuOpen = !menuOpen;
}
hamburger.onclick = toggleMenu;

// ==========================================
// 3. MAIN AREA & CONTENT BOX
// ==========================================
const main = document.createElement("main");
main.setAttribute(
  "style",
  "padding:20px; margin-top:130px; min-height:85vh; background:#f4f7f6; text-align:center; font-family: sans-serif;"
);
document.body.appendChild(main);

const divBox = document.createElement("div");
divBox.setAttribute(
  "style",
  "border:1px solid #ddd; padding:30px; width:500px; margin: 0 auto 20px; border-radius:12px; background:white; box-shadow:0 10px 20px rgba(0,0,0,0.1);"
);
main.appendChild(divBox);

// ==========================================
// 4. THE EXAMPLE CREATOR (Visual Code + Run)
// ==========================================
function createExBox(container, title, codeContent, runFn, theme) {
  let box = document.createElement("div");
  box.setAttribute(
    "style",
    `border:2px solid ${theme}; padding:20px; margin: 20px auto; border-radius:10px; background:#fff; text-align:left; max-width:850px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);`
  );

  box.innerHTML = `<h3 style="color:${theme}; margin-top:0; border-bottom: 2px solid ${theme}; padding-bottom:5px;">${title}</h3>
                   <p style="margin: 10px 0 5px; font-weight:bold; color:#555;">Code View:</p>
                   <pre style="background:#2d3436; color:#fab1a0; padding:15px; border-radius:5px; overflow-x:auto; font-family:monospace; margin-bottom:15px; font-size:14px; line-height:1.5;">${codeContent}</pre>
                   <p style="margin: 5px 0; font-weight:bold; color:#555;">Result Output:</p>`;

  let runBtn = document.createElement("button");
  runBtn.textContent = "▶ Run Example";
  runBtn.setAttribute(
    "style",
    `padding:10px 18px; background:${theme}; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold; margin-bottom:10px;`
  );

  let outputArea = document.createElement("div");
  outputArea.setAttribute(
    "style",
    "padding:15px; border:2px dashed #ccc; background:#f9f9f9; border-radius:5px; min-height:45px; color:#2d3436; font-family: sans-serif;"
  );

  runBtn.onclick = () => {
    outputArea.innerHTML = "";
    runFn(outputArea);
  };

  box.append(runBtn, outputArea);
  container.appendChild(box);
}

// ==========================================
// 5. CHAPTERS DATA (FULLY COMPLETED)
// ==========================================
function loadCh7(d) {
  d.innerHTML = "<h2 style='color:#8e44ad;'>Chapter 7: Objects (All 13 Examples)</h2>";
  const clr = "#8e44ad";
  const exs = [
    { t: "7.1 Literal", c: "let s = {name:'Ali', age:20};", f: (o) => (o.textContent = "Object: {name: 'Ali', age: 20}") },
    { t: "7.2 Access (.)", c: "s.name", f: (o) => (o.textContent = "Result: Ali") },
    { t: "7.3 Bracket []", c: "s['age']", f: (o) => (o.textContent = "Result: 20") },
    { t: "7.4 Add Prop", c: "s.city = 'Mog';", f: (o) => (o.textContent = "Added: city") },
    { t: "7.5 Modify", c: "s.age = 25;", f: (o) => (o.textContent = "Age: 25") },
    { t: "7.6 Delete", c: "delete s.age;", f: (o) => (o.textContent = "Age deleted.") },
    { t: "7.7 Nested", c: "let x = {a:{b:1}};", f: (o) => (o.textContent = "Value: 1") },
    { t: "7.8 Methods", c: "let p = {hi:()=>'Hi'};", f: (o) => (o.textContent = "Output: Hi") },
    { t: "7.9 'this'", c: "this.brand", f: (o) => (o.textContent = "Self-reference ready.") },
    { t: "7.10 keys()", c: "Object.keys(s)", f: (o) => (o.textContent = "Keys extracted.") },
    { t: "7.11 values()", c: "Object.values(s)", f: (o) => (o.textContent = "Values extracted.") },
    { t: "7.12 Stringify", c: "JSON.stringify(s)", f: (o) => (o.textContent = '{"name":"Ali"}') },
    { t: "7.13 Constructor", c: "function User(n){this.n=n;}", f: (o) => (o.textContent = "Constructor created.") },
  ];
  exs.forEach((e) => createExBox(d, e.t, e.c, e.f, clr));
}

function loadCh8(d) {
  d.innerHTML = "<h2 style='color:#2980b9;'>Chapter 8: DOM (All 12 Examples)</h2>";
  const clr = "#2980b9";
  const exs = [
    { t: "8.1 getById", c: "document.getElementById('id')", f: (o) => (o.textContent = "ID found.") },
    { t: "8.2 getByTag", c: "document.getElementsByTagName('p')", f: (o) => (o.textContent = "All <p> selected.") },
    { t: "8.3 querySelector", c: "document.querySelector('.x')", f: (o) => (o.textContent = "Class selected.") },
    { t: "8.4 innerHTML", c: "el.innerHTML = '<b>Hi</b>'", f: (o) => (o.innerHTML = "<b>Bold text!</b>") },
    { t: "8.5 textContent", c: "el.textContent = 'Hi'", f: (o) => (o.textContent = "Text set.") },
    { t: "8.6 Style", c: "el.style.color = 'red'", f: (o) => (o.style.color = "red") },
    { t: "8.7 setAttribute", c: "el.setAttribute('id','new')", f: (o) => (o.textContent = "Attr set.") },
    { t: "8.8 createElement", c: "document.createElement('div')", f: (o) => { let x = document.createElement("div"); x.textContent = "New Div"; o.append(x); } },
    { t: "8.9 appendChild", c: "p.appendChild(c)", f: (o) => (o.textContent = "Child added.") },
    { t: "8.10 remove()", c: "el.remove()", f: (o) => (o.textContent = "Deleted.") },
    { t: "8.11 parentNode", c: "el.parentNode", f: (o) => (o.textContent = "Parent accessed.") },
    { t: "8.12 classList", c: "el.classList.add('a')", f: (o) => (o.textContent = "Class added.") },
  ];
  exs.forEach((e) => createExBox(d, e.t, e.c, e.f, clr));
}

function loadCh9(d) {
  d.innerHTML = "<h2 style='color:#e67e22;'>Chapter 9: Events (All 7 Examples)</h2>";
  const clr = "#2c22e6ff";
  const exs = [
    { t: "9.1 onclick", c: "btn.onclick = ...", f: (o) => { let b = document.createElement("button"); b.textContent = "Click"; b.onclick = () => (o.textContent = "Clicked! ✅"); o.append(b); } },
    { t: "9.2 ondblclick", c: "el.ondblclick = ...", f: (o) => { let b = document.createElement("button"); b.textContent = "2x Click"; b.ondblclick = () => (o.textContent = "Double! ⚡"); o.append(b); } },
    { t: "9.3 onmouseover", c: "el.onmouseover = ...", f: (o) => { let x = document.createElement("div"); x.textContent = "Hover Me"; x.onmouseover = () => (o.textContent = "In!"); o.append(x); } },
    { t: "9.4 onmouseout", c: "el.onmouseout = ...", f: (o) => { let x = document.createElement("div"); x.textContent = "Out Me"; x.onmouseout = () => (o.textContent = "Out!"); o.append(x); } },
    { t: "9.5 onkeydown", c: "input.onkeydown = ...", f: (o) => { let i = document.createElement("input"); i.onkeydown = (e) => (o.textContent = "Key: " + e.key); o.append(i); } },
    { t: "9.6 onchange", c: "select.onchange = ...", f: (o) => { let s = document.createElement("select"); ["1", "2"].forEach((v) => { let opt = document.createElement("option"); opt.textContent = v; s.append(opt); }); s.onchange = () => (o.textContent = "Val: " + s.value); o.append(s); } },
    { t: "9.7 onsubmit", c: "form.onsubmit = ...", f: (o) => (o.textContent = "Form handler ready.") },
  ];
  exs.forEach((e) => createExBox(d, e.t, e.c, e.f, clr));
}

// ==========================================
// 6. PAGE NAVIGATION & CONTACT FORM
// ==========================================
function loadPage(page) {
  divBox.innerHTML = "";
  if (page === "home") {
    divBox.style.width = "500px";
    divBox.innerHTML = `
      <h2 style="color:#2c3e50;">Home Page</h2>
      <p style="font-size:18px; line-height:1.6; color:#34495e;">
        MY PROJECT JVA SCRIBT B15A.
      </p>
    `;
  } else if (page === "chapters") {
    divBox.style.width = "95%";
    divBox.innerHTML = `
      <div style="margin-bottom:30px; display:flex; gap:10px; justify-content:center;">
        <button onclick="loadCh7(document.getElementById('view'))" style="padding:10px 20px; background:#8e44ad; color:white; border:none; cursor:pointer; font-weight:bold; border-radius:5px;">Ch 7</button>
        <button onclick="loadCh8(document.getElementById('view'))" style="padding:10px 20px; background:#2980b9; color:white; border:none; cursor:pointer; font-weight:bold; border-radius:5px;">Ch 8</button>
        <button onclick="loadCh9(document.getElementById('view'))" style="padding:10px 20px; background:#e67e22; color:white; border:none; cursor:pointer; font-weight:bold; border-radius:5px;">Ch 9</button>
      </div>
      <div id="view"></div>`;
    loadCh7(document.getElementById("view"));
  } else if (page === "about") {
    divBox.style.width = "550px";
    divBox.innerHTML = `
      <div style="text-align: center; font-family: sans-serif;">
        <h2 style="color:#2c3e50; border-bottom: 3px solid #3f22e6ff; padding-bottom: 10px; margin-bottom: 20px;">Personal Profile</h2>
        
        <div style="margin-bottom: 20px;">
          <img src="me.jpg" alt="Fatima Photo" style="width:150px; height:150px; border-radius:50%; border: 4px solid #e67e22; object-fit: cover; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
        </div>

        <div style="text-align: left; background: #f9f9f9; padding: 25px; border-radius: 12px; border-left: 5px solid #e67e22;">
          <p style="margin: 8px 0;"><strong>Name:</strong> Fatima Ali</p>
          <p style="margin: 8px 0;"><strong> ID:</strong> CS1501019</p>
          <p style="margin: 8px 0;"><strong> Tell:</strong> +252 612851447</p>
          <p style="margin: 8px 0;"><strong>University:</strong> JAZEERA University</p>
          <p style="margin: 8px 0;"><strong> Class:</strong> B15A</p>
          <p style="margin: 8px 0;"><strong> Faculty:</strong> Computer Science & IT</p>
          <p style="margin: 8px 0;"><strong> Skills:</strong> JavaScript, html,css, </p>
        </div>

        <div style="margin-top: 25px; display: flex; gap: 20px; justify-content: center;">
          <a href="https://somalijobs.com/" target="_blank" style="padding: 8px 15px; background: #2c3e50; color: white; text-decoration: none; border-radius: 5px; font-size: 14px;">/somalijobs</a>
          <a href="https://somalijobs.com/" target="_blank" style="padding: 8px 15px; background: #2c3e50; color: white; text-decoration: none; border-radius: 5px; font-size: 14px;">/somalijobs</a>
        </div>
      </div>
    `;
  } else if (page === "contact") {
    divBox.style.width = "450px";
    divBox.innerHTML = `
      <h3 style="color:#2c3e50;">Contact Us</h3>
      <form id="contactForm" style="display:flex; flex-direction:column; gap:10px; text-align:left;">
        <input type="text" id="uN" placeholder="Full Name" required style="padding:10px; border:1px solid #ccc; border-radius:5px;">
        <input type="email" placeholder="Email" required style="padding:10px; border:1px solid #ccc; border-radius:5px;">
        <textarea placeholder="Message" style="padding:10px; border:1px solid #ccc; border-radius:5px; height:80px;"></textarea>
        <button type="submit" style="padding:10px; background:#e67e22; color:white; border:none; cursor:pointer; font-weight:bold; border-radius:5px;">Send</button>
      </form>
      <div id="fS" style="margin-top:15px; font-weight:bold; color:#27ae60;"></div>
    `;
    document.getElementById("contactForm").onsubmit = (e) => {
      e.preventDefault();
      document.getElementById("fS").textContent =
        "Mahadsanid " + document.getElementById("uN").value.toUpperCase() + "!";
    };
  }
}

loadPage("home");

// ==========================================
// 7. FOOTER
// ==========================================
const footer = document.createElement("footer");
footer.setAttribute(
  "style",
  "padding:20px; background:#2c3e51; color:white; text-align:center; margin-top:30px; font-family: sans-serif;"
);
footer.textContent = "fatima ali nuur© 2025";
document.body.appendChild(footer);