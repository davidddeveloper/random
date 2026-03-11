'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react'
import TopNav from '@/components/layout/TopNav'
import BottomTabBar from '@/components/layout/BottomTabBar'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import { cn } from '@/lib/utils'

// ─── Types ──────────────────────────────────────────────────────────────────

interface FormStep {
  title: string
  description: string
  warning: string
  proTip: string
}

interface FormDocument {
  name: string
  note: string
}

interface FormFee {
  name: string
  amount: string
  whereToPay: string
}

interface FormData {
  // Step 1: Basics
  processTitle: string
  country: string
  city: string
  category: string
  description: string
  // Step 2: Overview
  estimatedTime: string
  estimatedCost: string
  difficulty: string
  officeName: string
  officeAddress: string
  // Step 3: Steps
  steps: FormStep[]
  // Step 4: Requirements
  documents: FormDocument[]
  fees: FormFee[]
  // Step 5: Evidence + Tips
  tips: string
}

const INITIAL_FORM: FormData = {
  processTitle: '',
  country: 'Sierra Leone',
  city: '',
  category: '',
  description: '',
  estimatedTime: '',
  estimatedCost: '',
  difficulty: '',
  officeName: '',
  officeAddress: '',
  steps: [
    { title: '', description: '', warning: '', proTip: '' },
    { title: '', description: '', warning: '', proTip: '' },
  ],
  documents: [{ name: '', note: '' }],
  fees: [{ name: '', amount: '', whereToPay: '' }],
  tips: '',
}

const STEP_TITLES = [
  'Basics',
  'Overview',
  'Steps',
  'Requirements',
  'Evidence & Tips',
  'Preview & Submit',
]

