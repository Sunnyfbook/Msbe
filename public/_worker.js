// This file is required for Cloudflare Pages to recognize the project as a static site
// It can be empty or contain minimal configuration
export default {
  async fetch(request, env) {
    return new Response('Static site deployed successfully');
  }
};