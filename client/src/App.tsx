import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import NotFound from "@/pages/not-found";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Inventory from "@/pages/Inventory";
import Billing from "@/pages/Billing";
import Reports from "@/pages/Reports";
import Users from "@/pages/Users";
import Layout from "@/components/Layout";

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { isAuthenticated, hasAnyRole } = useAuth();
  
  if (!isAuthenticated) {
    return <Login />;
  }
  
  if (roles && !hasAnyRole(roles)) {
    return <NotFound />;
  }
  
  return <>{children}</>;
}

function Router() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <Layout>
      <Switch>
        <Route path="/dashboard">
          <ProtectedRoute roles={['admin']}>
            <Dashboard />
          </ProtectedRoute>
        </Route>
        
        <Route path="/inventory">
          <ProtectedRoute roles={['admin', 'manager']}>
            <Inventory />
          </ProtectedRoute>
        </Route>
        
        <Route path="/billing">
          <ProtectedRoute roles={['admin', 'manager', 'cashier']}>
            <Billing />
          </ProtectedRoute>
        </Route>
        
        <Route path="/reports">
          <ProtectedRoute roles={['admin', 'manager']}>
            <Reports />
          </ProtectedRoute>
        </Route>
        
        <Route path="/users">
          <ProtectedRoute roles={['admin']}>
            <Users />
          </ProtectedRoute>
        </Route>
        
        {/* Default route based on user role */}
        <Route path="/">
          <RoleBasedRedirect />
        </Route>
        
        {/* Fallback to 404 */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function RoleBasedRedirect() {
  const { user } = useAuth();
  
  if (user?.role === 'admin') {
    return <Dashboard />;
  } else if (user?.role === 'manager') {
    return <Inventory />;
  } else if (user?.role === 'cashier') {
    return <Billing />;
  }
  
  return <NotFound />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <CartProvider>
            <Toaster />
            <Router />
          </CartProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
