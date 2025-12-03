# PicknEat - Quick Start Guide

## 🎉 Your Splash Screen is Ready!

### Project Structure
```
PicknEat Mobile App/
├── server/          ✅ Backend (Express + Prisma + MySQL)
└── frontend/        ✅ Frontend (React + TypeScript + Tailwind)
```

## 🚀 Running the Application

### Step 1: Start the Backend
Open a terminal and run:
```bash
cd server
npm run dev
```
✅ Backend will be running on: **http://localhost:4000**

### Step 2: Start the Frontend
Open a **NEW** terminal and run:
```bash
cd frontend
npm run dev
```
✅ Frontend will be running on: **http://localhost:5173**

### Step 3: View Your Splash Screen
Open your browser and go to:
```
http://localhost:5173
```

## 🎨 What You'll See

Your beautiful splash screen with:
- 🎨 Animated orange logo (fork & spoon)
- 📝 "Welcome to PicknEat" heading
- 💬 "Your campus canteen, simplified." tagline
- 🔘 Two interactive buttons:
  - **"I'm New Here"** - Orange button for registration
  - **"I've Been Here Before"** - White button for login

## 🔌 Backend Connection Status

✅ **API Client Configured**
- Base URL: `http://localhost:4000/api`
- Authentication: JWT token support
- Error handling: Automatic 401 redirect

✅ **Auth Service Ready**
- Login functionality
- Registration functionality
- Token management
- User session handling

## 📱 Current Features

### Splash Screen (Landing.tsx)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations
- ✅ Modern UI with orange theme
- ✅ Navigation to login/register
- ✅ Backend integration ready

### Design System
- **Primary Color**: #FF6B35 (Orange)
- **Background**: #FFFBF5 (Warm off-white)
- **Typography**: Bold headings, clean body text
- **Animations**: Subtle pulse, hover effects

## 🎯 Next Steps

You mentioned you want to create other modules using the same UI/UX:

### 1. Login Screen
- Email input field
- Password input field
- "Sign In" button (orange theme)
- "Forgot Password?" link
- Back to landing option

### 2. Register Screen
- Name input
- Email input
- Password input
- Confirm password
- Role selection (Student/Faculty)
- Department field (optional)
- "Create Account" button (orange theme)
- Back to landing option

### 3. Additional Screens
- Home/Dashboard
- Menu browsing
- Item details
- Shopping cart
- Checkout
- Order tracking
- Profile management
- Order history

## 📝 Design Guidelines for New Screens

When building new screens, follow these patterns from the splash screen:

1. **Layout**: Centered content with padding
2. **Background**: Use `bg-background` (#FFFBF5)
3. **Cards**: Use `bg-surface` (white) with rounded corners
4. **Primary Buttons**: Orange (`bg-primary hover:bg-secondary`)
5. **Secondary Buttons**: White with border
6. **Text**: `text-textPrimary` for headings, `text-textSecondary` for body
7. **Spacing**: Consistent padding and margins
8. **Animations**: Subtle hover effects

## 🛠️ Useful Commands

### Frontend
```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend
```bash
cd server
npm run dev              # Start development server
npm run build            # Compile TypeScript
npm start                # Run production build
npm run prisma:generate  # Generate Prisma client
npm run prisma:migrate   # Run database migrations
npm run prisma:seed      # Seed database
```

## 🔍 Testing the Backend Connection

Once you build the login screen, you can test the backend:

```typescript
// Example login test
import authService from './services/auth.service';

const credentials = {
  email: 'test@example.com',
  password: 'password123'
};

authService.login(credentials)
  .then(response => console.log('Login successful:', response))
  .catch(error => console.error('Login failed:', error));
```

## 📊 Project Status

| Component | Status |
|-----------|--------|
| Backend API | ✅ Running |
| Frontend Setup | ✅ Complete |
| Splash Screen | ✅ Complete |
| API Integration | ✅ Configured |
| Design System | ✅ Established |
| Login Screen | ⏳ Next |
| Register Screen | ⏳ Next |

## 💡 Tips

1. **Keep both terminals running** - One for backend, one for frontend
2. **Check browser console** - For any errors or logs
3. **Use the same color scheme** - Defined in `tailwind.config.js`
4. **Follow the component structure** - See `Landing.tsx` as example
5. **Test backend endpoints** - Use the health check: `http://localhost:4000/health`

## 🆘 Troubleshooting

### Frontend won't start?
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

### Backend won't start?
```bash
cd server
npm install
npm run prisma:generate
npm run dev
```

### Port already in use?
- Frontend: Change port in `vite.config.ts`
- Backend: Change PORT in `.env` file

---

**🎉 Congratulations!** Your splash screen is ready and the foundation is set for building the rest of your PicknEat application!

**Ready to continue?** Let me know when you want to build the Login or Register screens using the same beautiful UI/UX! 🚀

