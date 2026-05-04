# Haratres F.I.T Internship Assignment - Question 2

## 1. Project Overview

This project was developed for the Haratres F.I.T Internship Assignment, Question 2.

The original case asks for a Java program that manages products for an e-commerce platform. The system should allow the user to enter product information, sort products by selected criteria, add selected products to a cart, and calculate the cart total according to a discount rule.

Although the assignment describes the flow in a console-based format, this project was implemented as a full-stack web application. The backend was developed with Java and Spring Boot, while the frontend was added with React and TypeScript to provide a clearer and more user-friendly interface.

The main business logic is implemented in the backend. The frontend is an additional layer that makes the system easier to test and demonstrate.

---

## 2. Technologies Used

### Backend

- Java 17
- Spring Boot 3.5.14
- Maven
- Spring Web
- Bean Validation
- Lombok

### Frontend

- React
- TypeScript
- Vite
- React Router DOM
- CSS

---

## 3. Folder Structure

The project is organized under the main `HaratresFitCase` folder.

```text
HaratresFitCase
├── q1
│   ├── backend
│   └── frontend
└── q2
    ├── backend
    └── frontend
```

Question 2 has its own backend and frontend folders:

```text
q2
├── backend
│   └── src/main/java/com/haratres/fitassignmentq2/question2
│       ├── controller
│       ├── dto
│       ├── model
│       └── service
└── frontend
    └── src
        ├── pages
        └── services
```

---

## 4. How to Run the Backend

Open a terminal and run:

