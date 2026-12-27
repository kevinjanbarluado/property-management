# Property management

Keep track of rental properties and the agents who look after them. Built with Vue 3, Express and TypeScript.

![Searching for vacant homes in Quezon City, marking one as occupied, then finding an agent by phone number](docs/assets/demo.gif)

Each home is shown as an enamel house-number sign, and the colour tells you its status: blue is occupied, green is vacant, red is in maintenance.

## What it does

- **Search as you type** across addresses, home types, statuses, agents, emails and phone numbers. It ignores accents, so `pena` finds Peña, and `0919` finds `+63 919`.
- **Add, edit and delete** properties and agents in a side panel.
- **Protects your data.** Emails must be unique, every property needs a real agent, and an agent who still has properties can't be deleted.
- **Documents itself.** Every endpoint can be tried out in Swagger UI.

## Run it

With Docker:

```bash
docker compose up --build
```

Then open http://localhost:8080. The API docs are at http://localhost:3000/api-docs.

Without Docker, use Node.js 22.12 or newer and two terminals:

```bash
cd server && npm install && npm run dev
```

```bash
cd client && npm install && npm run dev
```

Then open http://localhost:5173.

The app starts with made-up sample data. Everything is kept in memory, so restarting the server resets it.

## Screenshots

| Agents | On a phone |
| --- | --- |
| <img src="docs/assets/agents.png" alt="List of agents with their email, phone number and property count" width="620"> | <img src="docs/assets/mobile.png" alt="Properties on a phone, two signs per row" width="220"> |

## How it's built

| Part | Built with |
| --- | --- |
| Client | Vue 3, Vite, Tailwind CSS, Axios |
| Server | Node.js, Express 5, TypeScript |
| API docs | OpenAPI 3, Swagger UI |
| Tests | Node.js test runner |

```mermaid
erDiagram
    AGENT ||--o{ PROPERTY : "looks after"
    AGENT {
        uuid id
        string firstName
        string lastName
        string email
        string mobileNumber
    }
    PROPERTY {
        uuid id
        uuid agentId
        string address
        string type
        int bedrooms
        decimal bathrooms
        decimal rentAmount
        string status
    }
```

## API

Agents and properties have the same five endpoints. Swap `agents` for `properties` as needed.

| Method | Endpoint | What it does |
| --- | --- | --- |
| `GET` | `/api/agents` | List all |
| `GET` | `/api/agents/:id` | Get one |
| `POST` | `/api/agents` | Create |
| `PUT` | `/api/agents/:id` | Update the fields you send |
| `DELETE` | `/api/agents/:id` | Delete |

Errors always come back as JSON:

```json
{
  "success": false,
  "error": "Validation failed",
  "message": "Please check your input data",
  "details": ["mobileNumber must be a valid phone number"]
}
```

## Tests

```bash
cd server && npm test
cd client && npm test
```

## Next

- Save data in a database
- Tenants, and reminders for maintenance work ([planned data model](docs/assets/diagram.png))

Made by [Kevin Jan Barluado](https://github.com/kevinjanbarluado).
