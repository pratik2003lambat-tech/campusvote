# Copilot Instructions for CampusVote

## Project Architecture
- **Monorepo Structure**: Two main folders: `Backend/` (Node.js/Express) and `Frontend/` (HTML/CSS/JS).
- **Backend**: Entry point is `Server.js`. Models are in `Backend/Model/` (`Vote.js`, `Voter.js`).
- **Frontend**: Static files in `Frontend/` (`Index.html`, `Script.js`, `Style.css`).
- **Data Flow**: Frontend interacts with backend via HTTP requests (likely REST API endpoints in `Server.js`).

## Developer Workflows
- **Start Backend**: Run `node Server.js` from the `Backend/` directory.
- **No build step** for frontend; open `Frontend/Index.html` directly in browser for testing.
- **No test scripts** detected; manual testing is expected.
- **Debugging**: Use `console.log` in both backend and frontend for debugging. No advanced tooling detected.

## Conventions & Patterns
- **Models**: All data models are in `Backend/Model/`. Each model file represents a single entity (e.g., `Vote`, `Voter`).
- **Backend**: Follows Express.js conventions. API routes and logic are likely in `Server.js`.
- **Frontend**: All logic is in `Script.js`; UI in `Index.html`; styles in `Style.css`.
- **No TypeScript, no frameworks** (React, Vue, etc.) detected.
- **No environment config** (e.g., `.env` files) detected.

## Integration Points
- **External Dependencies**: Managed via `Backend/package.json`. Use `npm install` in `Backend/` to install dependencies.
- **Frontend-Backend Communication**: Use `fetch` or `XMLHttpRequest` in `Script.js` to call backend endpoints.

## Examples
- To add a new model, create a file in `Backend/Model/` and export the schema/class.
- To add a new API route, update `Backend/Server.js`.
- To update frontend behavior, edit `Frontend/Script.js` and corresponding HTML/CSS files.

## Key Files
- `Backend/Server.js`: Main backend logic and API routes.
- `Backend/Model/`: Data models.
- `Frontend/Index.html`, `Script.js`, `Style.css`: UI, logic, and styles.

---

**If any conventions or workflows are unclear, please provide feedback so this guide can be improved.**
