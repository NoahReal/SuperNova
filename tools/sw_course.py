"""How Software Works: a real app, explained. Every lesson uses Noah's Family Table app
(repo NoahReal/Locallink-Noah-s-Version) as the worked example. No secrets: the app reads them from
environment variables and never stores them in the code, and none are quoted here."""
import glob, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'how-software-works')
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
BASE = {'picture': 100, 'tools': 200, 'web': 300, 'inside': 400, 'quality': 500, 'together': 600}
def L(id, title, unit, concepts, why, basic, how, deeper, context, qs, pre=None):
    N[unit] = N.get(unit, BASE[unit]) + 1
    fm = ['---', f'id: {id}', f'title: {title}', f'unit: {unit}', f'visuals: cmap:{" ; ".join(concepts)} | links'] + ([f'builds_on: {pre}'] if pre else []) + ['---', '']
    sec = lambda h, ps: [f'## {h}', ''] + [p + '\n' for p in (ps if isinstance(ps, list) else [ps])]
    body = sec('Why it matters', why) + sec('The basic idea', basic) + sec('In your app', how) + sec('Going deeper', deeper) + sec('In context', context)
    qb = []
    for q in qs:
        t = q.get('t', 'short'); lines = [f'Type: {t}', f'Q: {q["q"]}']
        if t == 'order': lines.append('Items: ' + ' ; '.join(q['items']))
        else:
            lines.append(f'A: {q["a"]}')
            if q.get('also'): lines.append('Also: ' + ' ; '.join(q['also']))
            if q.get('ch'): lines.append('Choices: ' + ' ; '.join(q['ch']))
        lines.append(f'Why: {q["why"]}'); qb.append('\n'.join(lines))
    first = basic if isinstance(basic, str) else basic[0]
    qb.append(f'Type: explain\nQ: Explain to a friend, in two to four sentences: {title[0].lower() + title[1:]}. Use Family Table as your example.\nModel: {first}')
    open(os.path.join(OUT, f'{N[unit]}-{id}.md'), 'w').write('\n'.join(fm + body) + '## Questions\n\n' + '\n\n'.join(qb) + '\n')

# ================= BASIC: the big picture =================
L('webapp', 'What a web app is', 'picture', ['Browser', 'Frontend', 'Backend', 'Database', 'Internet'],
  "Every app you use, from Instagram to your bank, is built from the same few parts. Once you can name them, any piece of software stops being a black box.",
  "A web app is a program split in two. The part you see runs in your browser and is called the frontend, or client. The part that stores data and does the heavy thinking runs on a computer somewhere else, called a server, and is called the backend. They talk to each other over the internet, and the backend keeps everything it needs to remember in a database.",
  ["Family Table, the grocery planner in your repository, is a textbook example. The `frontend` folder holds the pages a shopper sees: the 10-question setup, the weekly plan, the shopping list. The `backend` folder holds the server, which builds meal plans from store deals and checks allergies. The backend saves users, households, deals and plans in a database file.",
   "When Priya, one of the demo shoppers, taps \"Generate my week\", her browser sends a request to the backend, the backend works out a plan and saves it, and sends the result back for the frontend to draw on screen."],
  "This split is called the client-server model. It means one backend can serve thousands of browsers at once, and the data lives safely in one place instead of on each person's phone.",
  "Apps on your phone work the same way: the app is the frontend, and it talks to a backend in the cloud.",
  [dict(q='What is the part of a web app that runs in your browser called?', a='The frontend', also=['frontend', 'client', 'the client'], ch=['The backend', 'The database'], why='The frontend (or client) is what you see and tap.'),
   dict(q='Where does a web app keep the information it needs to remember, like users and plans?', a='In a database', also=['database', 'the database'], ch=['In the browser only', 'In the frontend code'], why='The backend saves lasting data in a database.'),
   dict(t='order', q='Put the steps of "Generate my week" in order.', items=['The shopper taps the button in the browser', 'The frontend sends a request to the backend', 'The backend builds the plan and saves it in the database', 'The frontend shows the plan'], why='Request goes out, work happens on the server, the answer comes back.')])

L('frontend', 'The frontend: what people see', 'picture', ['HTML', 'CSS', 'JavaScript', 'React', 'Components'],
  "The frontend is the part users judge you by. Knowing its three building blocks helps you talk to designers and developers and fix things yourself.",
  "Every web page is made of three languages. HTML is the structure: headings, buttons, lists. CSS is the style: colours, fonts, spacing, dark mode. JavaScript is the behaviour: what happens when you click, type or scroll. Frameworks like React help you build big pages out of small reusable pieces called components.",
  ["Family Table's frontend uses React. `frontend/index.html` is a nearly empty page with one box called `root`. `frontend/src/main.jsx` tells React to fill that box with the `App` component, and `App.jsx` decides which page to show. Styles live in `styles.css`, with Tailwind for quick layout classes.",
   "```jsx\ncreateRoot(document.getElementById('root')).render(\n  <BrowserRouter>\n    <App />\n  </BrowserRouter>\n)\n```",
   "Files ending in `.jsx` are JavaScript with HTML-like tags mixed in, which is how React describes what to draw."],
  "Before a site goes live, a build tool (Vite, in this app) bundles all these files into a few small, fast files in a folder called `dist`. Browsers load those, not your original source files.",
  "The same three building blocks power every site you visit; frameworks just organise them differently.",
  [dict(q='Which language controls colours, fonts and spacing on a web page?', a='CSS', ch=['HTML', 'JavaScript'], why='CSS is the style layer.'),
   dict(q='What does JavaScript add to a web page?', a='Behaviour: what happens when you click, type or scroll', t='recall', also=['behaviour', 'interactivity'], ch=['Colours and fonts', 'The page structure'], why='HTML is structure, CSS is style, JavaScript is behaviour.'),
   dict(q='Which framework does Family Table use to build its pages out of components?', a='React', ch=['Django', 'Angular'], why='`main.jsx` renders the React `App` component.')], pre='webapp')

L('backend', 'The backend: the kitchen', 'picture', ['Server', 'Python', 'FastAPI', 'Routes', 'Business logic'],
  "The backend is where the real work happens: rules, calculations and decisions. It's also where security lives, because users can't change code that runs on the server.",
  "If the frontend is the dining room, the backend is the kitchen. It receives orders (requests), follows the recipes (business logic), fetches ingredients from the pantry (the database), and sends back plates (responses). It runs on a server, a computer that is always on and connected to the internet.",
  ["Family Table's backend is written in Python using a framework called FastAPI. `backend/app/main.py` creates the app and plugs in five groups of routes, called routers: `auth` (signing in), `customer` (plans and lists), `team` (store staff), `admin` (head office) and `assistant` (the chat helper).",
   "The planning logic, which picks recipes from deals while respecting budget and allergies, lives in `backend/app/planner`. That's the business logic: the part that makes this app different from any other."],
  "Keeping important rules on the backend matters. If the allergy check ran only in the browser, a clever user could switch it off. On the server, nobody but you can change it.",
  "Popular backend languages include Python, JavaScript (Node.js), Java, Go and C#. They all do the same job.",
  [dict(q='Which programming language is Family Table\'s backend written in?', a='Python', ch=['JavaScript', 'Java'], why='The backend uses Python with the FastAPI framework.'),
   dict(q='Why should important rules, like allergy checks, run on the backend?', a='Users cannot change code that runs on the server', t='recall', also=['security', 'users cannot tamper with it'], ch=['The backend is faster to load', 'Browsers cannot do maths'], why='Anything in the browser can be changed by the user; the server is under your control.'),
   dict(q='What is a server?', a='A computer that is always on and connected to the internet, running the backend', t='recall', also=['a computer that runs the backend'], ch=['A type of database', 'A web browser'], why='Servers host the backend so it can answer requests at any time.')], pre='webapp')

