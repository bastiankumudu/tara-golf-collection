# Tara Golf Collection

I want to do a replica of the Realestate agency https://taraf.salescentre.com/tarafterragolfcollection

I want to feature my AI Call Agent that acts as the Sales Agent for the website. You can use below  code sniplet which works as a widget which automatically connects to backend services once the DNS is approved at the AI call Agent service. I would you to place it at the correct position at the forefront of customer's attention.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8bbd8dc0-3f74-4485-8d95-70714ceb508d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy on Netlify

Connect this repository to Netlify and deploy the latest commit. The included
`netlify.toml` sets the build command to `bun run build` and the publish directory
to `dist` (not `dist/client`). The Netlify build environment selects Nitro's
`netlify` preset, which also generates the server function needed to render pages.
Do not deploy only the static assets or add a single-page-app redirect.

If Netlify still shows `dist/client`, change the site's publish directory to
`dist`, ensure the base directory is the repository root, and redeploy the latest
commit. Authorize the resulting HTTPS Netlify domain with RinGo before testing
the AI call button.
