# Training Log

Keep track of the training you want to try, the training you do now, and the training you have paused or left behind.

**Live:** https://training-log-pearl-alpha.vercel.app
**GitHub:** https://github.com/ikaossler/training-log

## The idea

Training Log is a personal overview of different kinds of training, not single workouts. Each item is a type of training, for example yoga, running or the gym, with a status:

- **Want to try**: something you are curious about
- **Active**: something you do right now
- **Paused**: something you have taken a break from
- **Quit**: something that was not for you

For each item you can save a schedule, a category, a rating, notes and an optional image.

## Handle

My handle in the Shelf API is `ika-o`. All my items are saved under it.

## Running the app

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

## Features

- A list of all items, with status filters (All, Want to try, Active, Paused, Quit)
- The chosen filter is saved, so it stays after a reload
- A page for each item, with its details and image
- Change the status and rating, or delete an item
- A form to add a new item
- Loading indicators and error messages from the API, including a message for items that do not exist
- A 404 page for addresses that do not exist

## Tech

- React, TypeScript and Vite
- React Router, with a shared layout and navigation
- Shelf API for data (GET, POST, PATCH and DELETE)
- Deployed on Vercel

## Custom hooks

All communication with the API lives in custom hooks in `src/hooks`, not in the components:

- **`useItems(status)`** fetches the list. It takes the chosen status, fetches again when it changes, and returns `items`, `isLoading` and `error`.
- **`useItem(id)`** fetches one item by its id, and returns `item` and `error`.
- **`useSaveItem()`** handles writing: `createItem` (POST), `updateItem` (PATCH) and `deleteItem` (DELETE). Each function checks `response.ok`, saves an error message if something goes wrong, and tells the page whether it worked.
- **`useLocalStorage(key, initialValue)`** works like `useState`, but saves the value in the browser's localStorage. It is used for the status filter, so the filter is remembered after a reload.

**Why I built it this way:** the pages only describe what to show, and the hooks handle how the data is fetched and saved. This makes the pages shorter and easier to read, keeps all API code in one place, and makes the hooks reusable if another page needs the same data.

## Improvements after feedback

After feedback from my teacher, I:

- Split the code into components that get data via props (`ItemCard`, `StatusFilter`)
- Added error handling on the item page, for fetching, updating and deleting
- Show the item image
- Limited the rating to 1–5 in the form
- Removed unused files
- Moved all fetch logic into custom hooks, and saved the filter with `useLocalStorage`

## Grade

The submitted version was graded **G** (tagged `submitted-g`). After the feedback, I kept improving the app to meet the VG criteria, with custom hooks and a saved filter.