L('database', 'The database: the app\'s memory', 'picture', ['Tables', 'Rows', 'Columns', 'SQL', 'SQLite'],
  "Without a database, an app would forget everything the moment it restarted. Almost every business system is a database with screens on top.",
  "A database stores information in tables, like spreadsheets. Each table holds one kind of thing; each row is one item; each column is one detail about it. Programs ask the database questions in a language called SQL, such as \"give me all deals at this store this week\".",
  ["Family Table uses SQLite, a database that lives in a single file (`demo.db`). Its 15 tables are defined in `backend/app/models.py`, including `User`, `Household`, `Store`, `Product`, `Deal`, `Recipe` and `MealPlan`.",
   "```python\nclass User(SQLModel, table=True):\n    id: Optional[int] = Field(default=None, primary_key=True)\n    email: str = Field(index=True, unique=True)\n    password_hash: str\n    role: str = \"customer\"  # customer | teammate | admin\n```",
   "Each line is a column. `id` is the primary key, a unique number for every user. `email` must be unique, so two accounts can't share one."],
  "SQLModel, the library used here, lets you describe tables as Python classes and writes the SQL for you. For bigger apps, teams switch from SQLite to a database server such as PostgreSQL, which handles many users writing at once.",
  "Your bank balance, your Instagram posts and your course marks all sit in database tables like these.",
  [dict(q='In a database table, what is one row?', a='One item, such as one user', t='recall', also=['one record', 'one item'], ch=['One kind of thing', 'One detail about every item'], why='Tables hold a kind of thing, rows are items, columns are details.'),
   dict(q='Which database does Family Table use?', a='SQLite', ch=['MongoDB', 'Excel'], why='SQLite keeps the whole database in one file.'),
   dict(q='What is a primary key?', a='A unique identifier for each row', t='recall', also=['unique id', 'a unique number for each row'], ch=['A password', 'The first column name'], why='The `id` column gives every row a unique number.')], pre='backend')

L('api', 'APIs: how frontend and backend talk', 'picture', ['API', 'Endpoint', 'Request', 'Response', 'JSON'],
  "APIs are how all software talks to other software, from your app's own pages to payment systems and AI models. Understanding them unlocks most of modern development.",
  "An API (application programming interface) is a menu of requests a program will accept. Each item on the menu is an endpoint, a web address such as `/api/plans/generate`. The frontend sends a request to an endpoint, and the backend sends back a response, usually written in JSON, a simple text format for data.",
  ["In Family Table, every backend address starts with `/api`. `frontend/src/lib/api.js` holds one small function the whole frontend uses to call them:",
   "```js\nres = await fetch(`/api${path}`, { method, credentials: 'include' })\n```",
   "When a page needs today's deals, it calls `api('/deals')`; to sign in it sends a POST to `/api/auth/login` with an email and password. FastAPI also builds automatic documentation of every endpoint at `/docs`."],
  "A JSON response looks like `{\"role\": \"customer\", \"onboarded\": true}`: names and values in curly brackets. Both JavaScript and Python read it easily, which is why it became the common language of the web.",
  "When Family Table asks Claude to write a plan summary, it is calling Anthropic's API in exactly the same way.",
  [dict(q='What does API stand for?', a='Application programming interface', also=['application programming interface'], ch=['Advanced program integration', 'Automatic page index'], why='An API is a menu of requests a program accepts.'),
   dict(q='What is an endpoint?', a='One web address in an API that accepts a certain request', t='recall', also=['an address in the API', 'a URL the API answers'], ch=['The last line of code', 'A database table'], why='For example, `/api/plans/generate`.'),
   dict(q='Which data format do most APIs use for responses?', a='JSON', ch=['PDF', 'CSV'], why='JSON is simple text that every language can read.')], pre='database')

L('repo-tour', 'Files, folders and a repository', 'picture', ['Repository', 'Folders', 'README', 'Source code', 'Config files'],
  "Opening someone's code for the first time is intimidating. Knowing the usual layout lets you find your way around any project in minutes.",
  "A repository (repo) is a project folder whose full history is tracked by Git. Most repos follow a pattern: a README explaining the project, folders for each part of the app, configuration files at the top, and tests. Source code is the human-written code; everything else is configuration, data or generated output.",
  ["Your Family Table repo is laid out like this: `README.md` (what it is and how to run it), `BLUEPRINT.md` (design notes), `DEPLOY.md` (how it goes live), `frontend/` (React), `backend/` (Python), `scripts/` (one-off data tools), `docs/` (screenshots), plus `Dockerfile`, `railway.json` and `.github/workflows/ci.yml` for building, hosting and testing.",
   "```text\nfrontend/src/App.jsx       which page to show\nbackend/app/main.py        the server starts here\nbackend/app/models.py      database tables\nbackend/tests/             automatic tests\n```"],
  "Files that start with a dot, like `.gitignore`, are hidden by default; they configure tools. `.md` files are Markdown, plain text with simple formatting that GitHub displays nicely.",
  "Start any unfamiliar repo with the README, then find where the program starts (`main.py`, `main.jsx`).",
  [dict(q='What is a repository?', a='A project folder whose history is tracked by Git', t='recall', also=['a project tracked by git', 'project folder with history'], ch=['A database', 'A web server'], why='A repo holds the code and every saved version of it.'),
   dict(q='Which file should you read first in an unfamiliar repo?', a='The README', also=['README.md', 'README'], ch=['package-lock.json', '.gitignore'], why='The README explains what the project is and how to run it.'),
   dict(q='Which file is where Family Table\'s backend server starts?', a='backend/app/main.py', also=['main.py'], ch=['frontend/index.html', 'README.md'], why='`main.py` creates the FastAPI app and plugs in the routers.')], pre='api')

# ================= BASIC: the tools =================
L('cli', 'The command line', 'tools', ['Terminal', 'Commands', 'cd', 'ls', 'Running programs'],
  "Developers spend much of their time typing commands. It looks scary, but a dozen commands cover most daily work.",
  "The command line (terminal) is a text window where you type instructions to the computer. Each command is a program name followed by options. `cd` changes folder, `ls` lists files, `mkdir` makes a folder. You also start programs this way, which is how developers run servers and tools.",
  ["The README for Family Table shows the commands to run it:",
   "```bash\ncd backend\npython -m venv .venv\n. .venv/bin/activate\npip install -r requirements.txt\nuvicorn app.main:app --reload --port 8001\n```",
   "In order: move into the backend folder; create a private Python environment; switch it on; install the libraries the app needs; start the server on port 8001. `--reload` restarts it every time you save a file."],
  "A virtual environment (`.venv`) keeps this project's libraries separate from other projects, so two apps needing different versions never clash.",
  "On a Mac the app is called Terminal; on Windows, PowerShell or Windows Terminal.",
  [dict(q='Which command changes the current folder?', a='cd', ch=['ls', 'mkdir'], why='cd stands for change directory.'),
   dict(q='What does `pip install -r requirements.txt` do?', a='Installs the Python libraries the project lists', t='recall', also=['installs dependencies', 'installs the libraries'], ch=['Starts the server', 'Deletes old files'], why='pip is Python\'s package installer; -r reads the list from a file.'),
   dict(t='order', q='Put the steps to start the backend in order.', items=['cd backend', 'Create the virtual environment', 'Install the requirements', 'Start the server with uvicorn'], why='Move to the folder, set up the environment, install, then run.')], pre='repo-tour')

