'use client'

import Button from '@/app/components/atoms/Button'
import BaseModal from '@/app/components/organisms/BaseModal'
import { csvImport, notifications } from '@/app/config/content'
import { useToast } from '@/app/context/ToastContext'
import { normalizeSubscription } from '@/app/utils/subscriptionValidation'
import { useSubscriptionStore } from '@/stores/subscriptions'
import { Upload } from 'lucide-react'
import { useState } from 'react'

export default function CsvImportModal({ isOpen, onClose }) {
  const { addToast } = useToast()
  const importSubscriptions = useSubscriptionStore((state) => state.importSubscriptions)
  const [file, setFile] = useState(null)
  const [isParsing, setIsParsing] = useState(false)

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const robustParseCsv = (text) => {
    const result = []
    const rows = text.split(/\r?\n/)

    for (let row of rows) {
      if (!row.trim()) continue

      const cells = []
      let cell = ''
      let inQuotes = false

      for (let i = 0; i < row.length; i++) {
        const char = row[i]
        if (char === '"') {
          if (inQuotes && row[i + 1] === '"') {
            cell += '"'
            i++
          } else {
            inQuotes = !inQuotes
          }
        } else if (char === ',' && !inQuotes) {
          cells.push(cell.trim())
          cell = ''
        } else {
          cell += char
        }
      }
      cells.push(cell.trim())
      result.push(cells)
    }
    return result
  }

  const handleImport = () => {
    if (!file) return

    setIsParsing(true)
    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const text = e.target.result
        const rows = robustParseCsv(text)

        if (rows.length === 0) {
          throw new Error('Empty file')
        }

        let startIndex = 0
        const firstRow = rows[0].map((c) => c.toLowerCase())
        if (firstRow.includes('name') || firstRow.includes('price')) {
          startIndex = 1
        }

        const parsedSubs = []
        for (let i = startIndex; i < rows.length; i++) {
          const row = rows[i]
          if (row.length < 2) continue

          const [name, price, interval, category, status, renewalDate] = row

          const normalized = normalizeSubscription({
            name,
            price,
            interval,
            category,
            status,
            renewalDate,
          })

          parsedSubs.push(normalized)
        }

        if (parsedSubs.length > 0) {
          await importSubscriptions(parsedSubs)
          addToast(notifications.success.import(parsedSubs.length), 'success')
        } else {
          addToast(csvImport.noSubscriptions, 'warning')
        }
        onClose()
      } catch (err) {
        console.error('Failed to parse CSV file:', err)
        addToast(notifications.error.import, 'error')
      } finally {
        setIsParsing(false)
      }
    }
    reader.readAsText(file)
  }

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title={csvImport.title} maxWidth="max-w-md">
      <div className="p-5 sm:p-6">
        <p className="text-app-text-muted text-sm mb-4 leading-relaxed">
          {csvImport.description}{' '}
          <span className="font-bold text-app-text dark:text-app-text-dark">{csvImport.descriptionFileType}</span>{' '}
          {csvImport.descriptionSuffix}
        </p>

        <div className="w-full relative group cursor-pointer mb-5">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="w-full text-center border border-dashed border-slate-300/70 dark:border-white/10 rounded-xl py-8 px-4 flex flex-col items-center justify-center transition-colors bg-app-surface/50 dark:bg-white/5 group-hover:bg-app-surface dark:group-hover:bg-white/10 group-hover:border-primary/50">
            <div className="w-12 h-12 rounded-xl bg-app-bg dark:bg-white/5 flex items-center justify-center mb-3 text-primary">
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-app-text dark:text-app-text-dark font-bold tracking-tight mb-1">
              {file ? file.name : csvImport.selectFile}
            </p>
            <p className="text-app-text-muted text-sm font-medium">
              {file ? `${(file.size / 1024).toFixed(1)} KB` : csvImport.dragDrop}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-slate-200/50 dark:border-white/5 pt-4">
          <Button variant="subtle" onClick={onClose} className="flex-1">
            {csvImport.cancelButton}
          </Button>
          <Button onClick={handleImport} disabled={!file || isParsing} className="flex-1">
            {isParsing ? csvImport.parsing : csvImport.importButton}
          </Button>
        </div>
      </div>
    </BaseModal>
  )
}
