import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Eye, EyeOff, Download, ShieldCheck, QrCode } from 'lucide-react';
import { generatePranCardProfile, PranCardProfile } from '@/lib/pranCardService';

export const PranCardWidget: React.FC = () => {
  const [pranInput, setPranInput] = useState('1100 4589 1245');
  const [nameInput, setNameInput] = useState('ANANYA DESHMUKH');
  const [fatherInput, setFatherInput] = useState('RAMESH DESHMUKH');
  const [dobInput, setDobInput] = useState('1992-04-12');
  const [showFullPran, setShowFullPran] = useState(false);
  const [tier2Active, setTier2Active] = useState(true);

  let profile: PranCardProfile | null = null;
  let errorMsg = '';

  try {
    profile = generatePranCardProfile({
      pran: pranInput,
      subscriberName: nameInput,
      fatherOrSpouseName: fatherInput,
      dateOfBirth: dobInput,
      tier2Active,
      craName: 'Protean (NSDL)',
      pfmName: 'SBI Pension Funds Pvt Ltd',
      joiningDate: '2018-09-01'
    });
  } catch (err: any) {
    errorMsg = err.message || 'Invalid PRAN inputs';
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editor controls */}
        <div className="lg:col-span-5 bg-card p-5 rounded-xl border space-y-4">
          <div className="flex items-center gap-2 border-b pb-3">
            <CreditCard className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-lg">e-PRAN Card Generator</h3>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <Label htmlFor="pran">12-Digit PRAN</Label>
              <Input
                id="pran"
                value={pranInput}
                onChange={(e) => setPranInput(e.target.value)}
                placeholder="1100 4589 1245"
              />
            </div>

            <div>
              <Label htmlFor="subName">Subscriber Name</Label>
              <Input
                id="subName"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="fatherName">Father / Spouse Name</Label>
              <Input
                id="fatherName"
                value={fatherInput}
                onChange={(e) => setFatherInput(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="dob">Date of Birth</Label>
                <Input
                  id="dob"
                  type="date"
                  value={dobInput}
                  onChange={(e) => setDobInput(e.target.value)}
                />
              </div>
              <div className="flex flex-col justify-end">
                <Button
                  type="button"
                  variant={tier2Active ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTier2Active(!tier2Active)}
                >
                  {tier2Active ? 'Tier-II Active' : 'Enable Tier-II'}
                </Button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-destructive text-xs font-medium">{errorMsg}</p>
            )}
          </div>
        </div>

        {/* Digital Card Preview */}
        <div className="lg:col-span-7 flex flex-col items-center">
          {profile ? (
            <div className="w-full max-w-md bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-2xl border border-amber-500/30 relative overflow-hidden">
              {/* Background watermark badge */}
              <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-amber-500/5 blur-2xl pointer-events-none" />

              {/* Card Header */}
              <div className="flex justify-between items-start border-b border-white/10 pb-3">
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-amber-400 font-bold">
                    GOVERNMENT OF INDIA
                  </p>
                  <h4 className="text-sm font-bold tracking-wide">NATIONAL PENSION SYSTEM</h4>
                  <p className="text-[11px] text-slate-300">PFRDA - Permanent Retirement Account Card</p>
                </div>
                <div className="flex flex-col items-end">
                  <Badge variant="outline" className="text-amber-300 border-amber-400/40 text-[10px] px-2 py-0.5">
                    {profile.craName}
                  </Badge>
                  <span className="text-[9px] text-slate-400 mt-1">CRA Registered</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="mt-4 grid grid-cols-3 gap-4 items-center">
                <div className="col-span-2 space-y-2">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">PRAN</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-lg font-bold tracking-widest text-amber-200">
                        {showFullPran ? profile.pran : profile.maskedPran}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowFullPran(!showFullPran)}
                        className="text-slate-400 hover:text-white"
                        aria-label="Toggle PRAN visibility"
                      >
                        {showFullPran ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-slate-400 block">Name</span>
                    <p className="font-semibold text-sm tracking-wide text-white">{profile.subscriberName}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[9px] uppercase text-slate-400 block">Father/Spouse</span>
                      <p className="font-medium text-slate-200 truncate">{profile.fatherOrSpouseName}</p>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase text-slate-400 block">DOB</span>
                      <p className="font-medium text-slate-200">{profile.dateOfBirth}</p>
                    </div>
                  </div>
                </div>

                {/* QR Code representation */}
                <div className="flex flex-col items-center justify-center p-2 bg-white/5 rounded-lg border border-white/10 text-center">
                  <QrCode className="w-14 h-14 text-amber-300" />
                  <span className="text-[8px] uppercase tracking-wider text-slate-400 mt-1">
                    Scan to Verify
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <div className="flex gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Tier-I Active
                  </span>
                  {profile.tier2Active && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      Tier-II Active
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Secured by PFRDA</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground border border-dashed rounded-xl w-full max-w-md">
              Please enter a valid 12-digit PRAN to render the digital card.
            </div>
          )}

          {profile && (
            <div className="flex gap-3 mt-4">
              <Button size="sm" variant="outline" onClick={handlePrint}>
                <Download className="w-4 h-4 mr-2" />
                Print / Save PDF
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
