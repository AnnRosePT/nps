import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MapPin, Search, Phone, CheckCircle2 } from 'lucide-react';
import { filterPopProviders } from '@/lib/popLocatorService';

export const PopLocatorWidget: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const types = ['All', 'Online eNPS', 'Public Sector Bank', 'Private Bank', 'Financial Institution'];
  const providers = filterPopProviders(query, selectedType);

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">PFRDA Point of Presence (POP) & eNPS Directory</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Locate authorized banks, online eNPS portals, and service centers for PRAN services
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-primary border-primary/30 text-xs">
            {providers.length} Authorized POPs
          </Badge>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bank, eNPS portal, or service (e.g., D-Remit, KYC)..."
              className="pl-9 text-xs"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {types.map((tp) => (
              <Button
                key={tp}
                size="sm"
                variant={selectedType === tp ? 'default' : 'outline'}
                onClick={() => setSelectedType(tp)}
                className="text-xs h-9 px-2.5"
              >
                {tp}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {providers.map((pop) => (
            <div key={pop.id} className="p-4 rounded-xl border bg-card space-y-2.5 hover:border-primary/40 transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-sm">{pop.name}</h4>
                  <span className="text-[11px] font-mono text-muted-foreground">{pop.popRegNumber}</span>
                </div>
                {pop.eNpsEnabled && (
                  <Badge variant="secondary" className="text-[10px] text-emerald-700 dark:text-emerald-400 bg-emerald-500/10">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Online eNPS
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {pop.supportedServices.map((svc, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground border"
                  >
                    {svc}
                  </span>
                ))}
              </div>

              <div className="pt-1 flex items-center justify-between text-xs text-muted-foreground border-t">
                <span>{pop.type}</span>
                <span className="flex items-center gap-1 font-mono">
                  <Phone className="w-3 h-3 text-primary" /> {pop.tollFree}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
