# PLAYROOM — Vercel Game Website

A simple static game hub. No framework or build step needed.

## Add your own games

1. Open the `games` folder.
2. Put your game's `.html` file inside it. Example: `games/my-game.html`.
3. Open `games.js`.
4. Add a game object inside `window.GAMES`:

```js
{
  title: "My Game",
  description: "A short description of the game.",
  category: "Action",
  file: "games/my-game.html",
  symbol: "🎮"
}
```

Use `Horror`, `Action`, or `Other` for the category so the filters work. Keep commas between game objects. The `file` value must match the filename and folder exactly.

## Publish on Vercel

1. Create a GitHub repository and upload all the files and the `games` folder.
2. Sign in to Vercel with GitHub.
3. Choose **Add New → Project**, then import your game website repository.
4. Leave the framework preset as **Other** and leave the build command and output directory empty.
5. Press **Deploy**. Vercel will give you a public website link.
6. When you add or update a game, upload the changes to GitHub. Vercel will redeploy automatically.

## Notes

- This is a static website. It does not include accounts, online saves, or multiplayer servers.
- Each game should be a self-contained HTML game, or include its supporting CSS, JavaScript, images, and audio files in its own folder.
- If your game uses separate files, keep their relative paths intact when uploading.
