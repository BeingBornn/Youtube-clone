# Nuvio — YouTube Clone 🎬

I thought rebuilding YouTube would be a fun way to practice React.

And it was. Until I started dealing with the API!

Anyway, here's my little version of YouTube! It fetches real videos, channels, and comments using the YouTube Data API. I tried to recreate the familiar interface while figuring out how React, routing, and API requests all fit together.

## A little preview 👀

### Homepage
![Nuvio Homepage](youtube-clone/screenshots/screenshot1.png)

### Video Player
![Nuvio Video Player](youtube-clone/screenshots/screenshot2.png)

## What can you do?

- 🎥 **Watch videos** — Real YouTube videos, right here.
- 🎮 **Explore categories** — Gaming, Music, Sports, Technology, and more.
- 💬 **Read comments** — See what people are saying.
- 📺 **Check out channels** — Channel pictures, subscriber counts, and video information.

I also added error handling and request cancellation, because apparently API requests don't always cooperate.

## Built with

React · JavaScript · CSS · Vite · React Router · YouTube Data API v3 · Moment.js

## Want to try it?

You'll need Node.js and a YouTube Data API v3 key.

**1. Clone the repository**

```bash
git clone https://github.com/BeingBornn/Youtube-clone.git
cd Youtube-clone/youtube-clone
```

**2. Install the dependencies**

```bash
npm install
```

**3. Bring your own API key 🔑**

Create a `.env.local` file inside the `youtube-clone` folder, next to `package.json`.

Add:

```env
VITE_YOUTUBE_API_KEY=your_api_key_here
```

You can get a key from the [Google Cloud Console](https://console.cloud.google.com/) by enabling the YouTube Data API v3.

Don't commit your API key to GitHub! Also, Vite exposes `VITE_` variables in browser code, so this setup is meant for local use.

**4. Fire it up**

```bash
npm run dev
```

Open the local URL in your terminal, and you're in.

## What's missing?

Well, quite a few things.

The search bar, subscribe button, and like/share/save buttons are currently just part of the design. The recommended videos aren't personalized either; they're popular videos from the selected category.

## Things I learned along the way

This started as a React practice project, but I ended up learning much more than just components and props.

I learned how to work with React components, pass data between them, switch between pages, and fetch real information from an API. I also spent a surprising amount of time figuring out what happens when requests fail, or when someone switches videos before everything finishes loading.

Turns out, making something work is one thing. Making sure it doesn't break the moment something unexpected happens is another.

And that's probably the most useful thing I learned from building this.
