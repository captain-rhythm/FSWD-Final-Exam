# Postman Testing Guide

## Section 3 Base URL

`http://localhost:5000`

### 1. Fetch All Students

Method: `GET`

URL:

```bash
http://localhost:5000/students
```

### 2. Add Student

Method: `POST`

URL:

```bash
http://localhost:5000/students
```

Body → raw → JSON:

```json
{
  "name": "Sajib",
  "email": "sajib@gmail.com",
  "age": 24
}
```

### 3. Update Student

Method: `PUT`

URL:


http://localhost:5000/students
```

Body → raw → JSON:

```json
{
  "id": 1,
  "name": "Rahim Updated",
  "email": "rahimupdated@gmail.com",
  "age": 25
}
```

### 4. Delete Student

Method: `DELETE`

URL:

```bash
http://localhost:5000/students
```

Body → raw → JSON:

```json
{
  "id": 1
}
```

---

## Section 5 Base URL

`http://localhost:4000`

### Insert Student into MongoDB

Method: `POST`

URL:

```bash
http://localhost:4000/add-student
```

Body → raw → JSON:

```json
{
  "name": "Rahim",
  "email": "rahim@gmail.com",
  "age": 22
}
```
