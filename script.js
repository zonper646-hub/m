// ═══ DATA ═══
const CARDS = [
  {tag:'<html>',   desc:'Root element',       code:'<html lang="en">\n  ...\n</html>',        cat:'Structure'},
  {tag:'<head>',   desc:'Metadata container', code:'<head>\n  <title>Page</title>\n</head>',  cat:'Structure'},
  {tag:'<body>',   desc:'Visible content',    code:'<body>\n  <p>Hello!</p>\n</body>',         cat:'Structure'},
  {tag:'<meta>',   desc:'Meta information',   code:'<meta charset="UTF-8">',                  cat:'Structure'},
  {tag:'<link>',   desc:'External resources', code:'<link rel="stylesheet" href="s.css">',    cat:'Structure'},
  {tag:'<title>',  desc:'Tab title',          code:'<title>My Page</title>',                  cat:'Structure'},
  {tag:'<h1>',     desc:'Heading level 1',    code:'<h1>Main Heading</h1>',                   cat:'Text'},
  {tag:'<p>',      desc:'Paragraph',          code:'<p>This is a paragraph.</p>',             cat:'Text'},
  {tag:'<span>',   desc:'Inline container',   code:'<span class="red">word</span>',           cat:'Text'},
  {tag:'<strong>', desc:'Bold/important',     code:'<strong>Important!</strong>',             cat:'Text'},
  {tag:'<em>',     desc:'Italic/emphasis',    code:'<em>Emphasized</em>',                     cat:'Text'},
  {tag:'<code>',   desc:'Inline code',        code:'<code>console.log("hi")</code>',          cat:'Text'},
  {tag:'<a>',      desc:'Hyperlink',          code:'<a href="url" target="_blank">Text</a>',  cat:'Media'},
  {tag:'<img>',    desc:'Image',              code:'<img src="pic.jpg" alt="Desc">',          cat:'Media'},
  {tag:'<video>',  desc:'Video player',       code:'<video src="v.mp4" controls></video>',    cat:'Media'},
  {tag:'<iframe>', desc:'Embedded frame',     code:'<iframe src="url" width="600"></iframe>', cat:'Media'},
  {tag:'<ul>',     desc:'Unordered list',     code:'<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>',   cat:'Lists'},
  {tag:'<ol>',     desc:'Ordered list',       code:'<ol>\n  <li>First</li>\n  <li>Second</li>\n</ol>',cat:'Lists'},
  {tag:'<li>',     desc:'List item',          code:'<ul>\n  <li>Item</li>\n</ul>',            cat:'Lists'},
  {tag:'<table>',  desc:'Data table',         code:'<table>\n  <tr><th>Name</th><th>Age</th></tr>\n  <tr><td>Ivan</td><td>25</td></tr>\n</table>', cat:'Tables'},
  {tag:'<tr>',     desc:'Table row',          code:'<tr><td>Cell 1</td><td>Cell 2</td></tr>', cat:'Tables'},
  {tag:'<td>',     desc:'Table cell',         code:'<td colspan="2">Merged</td>',             cat:'Tables'},
  {tag:'<form>',   desc:'Input form',         code:'<form action="/" method="post">\n  ...\n</form>',cat:'Forms'},
  {tag:'<input>',  desc:'Input field',        code:'<input type="text" name="q" placeholder="Search...">',cat:'Forms'},
  {tag:'<button>', desc:'Button',             code:'<button type="submit">Send</button>',     cat:'Forms'},
  {tag:'<select>', desc:'Dropdown',           code:'<select name="city">\n  <option value="ny">NY</option>\n</select>',cat:'Forms'},
  {tag:'<header>', desc:'Page header',        code:'<header>\n  <nav>...</nav>\n</header>',   cat:'Semantic'},
  {tag:'<nav>',    desc:'Navigation',         code:'<nav>\n  <a href="/">Home</a>\n</nav>',   cat:'Semantic'},
  {tag:'<main>',   desc:'Main content',       code:'<main>\n  <h1>Title</h1>\n</main>',       cat:'Semantic'},
  {tag:'<section>',desc:'Thematic section',   code:'<section id="about">\n  <h2>About</h2>\n</section>',cat:'Semantic'},
  {tag:'<article>',desc:'Standalone content', code:'<article>\n  <h2>Post</h2>\n</article>',  cat:'Semantic'},
  {tag:'<aside>',  desc:'Side content',       code:'<aside><p>Related</p></aside>',           cat:'Semantic'},
  {tag:'<footer>', desc:'Page footer',        code:'<footer><p>&copy; 2024</p></footer>',     cat:'Semantic'},
  {tag:'<div>',    desc:'Block container',    code:'<div class="box">\n  <p>Content</p>\n</div>',cat:'Semantic'},
];

const ALL_EXAM_Q = [
  {tag:'<p>',       q:'What does this tag do?',              opts:['Creates a paragraph','Adds a link','Inserts an image'],    ans:0,diff:'easy'},
  {tag:'<a>',       q:'What is this tag used for?',          opts:['Highlights text','Creates a link','Embeds video'],         ans:1,diff:'easy'},
  {tag:'<img>',     q:'What does this tag do?',              opts:['Adds audio','Creates a form','Inserts an image'],          ans:2,diff:'easy'},
  {tag:'<ul>',      q:'What kind of list does this create?', opts:['Numbered','Bulleted','Description'],                      ans:1,diff:'easy'},
  {tag:'<table>',   q:'What is this tag used for?',          opts:['Tables','Lists','Forms'],                                 ans:0,diff:'easy'},
  {tag:'<h1>',      q:'What does this tag define?',          opts:['Paragraph','Link','Heading level 1'],                     ans:2,diff:'easy'},
  {tag:'<form>',    q:'What does this tag create?',          opts:['A form','A table','Navigation'],                          ans:0,diff:'easy'},
  {tag:'<nav>',     q:'Semantically represents:',            opts:['A text section','Navigation block','Footer'],             ans:1,diff:'medium'},
  {tag:'<footer>',  q:'Which part of the page?',             opts:['Header','Sidebar','Footer'],                              ans:2,diff:'medium'},
  {tag:'<section>', q:'What does this represent?',           opts:['Inline container','Thematic section','A link'],           ans:1,diff:'medium'},
  {tag:'<article>', q:'Used for what content?',              opts:['Sidebar','Standalone content','Navigation'],              ans:1,diff:'medium'},
  {tag:'<aside>',   q:'What is usually placed here?',        opts:['Main content','Side information','A form'],               ans:1,diff:'medium'},
  {tag:'<thead>',   q:'Where is this tag used?',             opts:['In forms','In tables','In lists'],                        ans:1,diff:'medium'},
  {tag:'<input>',   q:'Which attribute sets field type?',    opts:['name','value','type'],                                    ans:2,diff:'hard'},
  {tag:'<meta>',    q:'Where is this tag placed?',           opts:['In body','In head','In footer'],                          ans:1,diff:'hard'},
  {tag:'<link>',    q:'Most commonly used to attach:',       opts:['Video','CSS file','JavaScript'],                          ans:1,diff:'hard'},
  {tag:'<iframe>',  q:'What does this tag do?',              opts:['Embeds external page','Creates image','Adds video'],      ans:0,diff:'hard'},
  {tag:'<strong>',  q:'Difference from b?',                  opts:['No difference','Semantically important','Headers only'],  ans:1,diff:'hard'},
  {tag:'<figure>',  q:'Used for:',                           opts:['Forms','Illustrations with caption','Tables'],            ans:1,diff:'hard'},
  {tag:'<dialog>',  q:'What does this create?',              opts:['Dialog window','List','Form'],                            ans:0,diff:'hard'},
];

const CHEAT = [
  {group:'Structure',tags:[
    {tag:'<!DOCTYPE html>',desc:'HTML5 declaration',         ex:'<!DOCTYPE html>'},
    {tag:'<html>',         desc:'Root element',              ex:'<html lang="en">'},
    {tag:'<head>',         desc:'Metadata container',        ex:'<head>...</head>'},
    {tag:'<body>',         desc:'Visible page content',      ex:'<body>...</body>'},
    {tag:'<title>',        desc:'Browser tab title',         ex:'<title>My Site</title>'},
    {tag:'<meta>',         desc:'Meta info',                 ex:'<meta charset="UTF-8">'},
    {tag:'<link>',         desc:'External CSS',              ex:'<link rel="stylesheet" href="s.css">'},
    {tag:'<script>',       desc:'JS code or file',           ex:'<script src="app.js"><\/script>'},
  ]},
  {group:'Text',tags:[
    {tag:'<h1>-<h6>',desc:'Headings 1-6',       ex:'<h2>Subheading</h2>'},
    {tag:'<p>',      desc:'Paragraph',           ex:'<p>Text.</p>'},
    {tag:'<span>',   desc:'Inline container',    ex:'<span class="red">word</span>'},
    {tag:'<strong>', desc:'Bold/important',      ex:'<strong>Important</strong>'},
    {tag:'<em>',     desc:'Italic/emphasis',     ex:'<em>Emphasis</em>'},
    {tag:'<br>',     desc:'Line break',          ex:'Line<br>Next'},
    {tag:'<hr>',     desc:'Horizontal divider',  ex:'<hr>'},
    {tag:'<code>',   desc:'Inline code',         ex:'<code>console.log()</code>'},
    {tag:'<pre>',    desc:'Preformatted text',   ex:'<pre>  spaces matter</pre>'},
    {tag:'<mark>',   desc:'Highlighted text',    ex:'<mark>Highlighted</mark>'},
  ]},
  {group:'Links & Media',tags:[
    {tag:'<a>',      desc:'Hyperlink',            ex:'<a href="/page" target="_blank">Text</a>'},
    {tag:'<img>',    desc:'Image',                ex:'<img src="pic.png" alt="...">'},
    {tag:'<video>',  desc:'Video player',         ex:'<video src="v.mp4" controls>'},
    {tag:'<audio>',  desc:'Audio player',         ex:'<audio src="s.mp3" controls>'},
    {tag:'<iframe>', desc:'Embedded frame',       ex:'<iframe src="url"></iframe>'},
    {tag:'<svg>',    desc:'Vector graphics',      ex:'<svg viewBox="0 0 100 100">...</svg>'},
  ]},
  {group:'Lists',tags:[
    {tag:'<ul>',desc:'Unordered list',   ex:'<ul><li>Item</li></ul>'},
    {tag:'<ol>',desc:'Ordered list',     ex:'<ol><li>First</li></ol>'},
    {tag:'<li>',desc:'List item',        ex:'<li>Item</li>'},
    {tag:'<dl>',desc:'Definition list',  ex:'<dl><dt>HTML</dt><dd>Markup</dd></dl>'},
  ]},
  {group:'Tables',tags:[
    {tag:'<table>',  desc:'Table',            ex:'<table>...</table>'},
    {tag:'<thead>',  desc:'Table header',     ex:'<thead><tr>...</tr></thead>'},
    {tag:'<tbody>',  desc:'Table body',       ex:'<tbody>...</tbody>'},
    {tag:'<tr>',     desc:'Table row',        ex:'<tr><td>A</td></tr>'},
    {tag:'<th>',     desc:'Header cell',      ex:'<th>Name</th>'},
    {tag:'<td>',     desc:'Data cell',        ex:'<td colspan="2">Ivan</td>'},
    {tag:'<caption>',desc:'Table caption',    ex:'<caption>Data</caption>'},
  ]},
  {group:'Forms',tags:[
    {tag:'<form>',    desc:'Form',             ex:'<form action="/" method="post">'},
    {tag:'<input>',   desc:'Input field',      ex:'<input type="email" name="e" required>'},
    {tag:'<textarea>',desc:'Multiline text',   ex:'<textarea rows="4"></textarea>'},
    {tag:'<button>',  desc:'Button',           ex:'<button type="submit">Send</button>'},
    {tag:'<select>',  desc:'Dropdown',         ex:'<select><option>A</option></select>'},
    {tag:'<label>',   desc:'Field label',      ex:'<label for="n">Name:</label>'},
    {tag:'<fieldset>',desc:'Field group',      ex:'<fieldset><legend>Group</legend></fieldset>'},
  ]},
  {group:'HTML5 Semantics',tags:[
    {tag:'<header>',  desc:'Page header',          ex:'<header><h1>Site</h1></header>'},
    {tag:'<nav>',     desc:'Navigation',           ex:'<nav><a href="/">Home</a></nav>'},
    {tag:'<main>',    desc:'Main content',         ex:'<main>...</main>'},
    {tag:'<section>', desc:'Thematic section',     ex:'<section id="about">...</section>'},
    {tag:'<article>', desc:'Standalone content',   ex:'<article>...</article>'},
    {tag:'<aside>',   desc:'Sidebar content',      ex:'<aside>Ad</aside>'},
    {tag:'<footer>',  desc:'Footer',               ex:'<footer>&copy; 2024</footer>'},
    {tag:'<figure>',  desc:'Illustration',         ex:'<figure><img><figcaption>Fig</figcaption></figure>'},
    {tag:'<details>', desc:'Disclosure widget',    ex:'<details><summary>More</summary>Text</details>'},
    {tag:'<dialog>',  desc:'Dialog window',        ex:'<dialog open>Content</dialog>'},
  ]},
];

const SNIPPETS = {
  header:'<header>\n  <nav>\n    <a href="/">Logo</a>\n  </nav>\n</header>',
  nav:'<nav>\n  <ul>\n    <li><a href="/">Home</a></li>\n    <li><a href="/about">About</a></li>\n  </ul>\n</nav>',
  section:'<section id="about">\n  <h2>Section Title</h2>\n  <p>Content here.</p>\n</section>',
  footer:'<footer>\n  <p>&copy; 2024 Company.</p>\n</footer>',
  form:'<form action="/" method="post">\n  <label for="name">Name:</label>\n  <input type="text" id="name" name="name">\n  <button type="submit">Submit</button>\n</form>',
  table:'<table>\n  <thead><tr><th>Name</th><th>Age</th></tr></thead>\n  <tbody><tr><td>Ivan</td><td>25</td></tr></tbody>\n</table>',
};

