import { useAuth } from '@/context/AuthContext';
import { Bell, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title?: string;
  description?: string;
}

export default function Header({ title = "Dashboard", description = "Welcome back! Here's your overview" }: HeaderProps) {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800" data-testid="page-title">
            {title}
          </h2>
          <p className="text-gray-600">{description}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Button variant="ghost" size="icon" data-testid="button-notifications">
              <Bell className="h-5 w-5 text-gray-400" />
            </Button>
            <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center">
              <User className="h-4 w-4" />
            </div>
            <span className="text-gray-700 font-medium" data-testid="user-name">
              {user?.username}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