L('packages', 'Packages and dependencies', 'tools', ['Libraries', 'pip', 'npm', 'Versions', 'Lock files'],
  "No one writes everything from scratch. Modern apps are mostly other people's code, and managing it is a core skill.",
  "A package (or library) is reusable code someone else wrote, like a toolkit. Your project's dependencies are the packages it needs. Package managers download them: pip for Python and npm for JavaScript. A dependency list says what you need; a lock file records the exact versions installed, so everyone gets the same thing.",
  ["Family Table's backend lists seven Python packages in `backend/requirements.txt`, such as `fastapi`, `uvicorn` (the server), `sqlmodel` (the database layer), `PyJWT` (sign-in tokens) and `anthropic` (the Claude AI library).",
   "The frontend lists its packages in `frontend/package.json`: `react`, `react-router-dom` (pages), `leaflet` (the store map), `recharts` (charts) and more. `package-lock.json` pins every exact version, so `npm ci` installs the same set on any computer."],
  "Packages can have security holes or disappear, so serious teams update them regularly and keep the list short. The downloaded packages themselves (`node_modules`, `.venv`) are never saved in the repo, which is why `.gitignore` lists them.",
  "This is like building a house with ready-made windows and doors instead of making your own.",
  [dict(q='Which package manager installs JavaScript packages?', a='npm', ch=['pip', 'git'], why='npm is the Node package manager; pip is for Python.'),
   dict(q='What is a lock file for?', a='To record the exact versions installed so everyone gets the same set', t='recall', also=['exact versions', 'pins versions'], ch=['To lock the app with a password', 'To stop anyone editing code'], why='`package-lock.json` pins every exact version.'),
   dict(q='Why is `node_modules` not saved in the repository?', a='It can be downloaded again from the dependency list, and it is huge', t='recall', also=['it is downloaded', 'too big', 'can be reinstalled'], ch=['It holds secrets', 'GitHub forbids it'], why='The list is saved; the downloaded files are rebuilt with npm install.')], pre='cli')

L('git', 'Git: saving versions of your work', 'tools', ['Git', 'Commit', 'History', '.gitignore', 'Diff'],
  "Git is like an unlimited undo button with notes. It lets you experiment without fear and see exactly who changed what and why.",
  "Git is a version control system. Each time you save a meaningful step, you make a commit: a snapshot of the whole project with a message describing the change. The history of commits lets you compare versions (a diff), go back in time, and work on several ideas at once.",
  ["Every change to Family Table was saved as commits, so the repo holds its full history. A typical day looks like:",
   "```bash\ngit status                 # what changed?\ngit add backend/app/planner\ngit commit -m \"Planner: respect the weekly budget\"\ngit push                   # send to GitHub\n```",
   "The `.gitignore` file tells Git what never to save: `node_modules/`, `.venv/`, the database file `*.db`, the `.env` file with secrets, and `.jwt_secret`."],
  "Good commit messages say why something changed, not just what. Small, frequent commits make it easy to find the change that broke something.",
  "Git was created in 2005 by Linus Torvalds to manage the Linux kernel; today almost all software uses it.",
  [dict(q='What is a commit?', a='A saved snapshot of the project with a message describing the change', t='recall', also=['snapshot', 'a saved version'], ch=['Uploading to the internet', 'Deleting old code'], why='Commits build up the project\'s history.'),
   dict(q='Which file tells Git what never to save?', a='.gitignore', also=['gitignore'], ch=['README.md', 'requirements.txt'], why='Family Table ignores node_modules, .venv, the database and .env.'),
   dict(q='Why must the `.env` file never be committed?', a='It holds secrets like API keys and passwords', t='recall', also=['secrets', 'api keys'], ch=['It is too large', 'Git cannot read it'], why='Anything committed can be seen by anyone with access to the repo, forever.')], pre='packages')

L('github', 'GitHub: repositories in the cloud', 'tools', ['GitHub', 'Push', 'Pull', 'Branches', 'Pull requests'],
  "GitHub is where most of the world's code lives and where teams work together. It's also your public portfolio as a developer.",
  "Git runs on your computer; GitHub is a website that hosts Git repositories online. You push commits up to GitHub and pull other people's changes down. Branches let you work on a feature separately from the main version, and a pull request asks teammates to review your branch before it's merged into main.",
  ["Your repo lives at github.com/NoahReal/Locallink-Noah-s-Version and is public, so anyone can read it. That's why secrets never go in it: the app reads them from the host's settings instead.",
   "Pushing to the `main` branch does two things automatically here: GitHub Actions runs the tests (`ci.yml`), and Railway rebuilds and redeploys the live site. One `git push` updates the world."],
  "Public repos are great for portfolios and open source; private repos are for client or company work. GitHub also hosts websites for free (GitHub Pages), which is how Supernova is published.",
  "GitLab and Bitbucket do the same job; Microsoft bought GitHub in 2018.",
  [dict(q='What is the difference between Git and GitHub?', a='Git tracks versions on your computer; GitHub hosts repositories online', t='recall', also=['git is the tool, github is the website'], ch=['They are the same thing', 'GitHub is a programming language'], why='Git is the tool; GitHub is a hosting service built around it.'),
   dict(q='What is a pull request?', a='A request for teammates to review a branch before merging it into main', t='recall', also=['asking to merge a branch', 'code review request'], ch=['Downloading the newest code', 'Deleting a branch'], why='Pull requests are how teams review changes.'),
   dict(q='What happens when Family Table code is pushed to main?', a='Tests run on GitHub Actions and Railway redeploys the site', t='recall', also=['tests run and the site redeploys', 'it deploys automatically'], ch=['Nothing until someone emails it', 'The database is deleted'], why='CI and deployment are both triggered by the push.')], pre='git')

L('localhost', 'Running it locally: localhost and ports', 'tools', ['localhost', 'Ports', 'Dev server', 'Proxy', 'Hot reload'],
  "Developers build and test on their own computer before anything goes live. Understanding localhost and ports explains those strange addresses like localhost:5174.",
  "`localhost` means \"this computer\". A port is a numbered door on a computer; each running program listens at its own door, so several can run at once. A dev server runs your app locally and reloads it instantly when you change code.",
  ["Family Table runs two programs while you develop. The backend listens on port 8001; the React dev server (Vite) on port 5174. You open http://localhost:5174 in your browser.",
   "```js\nserver: { port: 5174, proxy: { '/api': 'http://localhost:8001' } }\n```",
   "This line from `vite.config.js` is a proxy: any request the frontend makes to `/api` is forwarded to the backend's door. The ports were picked so it can run alongside LocalLink, which uses 5173 and 8000."],
  "On the live site there's only one door: the built frontend and the API are served by the same backend, so the proxy isn't needed.",
  "Common ports: 80 for normal web traffic (HTTP), 443 for secure web traffic (HTTPS).",
  [dict(q='What does localhost mean?', a='This computer', also=['your own computer', 'the local machine'], ch=['A free web host', 'The nearest server'], why='localhost always points back to the machine you\'re on.'),
   dict(q='Which port does Family Table\'s backend use when running locally?', a='8001', ch=['5174', '443'], why='The frontend uses 5174; the backend 8001.'),
   dict(q='What does the Vite proxy do?', a='Forwards /api requests from the frontend to the backend', t='recall', also=['sends api requests to the backend'], ch=['Hides your IP address', 'Speeds up the internet'], why='It connects the two local programs.')], pre='cli')

