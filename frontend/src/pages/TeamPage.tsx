import PageHero from '../components/PageHero'
import Members from '../components/team/Members'
import { useTeamMembers } from '../data/teamMembers'

export default function TeamPage() {
  const team = useTeamMembers()

  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="The Team Behind the Autonomy"
        description="The NTU students and faculty advisors who build, code and run Team Robo@EEE."
        titleClassName="max-w-[760px]"
      />
      <Members team={team} />
    </>
  )
}
