# Web-Development-Lab-9

A REST API for a small library of books, built with Node.js, Express and MongoDB. The books are stored in a MongoDB Atlas database through Mongoose, so changes are kept when the server restarts.

## Running the server

Set the MongoDB connection string, then start the server:

```bash
npm install
set MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
npm start
```

The server runs on `http://localhost:5000`.

## Data model

| Field       | Type    | Notes                                    |
|-------------|---------|------------------------------------------|
| `title`     | String  | Required. Used to find a book in the URL |
| `author`    | String  | Required                                 |
| `year`      | Number  | Optional                                 |
| `available` | Boolean | Defaults to `true`                       |

MongoDB also adds an `_id` and a `__v` field to every book.

## API Documentation

| Method | Path            | Description            |
|--------|-----------------|------------------------|
| GET    | `/books`        | Get all books          |
| GET    | `/books/:title` | Get one book by title  |
| POST   | `/books`        | Add a new book         |
| DELETE | `/books/:title` | Delete a book by title |

Titles with spaces must be URL-encoded in the path, for example `Clean%20Code`.

### GET /books

Returns every book in the database.

- **Response `200 OK`**: an array of book objects.

### GET /books/:title

Returns the book with the given title.

- **Response `200 OK`**: the book object.
- **Response `404 Not Found`**: `{ "message": "Book not found" }`

### POST /books

Adds a new book. `available` is set to `true`.

- **Request body (JSON)**:

```json
{ "title": "Refactoring", "author": "Martin Fowler", "year": 1999 }
```

- **Response `201 Created`**: the new book object.
- **Response `400 Bad Request`**: if `title` or `author` is missing.

### DELETE /books/:title

Deletes the book with the given title.

- **Response `200 OK`**: `{ "message": "Book deleted successfully" }`
- **Response `404 Not Found`**: `{ "message": "Book not found" }`
