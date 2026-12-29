import ProjectDetail from '@/components/project-detail'
import { goldStory } from '@/data/project-stories'
import { workProjects } from '@/lib/projects'
import { absoluteUrl, createMetadata, siteConfig } from '@/lib/seo'

const project = workProjects.find(item => item.slug === '0210-gold')!

export const metadata = createMetadata({
  title: project.title,
  description: project.description,
  path: '/work/0210-gold',
  image: project.cover.src,
  imageAlt: project.cover.alt,
})

export default function GoldProjectPage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'CreativeWork',
    name: project.title, description: project.description,
    url: absoluteUrl('/work/0210-gold'), image: absoluteUrl(project.cover.src),
    contributor: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.url },
    about: project.categories,
  }
  return <><script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><ProjectDetail project={project} story={goldStory} /></>
}
