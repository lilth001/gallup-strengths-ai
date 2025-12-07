import { AnalysisResult, Answer } from '../types';

export const analyzeStrengths = async (answers: Answer[]): Promise<AnalysisResult> => {
  try {
    // 调用 Cloudflare Pages Function
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const result = await response.json() as AnalysisResult;

    // 验证返回的数据结构
    if (!result.topThemes || !Array.isArray(result.topThemes) || result.topThemes.length === 0) {
      throw new Error("Invalid response structure from API");
    }

    return result;

  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};
