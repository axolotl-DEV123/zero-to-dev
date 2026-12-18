# Zero to Dev (desktop app)

    npm install
    npm start        # build and open the app
    npm test         # runner and Gemini client checks
    npm run smoke    # end-to-end check in a hidden window
    npm run dist     # build release/Zero to Dev-win32-x64/Zero to Dev.exe

Needs Python, Node.js and (optional) JDK 11+ on PATH. TypeScript and SQL are built in.

**Code you run or check executes with your normal user rights and has network access.**

Edit lessons in `../src/zero-to-dev-parts/`, then run `python -X utf8 zero-to-dev-parts/assemble.py` from `../src`.
The Gemini model is set in `gemini.js`. Progress lives in the app's user data folder; progress from the web version is not imported.
