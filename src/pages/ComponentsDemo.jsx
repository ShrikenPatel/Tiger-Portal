import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator
} from '../components/ui/Select';
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem,
  DropdownMenuSeparator
} from '../components/ui/DropdownMenu';
import { 
  Accordion, 
  AccordionItem, 
  AccordionTrigger, 
  AccordionContent 
} from '../components/ui/Accordion';
import WorldClock from '../components/WorldClock';
import { format } from 'date-fns';
import { 
  ChevronDown, 
  Plus, 
  Settings, 
  User, 
  LogOut, 
  Check, 
  Sun, 
  Moon, 
  Laptop,
  AlertCircle,
  Clock as ClockIcon,
  Calendar as CalendarIcon,
  Bell,
  Mail,
  MessageSquare,
  FileText
} from 'lucide-react';

// US Federal Holidays for 2023-2024
const holidays = [
  { name: "New Year's Day", date: new Date('2024-01-01') },
  { name: "Martin Luther King Jr. Day", date: new Date('2024-01-15') },
  { name: "Presidents' Day", date: new Date('2024-02-19') },
  { name: "Memorial Day", date: new Date('2024-05-27') },
  { name: "Juneteenth", date: new Date('2024-06-19') },
  { name: "Independence Day", date: new Date('2024-07-04') },
  { name: "Labor Day", date: new Date('2024-09-02') },
  { name: "Indigenous Peoples' Day", date: new Date('2024-10-14') },
  { name: "Veterans Day", date: new Date('2024-11-11') },
  { name: "Thanksgiving Day", date: new Date('2024-11-28') },
  { name: "Christmas Day", date: new Date('2024-12-25') },
];

