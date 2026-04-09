# Food Order Request System

A simple web application built with **Node.js**, **Express**, and **MongoDB** for managing and requesting food orders. It provides a simple frontend UI for users to browse a dynamic menu and place food orders.

## Requirements

Before starting, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/en/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port `27017`)

## Installation

1. Navigate to the project directory:
   ```bash
   cd food-order-system
   ```

2. Install the necessary dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Make sure your local MongoDB service is running. If installed locally, it usually runs automatically on `mongodb://localhost:27017`.
   
2. Start the server:
   ```bash
   npm start
   # or
   node server.js
   ```

3. Open your browser and navigate to `http://localhost:3000` to interact with the application.

## Project Structure

```text
food-order-system/
│
├── server.js              # Entry point for the Express backend
├── package.json           # Application metadata and dependencies
├── models/                # Mongoose Database Models
│   ├── foodItem.js        # Defines the Food Item schema
│   └── order.js           # Defines the Order schema
├── routes/                # Express API Routes
│   ├── menuRoutes.js      # Handles menu list and creation
│   └── orderRoutes.js     # Handles order placement and list
├── views/                 # Frontend interfaces
│   └── index.html         # Main user interface 
└── public/                # Static assets
    └── images/            # Stores uploaded food images
```

## API Endpoints

### Menu
- **`GET /api/menu`**: Retrieves the current restaurant menu of food items.
- **`POST /api/menu`**: Adds a new item to the menu (supports `multipart/form-data` for image uploads under the `image` field). Needs `name`, `description`, and `price` in the body.

### Orders
- **`GET /api/orders`**: Retrieves all orders (typically for an admin dashboard view). Populates food item data alongside the order.
- **`POST /api/orders`**: Places a new food order. Requires `foodItemId`, `customerName`, and `customerPhone` in the JSON body.

## Usage Guide (Frontend)

1. Open the project homepage in your browser.
2. The **Menu** section dynamically fetches and displays all available items you've added to the system via the `POST /api/menu` endpoint. 
    *(Note: To get started, you can use a tool like [Postman](https://www.postman.com/) or write a quick fetch script to populate the menu first!)*
3. Use the **Place Your Order** form at the bottom to select a food item, enter your contact information, and click **Place Order**.
4. An alert will notify you of a successfully placed order!