// ─── Progress Indicator ───────────────────────────────────────────────────────

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="mb-6">
      {/* Mobile: text indicator */}
      <div className="tablet:hidden mb-2">
        <p className="text-[13px] text-neutral-500">
          Step {current + 1} of {total}:{' '}
          <span className="font-semibold text-neutral-900">{STEP_TITLES[current]}</span>
        </p>
      </div>

      {/* Desktop: full step bar */}
      <div className="hidden tablet:flex items-center gap-2">
        {STEP_TITLES.map((title, i) => {
          const done = i < current
          const active = i === current
          return (
            <div key={title} className="flex items-center flex-1">
              <div className="flex items-center gap-2 shrink-0">
                <div
                  className={cn(
                    'h-7 w-7 rounded-full flex items-center justify-center text-[12px] font-bold border-2 transition-colors',
                    done
                      ? 'bg-primary-700 border-primary-700 text-white'
                      : active
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : 'bg-white border-neutral-300 text-neutral-400'
                  )}
                  aria-current={active ? 'step' : undefined}
                >
                  {done ? <CheckCircle className="h-4 w-4" /> : i + 1}
                </div>
                <span
                  className={cn(
                    'text-[12px] font-medium hidden desktop:block',
                    active ? 'text-neutral-900' : done ? 'text-primary-700' : 'text-neutral-400'
                  )}
                >
                  {title}
                </span>
              </div>
              {i < total - 1 && (
                <div
                  className={cn(
                    'flex-1 h-0.5 mx-2',
                    done ? 'bg-primary-500' : 'bg-neutral-200'
                  )}
                  aria-hidden="true"
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Progress bar (mobile) */}
      <div className="tablet:hidden mt-1">
        <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-500 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / total) * 100}%` }}
            role="progressbar"
            aria-valuenow={current + 1}
            aria-valuemin={1}
            aria-valuemax={total}
          />
        </div>
      </div>
    </div>
  )
}

// ─── Step 1: Basics ───────────────────────────────────────────────────────────

function Step1({ data, onChange }: { data: FormData; onChange: (f: Partial<FormData>) => void }) {
  return (
    <div className="space-y-5">
      <Input
        label="Process Title *"
        placeholder="e.g. How to Register a Business in Sierra Leone"
        value={data.processTitle}
        onChange={(e) => onChange({ processTitle: e.target.value })}
        maxLength={200}
        helperText={`${data.processTitle.length}/200 characters`}
      />
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
        <Select
          label="Country *"
          value={data.country}
          onChange={(e) => onChange({ country: e.target.value })}
          options={[
            { value: 'Sierra Leone', label: 'Sierra Leone' },
            { value: 'Ghana', label: 'Ghana' },
            { value: 'Nigeria', label: 'Nigeria' },
          ]}
        />
        <Input
          label="City / District *"
          placeholder="e.g. Freetown"
          value={data.city}
          onChange={(e) => onChange({ city: e.target.value })}
        />
      </div>
      <Select
        label="Category *"
        placeholder="Select a category"
        value={data.category}
        onChange={(e) => onChange({ category: e.target.value })}
        options={[
          { value: 'Business', label: 'Business' },
          { value: 'Transport', label: 'Transport' },
          { value: 'Immigration', label: 'Immigration' },
          { value: 'Property', label: 'Property' },
          { value: 'Education', label: 'Education' },
          { value: 'Finance', label: 'Finance' },
          { value: 'Utilities', label: 'Utilities' },
          { value: 'Other', label: 'Other' },
        ]}
      />
      <Textarea
        label="Brief Description *"
        placeholder="Briefly describe what this guide covers..."
        value={data.description}
        onChange={(e) => onChange({ description: e.target.value })}
        maxCount={500}
      />
    </div>
  )
}

// ─── Step 2: Overview ─────────────────────────────────────────────────────────

function Step2({ data, onChange }: { data: FormData; onChange: (f: Partial<FormData>) => void }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
        <Input
          label="Estimated Time"
          placeholder="e.g. 3–5 business days"
          value={data.estimatedTime}
          onChange={(e) => onChange({ estimatedTime: e.target.value })}
        />
        <Input
          label="Estimated Cost"
          placeholder="e.g. Le 600,000+"
          value={data.estimatedCost}
          onChange={(e) => onChange({ estimatedCost: e.target.value })}
        />
      </div>
      <Select
        label="Difficulty"
        placeholder="Select difficulty"
        value={data.difficulty}
        onChange={(e) => onChange({ difficulty: e.target.value })}
        options={[
          { value: 'Easy', label: 'Easy' },
          { value: 'Moderate', label: 'Moderate' },
          { value: 'Complex', label: 'Complex' },
        ]}
      />
      <Input
        label="Primary Office Name"
        placeholder="e.g. Office of the Administrator and Registrar General"
        value={data.officeName}
        onChange={(e) => onChange({ officeName: e.target.value })}
      />
      <Textarea
        label="Office Address"
        placeholder="e.g. Gloucester Street, Freetown"
        value={data.officeAddress}
        onChange={(e) => onChange({ officeAddress: e.target.value })}
      />
    </div>
  )
}

// ─── Step 3: Steps ────────────────────────────────────────────────────────────

function Step3({ data, onChange }: { data: FormData; onChange: (f: Partial<FormData>) => void }) {
  const updateStep = (index: number, field: keyof FormStep, value: string) => {
    const steps = [...data.steps]
    steps[index] = { ...steps[index], [field]: value }
    onChange({ steps })
  }

  const addStep = () => {
    onChange({ steps: [...data.steps, { title: '', description: '', warning: '', proTip: '' }] })
  }

  const removeStep = (index: number) => {
    if (data.steps.length <= 2) return
    onChange({ steps: data.steps.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-4">
      <p className="text-[13px] text-neutral-500">
        Add each step of the process in order. Minimum 2 steps required.
      </p>
      {data.steps.map((step, i) => (
        <div
          key={i}
          className="bg-white rounded-md border border-neutral-200 p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-primary-700 text-white text-[13px] font-bold flex items-center justify-center">
                {i + 1}
              </div>
              <span className="text-[14px] font-semibold text-neutral-700">Step {i + 1}</span>
            </div>
            <button
              onClick={() => removeStep(i)}
              disabled={data.steps.length <= 2}
              className="text-neutral-400 hover:text-danger disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label={`Remove step ${i + 1}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <Input
            placeholder="Step title"
            value={step.title}
            onChange={(e) => updateStep(i, 'title', e.target.value)}
          />
          <Textarea
            placeholder="Describe what the person needs to do..."
            value={step.description}
            onChange={(e) => updateStep(i, 'description', e.target.value)}
          />
          <Input
            placeholder="⚠️ Warning (optional)"
            value={step.warning}
            onChange={(e) => updateStep(i, 'warning', e.target.value)}
          />
          <Input
            placeholder="💡 Pro tip (optional)"
            value={step.proTip}
            onChange={(e) => updateStep(i, 'proTip', e.target.value)}
          />
        </div>
      ))}
      <button
        onClick={addStep}
        className="w-full h-11 rounded-md border-2 border-dashed border-neutral-300 text-[14px] text-neutral-500 font-medium hover:border-primary-500 hover:text-primary-500 transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add Step
      </button>
    </div>
  )
}

// ─── Step 4: Requirements ─────────────────────────────────────────────────────