const TEMPLATES = {
  landing:'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Landing</title>\n  <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:sans-serif}.hero{min-height:100vh;background:linear-gradient(135deg,#667eea,#764ba2);display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff;text-align:center;padding:40px}h1{font-size:3rem;margin-bottom:16px}.btn{background:#fff;color:#764ba2;padding:14px 36px;border-radius:50px;font-weight:700;text-decoration:none;display:inline-block}</style>\n</head>\n<body>\n  <section class="hero">\n    <h1>Your Product</h1>\n    <p>Short tagline here</p>\n    <a href="#" class="btn">Get Started</a>\n  </section>\n</body>\n</html>',
  blog:'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Blog</title>\n  <style>body{font-family:Georgia,serif;max-width:700px;margin:0 auto;padding:40px 20px;color:#222}header{border-bottom:2px solid #333;padding-bottom:20px;margin-bottom:40px}article p{line-height:1.8;margin-bottom:16px}</style>\n</head>\n<body>\n  <header><h1>My Blog</h1></header>\n  <article>\n    <h2>Article Title</h2>\n    <p>First paragraph...</p>\n  </article>\n</body>\n</html>',
  form:'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Contact</title>\n  <style>body{display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f5f5f5;font-family:sans-serif}.card{background:#fff;padding:36px;border-radius:16px;box-shadow:0 4px 24px rgba(0,0,0,.1);width:400px}label{display:block;font-size:.85rem;margin-bottom:4px}input,textarea{width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;margin-bottom:16px;outline:none}button{width:100%;padding:12px;background:#764ba2;color:#fff;border:none;border-radius:8px;cursor:pointer}</style>\n</head>\n<body>\n  <div class="card">\n    <h2>Contact Us</h2>\n    <form>\n      <label>Name</label><input type="text">\n      <label>Email</label><input type="email">\n      <label>Message</label><textarea rows="4"></textarea>\n      <button type="submit">Send</button>\n    </form>\n  </div>\n</body>\n</html>',
  table:'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Table</title>\n  <style>body{font-family:sans-serif;padding:40px;background:#f5f5f5}table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.08)}thead{background:#764ba2;color:#fff}th,td{padding:14px 18px;text-align:left}tbody tr:nth-child(even){background:#f9f5ff}td{border-bottom:1px solid #eee}</style>\n</head>\n<body>\n  <table>\n    <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>\n    <tbody>\n      <tr><td>Ivan</td><td>ivan@mail.com</td><td>Admin</td></tr>\n      <tr><td>Anna</td><td>anna@mail.com</td><td>Editor</td></tr>\n    </tbody>\n  </table>\n</body>\n</html>',
};

const HTML_TAGS=['html','head','body','div','span','p','a','img','h1','h2','h3','h4','h5','h6','ul','ol','li','table','thead','tbody','tfoot','tr','th','td','form','input','button','textarea','select','option','label','nav','header','footer','main','section','article','aside','figure','figcaption','strong','em','code','pre','blockquote','br','hr','link','meta','script','style','title','caption','fieldset','legend','video','audio','iframe','canvas','svg','details','summary','dialog','mark','small','picture','source','datalist','progress'];

const ACHIVEMENTS=[
  {id:'first_flip',  label:'[★] First Card',    desc:'Flip a card',           xp:10},
  {id:'all_learned', label:'[★★] All Learned',  desc:'Learn all cards',       xp:100},
  {id:'exam_pass',   label:'[E] First Exam',     desc:'Complete an exam',      xp:30},
  {id:'exam_100',    label:'[E+] Perfectionist', desc:'100% on exam',          xp:80},
  {id:'exam_hard',   label:'[H] Hardcore',       desc:'Complete Hard exam',    xp:120},
  {id:'streak3',     label:'[~] 3 Day Streak',   desc:'3 days in a row',       xp:30},
  {id:'streak7',     label:'[~~] 7 Day Streak',  desc:'7 days in a row',       xp:70},
  {id:'code100',     label:'[P] 100 Lines',       desc:'Write 100 lines',       xp:50},
  {id:'search_used', label:'[S] Explorer',        desc:'Use cheatsheet search', xp:10},
  {id:'card_created',label:'[*] Card Creator',    desc:'Create signature card', xp:30},
];

const CSS_CARDS=[
  {name:'fadeIn',      cat:'css', code:'@keyframes fadeIn{\n  from{opacity:0;transform:translateY(20px)}\n  to{opacity:1;transform:translateY(0)}\n}\n.fade-in{animation:fadeIn .5s ease forwards}'},
  {name:'pulse',       cat:'css', code:'@keyframes pulse{\n  0%,100%{transform:scale(1)}\n  50%{transform:scale(1.05)}\n}\n.pulse{animation:pulse 2s ease-in-out infinite}'},
  {name:'slideLeft',   cat:'css', code:'@keyframes slideLeft{\n  from{opacity:0;transform:translateX(-40px)}\n  to{opacity:1;transform:translateX(0)}\n}\n.slide-left{animation:slideLeft .4s ease forwards}'},
  {name:'bounce',      cat:'css', code:'@keyframes bounce{\n  0%,100%{transform:translateY(0)}\n  50%{transform:translateY(-12px)}\n}\n.bounce{animation:bounce .6s ease infinite}'},
  {name:'spin',        cat:'css', code:'@keyframes spin{\n  to{transform:rotate(360deg)}\n}\n.spin{animation:spin 1s linear infinite}'},
  {name:'shake',       cat:'css', code:'@keyframes shake{\n  0%,100%{transform:translateX(0)}\n  25%{transform:translateX(-8px)}\n  75%{transform:translateX(8px)}\n}\n.shake{animation:shake .4s ease}'},
  {name:'glow',        cat:'css', code:'@keyframes glow{\n  0%,100%{box-shadow:0 0 5px rgba(139,92,246,.3)}\n  50%{box-shadow:0 0 20px rgba(139,92,246,.8)}\n}\n.glow{animation:glow 2s ease-in-out infinite}'},
  {name:'float',       cat:'css', code:'@keyframes float{\n  0%,100%{transform:translateY(0)}\n  50%{transform:translateY(-8px)}\n}\n.float{animation:float 3s ease-in-out infinite}'},
  {name:'typewriter',  cat:'css', code:'.typewriter{\n  overflow:hidden;\n  white-space:nowrap;\n  border-right:2px solid;\n  animation:typing 3s steps(30) forwards;\n}\n@keyframes typing{from{width:0}to{width:100%}}'},
  {name:'ripple',      cat:'css', code:'.ripple{position:relative;overflow:hidden}\n.ripple::after{content:"";position:absolute;border-radius:50%;width:100px;height:100px;background:rgba(255,255,255,.3);transform:scale(0);animation:ripple .6s linear}\n@keyframes ripple{to{transform:scale(4);opacity:0}}'},
  {name:'display:flex', cat:'flex',code:'.container {\n  display: flex;\n  gap: 16px;\n}'},
  {name:'align-items',  cat:'flex',code:'.center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}'},
  {name:'flex-wrap',    cat:'flex',code:'.wrap {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}'},
  {name:'flex: 1',      cat:'flex',code:'.sidebar { width: 240px; }\n.main { flex: 1; }'},
  {name:'display:grid', cat:'flex',code:'.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}'},
  {name:'grid auto-fill',cat:'flex',code:'.responsive {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n  gap: 16px;\n}'},
  {name:'place-items',  cat:'flex',code:'.centered {\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n}'},
  {name:'gap',          cat:'flex',code:'.spaced {\n  display: flex;\n  gap: 24px;\n}'},
  {name:'grid-areas',   cat:'flex',code:'.layout {\n  display: grid;\n  grid-template-areas: "header header" "sidebar main" "footer footer";\n}\nheader { grid-area: header; }'},
];

const JS_SNIPPETS=[
  {name:'querySelector',   code:'const el = document.querySelector(".box");\nconst all = document.querySelectorAll("li");'},
  {name:'addEventListener', code:'el.addEventListener("click", function(e) {\n  console.log("Clicked!", e.target);\n});'},
  {name:'fetch API',        code:'fetch("/api/data")\n  .then(function(res){ return res.json(); })\n  .then(function(data){ console.log(data); });'},
  {name:'arrow function',   code:'const add = (a, b) => a + b;\nconst double = n => n * 2;'},
  {name:'array methods',    code:'const nums = [1,2,3,4,5];\nnums.filter(n => n > 2);\nnums.map(n => n * 2);\nnums.reduce((a,b) => a+b, 0);'},
  {name:'destructuring',    code:'const {name, age} = user;\nconst [first, ...rest] = array;'},
  {name:'async/await',      code:'async function getData() {\n  try {\n    const res = await fetch("/api");\n    return await res.json();\n  } catch(err) { console.error(err); }\n}'},
  {name:'localStorage',     code:'localStorage.setItem("key", JSON.stringify(data));\nconst saved = JSON.parse(localStorage.getItem("key") || "null");'},
  {name:'spread operator',  code:'const b = [...a, 4, 5];\nconst obj2 = {...user, role: "admin"};'},
  {name:'template literal', code:'const name = "World";\nconsole.log(`Hello, ${name}!`);'},
];

const TASKS=[
  {id:'t1',diff:'easy',  title:'Hello World',      xp:10,desc:'Write &lt;h1&gt; with text and &lt;p&gt; with text.',                                              check:function(c){return /<h1[^>]*>/.test(c)&&/<\/h1>/i.test(c)&&/<p[^>]*>/.test(c);}},
  {id:'t2',diff:'easy',  title:'Link and Image',   xp:15,desc:'Add &lt;a href&gt; and &lt;img alt&gt;.',                                                          check:function(c){return /<a[^>]+href/i.test(c)&&/<img[^>]+alt/i.test(c);}},
  {id:'t3',diff:'easy',  title:'List of 3 items',  xp:15,desc:'Create &lt;ul&gt; or &lt;ol&gt; with 3+ &lt;li&gt;.',                                              check:function(c){var m=c.match(/<li[^>]*>/gi);return !!(m&&m.length>=3);}},
  {id:'t4',diff:'medium',title:'Table 2x2',         xp:25,desc:'&lt;table&gt; with 2 rows &lt;tr&gt; and 2 cells &lt;td&gt; each.',                              check:function(c){var tr=c.match(/<tr[^>]*>/gi),td=c.match(/<td[^>]*>/gi);return !!(tr&&tr.length>=2&&td&&td.length>=4);}},
  {id:'t5',diff:'medium',title:'Form with inputs',  xp:25,desc:'&lt;form&gt; with 3 &lt;input&gt; and a button.',                                                check:function(c){var inp=c.match(/<input[^>]*>/gi);return !!(/<form/i.test(c)&&inp&&inp.length>=3&&/<button/i.test(c));}},
  {id:'t6',diff:'medium',title:'Semantic layout',   xp:30,desc:'Use &lt;header&gt; &lt;main&gt; &lt;section&gt; &lt;footer&gt;.',                                check:function(c){return !!(/<header/i.test(c)&&/<main/i.test(c)&&/<section/i.test(c)&&/<footer/i.test(c));}},
  {id:'t7',diff:'hard',  title:'Nav with 4 links',  xp:35,desc:'&lt;nav&gt; with &lt;ul&gt; containing 4 &lt;li&gt; each with &lt;a&gt;.',                      check:function(c){var a=c.match(/<a[^>]+href/gi);return !!(/<nav/i.test(c)&&a&&a.length>=4);}},
  {id:'t8',diff:'hard',  title:'Full HTML5 page',   xp:50,desc:'&lt;html&gt; &lt;head&gt; &lt;title&gt; &lt;body&gt; semantic tags and &lt;form&gt;.',           check:function(c){return !!(/<html/i.test(c)&&/<head/i.test(c)&&/<title/i.test(c)&&/<body/i.test(c)&&/<form/i.test(c));}},
  {id:'t9',diff:'hard',  title:'Meta tags',         xp:20,desc:'&lt;meta charset&gt; and &lt;meta name="viewport"&gt;.',                                         check:function(c){return !!(/<meta[^>]+charset/i.test(c)&&/<meta[^>]+viewport/i.test(c));}},
  {id:'t10',diff:'medium',title:'Figure + caption', xp:20,desc:'&lt;figure&gt; with &lt;img&gt; and &lt;figcaption&gt;.',                                        check:function(c){return !!(/<figure/i.test(c)&&/<img/i.test(c)&&/<figcaption/i.test(c));}}
];

// ═══ STATE ═══
var mode='code', theme='dark';
var xp=parseInt(localStorage.getItem('htXP')||'0');
var streak=parseInt(localStorage.getItem('htStreak')||'0');
var lastVisit=localStorage.getItem('htLastVisit')||'';
var totalLinesWritten=parseInt(localStorage.getItem('htLines')||'0');
var mCoins=parseInt(localStorage.getItem('htCoins')||'0');
var activeTheme=localStorage.getItem('htActiveTheme')||'dark';
var learnedCards=JSON.parse(localStorage.getItem('htLearned')||'[]');
var errorTags=JSON.parse(localStorage.getItem('htErrors')||'[]');
var unlockedAchievements=JSON.parse(localStorage.getItem('htAchiev')||'[]');
var completedTasks=JSON.parse(localStorage.getItem('htTasks')||'[]');
var userProfile=JSON.parse(localStorage.getItem('htProfile')||'{"nickname":"Coder","status":"Learning HTML","banner":"gradient","avatar":"default","frame":"none"}');
var signatureCard=JSON.parse(localStorage.getItem('htSigCard')||'null');
var sessionMinutes=0;
var examIdx=0,examScore=0,examDiff='easy',examQuestions=[];
var examTimerInterval=null,examTimeLeft=0,useExamTimer=false;
var liveMode=false;
var SAVE_SLOTS=3;
var _kioskWelcomeSeen=false;
var SECTIONS=JSON.parse(localStorage.getItem('htSections')||'null')||[
  {id:'cards',label:'Cards',     icon:'[C]',visible:true},
  {id:'exam', label:'Exam',      icon:'[E]',visible:true},
  {id:'practice',label:'Practice',icon:'[P]',visible:true},
  {id:'cheat',label:'Cheatsheet',icon:'[S]',visible:true},
];
var carouselIdx=0;
var currentOverlay=null;
// ═══ INIT ═══
document.addEventListener('DOMContentLoaded', function() {
  checkStreak();
  applyActiveTheme(activeTheme);
  buildCards();
  buildCheat();
  buildExam();
  initEditor();
  renderErrors();
  updateHeaderStats();
  startSessionTimer();
  initCarousel();
  var sc=localStorage.getItem('htEditorScheme');
  if(sc){var schemes={default:{tag:'#60a5fa',attr:'#4ade80',val:'#fb923c'},monokai:{tag:'#f92672',attr:'#a6e22e',val:'#e6db74'},dracula:{tag:'#ff79c6',attr:'#50fa7b',val:'#f1fa8c'},nord:{tag:'#81a1c1',attr:'#a3be8c',val:'#ebcb8b'}};if(schemes[sc])applyEditorScheme(sc,schemes[sc]);}
  if(localStorage.getItem('htWelcomeSeen')){var ws=document.getElementById('welcomeScreen');if(ws)ws.style.display='none';}
});

function startApp(){
  var ws=document.getElementById('welcomeScreen');
  ws.classList.add('hiding');
  setTimeout(function(){ws.style.display='none';},500);
  localStorage.setItem('htWelcomeSeen','1');
}

// ═══ STREAK / XP / COINS ═══
function checkStreak(){
  var today=new Date().toDateString();
  if(lastVisit===today)return;
  var yesterday=new Date(Date.now()-86400000).toDateString();
  if(lastVisit===yesterday)streak++;
  else if(lastVisit!=='')streak=1;
  else streak=1;
  localStorage.setItem('htStreak',streak);
  localStorage.setItem('htLastVisit',today);
  addCoins(1,'Daily login');
  if(streak>=3)unlockAchievement('streak3');
  if(streak>=7)unlockAchievement('streak7');
}
function addXP(n,r){xp+=n;localStorage.setItem('htXP',xp);updateHeaderStats();showToast('+'+n+' XP — '+r,'xp');}
function getLevel(){
  if(xp<50)return{lv:1,name:'Beginner',next:50};
  if(xp<150)return{lv:2,name:'Student',next:150};
  if(xp<300)return{lv:3,name:'Junior',next:300};
  if(xp<500)return{lv:4,name:'Middle',next:500};
  if(xp<800)return{lv:5,name:'Senior',next:800};
  return{lv:6,name:'Architect',next:9999};
}
function addCoins(n,r){mCoins+=n;localStorage.setItem('htCoins',mCoins);updateHeaderStats();showToast('+'+n+' M-COIN — '+r,'xp');}
function updateHeaderStats(){
  var lvl=getLevel();
  var el=document.getElementById('headerXP');
  if(el)el.textContent='[★] '+xp+' XP · Lv.'+lvl.lv;
  var ne=document.getElementById('headerNick');
  if(ne&&userProfile)ne.textContent=userProfile.nickname||'mohitovski codes';
}
function unlockAchievement(id){
  if(unlockedAchievements.includes(id))return;
  var a=ACHIVEMENTS.find(function(x){return x.id===id;});
  if(!a)return;
  unlockedAchievements.push(id);
  localStorage.setItem('htAchiev',JSON.stringify(unlockedAchievements));
  addXP(a.xp,a.label);
  addCoins(5,'Achievement: '+a.label);
}
function startSessionTimer(){setInterval(function(){sessionMinutes++;if(sessionMinutes%10===0)addCoins(1,'10 min online');},60000);}

