import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Search, Bookmark } from 'lucide-react';
import { searchGlossary, NPS_GLOSSARY, type GlossaryTerm } from '@/lib/npsGlossary';

export default function GlossaryPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');

  const terms = useMemo(() => {
    return searchGlossary(searchQuery, category);
  }, [searchQuery, category]);

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">NPS & Pension Glossary</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Quick reference handbook for statutory pension terms, PFRDA regulations, and tax acronyms.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search terms (e.g. PRAN, CRA)..."
            className="pl-9 text-sm"
          />
        </div>
      </div>

      <Tabs value={category} onValueChange={setCategory}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-5 max-w-xl h-auto p-1">
          <TabsTrigger value="all" className="text-xs py-2">All Terms</TabsTrigger>
          <TabsTrigger value="account" className="text-xs py-2">Account</TabsTrigger>
          <TabsTrigger value="investment" className="text-xs py-2">Investment</TabsTrigger>
          <TabsTrigger value="tax" className="text-xs py-2">Taxation</TabsTrigger>
          <TabsTrigger value="regulator" className="text-xs py-2">Regulators</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {terms.map((item) => (
          <div key={item.term} className="gov-card p-5 space-y-2 border border-border/70 hover:border-primary/50 transition">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-foreground">
                {item.term} {item.acronym && <span className="text-primary font-mono font-bold">({item.acronym})</span>}
              </h3>
              <Badge variant="outline" className="text-[10px] capitalize font-mono">
                {item.category}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.definition}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
