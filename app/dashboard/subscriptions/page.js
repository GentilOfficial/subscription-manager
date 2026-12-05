'use client'

import SubscriptionCard from '@/app/components/molecules/SubscriptionCard'
import CalendarSyncModal from '@/app/components/organisms/CalendarSyncModal'
import CsvImportModal from '@/app/components/organisms/CsvImportModal'
import SubscriptionModal from '@/app/components/organisms/SubscriptionModal'
import { calendarSync, subscriptions as content, notifications } from '@/app/config/content'
import { useToast } from '@/app/context/ToastContext'
import { exportCsv } from '@/app/utils/exportCsv'
import { useSubscriptionStore } from '@/stores/subscriptions'
import { Archive, Calendar, Download, Plus, Upload } from 'lucide-react'
import { useEffect, useState } from 'react'

import Button from '@/app/components/atoms/Button'
import EmptyState from '@/app/components/atoms/EmptyState'

export default function SubscriptionsPage() {
  const { addToast } = useToast()
  const { subscriptions, isLoading, addSubscription, updateSubscription, deleteSubscription, init } =
    useSubscriptionStore()

  useEffect(() => {
    init()
  }, [init])

  const [filter, setFilter] = useState('All')

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isImportModalOpen, setIsImportModalOpen] = useState(false)
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false)

  const [editingId, setEditingId] = useState(null)
  const [editingData, setEditingData] = useState(null)

  const openAddModal = () => {
    setEditingId(null)
    setEditingData(null)
    setIsModalOpen(true)
  }

  const openEditModal = (sub) => {
    setEditingId(sub.id)
    setEditingData({
      name: sub.name,
      price: sub.price,
      interval: sub.interval,
      status: sub.status,
      category: sub.category,
      color: sub.color,
      renewalDate: sub.renewalDate || new Date().toISOString().split('T')[0],
    })
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingId(null)
    setEditingData(null)
  }

  const handleSave = async (subData) => {
    try {
      if (editingId) {
        await updateSubscription(editingId, subData)
        addToast(notifications.success.update, 'success')
      } else {
        await addSubscription(subData)
        addToast(notifications.success.add, 'success')
      }
      closeModal()
    } catch (error) {
      addToast(editingId ? notifications.error.update : notifications.error.add, 'error')
    }
  }

  const handleDelete = async () => {
    if (editingId) {
      try {
        await deleteSubscription(editingId)
        addToast(notifications.success.delete, 'success')
        closeModal()
      } catch (error) {
        addToast(notifications.error.delete, 'error')
      }
    }
  }

  const handleExportCsv = () => {
    try {
      exportCsv(subscriptions)
      addToast(notifications.success.export, 'success')
    } catch (error) {
      addToast(notifications.error.export, 'error')
    }
  }

  const filteredSubs = filter === 'All' ? subscriptions : subscriptions.filter((s) => s.category === filter)

  if (isLoading) {
    return null
  }

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 relative ease-out">
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-5 md:gap-8 mb-8 md:mb-10">
          <div className="max-w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-app-text dark:text-app-text-dark mb-2 leading-tight">
              {content.heading}
            </h1>
            <p className="text-sm sm:text-base text-app-text-muted font-medium max-w-2xl">{content.subtitle}</p>
          </div>
          <div className="flex flex-wrap xl:flex-nowrap gap-2 items-center w-full lg:w-auto">
            <Button
              variant="subtle"
              onClick={handleExportCsv}
              className="hidden sm:flex whitespace-nowrap"
              icon={<Download className="w-4 h-4" />}
            >
              {content.exportCsv}
            </Button>

            <Button
              variant="subtle"
              onClick={() => setIsImportModalOpen(true)}
              className="flex-1 sm:flex-none whitespace-nowrap justify-center"
              icon={<Upload className="w-4 h-4" />}
            >
              {content.importCsv}
            </Button>

            <Button
              onClick={() => setIsSyncModalOpen(true)}
              variant="secondary"
              className="flex-1 sm:flex-none whitespace-nowrap justify-center"
              icon={<Calendar className="w-4 h-4" />}
            >
              {calendarSync.button}
            </Button>

            <Button
              onClick={openAddModal}
              className="flex-1 sm:flex-none whitespace-nowrap justify-center"
              size="lg"
              icon={<Plus className="w-5 h-5" />}
            >
              {content.addNew}
            </Button>
          </div>
        </header>

        <div className="no-scrollbar flex gap-2 pt-1 pb-3 overflow-x-auto">
          {[content.filterAll, ...content.categories].map((cat, i) => (
            <button
              key={i}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors border ${
                filter === cat
                  ? 'bg-app-text text-app-text-dark dark:bg-app-text-dark dark:text-app-bg-dark border-transparent'
                  : 'bg-app-surface/60 dark:bg-app-surface-dark/5 backdrop-blur-md text-app-text-muted dark:text-app-text-dark/70 hover:bg-app-surface dark:hover:bg-app-surface-dark/10 hover:text-app-text dark:hover:text-app-text-dark border-slate-200/50 dark:border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mt-2">
          {filteredSubs.map((sub) => (
            <SubscriptionCard key={sub.id} sub={sub} onClick={() => openEditModal(sub)} />
          ))}
          {filteredSubs.length === 0 && (
            <EmptyState
              className="col-span-full py-20"
              icon={Archive}
              title={content.emptyTitle}
              description={content.emptyMessage}
              action={
                <Button onClick={openAddModal} variant="secondary" size="lg">
                  {content.emptyCta}
                </Button>
              }
            />
          )}
        </div>
      </div>

      <CsvImportModal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} />
      <CalendarSyncModal isOpen={isSyncModalOpen} onClose={() => setIsSyncModalOpen(false)} />

      <SubscriptionModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        onDelete={handleDelete}
        initialData={editingData}
        isEditing={!!editingId}
      />
    </>
  )
}
