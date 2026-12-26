export type Photo = { src: string; alt: string; className?: string }

// Three photos of a competition. Mobile: big photo on top, two small ones side by side. md+: big photo left, two stacked right.
export default function TrackPhotos({ main, top, bottom }: { main: Photo; top: Photo; bottom: Photo }) {
  return (
    <div className="grid grid-cols-2 gap-[8px] md:h-[460px] md:grid-cols-[3fr_2fr] md:grid-rows-2 lg:h-[600px]">
      <div className="media-tile col-span-2 aspect-[4/3] md:col-span-1 md:row-span-2 md:aspect-auto">
        <img {...main} />
      </div>
      <div className="media-tile aspect-[4/3] md:aspect-auto">
        <img {...top} />
      </div>
      <div className="media-tile aspect-[4/3] md:aspect-auto">
        <img {...bottom} />
      </div>
    </div>
  )
}