```bash
cd ~/Desktop/HaratresFitCase/q2/backend
./mvnw spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

---

## 5. How to Run the Frontend

Open a second terminal and run:

```bash
cd ~/Desktop/HaratresFitCase/q2/frontend
npm install
npm run dev
```

The frontend usually runs on:

```text
http://localhost:5173
```

If port `5173` is already in use, Vite may start the frontend on another port such as:

```text
http://localhost:5174
```

---

## 6. Backend-only Usage

The assignment can also be tested only from the backend without using the frontend.

This is useful if the reviewer wants to test the Java/Spring Boot part directly.

Example:

```bash
curl -X POST http://localhost:8080/api/question2/products \
-H "Content-Type: application/json" \
-d '{
  "name": "Kalem",
  "price": 1.5,
  "stock": 100,
  "rating": 4
}'
```

Expected response:

```json
{
  "name": "Kalem",
  "price": 1.5,
  "stock": 100,
  "rating": 4.0
}
```

---

## 7. API Endpoints

### Product Endpoints

#### Add Product

```http
POST /api/question2/products
```

Request example:

```json
{
  "name": "Kalem",
  "price": 1.5,
  "stock": 100,
  "rating": 4
}
```

#### Get All Products

```http
GET /api/question2/products
```

#### Sort Products

```http
GET /api/question2/products/sort?criteria=rating&direction=desc
```

Supported criteria:

```text
name
stock
rating
```

Supported directions:

```text
asc
desc
artan
azalan
```

---

### Cart Endpoints

#### Add Product to Cart

```http
POST /api/question2/cart/add
```

Request example:

```json
{
  "productName": "Defter",
  "quantity": 2
}
```

#### Get Cart Summary

```http
GET /api/question2/cart/summary
```

#### Get Cart Count

```http
GET /api/question2/cart/count
```

#### Remove One Quantity from Cart

```http
DELETE /api/question2/cart/remove?productName=Defter
```

This endpoint decreases the quantity of the selected product by 1. If the product quantity becomes 0, the product is removed from the cart.

---

## 8. How Assignment Requirements Are Covered

### Product Information Input

The assignment requires the user to enter:

- Product name
- Price
- Stock quantity
- Rating out of 5

In this project, these fields are collected from the frontend forms and sent to the backend.

The backend validates the inputs with the following rules:

| Requirement | Implementation |
|---|---|
| Product name must be maximum 20 characters | Backend validation and frontend validation |
| Price must be between 1 and 100 | Backend validation and frontend validation |
| Stock must be at least 1 | Backend validation and frontend validation |
| Rating must be out of 5 | Frontend star rating and backend request field |
| More than one different product must be entered | Initial screen requires two products and duplicate products are prevented |

---

### Sorting

The assignment requires sorting by a selected criterion and direction.

In this project, the user can select:

- Name
- Stock
- Rating

The user can also select:

- Ascending
- Descending

The frontend sends these choices to the backend. The backend sorts the products and returns the sorted list.

Example:

```http
GET /api/question2/products/sort?criteria=rating&direction=desc
```

---

### Adding Products to Cart

The assignment asks the user whether they want to add a product to the cart and then asks for the product name and quantity.

Since this project is a web application, the same logic is represented with product cards and buttons.

Instead of manually typing the product name, the user selects a product from the product list and enters the quantity.

For example:

```text
Defter card
Quantity: 2
Click "Sepete Ekle"
```

The backend still receives the product name and quantity:

```json
{
  "productName": "Defter",
  "quantity": 2
}
```

The backend checks:

- Whether the product exists
- Whether the stock is enough
- Whether the quantity is valid

If the stock is not enough, the user receives an error message.

---

### Minimum Two Different Products in Cart

The assignment expects the cart flow to include at least two products.

In this project, the frontend prevents the user from going to the cart summary if there are not at least two different products in the cart.

If the user adds only one product type, even with quantity 2, the system shows this message:

```text
İndirimli sepet tutarını hesaplamak için sepette en az 2 farklı ürün olmalıdır. Lütfen sepete farklı bir ürün daha ekleyiniz.
```

This makes the discount calculation more meaningful because the discount rule compares products according to their cart order.

---

### Cart Total Calculation

The assignment states that the cart total should be calculated according to the order of products in the cart.

Rule:

If the first product's unit price is greater than the second product's unit price, the second product's unit price is subtracted from the first product's unit price.

This logic is applied across the cart.

Example:

```text
Defter: 3.00
Kalem: 1.50
```

Since Defter is more expensive than Kalem:

```text
3.00 - 1.50 = 1.50
```

If the cart is:

```text
Defter quantity 2
Kalem quantity 2
```

Then:

```text
Defter total = 2 × 1.50 = 3.00
Kalem total = 2 × 1.50 = 3.00
Cart total = 6.00
```

This matches the sample case logic.

---

## 9. Differences From the Original Console Flow

The assignment describes the expected flow like a console application.

This project implements the same business rules as a web application.

The following adaptations were made:

| Original Console Flow | Web Application Version |
|---|---|
| Ask "How many products will you enter?" | Initial page requires two products; more products can be added later |
| Ask product details one by one | Product forms are used |
| Ask sorting criterion with text input | Dropdown selection is used |
| Ask ascending or descending with text input | Dropdown selection is used |
| Ask "Do you want to add product to cart?" | "Sepete Ekle" button is used |
| Ask product name manually | Product is selected from product card |
| Ask quantity manually | Quantity input is used |
| Print cart summary in console | Cart page displays a table |

This approach keeps the assignment logic but improves usability and testability.

---

## 10. Sample Test Scenario

### Step 1: Add Initial Products

Product 1:

```text
Name: Kalem
Price: 1.5
Stock: 100
Rating: 4
```

Product 2:

```text
Name: Defter
Price: 3
Stock: 50
Rating: 5
```

Expected result:

The user is redirected to the products page.

---

### Step 2: Sort Products

Select:

```text
Criteria: Rating
Direction: Descending
```

Expected order:

```text
Defter
Kalem
```

---

### Step 3: Add Products to Cart

Add:

```text
Defter quantity 2
Kalem quantity 2
```

Expected cart count:

```text
4
```

---

### Step 4: View Cart

Expected cart:

```text
Defter | Quantity: 2 | Original Unit Price: 3.00 | Discounted Unit Price: 1.50 | Total: 3.00
Kalem  | Quantity: 2 | Original Unit Price: 1.50 | Discounted Unit Price: 1.50 | Total: 3.00
```

Expected total:

```text
6.00
```

---

## 11. Important Notes

- The project currently uses in-memory lists.
- No external database is required.
- When the backend is restarted, products and cart data are reset.
- This keeps the project simple and suitable for assignment demonstration.
- The frontend was added as an extra layer for better user experience.
- The backend can still be tested independently with curl commands.

---

## 12. Backend Test Commands

### Add Kalem

```bash
curl -X POST http://localhost:8080/api/question2/products \
-H "Content-Type: application/json" \
-d '{
  "name": "Kalem",
  "price": 1.5,
  "stock": 100,
  "rating": 4
}'
```

### Add Defter

```bash
curl -X POST http://localhost:8080/api/question2/products \
-H "Content-Type: application/json" \
-d '{
  "name": "Defter",
  "price": 3,
  "stock": 50,
  "rating": 5
}'
```

### Sort by Rating Descending

```bash
curl "http://localhost:8080/api/question2/products/sort?criteria=rating&direction=desc"
```

### Add Defter to Cart

```bash
curl -X POST http://localhost:8080/api/question2/cart/add \
-H "Content-Type: application/json" \
-d '{
  "productName": "Defter",
  "quantity": 2
}'
```

### Add Kalem to Cart

```bash
curl -X POST http://localhost:8080/api/question2/cart/add \
-H "Content-Type: application/json" \
-d '{
  "productName": "Kalem",
  "quantity": 2
}'
```

### View Cart Summary

```bash
curl http://localhost:8080/api/question2/cart/summary
```

Expected total:

```text
6.00
```

---

## 13. Tested Backend Scenarios

The backend was tested with the following cases:

- Valid product creation
- Price lower than 1
- Price higher than 100
- Stock lower than 1
- Product name longer than 20 characters
- Duplicate product name
- Product listing
- Product sorting by rating and stock
- Invalid sorting criterion
- Invalid sorting direction
- Adding a non-existing product to cart
- Adding more quantity than available stock
- Adding products to cart
- Cart count calculation
- Discounted cart total calculation
- Removing product quantity from cart

All tested scenarios returned the expected results.

---

## 14. Final Note

The frontend was not strictly required by the case, but it was added intentionally to make the application easier to use, easier to demonstrate, and closer to a real e-commerce product management flow.

The backend remains fully testable on its own through REST API endpoints.