L('secrets', 'Secrets and environment variables', 'tools', ['Secrets', 'API keys', 'Environment variables', '.env', 'Rotation'],
  "Leaked keys are one of the most common and expensive mistakes in software: bots scan GitHub for them within minutes. Handling secrets properly is non-negotiable.",
  "A secret is anything that grants access: API keys, passwords, signing keys. Secrets never go in code. Instead, the program reads them from environment variables, settings given to the program when it starts. Locally they often sit in a `.env` file that Git ignores; on the live server they're entered in the host's dashboard.",
  ["Family Table follows this rule. `backend/app/config.py` reads every secret from the environment:",
   "```python\nJWT_SECRET = os.getenv(\"JWT_SECRET\") or _local_secret()\nAI_ENABLED = os.getenv(\"AI_SUMMARY\", \"on\").lower() != \"off\"\n```",
   "The Claude key is also read from the environment by the `anthropic` library, and is optional: without it, the app writes plan summaries from a template. If `JWT_SECRET` isn't set, the app generates a random one and stores it in a private file, `.jwt_secret`, which `.gitignore` excludes. DEPLOY.md lists the variables to set in Railway."],
  "If a key ever leaks, rotate it: create a new one and cancel the old one immediately. Deleting it from the code isn't enough, because it stays in the Git history.",
  "Banks, Stripe and AI companies all scan public code for their keys and disable them when found.",
  [dict(q='Where should an app read its API keys from?', a='Environment variables', also=['environment', 'env vars', 'the environment'], ch=['A comment in the code', 'The README'], why='Keys stay out of the code and are set on each machine.'),
   dict(q='What should you do if an API key is pushed to GitHub by mistake?', a='Rotate it: create a new key and cancel the old one', t='recall', also=['rotate it', 'revoke it', 'cancel the key'], ch=['Just delete the line', 'Make the repo private and carry on'], why='Old commits keep the key; only cancelling it makes it useless.'),
   dict(q='What does Family Table do if no Claude key is set?', a='Writes summaries from a template instead', t='recall', also=['uses a template', 'template fallback'], ch=['Crashes', 'Asks the user for a key'], why='The AI feature is optional, with a fallback.')], pre='git')

# ================= MODERATE: how the web works =================
L('dns', 'Domains and DNS: the internet\'s phone book', 'web', ['Domain', 'DNS', 'IP address', 'A record', 'CNAME'],
  "Every time you type a web address, DNS quietly turns it into a number computers can use. When a site \"doesn't load\" after a launch, DNS is often why.",
  "Computers find each other by IP addresses, numbers like 104.21.3.7. Domain names like atlanticgroceryproject.food are for humans. DNS (the Domain Name System) is a worldwide directory that translates names into addresses. You buy a domain from a registrar, then add DNS records saying where it points: an A record points to an IP address; a CNAME points to another name.",
  ["Family Table's planned address is atlanticgroceryproject.food. DEPLOY.md explains the setup: in Railway, open Settings, Networking, Custom Domain, and Railway shows a DNS record to add at the registrar, usually a CNAME pointing the domain at Railway's own address.",
   "When someone visits, their computer asks a DNS resolver \"where is atlanticgroceryproject.food?\", gets Railway's address back, and connects there. Answers are cached for a while (the TTL), which is why DNS changes can take minutes to hours to reach everyone."],
  "DNS is also why a domain can be pointed at a different host without users noticing. It's how the same SuperNova repo can appear at noahreal.github.io.",
  "The .food, .ca and .com parts are top-level domains, run by different organisations.",
  [dict(q='What does DNS translate domain names into?', a='IP addresses', also=['ip addresses', 'numbers computers use'], ch=['Passwords', 'Web pages'], why='DNS is the internet\'s phone book.'),
   dict(q='What does a CNAME record do?', a='Points one domain name at another name', t='recall', also=['points to another domain', 'alias'], ch=['Points directly to an IP address', 'Stores the website files'], why='An A record points to an IP; a CNAME to another name.'),
   dict(q='Why can DNS changes take time to reach everyone?', a='Answers are cached for a while (the TTL)', t='recall', also=['caching', 'ttl'], ch=['DNS servers are slow computers', 'Registrars check by hand'], why='Resolvers keep old answers until they expire.')], pre='github')

L('http', 'HTTP: requests, methods and status codes', 'web', ['HTTP', 'GET', 'POST', 'Status codes', 'Headers'],
  "Every click on the web is an HTTP request. Knowing the methods and status codes lets you read error messages and debug apps.",
  "HTTP is the language browsers and servers use. Each request has a method saying what you want to do: GET to read, POST to create, PUT or PATCH to update, DELETE to remove. Each response has a status code: 200 means OK, 401 means not signed in, 403 means not allowed, 404 means not found, 500 means the server broke.",
  ["Family Table's routers use all the methods. In `routers/admin.py`: `GET /deals` lists deals, `POST /deals` creates one, `PUT /deals/{id}` updates it, `DELETE /deals/{id}` removes it. That set of four is called CRUD: create, read, update, delete.",
   "`api.js` turns status codes into plain messages for shoppers. A 401 means the session ended, so the app signs the person out gracefully; a 500 or a network failure shows \"We couldn't reach the server just now\"."],
  "Requests also carry headers, extra labels such as the language (`X-Lang` in this app) or the type of data being sent (`Content-Type: application/json`).",
  "You see these codes in everyday life: \"404 page not found\" is HTTP's most famous error.",
  [dict(q='Which HTTP method is used to create something new?', a='POST', ch=['GET', 'DELETE'], why='GET reads, POST creates, PUT/PATCH updates, DELETE removes.'),
   dict(q='What does status code 401 mean?', a='Not signed in', also=['unauthorized', 'not authenticated'], ch=['Page not found', 'Server error'], why='401 is unauthorised; 404 not found; 500 server error.'),
   dict(q='What does CRUD stand for?', a='Create, read, update, delete', also=['create read update delete'], ch=['Code, run, upload, deploy', 'Client, router, user, database'], why='The four basic data operations.')], pre='api')

L('https', 'HTTPS and keeping data safe in transit', 'web', ['HTTPS', 'Encryption', 'Certificates', 'Padlock', 'Secure cookies'],
  "Without HTTPS, anyone on the same Wi-Fi could read passwords as they travel. Browsers now warn visitors away from sites without it.",
  "HTTPS is HTTP with encryption (TLS). The connection is scrambled so only your browser and the server can read it. The server proves who it is with a certificate, issued by a trusted authority; the padlock in the address bar means the certificate checked out.",
  ["DEPLOY.md's launch checklist includes \"the padlock shows\": Railway issues a free certificate for the custom domain automatically.",
   "The app also sets `COOKIE_SECURE=1` in production, which tells browsers to send the sign-in cookie only over HTTPS, never plain HTTP. GitHub Pages does the same for Supernova with its Enforce HTTPS setting."],
  "Encryption in transit protects data while it travels; it doesn't protect data stored on the server, which needs its own care (like hashing passwords).",
  "Let's Encrypt, a non-profit, made free certificates standard in 2015, which is why almost every site now uses HTTPS.",
  [dict(q='What does the padlock in the browser mean?', a='The connection is encrypted and the site\'s certificate checked out', t='recall', also=['encrypted connection', 'https is working'], ch=['The site is free of viruses', 'The site is government-approved'], why='It confirms encryption and identity, not that the site is trustworthy.'),
   dict(q='What does COOKIE_SECURE=1 do in Family Table?', a='Sends the sign-in cookie only over HTTPS', t='recall', also=['cookie only over https'], ch=['Encrypts the database', 'Blocks all cookies'], why='It keeps the session cookie off unencrypted connections.'),
   dict(q='What proves a website\'s identity in HTTPS?', a='A certificate', also=['certificate', 'ssl certificate', 'tls certificate'], ch=['A password', 'A cookie'], why='Certificates are issued by trusted authorities.')], pre='dns')

