import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import { RadioCard } from '../components/Selectable'
import Button from '../components/Button'
import { questions } from '../data/questionnaire'
import { api } from '../api/client'

export default function RiskQuestionnaire() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1))
  const [submitting, setSubmitting] = useState(false)

  const current = questions[step]
  const selected = answers[step]

  const selectOption = (idx: number) => {
    const next = [...answers]
    next[step] = idx
    setAnswers(next)
  }

  const handleNext = async () => {
    if (step < questions.length - 1) {
      setStep(step + 1)
      return
    }
    setSubmitting(true)
    try {
      const res = await api.post<{ risk_profile: string }>('/risk-profile', {
        answers,
      })
      navigate('/risk-result', { state: { riskProfile: res.risk_profile } })
    } finally {
      setSubmitting(false)
    }
  }

  const handlePrev = () => {
    if (step > 0) setStep(step - 1)
  }

  return (
    <div className="app-shell pb-32">
      <ProgressBar step={step + 1} total={questions.length} />

      <div className="px-6 pt-8 flex flex-col gap-8">
        <h2 className="text-[32px] leading-tight font-bold tracking-tight text-text-primary">
          {current.text}
        </h2>

        <div className="flex flex-col gap-4">
          {current.options.map((opt, idx) => (
            <RadioCard
              key={idx}
              label={opt}
              selected={selected === idx}
              onClick={() => selectOption(idx)}
            />
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-surface border-t border-border-soft shadow-nav px-6 py-6 flex flex-col gap-4">
        <Button onClick={handleNext} disabled={selected === -1} loading={submitting}>
          {step === questions.length - 1 ? 'Simpan' : 'Selanjutnya'}
        </Button>
        {step > 0 && (
          <Button variant="secondary" onClick={handlePrev}>
            Sebelumnya
          </Button>
        )}
      </div>
    </div>
  )
}
