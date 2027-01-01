import Link from 'next/link'
import { getShowClasses } from '@/lib/showClasses'

type Props = {
  searchParams: Promise<{ success?: string; error?: string }>
}

export default async function CancelRegistrationPage({ searchParams }: Props) {
  const { success, error } = await searchParams

  if (success) {
    return (
      <CancelPage
        success
        message="Your reservation has been cancelled. We hope to see you at a future class."
      />
    )
  }

  return (
    <CancelPage
      success={false}
      message={error ?? 'This cancellation link is invalid or has expired.'}
    />
  )
}

async function CancelPage({ success, message }: { success: boolean; message: string }) {
  const showClasses = await getShowClasses()

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md mx-auto px-6 py-16">
        <span
          className={`material-symbols-outlined text-5xl mb-4 block ${success ? 'text-primary' : 'text-muted'}`}
        >
          {success ? 'check_circle' : 'error'}
        </span>
        <h1 className="font-heading text-3xl text-foreground mb-4">
          {success ? 'Reservation Cancelled' : 'Something went wrong'}
        </h1>
        <p className="text-muted font-body mb-8">{message}</p>
        <Link
          href={showClasses ? '/classes' : '/'}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition-all font-body"
        >
          {showClasses ? 'View Classes' : 'Back to Home'}
        </Link>
      </div>
    </div>
  )
}
