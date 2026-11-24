import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HelpCircle, Search, Sparkles } from 'lucide-react';
import { searchFaqs, FAQ_DATA } from '@/lib/faqData';

export default function FaqPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');

  const faqs = useMemo(() => {
    return searchFaqs(searchQuery, category);
  }, [searchQuery, category]);

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl font-bold text-foreground">Frequently Asked Questions</h1>
        <p className="text-sm text-muted-foreground">
          Clear answers to common questions about NPS accounts, taxation, withdrawals, and annuities.
        </p>
      </div>

      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search question (e.g. withdrawal, 80CCD, NRI)..."
          className="pl-9 text-sm"
        />
      </div>

      <div className="flex justify-center">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="grid grid-cols-2 sm:grid-cols-4 max-w-md h-auto p-1">
            <TabsTrigger value="all" className="text-xs py-1.5">All</TabsTrigger>
            <TabsTrigger value="general" className="text-xs py-1.5">General</TabsTrigger>
            <TabsTrigger value="tax" className="text-xs py-1.5">Taxation</TabsTrigger>
            <TabsTrigger value="withdrawal" className="text-xs py-1.5">Withdrawal</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id} className="gov-card px-4 border border-border">
            <AccordionTrigger className="text-sm font-semibold text-foreground text-left py-4 hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-xs text-muted-foreground leading-relaxed pt-1 pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
