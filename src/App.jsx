import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { CartProvider } from './hooks/useCart';
import { AuthProvider } from './hooks/useAuth';
import MobileLayout from './layouts/MobileLayout';
import SplashScreen from './pages/SplashScreen';
import Home from './pages/Home';
import Menu from './pages/Menu';
import FoodDetails from './pages/FoodDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Reservations from './pages/Reservations';
import Offers from './pages/Offers';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Videos from './pages/Videos';
import About from './pages/About';
import Contact from './pages/Contact';
import Hours from './pages/Hours';
import More from './pages/More';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import Payment from './pages/Payment';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import MyReservations from './pages/MyReservations';
import ReservationDetails from './pages/ReservationDetails';

let hasShownSplashOnLoad = false;

const AppRoutes = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const hideChrome =
    pathname === '/' || pathname === '/login' || pathname === '/signup';

  useEffect(() => {
    if (!hasShownSplashOnLoad) {
      hasShownSplashOnLoad = true;
      if (pathname !== '/') {
        navigate('/', { replace: true });
      }
    }
  }, [navigate, pathname]);

  return (
    <MobileLayout hideNav={hideChrome}>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/home" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/food/:id" element={<FoodDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:reference" element={<OrderDetails />} />
        <Route path="/my-reservations" element={<MyReservations />} />
        <Route
          path="/my-reservations/:reference"
          element={<ReservationDetails />}
        />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/hours" element={<Hours />} />
        <Route path="/more" element={<More />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </MobileLayout>
  );
};

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </MotionConfig>
  );
};

export default App;
