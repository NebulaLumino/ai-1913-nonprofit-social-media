import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { orgName, platform, campaignGoal, impactStory, audienceType } = await req.json();

  const prompt = `You are a nonprofit social media marketing strategist and content creator. Generate a complete social media content campaign for:

Organization: ${orgName || "N/A"}
Platform: ${platform || "Social media"}
Campaign Goal: ${campaignGoal || "General awareness"}
Impact Story: ${impactStory || "N/A"}
Audience: ${audienceType || "General public"}

Create a complete social media content package for ${platform || "social media"} including:
1. Content Strategy Overview (themes, posting frequency, content pillars)
2. Content Calendar (5-7 post ideas with themes, formats, and timing)
3. Individual Posts (for each post idea):
   - Post text / caption (platform-optimal length and style for ${platform || "this platform"})
   - Suggested format (image, video, carousel, story, etc.)
   - Hashtag suggestions (relevant, trending nonprofit hashtags)
   - Best posting time recommendation
4. Engagement Strategy (how to respond, boost reach, community management)
5. Campaign-Specific CTA (consistent call to action for ${campaignGoal || "this campaign"})
6. Key Metrics to Track (impressions, engagement, shares, link clicks, conversions)

Make content authentic, emotionally resonant, and platform-native. Avoid overly corporate language.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