// ═══ THEME ═══
function applyActiveTheme(t){
  activeTheme=t;
  localStorage.setItem('htActiveTheme',t);
  document.documentElement.setAttribute('data-theme',t==='dark'?'dark':t);
  var layer=document.getElementById('themeBgLayer');
  if(layer)layer.innerHTML='';
  document.querySelectorAll('.petal,.star,.cyber-grid').forEach(function(el){el.remove();});
  buildThemeBgLayer(t);
  var mp=document.getElementById('mParticles');
  if(mp){mp.innerHTML='';buildMParticles(t);}
}
function buildThemeBgLayer(t){
  var layer=document.getElementById('themeBgLayer');
  if(!layer)return;
  if(t==='sakura'){
    for(var i=0;i<20;i++){
      var p=document.createElement('div');p.className='petal';
      var c=['#ff8fb0','#ffb3cb','#ff6090','#ffd6e8'][Math.floor(Math.random()*4)];
      p.innerHTML='<svg width="12" height="12" viewBox="0 0 7 7"><rect x="2" y="0" width="3" height="1" fill="'+c+'"/><rect x="1" y="1" width="5" height="2" fill="'+c+'"/><rect x="0" y="2" width="7" height="3" fill="'+c+'"/><rect x="1" y="5" width="5" height="1" fill="'+c+'"/><rect x="2" y="6" width="3" height="1" fill="'+c+'"/></svg>';
      p.style.cssText='left:'+(Math.random()*100)+'%;animation-duration:'+(5+Math.random()*7)+'s;animation-delay:'+(Math.random()*10)+'s;top:-20px';
      layer.appendChild(p);
    }
  } else if(t==='space'){
    for(var i=0;i<80;i++){
      var s=document.createElement('div');s.className='star';
      var sz=Math.random()<.2?6:3;
      var sc2=['#fff','#c0d8ff','#80b0ff'][Math.floor(Math.random()*3)];
      s.innerHTML='<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 '+sz+' '+sz+'"><rect x="'+(sz/2-.5)+'" y="0" width="1" height="'+sz+'" fill="'+sc2+'"/><rect x="0" y="'+(sz/2-.5)+'" width="'+sz+'" height="1" fill="'+sc2+'"/></svg>';
      s.style.cssText='position:fixed;pointer-events:none;z-index:0;left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;animation-duration:'+(2+Math.random()*4)+'s;animation-delay:'+(Math.random()*5)+'s;opacity:0';
      layer.appendChild(s);
    }
  } else if(t==='cyber'){
    var g=document.createElement('div');g.className='cyber-grid';layer.appendChild(g);
  }
}
function buildMParticles(t){
  var wrap=document.getElementById('mParticles');
  if(!wrap)return;
  var c={dark:'rgba(139,92,246,.5)',sakura:'rgba(255,150,190,.7)',space:'rgba(100,160,255,.6)',cyber:'rgba(0,255,170,.5)',light:'rgba(124,58,237,.4)'};
  var color=c[t]||c.dark;
  for(var i=0;i<12;i++){
    var p=document.createElement('div');p.className='m-particle';
    var angle=(i/12)*Math.PI*2,dist=50+Math.random()*30;
    p.style.cssText='width:'+(3+Math.random()*5)+'px;height:'+(3+Math.random()*5)+'px;left:calc(50% + '+(Math.random()*20-10)+'px);top:calc(50% + '+(Math.random()*20-10)+'px);--tx:'+(Math.cos(angle)*dist)+'px;--ty:'+(Math.sin(angle)*dist)+'px;background:'+color+';animation-duration:'+(1.5+Math.random()*2.5)+'s;animation-delay:'+(Math.random()*2)+'s';
    wrap.appendChild(p);
  }
}

// ═══ CAROUSEL ═══
function saveSections(){localStorage.setItem('htSections',JSON.stringify(SECTIONS));}
function getVisibleSections(){return SECTIONS.filter(function(s){return s.visible;});}
function initCarousel(){
  var track=document.getElementById('carouselTrack');
  if(!track)return;
  var w=window.innerWidth||375;
  ['cards','exam','practice','cheat'].forEach(function(id){
    var p=document.getElementById('slide-'+id);
    if(p)p.style.display='none';
  });
  var vis=getVisibleSections();
  vis.forEach(function(sec,i){
    var p=document.getElementById('slide-'+sec.id);
    if(p){p.style.display='';p.style.order=i;p.style.width=w+'px';}
  });
  renderDots();goToSlide(carouselIdx,false);
  var startX=0,moved=false;
  track.addEventListener('touchstart',function(e){startX=e.touches[0].clientX;moved=false;},{passive:true});
  track.addEventListener('touchmove',function(e){if(Math.abs(e.touches[0].clientX-startX)>8)moved=true;},{passive:true});
  track.addEventListener('touchend',function(e){
    if(!moved)return;
    var diff=e.changedTouches[0].clientX-startX,vis2=getVisibleSections();
    if(diff<-50&&carouselIdx<vis2.length-1)goToSlide(carouselIdx+1);
    else if(diff>50&&carouselIdx>0)goToSlide(carouselIdx-1);
  });
}
function goToSlide(idx,animate){
  var vis=getVisibleSections();
  if(idx<0||idx>=vis.length)return;
  carouselIdx=idx;
  var track=document.getElementById('carouselTrack');
  if(!track)return;
  var w=window.innerWidth||375;
  // Re-apply order and visibility every time
  ['cards','exam','practice','cheat'].forEach(function(id){
    var p=document.getElementById('slide-'+id);
    if(p)p.style.display='none';
  });
  vis.forEach(function(sec,i){
    var p=document.getElementById('slide-'+sec.id);
    if(p){p.style.display='';p.style.order=i;p.style.width=w+'px';p.style.minWidth=w+'px';p.style.flexShrink='0';}
  });
  track.style.width=(vis.length*w)+'px';
  track.style.transition=animate===false?'none':'transform .35s cubic-bezier(.4,0,.2,1)';
  track.style.transform='translateX(-'+(idx*w)+'px)';
  renderDots();updateCarouselTitle();
}
function renderDots(){
  var el=document.getElementById('carouselDots'),vis=getVisibleSections();
  if(!el)return;
  el.innerHTML='';
  vis.forEach(function(sec,i){
    var d=document.createElement('div');
    d.className='carousel-dot'+(i===carouselIdx?' active':'');
    d.onclick=function(){goToSlide(i);};
    el.appendChild(d);
  });
}
function updateCarouselTitle(){
  var el=document.getElementById('carouselTitle'),vis=getVisibleSections();
  if(el&&vis[carouselIdx])el.textContent=vis[carouselIdx].label;
}
function openCarouselHome(){closeOverlay();goToSlide(0);}
window.addEventListener('resize',function(){
  var w=window.innerWidth,track=document.getElementById('carouselTrack');
  if(!track)return;
  track.querySelectorAll('.slide').forEach(function(p){p.style.width=w+'px';});
  goToSlide(carouselIdx,false);
});

// ═══ BURGER ═══
var burgerDragSrc=null;
function openBurger(){renderBurgerList();document.getElementById('burgerBackdrop').classList.add('open');document.getElementById('burgerPanel').classList.add('open');}
function closeBurger(){document.getElementById('burgerBackdrop').classList.remove('open');document.getElementById('burgerPanel').classList.remove('open');}
function renderBurgerList(){
  var list=document.getElementById('burgerList');if(!list)return;
  list.innerHTML='';
  SECTIONS.forEach(function(sec,idx){
    var item=document.createElement('div');item.className='burger-item';item.draggable=true;
    item.innerHTML='<span class="burger-handle">⠿</span><span style="font-family:var(--mono);font-size:.75rem;color:var(--cyan);min-width:28px">'+sec.icon+'</span><span class="burger-label">'+sec.label+'</span><button class="burger-eye '+(sec.visible?'on':'off')+'" onclick="toggleSectionVisible('+idx+',this)">'+(sec.visible?'[●]':'[○]')+'</button>';
    item.addEventListener('dragstart',function(){burgerDragSrc=idx;setTimeout(function(){item.classList.add('dragging');},0);});
    item.addEventListener('dragend',function(){item.classList.remove('dragging');});
    item.addEventListener('dragover',function(e){e.preventDefault();list.querySelectorAll('.burger-item').forEach(function(b){b.classList.remove('drag-over');});item.classList.add('drag-over');});
    item.addEventListener('drop',function(e){
      e.preventDefault();item.classList.remove('drag-over');
      if(burgerDragSrc===null||burgerDragSrc===idx)return;
      var m=SECTIONS.splice(burgerDragSrc,1)[0];SECTIONS.splice(idx,0,m);
      saveSections();initCarousel();renderBurgerList();burgerDragSrc=null;
    });
    var ty=0;
    item.addEventListener('touchstart',function(e){ty=e.touches[0].clientY;},{passive:true});
    item.addEventListener('touchend',function(e){
      var diff=e.changedTouches[0].clientY-ty;
      if(Math.abs(diff)>40){var dir=diff>0?1:-1,ni=Math.max(0,Math.min(SECTIONS.length-1,idx+dir));if(ni!==idx){var mv=SECTIONS.splice(idx,1)[0];SECTIONS.splice(ni,0,mv);saveSections();initCarousel();renderBurgerList();}}
    },{passive:true});
    list.appendChild(item);
  });
}
function toggleSectionVisible(idx,btn){
  SECTIONS[idx].visible=!SECTIONS[idx].visible;saveSections();
  var vis=getVisibleSections();if(carouselIdx>=vis.length)carouselIdx=Math.max(0,vis.length-1);
  initCarousel();renderBurgerList();
  btn.textContent=SECTIONS[idx].visible?'[●]':'[○]';btn.className='burger-eye '+(SECTIONS[idx].visible?'on':'off');
}
function resetSectionOrder(){
  SECTIONS=[{id:'cards',label:'Cards',icon:'[C]',visible:true},{id:'exam',label:'Exam',icon:'[E]',visible:true},{id:'practice',label:'Practice',icon:'[P]',visible:true},{id:'cheat',label:'Cheatsheet',icon:'[S]',visible:true}];
  carouselIdx=0;saveSections();initCarousel();renderBurgerList();showToast('Order reset','success');
}

// ═══ OVERLAY ═══
function openOverlay(id,cat){
  currentOverlay=id;
  var body=document.getElementById('ovBody');body.innerHTML='';
  var wrap=document.createElement('div');wrap.id=id+'Content';body.appendChild(wrap);
  var titles={cards:'[C] Cards',exam:'[E] Exam',cheat:'[S] Cheatsheet',practice:'[P] Practice',profile:'[@] Profile',kiosk:'[K] Kiosk',css_cards:'[A] Special Cards',dashboard:'[M] Dashboard'};
  document.getElementById('ovTitle').textContent=titles[id]||id;
  document.getElementById('ovBackdrop').classList.add('open');
  var win=document.getElementById('ovWin');win.classList.remove('closing');win.classList.add('open');
  setupOvClose();
  document.querySelectorAll('.bnav-btn').forEach(function(b){b.classList.remove('active');});
  if(id==='profile'){var pb=document.getElementById('bnavProfile');if(pb)pb.classList.add('active');}
  if(id==='kiosk'){var kb=document.getElementById('bnavKiosk');if(kb)kb.classList.add('active');}
  if(id==='cards')initOvCards(wrap,cat);
  else if(id==='exam')initOvExam(wrap);
  else if(id==='cheat')initOvCheat(wrap);
  else if(id==='practice')initOvPractice(wrap);
  else if(id==='profile')initOvProfile(wrap);
  else if(id==='kiosk')initOvKiosk(wrap);
  else if(id==='css_cards')initOvCards(wrap,cat||'css');
  else if(id==='dashboard')initOvDashboard(wrap);
}
function closeOverlay(){
  var win=document.getElementById('ovWin');
  win.classList.add('closing');win.classList.remove('open');
  document.getElementById('ovBackdrop').classList.remove('open');
  setTimeout(function(){win.classList.remove('closing');currentOverlay=null;},350);
}
function setupOvClose(){
  var old=document.getElementById('ovClose');
  var btn=old.cloneNode(true);old.parentNode.replaceChild(btn,old);
  var pt=null;
  function onS(e){e.preventDefault();btn.classList.add('holding');var r=btn.querySelector('.ov-close-ring');if(r){r.style.animation='none';r.getBoundingClientRect();r.style.animation='';}pt=setTimeout(closeOverlay,800);}
  function onE(){btn.classList.remove('holding');var r=btn.querySelector('.ov-close-ring');if(r)r.style.animation='none';clearTimeout(pt);}
  btn.addEventListener('mousedown',onS);btn.addEventListener('mouseup',onE);btn.addEventListener('mouseleave',onE);
  btn.addEventListener('touchstart',onS);btn.addEventListener('touchend',onE);btn.addEventListener('touchcancel',onE);
}

