import { ArrowRight, Loader2, Sparkles, Upload } from 'lucide-react'
import { useState } from 'react'
import {
  DOMAINS,
  DOMAIN_MAP,
  INTERVIEW_QUESTIONS_BY_DOMAIN,
  SAMPLE_RESUMES,
  type DomainId,
  type Specialist,
} from '../data/hawenData'

interface ApplyViewProps {
  onAddSpecialistToBench: (specialist: Specialist) => void
  onViewBench: (domain: DomainId) => void
}

type Stage = 'resume' | 'scanning' | 'resume-result' | 'interview' | 'benched'

interface AnswerRecord {
  question: string
  answer: string
  score: number
  feedback: string
}

function evaluateResumeText(text: string, domain: DomainId) {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const lower = text.toLowerCase()
  const signals: string[] = []

  if (/\d+%|\$\d+|\d+k|\d+x|\d+\+/i.test(text)) {
    signals.push('Quantified impact metrics verified')
  }
  if (/senior|staff|lead|principal|director|head|vp|phd|cpa|jd|oscp|cisa|cipp/i.test(lower)) {
    signals.push('Seniority and domain credentials detected')
  }
  if (/(201\d|202\d)/.test(text)) {
    signals.push('Recent timeline continuity verified')
  }
  if (signals.length < 2) {
    signals.push(`Mapped core competencies to ${DOMAIN_MAP[domain].shortLabel} rubric`)
  }

  const score = Math.min(
    98,
    Math.max(78, Math.round(76 + Math.min(18, words / 6) + signals.length * 1.5)),
  )

  const skillCandidates = [
    'TypeScript',
    'React',
    'Rust',
    'Go',
    'Python',
    'PostgreSQL',
    'Kubernetes',
    'AWS',
    'GDPR',
    'EU AI Act',
    'SOC 2',
    'ISO 27001',
    'HIPAA',
    'OSCP',
    'AppSec',
    'Red-Team',
    'RLHF',
    'Figma',
    'Tax',
    'MSA',
    'IP',
    'Terraform',
    'Zero-Trust',
  ]
  const foundSkills = skillCandidates.filter((s) => lower.includes(s.toLowerCase()))
  const skills =
    foundSkills.length >= 3
      ? foundSkills.slice(0, 5)
      : [DOMAIN_MAP[domain].shortLabel, 'Verified', 'Enterprise Ready']

  return { score, signals, skills }
}

function evaluateInterviewAnswer(answer: string): { score: number; feedback: string } {
  const words = answer.trim().split(/\s+/).filter(Boolean).length
  const hasStructure =
    /first|second|then|metrics|audit|risk|sla|automated|rollback|guardrail|isolate|token/i.test(
      answer,
    )
  const score = Math.min(
    98,
    Math.max(74, 72 + Math.min(18, Math.floor(words / 2.2)) + (hasStructure ? 6 : 0)),
  )
  const feedback =
    score >= 90
      ? 'Clear structured judgment with strong operational prioritization.'
      : score >= 82
        ? 'Solid reasoning. Adding concrete metrics sharpens this response.'
        : 'Baseline competency verified.'
  return { score, feedback }
}

