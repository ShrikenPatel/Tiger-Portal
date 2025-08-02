import { Card } from '../components/ui/Card';
import { useTheme } from '../contexts/ThemeContext';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>
      
      <Card className="p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Theme</h3>
              <p className="text-sm text-text-secondary">Change the appearance of the application</p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 bg-background-light rounded-md hover:bg-background-lighter transition-colors"
            >
              {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>
          
          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-medium mb-4">Account</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Email</span>
                <span>user@example.com</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Role</span>
                <span>Member</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
