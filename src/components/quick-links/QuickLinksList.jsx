import { useContext } from 'react';
import { QuickLinksContext } from '../../contexts/QuickLinksContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Plus } from 'lucide-react';

const DEFAULT_CATEGORIES = [
  'Recruitment',
  'Sales',
  'Forms',
  'Documentation',
  'Tools',
  'Other',
];

export function QuickLinksList() {
  const { quickLinks, fetchQuickLinks } = useContext(QuickLinksContext);

  // Group links by category
  const linksByCategory = {};
  quickLinks.forEach(link => {
    if (!linksByCategory[link.category]) {
      linksByCategory[link.category] = [];
    }
    linksByCategory[link.category].push(link);
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Quick Links</h2>
        <Button onClick={fetchQuickLinks}>
          <Plus className="mr-2 h-4 w-4" />
          Add Link
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEFAULT_CATEGORIES.map(category => (
          <Card key={category}>
            <CardHeader>
              <CardTitle>{category}</CardTitle>
            </CardHeader>
            <CardContent>
              {linksByCategory[category]?.map(link => (
                <div key={link.id} className="flex items-center justify-between py-2">
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    {link.name}
                  </a>
                  {link.is_shared && (
                    <span className="text-sm text-green-500">Shared</span>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
