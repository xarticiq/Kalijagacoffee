# Kalijaga Coffee & Bar - Mobile Ordering System

A modern, mobile-first web application for Kalijaga Coffee & Bar's digital ordering system.

## Features

### Complete User Flow
1. **Splash Screen** - Branded intro with coffee shop logo
2. **Order Start Screen** - Queue number display and welcome message
3. **Menu Page** - Browse menu with search and category filters
4. **Product Detail Page** - View product details, select quantity and add-ons
5. **Order Summary** - Review cart, adjust quantities, and proceed to payment
6. **Payment Page** - QRIS payment with QR code and 15-minute countdown timer
7. **Order Status** - Real-time order tracking with status updates

### Design Highlights
- ☕ Coffee shop aesthetic with earthy color palette
- 🎨 Dominant green and white color scheme
- 📱 Mobile-first responsive design
- 🔘 Rounded corners and clean UI
- ✨ Modern and minimalist interface

### Technical Features
- Real-time order status tracking
- Dynamic QR code generation with expiration
- Search and filter functionality
- Add-ons support with pricing
- Shopping cart with quantity management
- Loading, empty, error, and success states
- Smooth navigation and transitions

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **QRCode.js** - QR code generation
- **Context API** - State management

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your system.

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
d:\kj\
├── public/
│   └── coffee-icon.svg       # App icon
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Loading.jsx
│   │   └── QuantitySelector.jsx
│   ├── context/              # React Context for state management
│   │   └── OrderContext.jsx
│   ├── data/                 # Sample menu data
│   │   └── menuData.js
│   ├── pages/                # All screen components
│   │   ├── SplashScreen.jsx
│   │   ├── OrderStartScreen.jsx
│   │   ├── MenuPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── OrderSummaryPage.jsx
│   │   ├── PaymentPage.jsx
│   │   └── OrderStatusPage.jsx
│   ├── App.jsx               # Main app with routing
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Usage Flow

1. **Start**: Application opens with splash screen, then shows queue number
2. **Browse Menu**: Search and filter items by category (Coffee, Non-Coffee, Food)
3. **Add to Cart**: Quick add from menu or detailed view with add-ons
4. **Review Order**: Adjust quantities, remove items, view totals
5. **Payment**: Scan QRIS code (15-minute timer with expiration)
6. **Track Order**: Real-time status updates (Waiting → In Progress → Ready → Completed)

## Demo Features

- **Simulate Payment**: Button on payment page to simulate successful payment
- **Auto-Progress**: Order status automatically progresses for demonstration
- **Sample Data**: 14 menu items across 3 categories with realistic pricing

## Sample Menu Items

### Coffee
- Espresso, Cappuccino, Caramel Latte, Vietnamese Coffee, Cold Brew

### Non-Coffee
- Matcha Latte, Thai Tea, Chocolate Smoothie, Lemon Tea

### Food
- Croissant, Chocolate Cake, Chicken Sandwich, Blueberry Muffin, Caesar Salad

## Customizable Add-ons

- Extra Shot (+Rp 8,000)
- Oat Milk (+Rp 5,000)
- Extra Caramel (+Rp 5,000)
- Extra Cheese (+Rp 8,000)
- Extra Chicken (+Rp 15,000)
- Free options: Less Sugar, No Ice, Extra Ice, etc.

## Key Features Implementation

### Dynamic QR Codes
- Unique QR code for each order session
- 15-minute expiration timer
- Visual countdown with warnings
- Expired state handling

### Order Status Tracking
- **Waiting for Payment** - Customer hasn't completed payment
- **In Progress** - Order being prepared
- **Ready** - Order ready for pickup
- **Completed** - Order received

### Responsive Design
- Optimized for mobile devices
- Touch-friendly interface
- Large, accessible buttons
- Clear visual hierarchy

## Color Palette

### Primary (Green)
- `primary-600`: #16a34a (Main green)
- `primary-700`: #15803d (Darker green)
- `primary-50-100`: Light green tints

### Earth Tones
- `earth-50`: #faf8f5 (Background)
- `earth-700`: #73593e (Brown accents)

## Future Enhancements

- Backend integration for real orders
- Payment gateway integration
- Push notifications for order updates
- Order history
- User authentication
- Admin dashboard
- Multi-language support

## License

This is a demonstration project for Kalijaga Coffee & Bar.

---

**Built with ❤️ and ☕ by the development team**
