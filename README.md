# Zero to Dev

A coding course that takes you from zero to a first developer job. You read a short lesson (20%), then build something with it (80%). The desktop app runs your code for real and uses Google Gemini for AI help.

## Install (Windows)

1. Open the [latest release](../../releases/latest) and download `Zero-to-Dev-Setup-<version>.exe`.
2. Start it. The app installs for your user (no admin rights needed) and opens.
3. Open **Interview prep**, press **Gemini key**, paste a key from [Google AI Studio](https://aistudio.google.com/apikey) and save. The key is stored encrypted on your computer.

Windows may show a "SmartScreen" warning because the installer is not code-signed: choose **More info**, then **Run anyway**.

To run Python, JavaScript or Java lessons on your own machine, install [Python](https://www.python.org/), [Node.js](https://nodejs.org/) and a [JDK](https://adoptium.net/) (all optional; TypeScript, SQL and HTML run inside the app).

## What you get

- 14 courses, 200+ lessons with quizzes, checks and reference solutions.
- Live terminal: Run streams output and you can type into the running program.
- **Reveal answer**, **Last help: how it works** and AI-made **variations** of each lesson to test what you learned.
- **Ask Gemini** chat inside every lesson.
- German mode: Settings, App language, Deutsch. Menus switch at once; lesson text is translated by Gemini the first time you open it and then saved.
- Built-in **Git & GitHub guide**: every command, branches, pull requests, undoing mistakes, and a practice checklist.
- **App language** (Settings): English, German and 17 more (Spanish, French, Italian, Portuguese, Dutch, Polish, Czech, Romanian, Swedish, Turkish, Russian, Ukrainian, Arabic, Hindi, Chinese, Japanese, Korean, Indonesian, Vietnamese). German menus are instant; other languages are translated by Gemini on first use and saved.
- **Lua for Minecraft** track (12 lessons): plain Lua, then ComputerCraft turtles, redstone and events. Read, predict, reveal.
- **ADHD focus mode** (Settings): hides the lesson list, calms the page, 15-minute focus timer with breaks, a box to park distracting thoughts, and a nudge after 3 idle minutes.
- Study sessions, job path, mock interviews, résumé review.

Code you run executes with your normal user rights. What you send to AI features goes to Google.

## Build from source

Needs Node.js 22 and Python 3.

```
cd app
npm install
npm start          # build and open the app
npm test           # runner and Gemini client checks
npm run smoke      # end-to-end check in a hidden window
npm run setup      # build installer/Zero-to-Dev-Setup-<version>.exe
```

Lessons live in `src/zero-to-dev-parts/`. After editing them run `python -X utf8 zero-to-dev-parts/assemble.py` from `src/`, then `node build.js` in `app/`. `src/zero-to-dev.html` is the generated single-file web version.
