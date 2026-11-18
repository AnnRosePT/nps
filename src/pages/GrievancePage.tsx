import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { ShieldAlert, PlusCircle, Search, Clock, CheckCircle2, AlertCircle, PhoneCall, Building2 } from 'lucide-react';
import {
  INITIAL_TICKETS,
  GRIEVANCE_CATEGORIES,
  submitGrievance,
  type GrievanceTicket,
  type GrievanceCategory,
} from '@/lib/grievanceService';
import { toast } from 'sonner';

export default function GrievancePage() {
  const { t } = useTranslation();
  const [tickets, setTickets] = useState<GrievanceTicket[]>(INITIAL_TICKETS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form State
  const [pran, setPran] = useState('');
  const [category, setCategory] = useState<GrievanceCategory>('contribution_delay');
  const [cra, setCra] = useState<'Protean CRA' | 'KFintech CRA'>('Protean CRA');
  const [description, setDescription] = useState('');

  const filteredTickets = tickets.filter(
    (t) =>
      t.ticketId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.pran.includes(searchQuery) ||
      t.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = submitGrievance({
      pran,
      category,
      craEntity: cra,
      description,
    });

    if (result.success && result.ticket) {
      setTickets((prev) => [result.ticket!, ...prev]);
      toast.success(result.message);
      setIsDialogOpen(false);
      setPran('');
      setDescription('');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">PFRDA Grievance Redressal (CGMS)</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Lodge complaints, monitor Central Recordkeeping Agency (CRA) resolution SLAs, and escalate to the NPS Ombudsman.
          </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="gap-2 senior-btn-boost">
          <PlusCircle className="h-4 w-4" />
          Lodge New Grievance
        </Button>
      </div>

      {/* SLA & Ombudsman Info Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
          <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-sm text-foreground">Standard Resolution Timeline (SLA)</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              Under PFRDA regulations, CRAs must acknowledge tickets within 3 days and resolve all operational grievances within 7 to 14 working days.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex items-start gap-3">
          <PhoneCall className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-sm text-foreground">NPS Ombudsman Escalation</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              Unresolved after 30 days? Escalate directly to the PFRDA Ombudsman via toll-free helpline: <span className="font-semibold text-foreground">1800 110 708</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Ticket List and Search */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-foreground">Active & Past Grievance Tickets</h2>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Token ID or PRAN..."
              className="pl-9 text-sm"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredTickets.map((t, idx) => (
            <motion.div
              key={t.ticketId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="gov-card p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-base text-primary">{t.ticketId}</span>
                  <Badge variant="outline" className="text-xs font-mono">
                    PRAN: {t.pran}
                  </Badge>
                  <span className="text-xs text-muted-foreground hidden sm:inline">• {t.craEntity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={
                      t.status === 'Resolved'
                        ? 'bg-success/15 text-success hover:bg-success/20'
                        : t.status === 'In Progress'
                        ? 'bg-warning/15 text-warning hover:bg-warning/20'
                        : 'bg-primary/15 text-primary hover:bg-primary/20'
                    }
                  >
                    {t.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">Filed: {t.filedDate}</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-foreground">{t.categoryLabel}</h4>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{t.description}</p>
              </div>

              {t.resolutionNote && (
                <div className="rounded-lg bg-secondary/50 p-3 text-xs text-foreground flex items-start gap-2 border border-border/40">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Official Resolution: </span>
                    <span>{t.resolutionNote}</span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* New Grievance Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Lodge Complaint with PFRDA CGMS</DialogTitle>
            <DialogDescription>
              Submit an official grievance against your Central Recordkeeping Agency (CRA) or Pension Fund Manager.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="pran-number">12-Digit PRAN Number</Label>
              <Input
                id="pran-number"
                maxLength={12}
                value={pran}
                onChange={(e) => setPran(e.target.value)}
                placeholder="110084923819"
                className="font-mono text-base"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cra-select">Central Recordkeeping Agency (CRA)</Label>
              <Select value={cra} onValueChange={(v: any) => setCra(v)}>
                <SelectTrigger id="cra-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Protean CRA">Protean CRA (formerly NSDL)</SelectItem>
                  <SelectItem value="KFintech CRA">KFintech CRA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category-select">Complaint Category</Label>
              <Select value={category} onValueChange={(v: GrievanceCategory) => setCategory(v)}>
                <SelectTrigger id="category-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GRIEVANCE_CATEGORIES.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.label} (SLA: {cat.slaDays}d)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Detailed Description of Issue</Label>
              <Textarea
                id="description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your issue with transaction reference dates and amount..."
                required
              />
            </div>

            <DialogFooter className="pt-2">
              <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Submit Complaint</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
