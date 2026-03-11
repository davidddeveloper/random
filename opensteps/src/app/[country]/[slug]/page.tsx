import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ChevronRight,
  FileText,
  Camera,
  Lightbulb,
  Flag,
  Share2,
  Copy,
} from 'lucide-react'
import type { Metadata } from 'next'
import TopNav from '@/components/layout/TopNav'
import BottomTabBar from '@/components/layout/BottomTabBar'
import OverviewBox from '@/components/domain/OverviewBox'
import ReviewCard from '@/components/domain/ReviewCard'
import ActivityFeedItem from '@/components/domain/ActivityFeedItem'
import StepComponent from '@/components/ui/Step'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { getGuide, guideCards } from '@/lib/mock-data'

interface PageProps {
  params: { country: string; slug: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = getGuide(params.country, params.slug)
  if (!guide) return { title: 'Guide not found — OpenSteps' }

  return {
    title: `${guide.title} — OpenSteps`,
    description: `Step-by-step guide: ${guide.title}. Estimated time: ${guide.estimatedTime}. Cost: ${guide.estimatedCost}. Verified by ${guide.verificationCount} people.`,
    openGraph: {
      title: guide.title,
      description: guide.description,
    },
  }
}

export default function GuidePage({ params }: PageProps) {
  const guide = getGuide(params.country, params.slug)
  if (!guide) notFound()

  const statusBanner: Record<string, { bg: string; text: string; message: string } | null> = {
    under_review: {
      bg: 'bg-amber-50 border-amber-200 text-amber-800',
      text: 'Under Review',
      message: 'This guide is under community review and may contain inaccuracies.',
    },
    needs_reverification: {
      bg: 'bg-amber-50 border-amber-200 text-amber-800',
      text: 'May Be Outdated',
      message: 'This guide may be outdated. Community members are reverifying the information.',
    },
    draft: {
      bg: 'bg-neutral-100 border-neutral-200 text-neutral-700',
      text: 'Draft',
      message: 'This is a draft. Submit for review when ready.',
    },
    archived: {
      bg: 'bg-neutral-100 border-neutral-200 text-neutral-600',
      text: 'Archived',
      message: 'This guide has been archived and may no longer be accurate.',
    },
  }

  const banner = statusBanner[guide.status] ?? null

  const relatedGuides = guideCards
    .filter((g) => g.id !== guide.id && g.category === guide.category)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-neutral-50 pb-24 desktop:pb-0">
      <TopNav />

      {/* Status banner */}
      {banner && (
        <div className={`border-b px-4 py-2.5 ${banner.bg}`}>
          <div className="max-w-[1200px] mx-auto flex items-center gap-2 text-[13px]">
            <Badge variant="warning" size="sm">{banner.text}</Badge>
            <span>{banner.message}</span>
          </div>
        </div>
      )}

      <div className="max-w-[1200px] mx-auto px-4 py-6 desktop:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-[13px] text-neutral-500 mb-5 flex-wrap" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-neutral-900 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <Link href={`/browse?category=${guide.category}`} className="hover:text-neutral-900 transition-colors capitalize">
            {guide.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="text-neutral-700 truncate max-w-[200px]">{guide.title}</span>
        </nav>

        <div className="desktop:grid desktop:grid-cols-[1fr_300px] desktop:gap-8">
          {/* Main content */}
          <div className="min-w-0">
            {/* Overview box */}
            <OverviewBox guide={guide} />

            {/* Tab sections */}
            <div className="mt-8 space-y-10">

              {/* Steps */}
              <section id="steps" aria-labelledby="steps-heading">
                <div className="flex items-center gap-3 mb-5">
                  <h2 id="steps-heading" className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                    Steps
                  </h2>
                  <span className="bg-primary-100 text-primary-700 text-[12px] font-medium px-2 py-0.5 rounded-sm">
                    {guide.steps.length} steps
                  </span>
                </div>
                <div>
                  {guide.steps.map((step, i) => (
                    <StepComponent
                      key={step.number}
                      number={step.number}
                      title={step.title}
                      description={step.description}
                      warning={step.warning}
                      proTip={step.proTip}
                      isLast={i === guide.steps.length - 1}
                    />
                  ))}
                </div>
              </section>

              {/* Required Documents */}
              {guide.documents.length > 0 && (
                <section id="documents" aria-labelledby="documents-heading">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 id="documents-heading" className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                      Required Documents
                    </h2>
                    <span className="bg-primary-100 text-primary-700 text-[12px] font-medium px-2 py-0.5 rounded-sm">
                      {guide.documents.length}
                    </span>
                  </div>
                  <div className="bg-white rounded-md border border-neutral-200 divide-y divide-neutral-100">
                    {guide.documents.map((doc) => (
                      <div key={doc.id} className="flex items-start gap-3 p-4">
                        <div className="h-8 w-8 rounded-md bg-neutral-100 flex items-center justify-center shrink-0 mt-0.5">
                          <FileText className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[15px] font-medium text-neutral-900">{doc.name}</p>
                          {doc.note && (
                            <p className="text-[13px] text-neutral-500 italic mt-0.5">{doc.note}</p>
                          )}
                        </div>
                        <button
                          className="ml-auto h-6 w-6 rounded-full border-2 border-neutral-300 hover:border-primary-500 hover:bg-primary-50 transition-colors shrink-0 mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                          aria-label={`Mark "${doc.name}" as collected`}
                          title="Mark as collected"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Fees */}
              {guide.fees.length > 0 && (
                <section id="fees" aria-labelledby="fees-heading">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 id="fees-heading" className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                      Fees
                    </h2>
                  </div>
                  <div className="bg-white rounded-md border border-neutral-200 overflow-hidden">
                    <table className="w-full text-[14px]">
                      <thead className="bg-neutral-50 border-b border-neutral-200">
                        <tr>
                          <th className="text-left px-4 py-3 text-[12px] font-semibold text-neutral-500 uppercase tracking-wide">
                            Fee
                          </th>
                          <th className="text-right px-4 py-3 text-[12px] font-semibold text-neutral-500 uppercase tracking-wide">
                            Amount
                          </th>
                          <th className="text-left px-4 py-3 text-[12px] font-semibold text-neutral-500 uppercase tracking-wide hidden tablet:table-cell">
                            Where to Pay
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {guide.fees.map((fee) => (
                          <tr key={fee.id} className={fee.isUnofficial ? 'bg-amber-50/50' : ''}>
                            <td className="px-4 py-3 text-neutral-900">
                              {fee.name}
                              {fee.isUnofficial && (
                                <span className="ml-2 text-[11px] text-warning font-medium">(unofficial)</span>
                              )}
                            </td>
                            <td className="px-4 py-3 text-right font-medium text-neutral-900">
                              {fee.amount}
                            </td>
                            <td className="px-4 py-3 text-neutral-500 hidden tablet:table-cell">
                              {fee.whereToPay}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {guide.fees.some((f) => f.isUnofficial) && (
                    <div className="mt-2 flex items-start gap-2 text-[13px] text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                      <span>⚠️</span>
                      <span>Some costs above are informal and not officially required. Verify before paying.</span>
                    </div>
                  )}
                </section>
              )}

              {/* Evidence */}
              <section id="evidence" aria-labelledby="evidence-heading">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <h2 id="evidence-heading" className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                      Evidence
                    </h2>
                    <span className="bg-primary-100 text-primary-700 text-[12px] font-medium px-2 py-0.5 rounded-sm">
                      {guide.evidence.length}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="min-w-0">
                    <Camera className="h-4 w-4 mr-1" aria-hidden="true" />
                    Add Evidence
                  </Button>
                </div>
                {guide.evidence.length > 0 ? (
                  <div className="flex gap-3 overflow-x-auto pb-2 desktop:grid desktop:grid-cols-4 desktop:overflow-visible">
                    {guide.evidence.map((ev) => (
                      <div key={ev.id} className="shrink-0 w-24 desktop:w-auto">
                        <div className="h-24 desktop:h-36 w-24 desktop:w-full rounded-md border border-neutral-200 bg-neutral-100 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={ev.fileUrl} alt={ev.caption} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-[12px] text-neutral-500 mt-1 truncate">{ev.caption}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 bg-white rounded-md border border-neutral-200 border-dashed">
                    <Camera className="h-8 w-8 text-neutral-300 mx-auto mb-2" aria-hidden="true" />
                    <p className="text-[14px] text-neutral-500">No evidence has been uploaded yet.</p>
                    <p className="text-[13px] text-neutral-400 mt-1">Upload receipts, forms, or photos to help others.</p>
                  </div>
                )}
              </section>

              {/* Community Tips */}
              <section id="tips" aria-labelledby="tips-heading">
                <div className="flex items-center justify-between mb-4">
                  <h2 id="tips-heading" className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                    Tips from the Community
                  </h2>
                  <Button variant="ghost" size="sm" className="min-w-0">
                    <Lightbulb className="h-4 w-4 mr-1" aria-hidden="true" />
                    Add a Tip
                  </Button>
                </div>
                {guide.tips.length > 0 ? (
                  <div className="space-y-3">
                    {guide.tips.map((tip) => (
                      <div
                        key={tip.id}
                        className="border-l-[3px] border-primary-100 bg-white rounded-r-md px-4 py-3"
                      >
                        <p className="text-body text-neutral-700 mb-2">&ldquo;{tip.text}&rdquo;</p>
                        <p className="text-[12px] text-neutral-500">
                          — {tip.author.name} · {new Date(tip.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-white rounded-md border border-neutral-200 border-dashed">
                    <p className="text-[14px] text-neutral-500">Be the first to share a tip.</p>
                  </div>
                )}
              </section>

              {/* Discussion */}
              <section id="discussion" aria-labelledby="discussion-heading">
                <div className="flex items-center gap-3 mb-4">
                  <h2 id="discussion-heading" className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                    Discussion
                  </h2>
                  <span className="bg-primary-100 text-primary-700 text-[12px] font-medium px-2 py-0.5 rounded-sm">
                    {guide.comments.length}
                  </span>
                </div>

                {/* Comment input */}
                <div className="flex gap-3 mb-5">
                  <div className="h-9 w-9 rounded-full bg-primary-100 text-primary-700 text-[12px] font-bold flex items-center justify-center shrink-0">
                    ?
                  </div>
                  <div className="flex-1">
                    <textarea
                      placeholder="Share your experience..."
                      className="w-full min-h-[80px] rounded-md border border-neutral-300 px-3 py-2 text-body placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
                      aria-label="Add a comment"
                    />
                    <div className="flex justify-end mt-2">
                      <Button size="sm" className="min-w-0">Post</Button>
                    </div>
                  </div>
                </div>

                {guide.comments.length === 0 && (
                  <div className="text-center py-6 text-[14px] text-neutral-500">
                    No comments yet. Be the first to share your experience.
                  </div>
                )}
              </section>

              {/* Reviews */}
              {guide.reviews.length > 0 && (
                <section aria-labelledby="reviews-heading">
                  <h2 id="reviews-heading" className="text-[22px] desktop:text-[28px] font-bold text-neutral-900 mb-4">
                    Community Reviews
                  </h2>
                  <div className="space-y-3">
                    {guide.reviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Desktop sidebar */}
          <aside className="hidden desktop:block">
            <div className="sticky top-[80px] space-y-4">
              {/* Compact overview */}
              <OverviewBox guide={guide} compact />

              {/* Process changed? */}
              <div className="bg-white rounded-md border border-neutral-200 p-4">
                <p className="text-[14px] font-semibold text-neutral-900 mb-2">
                  Process has changed?
                </p>
                <p className="text-[13px] text-neutral-500 mb-3">
                  Help keep this guide accurate by flagging outdated information.
                </p>
                <Button variant="secondary" size="sm" className="w-full min-w-0">
                  <Flag className="h-4 w-4 mr-1" aria-hidden="true" />
                  Flag as Outdated
                </Button>
              </div>

              {/* Activity */}
              {guide.activity.length > 0 && (
                <div className="bg-white rounded-md border border-neutral-200 p-4">
                  <h3 className="text-[14px] font-semibold text-neutral-900 mb-3">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    {guide.activity.map((item) => (
                      <ActivityFeedItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )}

              {/* Share */}
              <div className="bg-white rounded-md border border-neutral-200 p-4">
                <h3 className="text-[14px] font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share this guide
                </h3>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" className="flex-1 min-w-0 text-[12px]">
                    <Copy className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Copy link
                  </Button>
                </div>
              </div>

              {/* Related guides */}
              {relatedGuides.length > 0 && (
                <div className="bg-white rounded-md border border-neutral-200 p-4">
                  <h3 className="text-[14px] font-semibold text-neutral-900 mb-3">
                    Related Guides
                  </h3>
                  <div className="space-y-2">
                    {relatedGuides.map((g) => (
                      <Link
                        key={g.id}
                        href={`/${g.countryCode}/${g.slug}`}
                        className="block text-[13px] text-primary-500 hover:text-primary-700 hover:underline transition-colors leading-snug"
                      >
                        {g.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile FAB - Process Changed */}
      <button
        className="fixed bottom-[72px] right-4 z-40 h-14 w-14 rounded-full bg-warning text-white shadow-lg flex items-center justify-center desktop:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warning focus-visible:ring-offset-2 animate-pulse"
        aria-label="Flag this guide as outdated"
        style={{ animationDuration: '2s' }}
      >
        <Flag className="h-6 w-6" aria-hidden="true" />
      </button>

      <BottomTabBar />
    </div>
  )
}