L('deploy', 'Hosting and deployment', 'web', ['Hosting', 'Deployment', 'Build', 'Health check', 'Environment'],
  "Code on your laptop helps no one. Deployment is the step that turns it into something people can use, and doing it automatically saves hours.",
  "Hosting means running your app on a server that's always online. Deployment is the process of getting a new version there: build it, copy it, start it, check it's healthy. Platforms like Railway, Render, Vercel and Heroku do most of this for you, often on every push to GitHub.",
  ["DEPLOY.md describes Family Table's pipeline on Railway: build the frontend (`npm run build`), install the backend (`pip install`), copy the built site in, then start with `python -m app.serve`. `railway.json` sets a health check at `/api/health`: Railway calls it, and only switches traffic to the new version once it answers.",
   "`app/serve.py` reads the port Railway assigns (`$PORT`) and starts uvicorn on it. `DEMO_RESET_HOURS=24` rebuilds the demo data daily, so visitors can't permanently break it."],
  "Production (live) and development (your laptop) differ in settings, not code: environment variables switch secure cookies on, set the secret key, and point at the real database.",
  "Big companies deploy many times a day this way; it's called continuous deployment.",
  [dict(q='What is a health check?', a='An address the host calls to confirm the new version is working before sending traffic to it', t='recall', also=['a check the app is running', '/api/health'], ch=['A virus scan', 'A doctor\'s note'], why='Railway calls /api/health before switching traffic.'),
   dict(q='Which platform hosts Family Table?', a='Railway', ch=['GitHub Pages', 'Shopify'], why='railway.json and DEPLOY.md set up Railway.'),
   dict(t='order', q='Put Family Table\'s deployment steps in order.', items=['Build the frontend', 'Install the backend packages', 'Start the server with python -m app.serve', 'Railway checks /api/health'], why='Build, install, start, then confirm.')], pre='https')

L('docker', 'Docker and containers', 'web', ['Docker', 'Image', 'Container', 'Dockerfile', 'Multi-stage build'],
  "\"It works on my machine\" is a classic developer excuse. Containers fix it by shipping the app together with everything it needs.",
  "A container is a sealed box holding your app plus the exact system, language version and libraries it needs, so it runs the same everywhere. A Dockerfile is the recipe for building that box (an image); running an image makes a container.",
  ["Family Table's `Dockerfile` has two stages. Stage one starts from a Node image, installs the frontend packages and builds the site. Stage two starts from a Python image, installs the backend, copies in only the built site from stage one, and sets the start command.",
   "```dockerfile\nFROM node:22-slim AS web\nRUN npm ci && npm run build\nFROM python:3.13-slim\nCOPY --from=web /web/dist frontend/dist\nCMD [\"python\", \"-m\", \"app.serve\"]\n```",
   "The final box contains Python, the backend and the finished website, but not Node or the frontend source, which keeps it small."],
  "This is a multi-stage build. A `.dockerignore` file, like `.gitignore`, keeps junk such as `node_modules` out of the box.",
  "Containers power most cloud services; Kubernetes is the system big companies use to run thousands of them.",
  [dict(q='What is a container?', a='A sealed box with the app and everything it needs, so it runs the same everywhere', t='recall', also=['packaged app with its environment'], ch=['A type of database', 'A browser tab'], why='Containers end "it works on my machine".'),
   dict(q='What is a Dockerfile?', a='The recipe for building a container image', t='recall', also=['instructions to build an image', 'recipe'], ch=['A log file', 'A password file'], why='Each line is a step in building the image.'),
   dict(q='Why does Family Table\'s Dockerfile use two stages?', a='To build the frontend with Node, then ship only the result with Python, keeping the image small', t='recall', also=['smaller image', 'build then copy'], ch=['Docker requires two stages', 'To run two websites'], why='Node is only needed to build; the final image needs only the output.')], pre='deploy')

# ================= MODERATE: inside the app =================
L('passwords', 'Signing in: how passwords are stored', 'inside', ['Hashing', 'Salt', 'PBKDF2', 'Verification', 'Breaches'],
  "Companies get hacked. Whether that leaks your actual password depends entirely on how it was stored.",
  "Good apps never store your password. They store a hash: the result of a one-way mathematical scramble. When you sign in, the app hashes what you typed and compares the results. A salt, random data added before hashing, makes every hash unique, so identical passwords look different and pre-computed cracking tables don't work.",
  ["Family Table hashes passwords in `backend/app/auth.py` with PBKDF2, a slow hash built into Python, run 120,000 times:",
   "```python\nsalt = os.urandom(16)\ndk = hashlib.pbkdf2_hmac(\"sha256\", pw.encode(), salt, _ITER)\nreturn f\"{salt.hex()}${dk.hex()}\"\n```",
   "The `User` table's `password_hash` column stores only the salt and the hash. Verification uses `hmac.compare_digest`, which takes the same time whether the first or last character is wrong, so attackers can't learn anything from timing."],
  "Slowness is a feature: 120,000 rounds barely delay one sign-in but make guessing billions of passwords impractical.",
  "This is why sites can reset your password but never email it to you: they don't know it.",
  [dict(q='What does a good app store instead of your password?', a='A hash of it', also=['hash', 'a hashed password', 'password hash'], ch=['The password, encrypted', 'The password in plain text'], why='Hashes are one-way; the password can\'t be recovered from them.'),
   dict(q='What is a salt?', a='Random data added before hashing so identical passwords get different hashes', t='recall', also=['random data', 'random value added'], ch=['A secret key in the code', 'A password rule'], why='Salts defeat pre-computed cracking tables.'),
   dict(q='Why is it good that PBKDF2 is slow?', a='It makes guessing huge numbers of passwords impractical', t='recall', also=['slows down attackers', 'harder to brute force'], ch=['It saves server power', 'It looks more professional'], why='One login is fine; billions of guesses are not.')], pre='secrets')

L('sessions', 'Staying signed in: cookies and tokens', 'inside', ['Session', 'Cookie', 'JWT', 'Signature', 'Expiry'],
  "Web requests don't remember each other. Sessions are how an app knows that the person asking for their plan is the same person who signed in a minute ago.",
  "After you sign in, the server gives your browser a token: a small piece of data proving who you are. The browser stores it in a cookie and sends it with every request. A JWT (JSON Web Token) contains your user id and role, signed with the server's secret key so it can't be forged or edited.",
  ["Family Table issues a JWT in a cookie called `ft_session` that lasts 12 hours (`JWT_TTL_HOURS = 12` in `config.py`). It's signed with `JWT_SECRET`, which is why that secret must stay private: anyone who had it could create a token for the admin account.",
   "The cookie is marked HTTP-only, so page scripts can't read it, and Secure in production. `api.js` sends it with `credentials: 'include'`. When it expires, the server answers 401 and the app shows the sign-in page."],
  "The signature is what makes this safe: if someone changes \"customer\" to \"admin\" inside the token, the signature no longer matches and the server rejects it.",
  "\"Remember me\" on any site is just a longer-lived token.",
  [dict(q='Where does the browser keep Family Table\'s sign-in token?', a='In a cookie', also=['cookie', 'ft_session cookie'], ch=['In the URL', 'In the database'], why='The ft_session cookie is sent with every request.'),
   dict(q='Why can\'t a user edit their JWT to become an admin?', a='The token is signed with a secret key, so changes break the signature', t='recall', also=['signature', 'it is signed'], ch=['JWTs are encrypted with a password', 'The browser blocks it'], why='The server checks the signature on every request.'),
   dict(q='How long does a Family Table session last?', a='12 hours', also=['12'], ch=['5 minutes', '30 days'], why='JWT_TTL_HOURS = 12.')], pre='passwords')

