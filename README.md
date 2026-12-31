<div align="center">

<img src="public/icons/icon-192.png" width="96" alt="Gebeta icon">

# Gebeta · ገበታ

**Ethiopian food and exercise plans that fit your age, your goal and your fasting days.**

A free, bilingual (አማርኛ / English), installable web app. No sign-up, and personal details stay on the phone.

[**Open the live app**](https://gebeta-app.pages.dev) · [Designs](#one-app-six-designs) · [Fasting](#made-for-fasting-days) · [Get the app](#get-the-app) · [Features](#features) · [Run it locally](#run-it-locally) · [Deploy](docs/DEPLOYMENT.md)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-Pages%20%2B%20Workers-F38020?logo=cloudflare&logoColor=white)

</div>

## About

Most food and fitness apps don't know what shiro is, or that a fasting day changes what and when you eat. Gebeta starts from the Ethiopian table: local dishes, the Ethiopian calendar and clock, Orthodox and Ramadan fasting, and short workouts that need no gym.

## One app, six designs

Gebeta picks a design from the person's age, gender and health answers. Each one has its own colours, layout details and tone.

| Women | Men | Teens |
|:---:|:---:|:---:|
| <img src="docs/screenshots/design-tilet.jpg" width="250" alt="Women design: purple home screen"> | <img src="docs/screenshots/design-ras.jpg" width="250" alt="Men design: green home screen with daily counters"> | <img src="docs/screenshots/design-wetat.jpg" width="250" alt="Teens design: blue home screen with energy bars"> |
| Purple, ages 18 to 59 | Green, ages 18 to 59 | Blue, ages 13 to 17 |

| Kids | Mothers | Calm |
|:---:|:---:|:---:|
| <img src="docs/screenshots/design-anbessa.jpg" width="250" alt="Kids design: playful pink screen with a lion"> | <img src="docs/screenshots/design-enat.jpg" width="250" alt="Mothers design: warm orange screen centred on the plate"> | <img src="docs/screenshots/design-buna.jpg" width="250" alt="Calm design: coffee-brown home screen"> |
| Pink, under 13, with a lion guide and missions | Orange, for pregnancy and breastfeeding | Coffee brown, for ages 60 and over, or anyone who prefers it |

## Made for fasting days

| Ramadan: today | Ramadan: suhoor, iftar and dinner | Orthodox fast, in Amharic |
|:---:|:---:|:---:|
| <img src="docs/screenshots/ramadan-today.jpg" width="250" alt="Home screen on day 11 of Ramadan, with iftar as the next meal"> | <img src="docs/screenshots/ramadan-meals.jpg" width="250" alt="Ramadan meal plan with suhoor, iftar and dinner times"> | <img src="docs/screenshots/amharic-fasting.jpg" width="250" alt="Home screen in Amharic during the Advent fast"> |

**Ramadan**

- Finds Ramadan automatically and counts the days. The start can be adjusted to match the local moon sighting.
- Plans the day around suhoor, iftar and dinner, with times worked out for 10 Ethiopian cities.
- Suggests workouts and coffee after iftar, and holds water reminders until then.

**Orthodox fasting**

- Knows the main fasts, such as Great Lent, Advent and Filseta, as well as Wednesdays and Fridays.
- Suggests only dishes without animal foods on those days.
- Lets people choose when they eat their first meal.

Children, and people who are pregnant, breastfeeding, underweight, or have diabetes or a heart condition, keep normal meal times. Fasting times are estimates, so local mosque and church times come first.

## Inside the app

| Welcome | Daily food plan | Family meals |
|:---:|:---:|:---:|
| <img src="docs/screenshots/setup.jpg" width="250" alt="Welcome screen with language choice"> | <img src="docs/screenshots/food.jpg" width="250" alt="Food plan with goals and meals"> | <img src="docs/screenshots/family.jpg" width="250" alt="Family meals: one pot for the household"> |

| My kitchen | Recipe | Move |
|:---:|:---:|:---:|
| <img src="docs/screenshots/cook.jpg" width="250" alt="Choosing ingredients that are at home"> | <img src="docs/screenshots/recipe.jpg" width="250" alt="Recipe with ingredient amounts"> | <img src="docs/screenshots/move.jpg" width="250" alt="Workout choices by body area and length"> |

## Get the app

Gebeta installs from the browser, not from an app store. Open **[gebeta-app.pages.dev](https://gebeta-app.pages.dev)** and tap **Install app**.

| Device | If the button shows steps instead |
|---|---|
| Android | In Chrome, open the menu, then **Install app** or **Add to Home screen** |
| iPhone | In Safari, tap **Share**, then **Add to Home Screen** |
| Computer | In Chrome or Edge, click the install icon in the address bar |

## Features

- **Personal plans:** meals and portions based on age, body, goal, health conditions and foods to avoid.
- **69 dishes and drinks:** each with a recipe and estimated nutrition. 46 are suitable for Orthodox fasting.
- **Ramadan and Orthodox fasting:** meals, workouts and reminders adjust to the day. [See how](#made-for-fasting-days).
- **My kitchen:** choose the ingredients you have and get dishes you can cook.
- **Family gebeta:** one pot for the household, shared out by age and need.
- **24 guided exercises:** sessions from 5 to 30 minutes, adapted to the person.
- **Buna time:** suggests when to drink coffee so it stays away from iron-rich meals and from sleep.
- **Reminders:** optional notifications for meals, movement, water and buna, even with the app closed. If the connection fails, the open app reminds by itself.
- **Works offline:** the app opens without internet. Photos need a connection the first time.

## Privacy

There are no accounts and no analytics. Names, ages, weights and meals are saved only in the browser. If reminders are turned on, the server stores an anonymous push address and a list of times, never what the reminder says.

## Built with

| Part | Technology |
|---|---|
| App | React 19 |
| Build | Vite |
| Styling | CSS with one theme per design |
| Offline and install | Service worker (generated at build time) and web app manifest |
| Storage | `localStorage` on the device |
| Reminders | Web Push, Cloudflare Workers and Durable Objects |
| Hosting | Cloudflare Pages, on the free plan |

## Project structure

```text
gebeta/
├── index.html
├── public/              Icons and web app manifest
├── src/
│   ├── main.jsx         Starts the app
│   ├── App.jsx          Page layout, tabs, sheets and messages
│   ├── state.js         App state and saving on the phone
│   ├── actions.js       What each button does
│   ├── screens/         Today, Food, Kitchen, Recipes, Family, Move, Progress, Setup
│   ├── sheets/          Pop-up panels: recipe, settings, reminders and more
│   ├── components/      Shared parts, drawings and charts
│   ├── lib/             Plans, calendar, fasting rules, dishes and recipes
│   ├── styles/          Styles and the six designs
│   ├── fonts/           Latin and Ethiopic fonts
│   └── sw.js            Offline support and notifications
├── worker/              Sends reminders at the chosen times
├── pages/               Cloudflare Pages setup, passes /api to the worker
├── tools/preview/       Side-by-side design preview
├── docs/                Deployment guide and screenshots
├── vite.config.js
└── wrangler.jsonc       Worker configuration
```

## Run it locally

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
git clone https://github.com/Mahi122130/gebeta.git
cd gebeta
npm install
npm run dev
```

Open <http://localhost:5500>. Changes show up as you save.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm run build` | Builds the app into `dist/` |
| `npm start` | Builds, then serves the finished app, with offline support |
| `npm run preview` | Every design side by side, with sample people |
| `npm run deploy` | Builds and publishes to Cloudflare |

The design preview opens on <http://localhost:5600>. To put the app online, follow the [deployment guide](docs/DEPLOYMENT.md).

## Health note

Gebeta gives general guidance and is not medical advice. Nutrition values are estimates. Anyone who is pregnant, has a health condition or is planning meals for a child should check with a health professional.

## Credits

- Dish photos from [Wikimedia Commons](https://commons.wikimedia.org), people and food photos from [Pexels](https://www.pexels.com)
- Exercise photos from [free-exercise-db](https://github.com/yuhonas/free-exercise-db)

## Author

Made by **Mahelet Yared** · ማህሌት ያሬድ · [@Mahi122130](https://github.com/Mahi122130)
