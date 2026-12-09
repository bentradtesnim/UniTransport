# UniTransport

Live bus departures, delays and alternatives across Tunisia.

## Stack

- TanStack Start + TanStack Router
- React 19
- Tailwind CSS 4
- Vite 8
- Nitro

## Requirements

- Node.js 20.19 or newer
- npm

## Development

```sh
npm install
npm run dev
```

Open <http://localhost:5173>.

## Build and run

```sh
npm run build
npm run start
```

The production server reads `PORT` when it is set and otherwise uses Nitro's
default port.

## Scripts

| Script               | Purpose                             |
| -------------------- | ----------------------------------- |
| `npm run dev`        | Start the Vite development server   |
| `npm run build`      | Build the client and server bundles |
| `npm run start`      | Run the production server           |
| `npm run lint`       | Run ESLint                          |
| `npm run typecheck`  | Run the TypeScript compiler         |
| `npm run test`       | Run the test suite once             |
| `npm run test:watch` | Run the test suite in watch mode    |
| `npm run format`     | Format the project with Prettier    |

## Notes

The route map uses Google Maps' embed view, so map tiles need an internet
connection.
