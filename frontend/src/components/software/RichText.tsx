import { Fragment } from 'react'
import type { RichSegment } from '../../data/software'
import CopyChip from './CopyChip'

type RichTextProps = {
  segments: RichSegment[]
}

// Renders structured text with inline code, bold, links, and click-to-copy ROS interface chips
export default function RichText({ segments }: RichTextProps) {
  return (
    <>
      {segments.map((segment, index) => {
        if (typeof segment === 'string') return <Fragment key={index}>{segment}</Fragment>
        if ('code' in segment) return <code key={index} className="inline-code">{segment.code}</code>
        if ('strong' in segment) return <strong key={index} className="font-semibold text-ink">{segment.strong}</strong>
        if ('copy' in segment) return <CopyChip key={index} value={segment.copy} />
        const { label, href, code, external } = segment.link
        return (
          <a
            key={index}
            href={href}
            className="software-inline-link"
            {...(external && { target: '_blank', rel: 'noreferrer' })}
          >
            {code ? <code className="inline-code">{label}</code> : label}
          </a>
        )
      })}
    </>
  )
}
