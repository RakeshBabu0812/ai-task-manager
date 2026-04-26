const { OpenAI } = require('openai');

const generateTasks = async (goal) => {
  try {
    const openai = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.chat.completions.create({
      model: "tencent/hy3-preview:free",
      messages: [
        {
          role: "system",
          content: "You are a smart task manager assistant. You MUST output ONLY a valid JSON array of objects. Do not include markdown formatting or any reasoning. Each object must have exactly these keys: 'title' (string), 'description' (string), and 'priority' ('low', 'medium', 'high').",
        },
        {
          role: "user",
          content: goal,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    let tasksString = response.choices[0].message.content;
    
    // Some reasoning models return null content and put everything in reasoning
    if (!tasksString && response.choices[0].message.reasoning) {
      tasksString = response.choices[0].message.reasoning;
    }

    if (!tasksString) {
      throw new Error('No content returned from AI');
    }

    // Try to extract JSON array if it's wrapped in markdown or mixed with text
    const jsonMatch = tasksString.match(/\[\s*\{[\s\S]*\}\s*\]/);
    if (jsonMatch) {
      tasksString = jsonMatch[0];
    }

    try {
      const tasks = JSON.parse(tasksString);
      return tasks;
    } catch (parseError) {
      console.error('Failed to parse AI output as JSON:', tasksString);
      // Fallback: Return a single generic task containing the AI's raw output so the user gets something
      return [
        {
          title: "Review AI Suggestion",
          description: tasksString.substring(0, 500) + (tasksString.length > 500 ? '...' : ''),
          priority: "medium"
        }
      ];
    }
  } catch (error) {
    console.error('Error in aiService:', error);
    throw new Error('Failed to generate tasks from AI');
  }
};

module.exports = {
  generateTasks,
};
