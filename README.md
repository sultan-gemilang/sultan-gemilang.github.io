# My blog

## Put it online
1. On GitHub, create a **public** repository named `YOUR-USERNAME.github.io`, with no README.
2. In `astro.config.mjs`, replace `YOUR-USERNAME`.
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. In this folder, run:

       git init -b main
       git add .
       git commit -m "First version of my blog"
       git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
       git push -u origin main

The site appears at https://YOUR-USERNAME.github.io once the Actions run finishes.

## Add a post
Create `src/content/posts/my-new-post.md` (the file name becomes the link):

    ---
    title: "My new post"
    topic: "Edge AI"
    summary: "One line shown in the post list."
    date: 2027-01-05
    ---

    Your text. Use ## for subheadings.

Then `git add .`, `git commit -m "New post"`, `git push`.

## Preview on your computer
Needs Node.js 24. Run `npm install` once, then `npm run dev` and open the address it prints.

## Add photos
Copy them into `public/photos/`, then set their paths in the `photos` line near the top of `src/pages/index.astro`. Keep each file under about 500 KB and hide number plates.

## Add a picture to a post
Put it in `src/content/posts/images/`, then write this on its own line in the post:

    ![A short description of the picture](./images/my-photo.jpg)

Remove location data from photos before you commit them.