const ComponentsDemo = () => {
  const [theme, setTheme] = useState('system');
  const [activeTab, setActiveTab] = useState('buttons');
  const [selectValue, setSelectValue] = useState('option1');

  const upcomingHolidays = [...holidays]
    .filter(holiday => holiday.date >= new Date())
    .sort((a, b) => a.date - b.date)
    .slice(0, 3);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">UI Components</h1>
        <p className="text-muted-foreground">
          A collection of reusable UI components built with Tailwind CSS and Radix UI.
        </p>
      </div>

      <Tabs 
        defaultValue="buttons" 
        className="space-y-6"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
          <TabsTrigger value="buttons">Buttons</TabsTrigger>
          <TabsTrigger value="cards">Cards</TabsTrigger>
          <TabsTrigger value="dropdowns">Dropdowns</TabsTrigger>
          <TabsTrigger value="select">Select</TabsTrigger>
          <TabsTrigger value="accordion">Accordion</TabsTrigger>
          <TabsTrigger value="world-clock">World Clock</TabsTrigger>
        </TabsList>

        <TabsContent value="buttons" className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">Buttons</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mt-6">
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon"><Plus className="h-4 w-4" /></Button>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mt-6">
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>Disabled</Button>
            <Button variant="outline" disabled>Disabled</Button>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mt-6">
            <Button className="w-full sm:w-auto">Full Width (Mobile)</Button>
            <Button variant="secondary" className="w-full sm:w-auto">Responsive</Button>
          </div>
        </TabsContent>

        <TabsContent value="cards" className="space-y-6">
          <h2 className="text-xl font-semibold mb-4">Cards</h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  This is a basic card with a title and content area. Cards are great for grouping related content.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-primary/50">
              <CardHeader>
                <CardTitle>Card with Border</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  This card has a colored border to make it stand out. Useful for highlighting important information.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-primary/5">
              <CardHeader>
                <CardTitle>Card with Background</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A card with a subtle background color. Great for drawing attention to key content.
                </p>
              </CardContent>
            </Card>
            
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Card with Footer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  This card includes a footer section for additional actions or information.
                </p>
              </CardContent>
              <CardFooter className="flex justify-between border-t border-border/50 pt-4">
                <Button variant="outline" size="sm">Cancel</Button>
                <Button size="sm">Save Changes</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Stats Card</CardTitle>
                  <AlertCircle className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground mt-1">+20.1% from last month</p>
                <div className="mt-4 h-2 w-full bg-background-light rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 transition-all duration-500"
                    style={{ width: '75%' }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="dropdowns" className="space-y-6">
          <h2 className="text-xl font-semibold mb-4">Dropdown Menus</h2>
          
          <div className="flex flex-wrap items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Sun className="mr-2 h-4 w-4" />
                  Theme
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem onClick={() => setTheme('light')}>
                  <Sun className="mr-2 h-4 w-4" />
                  <span>Light</span>
                  {theme === 'light' && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                  {theme === 'dark' && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('system')}>
                  <Laptop className="mr-2 h-4 w-4" />
                  <span>System</span>
                  {theme === 'system' && <Check className="ml-auto h-4 w-4" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </TabsContent>

        <TabsContent value="select" className="space-y-6">
          <h2 className="text-xl font-semibold mb-4">Select</h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Simple Select</label>
              <Select value={selectValue} onValueChange={setSelectValue}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="option1">Option 1</SelectItem>
                  <SelectItem value="option2">Option 2</SelectItem>
                  <SelectItem value="option3">Option 3</SelectItem>
                  <SelectItem value="option4">Option 4</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">With Icons</label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">
                    <div className="flex items-center">
                      <Sun className="mr-2 h-4 w-4" />
                      <span>Light</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="dark">
                    <div className="flex items-center">
                      <Moon className="mr-2 h-4 w-4" />
                      <span>Dark</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="system">
                    <div className="flex items-center">
                      <Laptop className="mr-2 h-4 w-4" />
                      <span>System</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">With Groups</label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Fruits</SelectLabel>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="banana">Banana</SelectItem>
                    <SelectItem value="orange">Orange</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Vegetables</SelectLabel>
                    <SelectItem value="carrot">Carrot</SelectItem>
                    <SelectItem value="broccoli">Broccoli</SelectItem>
                    <SelectItem value="spinach">Spinach</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="accordion" className="space-y-6">
          <h2 className="text-xl font-semibold mb-4">Accordion</h2>
          
          <div className="max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-2">
              <AccordionItem value="item-1" className="border rounded-lg">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <span className="text-left">Getting Started</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 pt-1">
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>Welcome to our platform! Here's how to get started:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Create an account or sign in</li>
                      <li>Complete your profile</li>
                      <li>Explore the dashboard</li>
                      <li>Start creating content</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="border rounded-lg">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Settings className="h-5 w-5 text-muted-foreground" />
                    <span className="text-left">Account Settings</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 pt-1">
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>Manage your account settings and preferences.</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span>Email Notifications</span>
                        <Button variant="outline" size="sm">Edit</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Password</span>
                        <Button variant="outline" size="sm">Change</Button>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3" className="border rounded-lg">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-muted-foreground" />
                    <span className="text-left">Help & Support</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 pt-1">
                  <div className="space-y-4 text-sm text-muted-foreground">
                    <p>Need help? Here are some resources:</p>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>Contact Support</span>
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <FileText className="h-4 w-4" />
                        <span>Documentation</span>
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Mail className="h-4 w-4" />
                        <span>Send Feedback</span>
                      </Button>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </TabsContent>

        <TabsContent value="world-clock" className="space-y-6">
          <h2 className="text-xl font-semibold mb-4">World Clock</h2>
          
          <div className="max-w-2xl mx-auto">
            <WorldClock />
            
            <div className="mt-8">
              <h3 className="text-lg font-medium mb-4">Upcoming Holidays</h3>
              <div className="space-y-4">
                {upcomingHolidays.map((holiday, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                      <div className="text-xs font-medium text-primary">
                        {format(holiday.date, 'MMM')}
                      </div>
                      <div className="text-lg font-bold text-primary">
                        {format(holiday.date, 'd')}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{holiday.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {format(holiday.date, 'EEEE, MMMM d, yyyy')}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {format(holiday.date, 'h:mm a')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ComponentsDemo;