// ═══ CARDS OVERLAY ═══
function initOvCards(el,cat){
  cat=cat||'html';
  el.innerHTML='<div class="sec-title">Special Cards</div><div class="sec-sub">HTML · CSS · Flex/Grid · JavaScript</div><div class="cards-filter-bar" id="ovCF"></div><div class="cards-progress" id="ovCP"></div><div class="cards-grid" id="ovCG"></div>';
  var fb=el.querySelector('#ovCF');
  [{id:'html',l:'[H] HTML'},{id:'css',l:'[A] CSS'},{id:'flex',l:'[F] Flex'},{id:'js',l:'[J] JS'}].forEach(function(c){
    var btn=document.createElement('button');btn.className='filter-btn'+(c.id===cat?' active':'');btn.textContent=c.l;
    btn.onclick=function(){fb.querySelectorAll('.filter-btn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');renderOvCards(el,c.id);};
    fb.appendChild(btn);
  });
  renderOvCards(el,cat);
}
function renderOvCards(el,cat){
  var grid=el.querySelector('#ovCG'),prog=el.querySelector('#ovCP');if(!grid)return;
  grid.innerHTML='';
  if(cat==='html'){
    if(prog)prog.textContent='['+learnedCards.length+'/'+CARDS.length+'] learned';
    CARDS.forEach(function(c){
      var ri=CARDS.indexOf(c),learned=learnedCards.includes(ri);
      var card=document.createElement('div');card.className='flip-card'+(learned?' learned':'');
      card.innerHTML='<div class="flip-card-inner"><div class="flip-front"><div class="tag-display">'+esc(c.tag)+'</div><div class="tag-cat">'+c.cat+'</div><div class="tag-desc">'+c.desc+'</div></div><div class="flip-back"><div class="back-code">'+esc(c.code)+'</div><div class="card-btns"><button class="copy-btn">[c] Copy</button><button class="learn-btn'+(learned?' done':'')+'">'+( learned?'[v]':'Learn')+'</button></div></div></div>';
      card.onclick=function(){card.classList.toggle('flipped');unlockAchievement('first_flip');};
      card.querySelector('.copy-btn').onclick=function(e){e.stopPropagation();navigator.clipboard.writeText(c.code).then(function(){showToast('Copied!','success');});};
      card.querySelector('.learn-btn').onclick=function(e){
        e.stopPropagation();
        if(learnedCards.includes(ri))learnedCards=learnedCards.filter(function(x){return x!==ri;});
        else{learnedCards.push(ri);addXP(5,'Card learned');addCoins(2,'Card learned');}
        localStorage.setItem('htLearned',JSON.stringify(learnedCards));
        if(learnedCards.length===CARDS.length)unlockAchievement('all_learned');
        initOvCards(el,cat);
      };
      grid.appendChild(card);
    });
  } else if(cat==='js'){
    if(prog)prog.textContent='';
    JS_SNIPPETS.forEach(function(c){
      var card=document.createElement('div');card.className='flip-card';
      card.innerHTML='<div class="flip-card-inner"><div class="flip-front"><div class="tag-display" style="font-size:.8rem;color:#f7df1e">'+esc(c.name)+'</div><div class="tag-desc">JavaScript</div></div><div class="flip-back" style="border-color:rgba(247,223,30,.4)"><div class="back-code" style="font-size:.6rem">'+esc(c.code)+'</div><button class="copy-btn">[c] Copy</button></div></div>';
      card.onclick=function(){card.classList.toggle('flipped');};
      card.querySelector('.copy-btn').onclick=function(e){e.stopPropagation();navigator.clipboard.writeText(c.code).then(function(){showToast('Copied!','success');});};
      grid.appendChild(card);
    });
  } else {
    if(prog)prog.textContent='';
    CSS_CARDS.filter(function(c){return c.cat===cat;}).forEach(function(c){
      var card=document.createElement('div');card.className='flip-card';
      card.innerHTML='<div class="flip-card-inner"><div class="flip-front"><div class="tag-display" style="font-size:.8rem">'+esc(c.name)+'</div><div class="tag-desc">'+(cat==='css'?'Animation':'Flex/Grid')+'</div></div><div class="flip-back"><div class="back-code" style="font-size:.6rem">'+esc(c.code)+'</div><button class="copy-btn">[c] Copy</button></div></div>';
      card.onclick=function(){card.classList.toggle('flipped');};
      card.querySelector('.copy-btn').onclick=function(e){e.stopPropagation();navigator.clipboard.writeText(c.code).then(function(){showToast('Copied!','success');});};
      grid.appendChild(card);
    });
  }
}

// ═══ EXAM OVERLAY ═══
function initOvExam(el){
  examIdx=0;examScore=0;
  var pool=examDiff==='hard'?ALL_EXAM_Q:examDiff==='medium'?ALL_EXAM_Q.filter(function(q){return q.diff!=='hard';}):ALL_EXAM_Q.filter(function(q){return q.diff==='easy';});
  examQuestions=pool.slice().sort(function(){return Math.random()-.5;}).slice(0,10);
  el.innerHTML='<div class="exam-header"><div class="diff-btn'+(examDiff==='easy'?' active':'')+'" onclick="setOvExamDiff(\'easy\',this)">Easy</div><div class="diff-btn'+(examDiff==='medium'?' active':'')+'" onclick="setOvExamDiff(\'medium\',this)">Medium</div><div class="diff-btn'+(examDiff==='hard'?' active':'')+'" onclick="setOvExamDiff(\'hard\',this)">Hard</div><label class="exam-timer-check"><input type="checkbox" '+(useExamTimer?'checked':'')+' onchange="useExamTimer=this.checked"> Timer</label></div><div id="ovEQ"></div>';
  renderOvExamQ();
}
function setOvExamDiff(d,btn){
  examDiff=d;document.querySelectorAll('.diff-btn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');
  var el=document.getElementById('examContent');if(el)initOvExam(el);
}
function renderOvExamQ(){
  var area=document.getElementById('ovEQ');if(!area)return;
  if(examIdx>=examQuestions.length){
    var pct=Math.round(examScore/examQuestions.length*100),xpE=Math.round(pct/10)*5;
    var rank=pct>=90?{l:'[1] Expert',c:'#ca8a04'}:pct>=70?{l:'[2] Good',c:'#7c8db0'}:pct>=50?{l:'[3] OK',c:'#c2410c'}:{l:'[~] Study',c:'var(--red)'};
    unlockAchievement('exam_pass');if(pct===100)unlockAchievement('exam_100');if(examDiff==='hard')unlockAchievement('exam_hard');
    addXP(xpE,'Exam '+pct+'%');addCoins(5,'Exam passed');
    area.innerHTML='<div class="exam-result"><div class="result-score">'+pct+'%</div><div class="result-label">'+examScore+'/'+examQuestions.length+'</div><div class="result-rank" style="color:'+rank.c+';border:1px solid '+rank.c+';background:'+rank.c+'22">'+rank.l+'</div><div class="result-xp">+'+xpE+' XP</div><button class="btn-primary" onclick="var e=document.getElementById(\'examContent\');if(e)initOvExam(e)">[↺] Again</button></div>';
    return;
  }
  var q=examQuestions[examIdx],pct2=(examIdx/examQuestions.length*100).toFixed(0),oh='';
  q.opts.forEach(function(o,i){oh+='<button class="option-btn" onclick="answerOvExam('+i+',this)">'+o+'</button>';});
  area.innerHTML='<div class="exam-card"><div class="exam-progress"><div class="progress-bar"><div class="progress-fill" style="width:'+pct2+'%"></div></div><span class="progress-text">'+(examIdx+1)+'/'+examQuestions.length+'</span></div>'+(useExamTimer?'<div class="exam-timer-bar"><div class="exam-timer-fill" id="ovETF"></div></div>':'')+'<div class="exam-question">'+q.q+'</div><div class="exam-tag">'+esc(q.tag)+'</div><div class="exam-options">'+oh+'</div></div>';
  if(useExamTimer){clearInterval(examTimerInterval);examTimeLeft=15;function tf(){var e=document.getElementById('ovETF');if(e)e.style.width=(examTimeLeft/15*100)+'%';}tf();examTimerInterval=setInterval(function(){examTimeLeft--;tf();if(examTimeLeft<=0){clearInterval(examTimerInterval);var opts=area.querySelectorAll('.option-btn');opts.forEach(function(b){b.disabled=true;});if(opts[q.ans])opts[q.ans].classList.add('correct');addErrTag(q.tag);setTimeout(function(){examIdx++;renderOvExamQ();},800);}},1000);}
}
function answerOvExam(idx,btn){
  clearInterval(examTimerInterval);
  var q=examQuestions[examIdx],opts=document.querySelectorAll('#ovEQ .option-btn');
  opts.forEach(function(b){b.disabled=true;});
  if(idx===q.ans){btn.classList.add('correct');examScore++;}
  else{btn.classList.add('wrong');opts[q.ans].classList.add('correct');addErrTag(q.tag);}
  setTimeout(function(){examIdx++;renderOvExamQ();},900);
}
function addErrTag(tag){if(!errorTags.includes(tag)){errorTags.push(tag);localStorage.setItem('htErrors',JSON.stringify(errorTags));renderErrors();}}
function clearErrors(){errorTags=[];localStorage.setItem('htErrors','[]');renderErrors();}
function renderErrors(){var el=document.getElementById('errorTagList');if(!el)return;el.innerHTML=errorTags.length?errorTags.map(function(t){return '<span class="error-tag-chip">'+esc(t)+'</span>';}).join(''):'<span class="empty-errors">No mistakes yet</span>';}

// ═══ CHEAT OVERLAY ═══
function initOvCheat(el){
  el.innerHTML='<div class="cheat-header"><div><div class="sec-title">Cheatsheet</div></div><div style="display:flex;gap:8px"><input class="cheat-search" id="ovCS" placeholder="Search..." oninput="searchCheat(this.value)"><button class="export-btn" onclick="window.print()">↓ PDF</button></div></div><div id="cheatContent"></div>';
  buildCheatIn(el.querySelector('#cheatContent'));
}
function buildCheatIn(el){
  if(!el)return;
  el.innerHTML=CHEAT.map(function(g){
    return '<div class="cheat-group"><div class="group-title">'+g.group+'</div><table class="cheat-table"><thead><tr><th>Tag</th><th>Description</th><th>Example</th></tr></thead><tbody>'+g.tags.map(function(t){return '<tr class="cheat-row" data-tag="'+t.tag.toLowerCase()+'"><td class="tag-cell">'+esc(t.tag)+'</td><td class="desc-cell">'+t.desc+'</td><td class="example-cell">'+esc(t.ex)+'</td></tr>';}).join('')+'</tbody></table></div>';
  }).join('');
}
function buildCheat(){var el=document.getElementById('cheatContent');if(el)buildCheatIn(el);}
function searchCheat(q){
  unlockAchievement('search_used');
  var val=q.toLowerCase();
  var cont=document.getElementById('cheatContent');if(!cont)return;
  cont.querySelectorAll('.cheat-row').forEach(function(r){var t=r.dataset.tag||'',d=r.querySelector('.desc-cell')?.textContent.toLowerCase()||'';r.classList.toggle('hidden',!!val&&!t.includes(val)&&!d.includes(val));});
  cont.querySelectorAll('.cheat-group').forEach(function(g){var v=[...g.querySelectorAll('.cheat-row')].some(function(r){return !r.classList.contains('hidden');});g.classList.toggle('hidden',!v&&!!val);});
}

// ═══ PRACTICE OVERLAY ═══
function initOvPractice(el) {
  el.innerHTML = '<div class="practice-toolbar">'
    +'<select class="tpl-select" id="pvTpl"><option value="">Template...</option><option value="landing">Landing</option><option value="blog">Blog</option><option value="form">Form</option><option value="table">Table</option></select>'
    +'<div class="save-slots" id="pvSS"></div>'
    +'<div class="timer-panel"><span id="pvTD" class="timer-display">00:00</span>'
    +'<button class="timer-toggle" id="pvTB">Start</button>'
    +'<button class="clear-btn" style="font-size:.7rem;padding:3px 8px" id="pvTR">Reset</button>'
    +'</div></div>'
    +'<div class="practice-wrap">'
    +'<div class="editor-pane">'
    +'<div class="pane-header"><span class="pane-title">EDITOR</span>'
    +'<div class="pane-actions" style="position:relative">'
    +'<button class="pane-btn snippet-btn" id="pvSB">+ Snippets</button>'
    +'<div class="snippet-dropdown" id="pvSD">'
    +'<div class="snippet-item" data-snip="header">header</div>'
    +'<div class="snippet-item" data-snip="nav">nav</div>'
    +'<div class="snippet-item" data-snip="section">section</div>'
    +'<div class="snippet-item" data-snip="footer">footer</div>'
    +'<div class="snippet-item" data-snip="form">form</div>'
    +'<div class="snippet-item" data-snip="table">table</div>'
    +'</div>'
    +'<button class="pane-btn live-btn" id="pvLB">Live</button>'
    +'<button class="pane-btn validate-btn" id="pvVC">Check</button>'
    +'<button class="pane-btn apply-btn" id="pvAP">Run</button>'
    +'<button class="pane-btn reload-btn" id="pvRL">Reload</button>'
    +'<button class="pane-btn clear-btn" id="pvCL">Clear</button>'
    +'</div></div>'
    +'<div class="editor-container">'
    +'<div class="line-numbers" id="pvLN"><span class="line-num">1</span></div>'
    +'<div class="code-area"><div class="code-highlight" id="pvHL"></div>'
    +'<textarea class="code-textarea" id="pvTA" spellcheck="false"></textarea>'
    +'<div class="ac-list" id="pvAC"></div></div></div>'
    +'<div class="validate-msg" id="pvVM"></div></div>'
    +'<div class="preview-pane"><div class="pane-header"><span class="pane-title">PREVIEW</span>'
    +'<span id="pvLI" style="font-size:.65rem;color:var(--text3);font-family:var(--mono)"></span></div>'
    +'<iframe class="preview-frame" id="pvFR"></iframe></div></div>'
    +'<div class="errors-panel">'
    +'<div class="errors-title">[!] Exam Errors <button id="pvCE" style="font-size:.65rem;padding:2px 7px;background:transparent;border:1px solid var(--border);color:var(--text3);border-radius:4px;cursor:pointer;margin-left:auto">clear</button></div>'
    +'<div class="error-tag-list" id="errorTagList"></div></div>'
    +'<div style="margin-top:14px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">'
    +'<span class="sec-title" style="margin:0">Tasks</span>'
    +'<span id="pvTP" style="font-size:.72rem;color:var(--text3)"></span></div>'
    +'<div class="tasks-list" id="pvTL"></div></div>';

  // Wire everything up after DOM is inserted
  var ta  = el.querySelector('#pvTA');
  var hl  = el.querySelector('#pvHL');
  var ln  = el.querySelector('#pvLN');
  var fr  = el.querySelector('#pvFR');
  var vm  = el.querySelector('#pvVM');
  var ac  = el.querySelector('#pvAC');
  var lbi = el.querySelector('#pvLB');
  var sd  = el.querySelector('#pvSD');
  var li  = el.querySelector('#pvLI');
  var _live = false, _tsec = 0, _trun = false, _tiv = null;

  ta.value = localStorage.getItem('htCode') || '<h1>Hello!</h1>\n<p>Start writing HTML...</p>';

  function upHL() { hl.innerHTML = highlight(ta.value) + '\n'; }
  function upLN() {
    var n = ta.value.split('\n').length, h = '';
    for (var i = 1; i <= n; i++) h += '<span class="line-num">' + i + '</span>';
    ln.innerHTML = h;
  }
  function doApply() {
    var doc = fr.contentDocument || fr.contentWindow.document;
    doc.open(); doc.write(ta.value); doc.close();
  }
  function syncScroll() {
    hl.scrollTop  = ta.scrollTop;
    hl.scrollLeft = ta.scrollLeft;
    ln.scrollTop  = ta.scrollTop;
  }

  upHL(); upLN(); doApply(); renderErrors(); renderTasks(el);

  ta.addEventListener('input', function() {
    localStorage.setItem('htCode', ta.value);
    upHL(); upLN();
    if (_live) doApply();
    var lines = ta.value.split('\n').length;
    totalLinesWritten = Math.max(totalLinesWritten, lines);
    localStorage.setItem('htLines', totalLinesWritten);
    if (totalLinesWritten >= 100) unlockAchievement('code100');
    renderTasks(el);
    handleAC(ta, ac, hl, ln);
  });
  ta.addEventListener('scroll', syncScroll);
  ta.addEventListener('keydown', function(e) { editorKeydown(e, ta, ac, hl, ln); });
  ta.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); doApply(); }
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); localStorage.setItem('htSlot0', ta.value); showToast('Saved', 'success'); }
  });

  // Buttons
  el.querySelector('#pvAP').addEventListener('click', doApply);
  el.querySelector('#pvRL').addEventListener('click', function() { doApply(); showToast('Reloaded', 'success'); });
  el.querySelector('#pvCL').addEventListener('click', function() { ta.value = ''; ta.dispatchEvent(new Event('input')); });
  el.querySelector('#pvVC').addEventListener('click', function() { validateStr(ta.value, vm); });
  el.querySelector('#pvCE').addEventListener('click', function() { clearErrors(); });

  el.querySelector('#pvSB').addEventListener('click', function() { sd.classList.toggle('open'); });
  sd.querySelectorAll('.snippet-item').forEach(function(item) {
    item.addEventListener('click', function() {
      var key = item.dataset.snip, snip = '\n' + (SNIPPETS[key] || '') + '\n';
      var s = ta.selectionStart;
      ta.value = ta.value.substring(0, s) + snip + ta.value.substring(s);
      ta.selectionStart = ta.selectionEnd = s + snip.length;
      sd.classList.remove('open');
      ta.dispatchEvent(new Event('input'));
      ta.focus();
      showToast('Snippet: ' + key, 'success');
    });
  });

  lbi.addEventListener('click', function() {
    _live = !_live;
    lbi.classList.toggle('on', _live);
    lbi.textContent = _live ? 'Live [on]' : 'Live';
    li.textContent  = _live ? '[LIVE]' : '';
    if (_live) doApply();
  });

  el.querySelector('#pvTB').addEventListener('click', function() {
    var btn = el.querySelector('#pvTB'), td = el.querySelector('#pvTD');
    if (_trun) {
      clearInterval(_tiv); _trun = false;
      btn.classList.remove('running'); btn.textContent = 'Start';
    } else {
      _trun = true; btn.classList.add('running'); btn.textContent = 'Stop';
      _tiv = setInterval(function() {
        _tsec++;
        var m = Math.floor(_tsec/60).toString().padStart(2,'0');
        var s2 = (_tsec%60).toString().padStart(2,'0');
        td.textContent = m + ':' + s2;
        td.className = 'timer-display' + (_tsec>=3600?' danger':_tsec>=600?' warn':'');
      }, 1000);
    }
  });
  el.querySelector('#pvTR').addEventListener('click', function() {
    clearInterval(_tiv); _trun = false; _tsec = 0;
    var btn = el.querySelector('#pvTB'), td = el.querySelector('#pvTD');
    btn.classList.remove('running'); btn.textContent = 'Start';
    td.textContent = '00:00'; td.className = 'timer-display';
  });

  // Template select
  el.querySelector('#pvTpl').addEventListener('change', function() {
    if (!this.value || !TEMPLATES[this.value]) return;
    ta.value = TEMPLATES[this.value];
    ta.dispatchEvent(new Event('input'));
    this.value = '';
  });

  // Save slots
  var ss = el.querySelector('#pvSS');
  var sh = '';
  for (var i = 0; i < SAVE_SLOTS; i++) {
    var has = !!localStorage.getItem('htSlot' + i);
    sh += '<button class="slot-btn' + (has?' has-data':'') + '" data-slot="' + i + '">[' + (i+1) + ']</button>';
  }
  ss.innerHTML = sh;
  ss.querySelectorAll('.slot-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var i = parseInt(btn.dataset.slot);
      var has = !!localStorage.getItem('htSlot' + i);
      if (has) {
        if (confirm('Load slot ' + (i+1) + '?')) { ta.value = localStorage.getItem('htSlot'+i); ta.dispatchEvent(new Event('input')); showToast('Loaded','success'); }
      } else {
        localStorage.setItem('htSlot'+i, ta.value); showToast('Saved','success');
        btn.classList.add('has-data');
      }
    });
  });

  // Close snippets on outside click
  document.addEventListener('click', function pvClickOut(evt) {
    if (!evt.target.closest('#pvSB') && !evt.target.closest('#pvSD')) sd.classList.remove('open');
    if (!evt.target.closest('.code-area')) ac.style.display = 'none';
  });
}

