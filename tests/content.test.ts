import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { inventorySlots, projectIds, projects, techStack } from '@/lib/content'
import { techIconPaths } from '@/lib/tech-icons'
import { toSafeExternalUrl } from '@/lib/url'

function publicFileExists(file: string) {
  return existsSync(path.join(process.cwd(), 'public', file))
}

describe('portfolio content', () => {
  it('lists each project once and marks a single featured project', () => {
    expect(projects).toHaveLength(projectIds.length)
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length)
    expect(projects.filter((project) => project.featured)).toHaveLength(1)
  })

  it('points every project image and screenshot to a file in public', () => {
    for (const project of projects) {
      expect(publicFileExists(project.image), project.image).toBe(true)

      for (const screenshot of project.gallery) {
        expect(publicFileExists(screenshot), screenshot).toBe(true)
      }
    }
  })

  it('gives every project a stack and only valid web links', () => {
    for (const project of projects) {
      expect(project.stack.length, project.id).toBeGreaterThan(0)

      for (const link of project.links) {
        expect(toSafeExternalUrl(link.href), `${project.id} ${link.kind}`).not.toBeNull()
      }
    }
  })

  it('has a brand icon for every technology in the stack', () => {
    for (const tech of techStack) {
      expect(techIconPaths[tech.id], tech.id).toBeTruthy()
    }
  })

  it('fits the tech stack inside the inventory grid', () => {
    expect(techStack.length).toBeLessThanOrEqual(inventorySlots)
    expect(new Set(techStack.map((tech) => tech.id)).size).toBe(techStack.length)
  })
})
