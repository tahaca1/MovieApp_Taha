# TMDB API Key — Secure Setup

Do NOT commit your TMDB API key to source control.

Options to provide the key:

1) Local development (recommended for local work)
   - Copy `src/environments/environment.local.ts` from the repository and replace `YOUR_REAL_TMDB_API_KEY` with your actual key.
   - This file is ignored by `.gitignore` and will not be committed.
   - Start the dev server as usual: `npm start`.

2) CI / Production (recommended for public repos)
   - Do not store the key in the repo. Instead inject it during the build pipeline.
   - Example (GitHub Actions):

```yaml
- name: Create environment.prod.ts
  run: |
    cat > src/environments/environment.prod.ts <<EOF
    export const environment = {
      production: true,
      apiKey: '${{ secrets.TMDB_API_KEY }}',
      apiBaseUrl: 'https://api.themoviedb.org/3'
    };
    EOF
- name: Build
  run: npm run build -- --configuration production
```

3) Alternative: Create a small server-side proxy that stores the TMDB API key and forwards requests. This avoids exposing the key in the frontend at all.

If you want, I can add a GitHub Actions workflow example template to this repository.
