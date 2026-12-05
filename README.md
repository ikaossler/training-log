# Training Log

Keep track of the training you want to try, the training you do now, and the training you have paused or left behind.

![Training Log start page](docs/screenshot.png)

**Live:** https://training-log-pearl-alpha.vercel.app
**GitHub:** https://github.com/ikaossler/training-log

## The idea

Training Log is a personal overview of different kinds of training, not single workouts. Each item is a type of training, for example yoga, running or the gym, with a status:

- **Want to try**: something you are curious about
- **Active**: something you do right now
- **Paused**: something you have taken a break from
- **Quit**: something that was not for you

For each item you can save where you train, the type of training, how much you like it, notes and an optional image. You can only rate something once you have tried it.

## Shared demo

The live app is a shared demo: everyone who visits sees and can change the same list. Feel free to try things out.

To reset the list to the example data, run:

```bash
bash seed.sh
```

## Handle

My handle in the Shelf API is `ika-o`. All items are saved under it.

## Running the app

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

## Features

- A list of all items, with status filters (All, Want to try, Active, Paused, Quit)
- A count of items in each status, so progress is visible at a glance
- The chosen filter is saved, so it stays after a reload
- A page for each item, where you change the status and rating with one click
- A form to add a new item, with ready-made choices for where and type
- Loading indicators and error messages from the API, including a message for items that do not exist
- A 404 page for addresses that do not exist

## Design

A dark, calm design that is easy on the eyes, with a lime green accent. The design started as sketches, and was built around a few ideas:

- **Progress you can see:** counts per status, and ratings shown as bars that fill up
- **Clear feedback:** buttons react when pressed, and the chosen status fills with colour
- **Rounded shapes and space:** nothing competes for attention
- **Status at a glance:** active training is highlighted, training you want to try has a dashed outline, and training you quit is toned down

Fonts: Space Grotesk for headings and Inter for text. Each type of training has its own icon.

## Tech

- React, TypeScript and Vite
- React Router, with a shared layout and navigation
- Shelf API for data (GET, POST, PATCH and DELETE)
- Deployed on Vercel

## Components

The pages are built from small components that get their data via props:

- **`ItemCard`**: one item in the list
- **`StatusFilter`**: the filter buttons
- **`StatusStats`**: the count per status
- **`CategoryIcon`**: an icon for each type of training
- **`RatingBars`**: the rating shown as bars

## Custom hooks

All communication with the API lives in custom hooks in `src/hooks`, not in the components:

- **`useItems(status)`** fetches the list. It takes the chosen status, fetches again when it changes, and returns `items`, `isLoading` and `error`.
- **`useItem(id)`** fetches one item by its id, and returns `item` and `error`.
- **`useSaveItem()`** handles writing: `createItem` (POST), `updateItem` (PATCH) and `deleteItem` (DELETE). Each function checks `response.ok`, saves an error message if something goes wrong, and tells the page whether it worked.
- **`useLocalStorage(key, initialValue)`** works like `useState`, but saves the value in the browser's localStorage. It is used for the status filter, so the filter is remembered after a reload.

**Why I built it this way:** the pages only describe what to show, and the hooks handle how the data is fetched and saved. This makes the pages shorter and easier to read, keeps all API code in one place, and makes the hooks reusable. The start page, for example, uses `useItems` twice: once for the filtered list, and once for the counts.

## Improvements after feedback

After feedback from my teacher, I:

- Split the code into components that get data via props
- Added error handling on the item page, for fetching, updating and deleting
- Show the item image
- Limited the rating to 1–5 in the form
- Removed unused files
- Moved all fetch logic into custom hooks, and saved the filter with `useLocalStorage`

After that, I kept improving the app on my own: clearer labels, ratings only after trying, a new design, and example data.

## Grade

The submitted version was graded **G** (tagged `submitted-g`). After the feedback, I kept improving the app to meet the VG criteria, with custom hooks and a saved filter.