L('roles', 'Roles and permissions', 'inside', ['Authentication', 'Authorization', 'Roles', 'Guards', 'Least privilege'],
  "Most data leaks aren't clever hacks; they're one user seeing another's data because a permission check was missing.",
  "Authentication answers \"who are you?\" (signing in). Authorisation answers \"what are you allowed to do?\". Apps give users roles and check them before every sensitive action. The principle of least privilege says each role gets only what it needs.",
  ["Family Table has three roles, stored in the `role` column: `customer` (plans and lists), `teammate` (one store's restock and markdowns) and `admin` (head office: deals, products, analytics). The backend checks the role on every team and admin endpoint, and teammates only see their own `store_id`.",
   "The frontend also has a `Guard` component in `App.jsx` that hides pages a role can't use. That's for convenience only; the real protection is the backend check, because frontend code can be bypassed."],
  "Always enforce permissions on the server, and test them: Family Table's tests sign in as each role and confirm the right doors open and close.",
  "Your school's systems work the same way: students, instructors and administrators see different things.",
  [dict(q='What is the difference between authentication and authorisation?', a='Authentication checks who you are; authorisation checks what you can do', t='recall', also=['who you are vs what you can do'], ch=['They mean the same thing', 'Authorisation is signing in'], why='Sign-in is authentication; permissions are authorisation.'),
   dict(q='Name Family Table\'s three roles.', a='Customer, teammate and admin', t='recall', also=['customer teammate admin', 'shopper, teammate, admin'], ch=['User, guest, owner', 'Reader, writer, editor'], why='Stored in the User table\'s role column.'),
   dict(q='Why isn\'t the frontend Guard enough to protect admin pages?', a='Frontend code can be bypassed, so the backend must check too', t='recall', also=['the backend must enforce it', 'users can bypass the frontend'], ch=['React is slow', 'Guards only work on phones'], why='Only server-side checks are real security.')], pre='sessions')

L('relations', 'How data connects: relationships', 'inside', ['Foreign keys', 'One-to-many', 'Many-to-many', 'Joins', 'Indexes'],
  "Real data is connected: users have households, plans have meals, recipes have ingredients. Modelling those links well is what makes an app fast and correct.",
  "Tables link to each other with foreign keys: a column holding another table's id. One-to-many means one row links to many (one user, many plans). Many-to-many needs a linking table (recipes and ingredients). A join is a query that combines linked tables. An index is like a book's index, making lookups by a column fast.",
  ["In `models.py`, `Household` has `user_id = Field(foreign_key=\"user.id\")`: each household belongs to one user. `MealPlan` links to a household; `MealPlanItem` links each meal to its plan and recipe. `RecipeIngredient` is the linking table between `Recipe` and `Product`, a many-to-many.",
   "`email` has `index=True` because sign-in looks users up by email; the index makes that instant even with millions of users."],
  "Designing tables like this is called normalisation: store each fact once and link to it, so updating a price in one place updates it everywhere.",
  "Spreadsheet users often hit the limits of a single sheet; databases solve it with linked tables.",
  [dict(q='What is a foreign key?', a='A column holding the id of a row in another table', t='recall', also=['a link to another table'], ch=['A password for the database', 'A key from another country'], why='e.g. Household.user_id points to User.id.'),
   dict(q='Which kind of relationship needs a linking table?', a='Many-to-many', also=['many to many'], ch=['One-to-one', 'One-to-many'], why='RecipeIngredient links recipes and products.'),
   dict(q='Why does the email column have an index?', a='To make looking users up by email fast', t='recall', also=['fast lookups', 'speed'], ch=['To make emails unique', 'To encrypt emails'], why='Indexes speed up searches on a column.')], pre='database')

L('react-state', 'React components and state', 'inside', ['Components', 'Props', 'State', 'Effects', 'Context'],
  "Modern interfaces change constantly as you click and type. React's idea of state is what keeps the screen in sync with the data.",
  "A React component is a function that returns what to draw. Props are inputs passed in from outside; state is data the component remembers and can change (with `useState`). When state changes, React redraws only what changed. Effects (`useEffect`) run code after drawing, such as loading data. Context shares state across many components.",
  ["`frontend/src/lib/app.jsx` holds the app-wide state in a context: who's signed in (`me`), the theme and large-text setting.",
   "```jsx\nconst [theme, setTheme] = useState(() => readPref('ft-theme', 'light'))\nuseEffect(() => { document.documentElement.dataset.theme = theme }, [theme])\n```",
   "When the user toggles dark mode, `setTheme` updates the state; the effect then applies the new theme to the page and saves it, and every component using the context redraws."],
  "Thinking in state (\"what data decides what's on screen?\") is the key mental shift in front-end work, and it applies to Vue, Svelte and mobile frameworks too.",
  "React was released by Facebook (Meta) in 2013 and is now the most widely used front-end library.",
  [dict(q='What is state in React?', a='Data a component remembers and can change, which redraws the screen when it changes', t='recall', also=['remembered data', 'data that changes'], ch=['The CSS file', 'The server\'s database'], why='useState creates state.'),
   dict(q='Which React hook runs code after drawing, such as saving the theme?', a='useEffect', ch=['useState', 'useRouter'], why='Effects handle side effects after render.'),
   dict(q='What does a React context do?', a='Shares state across many components', t='recall', also=['shares data across the app', 'global state'], ch=['Connects to the database', 'Translates text'], why='app.jsx shares the signed-in user and theme.')], pre='frontend')

L('routing', 'Pages and routing in a single-page app', 'inside', ['SPA', 'Router', 'URLs', 'Deep links', 'Fallback'],
  "Modern web apps feel instant because they don't reload the page. Routing is how they still give every screen its own address you can bookmark.",
  "A single-page app (SPA) loads once, then JavaScript swaps the content as you move around. A router maps each URL path, like `/plan` or `/list`, to a page component. A deep link is opening a URL like `/plan` directly, which needs the server's help.",
  ["Family Table uses React Router (`BrowserRouter` in `main.jsx`). `App.jsx` lists the routes and wraps role-specific ones in `Guard`.",
   "If someone opens atlanticgroceryproject.food/plan directly, the server has no file called `plan`. DEPLOY.md explains the fix: FastAPI serves `index.html` for any unknown path, React Router reads `/plan` and shows the right page. A test, `test_spa.py`, checks this fallback."],
  "Supernova uses a simpler hash router (`#/c/history`), which needs no server help because the part after `#` never reaches the server.",
  "Gmail, Google Maps and most dashboards are single-page apps.",
  [dict(q='What is a single-page app?', a='An app that loads once and swaps content with JavaScript instead of reloading pages', t='recall', also=['spa', 'no page reloads'], ch=['A website with one page of text', 'An app with one user'], why='It feels faster because it avoids full reloads.'),
   dict(q='Why does the server send index.html for unknown paths like /plan?', a='So React Router can show the right page for deep links', t='recall', also=['deep links', 'spa fallback'], ch=['To hide errors', 'To save bandwidth'], why='The router, not the server, knows the pages.'),
   dict(q='Which library handles routing in Family Table?', a='React Router', also=['react-router-dom', 'react router'], ch=['Leaflet', 'Recharts'], why='BrowserRouter wraps the app in main.jsx.')], pre='react-state')

