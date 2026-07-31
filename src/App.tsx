import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Toaster } from 'sonner';

// Pages - Public
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassowrd';
import ResetPassword from '@/pages/ResetPassword.tsx';
import Products from '@/pages/Products';
import Category from '@/pages/Category';
import ProductDetail from '@/pages/ProductDetail';
import Wishlist from '@/pages/Wishlist';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import OrderSuccess from '@/pages/OrderSuccess';
import Search from '@/pages/Search';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import Terms from '@/pages/Terms';
import NotFound from '@/pages/not-found';

// Profile pages
import ProfileDashboard from '@/pages/profile/Dashboard';
import ProfileOrders from '@/pages/profile/Orders';
import ProfileOrderDetail from '@/pages/profile/OrderDetail';
import ProfileAddresses from '@/pages/profile/Addresses';
import ProfileEdit from '@/pages/profile/EditProfile';
import ProfileChangePassword from '@/pages/profile/ChangePassword';

// Admin pages
import AdminLogin from '@/admin/AdminLogin';
import AdminDashboard from '@/admin/Dashboard';
import AdminProducts from '@/admin/pages/Products';
import AdminAddProduct from '@/admin/pages/AddProduct';
import AdminEditProduct from '@/admin/pages/EditProduct';
import AdminInventory from '@/admin/pages/Inventory';
import AdminOrders from '@/admin/pages/Orders';
import AdminOrderDetail from '@/admin/pages/OrderDetail';
import AdminCustomers from '@/admin/pages/Customers';
import AdminCustomerDetail from '@/admin/pages/CustomerDetail';
import AdminCategories from '@/admin/pages/Categories';
import AdminReports from '@/admin/pages/Reports';
import AdminNotifications from '@/admin/pages/Notifications';
import AdminProfile from '@/admin/pages/Profile';
import AdminEditProfile from '@/admin/pages/EditProfile';
import AdminChangePassword from '@/admin/pages/ChangePassword';

// Contexts
import { CartProvider } from '@/context/CartContext';
import AccessGate from './components/Accessgate';

const queryClient = new QueryClient();

function Router() {
  return (
   <>
    <Switch>
      {/* Customer Routes */}
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/products" component={Products} />
      <Route path="/category/:slug" component={Category} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/wishlist" component={Wishlist} />
      <Route path="/cart" component={Cart} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/order-success/:id" component={OrderSuccess} />
      <Route path="/search" component={Search} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms" component={Terms} />


      <Route path="/profile" component={ProfileDashboard} />
      <Route path="/profile/orders" component={ProfileOrders} />
      <Route path="/profile/orders/:id" component={ProfileOrderDetail} />
      <Route path="/profile/addresses" component={ProfileAddresses} />
      <Route path="/profile/edit" component={ProfileEdit} />
      <Route path="/profile/change-password" component={ProfileChangePassword} />


  <AccessGate>
      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/products" component={AdminProducts} />
      <Route path="/admin/products/add" component={AdminAddProduct} />
      <Route path="/admin/products/edit/:id" component={AdminEditProduct} />
      <Route path="/admin/inventory" component={AdminInventory} />
      <Route path="/admin/orders" component={AdminOrders} />
      <Route path="/admin/orders/:id" component={AdminOrderDetail} />
      <Route path="/admin/customers" component={AdminCustomers} />
      <Route path="/admin/customers/:id" component={AdminCustomerDetail} />
      <Route path="/admin/categories" component={AdminCategories} />
      <Route path="/admin/reports" component={AdminReports} />
      <Route path="/admin/notifications" component={AdminNotifications} />
      <Route path="/admin/profile" component={AdminProfile} />
      <Route path="/admin/profile/edit" component={AdminEditProfile} />
      <Route path="/admin/profile/change-password" component={AdminChangePassword} />
    {/* <Route component={NotFound} /> */}
 </AccessGate>
   
     
    </Switch>
    

    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>

          <Toaster
            position="top-right"
            richColors
            closeButton
          />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}