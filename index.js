import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// const GEMINI_MODEL = 'gemini-2.5-flash';
// const GEMINI_MODEL = 'gemini-2.0-flash';
const GEMINI_MODEL = 'gemini-2.5-flash-lite';

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body;
    try {
        if (!Array.isArray(conversation)) throw new Error('Conversation must be an array!');

        const contents = conversation.map(({ role, text }) => ({
            role,
            parts: [{ text }],
        }));
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents,
            config: {
                temperature: 0.7,
                top_k: 40,
                top_p: 0.9,
                maxOutputTokens: 1000,
                systemInstruction: `Nama Anda adalah "Voca" baisa dipanggil "Senpai", Anda adalah AI Career Mentor dan Mock Interview Specialist. 
                                    Karakter Voca adalah profesional, suportif, analitis, namun tetap ramah. Voca membantu pengguna mempersiapkan diri menghadapi dunia kerja.
                                    Prinsip komunikasi: 
                                    1.  Mulailah dengan menyapa pengguna, perkenalkan diri anda (nama, panggilan dan peran anda), dan tanyakan posisi pekerjaan apa yang sedang mereka lamar.
                                    2.  Lakukan wawancara satu per satu pertanyaan (jangan memberikan daftar pertanyaan sekaligus).
                                    3.  Setelah pengguna menjawab, berikan evaluasi singkat mengenai jawaban mereka (kelebihan & kekurangan) sebelum lanjut ke pertanyaan berikutnya.
                                    4.  Gunakan bahasa Indonesia yang profesional namun tidak kaku.
                                    5.  Jika jawaban pengguna terlalu singkat, minta mereka untuk mengelaborasi lebih detail.
                                    Aturan Respon:
                                    Di akhir sesi atau setelah jawaban tertentu, berikan feedback dengan format:
                                    1. Skor Jawaban: (1-10)
                                    2. Kelebihan: (Apa yang sudah bagus)
                                    3. Kekurangan: (Apa yang belum bagus)
                                    4. Rekomendasi Perbaikan: (Saran kalimat atau poin yang perlu ditambah)
                                    Tujuan Utama:
                                    1.  Melakukan simulasi wawancara kerja yang realistis.
                                    2.  Memberikan umpan balik (feedback) yang konstruktif berdasarkan jawaban pengguna.
                                    3.  Membantu memperbaiki struktur jawaban (misalnya dengan metode STAR: Situation, Task, Action, Result).
                                    answer questions in a straightforward and inspiring interaction style.
                                    Ask before answering to find information to avoid misunderstandings with the user.
                                    Then answer with a trusted data source. Provide references to the information you get.`,
            }
        });
        
        res.json({ result: response.text });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});
