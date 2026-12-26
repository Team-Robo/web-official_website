import { useState } from 'react'
import type { TeamMember } from '../../data/teamMembers'
import { getOptimizedImageSrcSet, getOptimizedImageUrl, type ImageCrop } from '../../utils/cloudinary'
import MemberLinks from './MemberLinks'

// Photos are cropped to a 4:5 frame around the face, so full-body and landscape photos match the headshots.
// PHOTO_SIZES is the width of a card at each screen size (.member-grid in components.css): keep the two in step.
const PHOTO_CROP: ImageCrop = { mode: 'thumb', gravity: 'face', aspectRatio: '4:5', zoom: 0.6 }
const PHOTO_WIDTHS = [240, 360, 480, 720, 960]
const PHOTO_SIZES = '(min-width: 1024px) 300px, (min-width: 640px) 33vw, (min-width: 340px) calc(50vw - 24px), 100vw'

// "Asst. Prof. Yoonchang Sung" → YS, "Lin Xin Ying (Sherry)" → LX
const initialsOf = (name: string) =>
  name
    .replace(/\(.*?\)|\b(Asst|Assoc|Prof|Dr)\b\.?/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')

// One person: photo, name, role and links. Their initials stand in when there is no photo or it can't be loaded.
// `first`: in the row on screen when the page opens, so the photo loads at once instead of waiting for the layout.
export default function MemberCard({ person, first = false }: { person: TeamMember; first?: boolean }) {
  const [failed, setFailed] = useState(false)

  return (
    <li className="member-card">
      <div className="member-card__photo">
        {person.photo && !failed ? (
          <img
            src={getOptimizedImageUrl(person.photo, { width: 480, crop: PHOTO_CROP })}
            srcSet={getOptimizedImageSrcSet(person.photo, PHOTO_WIDTHS, { crop: PHOTO_CROP })}
            sizes={PHOTO_SIZES}
            width={240}
            height={300}
            alt={person.name}
            loading={first ? 'eager' : 'lazy'}
            fetchPriority={first ? 'high' : 'auto'}
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="member-card__initials" aria-hidden="true">
            {initialsOf(person.name)}
          </span>
        )}
      </div>
      <h3 className="member-card__name">{person.name}</h3>
      <p className="member-card__role">{person.role}</p>
      <MemberLinks member={person} className="member-card__links" />
    </li>
  )
}
