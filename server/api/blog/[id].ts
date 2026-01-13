export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  
  const blogs = {
    '1': {
      id: '1',
      title: '第一篇博客',
      content: '这是第一篇博客的内容，介绍了我们公司的最新动态和发展方向。',
      author: '作者 A',
      date: '2024-01-01'
    },
    '2': {
      id: '2',
      title: '第二篇博客',
      content: '这是第二篇博客的内容，分享了我们在行业中的经验和见解。',
      author: '作者 B',
      date: '2024-01-15'
    },
    '3': {
      id: '3',
      title: '第三篇博客',
      content: '这是第三篇博客的内容，探讨了未来技术的发展趋势和应用场景。',
      author: '作者 C',
      date: '2024-02-01'
    }
  }
  
  const blog = blogs[id as keyof typeof blogs]
  
  if (!blog) {
    throw createError({
      statusCode: 404,
      statusMessage: '博客不存在'
    })
  }
  
  return blog
})