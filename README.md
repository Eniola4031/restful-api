# Country Data RESTful API

This is a Node.js/Express service that fetches country and exchange rate data from external APIs, computes derived properties (like estimated GDP), and caches the results for fast retrieval, filtering, and sorting.

## :gear: Setup Instructions

1. **Clone or create the project structure:** Ensure you have the \`package.json\` and \`app.js\` files in your project directory.

2. **Install Dependencies:** Open your terminal in the project directory and install the required packages.

   \`\`\`
   npm install
   
   \`\`\`

3. **Run the Server:** Start the Express server.

   \`\`\`
   npm start
   
   \`\`\`

   The server will start on port \`5000\` (or the port defined by your environment).

## :rocket: Endpoints

The API is fully functional, but you **MUST** run the refresh endpoint first to populate the in-memory store before accessing the \`GET\` or \`DELETE\` routes.

| Method | Path | Description | Initial Step | 
 | ----- | ----- | ----- | ----- | 
| **POST** | \`/countries/refresh\` | **Fetches all external data**, computes GDPs, and updates the in-memory cache. | **REQUIRED** | 
| **GET** | \`/status\` | Shows the total number of cached countries and the last successful refresh timestamp. |  | 
| **GET** | \`/countries\` | Lists all cached countries. Supports filtering and sorting via query parameters. |  | 
| **GET** | \`/countries/:name\` | Retrieves a single country's analysis by its full name (case-insensitive). |  | 
| **DELETE** | \`/countries/:name\` | Deletes a country record from the cache. |  | 
| **GET** | \`/countries/image\` | **(Simulated)** Confirms the image generation process has run. |  | 

### Filtering and Sorting Example

\`\`\`
GET /countries?region=Asia&sort=gdp_desc

\`\`\`

### Data Persistence Note

This implementation uses an **in-memory store** (\`Map()\`) to simulate the required caching behavior of a database. All cached data will be lost when the Node.js application is stopped.
