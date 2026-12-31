# Deploying Gebeta

Gebeta runs on Cloudflare's free plan in two parts:

- **Worker** (`worker/`, `wrangler.jsonc`): stores reminder times and sends notifications.
- **Pages** (`pages/`): serves the built app from `dist/` and passes `/api` requests to the worker.

## First deployment

1. Create a free [Cloudflare account](https://dash.cloudflare.com/sign-up) and confirm your email.
2. Sign in from the terminal:

   ```bash
   npx wrangler@4 login
   ```

3. In your own copy, change the Pages project name in `pages/wrangler.jsonc`, because `gebeta-app` is taken. Then create it, using the same name:

   ```bash
   npx wrangler@4 pages project create your-project-name --production-branch main
   ```

4. Install the packages, then build and deploy the worker and the app:

   ```bash
   npm install
   npm run deploy
   ```

The worker must go first because the Pages project depends on it. Signing keys for notifications are created automatically, so there are no secrets to set.

## Publishing an update

Run `npm run deploy`. The build gives every release its own version, which is how phones notice the update.

## Installing on a phone

- **Android:** open the link in Chrome, open the menu, then tap **Install app** or **Add to Home screen**.
- **iPhone (iOS 16.4 or newer):** open the link in Safari, tap **Share**, then **Add to Home Screen**. Open Gebeta from its icon before turning on reminders.

To turn on reminders, tap **Set reminders**, then **Notify me**, and allow notifications. The app then shows the next reminder. If they arrive late on Android, turn off battery saving for Chrome.

## Free plan limits

The free plan allows 100,000 requests a day. Above that, reminders pause until the next day.
