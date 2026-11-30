import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { FileText, Search, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { getCircularsByCategory, searchCirculars, PFRDA_CIRCULARS, PfrdaCircular } from '@/lib/pfrdaCirculars';

export const PfrdaCircularsWidget: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Exit & Withdrawal', 'Investment', 'Grievance & CRA'];

  let circulars: PfrdaCircular[] = PFRDA_CIRCULARS;
  if (searchQuery.trim()) {
    circulars = searchCirculars(searchQuery);
  } else if (selectedCategory !== 'All') {
    circulars = getCircularsByCategory(selectedCategory);
  }

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">PFRDA Master Circulars & Regulatory Directory</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Official regulatory directives governing withdrawals, investments, and grievance SLAs
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-primary border-primary/30">
            Statutory Reference
          </Badge>
        </div>

        {/* Search and Category Filters */}
        <div className="flex flex-col sm:flex-row gap-3 pt-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search circulars by keyword, number, or rule..."
              className="pl-9 text-xs"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={selectedCategory === cat && !searchQuery ? 'default' : 'outline'}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSearchQuery('');
                }}
                className="text-xs h-9 px-2.5"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {circulars.length === 0 ? (
          <div className="p-8 text-center text-xs text-muted-foreground border rounded-xl">
            No circulars matched your search query. Try broadening your keywords.
          </div>
        ) : (
          circulars.map((circ) => (
            <div key={circ.id} className="p-4 rounded-xl border bg-card space-y-3 hover:border-primary/40 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b pb-2">
                <div>
                  <span className="font-mono text-xs font-semibold text-primary block">
                    {circ.circularNumber}
                  </span>
                  <h4 className="font-semibold text-sm mt-0.5">{circ.title}</h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="secondary" className="text-[10px]">
                    {circ.category}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {circ.issueDate}
                  </span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {circ.summary}
              </p>

              <div className="bg-muted/40 p-3 rounded-lg space-y-1.5 border">
                <span className="text-[11px] font-semibold text-foreground block">
                  Key Statutory Takeaways:
                </span>
                <ul className="text-xs space-y-1 text-muted-foreground pl-4 list-disc">
                  {circ.keyHighlights.map((hl, idx) => (
                    <li key={idx}>{hl}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};
