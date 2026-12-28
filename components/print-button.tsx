'use client'

import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PrintButton() {
  return (
    <Button onClick={() => window.print()} className="bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold print:hidden">
      <Printer className="w-4 h-4 mr-2" aria-hidden="true" />
      Print or save as PDF
    </Button>
  )
}
