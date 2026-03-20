# The Wild Oasis

## The GUI serves as an internal tool used to facilitate the day to day operations of a small boutique hotel. It features:

- tools managing bookings, cabins and guests
- the ability to check in guests as they arrive or check them out
- login form to get authorized
- a detailed table containing information about all bookings that have been made so far. This view could be filtered by the status of the reservation and/or sorted by date or the amount spent. It also could be used to manage the bookings
- a section containg information about all the bookable cabins in a tabular form and the ability to manage them. It could be sorted by whether there is a discount or not and filtered by name/price/capacity
- a dedicated form that could be used to create new users that could be used to login into the GUI
- a section where the logged in user could edit their profile
- a view presenting a summary of statistics and charts of the bookings
- dark and light theming

## How to build and start the project locally

### Tech Stack used:

- NodeJS (24.13.0LTS)
- React (18)
- Supabase (2)
- Styled Components (6)
- Recharts (2)

### Prerequisites

The project was developed using Node 24.13.0LTS (You could use `nvm` to easily install and switch between different versions of `node`). Additionally, the `OS` used was `Windows 10`.

### Installation process (via Terminal)

1. Download in a directory of your choosing using any of the following:
   - Over SSH:
     `git@github.com:plamenpetkov8/the-wild-oasis.git`
   - over HTTPS:
     `https://github.com/plamenpetkov8/the-wild-oasis.git`

2. From the root of the project execute the following to install module's dependencies:

```bash
npm install
```

3. There are 2 different types of build  
   3.1 Dev Build
   - execute the following to create a dev build and host it on a dedicated dev server with one command simultaneously:

   ```bash
   npm run dev
   ```

   **NOTE**: Now you could see the UI following the provided link in the terminal (most commonly [localhost:5173](http://localhost:5173/)). If by any chance you have any other process running on that port, the next available one will be appointed

   3.2 Production Build
   - create a production build:

   ```bash
   npm run build
   ```

   - host your newly created optimized production build on a special server provided by vite:

   ```bash
   npm run preview
   ```

   **NOTE**: Now you could see the UI following the provided link in the terminal (most commonly [localhost:4173](http://localhost:4173/)). If by any chance you have any other process running on that port, the next available one will be appointed

4. ENJOY THE APP!!!
