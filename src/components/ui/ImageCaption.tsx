/** Caption shown below a CMS image. Renders nothing when the caption is blank. */
export function ImageCaption({
  caption,
  className = '',
}: {
  caption?: string | null
  className?: string
}) {
  if (!caption?.trim()) return null
  return (
    <figcaption className={`mt-3 text-sm text-muted font-body ${className}`}>{caption}</figcaption>
  )
}
