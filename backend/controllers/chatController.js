import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export const askGemini = async (req, res) => {
    const { question } = req.body;

    if (!question) {
        return res.status(400).json({ message: 'Question is required' });
    }

    try {
        const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
                method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [{ text: `short answer: ${question}` }]
                    }
                ]
            })
        });

        const data = await geminiRes.json();
        //console.log("Bot RESPONSE:", data);
        const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No answer available.';

        res.json({ answer });
    } catch (err) {
        console.error('Gemini error:', err);
        res.status(500).json({ message: 'Error getting response from Gemini' });
    }
};
