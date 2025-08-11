# **App Name**: Butcher POS

## Core Features:

- Secure Authentication: User authentication: Secure login for each butcher using their ID and password.
- Menu Management: Menu management: Each butcher can manage their menu items with price per kg/nos, availability, and size options (small, medium, big).
- Order Management: Order management: Display incoming order details, accept or reject orders, move accepted orders to preparation, and mark as prepared.
- Google Sheets Sync: Google Sheets Integration: Scrape new order details from a Google Sheet (using API key) and store final order data (date, order ID, butcher ID, etc.) into another Google Sheet (using API key).
- Analytics Dashboard: Analytics: Display total orders completed, total revenue, and average preparation time, along with a list of all orders processed that day with revenue and preparation time per order.
- Real-time Order Alerts: Notifications: Implement a ringing sound and vibration for new orders until addressed by the butcher.
- Intelligent Stock Tooling: Item Suggestion: Based on a butcher's inventory, and based on customer requests which were not exactly fulfilled, suggest items that can be marked up for quick sale. Uses a tool to look at the Google Sheet scraped data and a menu document and suggests relevant AI recommendations in a markdown block.

## Style Guidelines:

- Primary color: White (#FFFFFF) for a clean and modern look.
- Secondary color: Teal (#008080) as the accent color for interactive elements and highlights.  White text would maintain readability against this background.
- Background color: Light gray (#F0F0F0) for light mode, dark gray (#333333) for dark mode. User-switchable.
- Font pairing: 'Inter' (sans-serif) for headlines and 'PT Sans' (sans-serif) for body text.
- Code font: 'Source Code Pro' (monospace) for displaying data from sheets
- Use clear, professional icons to represent menu categories, order status, and analytics data. Consider using a consistent style from a library like Material Icons or Font Awesome.
- Prioritize a clean, intuitive layout with clear separation of tabs (Menu Management, Order Management, Analytics). Use cards to display order details in the Order Management tab.
- Use subtle animations for transitions and feedback, like highlighting new orders or confirming actions. Keep animations brief and functional.