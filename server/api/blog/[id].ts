export default defineEventHandler((event) => {
  try {
    const { id } = event.context.params as { id: string }

    const blogs = {
      '1': {
        id: 1,
        title: '人工智能的未来发展趋势',
        content: '人工智能技术正在快速发展，从机器学习到深度学习，再到自然语言处理和计算机视觉，人工智能正在改变我们的生活和工作方式。本文将探讨人工智能的未来发展趋势，包括技术创新、应用场景和社会影响等方面。',
        author: '张小明',
        date: '2025-01-15'
      },
      '2': {
        id: 2,
        title: '云计算在企业中的应用',
        content: '云计算技术已经成为企业数字化转型的重要支撑，它提供了灵活、可扩展、安全可靠的计算资源和服务。本文将介绍云计算在企业中的主要应用场景，包括数据存储、应用部署、大数据分析等，并探讨如何选择合适的云计算服务提供商。',
        author: '李华',
        date: '2025-01-20'
      },
      '3': {
        id: 3,
        title: '软件开发的最佳实践',
        content: '软件开发是一个复杂的过程，需要遵循一定的最佳实践才能确保项目的成功。本文将介绍软件开发的主要最佳实践，包括敏捷开发、持续集成、测试驱动开发等，并探讨如何在实际项目中应用这些实践。',
        author: '王强',
        date: '2025-01-25'
      }
    }

    const blog = blogs[id as keyof typeof blogs]

    if (!blog) {
      return {
        statusCode: 404,
        statusMessage: 'Blog post not found'
      }
    }

    return blog
  } catch (error) {
    console.error('Error in blog API:', error)
    return {
      statusCode: 500,
      statusMessage: 'Internal server error'
    }
  }
})