# Nike Sport

E-commerce web project built with **Node.js, Express, Mongoose (MongoDB Atlas)** and **Tailwind CSS**, using the MVC pattern.

## Features
- Product pages: Shirts, Shoes, Caps
- Full CRUD on products (add, view, edit, delete)
- Feedback form saved to the database

## Project Structure
```
├── models/        mongodb.js (connection), productModel.js, feedbackModel.js
├── controllers/   productController.js
├── routes/        pageRoutes.js (pages), productRoutes.js (API)
├── views/         index, shirts, shoes, caps, feedback (.html)
├── public/
│   └── js/        api.js (shared helpers + fetch), products.js (product pages entry),
│                  product-render.js (read), product-create.js, product-edit.js,
│                  product-delete.js, feedback.js (feedback page)
├── .env           MONGODB_URI and PORT (not uploaded to Git, see .env.example)
├── server.js      app entry point
└── seed.js        sample data
```

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and put your Atlas connection string in it (`.env` is never uploaded to Git)
3. `npm run seed` (optional sample data)
4. `npm start` and open http://localhost:3000

## API
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products?category=shoes` | List products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| POST | `/api/feedback` | Save feedback |
| GET | `/api/feedback` | List feedback |

## Database
Database `nike` with two collections: `products` and `feedback`.