function editorKeydown(e,ta,ac,hl,ln){
  if(e.key==='Tab'){e.preventDefault();var s=ta.selectionStart,en=ta.selectionEnd;ta.value=ta.value.substring(0,s)+'  '+ta.value.substring(en);ta.selectionStart=ta.selectionEnd=s+2;if(hl)hl.innerHTML=highlight(ta.value)+'\n';return;}
  if(ac&&ac.style.display!=='none'){var sel=ac.querySelector('.selected');if(e.key==='Enter'&&sel){e.preventDefault();confirmAC(sel.dataset.tag,ta,ac,hl,ln);return;}if(e.key==='Escape'){ac.style.display='none';return;}if(e.key==='ArrowDown'){e.preventDefault();var it=ac.querySelectorAll('.ac-item'),idx=[...it].indexOf(sel);if(sel)sel.classList.remove('selected');(it[idx+1]||it[0]).classList.add('selected');return;}if(e.key==='ArrowUp'){e.preventDefault();var it2=ac.querySelectorAll('.ac-item'),idx2=[...it2].indexOf(sel);if(sel)sel.classList.remove('selected');(it2[idx2-1]||it2[it2.length-1]).classList.add('selected');return;}}
  if(e.key==='>'){setTimeout(function(){var s=ta.selectionStart,b=ta.value.substring(0,s),m=b.match(/<([\w]+)[^<]*$/);if(m&&!b.endsWith('/>')){var cl='</'+m[1]+'>';ta.value=ta.value.substring(0,s)+cl+ta.value.substring(s);ta.selectionStart=ta.selectionEnd=s;if(hl)hl.innerHTML=highlight(ta.value)+'\n';}},0);}
}
function handleAC(ta,ac,hl,ln){
  if(!ta||!ac)return;
  var s=ta.selectionStart,b=ta.value.substring(0,s),m=b.match(/<([\w]*)$/);
  if(!m){ac.style.display='none';return;}
  var q=m[1].toLowerCase(),matches=HTML_TAGS.filter(function(t){return t.startsWith(q)&&t!==q;}).slice(0,6);
  if(!matches.length){ac.style.display='none';return;}
  ac.innerHTML=matches.map(function(t){return '<div class="ac-item" data-tag="'+t+'"><span class="hl-tag">&lt;'+t+'&gt;</span></div>';}).join('');
  ac.style.display='block';
  var lb=b.split('\n');ac.style.top=(10+lb.length*25.6)+'px';ac.style.left=(10+lb[lb.length-1].length*8)+'px';
  ac.querySelectorAll('.ac-item').forEach(function(item){item.onmousedown=function(e){e.preventDefault();confirmAC(item.dataset.tag,ta,ac,hl,ln);};});
}
function confirmAC(tag,ta,ac,hl,ln){
  var s=ta.selectionStart,b=ta.value.substring(0,s),af=ta.value.substring(s),m=b.match(/<([\w]*)$/);if(!m)return;
  var nb=b.substring(0,b.length-m[1].length)+tag+'>';ta.value=nb+af;ta.selectionStart=ta.selectionEnd=nb.length;
  if(ac)ac.style.display='none';ta.dispatchEvent(new Event('input'));ta.focus();
}
function validateStr(code,msgEl){
  var errors=[],openT=[],tagRe=/<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g,sc=new Set(['br','hr','img','input','meta','link','area','base','col','embed','param','source','track','wbr']),m;
  while((m=tagRe.exec(code))!==null){var full=m[0],name=m[1].toLowerCase();if(sc.has(name))continue;if(full.startsWith('</')){var last=openT[openT.length-1];if(last===name)openT.pop();else errors.push('Unexpected </'+name+'>');}else if(!full.endsWith('/>'))openT.push(name);}
  openT.forEach(function(t){errors.push('<'+t+'> not closed');});
  if(/<img(?![^>]*\balt\b)[^>]*>/gi.test(code))errors.push('<img> without alt');
  if(/<a(?![^>]*\bhref\b)[^>]*>/gi.test(code))errors.push('<a> without href');
  msgEl.className='validate-msg '+(errors.length?'err':'ok');
  msgEl.textContent=errors.length?'✗ '+errors[0]+(errors.length>1?' (+'+(errors.length-1)+')':''):'✓ HTML is valid';
}

// ═══ TASKS ═══
function renderTasks(container){
  var list=container.querySelector('#ovTL'),prog=container.querySelector('#ovTP');if(!list)return;
  var ta=container.querySelector('#ovTA'),code=ta?ta.value:'';
  if(prog)prog.textContent='['+completedTasks.length+'/'+TASKS.length+']';
  list.innerHTML=TASKS.map(function(t){var done=completedTasks.includes(t.id);return '<div class="task-card'+(done?' done':'')+'"><div class="task-header"><span class="task-diff '+t.diff+'">'+t.diff+'</span><span class="task-title">'+t.title+'</span><span class="task-xp">+'+t.xp+' XP</span>'+(done?'<span style="color:var(--green);font-family:var(--mono);font-size:.7rem">[v]</span>':'')+'</div><div class="task-desc">'+t.desc+'</div>'+(!done?'<button class="task-check-btn" onclick="checkTask(\''+t.id+'\',this)">Check</button>':'')+'</div>';}).join('');
}
function checkTask(id,btn){
  var body=btn.closest('#practiceContent')||document.getElementById('ovBody');
  var ta=body?body.querySelector('#ovTA'):null;var code=ta?ta.value:'';
  var task=TASKS.find(function(t){return t.id===id;});if(!task)return;
  var ok=task.check(code);
  var card=btn.closest('.task-card');var old=card.querySelector('.task-result');if(old)old.remove();
  var res=document.createElement('div');res.className='task-result '+(ok?'ok':'fail');res.textContent=ok?'[v] Done! +'+task.xp+' XP':'[x] Not yet. Check your code.';card.appendChild(res);
  if(ok&&!completedTasks.includes(id)){completedTasks.push(id);localStorage.setItem('htTasks',JSON.stringify(completedTasks));addXP(task.xp,'Task: '+task.title);addCoins(3,'Task done');setTimeout(function(){renderTasks(body);},600);}
}

// ═══ PROFILE ═══
function initOvProfile(el) {
  el.innerHTML = buildProfileHTML();
  // Update session time display
  var st=el.querySelector('#profileSessionTime');
  if(st) st.textContent = sessionMinutes<60 ? sessionMinutes+'m' : Math.floor(sessionMinutes/60)+'h '+(sessionMinutes%60)+'m';
}

