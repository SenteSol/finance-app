# $enteSol
- Simple financial solutions app

## How to test the repository

- Clone the repository from your terminal with command: `git clone https://github.com/SenteSol/finance-app`

- Use Node 24 (`nvm use`) with `npm` or `yarn`

- run either `yarn` or `npm install` to install all dependencies

- Copy `.env.example` to `.env` and point it at a running [finance-api](https://github.com/SenteSol/finance-api)
- To show a "Send feedback" button, set `REACT_APP_FEEDBACK_WHATSAPP` to a WhatsApp number with its country code. Everyone who uses the app can see this number

- Run `yarn start` or `npm start` depending on your installation

- Test the functionality out in the browser that you have been redirected to.


## Releasing
Pull requests collect in `develop` without changing the live app. To publish them all at once, open **Actions > Release** on GitHub, choose **Run workflow** and keep the branch set to `develop`. Pick patch for fixes, minor for new features, or major for big or breaking changes; the first release is `v1.0.0`. Once the checks pass, it merges `develop` into `main` and lists what went out. Netlify then publishes `main`. If a change also needs finance-api, release that first.

## Authentication Test Credentials
- email: `test@gmail.com`
- password: `P@ssw0rd` 