# 🌱 Smart Vegetable Supply Optimizer

A modern, professional web application for optimizing vegetable loading inside transport containers using the **Greedy Fractional Knapsack Algorithm**. Built with HTML5, CSS3, JavaScript, and Chart.js.

## 🎯 Features

### Core Functionality
- **Vegetable Management**: Add, view, and delete vegetables with name, weight, and profit
- **Automatic Ratio Calculation**: System automatically computes profit-to-weight ratios
- **Container Capacity Configuration**: Set custom transport container capacity
- **Greedy Knapsack Optimization**: Uses advanced algorithm to maximize profit within capacity constraints
- **Fractional Selection**: Can select partial quantities of vegetables for maximum efficiency

### Dashboard Features
- 🌿 **Modern Dark Green Theme**: Agriculture-themed UI with professional glassmorphism design
- 📊 **Real-time Visualization**: Dynamic doughnut chart showing selected vs rejected vegetables
- 📈 **Detailed Results Cards**: Shows total profit, capacity usage, remaining space, and utilization percentage
- ✅ **Results Breakdown**: Displays selected and rejected vegetables with detailed metrics
- 💾 **Local Storage**: Automatically saves data for persistence across sessions

### Educational Components
- 📚 **Algorithm Explanation**: "How Greedy Algorithm Works" section with 4-step breakdown
- ⚡ **Complexity Analysis Table**: Professional table showing time and space complexity for each operation
- 🔍 **Detailed Metrics**: Operation analysis including sorting, ratio calculation, selection, storage, and rendering

## 🚀 How to Use

### 1. **Add Container Capacity**
   - Enter your transport container capacity in kilograms
   - Default is 100 kg

### 2. **Add Vegetables**
   - Enter vegetable name (e.g., "Tomato", "Carrot")
   - Input weight in kg (0.1 - unlimited)
   - Input profit in $ (0.1 - unlimited)
   - Click "Add Vegetable" or press Enter
   - View all added vegetables in the inventory list

### 3. **Optimize Loading**
   - Click "🚀 Optimize Loading" button
   - Algorithm calculates optimal loading strategy
   - View results in real-time

### 4. **Analyze Results**
   - **Selected Vegetables**: Items loaded in the container (may be fractional)
   - **Rejected Vegetables**: Items that don't fit or have lower profit ratios
   - **Statistics Cards**: Displays total profit, capacity usage, remaining space, utilization rate
   - **Doughnut Chart**: Visual representation of selection ratio

### 5. **Reset**
   - Click "🔄 Reset All" to clear all data and start fresh

## 🧠 Algorithm Explanation

### Greedy Fractional Knapsack Algorithm

The algorithm follows a **greedy approach** to maximize profit:

**Step 1: Calculate Profit-to-Weight Ratio**
```
Ratio = Profit ÷ Weight
```
Each vegetable gets a ratio indicating profit per unit weight.

**Step 2: Sort by Ratio (Descending)**
- Vegetables are sorted from highest to lowest profit-to-weight ratio
- Higher ratios (more profitable items) are considered first

**Step 3: Greedy Selection**
- Iterate through sorted vegetables
- If vegetable fits entirely: take 100% of it
- If vegetable partially fits: take the fractional amount that fills remaining capacity
- Continue until container is full or all items processed

**Step 4: Maximize Profit**
- Result is guaranteed optimal profit within capacity constraints

### Time Complexity Analysis

| Operation | Complexity | Description |
|-----------|-----------|-------------|
| Ratio Calculation | O(n) | Calculate ratio for each vegetable |
| Sorting | O(n log n) | Sort vegetables by ratio |
| Greedy Selection | O(n) | Iterate and select vegetables |
| Data Storage | O(n) | Store n vegetables in memory |
| Chart Rendering | O(n) | Render visualization |
| **Overall** | **O(n log n)** | Dominated by sorting step |

**Space Complexity: O(n)** - Stores all vegetables and results

## 🎨 Design Features

### Modern UI/UX
- **Dark Green Agriculture Theme**: Semantic color scheme for agriculture context
- **Glassmorphism Design**: Frosted glass effect with backdrop blur
- **Smooth Animations**: Fade-in, slide, scale, and float animations
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, smooth transitions, visual feedback

### Visual Hierarchy
- **Header Section**: Logo, title, and key statistics
- **Input Panel**: Container setup and vegetable management
- **Results Panel**: Comprehensive results visualization and analysis
- **Educational Section**: Algorithm explanation and complexity analysis
- **Footer**: Project information and credits

## 📱 Responsive Design

- **Desktop (1200px+)**: Full dual-column layout with optimal spacing
- **Tablet (768px - 1200px)**: Adjusted layout for medium screens
- **Mobile (<768px)**: Single-column layout for maximum readability

## 💾 Data Persistence

The application uses **localStorage** to persist data:
- All vegetables and container capacity are automatically saved
- Data persists across browser sessions
- Can be reset with the "Reset All" button

## 🛠️ Technology Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling with:
  - CSS Grid & Flexbox
  - Glassmorphism effects
  - Smooth animations
  - Gradient backgrounds
  - Backdrop filters
- **JavaScript (ES6+)**:
  - OOP with classes
  - Event handling
  - Array methods (sort, map, filter)
  - Local storage API
- **Chart.js**: Beautiful data visualization

## 📊 Example Usage

### Sample Data (Available in Console)
Run this command in the browser console to load sample vegetables:
```javascript
loadSampleData();
```

This loads:
- Tomato (5kg, $25)
- Carrot (3kg, $20)
- Lettuce (2kg, $8)
- Potato (8kg, $30)
- Cucumber (4kg, $18)
- Bell Pepper (3kg, $22)

## 🎯 Real-World Applications

This algorithm is used in:
- **Logistics & Supply Chain**: Truck/container loading optimization
- **Agriculture**: Harvest packing for transport
- **E-Commerce**: Order picking optimization
- **Warehouse Management**: Bin packing problems
- **Resource Allocation**: Maximizing utility within constraints

## 📈 Performance

- Instant calculations for up to 1000 vegetables
- Smooth 60fps animations
- Minimal memory footprint
- Optimized Chart.js rendering

## 🔒 Data Privacy

- All data is stored locally in the browser
- No server communication
- No external data collection
- Complete user privacy

## 🎓 Educational Value

Perfect for learning:
- Greedy algorithms
- Time complexity analysis
- Data structures
- Web development best practices
- UI/UX design principles

## 📝 License

Free to use and modify for educational and commercial purposes.

## 🌟 Features Highlights

✨ **What Makes This Special:**
- Completely unique dashboard design
- Professional agricultural logistics appearance
- Advanced glassmorphism effects
- Real-time algorithm visualization
- Comprehensive complexity analysis
- Fully responsive and accessible
- Production-ready code quality
- Smooth, delightful animations
- Easy to understand and extend

---

**Made with 🌱 for agriculture and logistics optimization** | © 2026
