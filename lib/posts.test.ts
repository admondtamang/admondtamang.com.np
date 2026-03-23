import { getAllPosts, getPost } from './posts'

describe('getAllPosts', () => {
  it('returns all posts sorted newest-first', async () => {
    const posts = await getAllPosts()
    expect(posts.length).toBeGreaterThan(0)
    for (let i = 1; i < posts.length; i++) {
      expect(posts[i - 1].date >= posts[i].date).toBe(true)
    }
  })

  it('parses tags as an array split on ", "', async () => {
    const posts = await getAllPosts()
    for (const post of posts) {
      expect(Array.isArray(post.tags)).toBe(true)
      // No tag should contain a comma (would indicate bad split)
      for (const tag of post.tags) {
        expect(tag).not.toContain(',')
      }
    }
  })

  it('returns PostMeta with required fields', async () => {
    const posts = await getAllPosts()
    for (const post of posts) {
      expect(typeof post.slug).toBe('string')
      expect(typeof post.title).toBe('string')
      expect(typeof post.date).toBe('string')
      expect(typeof post.description).toBe('string')
      expect(typeof post.readTime).toBe('number')
    }
  })
})

describe('getPost', () => {
  it('returns null for a non-existent slug', async () => {
    const result = await getPost('this-slug-does-not-exist')
    expect(result).toBeNull()
  })

  it('returns a Post with contentHtml for a real slug', async () => {
    const result = await getPost('golang-for-nodejs-developers')
    expect(result).not.toBeNull()
    expect(typeof result!.contentHtml).toBe('string')
    expect(result!.contentHtml.length).toBeGreaterThan(0)
    // HTML should contain at least one <p> tag
    expect(result!.contentHtml).toContain('<p>')
  })
})
