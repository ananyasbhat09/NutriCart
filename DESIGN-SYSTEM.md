# Nutri-Cart – Design System

## 1. Colour Palette

Our website uses a green-based colour theme to represent freshness, healthy food and nature. It supports both dark mode and light mode.

### Primary Colour
- Green: `#22c55e`
- Used for buttons, highlights, active categories and important actions.

### Secondary Colour
- Dark Green: `#14532d`
- Used for the logo background and selected category buttons.
- Light Green: `#4ade80`
- Used for hover effects and icons.

### Background Colours

**Dark Theme**
- Main Background: `#0b1120`
- Surface: `#151f30`
- Secondary Surface: `#1c293a`

**Light Theme**
- Main Background: `#f4f8f4`
- Surface: `#ffffff`
- Secondary Surface: `#edf4ed`

### Text Colours
- Dark Theme Primary Text: `#f1f5f9`
- Dark Theme Muted Text: `#94a3b8`
- Light Theme Primary Text: `#17251c`
- Light Theme Muted Text: `#647568`

### Accent Colours
- Green Accent: `#22c55e`
- Light Green Accent: `#4ade80`
- Border in Dark Theme: `#29384b`
- Border in Light Theme: `#dce7dc`

### Error Colour
- Red: `#f87171`
- Used for favourite button hover indication.

### Success Colour
- Green: `#22c55e`
- Used for positive actions and highlights.

## 2. Typography

### Font Family
- Arial, Helvetica, sans-serif

### Headings
- Bold font weight.
- Used for page titles, product names and section headings.

### Body Text
- Regular font weight.
- Used for descriptions and general content.

### Buttons
- Bold font weight.
- Used for navigation actions and interactive buttons.

### Small Text
- Smaller font sizes are used for labels, product details and supporting information.

## 3. Reusable UI Components

The following reusable UI components are used throughout Nutri-Cart.

| Component | Purpose |
|---|---|
| Navbar | Provides navigation, search, login, theme toggle and cart access. |
| Hero Section | Introduces the website and its main purpose. |
| Category Buttons | Allow users to filter groceries by category. |
| Product Card | Displays product images, names, prices and actions. |
| Nutrition Panel | Displays nutritional information about products. |
| Recipe Card | Displays recipe names, preparation time and details. |
| Cart Summary | Displays selected products and total price. |
| Buttons and Icons | Provide interactive actions throughout the website. |

## 4. Layout and Responsiveness

- Flexbox and CSS Grid are used to organize interface elements.
- Rounded corners are used for cards, buttons and panels.
- Hover effects provide visual feedback during interaction.
- Responsive CSS media queries adapt the layout for smaller screens.
- The main content container uses a maximum width of 1400px.

## 5. Theme Support

Nutri-Cart supports both light and dark themes.

- Dark mode uses dark backgrounds with light text.
- Light mode uses light backgrounds with dark text.
- CSS variables are used to manage theme colours.
- The selected theme is managed through React Context and saved using localStorage.

## 6. Design Approach

The overall design focuses on simplicity, usability and visual consistency. Green is used as the primary colour to reflect freshness and healthy food choices. Reusable components, consistent spacing, rounded cards and responsive layouts provide a consistent user experience across the website.