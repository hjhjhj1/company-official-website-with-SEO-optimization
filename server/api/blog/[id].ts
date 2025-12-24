export default defineEventHandler((event) => {
  const { id } = getRouterParams(event)

  const posts = {
    '1': {
      id: 1,
      title: '第一篇博客',
      date: '2024-01-01',
      content: '这是第一篇博客的详细内容。欢迎阅读我们的博客，了解更多关于我们的产品和服务。'
    },
    '2': {
      id: 2,
      title: '第二篇博客',
      date: '2024-01-02',
      content: '这是第二篇博客的详细内容。我们将持续更新博客，分享更多有价值的信息。'
    }
  }

  return posts[id] || null
})