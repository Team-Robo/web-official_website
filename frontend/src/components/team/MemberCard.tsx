import { useState } from 'react'
import type { TeamMember } from '../../data/teamMembers'
import { getOptimizedImageSrcSet, getOptimizedImageUrl, type ImageCrop } from '../../utils/cloudinary'
import MemberLinks from './MemberLinks'

// Photos are cropped to a 4:5 frame around the face, so full-body and landscape photos match the headshots.
// PHOTO_SIZES is the width of a card at each screen size (.member-grid in components.css): keep the two in step.
const PHOTO_CROP: ImageCrop = { mode: 'thumb', gravity: 'face', aspectRatio: '4:5', zoom: 0.6 }
const PHOTO_WIDTHS = [240, 480, 720, 960]
const PHOTO_SIZES = '(min-width: 1024px) 300px, (min-width: 640px) 33vw, (min-width: 340px) 50vw, 100vw'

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
export default function MemberCard({ person }: { person: TeamMember }) {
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
            loading="lazy"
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