function Step4({ data, onChange }: { data: FormData; onChange: (f: Partial<FormData>) => void }) {
  const [activeTab, setActiveTab] = useState<'documents' | 'fees'>('documents')

  const addDocument = () => onChange({ documents: [...data.documents, { name: '', note: '' }] })
  const updateDocument = (i: number, field: keyof FormDocument, val: string) => {
    const docs = [...data.documents]
    docs[i] = { ...docs[i], [field]: val }
    onChange({ documents: docs })
  }
  const removeDocument = (i: number) => {
    if (data.documents.length <= 1) return
    onChange({ documents: data.documents.filter((_, idx) => idx !== i) })
  }

  const addFee = () => onChange({ fees: [...data.fees, { name: '', amount: '', whereToPay: '' }] })
  const updateFee = (i: number, field: keyof FormFee, val: string) => {
    const fees = [...data.fees]
    fees[i] = { ...fees[i], [field]: val }
    onChange({ fees })
  }
  const removeFee = (i: number) => {
    if (data.fees.length <= 1) return
    onChange({ fees: data.fees.filter((_, idx) => idx !== i) })
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-1 border-b border-neutral-200">
        {(['documents', 'fees'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2.5 text-[14px] font-medium capitalize border-b-2 -mb-px transition-colors',
              'focus-visible:outline-none',
              activeTab === tab
                ? 'border-primary-500 text-primary-700'
                : 'border-transparent text-neutral-500 hover:text-neutral-900'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'documents' && (
        <div className="space-y-3">
          {data.documents.map((doc, i) => (
            <div key={i} className="flex gap-2 items-start">
              <div className="flex-1 space-y-2">
                <Input placeholder="Document name" value={doc.name} onChange={(e) => updateDocument(i, 'name', e.target.value)} />
                <Input placeholder="Note (optional)" value={doc.note} onChange={(e) => updateDocument(i, 'note', e.target.value)} />
              </div>
              <button onClick={() => removeDocument(i)} disabled={data.documents.length <= 1} className="text-neutral-400 hover:text-danger disabled:opacity-30 mt-2.5 transition-colors" aria-label="Remove document">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button onClick={addDocument} className="w-full h-10 rounded-md border-2 border-dashed border-neutral-300 text-[14px] text-neutral-500 hover:border-primary-500 hover:text-primary-500 flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
            <Plus className="h-4 w-4" /> Add Document
          </button>
        </div>
      )}

      {activeTab === 'fees' && (
        <div className="space-y-3">
          {data.fees.map((fee, i) => (
            <div key={i} className="flex gap-2 items-start">
              <div className="flex-1 grid grid-cols-2 gap-2">
                <Input placeholder="Fee name" value={fee.name} onChange={(e) => updateFee(i, 'name', e.target.value)} />
                <Input placeholder="Amount" value={fee.amount} onChange={(e) => updateFee(i, 'amount', e.target.value)} />
                <div className="col-span-2">
                  <Input placeholder="Where to pay" value={fee.whereToPay} onChange={(e) => updateFee(i, 'whereToPay', e.target.value)} />
                </div>
              </div>
              <button onClick={() => removeFee(i)} disabled={data.fees.length <= 1} className="text-neutral-400 hover:text-danger disabled:opacity-30 mt-2.5 transition-colors" aria-label="Remove fee">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button onClick={addFee} className="w-full h-10 rounded-md border-2 border-dashed border-neutral-300 text-[14px] text-neutral-500 hover:border-primary-500 hover:text-primary-500 flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
            <Plus className="h-4 w-4" /> Add Fee
          </button>
        </div>
      )}
    </div>
  )
}

// ─── Step 5: Evidence & Tips ──────────────────────────────────────────────────

function Step5({ data, onChange }: { data: FormData; onChange: (f: Partial<FormData>) => void }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-[14px] font-medium text-neutral-700 mb-2">Evidence (optional)</p>
        <div className="border-2 border-dashed border-neutral-300 rounded-md p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
          <Upload className="h-8 w-8 text-neutral-300 mx-auto mb-2" aria-hidden="true" />
          <p className="text-[14px] text-neutral-500 font-medium">Upload receipts, forms, or photos</p>
          <p className="text-[13px] text-neutral-400 mt-1">JPEG, PNG, PDF — max 5MB each, up to 10 files</p>
          <Button variant="secondary" size="sm" className="mt-4 min-w-0">
            Choose Files
          </Button>
        </div>
      </div>
      <Textarea
        label="Community Tip (optional)"
        placeholder="Share a practical tip from your experience..."
        value={data.tips}
        onChange={(e) => onChange({ tips: e.target.value })}
        maxCount={280}
        helperText="This will appear in the 'Tips from the Community' section."
      />
    </div>
  )
}

// ─── Step 6: Preview ──────────────────────────────────────────────────────────

function Step6({ data, onEdit }: { data: FormData; onEdit: (step: number) => void }) {
  return (
    <div className="space-y-5">
      <p className="text-[14px] text-neutral-500">
        Review your guide before submitting. Click the edit icon to go back and make changes.
      </p>

      {[
        { label: 'Basics', step: 0, content: [
          { label: 'Title', value: data.processTitle },
          { label: 'Country', value: data.country },
          { label: 'City', value: data.city },
          { label: 'Category', value: data.category },
          { label: 'Description', value: data.description },
        ]},
        { label: 'Overview', step: 1, content: [
          { label: 'Time', value: data.estimatedTime },
          { label: 'Cost', value: data.estimatedCost },
          { label: 'Difficulty', value: data.difficulty },
          { label: 'Office', value: data.officeName },
        ]},
      ].map(({ label, step, content }) => (
        <div key={label} className="bg-white rounded-md border border-neutral-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[15px] font-semibold text-neutral-900">{label}</h3>
            <button
              onClick={() => onEdit(step)}
              className="text-[13px] text-primary-500 hover:text-primary-700 flex items-center gap-1 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
            >
              Edit
            </button>
          </div>
          <dl className="space-y-1.5">
            {content.filter((c) => c.value).map((c) => (
              <div key={c.label} className="flex gap-2 text-[13px]">
                <dt className="text-neutral-500 shrink-0 w-20">{c.label}:</dt>
                <dd className="text-neutral-900 font-medium">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}

      <div className="bg-white rounded-md border border-neutral-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[15px] font-semibold text-neutral-900">
            Steps ({data.steps.filter((s) => s.title).length})
          </h3>
          <button onClick={() => onEdit(2)} className="text-[13px] text-primary-500 hover:text-primary-700 font-medium">Edit</button>
        </div>
        <ol className="space-y-1.5 text-[13px]">
          {data.steps.filter((s) => s.title).map((s, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-neutral-500 shrink-0">{i + 1}.</span>
              <span className="text-neutral-900">{s.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

const STORAGE_KEY = 'opensteps_draft'

export default function SubmitPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [, setDraftRestored] = useState(false)
  const router = useRouter()

  // Load draft on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        const confirmed = window.confirm(
          'You have an unfinished guide. Continue where you left off?'
        )
        if (confirmed) {
          setFormData(parsed.data)
          setCurrentStep(parsed.step)
          setDraftRestored(true)
        } else {
          localStorage.removeItem(STORAGE_KEY)
        }
      }
    } catch {}
  }, [])

  // Auto-save every 30s
  useEffect(() => {
    const save = () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ data: formData, step: currentStep }))
    }
    const id = setInterval(save, 30000)
    return () => clearInterval(id)
  }, [formData, currentStep])

  const handleChange = useCallback((fields: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }))
  }, [])

  const handleNext = () => {
    if (currentStep < STEP_TITLES.length - 1) setCurrentStep((s) => s + 1)
  }

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1)
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200))
    localStorage.removeItem(STORAGE_KEY)
    setSubmitting(false)
    router.push('/sl/register-a-business')
  }

  const steps = [
    <Step1 key={0} data={formData} onChange={handleChange} />,
    <Step2 key={1} data={formData} onChange={handleChange} />,
    <Step3 key={2} data={formData} onChange={handleChange} />,
    <Step4 key={3} data={formData} onChange={handleChange} />,
    <Step5 key={4} data={formData} onChange={handleChange} />,
    <Step6 key={5} data={formData} onEdit={setCurrentStep} />,
  ]

  const isLastStep = currentStep === STEP_TITLES.length - 1

  return (
    <div className="min-h-screen bg-neutral-50 pb-20 desktop:pb-8">
      <TopNav />

      <main className="max-w-[700px] mx-auto px-4 py-6 desktop:py-8">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-[28px] font-bold text-neutral-900 mb-1">Submit a Guide</h1>
          <p className="text-body text-neutral-500">
            Share a process you&apos;ve completed to help others.
          </p>
        </div>

        {/* Progress */}
        <ProgressBar current={currentStep} total={STEP_TITLES.length} />

        {/* Form card */}
        <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-5 desktop:p-6 mb-6">
          <h2 className="text-[18px] font-semibold text-neutral-900 mb-5">
            {STEP_TITLES[currentStep]}
          </h2>
          {steps[currentStep]}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="min-w-0"
            icon={<ChevronLeft className="h-4 w-4" />}
            iconPosition="left"
          >
            Back
          </Button>

          {isLastStep ? (
            <Button
              loading={submitting}
              onClick={handleSubmit}
              size="md"
              className="min-w-[160px]"
            >
              Submit for Review
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              icon={<ChevronRight className="h-4 w-4" />}
              iconPosition="right"
            >
              Next
            </Button>
          )}
        </div>

        {/* Draft save indicator */}
        <p className="text-[12px] text-neutral-400 text-center mt-4">
          Your progress is auto-saved every 30 seconds.
        </p>
      </main>

      <BottomTabBar />
    </div>
  )
}
