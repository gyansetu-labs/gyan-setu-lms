const dateFormat = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'Asia/Kathmandu',
})

export function PublishedDate({ date }: { date?: string | null }) {
  if (!date) return null
  return (
    <p className="text-sm text-muted-foreground">
      Published <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
    </p>
  )
}
