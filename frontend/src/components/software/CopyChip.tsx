import { useState } from 'react'

type CopyChipProps = {
  value: string
}

// Click-to-copy chip for ROS topics, services, and actions in interface tables
export default function CopyChip({ value }: CopyChipProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    void navigator.clipboard?.writeText(value).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }

  return (
    <button
      type="button"
      className={`ros-copy${copied ? ' ros-copy--copied' : ''}`}
      onClick={handleCopy}
      title="Click to copy"
    >
      {copied ? 'Copied ✓' : value}
    </button>
  )
}
