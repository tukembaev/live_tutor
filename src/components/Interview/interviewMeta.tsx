import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { InterviewLevel, InterviewStatus } from '@/types/interview'

const levelLabels: Record<InterviewLevel, string> = {
  junior: 'Junior',
  middle: 'Middle',
  senior: 'Senior',
}

const statusLabels: Record<InterviewStatus, string> = {
  new: 'Новый',
  again: 'Повторить',
  learning: 'Учу',
  known: 'Знаю',
}

export function LevelBadge({ level }: { level: InterviewLevel | null }) {
  if (!level) return null
  return (
    <Badge variant="secondary" className="font-normal">
      {levelLabels[level]}
    </Badge>
  )
}

export function StatusBadge({ status }: { status: InterviewStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'font-normal',
        status === 'known' && 'border-emerald-300 bg-emerald-50 text-emerald-800',
        status === 'learning' && 'border-amber-300 bg-amber-50 text-amber-800',
        status === 'again' && 'border-rose-300 bg-rose-50 text-rose-800',
      )}
    >
      {statusLabels[status]}
    </Badge>
  )
}

export function RateButtons({
  onRate,
  size = 'default',
}: {
  onRate: (status: Exclude<InterviewStatus, 'new'>) => void
  size?: 'default' | 'sm'
}) {
  return (
    <div className={cn('grid grid-cols-3 gap-2', size === 'sm' && 'gap-1.5')}>
      <Button
        type="button"
        variant="outline"
        size={size === 'sm' ? 'sm' : 'lg'}
        className="border-rose-200 text-rose-800 hover:bg-rose-50"
        onClick={() => onRate('again')}
      >
        Не знаю
        {size === 'default' ? (
          <kbd className="ml-1 hidden rounded border border-rose-200 bg-white px-1 font-mono text-[10px] text-rose-500 sm:inline">
            1
          </kbd>
        ) : null}
      </Button>
      <Button
        type="button"
        variant="outline"
        size={size === 'sm' ? 'sm' : 'lg'}
        className="border-amber-200 text-amber-800 hover:bg-amber-50"
        onClick={() => onRate('learning')}
      >
        Почти
        {size === 'default' ? (
          <kbd className="ml-1 hidden rounded border border-amber-200 bg-white px-1 font-mono text-[10px] text-amber-600 sm:inline">
            2
          </kbd>
        ) : null}
      </Button>
      <Button
        type="button"
        size={size === 'sm' ? 'sm' : 'lg'}
        className="bg-emerald-700 text-white hover:bg-emerald-700/90"
        onClick={() => onRate('known')}
      >
        Знаю
        {size === 'default' ? (
          <kbd className="ml-1 hidden rounded border border-emerald-500/40 bg-emerald-800 px-1 font-mono text-[10px] text-emerald-100 sm:inline">
            3
          </kbd>
        ) : null}
      </Button>
    </div>
  )
}