function buildProfileHTML() {
  var lvl = getLevel();
  var prev = [0,50,150,300,500,800][lvl.lv-1]||0;
  var pct  = Math.min(100,((xp-prev)/(lvl.next-prev)*100)).toFixed(0);

  var bans = {
    gradient:'linear-gradient(135deg,#7c3aed,#0891b2)',
    sakura:'linear-gradient(135deg,#7c1c4a,#c2507a)',
    space:'linear-gradient(135deg,#010b2e,#0d3a8e)',
    cyber:'linear-gradient(135deg,#001a1a,#004d40)',
    gold:'linear-gradient(135deg,#7c4a00,#c8860a)',
  };
  var frms = {
    none:'none',
    neon:'0 0 0 3px var(--purple), 0 0 16px rgba(124,58,237,.6)',
    cyan:'0 0 0 3px var(--cyan), 0 0 16px rgba(8,145,178,.6)',
    gold:'0 0 0 3px #ca8a04, 0 0 16px rgba(202,138,4,.5)',
    sakura:'0 0 0 3px #e879a0, 0 0 16px rgba(232,121,160,.5)',
  };
  var ban = bans[userProfile.banner||'gradient'];
  var frm = frms[userProfile.frame||'none'];
  var ava = userProfile.avatar && userProfile.avatar.startsWith('data:')
    ? '<img src="'+userProfile.avatar+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%">'
    : '<span style="font-family:var(--mono);font-size:2rem;font-weight:900">&lt;M&gt;</span>';

  // ── TODAY STATS (mock from state) ──
  var todayCards  = learnedCards.length;
  var todayTasks  = completedTasks.length;
  var todayXP     = xp;

  // week chart — 7 bars, today highlighted
  var weekBars = '';
  var days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var today = new Date().getDay(); // 0=Sun
  var todayIdx = today===0?6:today-1;
  for (var i=0;i<7;i++) {
    var weekXPs=[10,25,15,40,20,30,5];var h=i===todayIdx?70:weekXPs[i]||10;
    var active = i===todayIdx;
    weekBars += '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1">'
      +'<div style="width:100%;border-radius:4px 4px 0 0;background:'+(active?'var(--cyan)':'var(--border2)')+';height:'+h+'px;transition:height .4s"></div>'
      +'<div style="font-size:.58rem;color:'+(active?'var(--cyan)':'var(--text3)')+';font-weight:'+(active?700:400)+'">'+days[i]+'</div>'
      +'</div>';
  }

  var html = '';

  // ══════ 1. BANNER + AVATAR ══════
  html += '<div style="position:relative;margin-bottom:56px">'
    + '<div style="height:150px;background:'+ban+';position:relative;overflow:hidden;margin:-16px -16px 0;border-radius:0">' 
    + '<div style="position:absolute;inset:0;background:rgba(0,0,0,.15)"></div>'
    + '<button id="profileEditBtn" onclick="openProfileEdit(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))" style="position:absolute;top:12px;right:12px;padding:4px 12px;border-radius:20px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.25);color:#fff;font-size:.72rem;font-family:var(--mono);cursor:pointer;backdrop-filter:blur(4px)">[E] Edit</button>'
    + '</div>'
    // Avatar — large, centered below banner
    + '<div onclick="triggerAvatarUpload()" style="position:absolute;bottom:-48px;left:50%;transform:translateX(-50%);width:96px;height:96px;border-radius:50%;background:var(--surface2);border:4px solid var(--bg);box-shadow:'+frm+';display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;z-index:2">'
    + ava
    + '<div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.55);text-align:center;font-size:.52rem;padding:3px;color:rgba(255,255,255,.9);font-family:var(--mono)">[↑] tap</div>'
    + '</div>'
    + '</div>';

  // ══════ 2. NICK + STATUS + BADGES ══════
  html += '<div style="text-align:center;padding:0 20px 20px">'
    + '<div style="font-size:1.3rem;font-weight:800;color:var(--text);margin-bottom:2px">'+esc(userProfile.nickname||'Coder')+'</div>'
    + '<div style="font-size:.82rem;color:var(--text3);font-style:italic;margin-bottom:12px">'+esc(userProfile.status||'Learning HTML')+'</div>'
    + '<div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">'
    + '<span style="font-family:var(--mono);font-size:.7rem;padding:3px 10px;border-radius:20px;background:var(--purple-dim);color:var(--purple);border:1px solid rgba(124,58,237,.3)">Lv.'+lvl.lv+' '+lvl.name+'</span>'
    + '<span style="font-family:var(--mono);font-size:.7rem;color:var(--gold)">'+mCoins+' M-COIN</span>'
    + '<span style="font-family:var(--mono);font-size:.7rem;color:var(--orange)">'+streak+' day streak <svg width="14" height="14" viewBox="0 0 7 8" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="0" width="1" height="2" fill="#f97316"/><rect x="2" y="1" width="3" height="1" fill="#f97316"/><rect x="1" y="2" width="5" height="3" fill="#ef4444"/><rect x="0" y="3" width="7" height="3" fill="#ef4444"/><rect x="1" y="6" width="5" height="1" fill="#f97316"/><rect x="2" y="7" width="3" height="1" fill="#f97316"/><rect x="2" y="3" width="1" height="2" fill="#fbbf24"/><rect x="4" y="4" width="1" height="1" fill="#fbbf24"/></svg></span>'
    + '</div>'
    + '</div>';

  // ══════ 3. XP BAR ══════
  html += '<div style="padding:0 16px 20px">'
    + '<div style="display:flex;justify-content:space-between;font-size:.68rem;color:var(--text3);margin-bottom:6px"><span>XP</span><span>'+xp+' / '+lvl.next+'</span></div>'
    + '<div style="height:6px;background:var(--border);border-radius:3px;overflow:hidden"><div style="width:'+pct+'%;height:100%;background:linear-gradient(90deg,var(--gold),var(--orange));border-radius:3px;transition:width .6s"></div></div>'
    + '</div>';

  // ══════ 4. TODAY'S SESSION ══════
  html += '<div style="padding:0 16px 20px">'
    + '<div style="font-size:.65rem;font-weight:700;color:var(--purple);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px">Today\'s Session</div>'
    + '<div style="display:grid;grid-template-columns:1fr auto;gap:10px">'
    // Time card (big)
    + '<div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px">'
    + '<div style="font-size:.72rem;color:var(--text3);margin-bottom:4px">Time Today</div>'
    + '<div style="font-size:2rem;font-weight:800;color:var(--cyan);line-height:1" id="profileSessionTime">0m</div>'
    + '<div style="font-size:.7rem;color:var(--green);margin-top:6px">↑ growing</div>'
    + '</div>'
    // Streak card (small)
    + '<div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px;min-width:80px;text-align:center">'
    + '<div style="font-size:.72rem;color:var(--text3);margin-bottom:4px">Streak</div>'
    + '<div style="font-size:2rem;font-weight:800;color:var(--orange);line-height:1">'+streak+'</div>'
    + '<div style="font-size:.7rem;color:var(--text3);margin-top:6px">days <svg width="14" height="14" viewBox="0 0 7 8" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="0" width="1" height="2" fill="#f97316"/><rect x="2" y="1" width="3" height="1" fill="#f97316"/><rect x="1" y="2" width="5" height="3" fill="#ef4444"/><rect x="0" y="3" width="7" height="3" fill="#ef4444"/><rect x="1" y="6" width="5" height="1" fill="#f97316"/><rect x="2" y="7" width="3" height="1" fill="#f97316"/><rect x="2" y="3" width="1" height="2" fill="#fbbf24"/><rect x="4" y="4" width="1" height="1" fill="#fbbf24"/></svg></div>'
    + '</div>'
    + '</div></div>';

  // ══════ 5. THIS WEEK ══════
  html += '<div style="padding:0 16px 20px">'
    + '<div style="font-size:.65rem;font-weight:700;color:var(--purple);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px">This Week</div>'
    + '<div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px">'
    + '<div style="display:flex;align-items:flex-end;gap:4px;height:70px;margin-bottom:8px;overflow:hidden">'+weekBars+'</div>'
    + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'
    + '<div style="background:var(--bg2);border-radius:8px;padding:10px;text-align:center"><div style="font-size:1.1rem;font-weight:700;color:var(--cyan)">'+todayCards+'</div><div style="font-size:.62rem;color:var(--text3)">Cards</div></div>'
    + '<div style="background:var(--bg2);border-radius:8px;padding:10px;text-align:center"><div style="font-size:1.1rem;font-weight:700;color:var(--cyan)">'+todayTasks+'</div><div style="font-size:.62rem;color:var(--text3)">Tasks</div></div>'
    + '<div style="background:var(--bg2);border-radius:8px;padding:10px;text-align:center"><div style="font-size:1.1rem;font-weight:700;color:var(--cyan)">'+todayXP+'</div><div style="font-size:.62rem;color:var(--text3)">XP</div></div>'
    + '</div></div></div>';

  // ══════ 6. SIGNATURE CARD ══════
  html += '<div style="padding:0 16px 20px">'
    + '<div style="font-family:var(--mono);font-size:.65rem;font-weight:700;color:var(--purple);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px">[*] Signature Card</div>';

  if (signatureCard) {
    html += '<div style="border-radius:var(--radius);padding:28px 20px 24px;background:'+(signatureCard.bg||'linear-gradient(135deg,var(--purple),var(--cyan))')+';color:#fff;position:relative;overflow:hidden;cursor:pointer;min-height:120px" onclick="openCardCreator(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))">' 
      + '<div style="font-family:var(--mono);font-size:1.1rem;font-weight:900;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:calc(100% - 50px)">'+esc(signatureCard.tag||'')+'</div>'
      + '<div style="font-size:.78rem;opacity:.85;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">'+esc(signatureCard.desc||'')+'</div>'
      + (signatureCard.sticker?'<div style="position:absolute;right:16px;top:50%;transform:translateY(-50%);font-family:var(--mono);font-size:1.5rem;font-weight:900">'+signatureCard.sticker+'</div>':'')
      + '<div style="position:absolute;bottom:8px;right:10px;font-size:.58rem;opacity:.5;font-family:var(--mono)">[tap to edit]</div>'
      + '</div>';
  } else {
    html += '<button onclick="openCardCreator(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))" style="width:100%;padding:22px;border-radius:var(--radius);background:var(--surface);border:2px dashed var(--border2);color:var(--text3);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;transition:all .2s">'
      + '<span style="font-family:var(--mono);font-size:1.6rem;color:var(--purple)">[+]</span>'
      + '<span style="font-weight:600;color:var(--text)">Create Signature Card</span>'
      + '<span style="font-size:.72rem">Free · Unlimited</span>'
      + '</button>';
  }
  html += '</div>';

  // ══════ 7. FRIENDS (placeholder) ══════
  html += '<div style="padding:0 16px 20px">'
    + '<div style="font-size:.65rem;font-weight:700;color:var(--purple);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px">Friends</div>'
    + '<div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:20px;text-align:center">'
    + '<div style="font-family:var(--mono);font-size:1.5rem;color:var(--text3);margin-bottom:6px">[~]</div>'
    + '<div style="font-size:.82rem;color:var(--text2);font-weight:600">Coming soon</div>'
    + '<div style="font-size:.72rem;color:var(--text3);margin-top:4px">Challenge friends, compare progress</div>'
    + '</div></div>';

  // ══════ 8. PROJECTS (placeholder) ══════
  html += '<div style="padding:0 16px 80px">'
    + '<div style="font-size:.65rem;font-weight:700;color:var(--purple);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px">Projects</div>'
    + '<div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:20px;text-align:center">'
    + '<div style="font-family:var(--mono);font-size:1.5rem;color:var(--text3);margin-bottom:6px">[&gt;]</div>'
    + '<div style="font-size:.82rem;color:var(--text2);font-weight:600">Coming soon</div>'
    + '<div style="font-size:.72rem;color:var(--text3);margin-top:4px">Save and publish your HTML projects</div>'
    + '</div></div>';

  return html;
}

// ── PROFILE EDITOR ──
function openProfileEdit(body) {
  var el = body.querySelector('#profileContent') || body;
  var bans = ['gradient','sakura','space','cyber','gold'];
  var bgs  = {gradient:'linear-gradient(135deg,#7c3aed,#0891b2)',sakura:'linear-gradient(135deg,#7c1c4a,#c2507a)',space:'linear-gradient(135deg,#010b2e,#0d3a8e)',cyber:'linear-gradient(135deg,#001a1a,#004d40)',gold:'linear-gradient(135deg,#7c4a00,#c8860a)'};
  var frms = ['none','neon','cyan','gold','sakura'];
  el.innerHTML = '<div style="padding:16px 16px 80px">'
    + '<div style="display:flex;align-items:center;gap:10px;margin-bottom:20px"><button onclick="initOvProfile(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))" style="background:var(--surface);border:1px solid var(--border);color:var(--text2);padding:5px 12px;border-radius:6px;font-size:.78rem;cursor:pointer">← Back</button><div style="font-size:.95rem;font-weight:700">[E] Edit Profile</div></div>'
    // Avatar upload
    + '<div style="text-align:center;margin-bottom:20px">'
    + '<div onclick="triggerAvatarUpload()" style="width:80px;height:80px;border-radius:50%;background:var(--surface2);border:3px solid var(--border2);display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;margin:0 auto 8px;position:relative">'
    + (userProfile.avatar&&userProfile.avatar.startsWith('data:')?'<img src="'+userProfile.avatar+'" style="width:100%;height:100%;object-fit:cover">':'<span style="font-family:var(--mono);font-size:1.4rem;font-weight:900">&lt;M&gt;</span>')
    + '<div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.6);text-align:center;font-size:.5rem;padding:2px;color:#fff">[↑] change</div>'
    + '</div>'
    + '<div style="font-size:.68rem;color:var(--text3)">Tap to upload from gallery</div>'
    + '</div>'
    // Nickname
    + '<div style="margin-bottom:12px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:5px">Nickname</div><input id="pe-n" value="'+esc(userProfile.nickname||'Coder')+'" style="width:100%;padding:9px 12px;border-radius:var(--radius-sm);background:var(--surface2);border:1px solid var(--border);color:var(--text);font-size:.88rem;outline:none"></div>'
    // Status
    + '<div style="margin-bottom:16px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:5px">Status <span style="color:var(--text3);font-family:var(--mono)">(max 40)</span></div><input id="pe-s" maxlength="40" value="'+esc(userProfile.status||'')+'" style="width:100%;padding:9px 12px;border-radius:var(--radius-sm);background:var(--surface2);border:1px solid var(--border);color:var(--text);font-size:.82rem;outline:none"></div>'
    // Banner
    + '<div style="margin-bottom:16px">'
    +'<div style="font-size:.72rem;color:var(--text3);margin-bottom:6px">Banner Color</div>'
    +'<div id="banPreview" style="height:48px;border-radius:10px;background:'+bgs[userProfile.banner||'gradient']+';margin-bottom:10px;transition:background .3s"></div>'
    +'<div style="display:flex;gap:8px;flex-wrap:wrap">'+bans.map(function(b){var sel=userProfile.banner===b;return '<button onclick="userProfile.banner=\''+b+'\';localStorage.setItem(\'htProfile\',JSON.stringify(userProfile));document.getElementById(\'banPreview\').style.background=\''+bgs[b]+'\';document.getElementById(\'banPreview\').parentNode.querySelectorAll(\'[data-ban]\').forEach(function(x){x.style.transform=\'scale(1)\';x.style.boxShadow=\'none\';});this.style.transform=\'scale(1.15)\';this.style.boxShadow=\'0 0 0 3px white\';" data-ban="'+b+'" style="width:40px;height:40px;border-radius:50%;background:'+bgs[b]+';border:none;cursor:pointer;transition:all .2s;transform:'+(sel?'scale(1.15)':'scale(1)')+';box-shadow:'+(sel?'0 0 0 3px white':'none')+'"></button>';}).join('')+'</div></div>'
    // Frame
    + '<div style="margin-bottom:20px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:8px">Avatar Frame</div><div style="display:flex;gap:6px;flex-wrap:wrap">'+frms.map(function(f){var labels={none:'None',neon:'Neon',cyan:'Cyan',gold:'Gold',sakura:'Pink'};return '<button onclick="userProfile.frame=\''+f+'\';localStorage.setItem(\'htProfile\',JSON.stringify(userProfile))" style="padding:5px 12px;border-radius:20px;background:var(--surface);border:1px solid '+(userProfile.frame===f?'var(--purple)':'var(--border)')+';color:'+(userProfile.frame===f?'var(--purple)':'var(--text3)')+';font-size:.72rem;cursor:pointer">'+labels[f]+'</button>';}).join('')+'</div></div>'
    + '<button onclick="saveProfile(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))" style="width:100%;padding:13px;border-radius:var(--radius-sm);background:linear-gradient(135deg,var(--purple),var(--cyan));color:#fff;font-weight:700;border:none;cursor:pointer;font-size:.9rem">Save Profile</button>'
    + '</div>';
}

function saveProfile(body) {
  var n = body.querySelector('#pe-n'), s = body.querySelector('#pe-s');
  if (n) userProfile.nickname = n.value || 'Coder';
  if (s) userProfile.status  = s.value;
  localStorage.setItem('htProfile', JSON.stringify(userProfile));
  updateHeaderStats();
  initOvProfile(body.querySelector('#profileContent') || body);
}

