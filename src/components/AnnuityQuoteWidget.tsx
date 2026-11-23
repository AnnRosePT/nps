import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building, ShieldCheck, HeartHandshake, CheckCircle2, IndianRupee } from 'lucide-react';
import { calculateAnnuityOptions, ASP_PROVIDERS, type AnnuityOption } from '@/lib/annuityService';
import { formatINR } from '@/lib/utils';

export function AnnuityQuoteWidget() {
  const [corpus, setCorpus] = useState(2500000); // ₹25 Lakhs
  const [age, setAge] = useState(60);
  const [selectedAsp, setSelectedAsp] = useState('lic');

  const annuityOptions = useMemo(() => {
    return calculateAnnuityOptions(corpus, age);
  }, [corpus, age]);

  const activeProvider = ASP_PROVIDERS.find((p) => p.id === selectedAsp) || ASP_PROVIDERS[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="gov-card space-y-5">
          <h3 className="font-display text-lg font-bold text-foreground">Annuity Quotation Parameters</h3>

          <div className="space-y-1.5">
            <Label htmlFor="annuity-corpus" className="text-xs font-semibold">Annuity Purchase Corpus (Min 40%)</Label>
            <Input
              id="annuity-corpus"
              type="number"
              value={corpus}
              onChange={(e) => setCorpus(Number(e.target.value))}
              className="text-base"
            />
            <span className="text-[11px] text-muted-foreground block">{formatINR(corpus)}</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <Label className="text-xs font-semibold">Retirement / Entry Age</Label>
              <span className="text-xs font-bold text-primary">{age} Years</span>
            </div>
            <Slider
              min={60}
              max={75}
              step={1}
              value={[age]}
              onValueChange={([val]) => setAge(val)}
              className="pt-2"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="asp-provider" className="text-xs font-semibold">Annuity Service Provider (ASP)</Label>
            <Select value={selectedAsp} onValueChange={setSelectedAsp}>
              <SelectTrigger id="asp-provider" className="text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ASP_PROVIDERS.map((asp) => (
                  <SelectItem key={asp.id} value={asp.id}>
                    {asp.name} (Claim: {asp.claimSettlementRatio})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg bg-secondary/50 p-3 text-xs text-muted-foreground space-y-1 border border-border/50">
            <div className="flex justify-between font-semibold text-foreground">
              <span>{activeProvider.name}</span>
              <Badge variant="outline" className="text-[10px]">{activeProvider.rating}</Badge>
            </div>
            <div className="flex justify-between">
              <span>Market Share:</span>
              <span>{activeProvider.marketShare}</span>
            </div>
            <div className="flex justify-between">
              <span>Claim Settlement:</span>
              <span className="text-success font-medium">{activeProvider.claimSettlementRatio}</span>
            </div>
          </div>
        </div>

        {/* Annuity Schemes Display */}
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {annuityOptions.map((opt) => (
              <Card key={opt.id} className="border border-border hover:border-primary/50 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-base text-foreground flex items-center gap-2">
                      {opt.spouseCoverage ? (
                        <HeartHandshake className="h-4 w-4 text-primary" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 text-primary" />
                      )}
                      {opt.title}
                    </CardTitle>
                    <Badge variant="secondary" className="font-mono text-xs">
                      {opt.rate}% p.a.
                    </Badge>
                  </div>
                  <CardDescription className="text-xs">{opt.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-border/50 pt-3">
                    <div>
                      <span className="text-xs text-muted-foreground block">Monthly Pension</span>
                      <span className="text-xl font-bold text-success mt-0.5 block">
                        {formatINR(opt.monthlyPension)}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground block">Annual Payout</span>
                      <span className="text-sm font-semibold text-foreground mt-0.5 block">
                        {formatINR(opt.annualPension)}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground block">Nominee Payout</span>
                      <span className="text-xs font-semibold text-primary mt-1 block">
                        {opt.returnOfCapital ? '100% Capital Returned' : 'No Capital Return'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