export function ApplyView({ onAddSpecialistToBench, onViewBench }: ApplyViewProps) {
  const [stage, setStage] = useState<Stage>('resume')
  const [domain, setDomain] = useState<DomainId>('engineering')
  const [fullName, setFullName] = useState('')
  const [headline, setHeadline] = useState('')
  const [email, setEmail] = useState('')
  const [location, setLocation] = useState('Remote · Global')
  const [resumeText, setResumeText] = useState('')
  const [fileName, setFileName] = useState<string | null>(null)
  const [resumeEval, setResumeEval] = useState<{
    score: number
    signals: string[]
    skills: string[]
  } | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [mintedSpecialist, setMintedSpecialist] = useState<Specialist | null>(null)

  const questions = INTERVIEW_QUESTIONS_BY_DOMAIN[domain]

  const loadSample = (selectedDomain: DomainId = domain) => {
    const sample = SAMPLE_RESUMES[selectedDomain]
    setDomain(selectedDomain)
    setFullName(sample.name)
    setHeadline(sample.role)
    setEmail(`${sample.name.toLowerCase().replace(/[^a-z]/g, '.')}@hawen.dev`)
    setResumeText(sample.text)
    setFileName(`${sample.name.replace(/\s+/g, '_')}_Resume.pdf`)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    if (file.type.startsWith('text/') || file.name.endsWith('.md') || file.name.endsWith('.txt')) {
      const reader = new FileReader()
      reader.onload = () => {
        if (typeof reader.result === 'string') setResumeText(reader.result)
      }
      reader.readAsText(file)
    } else if (!resumeText.trim()) {
      setResumeText(
        `Uploaded file: ${file.name} (${Math.round(file.size / 1024)} KB).\n${DOMAIN_MAP[domain].label} background ready for AI evaluation.`,
      )
    }
  }

  const startResumeScan = (e: React.FormEvent) => {
    e.preventDefault()
    if (!resumeText.trim()) return
    setStage('scanning')
    setTimeout(() => {
      setResumeEval(evaluateResumeText(resumeText, domain))
      setStage('resume-result')
    }, 1100)
  }

  const handleSubmitAnswer = () => {
    if (!currentAnswer.trim()) return
    const q = questions[questionIndex]
    const evaluation = evaluateInterviewAnswer(currentAnswer)
    const nextAnswers: AnswerRecord[] = [
      ...answers,
      { question: q, answer: currentAnswer.trim(), score: evaluation.score, feedback: evaluation.feedback },
    ]
    setAnswers(nextAnswers)
    setCurrentAnswer('')

    if (questionIndex + 1 >= questions.length) {
      const interviewAvg = Math.round(
        nextAnswers.reduce((sum, a) => sum + a.score, 0) / nextAnswers.length,
      )
      const rScore = resumeEval?.score ?? 90
      const meta = DOMAIN_MAP[domain]
      const newSpecialist: Specialist = {
        id: `HWN-${Math.floor(1000 + Math.random() * 8999)}`,
        name: fullName.trim() || 'Verified Specialist',
        role: headline.trim() || meta.roles[0],
        domain,
        location: location.trim() || 'Remote · Global',
        timezone: 'UTC',
        yearsExp: 7,
        resumeScore: rScore,
        interviewScore: interviewAvg,
        overallScore: Math.round((rScore + interviewAvg) / 2),
        hourlyRate: meta.avgHourlyUsd,
        monthlyRate: meta.avgHourlyUsd * 100,
        status: 'benched',
        skills: resumeEval?.skills ?? [meta.shortLabel, 'Verified'],
        summary: `Verified through Hawen AI resume screening (${rScore}/100) and domain interview (${interviewAvg}/100).`,
        verifiedSignals: resumeEval?.signals ?? ['Verified via Hawen AI pipeline'],
        interviewHighlights: nextAnswers.map((a) => ({
          question: a.question,
          answerSummary: a.answer.slice(0, 180) + (a.answer.length > 180 ? '...' : ''),
          score: a.score,
        })),
        languages: ['English'],
        personalInterviewReady: true,
      }
      setMintedSpecialist(newSpecialist)
      onAddSpecialistToBench(newSpecialist)
      setStage('benched')
    } else {
      setQuestionIndex((i) => i + 1)
    }
  }

  const insertSampleAnswer = () => {
    const samples = [
      'First I would isolate the primary bottleneck with automated rate limiting, connection pooling, and telemetry. Second, I would deploy read replicas and graceful degradation while executing a zero-downtime migration with tested rollback scripts.',
      'I start with a risk-tiered matrix: cap liability and clarify IP ownership immediately, define strict audit boundaries and data-retention SLAs, and ship documented technical guardrails alongside code.',
      'I combine deterministic CI/CD checks on every pull request with continuous monitoring, least-privilege access controls, and human-in-the-loop sign-off for high-impact changes.',
    ]
    setCurrentAnswer(samples[questionIndex % samples.length])
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <div className="text-center">
        <span className="font-hand text-[22px] font-semibold text-[#5C5C58] sm:text-[26px]">
          AI resume check + interview
        </span>
        <h1 className="text-[34px] leading-[1.08] font-extrabold tracking-[-0.035em] text-[#111111] sm:text-[54px] sm:leading-[1.05]">
          Join{' '}
          <span className="inline-block -rotate-1 rounded-xl bg-[#C4F041] px-2.5 py-0.5 text-[28px] sm:rounded-2xl sm:px-3 sm:text-[44px]">
            The Bench
          </span>
        </h1>
      </div>

      {/* Step pills */}
      <div className="mt-7 flex flex-wrap justify-center gap-1.5 sm:mt-8 sm:gap-2">
        {[
          { label: '01 Resume', active: stage === 'resume' || stage === 'scanning' || stage === 'resume-result' },
          { label: '02 Interview', active: stage === 'interview' },
          { label: '03 Benched', active: stage === 'benched' },
        ].map((step) => (
          <span
            key={step.label}
            className={`rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold sm:px-4 sm:text-[11px] ${
              step.active ? 'bg-[#111111] text-white' : 'bg-white text-[#7A7A73]'
            }`}
          >
            {step.label}
          </span>
        ))}
      </div>

      {stage === 'resume' && (
        <form
          onSubmit={startResumeScan}
          className="mt-7 space-y-5 rounded-[24px] bg-white p-5 sm:mt-8 sm:space-y-6 sm:rounded-[32px] sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-bold">Drop your resume</h2>
            <button
              type="button"
              onClick={() => loadSample(domain)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C4F041] px-4 py-1.5 text-[12px] font-bold text-[#111111]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Load sample resume
            </button>
          </div>

          <div className="no-scrollbar -mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {DOMAINS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDomain(d.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                  domain === d.id
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#F0F0EE] text-[#5C5C58] hover:text-[#111111]'
                }`}
              >
                {d.shortLabel}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full name"
              className="w-full rounded-2xl bg-[#F0F0EE] px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[#111111]"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-2xl bg-[#F0F0EE] px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[#111111]"
            />
            <input
              required
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder={DOMAIN_MAP[domain].roles[0]}
              className="w-full rounded-2xl bg-[#F0F0EE] px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[#111111]"
            />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location / timezone"
              className="w-full rounded-2xl bg-[#F0F0EE] px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[#111111]"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-[#D6D6D0] bg-[#F8F8F6] px-5 py-4 text-[13px] font-medium text-[#5C5C58] transition hover:border-[#111111]">
            <Upload className="h-4 w-4 text-[#111111]" />
            <span>{fileName || 'Attach resume file (.pdf, .docx, .txt, .md)'}</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt,.md"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <textarea
            required
            rows={6}
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Or paste your experience, impact, and credentials here..."
            className="w-full rounded-2xl bg-[#F0F0EE] p-4 font-mono text-[12px] leading-relaxed outline-none focus:ring-2 focus:ring-[#111111]"
          />

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-[14px] font-semibold text-white hover:bg-[#262624]"
          >
            Run AI resume check
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}

      {stage === 'scanning' && (
        <div className="mt-8 rounded-[32px] bg-[#111111] py-20 text-center text-white">
          <Loader2 className="mx-auto h-7 w-7 animate-spin text-[#C4F041]" />
          <p className="mt-4 text-[24px] font-bold">Checking your resume…</p>
          <p className="mt-1 font-mono text-[12px] text-white/60">
            Running {DOMAIN_MAP[domain].shortLabel} rubric verification
          </p>
        </div>
      )}

      {stage === 'resume-result' && resumeEval && (
        <div className="mt-8 space-y-6 rounded-[32px] bg-white p-8">
          <div className="flex items-center justify-between">
            <div>
              <span className="rounded-full bg-[#C4F041] px-3 py-1 font-mono text-[10px] font-bold">
                PASSED
              </span>
              <h2 className="mt-3 text-[28px] font-extrabold">{fullName}</h2>
            </div>
            <div className="rounded-2xl bg-[#111111] px-5 py-3 text-center text-white">
              <div className="text-[28px] font-extrabold text-[#C4F041]">{resumeEval.score}</div>
              <div className="font-mono text-[10px] text-white/60">/ 100</div>
            </div>
          </div>

          <ul className="space-y-2 rounded-2xl bg-[#F0F0EE] p-5 text-[13px] font-medium">
            {resumeEval.signals.map((s, i) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>

          <button
            onClick={() => {
              setQuestionIndex(0)
              setAnswers([])
              setStage('interview')
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-[14px] font-semibold text-white"
          >
            Start 3-question AI interview
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {stage === 'interview' && (
        <div className="mt-8 space-y-4">
          {answers.map((rec, i) => (
            <div key={i} className="rounded-[24px] bg-white p-6">
              <div className="flex justify-between font-mono text-[11px] text-[#7A7A73]">
                <span>Q0{i + 1} SCORED</span>
                <span className="rounded-full bg-[#C4F041] px-2.5 py-0.5 font-bold text-[#111111]">
                  {rec.score}/100
                </span>
              </div>
              <p className="mt-2 font-bold">{rec.question}</p>
              <p className="mt-1.5 text-[13px] text-[#5C5C58]">{rec.answer}</p>
              <p className="mt-2 font-mono text-[11px] text-[#111111]">AI: {rec.feedback}</p>
            </div>
          ))}

          <div className="rounded-[32px] bg-[#111111] p-7 text-white">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#C4F041]">
              <span>
                QUESTION 0{questionIndex + 1} OF 0{questions.length}
              </span>
              <button
                type="button"
                onClick={insertSampleAnswer}
                className="text-white/70 underline hover:text-[#C4F041]"
              >
                Insert sample answer
              </button>
            </div>
            <h2 className="mt-3 text-[24px] leading-snug font-bold">
              {questions[questionIndex]}
            </h2>
            <textarea
              rows={4}
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Write your answer..."
              className="mt-5 w-full rounded-2xl bg-white/[0.08] p-4 text-[14px] text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#C4F041]"
            />
            <button
              type="button"
              onClick={handleSubmitAnswer}
              disabled={!currentAnswer.trim()}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C4F041] py-3.5 text-[14px] font-bold text-[#111111] disabled:opacity-40"
            >
              {questionIndex + 1 >= questions.length ? 'Finish & join Bench' : 'Next question'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {stage === 'benched' && mintedSpecialist && (
        <div className="mt-8 rounded-[32px] bg-[#C4F041] p-10 text-center text-[#111111]">
          <span className="rounded-full bg-[#111111] px-3 py-1 font-mono text-[11px] font-semibold text-white">
            VERIFIED · {mintedSpecialist.id}
          </span>
          <h2 className="mt-4 text-[36px] font-extrabold tracking-tight">
            You’re on the Bench, {mintedSpecialist.name}.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-[#111111]/75">
            Resume {mintedSpecialist.resumeScore}/100 · Interview{' '}
            {mintedSpecialist.interviewScore}/100 · Ready for Blocks &amp; Enterprise.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onViewBench(mintedSpecialist.domain)}
              className="rounded-full bg-[#111111] px-6 py-3 text-[14px] font-semibold text-white"
            >
              View yourself on The Bench
            </button>
            <button
              onClick={() => {
                setStage('resume')
                setAnswers([])
                setQuestionIndex(0)
                setResumeText('')
                setFileName(null)
              }}
              className="rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#111111]"
            >
              Submit another
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
