import AchievementCards from '../AchievementCards'

export default function Benchmarks() {
  return (
    <section className="home-section home-section--black">
      <div className="page-container">
        <h2 className="eyebrow">Achievements</h2>
        <AchievementCards className="mt-[20px]" withRobocup />
      </div>
    </section>
  )
}
