# Setup Guide - Kalijaga Coffee & Bar Ordering System

## Quick Start Instructions

### Step 1: Install Node.js (if not already installed)

If you don't have Node.js installed:
1. Download Node.js from https://nodejs.org/
2. Install the LTS version
3. Restart your terminal after installation

### Step 2: Verify Node.js Installation

Open a **NEW** terminal window and verify:
```bash
node --version
npm --version
```

Both commands should show version numbers.

### Step 3: Install Dependencies

Navigate to the project directory and install:
```bash
cd d:\kj
npm install
```

This will install all required packages:
- React & React DOM
- React Router DOM
- Vite (build tool)
- Tailwind CSS
- QRCode library
- And all dev dependencies

### Step 4: Run the Development Server

Start the application:
```bash
npm run dev
```

The terminal will show a URL like `http://localhost:5173`

### Step 5: Open in Browser

Open your browser and go to:
- http://localhost:5173

**For best experience**: Open browser DevTools (F12) and toggle device toolbar to mobile view.

## Recommended Testing Flow

1. **Splash Screen** (auto-navigates after 2.5 seconds)
   - See the Kalijaga Coffee & Bar logo

2. **Order Start Screen**
   - View your queue number (#3)
   - Click "Order Now"

3. **Menu Page**
   - Try the search bar (search "latte")
   - Filter by category (Coffee, Non-Coffee, Food)
   - Quick add items with "+" button
   - Click any item for details

4. **Product Detail**
   - Adjust quantity
   - Select add-ons (Extra Shot, Oat Milk, etc.)
   - Click "Add to Order"
   - Notice addon pricing

5. **Menu Page (with cart)**
   - See cart badge with item count
   - Click "View Order"

6. **Order Summary**
   - Review items with add-ons
   - Adjust quantities with +/- buttons
   - Remove items
   - View price breakdown
   - Click "Continue to Payment"

7. **Payment Page**
   - See QR code generated
   - Watch 15-minute countdown timer
   - Try "Download QR Code" button
   - Click "Simulate Payment Complete" (demo button)

8. **Order Status Page**
   - Watch status change automatically:
     - In Progress → Ready (after 8 seconds)
     - Ready → Completed (after 5 seconds)
   - See timeline animation
   - Click "Start New Order" when completed

## Testing Different Scenarios

### Empty Cart
1. Go to `/cart` directly
2. See empty state with "Browse Menu" button

### Sold Out Items
- Cold Brew (Coffee)
- Caesar Salad (Food)
These show "Sold Out" badge and can't be added

### Search Functionality
- Search "coffee" - shows all coffee items
- Search "chocolate" - shows Chocolate Smoothie and Cake
- Search "xyz" - shows empty state

### QR Code Expiration
The payment QR code expires in 15 minutes. The timer shows:
- Green when > 5 minutes remaining
- Red warning when < 5 minutes remaining
- Expired state when timer reaches 0

### Multiple Add-ons
Try ordering Caramel Latte with:
- Extra Shot (+Rp 8,000)
- Oat Milk (+Rp 5,000)
- Extra Caramel (+Rp 5,000)
Watch the price update dynamically

## Browser DevTools - Mobile View

For the best testing experience:

### Chrome/Edge
1. Press F12
2. Press Ctrl+Shift+M (or click device toolbar icon)
3. Select a mobile device (e.g., iPhone 12 Pro)

### Firefox
1. Press F12
2. Press Ctrl+Shift+M
3. Choose "Responsive Design Mode"

## Project URLs

Once running, you can access:
- Home: http://localhost:5173/
- Menu: http://localhost:5173/menu
- Cart: http://localhost:5173/cart
- Payment: http://localhost:5173/payment
- Order Status: http://localhost:5173/order-status

## Troubleshooting

### "npm is not recognized"
- Node.js is not installed or not in PATH
- Solution: Install Node.js and restart terminal

### Port 5173 already in use
- Another app is using the port
- Solution: Close other Vite apps or change port in vite.config.js

### Images not loading
- External images from Unsplash may fail
- Solution: Check internet connection

### Module not found errors
- Dependencies not installed
- Solution: Run `npm install` again

### Tailwind styles not working
- Build process issue
- Solution: Stop dev server (Ctrl+C) and run `npm run dev` again

## Build for Production

When ready to deploy:

```bash
# Build optimized production version
npm run build

# Preview the production build
npm run preview
```

The build will be in the `dist/` folder.

## Development Tips

### Hot Reload
The dev server supports hot module replacement. Changes to files will automatically reflect in the browser.

### File Structure
- Edit `/src/pages/*.jsx` for screen changes
- Edit `/src/data/menuData.js` to modify menu items
- Edit `/src/context/OrderContext.jsx` for state logic
- Edit `tailwind.config.js` for color customization

### Adding Menu Items
Edit `src/data/menuData.js`:
```javascript
{
  id: 15,
  name: "New Item",
  category: "Coffee", // or "Non-Coffee", "Food"
  price: 35000,
  description: "Your description",
  image: "https://images.unsplash.com/photo-...",
  available: true,
  addons: ["Extra Shot", "Less Sugar"]
}
```

### Customizing Colors
Edit `tailwind.config.js` to change the color scheme.

## Support

For issues or questions:
1. Check console for error messages (F12)
2. Verify all dependencies installed
3. Ensure Node.js version is >= 16
4. Try clearing browser cache

---

**Happy Testing! ☕**
