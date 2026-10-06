# 👕 WTWR (What to Wear?) API

## 📖 Overview

The back end for the WTWR app. It's a REST API that stores users and clothing items in a database, so the React front end can save and load wardrobe items by weather type.

## ✨ Functionality

### 👥 Users

| Method | Endpoint         | What it does                      |
| ------ | ---------------- | --------------------------------- |
| GET    | `/users`         | Returns all users                 |
| GET    | `/users/:userId` | Returns one user by `_id`         |
| POST   | `/users`         | Creates a user (`name`, `avatar`) |

### 👚 Clothing items

| Method | Endpoint               | What it does                                    |
| ------ | ---------------------- | ----------------------------------------------- |
| GET    | `/items`               | Returns all clothing items                      |
| POST   | `/items`               | Creates an item (`name`, `weather`, `imageUrl`) |
| DELETE | `/items/:itemId`       | Deletes an item by `_id`                        |
| PUT    | `/items/:itemId/likes` | Likes an item (a user can only like it once)    |
| DELETE | `/items/:itemId/likes` | Removes a like                                  |

### 🚨 Error handling

| Status | When it happens                                            |
| ------ | ---------------------------------------------------------- |
| `400`  | Invalid data, or an invalid ID in the URL                  |
| `404`  | The user or item doesn't exist, or the route doesn't exist |
| `500`  | Default server error                                       |

Every error response is JSON with a `message` field.

### 🔐 Temporary authorization

A temporary middleware adds a hardcoded test user to every request (`req.user._id`), so new items get an `owner`. Real authorization will replace it in a later sprint.

## 🧰 Technologies and techniques

### 🛠️ Stack

- 🟢 **Node.js**: runs JavaScript on the server
- 🚂 **Express**: handles routing and middleware
- 🍃 **MongoDB**: the database that stores the data
- 🧬 **Mongoose**: defines schemas and models and talks to MongoDB
- ✅ **validator**: checks that `avatar` and `imageUrl` are real URLs
- 🔁 **nodemon**: restarts the server when files change (hot reload)
- 🧹 **ESLint** (Airbnb style): keeps the code consistent
- 📬 **Postman**: used to test every endpoint

### 🧠 Techniques

- 🗂️ **Routes and controllers split**: routes match URLs, controllers hold the logic
- 📐 **Schemas with validation**: `required`, `minlength`/`maxlength`, `enum`, and custom URL validators
- 🔗 **Document references**: `owner` and `likes` use `ObjectId` with `ref: "user"`
- ❤️ **`$addToSet` and `$pull`**: likes stay unique, and unliking removes the user
- 🔍 **`orFail()`**: a missing document triggers a 404 instead of returning `null`
- 🚦 **Centralized status codes** in `utils/errors.js`
- 🪪 **Middleware**: JSON parsing, temporary user, and a catch-all 404 handler

## 🚀 Running the project

- `npm install` installs the dependencies
- `npm run start` launches the server on port `3001`
- `npm run dev` launches the server with hot reload

Requires MongoDB running locally at `mongodb://127.0.0.1:27017/wtwr_db`.

## 🔗 Links

- Front end repo: [your React project link]
