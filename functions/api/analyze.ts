export async function onRequest(context: any) {
  // 只允许 POST 请求
  if (context.request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    // 从环境变量获取 API Key
    const apiKey = context.env.QWEN_API_KEY;
    if (!apiKey) {
      console.error('API Key not found in environment variables');
      return new Response(JSON.stringify({ error: 'API Key not configured' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 获取请求体
    const { answers } = await context.request.json();
    if (!answers || !Array.isArray(answers)) {
      return new Response(JSON.stringify({ error: 'Invalid request body' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 将答案转换为可读格式
    const answersText = answers.map((a: any) =>
      `问题: "${a.questionText}" - 用户回答（1-5分）: ${a.value}`
    ).join('\n');

    const systemPrompt = `
你是一位世界级的心理测量学专家,精通盖洛普优势识别（CliftonStrengths/StrengthsFinder）方法论。

你的任务是分析用户对24道问题的回答,生成高度准确、个性化的优势档案。

用户已在李克特量表上作答（1=非常不同意,5=非常同意）。

重要要求:
1. 识别用户的前5大标志性主题,基于答案中的模式。使用盖洛普主题的标准中文翻译（例如:Achiever -> 成就、Strategic -> 战略、Empathy -> 共情、Woo -> 取悦等）。
2. 将每个主题分类到4个领域之一:EXECUTING（执行）、INFLUENCING（影响）、RELATIONSHIP_BUILDING（关系建立）或 STRATEGIC_THINKING（战略思维）
3. 提供"个性化洞察",解释为什么这是该用户的优势,基于其独特的答案组合（寻找细微差别）
4. 提供具体的"行动建议",说明如何应用这些优势
5. 撰写"执行摘要",捕捉其性格的精髓

不要泛泛而谈,要有洞察力、鼓励性和专业性。

请严格按照以下 JSON 格式返回结果:
{
  "executiveSummary": "2-3句话的高层次总结",
  "summary": "一段话描述整体工作风格",
  "topThemes": [
    {
      "name": "主题中文名称",
      "domain": "EXECUTING 或 INFLUENCING 或 RELATIONSHIP_BUILDING 或 STRATEGIC_THINKING",
      "description": "主题描述（中文）",
      "personalizedInsight": "个性化洞察（中文）",
      "actionableAdvice": ["建议1", "建议2", "建议3"]
    }
  ]
}
`;

    const userPrompt = `请分析以下用户的回答,生成盖洛普优势分析报告:

${answersText}

请返回符合要求的 JSON 格式结果。`;

    // 直接使用 fetch 调用通义千问 API
    const response = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "qwen-plus",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.4,
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Qwen API Error:', errorText);
      throw new Error(`Qwen API error: ${response.status}`);
    }

    const apiResponse = await response.json();
    const resultText = apiResponse.choices[0]?.message?.content;
    if (!resultText) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(resultText);

    // 验证返回的数据结构
    if (!result.topThemes || !Array.isArray(result.topThemes) || result.topThemes.length === 0) {
      throw new Error("Invalid response structure from AI");
    }

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (error: any) {
    console.error("Analysis Error:", error);
    return new Response(JSON.stringify({
      error: error.message || 'Analysis failed'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