// ── CARD CREATOR ──
function openCardCreator(body) {
  var el = body.querySelector('#profileContent') || body;
  var grads = ['linear-gradient(135deg,#7c3aed,#0891b2)','linear-gradient(135deg,#db2777,#7c3aed)','linear-gradient(135deg,#0891b2,#16a34a)','linear-gradient(135deg,#d97706,#dc2626)','linear-gradient(135deg,#1e1b4b,#4c1d95)','linear-gradient(135deg,#1a0812,#7c1c4a)'];
  var stickers = ['','[M]','[★]','[~]','[!]','[>]','[#]','[+]','[?]','[X]'];
  var curBg = signatureCard ? (signatureCard.bg || grads[0]) : grads[0];
  el.innerHTML = '<div style="padding:16px 16px 80px">'
    + '<div style="display:flex;align-items:center;gap:10px;margin-bottom:16px"><button onclick="initOvProfile(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))" style="background:var(--surface);border:1px solid var(--border);color:var(--text2);padding:5px 12px;border-radius:6px;font-size:.78rem;cursor:pointer">← Back</button><div style="font-size:.95rem;font-weight:700">[*] Signature Card</div></div>'
    // Live preview
    + '<div style="margin-bottom:16px"><div style="font-size:.68rem;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:1px">Preview</div>'
    + '<div id="cc-p" style="border-radius:var(--radius);padding:20px;background:'+curBg+';color:#fff;min-height:90px;position:relative;transition:background .3s">'
    + '<div id="cc-pt" style="font-family:var(--mono);font-size:1.1rem;font-weight:900;max-width:calc(100% - 50px)">'+esc(signatureCard?signatureCard.tag||'':'<tag>')+'</div>'
    + '<div id="cc-pd" style="font-size:.78rem;opacity:.85;margin-top:4px">'+esc(signatureCard?signatureCard.desc||'':'Description')+'</div>'
    + '<div id="cc-ps" style="position:absolute;right:16px;top:50%;transform:translateY(-50%);font-family:var(--mono);font-size:1.5rem;font-weight:900">'+(signatureCard?signatureCard.sticker||'':'')+'</div>'
    + '</div></div>'
    // Tag input
    + '<div style="margin-bottom:10px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:5px">Tag / Title</div><input id="cc-t" value="'+esc(signatureCard?signatureCard.tag||'':'')+'" placeholder="e.g. &lt;div&gt;" oninput="document.getElementById(\'cc-pt\').textContent=this.value||\'<tag>\'" style="width:100%;padding:9px 12px;border-radius:var(--radius-sm);background:var(--surface2);border:1px solid var(--border);color:var(--text);font-family:var(--mono);font-size:.85rem;outline:none"></div>'
    // Desc input
    + '<div style="margin-bottom:10px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:5px">Description</div><input id="cc-d" value="'+esc(signatureCard?signatureCard.desc||'':'')+'" placeholder="Short description" oninput="document.getElementById(\'cc-pd\').textContent=this.value||\'Description\'" style="width:100%;padding:9px 12px;border-radius:var(--radius-sm);background:var(--surface2);border:1px solid var(--border);color:var(--text);font-size:.82rem;outline:none"></div>'
    // Code textarea
    + '<div style="margin-bottom:10px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:5px">Code (back of card)</div><textarea id="cc-c" rows="3" style="width:100%;padding:9px 12px;border-radius:var(--radius-sm);background:var(--surface2);border:1px solid var(--border);color:var(--text);font-family:var(--mono);font-size:.74rem;outline:none;resize:none">'+esc(signatureCard?signatureCard.code||'':'')+'</textarea></div>'
    // Gradient picker
    + '<div style="margin-bottom:10px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:6px">Card Color</div><div style="display:flex;gap:8px;flex-wrap:wrap">'+grads.map(function(g){return '<button onclick="document.getElementById(\'cc-p\').style.background=\''+g+'\'" style="width:40px;height:28px;border-radius:6px;background:'+g+';border:2px solid '+(curBg===g?'white':'transparent')+';cursor:pointer"></button>';}).join('')+'</div></div>'
    // Sticker picker
    + '<div style="margin-bottom:20px"><div style="font-size:.72rem;color:var(--text3);margin-bottom:6px">Sticker</div><div style="display:flex;gap:6px;flex-wrap:wrap">'+stickers.map(function(s){return '<button onclick="document.getElementById(\'cc-ps\').textContent=\''+s+'\'" style="min-width:36px;height:32px;padding:0 6px;border-radius:6px;background:var(--surface);border:1px solid var(--border);color:var(--cyan);font-family:var(--mono);font-size:.72rem;cursor:pointer">'+(s||'—')+'</button>';}).join('')+'</div></div>'
    + '<button onclick="saveCard(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))" style="width:100%;padding:13px;border-radius:var(--radius-sm);background:linear-gradient(135deg,var(--purple),var(--cyan));color:#fff;font-weight:700;border:none;cursor:pointer;font-size:.9rem">Save Card</button>'
    + (signatureCard?'<button onclick="signatureCard=null;localStorage.removeItem(\'htSigCard\');initOvProfile(this.closest(\'#profileContent\')||this.closest(\'#ovBody\'))" style="width:100%;margin-top:8px;padding:10px;border-radius:var(--radius-sm);background:transparent;border:1px solid rgba(220,38,38,.3);color:var(--red);cursor:pointer;font-size:.8rem">Delete Card</button>':'')
    + '</div>';
}

function saveCard(body) {
  var t = body.querySelector('#cc-t'), d = body.querySelector('#cc-d'), c = body.querySelector('#cc-c'), p = body.querySelector('#cc-p'), s = body.querySelector('#cc-ps');
  signatureCard = {
    tag: t?t.value:'', desc: d?d.value:'', code: c?c.value:'',
    bg:  p?p.style.background:'linear-gradient(135deg,var(--purple),var(--cyan))',
    sticker: s?s.textContent:'', created: Date.now(),
  };
  localStorage.setItem('htSigCard', JSON.stringify(signatureCard));
  addXP(20,'Signature Card'); addCoins(5,'Card creator'); unlockAchievement('card_created');
  initOvProfile(body.querySelector('#profileContent') || body);
  showToast('Card saved!', 'success');
}

function triggerAvatarUpload() {
  var inp = document.createElement('input'); inp.type='file'; inp.accept='image/*';
  inp.onchange = function(e) {
    var file = e.target.files[0]; if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      userProfile.avatar = ev.target.result;
      localStorage.setItem('htProfile', JSON.stringify(userProfile));
      var aw = document.querySelector('.profile-avatar-wrap');
      if (aw) aw.innerHTML = '<img src="'+ev.target.result+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%"><div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.5);text-align:center;font-size:.52rem;padding:3px;color:#fff">[↑] tap</div>';
      showToast('Avatar updated!', 'success');
    };
    reader.readAsDataURL(file);
  };
  inp.click();
}

// KIOSK
function initOvKiosk(el) {
  if (!_kioskWelcomeSeen) { _kioskWelcomeSeen=true; showKioskWelcome(el); }
  else renderKiosk(el);
}
function showKioskWelcome(el) {
  el.innerHTML = '<div class="kiosk-welcome">'
    +'<div class="kiosk-welcome-icon">&lt;M&gt;</div>'
    +'<div class="kiosk-welcome-title">Kiosk &lt;M&gt;</div>'
    +'<div class="kiosk-welcome-desc">Spend M-COIN on themes, editor schemes, stickers and more!</div>'
    +'<div class="kiosk-feat-list">'
    +'<div class="kiosk-feat-row"><span class="kiosk-feat-icon" style="color:var(--purple)">[T]</span><div><div class="kiosk-feat-name">Themes</div><div class="kiosk-feat-sub">Sakura, Space, Cyberpunk</div></div></div>'
    +'<div class="kiosk-feat-row"><span class="kiosk-feat-icon" style="color:var(--cyan)">[E]</span><div><div class="kiosk-feat-name">Editor</div><div class="kiosk-feat-sub">Color schemes & fonts</div></div></div>'
    +'<div class="kiosk-feat-row"><span class="kiosk-feat-icon" style="color:var(--green)">[C]</span><div><div class="kiosk-feat-name">Cards</div><div class="kiosk-feat-sub">Your signature card</div></div></div>'
    +'<div class="kiosk-feat-row"><span class="kiosk-feat-icon" style="color:var(--orange)">[S]</span><div><div class="kiosk-feat-name">Stickers</div><div class="kiosk-feat-sub">Pixel sticker packs</div></div></div>'
    +'<div class="kiosk-feat-row"><span class="kiosk-feat-icon" style="color:var(--gold)">[*]</span><div><div class="kiosk-feat-name">Masters</div><div class="kiosk-feat-sub">Community cards</div></div></div>'
    +'</div>'
    +'<button class="kiosk-enter-btn" id="kioskEnterBtn">Enter Kiosk &rarr;</button>'
    +'</div>';
  var btn = el.querySelector('#kioskEnterBtn');
  if (btn) btn.addEventListener('click', function(){ renderKiosk(el); });
}
function renderKiosk(el) {
  var tabs = [{id:'themes',l:'[T] Themes'},{id:'editor',l:'[E] Editor'},{id:'cards',l:'[C] Cards'},{id:'stickers',l:'[S] Stickers'},{id:'masters',l:'[*] Masters'}];
  el.innerHTML = '<div class="kiosk-tabs" id="kTabs">'
    + tabs.map(function(t){return '<button class="ktab'+(t.id==='themes'?' active':'')+'" data-tab="'+t.id+'">'+t.l+'</button>';}).join('')
    +'</div><div id="kArea"></div>';
  el.querySelectorAll('.ktab').forEach(function(btn){
    btn.addEventListener('click', function(){
      el.querySelectorAll('.ktab').forEach(function(b){b.classList.remove('active');});
      btn.classList.add('active');
      renderKTab(btn.dataset.tab, el.querySelector('#kArea'));
    });
  });
  renderKTab('themes', el.querySelector('#kArea'));
}
function renderKTab(tab, area) {
  if (!area) return;
  if (tab==='themes') {
    var themes=[{id:'dark',n:'Default',icon:'[D]',d:'Classic dark'},{id:'sakura',n:'Sakura',icon:'[S]',d:'Pink petals'},{id:'space',n:'Space',icon:'[*]',d:'Stars & blue'},{id:'cyber',n:'Cyberpunk',icon:'[C]',d:'Neon grid'},{id:'light',n:'Light',icon:'[L]',d:'Clean light'}];
    area.innerHTML='<div class="kiosk-grid">'+themes.map(function(t){
      var a=activeTheme===t.id;
      return '<div class="kiosk-item'+(a?' active-theme':'')+'">'
        +'<div class="kiosk-icon">'+t.icon+'</div>'
        +'<div class="kiosk-name">'+t.n+'</div>'
        +'<div class="kiosk-desc">'+t.d+'</div>'
        +(a?'<button class="kiosk-btn active">Active</button>'
           :'<button class="kiosk-btn apply" data-theme="'+t.id+'">Apply</button>')
        +'</div>';
    }).join('')+'</div>';
    area.querySelectorAll('[data-theme]').forEach(function(btn){
      btn.addEventListener('click', function(){
        applyActiveTheme(btn.dataset.theme);
        renderKTab('themes',area);
      });
    });
  } else if (tab==='editor') {
    var scs=[{id:'default',l:'Default',tag:'#60a5fa',attr:'#4ade80',val:'#fb923c'},{id:'monokai',l:'Monokai',tag:'#f92672',attr:'#a6e22e',val:'#e6db74'},{id:'dracula',l:'Dracula',tag:'#ff79c6',attr:'#50fa7b',val:'#f1fa8c'},{id:'nord',l:'Nord',tag:'#81a1c1',attr:'#a3be8c',val:'#ebcb8b'}];
    var sv=localStorage.getItem('htEditorScheme')||'default';
    var sf=localStorage.getItem('htEditorFont')||'JetBrains Mono';
    area.innerHTML='<div style="font-size:.72rem;color:var(--text3);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Color Scheme</div>'
      +'<div class="kiosk-grid" style="margin-bottom:16px">'+scs.map(function(sc){
        var a=sv===sc.id;
        return '<div class="kiosk-item'+(a?' active-theme':'')+'" data-scheme="'+sc.id+'" data-tag="'+sc.tag+'" data-attr="'+sc.attr+'" data-val="'+sc.val+'" style="cursor:pointer">'
          +'<div style="display:flex;justify-content:center;margin-bottom:6px"><span style="font-family:var(--mono);font-size:.68rem;color:'+sc.tag+'">&lt;div&gt;</span></div>'
          +'<div class="kiosk-name">'+sc.l+'</div>'
          +(a?'<div style="font-size:.62rem;color:var(--green)">Active</div>':'')
          +'</div>';
      }).join('')+'</div>'
      +'<div style="font-size:.72rem;color:var(--text3);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Font</div>'
      +'<div style="display:flex;flex-direction:column;gap:6px">'+['JetBrains Mono','Fira Code','Courier New','monospace'].map(function(f){
        return '<button class="font-btn" data-font="'+f+'" style="font-family:\''+f+'\',monospace;border-color:'+(sf===f?'var(--cyan)':'var(--border)')+'">'+f+(sf===f?' [active]':'')+'</button>';
      }).join('')+'</div>';
    area.querySelectorAll('[data-scheme]').forEach(function(el2){
      el2.addEventListener('click',function(){applyEditorScheme(el2.dataset.scheme,{tag:el2.dataset.tag,attr:el2.dataset.attr,val:el2.dataset.val});renderKTab('editor',area);});
    });
    area.querySelectorAll('[data-font]').forEach(function(btn){
      btn.addEventListener('click',function(){localStorage.setItem('htEditorFont',btn.dataset.font);showToast('Font: '+btn.dataset.font,'success');renderKTab('editor',area);});
    });
  } else if (tab==='cards') {
    area.innerHTML='<div style="margin-bottom:12px">'
      +(signatureCard?'<div style="font-size:.72rem;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:1px">Your Signature Card</div>'
        +'<div style="border-radius:var(--radius);padding:16px;background:'+(signatureCard.bg||'linear-gradient(135deg,var(--purple),var(--cyan))')+';color:#fff;position:relative;margin-bottom:12px">'
        +'<div style="font-family:var(--mono);font-size:1rem;font-weight:900">'+esc(signatureCard.tag||'')+'</div>'
        +'<div style="font-size:.75rem;opacity:.8;margin-top:2px">'+esc(signatureCard.desc||'')+'</div>'
        +(signatureCard.sticker?'<div style="position:absolute;right:14px;top:50%;transform:translateY(-50%);font-family:var(--mono);font-size:1.3rem">'+signatureCard.sticker+'</div>':'')
        +'</div>':'')
      +'</div>'
      +'<button id="kCardsEditBtn" style="width:100%;padding:10px;border-radius:var(--radius);border:2px dashed var(--border2);background:transparent;color:var(--text3);cursor:pointer;font-size:.8rem">'
      +(signatureCard?'Edit in Profile':'[+] Create Card')+'</button>';
    var btn=area.querySelector('#kCardsEditBtn');
    if(btn) btn.addEventListener('click',function(){closeOverlay();setTimeout(function(){openOverlay('profile');},300);});
  } else if (tab==='stickers') {
    var packs=[{n:'Code',items:['[M]','[>]','[<]','[/]','[#]','[*]','[+]','[!]','[?]','[X]']},{n:'Status',items:['[OK]','[GG]','[OP]','[LFG]','[AFK]','[BRB]','[WIP]','[MVP]','[BOT]','[PRO]']},{n:'Pixel',items:['[◆]','[■]','[▲]','[●]','[★]','[♦]','[▶]','[◀]','[▼]','[◉]']}];
    area.innerHTML=packs.map(function(pack){
      return '<div style="margin-bottom:14px">'
        +'<div style="font-size:.7rem;color:var(--text3);text-transform:uppercase;letter-spacing:1px;margin-bottom:7px">'+pack.n+'</div>'
        +'<div style="display:flex;flex-wrap:wrap;gap:5px">'
        +pack.items.map(function(s){return '<button class="sticker-btn" data-sticker="'+s+'">'+s+'</button>';}).join('')
        +'</div></div>';
    }).join('');
    area.querySelectorAll('[data-sticker]').forEach(function(btn){
      btn.addEventListener('click',function(){
        navigator.clipboard.writeText(btn.dataset.sticker).then(function(){showToast('Copied: '+btn.dataset.sticker,'success');});
      });
    });
  } else if (tab==='masters') {
    var feat=[{tag:'&lt;flex&gt;',desc:'Flexbox master',bg:'linear-gradient(135deg,#0f2027,#2c5364)',sticker:'[F]',by:'mohitovski'},{tag:'&lt;grid&gt;',desc:'CSS Grid layout',bg:'linear-gradient(135deg,#1a0812,#7c1c4a)',sticker:'[G]',by:'dev_x'},{tag:'&lt;API&gt;',desc:'Fetch & REST',bg:'linear-gradient(135deg,#001a1a,#006644)',sticker:'[*]',by:'coder99'}];
    area.innerHTML='<div style="font-size:.72rem;color:var(--text3);margin-bottom:10px">Community cards — live sync coming soon</div>'
      +feat.map(function(c){
        return '<div class="master-card" style="background:'+c.bg+'">'
          +'<div style="font-family:var(--mono);font-size:1rem;font-weight:900">'+c.tag+'</div>'
          +'<div style="font-size:.72rem;opacity:.8;margin-top:2px">'+c.desc+'</div>'
          +'<div style="position:absolute;right:14px;top:50%;transform:translateY(-50%);font-family:var(--mono);font-size:1.2rem">'+c.sticker+'</div>'
          +'<div style="font-size:.6rem;opacity:.5;margin-top:4px">by '+c.by+'</div>'
          +'</div>';
      }).join('');
  }
}
function applyEditorScheme(id,sc){
  localStorage.setItem('htEditorScheme',id);
  var style=document.getElementById('editorSchemeStyle');
  if(!style){style=document.createElement('style');style.id='editorSchemeStyle';document.head.appendChild(style);}
  style.textContent='.hl-tag{color:'+sc.tag+'}.hl-attr{color:'+sc.attr+'}.hl-val{color:'+sc.val+'}';
  showToast('Scheme: '+id,'success');
}

