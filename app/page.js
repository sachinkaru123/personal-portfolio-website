import Home from "../components/Home"
import { getFeed } from "../lib/feed"
import { getGithubCalendar } from "../lib/github"

export const revalidate = 60

export default async function Page() {
  const [caseStudies, projects, education, certifications, posts, github] = await Promise.all([
    ...["case-studies", "projects", "education", "certifications", "posts"].map((kind) => getFeed(kind)),
    getGithubCalendar(),
  ])

  return <Home feed={{ caseStudies, projects, education, certifications, posts, github }} />
}
