# 👕 WTWR (What to Wear?) API

## 📖 Overview

The back end for the WTWR app. It's a REST API that stores users and clothing items in a database, so the React front end can save and load wardrobe items by weather type. Users sign up, sign in to receive a JWT, and use that token to access protected routes.

## ✨ Functionality

### 🔐 Authentication

| Method | Endpoint  | Auth   | What it does                                                    |
| ------ | --------- | ------ | --------------------------------------------------------------- |
| POST   | `/signup` | Public | Creates a user (`name`, `avatar`, `email`, `password`)          |
| POST   | `/signin` | Public | Checks `email` and `password`, returns a JWT (valid for 7 days) |

Passwords are hashed before they are saved, and the hash is never returned in a response. Emails must be unique.

Protected routes expect the token in the request header:

```
Authorization: Bearer <token>
```

### 👥 Users

| Method | Endpoint    | Auth      | What it does                                        |
| ------ | ----------- | --------- | --------------------------------------------------- |
| GET    | `/users/me` | Protected | Returns the current user                            |
| PATCH  | `/users/me` | Protected | Updates the current user's `name` and `avatar` only |

### 👚 Clothing items

| Method | Endpoint               | Auth      | What it does                                                       |
| ------ | ---------------------- | --------- | ------------------------------------------------------------------ |
| GET    | `/items`               | Public    | Returns all clothing items                                         |
| POST   | `/items`               | Protected | Creates an item (`name`, `weather`, `imageUrl`); owner is the user |
| DELETE | `/items/:itemId`       | Protected | Deletes an item, only if the current user owns it                  |
| PUT    | `/items/:itemId/likes` | Protected | Likes an item (a user can only like it once)                       |
| DELETE | `/items/:itemId/likes` | Protected | Removes the current user's like                                    |

### 🚨 Error handling

| Status | When it happens                                            |
| ------ | ---------------------------------------------------------- |
| `400`  | Invalid data, or an invalid ID in the URL                  |
| `401`  | Missing or invalid token, or incorrect email or password   |
| `403`  | The user tries to delete an item they don't own            |
| `404`  | The user or item doesn't exist, or the route doesn't exist |
| `409`  | An account with that email already exists                  |
| `500`  | Default server error                                       |

Every error response is JSON with a `message` field.

## 🧰 Technologies and techniques

### 🛠️ Stack

- 🟢 **Node.js**: runs JavaScript on the server
- 🚂 **Express**: handles routing and middleware
- 🍃 **MongoDB**: the database that stores the data
- 🧬 **Mongoose**: defines schemas and models and talks to MongoDB
- 🔑 **jsonwebtoken**: creates and verifies JWTs for authorization
- 🔒 **bcryptjs**: hashes passwords before they are saved
- ✅ **validator**: checks that `avatar` and `imageUrl` are valid URLs and `email` is a valid email
- 🌐 **cors**: allows the front end to call the API from another origin
- 🔁 **nodemon**: restarts the server when files change (hot reload)
- 🧹 **ESLint** (Airbnb style): keeps the code consistent
- 📬 **Postman**: used to test every endpoint

### 🧠 Techniques

- 🗂️ **Routes and controllers split**: routes match URLs, controllers hold the logic
- 📐 **Schemas with validation**: `required`, `minlength`/`maxlength`, `enum`, `unique`, and custom validators
- 🔗 **Document references**: `owner` and `likes` use `ObjectId` with `ref: "user"`
- ❤️ **`$addToSet` and `$pull`**: likes stay unique, and unliking removes the user
- 🔍 **`orFail()`**: a missing document triggers a 404 instead of returning `null`
- 🪪 **Authorization middleware**: verifies the JWT and sets `req.user` before protected routes run
- 🙈 **`select: false`**: keeps the password hash out of query results
- ♻️ **`runValidators: true`**: schema rules also apply when updating a profile
- 🛡️ **Ownership check**: only an item's owner can delete it (otherwise 403)
- 🚦 **Centralized status codes** in `utils/errors.js`
- 🧱 **Catch-all handler**: unknown routes return `Requested resource not found`

## 🚀 Running the project

- `npm install` installs the dependencies
- `npm run start` launches the server on port `3001`
- `npm run dev` launches the server with hot reload

Requires MongoDB running locally at `mongodb://127.0.0.1:27017/wtwr_db`.

## 🔗 Links

- [[Front End WTWR Repo](https://github.com/trustakaat/se_project_react)]
