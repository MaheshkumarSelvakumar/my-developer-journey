# Notes

My AI Developer Academy · Study notes · 2 December 2026

## Summary

- **Day 0** set up the development environment and the learning repository on GitHub.
- **Day 1** covered how the web works: browsers, servers, requests, responses, HTML and status codes. Score: **8/10**. Weak areas: HTTP status families (4xx vs 5xx) and response vs HTML. The caching (304) puzzle is resolved.
- **Day 2** covered HTML basics: tags, elements, the page skeleton, headings, paragraphs, nesting and the W3C validator. Score: **8/10**.

## Day 0: Environment and GitHub setup

### Tools confirmed on my laptop (Windows 11)

| Tool | What it does | Check command | Result |
| --- | --- | --- | --- |
| VS Code | The code editor where I write and organise code | Open the app | Installed |
| Git | Tracks changes to code and syncs it with GitHub | `git --version` | 2.53.0.windows.2 |
| Node.js | Runs JavaScript outside the browser; the base of backend work later | `node --version` | v24.14.1 |
| GitHub | Online storage and portfolio for my repositories | github.com | Account ready |

### Terminal

The **terminal** is a text window where I type commands to the computer. In VS Code: `` Ctrl + ` `` opens it.

### Git identity

Git stamps every commit with a name and an email.

```
git config --global user.name
git config --global user.email
```

- `--global` applies the setting to all projects on this laptop.
- My commits are public on a public repository, so I switched to GitHub's **noreply** email address (GitHub → Settings → Emails → *Keep my email addresses private* and *Block command line pushes that expose my email*).
- Lesson: commit metadata cannot be fixed later without rewriting history, so decide before the first commit.

### Creating and cloning the learning repository

1. Created a **public** repository named `my-developer-journey` on github.com with a README and a Node `.gitignore`.
2. Cloned it to my laptop:

```
cd $HOME
mkdir dev
cd dev
git clone https://github.com/MaheshkumarSelvakumar/my-developer-journey.git
```

- **Repository (repo):** a project folder that Git tracks.
- **Clone:** copy an online repo to my laptop and keep it connected.
- **`.gitignore`:** a list of files Git must never track (secrets, huge generated folders).
- Rule: never commit passwords, API keys or `.env` files.

### The Git workflow (learned on Day 0)

| Step | Command | Meaning (analogy) |
| --- | --- | --- |
| Check | `git status` | What changed since the last snapshot? |
| Stage | `git add .` | Put changed files into the box |
| Commit | `git commit -m "message"` | Seal and label the box (a saved snapshot on my laptop) |
| Inspect | `git log --oneline` | List my snapshots, newest first |
| Push | `git push` | Upload my commits to GitHub |

Good commit messages are short and written as a command: *Add roadmap and progress tracking files*.

### First commit

Created five tracking files and pushed them (commit `f3be8d8`):

- `ROADMAP.md`: phases and stack
- `PROGRESS.md`: what is done and what is next
- `LEARNING_LOG.md`: three lines after each session
- `PROJECTS.md`: projects built
- `WEAK_AREAS.md`: topics to revise

Push output `2cbdf99..f3be8d8 main -> main` confirmed GitHub received the commit.

### Chosen technology stack

HTML/CSS/JavaScript (foundations) → React (frontend) → Node.js + Express (backend) → PostgreSQL (database). JavaScript is the only language for now. Python is planned as an extension after the AI and deployment phase.

## Day 1: How the web works

### The restaurant analogy

| Restaurant | Web |
| --- | --- |
| Customer at the table | **Browser** (the **client**, because it asks for things) |
| Kitchen | **Server**: a computer that stores websites and sends them when asked |
| Menu item | **URL**: the address of what I want |
| Waiter and order slip | **HTTP**: the agreed format for asking and answering |
| The order | **Request** |
| The tray that comes back | **Response** |
| The dish on the tray | **HTML**: text that describes the page; the browser draws it |

### The loop

1. The browser sends a **request** to the server.
2. The server sends back a **response**.
3. The browser turns the HTML in the response into the page I see.

### What a response contains

A response is the whole package:

- **Status code**: a number that says how it went
- **Headers**: extra information about the answer
- **Body**: the content, often HTML

**Correction from my quiz:** HTML is only the *body* of a response, not the response itself. A response can have a `404` status and still carry an HTML body.

### Status codes

| Code | Meaning | Who to investigate first |
| --- | --- | --- |
| `200` | Success | n/a |
| `304` | Not Modified: the browser's saved copy is still good, so reuse it | n/a (a saved trip to the server, not a failure) |
| `404` | Not Found: that address does not exist | The request side first: typo, wrong link, or a route never created |
| `500` | Server error: the server's own code broke on a valid request | The backend |

**Families:** `4xx` = the request was wrong. `5xx` = the server failed while handling a valid request.

**Correction from my quiz:** I treated a 404 as the server's fault. Better reading: a 4xx *shows up* on the request side, but the actual cause could be a typo, a bad link in my frontend code, or a backend route I forgot to create. Check which side caused it.

### Why one page makes many requests

One HTML file lists other files it needs, and each file costs its own request. Typical file types:

- images (`gif`, `webp`, `png`)
- stylesheets (`css`)
- scripts (`js`)
- fonts
- data requests made by scripts (`fetch`)

Some come from other servers (ads, analytics), but the driver is the number of *files*, not the number of pages.

### Experiments I ran

**Experiment 1: see what the server sends**

```
curl.exe https://example.com
```

- `curl.exe` makes a request without a browser. Type the `.exe`; plain `curl` in PowerShell is a different command.
- The output is the raw HTML text that a browser normally hides behind a styled page.

**Experiment 2: watch the conversation in DevTools**

1. Open a page, press **F12**, choose the **Network** tab, press **F5**.
2. Click a row to see **Request URL**, **Request Method** and **Status Code**.

### My results

- `example.com` request: method `GET`, status `304 Not Modified`.
- `example.com/this-page-does-not-exist`: `404 Not Found`, page looked similar.
- A news site: many requests, types seen: `text/html`, `gif`, `webp`, `fetch`, `document`.
- **Resolved puzzle:** ticking *Disable cache* and refreshing did not change the `304`, but a hard reload with **Ctrl + Shift + R** returned `200`. A normal refresh asks the server "has this changed?" and gets `304`; a hard reload skips the saved copy and downloads everything again. Why *Disable cache* did not help is unknown.

### Why this matters for developers

Every app I build is a conversation between two computers. The status code tells me *where to look first* when something breaks: frontend, backend, or the request itself.

## Vocabulary

| Term | Meaning |
| --- | --- |
| Browser / client | Software that asks for web pages |
| Server | Computer that stores and sends websites |
| URL | The address of a resource |
| HTTP | The agreed format for requests and responses |
| Request | The browser asking for something |
| Response | The server's answer: status, headers, body |
| HTML | Text describing a page's content |
| Status code | Number summarising how a request went |
| Header | Extra information attached to a request or response |
| Cache | A saved copy the browser reuses |
| DevTools | Browser toolbox, opened with F12 |
| Terminal | Text window for typing commands |
| Repository | Project folder tracked by Git |
| Commit | Labelled snapshot of staged changes |
| Push | Upload commits to GitHub |

## Command cheat sheet

```
git --version              # is Git installed?
node --version             # is Node.js installed?
git status                 # what changed?
git diff                   # line-by-line changes (press q to exit)
git add .                  # stage everything
git commit -m "message"    # save a snapshot
git log --oneline          # list snapshots
git push                   # upload to GitHub
curl.exe https://site.com  # see raw response body
```

## Revision list for Day 7

- HTTP status families (4xx vs 5xx) and what each tells me to check first
- Response vs HTML (response = status + headers + body)
- Browser caching: normal refresh can give `304`; hard reload (Ctrl + Shift + R) gives `200`
- Inline vs block nesting: inline elements go inside block elements
- Answering every part of a question: what I would see, and why something matters

## Day 2: HTML basics

HTML (HyperText Markup Language) labels what is *on* a page. A **tag** is one label (`<p>` or `</p>`). An **element** is the opening tag, the content and the closing tag together.

### Page skeleton

| Part | Purpose |
| --- | --- |
| `<!DOCTYPE html>` | Tells the browser this is modern HTML |
| `<html lang="en">` | Wraps the page; `lang` helps screen readers and translators |
| `<head>` | Information about the page, not shown on it: tab title, character encoding, later the links to CSS and JavaScript |
| `<meta charset="UTF-8">` | Letter encoding, so symbols display correctly |
| `<title>` | Text on the browser tab, in bookmarks and in search results |
| `<body>` | Everything the visitor sees |
| `<h1>` to `<h6>` | Headings, largest to smallest; one `<h1>` per page |
| `<p>` | Paragraph |
| `<strong>`, `<em>` | Bold and italic words inside a line |

### Nesting rule

Block elements (`<p>`, `<h1>` to `<h6>`) make whole sections. Inline elements (`<strong>`, `<em>`) style words inside them. The inline element goes inside the block element: `<p><strong>text</strong></p>`, never `<strong><p>text</p></strong>`.

### Lessons

- The browser silently repairs HTML mistakes. A missing `</p>` still renders fine.
- A mistyped closing tag (`<h1>` where `</h1>` belongs) changed the page: the paragraph ended up inside a second heading and showed large and bold. No error message appears, so I must check tags myself.
- DevTools **Elements** tab shows how the browser understood my HTML, not what I typed.
- The **W3C Markup Validator** checks HTML against the rules. Run it before and after fixing.

### My final index.html

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>About Me</title>
    </head>
    <body>
        <h1>Maheshkumar Selvakumar</h1>
        <p><strong>I am an aspiring AI developer</strong></p>
        <h2>About Me</h2>
        <p>I am working as a Team lead</p>
        <h3><em>Hobbies</em></h3>
        <p>Anime</p>
    </body>
</html>
```

The validator reported no errors or warnings after the fixes.

### Day 2 result

Score: **8/10**. Quiz answers 3 and 4 were incomplete at first: I named the fault but not what I would see, and I explained why `<head>` is invisible but not why it matters. My first file had three errors (two reversed nestings and one missing `</p>`), all fixed by me from hints.

### New vocabulary

| Term | Meaning |
| --- | --- |
| Tag | One label, opening or closing, such as `<p>` or `</p>` |
| Element | Opening tag + content + closing tag |
| Block element | Makes a whole section (paragraph, heading) |
| Inline element | Styles words inside a block (`<strong>`, `<em>`) |
| Nesting | Elements placed inside other elements |
| Validator | Tool that checks HTML against the rules |

## Next

Day 3: links, images and lists in HTML.