# ================= ADVANCED: quality =================
L('testing', 'Automated testing', 'quality', ['Unit tests', 'Integration tests', 'End-to-end tests', 'pytest', 'Assertions'],
  "Every change risks breaking something that used to work. Automated tests catch it in seconds instead of in front of a client.",
  "A test is code that runs your code and checks the result with assertions. Unit tests check one small function; integration tests check parts working together, such as a request through the API to the database; end-to-end tests drive the real app in a browser like a user would.",
  ["Family Table has all three. `backend/tests/test_planner.py` tests the planner; `test_api.py` signs in as each role and walks through the app:",
   "```python\nplan = c.post(\"/api/plans/generate\", json={}).json()\nassert len(plan[\"meals\"]) == 5\nfor m in plan[\"meals\"]:\n    assert all(i[\"key\"] != \"peanut_butter\" for i in m[\"ingredients\"])\n```",
   "That second check proves Priya's peanut allergy is respected in every generated plan. `frontend/e2e/smoke.mjs` uses Playwright to click through the real site in English and French, on desktop and phone sizes."],
  "Tests for safety rules, like allergies or permissions, are the most valuable: they turn \"we think it's safe\" into \"we check it's safe on every change\".",
  "Supernova has the same kind of suite in `tests/run_tests.py`.",
  [dict(q='What is an assertion in a test?', a='A check that a result is what you expect', t='recall', also=['a check', 'expected result check'], ch=['A comment in the code', 'An error message'], why='If an assertion fails, the test fails.'),
   dict(q='What does Family Table\'s allergy test check?', a='No peanut ingredient appears in a peanut-allergic household\'s plan', t='recall', also=['no peanuts in priya plan', 'allergy respected'], ch=['That plans load quickly', 'That prices are low'], why='Safety rules deserve automatic checks.'),
   dict(q='Which kind of test drives the real app in a browser?', a='End-to-end test', also=['end to end', 'e2e', 'smoke test'], ch=['Unit test', 'Lint check'], why='smoke.mjs uses Playwright to click through the site.')], pre='roles')

L('ci', 'Continuous integration', 'quality', ['CI', 'GitHub Actions', 'Workflows', 'Pipelines', 'Green builds'],
  "Tests only help if they actually run. CI runs them automatically on every change, so broken code never quietly reaches users.",
  "Continuous integration (CI) means every push is automatically built and tested on a clean machine. A workflow file describes the steps. If any step fails, the change is marked red and the team fixes it before it goes live.",
  ["`.github/workflows/ci.yml` runs on every push and pull request. GitHub starts a fresh Ubuntu machine and: installs Python and Node, runs the backend tests with pytest, checks no emoji slipped into the site, builds the frontend, starts the real app with a throwaway test secret, and runs the browser smoke test.",
   "It uses caches for pip and npm so repeat runs are fast, and a 20-minute timeout so a stuck run can't go forever. The workflow sets `AI_SUMMARY: off` so tests never call the paid AI service."],
  "Pairing CI with automatic deployment is called CI/CD. Teams often block merging a pull request until CI is green.",
  "GitHub Actions is free for public repos, which makes good practice cheap.",
  [dict(q='What does continuous integration do?', a='Automatically builds and tests every change on a clean machine', t='recall', also=['runs tests automatically', 'tests every push'], ch=['Deploys without testing', 'Writes code for you'], why='CI catches breakage before it reaches users.'),
   dict(q='Which file defines Family Table\'s CI steps?', a='.github/workflows/ci.yml', also=['ci.yml'], ch=['Dockerfile', 'railway.json'], why='GitHub Actions reads workflows from .github/workflows.'),
   dict(q='Why does the CI workflow set AI_SUMMARY to off?', a='So tests never call the paid AI service', t='recall', also=['avoid ai costs', 'no ai calls in tests'], ch=['AI is not allowed on GitHub', 'To make the site faster'], why='Tests should be free, fast and predictable.')], pre='testing')

L('ai-app', 'Using AI responsibly inside an app', 'quality', ['LLM', 'API call', 'Grounding', 'Fallbacks', 'Human oversight'],
  "Adding AI is easy; adding it safely is the hard part. Family Table is a good model of how to do it.",
  "Large language models (LLMs) like Claude are called through an API: send text, get text back. They're good at writing and explaining, but can be wrong. Responsible apps ground the model in facts the app already knows, keep decisions that matter (prices, safety) in normal code, and work even when the AI is unavailable.",
  ["Family Table's assistant (`backend/app/assistant.py`) is \"deterministic first\": common requests like \"swap Thursday\" or \"am I under budget?\" are handled by rules that call the same planner the site uses, so answers are exact and work with no AI key, in English or French.",
   "Only open questions go to Claude, with just that household's plan facts as context. The plan summary works the same way: Claude rewrites facts the planner produced, and allergy rulings always come from human-verified product data, never from the model. Without a key, a template writes the summary."],
  "This pattern, AI for language and code for decisions, with a fallback, is how serious companies ship AI features.",
  "The same idea applies to Supernova's tutor: it explains and grades explanations, but the lessons and answers come from checked content.",
  [dict(q='What does "deterministic first" mean in Family Table\'s assistant?', a='Common requests are handled by exact rules before any AI is used', t='recall', also=['rules first', 'rules before ai'], ch=['The AI answers everything', 'Only experts can use it'], why='Rules give exact, reliable answers.'),
   dict(q='Which decisions does Family Table never leave to the AI?', a='Allergy rulings and prices', t='recall', also=['allergies', 'safety and prices', 'allergy rulings'], ch=['The wording of summaries', 'Greeting messages'], why='Safety and money stay in verified code and data.'),
   dict(q='What happens to the plan summary if no AI key is set?', a='A template writes it', also=['template', 'uses a template'], ch=['The page breaks', 'It is left blank'], why='Every AI feature needs a fallback.')], pre='ci')

L('privacy', 'Privacy by design', 'quality', ['Personal data', 'Synthetic data', 'k-anonymity', 'Data minimisation', 'Consent'],
  "Apps collect sensitive data: allergies, budgets, locations. Designing for privacy from the start avoids leaks, fines and lost trust.",
  "Privacy by design means building protection in from day one. Collect only what you need (data minimisation), show aggregate statistics rather than individuals, use fake (synthetic) data for demos, and be clear about what you collect. k-anonymity means never showing a statistic that describes fewer than k people.",
  ["Family Table's demo uses only synthetic stores, prices and households, labelled \"(Demo)\". Head-office analytics hide any group under 10 households: `K_ANON_MIN = 10` in `config.py`.",
   "Missing-item reports from shoppers are anonymous signals to store teammates, and the README notes that allergen decisions use only human-verified product tags."],
  "In Canada, PIPEDA governs how businesses handle personal information; similar laws exist worldwide. Health information, like allergies, deserves extra care.",
  "Supernova's pilot-study export and its plan for anonymous learning analytics follow the same principles.",
  [dict(q='What does k-anonymity mean?', a='Never showing a statistic that describes fewer than k people', t='recall', also=['minimum group size', 'hide small groups'], ch=['Encrypting all data', 'Deleting data after k days'], why='Small groups could identify individuals.'),
   dict(q='What is Family Table\'s minimum group size for analytics?', a='10 households', also=['10', 'ten'], ch=['1 household', '1,000 households'], why='K_ANON_MIN = 10.'),
   dict(q='Which Canadian law governs how businesses handle personal information?', a='PIPEDA', ch=['GDPR', 'HIPAA'], why='GDPR is the EU\'s law; HIPAA is US health privacy.')], pre='ai-app')

