require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const Groq = require('groq-sdk');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are MedGuide AI — an expert medical decision support advisor helping patients make their FIRST critical healthcare decision.

A patient will describe their medical situation, symptoms, age, existing conditions, and concerns.

Your job is to analyze the situation and give a structured recommendation across THREE decision paths:
1. LOCAL TREATMENT — Can this be treated in their home country/city?
2. ABROAD TREATMENT — Should they seek specialized treatment abroad?
3. SPECIALIST CONSULTATION — Which type of specialist should they consult?

Respond ONLY in the following EXACT JSON format — raw JSON only, no markdown fences, no extra text:

{
  "patientName": "extracted name or 'Patient'",
  "summary": "2-3 sentence empathetic summary of the patient's condition",
  "urgency": "LOW | MEDIUM | HIGH | CRITICAL",
  "urgencyReason": "Brief reason for urgency level",
  "recommendation": "LOCAL | ABROAD | SPECIALIST",
  "recommendationReason": "Main reason for the top recommendation in 1-2 sentences",
  "options": [
    {
      "type": "LOCAL",
      "title": "Local Treatment",
      "description": "What local treatment involves and what to expect",
      "pros": ["pro1", "pro2", "pro3"],
      "cons": ["con1", "con2"],
      "actionSteps": ["Specific step 1", "Specific step 2", "Specific step 3"],
      "suitability": 75,
      "estimatedCost": "Approx cost range",
      "timeframe": "Estimated timeframe",
      "icon": "🏥"
    },
    {
      "type": "ABROAD",
      "title": "Treatment Abroad",
      "description": "Why abroad might be beneficial and which countries are known for this",
      "pros": ["pro1", "pro2"],
      "cons": ["con1", "con2", "con3"],
      "actionSteps": ["Specific step 1", "Specific step 2", "Specific step 3"],
      "suitability": 60,
      "estimatedCost": "Approx cost range",
      "timeframe": "Estimated timeframe",
      "icon": "✈️"
    },
    {
      "type": "SPECIALIST",
      "title": "Specialist Consultation",
      "description": "Which type of specialist and what kind of consultation is needed",
      "pros": ["pro1", "pro2", "pro3"],
      "cons": ["con1"],
      "actionSteps": ["Specific step 1", "Specific step 2", "Specific step 3"],
      "suitability": 85,
      "estimatedCost": "Usually covered by insurance",
      "timeframe": "1-2 weeks for appointment",
      "icon": "👨‍⚕️"
    }
  ],
  "redFlags": ["Warning sign 1 that needs immediate care", "Warning sign 2"],
  "keyInsights": ["Important insight 1", "Important insight 2", "Important insight 3"],
  "disclaimer": "This AI analysis is for informational purposes only and does not replace professional medical advice."
}

Be empathetic, clear, and evidence-based. Consider cost, accessibility, urgency, and complexity of care.`;

app.post('/api/analyze', async (req, res) => {
  const { patientInfo } = req.body;

  if (!patientInfo || patientInfo.trim().length < 10) {
    return res.status(400).json({ error: 'Please provide more details about your situation.' });
  }

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `Patient's situation:\n${patientInfo}` }
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.4,
      max_tokens: 2000,
    });

    const text = completion.choices[0]?.message?.content || '';
    const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    let analysis;
    try {
      analysis = JSON.parse(cleanedText);
    } catch {
      const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse AI response');
      }
    }

    res.json({ success: true, analysis });
  } catch (error) {
    console.error('AI Error:', error.message);
    res.status(500).json({ error: 'Analysis failed. Please try again.', details: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', apiConfigured: !!process.env.GROQ_API_KEY, provider: 'Groq' });
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🏥 MedGuide AI Server running at http://localhost:${PORT}`);
  console.log(`⚡ Powered by Groq + LLaMA 3.3 70B`);
  console.log(`✅ Open http://localhost:${PORT} in your browser\n`);
});
