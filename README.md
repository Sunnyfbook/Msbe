# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/48947be0-b749-43ac-96fb-552a0543279e

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/48947be0-b749-43ac-96fb-552a0543279e) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/48947be0-b749-43ac-96fb-552a0543279e) and click on Share -> Publish.

### Deploying to Cloudflare Pages

To deploy to Cloudflare Pages:

1. Push your code to a GitHub repository
2. In the Cloudflare dashboard, create a new Pages project
3. Connect your GitHub repository
4. Configure the build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Set environment variables:
   - NODE_VERSION: 22
6. Add project environment variables:
   - VITE_SUPABASE_URL: Your Supabase URL
   - VITE_SUPABASE_ANON_KEY: Your Supabase anon key
7. Deploy!

If you encounter issues with lockfile conflicts, try these solutions:
- In Cloudflare Pages settings, set the package manager to `npm` instead of `bun`
- Or remove the `--frozen-lockfile` flag by customizing the build command to `npm ci && npm run build`

For custom deployments, you can also use the `npm run build:cf` command which is optimized for Cloudflare Pages.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
