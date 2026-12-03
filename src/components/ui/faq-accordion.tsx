'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '@/config/site-content';

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="faq-list">{faqs.map((faq, i) => <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={faq.question}><h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>{faq.question}{open === i ? <Minus size={19}/> : <Plus size={19}/>}</button></h3><div id={`faq-${i}`} hidden={open !== i}><p>{faq.answer}</p></div></div>)}</div>;
}
