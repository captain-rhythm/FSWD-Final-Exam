# Section 5: Data Insert into MongoDB

## Student Model Fields

| Field | Type |
|---|---|
| name | String |
| email | String |
| age | Number |

## Run

Make sure MongoDB is running locally.

```bash
npm install
npm start
```

## POST API

URL:

```bash
POST http://localhost:4000/add-student
```

Postman Body → raw → JSON:

```json
{
  "name": "Rahim",
  "email": "rahim@gmail.com",
  "age": 22
}
```

## Success Response Example

```json
{
  "success": true,
  "message": "Student data inserted successfully",
  "data": {
    "name": "Rahim",
    "email": "rahim@gmail.com",
    "age": 22
  }
}
```

## Optional GET API

```bash
GET http://localhost:4000/students
```
