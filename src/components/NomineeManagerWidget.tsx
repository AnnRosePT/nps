import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Users, Plus, Trash2, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { validateNomination, NomineeEntry, RelationshipType } from '@/lib/nomineeService';

export const NomineeManagerWidget: React.FC = () => {
  const [nominees, setNominees] = useState<NomineeEntry[]>([
    {
      id: '1',
      fullName: 'KAVITA SHARMA',
      relationship: 'Spouse',
      dateOfBirth: '1992-05-14',
      isMinor: false,
      sharePercentage: 100,
    },
  ]);

  const validation = validateNomination(nominees);

  const handleAddNominee = () => {
    if (nominees.length >= 3) return;
    const newEntry: NomineeEntry = {
      id: Date.now().toString(),
      fullName: '',
      relationship: 'Child',
      dateOfBirth: '2015-01-01',
      isMinor: false,
      sharePercentage: 0,
    };
    setNominees([...nominees, newEntry]);
  };

  const handleRemoveNominee = (id: string) => {
    if (nominees.length <= 1) return;
    setNominees(nominees.filter((n) => n.id !== id));
  };

  const handleUpdate = (id: string, field: keyof NomineeEntry, value: any) => {
    setNominees(
      nominees.map((n) => {
        if (n.id !== id) return n;
        return { ...n, [field]: value };
      })
    );
  };

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">NPS Nominee & Succession Allocation</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                PFRDA compliant nomination registry (Up to 3 nominees totaling 100%)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={
                validation.isValid
                  ? 'text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20'
                  : 'text-amber-600 border-amber-400 bg-amber-50 dark:bg-amber-950/20'
              }
            >
              Total Share: {validation.totalPercentage}% / 100%
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Nominees list */}
        <div className="space-y-4">
          {nominees.map((nominee, idx) => (
            <div key={nominee.id} className="p-4 border rounded-xl bg-card space-y-3 relative">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="font-semibold text-xs text-primary">
                  Nominee #{idx + 1}
                </span>
                {nominees.length > 1 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 px-2 text-destructive hover:bg-destructive/10"
                    onClick={() => handleRemoveNominee(nominee.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" /> Remove
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <Label className="text-xs">Full Legal Name</Label>
                  <Input
                    value={nominee.fullName}
                    onChange={(e) => handleUpdate(nominee.id, 'fullName', e.target.value)}
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <Label className="text-xs">Relationship</Label>
                  <select
                    className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
                    value={nominee.relationship}
                    onChange={(e) => handleUpdate(nominee.id, 'relationship', e.target.value as RelationshipType)}
                  >
                    <option value="Spouse">Spouse</option>
                    <option value="Child">Child</option>
                    <option value="Parent">Parent</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <Label className="text-xs">Share Percentage (%)</Label>
                  <Input
                    type="number"
                    value={nominee.sharePercentage}
                    onChange={(e) => handleUpdate(nominee.id, 'sharePercentage', Number(e.target.value) || 0)}
                    min={1}
                    max={100}
                  />
                </div>
              </div>

              {/* Minor Toggle and Guardian Details */}
              <div className="flex items-center gap-4 text-xs pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={nominee.isMinor}
                    onChange={(e) => handleUpdate(nominee.id, 'isMinor', e.target.checked)}
                    className="rounded border-input text-primary"
                  />
                  <span>Nominee is a Minor (Under 18)</span>
                </label>

                {nominee.isMinor && (
                  <div className="flex-1">
                    <Input
                      placeholder="Mandatory Guardian Name for minor"
                      value={nominee.guardianName || ''}
                      onChange={(e) => handleUpdate(nominee.id, 'guardianName', e.target.value)}
                      className="h-8 text-xs"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add Nominee Button */}
        {nominees.length < 3 && (
          <Button size="sm" variant="outline" onClick={handleAddNominee} className="text-xs">
            <Plus className="w-4 h-4 mr-1" /> Add Another Nominee (Max 3)
          </Button>
        )}

        {/* Validation result banners */}
        {validation.errors.length > 0 ? (
          <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <AlertCircle className="w-4 h-4" /> Please resolve nomination errors:
            </div>
            <ul className="list-disc pl-5 space-y-0.5">
              {validation.errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="p-3 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Nomination complies with PFRDA succession standards (100% allocated).</span>
            </div>
            <Badge variant="outline" className="text-emerald-600 border-emerald-400 text-[10px]">
              Ready to submit
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
