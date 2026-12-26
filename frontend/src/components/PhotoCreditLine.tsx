import type { PhotoCredit } from '../data/site'

// Small line under photos whose licence asks for the author to be named
export default function PhotoCreditLine({ credit }: { credit: PhotoCredit }) {
  return (
    <p className="mt-[12px] text-xs text-muted">
      Photo:{' '}
      <a href={credit.url} target="_blank" rel="noreferrer" className="tap-link underline underline-offset-2 hover:text-ink">
        {credit.name}
      </a>
      ,{' '}
      <a href={credit.licenseUrl} target="_blank" rel="noreferrer" className="tap-link underline underline-offset-2 hover:text-ink">
        {credit.license}
      </a>
    </p>
  )
}
