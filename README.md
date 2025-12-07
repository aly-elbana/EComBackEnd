# E-Commerce Backend API

A RESTful API backend for an e-commerce application built with Node.js, Express.js, and MongoDB.

## Features

- User authentication and authorization using JWT
- Product management
- Category management
- Order management
- User management
- MongoDB database integration
- RESTful API design

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (via Mongoose)
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **dotenv** - Environment variables
- **morgan** - HTTP request logger
- **nodemon** - Development server

## Project Structure

```
ECommerceProject/
├── config.env              # Environment variables
├── server.js               # Server entry point
├── package.json            # Dependencies and scripts
└── src/
    ├── app.js              # Express app configuration
    ├── auth/
    │   └── jwt.js          # JWT authentication middleware
    ├── controllers/
    │   ├── categoriesController.js
    │   ├── ordersController.js
    │   ├── productsController.js
    │   └── usersController.js
    ├── models/
    │   ├── Category.js
    │   ├── Order.js
    │   ├── OrderItems.js
    │   ├── Product.js
    │   └── User.js
    ├── routes/
    │   ├── categoriesRouter.js
    │   ├── OrdersRouter.js
    │   ├── productsRouter.js
    │   └── usersRouter.js
    └── utils/
        └── databaseUtil.js
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ECommerceProject
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Create a `config.env` file in the root directory
   - Add the following variables:
   ```
   PORT=3000
   MONGO_URL=mongodb+srv://<username>:<PASSWORD>@<cluster-url>/<database>?retryWrites=true&w=majority
   MONGO_PASSWORD=your_mongodb_password
   JWT_SECRET=your_jwt_secret_key
   ```

## Running the Application

Start the development server:
```bash
npm start
```

The server will run on `http://localhost:3000` (or the port specified in `config.env`).

API base URL: `http://localhost:3000/api/v1/`

## API Endpoints

### Products
- `/api/v1/products` - Product management endpoints

### Users
- `/api/v1/users` - User management endpoints

### Orders
- `/api/v1/orders` - Order management endpoints

### Categories
- `/api/v1/categories` - Category management endpoints

## Scripts

- `npm start` - Start the development server with nodemon
- `npm test` - Run tests (to be implemented)

## Environment Variables

- `PORT` - Server port number
- `MONGO_URL` - MongoDB connection string
- `MONGO_PASSWORD` - MongoDB password
- `JWT_SECRET` - Secret key for JWT token generation

## License

ISC

## Author

[Your Name]