function initOvDashboard(el){
  var lvl=getLevel(),prev=[0,50,150,300,500,800][lvl.lv-1]||0,pct=Math.min(100,((xp-prev)/(lvl.next-prev)*100)).toFixed(0);
  el.innerHTML='<div class="dashboard"><div class="m-logo-wrap"><div style="position:relative;display:inline-flex;align-items:center;justify-content:center"><div class="m-particles" id="mParticles"></div><svg width="72" height="72" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#0891b2"/></linearGradient></defs><circle cx="12" cy="12" r="11" fill="url(#mg)"/><circle cx="12" cy="12" r="11" fill="none" stroke="rgba(255,255,255,.15)" stroke-width=".5"/><rect x="4" y="6" width="2.5" height="12" fill="white"/><rect x="6.5" y="6" width="2.5" height="3" fill="white"/><rect x="9" y="9" width="2" height="3" fill="white"/><rect x="11" y="6" width="2.5" height="3" fill="white"/><rect x="13.5" y="6" width="2.5" height="12" fill="white"/><rect x="16" y="6" width="2.5" height="12" fill="white"/></svg></div><div class="m-logo-title">MCODES</div><div class="m-logo-sub">mohitovski codes</div></div>'
    +'<div class="dash-greeting">Hello, '+esc(userProfile.nickname||'Coder')+'!</div>'
    +'<div class="dash-stats"><div class="dash-stat"><div class="dash-stat-val">'+lvl.lv+'</div><div class="dash-stat-label">Level</div></div><div class="dash-stat"><div class="dash-stat-val">'+mCoins+'</div><div class="dash-stat-label">M-COIN</div></div><div class="dash-stat"><div class="dash-stat-val">'+streak+'</div><div class="dash-stat-label">Streak</div></div></div>'
    +'<div class="dash-profile-strip" id="dPS"><div class="dash-avatar">'+(userProfile.avatar&&userProfile.avatar.startsWith('data:')?'<img src="'+userProfile.avatar+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%">':'&lt;M&gt;')+'</div><div style="flex:1"><div style="font-weight:700;font-size:.88rem">'+esc(userProfile.nickname||'Coder')+'</div><div class="xp-bar" style="margin:4px 0"><div class="xp-bar-fill" style="width:'+pct+'%"></div></div><div style="font-size:.68rem;color:var(--text3)">'+xp+' XP · '+mCoins+' M-COIN · '+streak+' day streak</div></div><div style="font-family:var(--mono);font-size:.68rem;color:var(--text3)">[K] ›</div></div>'
    +'<div class="dash-grid"><div class="dash-card" id="dc-c"><div class="dash-card-icon">[C]</div><div class="dash-card-label">Cards</div><div class="dash-card-sub">'+learnedCards.length+'/'+CARDS.length+' learned</div></div><div class="dash-card" id="dc-e"><div class="dash-card-icon">[E]</div><div class="dash-card-label">Exam</div><div class="dash-card-sub">3 difficulty levels</div></div><div class="dash-card" id="dc-p"><div class="dash-card-icon">[P]</div><div class="dash-card-label">Practice</div><div class="dash-card-sub">10 tasks + live editor</div></div><div class="dash-card" id="dc-s"><div class="dash-card-icon">[S]</div><div class="dash-card-label">Cheatsheet</div><div class="dash-card-sub">60+ tags</div></div></div></div>';
  el.querySelector('#dc-c').onclick=function(){openOverlay('cards','html');};
  el.querySelector('#dc-e').onclick=function(){openOverlay('exam');};
  el.querySelector('#dc-p').onclick=function(){openOverlay('practice');};
  el.querySelector('#dc-s').onclick=function(){openOverlay('cheat');};
  el.querySelector('#dPS').onclick=function(){openOverlay('kiosk');};
  setTimeout(function(){buildMParticles(activeTheme);},50);
}

// ═══ MAIN SLIDE BUILDS ═══
function buildCards(){
  var grid=document.getElementById('cardsGrid'),fb=document.getElementById('cardsFilterBar');
  if(!grid)return;
  if(fb){
    fb.innerHTML='';
    ['all','Structure','Text','Media','Lists','Tables','Forms','Semantic'].forEach(function(c){
      var btn=document.createElement('button');btn.className='filter-btn'+(c==='all'?' active':'');btn.textContent=c==='all'?'All':c;
      btn.onclick=function(){fb.querySelectorAll('.filter-btn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');renderMainCards(c);};
      fb.appendChild(btn);
    });
  }
  renderMainCards('all');
}
function renderMainCards(cat){
  var grid=document.getElementById('cardsGrid'),prog=document.getElementById('cardsProgressRow');
  if(!grid)return;
  var filtered=cat==='all'?CARDS:CARDS.filter(function(c){return c.cat===cat;});
  grid.innerHTML='';
  filtered.forEach(function(c){
    var ri=CARDS.indexOf(c),learned=learnedCards.includes(ri);
    var card=document.createElement('div');card.className='flip-card'+(learned?' learned':'');
    card.innerHTML='<div class="flip-card-inner"><div class="flip-front"><div class="tag-display">'+esc(c.tag)+'</div><div class="tag-cat">'+c.cat+'</div><div class="tag-desc">'+c.desc+'</div></div><div class="flip-back"><div class="back-code">'+esc(c.code)+'</div><div class="card-btns"><button class="copy-btn">[c] Copy</button><button class="learn-btn'+(learned?' done':'')+'">'+( learned?'[v]':'Learn')+'</button></div></div></div>';
    card.onclick=function(){card.classList.toggle('flipped');unlockAchievement('first_flip');};
    card.querySelector('.copy-btn').onclick=function(e){e.stopPropagation();navigator.clipboard.writeText(c.code).then(function(){showToast('Copied!','success');});};
    card.querySelector('.learn-btn').onclick=function(e){e.stopPropagation();if(learnedCards.includes(ri))learnedCards=learnedCards.filter(function(x){return x!==ri;});else{learnedCards.push(ri);addXP(5,'Card learned');addCoins(2,'Card learned');}localStorage.setItem('htLearned',JSON.stringify(learnedCards));if(learnedCards.length===CARDS.length)unlockAchievement('all_learned');buildCards();};
    grid.appendChild(card);
  });
  if(prog)prog.textContent='['+learnedCards.length+'/'+CARDS.length+'] learned';
}
function buildExam(){
  var area=document.getElementById('examArea');if(!area)return;
  examIdx=0;examScore=0;
  var pool=examDiff==='hard'?ALL_EXAM_Q:examDiff==='medium'?ALL_EXAM_Q.filter(function(q){return q.diff!=='hard';}):ALL_EXAM_Q.filter(function(q){return q.diff==='easy';});
  examQuestions=pool.slice().sort(function(){return Math.random()-.5;}).slice(0,10);
  area.innerHTML='<div class="exam-header"><div class="diff-btn'+(examDiff==='easy'?' active':'')+'" onclick="setMainDiff(\'easy\',this)">Easy</div><div class="diff-btn'+(examDiff==='medium'?' active':'')+'" onclick="setMainDiff(\'medium\',this)">Medium</div><div class="diff-btn'+(examDiff==='hard'?' active':'')+'" onclick="setMainDiff(\'hard\',this)">Hard</div></div><div id="mEQ"></div>';
  renderMainExamQ();
}
function setMainDiff(d,btn){examDiff=d;document.querySelectorAll('.diff-btn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');buildExam();}
function renderMainExamQ(){
  var area=document.getElementById('mEQ');if(!area)return;
  if(examIdx>=examQuestions.length){
    var pct=Math.round(examScore/examQuestions.length*100),xpE=Math.round(pct/10)*5;
    var rank=pct>=90?{l:'[1] Expert',c:'#ca8a04'}:pct>=70?{l:'[2] Good',c:'#7c8db0'}:pct>=50?{l:'[3] OK',c:'#c2410c'}:{l:'[~] Study',c:'var(--red)'};
    unlockAchievement('exam_pass');if(pct===100)unlockAchievement('exam_100');if(examDiff==='hard')unlockAchievement('exam_hard');
    addXP(xpE,'Exam '+pct+'%');addCoins(5,'Exam passed');
    area.innerHTML='<div class="exam-result"><div class="result-score">'+pct+'%</div><div class="result-label">'+examScore+'/'+examQuestions.length+'</div><div class="result-rank" style="color:'+rank.c+';border:1px solid '+rank.c+';background:'+rank.c+'22">'+rank.l+'</div><div class="result-xp">+'+xpE+' XP</div><button class="btn-primary" onclick="buildExam()">[↺] Again</button></div>';
    return;
  }
  var q=examQuestions[examIdx],pct2=(examIdx/examQuestions.length*100).toFixed(0),oh='';
  q.opts.forEach(function(o,i){oh+='<button class="option-btn" onclick="answerMainExam('+i+',this)">'+o+'</button>';});
  area.innerHTML='<div class="exam-card"><div class="exam-progress"><div class="progress-bar"><div class="progress-fill" style="width:'+pct2+'%"></div></div><span class="progress-text">'+(examIdx+1)+'/'+examQuestions.length+'</span></div><div class="exam-question">'+q.q+'</div><div class="exam-tag">'+esc(q.tag)+'</div><div class="exam-options">'+oh+'</div></div>';
}
function answerMainExam(idx,btn){
  var q=examQuestions[examIdx],opts=document.querySelectorAll('#mEQ .option-btn');
  opts.forEach(function(b){b.disabled=true;});
  if(idx===q.ans){btn.classList.add('correct');examScore++;}else{btn.classList.add('wrong');opts[q.ans].classList.add('correct');addErrTag(q.tag);}
  setTimeout(function(){examIdx++;renderMainExamQ();},900);
}
function initEditor(){
  var ta=document.getElementById('codeEditor'),hl=document.getElementById('codeHighlight'),ln=document.getElementById('lineNumbers'),fr=document.getElementById('previewFrame');
  if(!ta)return;
  ta.value=localStorage.getItem('htCode')||'<h1>Hello!</h1>\n<p>Start writing HTML...</p>';
  function upHL(){hl.innerHTML=highlight(ta.value)+'\n';}function upLN(){var n=ta.value.split('\n').length,h='';for(var i=1;i<=n;i++)h+='<span class="line-num">'+i+'</span>';ln.innerHTML=h;}function doApply(){var doc=fr.contentDocument||fr.contentWindow.document;doc.open();doc.write(ta.value);doc.close();}
  upHL();upLN();doApply();
  ta.addEventListener('input',function(){localStorage.setItem('htCode',ta.value);upHL();upLN();var ac=document.getElementById('acList');handleAC(ta,ac,hl,ln);});
  ta.addEventListener('scroll',function(){hl.scrollTop=ta.scrollTop;hl.scrollLeft=ta.scrollLeft;ln.scrollTop=ta.scrollTop;});
  ta.addEventListener('keydown',function(e){editorKeydown(e,ta,document.getElementById('acList'),hl,ln);});
  ta.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();doApply();}if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();localStorage.setItem('htSlot0',ta.value);showToast('Saved','success');}});
  document.addEventListener('click',function(ev){if(!ev.target.closest('.snippet-btn')&&!ev.target.closest('#snippetDropdown'))document.getElementById('snippetDropdown')?.classList.remove('open');if(!ev.target.closest('.code-area'))document.getElementById('acList').style.display='none';});
}

// CARDS SHOP
var CARD_PACKS = [
  {id:'css',    name:'CSS Animations',  icon:'[A]', count:10, desc:'fadeIn, pulse, bounce, glow...', color:'#7c3aed', installed: true},
  {id:'flex',   name:'Flex & Grid',     icon:'[F]', count:10, desc:'display:flex, grid, place-items...', color:'#0891b2', installed: true},
  {id:'js',     name:'JavaScript',      icon:'[J]', count:10, desc:'querySelector, fetch, async/await...', color:'#f7df1e', installed: true},
  {id:'seo',    name:'SEO & Meta',      icon:'[S]', count:8,  desc:'og:title, viewport, canonical...', color:'#16a34a', installed: false},
  {id:'forms',  name:'Forms Pro',       icon:'[Fm]',count:12, desc:'validation, fieldset, datalist...', color:'#d97706', installed: false},
  {id:'a11y',   name:'Accessibility',   icon:'[Ac]',count:8,  desc:'aria-label, role, tabindex...', color:'#db2777', installed: false},
];
function openCardsShop() {
  var bg    = document.getElementById('cardsShopBg');
  var sheet = document.getElementById('cardsShopSheet');
  var list  = document.getElementById('cardsShopList');
  if (!bg || !sheet || !list) return;
  // Render pack list
  list.innerHTML = CARD_PACKS.map(function(p) {
    return '<div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);margin-bottom:10px">'
      + '<div style="width:44px;height:44px;border-radius:10px;background:'+p.color+'22;border:1px solid '+p.color+'44;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:.75rem;color:'+p.color+';flex-shrink:0">'+p.icon+'</div>'
      + '<div style="flex:1">'
      + '<div style="font-weight:600;font-size:.85rem;margin-bottom:2px">'+p.name+'</div>'
      + '<div style="font-size:.7rem;color:var(--text3);margin-bottom:4px">'+p.desc+'</div>'
      + '<div style="font-size:.68rem;color:var(--text3);font-family:var(--mono)">'+p.count+' cards</div>'
      + '</div>'
      + (p.installed
        ? '<div style="font-family:var(--mono);font-size:.7rem;color:var(--green);border:1px solid rgba(22,163,74,.3);padding:3px 8px;border-radius:20px">[v] Added</div>'
        : '<button onclick="installPack(\''+p.id+'\')" style="font-family:var(--mono);font-size:.7rem;color:var(--purple);border:1px solid rgba(124,58,237,.3);background:var(--purple-dim);padding:4px 10px;border-radius:20px;cursor:pointer">[+] Get</button>'
      )
      + '</div>';
  }).join('');
  bg.style.display = 'block';
  sheet.style.display = 'block';
  requestAnimationFrame(function() {
    requestAnimationFrame(function() { sheet.style.transform = 'translateY(0)'; });
  });
}
function closeCardsShop() {
  var bg    = document.getElementById('cardsShopBg');
  var sheet = document.getElementById('cardsShopSheet');
  if (!sheet) return;
  sheet.style.transform = 'translateY(100%)';
  setTimeout(function() {
    if (bg) bg.style.display = 'none';
    sheet.style.display = 'none';
  }, 350);
}
function installPack(id) {
  var p = CARD_PACKS.find(function(x){ return x.id===id; });
  if (!p) return;
  p.installed = true;
  showToast(p.name + ' coming soon!', 'success');
  openCardsShop(); // re-render
}

// ═══ UTILS ═══
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');}
function showToast(msg,type){var t=document.getElementById('toast');t.textContent=msg;t.className='toast show'+(type?' '+type:'');clearTimeout(t._timer);t._timer=setTimeout(function(){t.classList.remove('show');},2400);}
