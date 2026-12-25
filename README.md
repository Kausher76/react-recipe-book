# Recipe Book

Browse and search recipes from [TheMealDB](https://www.themealdb.com). Built with React, Vite, Tailwind CSS and [shadcn/ui](https://ui.shadcn.com).

- `npm install` installs the dependencies
- `npm start` runs the app at http://localhost:3000
- `npm run build` builds for production into `dist`
- `npx shadcn@latest add <component>` adds a UI component
- `npm test` runs the tests

## Visit alerts

`api/visit.js` sends a Telegram message when someone opens the live site. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in the Vercel project's environment variables, then redeploy.
