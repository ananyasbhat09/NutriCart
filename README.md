# Nutri-Cart 🥑

## About the Project

Nutri-Cart is a smart grocery-shopping website that combines grocery shopping with nutritional information and recipe suggestions.

The main aim of this project is to help users explore grocery products, understand their nutritional values and discover simple recipes that can be prepared using those ingredients.

## Project Idea

Nutri-Cart was developed as an idea to make everyday grocery shopping more informative and convenient by bringing product information, nutrition details and recipe suggestions together in one platform.

## Features

- **Homepage:** Introduces Nutri-Cart and its main features.
- **Product Listing:** Displays grocery products with images, names and prices.
- **Search:** Allows users to search for grocery products.
- **Category Filtering:** Organizes products into Fruits, Vegetables, Dairy, Dry Fruits and Grains.
- **Nutrition Information:** Displays calories, protein, carbohydrates, fat, fibre and sugar.
- **Nutritional Assessment:** Provides information about the nutritional characteristics of products.
- **Recipe Suggestions:** Provides recipes with preparation time, ingredients and steps.
- **Shopping Cart:** Allows users to add and remove products and view the total price.
- **Login and Logout:** Provides a frontend login interface.
- **Light and Dark Mode:** Allows users to switch between themes.
- **Product Favourites:** Allows users to mark favourite products.

## Technology Stack

- Next.js
- React
- JavaScript
- Tailwind CSS
- Custom CSS
- React Context API
- Lucide React
- Browser localStorage

## Project Structure

```text
NutriCart/
├── app/
│   ├── cart/
│   ├── context/
│   ├── login/
│   ├── nutrition/
│   ├── products/
│   ├── recipes/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
├── data/
│   └── products.js
├── public/
│   └── products/
├── DESIGN-SYSTEM.md
├── README.md
└── package.json
```

## State Management

React Context API is used to manage shared shopping cart information and theme settings across different pages.

Browser localStorage is used to preserve cart items and theme preferences after refreshing the website.

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/ananyasbhat09/NutriCart.git
```

2. Navigate into the project folder:

```bash
cd NutriCart
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application in your browser:

`http://localhost:3000`

## Team Members and Contributions

| Team Member | Contributions |
|---|---|
| Ananya | Implemented separate pages, shared cart management using React Context API, light and dark theme functionality, and integrated grocery product images. |
| Adithi | Worked on product filtering and layout improvements, product favourite functionality, grocery navigation improvements and product card image support. |

## Current Scope

Nutri-Cart currently uses static dummy product data and frontend functionality. A backend or external API is not required for the current MVP.

## Future Enhancements

- Integration with a database.
- Secure user authentication.
- Expanded grocery product catalogue.
- More nutrition information and recipe suggestions.
- Improved product comparison functionality.

## License

This project was developed as part of an academic milestone project.