export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/api/tools') {
      return handleToolsRequest(request, env);
    }

    if (path === '/api/tools/calculate') {
      return handleCalculateRequest(request, env);
    }

    return new Response('Not Found', { status: 404 });
  },
};

async function handleToolsRequest(request, env) {
  // 返回工具列表
  const tools = [
    {
      id: 'calculator',
      name: '计算器',
      description: '基本计算器工具',
      category: 'calculator'
    },
    {
      id: 'converter',
      name: '单位转换',
      description: '各种单位之间的转换',
      category: 'converter'
    },
    {
      id: 'password-generator',
      name: '密码生成器',
      description: '生成安全的随机密码',
      category: 'generator'
    }
  ];

  return new Response(JSON.stringify(tools), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

async function handleCalculateRequest(request, env) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { expression } = await request.json();
    // 简单的计算逻辑，实际应用中需要更复杂的处理
    const result = eval(expression);
    return new Response(JSON.stringify({ result }), {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}