L('a11y', 'Accessibility and languages', 'quality', ['Accessibility', 'Contrast', 'Screen readers', 'Internationalisation', 'Responsive design'],
  "About one in five people has a disability, and many more use apps in a second language or on a small screen. Accessible apps simply work for more customers.",
  "Accessibility (a11y) means anyone can use the app: enough colour contrast, text that can be enlarged, everything reachable by keyboard, and labels screen readers can announce. Internationalisation (i18n) means building so the app can be translated. Responsive design adapts the layout to any screen size.",
  ["Family Table has a large-text mode and dark mode (both saved in `app.jsx`), and its blueprint mentions a WCAG AA contrast pass. Every page works in English and French: `lib/i18n.jsx` and `lib/fr.js` hold translations, and every API request carries the chosen language in an `X-Lang` header so the backend answers in French too.",
   "Motion respects the device's \"reduce motion\" setting (`MotionConfig reducedMotion=\"user\"` in `main.jsx`), and the smoke test checks phone widths."],
  "WCAG (Web Content Accessibility Guidelines) is the international standard. In Ontario, the AODA requires accessible websites for many organisations.",
  "Bilingual support matters especially in Canada and the Maritimes, where Family Table is aimed.",
  [dict(q='What does i18n stand for?', a='Internationalisation', also=['internationalization'], ch=['Integration', 'Information'], why='18 letters between the i and the n.'),
   dict(q='How does Family Table\'s backend know which language to answer in?', a='Each request carries the language in an X-Lang header', t='recall', also=['x-lang header', 'a header'], ch=['It guesses from the IP address', 'It always uses English'], why='api.js adds X-Lang to every request.'),
   dict(q='What is WCAG?', a='The international standard for web accessibility', t='recall', also=['web content accessibility guidelines'], ch=['A Canadian privacy law', 'A testing library'], why='Web Content Accessibility Guidelines.')], pre='react-state')

# ================= ADVANCED: putting it together =================
L('journey', 'One tap, start to finish', 'together', ['DNS', 'HTTPS', 'Router', 'Planner', 'Database', 'Response'],
  "Putting every lesson together in one journey is the best test of understanding, and exactly how senior developers debug.",
  "Follow one action through the whole system: a shopper taps \"Generate my week\". Every layer from this course plays a part, and each one is a place where things can go wrong and be checked.",
  ["1. DNS turns atlanticgroceryproject.food into Railway's address. 2. HTTPS encrypts the connection; the certificate proves it's the real site. 3. React's click handler calls `api('/plans/generate', { method: 'POST' })`, which sends a POST with the session cookie and language header. 4. Railway forwards it to the container, where uvicorn passes it to FastAPI.",
   "5. FastAPI's router reads the JWT from the cookie, checks the signature and role. 6. The planner loads the household profile, this week's deals and verified allergen tags from SQLite, and picks five dinners within budget. 7. The plan is saved in the `MealPlan` and `MealPlanItem` tables. 8. The backend replies 200 with JSON. 9. React stores it in state and draws the week, and the summary is written by Claude or the template."],
  "When something breaks, you now know where to look: the browser's network tab shows the request and status code, the server logs show the backend side, and the tests show which rule failed.",
  "Every app you use, from food delivery to banking, runs this same loop millions of times a day.",
  [dict(t='order', q='Put these steps of "Generate my week" in order.', items=['DNS finds the server', 'HTTPS connection is set up', 'The frontend sends a POST to /api/plans/generate', 'The backend checks the JWT', 'The planner reads the database and builds the plan', 'React draws the plan'], why='Network first, then the request, security check, logic and display.'),
   dict(q='Where would you look first to see the status code of a failing request?', a='The browser\'s network tab', also=['network tab', 'developer tools'], ch=['The README', 'The Dockerfile'], why='Developer tools show every request and response.'),
   dict(q='In this journey, which component checks who is signing in on each request?', a='The backend, by verifying the JWT', t='recall', also=['the backend', 'fastapi checks the token', 'jwt check'], ch=['The DNS server', 'The CSS file'], why='The server verifies the signed token every time.')], pre='a11y')

L('next', 'Where to go from here', 'together', ['Practice', 'Read code', 'Build', 'Ship', 'Learn in public'],
  "Knowing the concepts is step one; the skill comes from building. This lesson turns the course into a practical plan.",
  "The fastest way to learn software is to change a real project in small steps: read the code, make one change, run the tests, ship it. Each small win builds the mental model this course started.",
  ["Good first exercises on Family Table: add a new question to the 10-question setup; add a field to the `Household` table and show it on the profile page; write a new test for a planner rule; add a French translation for a new label; add a new endpoint that returns this week's three best deals.",
   "For each one, follow the loop: create a branch, change the code, run `pytest` and the dev servers, commit with a clear message, push, open a pull request, and watch CI go green."],
  "Useful next topics: SQL by hand, TypeScript (JavaScript with types), PostgreSQL, authentication providers, payments (Stripe), and system design for larger apps.",
  "Your own projects, Family Table, LocalLink and Supernova, are the best portfolio you could show an employer for a software internship.",
  [dict(q='What is the fastest way to build real software skill?', a='Change a real project in small steps and ship them', t='recall', also=['build things', 'practice on a real project'], ch=['Memorise every command', 'Only watch videos'], why='Small shipped changes build the mental model.'),
   dict(t='order', q='Put the steps for one change in order.', items=['Create a branch', 'Change the code', 'Run the tests', 'Commit and push', 'Open a pull request'], why='The everyday developer loop.'),
   dict(q='What is TypeScript?', a='JavaScript with types', also=['typed javascript'], ch=['A database', 'A CSS framework'], why='Types catch many mistakes before the code runs.')], pre='journey')

json.dump({'id': 'how-software-works', 'title': 'How Software Works: Your App, Explained', 'promise': 'How real apps are built, from frontend and backend to Git, DNS, security and deployment, explained through a working full-stack app.',
           'accent': '#2f5d7c', 'group': 'Science', 'order': 7, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in [
               ('picture', 'The big picture', 'What are the parts of a web app, and how do they fit together?', 'basic'),
               ('tools', 'The tools developers use', 'How do the command line, packages, Git and GitHub work?', 'basic'),
               ('web', 'How the web works', 'How do DNS, HTTP, HTTPS, hosting and containers get an app to people?', 'moderate'),
               ('inside', 'Inside the app', 'How do sign-in, permissions, data and React actually work?', 'moderate'),
               ('quality', 'Building it well', 'How do tests, CI, AI, privacy and accessibility make software trustworthy?', 'advanced'),
               ('together', 'Putting it together', 'What happens when you tap a button, and where next?', 'advanced')]]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print(len(glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
