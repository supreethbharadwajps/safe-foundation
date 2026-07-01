import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const FAQAccordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => setOpenIndex(openIndex === index ? null : index)

  return (
    <div className="max-w-3xl mx-auto divide-y divide-neutral-200">
      {items.map((item, idx) => (
        <div key={idx} className="py-4">
          <button
            onClick={() => toggle(idx)}
            className="flex justify-between items-center w-full text-left text-primary font-semibold text-lg focus-ring"
            aria-expanded={openIndex === idx}
          >
            <span>{item.question}</span>
            {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          {openIndex === idx && (
            <div className="mt-2 text-neutral-600 leading-relaxed">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  )
}

export default FAQAccordion