# Section 3: Postman API Testing

## Run

```bash
npm install
npm start
```

## Postman Routes

Base URL: `http://localhost:5000`

### GET `/students`
Fetch all students.

### POST `/students`
Body → raw → JSON:

```json
{
  "name": "Sajib",
  "email": "sajib@gmail.com",
  "age": 24
}
```

### PUT `/students`
Body → raw → JSON:

```json
{
  "id": 1,
  "name": "Rahim Updated",
  "email": "rahimupdated@gmail.com",
  "age": 25
}
```

### DELETE `/students`
Body → raw → JSON:

```json
{
  "id": 1
}
```
