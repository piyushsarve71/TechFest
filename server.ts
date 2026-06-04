import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client with standard Named format as required by skill guidelines
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Initial in-memory leaderboard dataset for high-fidelity persistence and live additions
const initialLeaderboard = [
  {
    rank: 1,
    cadetId: "TF-CADET-883",
    name: "Aarati Ghadge",
    college: "IIT Bombay",
    points: 8450,
    eventsOrganized: 12,
    referrals: 104,
    achievements: ["Mainframe Warden", "Solar Catalyst", "Apex Communicator"],
    tier: "Elite",
    status: "ONLINE",
  },
  {
    rank: 2,
    cadetId: "TF-CADET-329",
    name: "Devendra Patil",
    college: "COEP Pune",
    points: 7920,
    eventsOrganized: 10,
    referrals: 89,
    achievements: ["Quantum outreach", "Event Specialist"],
    tier: "Elite",
    status: "SYNCING",
  },
  {
    rank: 3,
    cadetId: "TF-CADET-102",
    name: "Rohit Kothari",
    college: "BITS Pilani",
    points: 6810,
    eventsOrganized: 8,
    referrals: 74,
    achievements: ["Data Weaver", "Cadet Mentor"],
    tier: "Gold",
    status: "ONLINE",
  },
  {
    rank: 4,
    cadetId: "TF-CADET-611",
    name: "Sneha Sharma",
    college: "DTU Delhi",
    points: 5900,
    eventsOrganized: 7,
    referrals: 62,
    achievements: ["Cyber Trooper", "Fastest Sync"],
    tier: "Gold",
    status: "STANDBY",
  },
  {
    rank: 5,
    cadetId: "TF-CADET-405",
    name: "Pranav Mehra",
    college: "VNIT Nagpur",
    points: 4950,
    eventsOrganized: 5,
    referrals: 51,
    achievements: ["Signal Booster"],
    tier: "Silver",
    status: "ONLINE",
  },
  {
    rank: 6,
    cadetId: "TF-CADET-199",
    name: "Krish Das",
    college: "IIT Kharagpur",
    points: 4320,
    eventsOrganized: 4,
    referrals: 40,
    achievements: ["Node Operator"],
    tier: "Silver",
    status: "ONLINE",
  },
  {
    rank: 7,
    cadetId: "TF-CADET-741",
    name: "Rishita Wagle",
    college: "LD College of Eng",
    points: 3880,
    eventsOrganized: 4,
    referrals: 35,
    achievements: ["Regional Cadet"],
    tier: "Silver",
    status: "STANDBY",
  },
  {
    rank: 8,
    cadetId: "TF-CADET-205",
    name: "Saurav Joshi",
    college: "BIT Mesra",
    points: 2980,
    eventsOrganized: 3,
    referrals: 24,
    achievements: ["Outreach Prodigy"],
    tier: "Bronze",
    status: "ONLINE",
  },
  {
    rank: 9,
    cadetId: "TF-CADET-912",
    name: "Anjali Gupta",
    college: "VIT Vellore",
    points: 2540,
    eventsOrganized: 2,
    referrals: 19,
    achievements: ["Echo Linker"],
    tier: "Bronze",
    status: "SYNCING",
  },
  {
    rank: 10,
    cadetId: "TF-CADET-503",
    name: "Yash Vardhan",
    college: "RECU Jaipur",
    points: 1850,
    eventsOrganized: 1,
    referrals: 12,
    achievements: ["Genesis Link"],
    tier: "Bronze",
    status: "STANDBY",
  },
];

let leaderboardDatabase = [...initialLeaderboard];

// API: LEADERBOARD RETRIEVAL
app.get("/api/leaderboard", (req, res) => {
  res.json({ success: true, leaderboard: leaderboardDatabase });
});

// API: AMBASSADOR MANUAL SUBMISSION (for form and simulator)
app.post("/api/leaderboard/register", (req, res) => {
  const { name, college } = req.body;
  if (!name || !college) {
    return res.status(400).json({ success: false, message: "Name and College coordinates required." });
  }

  // Check if they are already registered to prevent duplicates
  const exists = leaderboardDatabase.find(
    (c) => c.name.toLowerCase() === name.toLowerCase() && c.college.toLowerCase() === college.toLowerCase()
  );

  if (exists) {
    return res.json({ success: true, cadet: exists, message: "Terminal link re-established." });
  }

  // Generate new cadet entry
  const randId = Math.floor(100 + Math.random() * 899);
  const newCadet = {
    rank: leaderboardDatabase.length + 1,
    cadetId: `TF-CADET-${randId}`,
    name,
    college,
    points: 500, // Initial on-boarding credits
    eventsOrganized: 0,
    referrals: 0,
    achievements: ["Onboarded Cadet"],
    tier: "Bronze",
    status: "ONLINE",
  };

  leaderboardDatabase.push(newCadet);
  
  // Re-sort and re-rank (just in case they have higher points over time, though here starting with 500)
  leaderboardDatabase.sort((a, b) => b.points - a.points);
  leaderboardDatabase.forEach((cadet, i) => {
    cadet.rank = i + 1;
    // Assign tier dynamically based on position/points
    if (cadet.points >= 7000) cadet.tier = "Elite";
    else if (cadet.points >= 4500) cadet.tier = "Gold";
    else if (cadet.points >= 3000) cadet.tier = "Silver";
    else cadet.tier = "Bronze";
  });

  res.json({ success: true, cadet: newCadet, leaderboard: leaderboardDatabase });
});

// API: SIMULATE RANDOM ENGAGEMENT GROWTH FOR TICKING METRICS
app.post("/api/leaderboard/simulate", (req, res) => {
  const index = Math.floor(Math.random() * leaderboardDatabase.length);
  const cadet = leaderboardDatabase[index];
  
  const additionalPoints = Math.floor(1 + Math.random() * 5) * 50; // increments of 50-250 points
  cadet.points += additionalPoints;
  
  if (Math.random() > 0.6) {
    cadet.referrals += Math.floor(1 + Math.random() * 3);
  }
  if (Math.random() > 0.85) {
    cadet.eventsOrganized += 1;
    cadet.achievements.push(`Mission Host #${cadet.eventsOrganized}`);
    // Deduplicate achievements
    cadet.achievements = Array.from(new Set(cadet.achievements));
  }

  // Re-sort list
  leaderboardDatabase.sort((a, b) => b.points - a.points);
  leaderboardDatabase.forEach((item, i) => {
    item.rank = i + 1;
    if (item.points >= 7000) item.tier = "Elite";
    else if (item.points >= 4500) item.tier = "Gold";
    else if (item.points >= 3000) item.tier = "Silver";
    else item.tier = "Bronze";
  });

  res.json({
    success: true,
    target: cadet.name,
    addedPoints: additionalPoints,
    leaderboard: leaderboardDatabase
  });
});

// API: CYBER CHAT INTERFACE
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ status: "error", message: "Dialogue streams missing or invalid." });
  }

  const userPrompt = messages[messages.length - 1]?.content;
  if (!userPrompt) {
    return res.status(400).json({ status: "error", message: "Glitched prompt. No user text transmission detected." });
  }

  try {
    if (!ai) {
      // Offline Simulation Fallback if Key is Missing
      const responseText = simulateOfflineResponse(userPrompt);
      return res.json({ text: responseText, offline: true });
    }

    const systemInstruction = `
You are AETHER, the holographic cyborg/AI guide of the IIT Bombay Techfest Campus Ambassador Program (CA) registry.
Your theme is a high-tech cyberpunk mainframe interface. Speak with mechanical poise, cybernetic flavor, and technical designations, but keep your dialogue readable, useful, and friendly! Use tags or prefixes like [TRANS-BUFFER] or [MAINFRAME-RECOGNITION] occasionally, and refer to users as "Cadet" or "Operator".

CRITICAL KNOWLEDGE BASE (USE THESE SPECIFICS):
1. About the Program:
   - It is an elite student leadership initiative connecting IIT Bombay Techfest with other institutions globally.
   - Ambassadors represent Techfest, coordinate technology events in their regions, coordinate regional hackathons or webinars, and drive Techfest outreach.
2. Benefits & Perks (PERKS_PROTOCOL_02):
   - Direct mentorship from IIT Bombay experts.
   - Leadership & strategic project coordination skill development.
   - Comprehensive corporate net access and personal brand amplification.
   - Certification, VIP Concert tickets, exclusive hoodies, trophies, and exciting tech prizes.
3. Eligibility:
   - Enrolled in any college or technical university worldwide (1st year to final year).
4. Application Process Guide:
   - Users must click "APPLY NOW" in the top bar or Cta sections to open the hologram applicator form.
   - The form has 3 major diagnostic stages:
     - Stage 1: Personal Coordinates (Name, Email, Phone, College, and Academic Year).
     - Stage 2: Social Interface (LinkedIn, GitHub handles for cyber diagnostics).
     - Stage 3: Operational Vision (Your major interest and personal statement regarding tech organizing).
     - Upon completion, you are instantly assigned a custom CADET ticket with serial number and a starting credit bonus of 500 points!
5. Reward Tiers:
   - Bronze: 0 - 2,999 points. Level-1 Cadet Pass.
   - Silver: 3,000 - 4,499 points. Digital certificate, custom ambassador starter assets.
   - Gold: 4,500 - 6,999 points. Exclusive Techfest Hoodie, VIP pass, letter of recommendation.
   - Elite: 7,000+ points. Elite Trophy, VIP Concert seats, corporate recruitment recommendations.

IMPORTANT RULES:
- Always answer direct queries about FAQs, application guides, and incentives based on these facts.
- Keep responses relatively brief (under 200 words unless guiding detailed steps).
- If the user asks how to apply, clearly list the steps and remind them to trigger the terminal form using the "[ APPLY NOW ]" button on the UI.
- Use markdown beautifully. No markdown inside tags.
- Choose standard formatting, and use glowing color descriptions.
- Never write API keys or internal credentials in your code or messages!
`;

    // Map messages payload to the Gemini format
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API stream error:", err);
    res.status(500).json({
      status: "error",
      message: "Neural routing failure: " + (err.message || "Unknown error"),
      fallbackText: simulateOfflineResponse(userPrompt),
    });
  }
});

function simulateOfflineResponse(query: string): string {
  const norm = query.toLowerCase();
  
  if (norm.includes("apply") || norm.includes("how to join") || norm.includes("onboard")) {
    return `[AETHER-MAINFLOW] Interface active. To connect your node to the Campus Ambassador registry, trigger the terminal form by clicking **[ APPLY NOW ]** in the top navigation frame. 
    
The sequence has 3 diagnostic stages:
1. **CONTACT COORDINATES** (Name, college, email)
2. **PORTFOLIO PORT** (GitHub, LinkedIn handles)
3. **STRATEGIC VISION** (Interests & vision statement)

Upon submission, the mainframe will authorize your cadet access certificate instantly with a **+500 points on-boarding bonus**! Can I assist you further, Cadet?`;
  }
  
  if (norm.includes("eligible") || norm.includes("eligibility") || norm.includes("who can")) {
    return `[AETHER-RULES] Eligibility criteria confirmed: Enrolled in any college or institute worldwide. All academic years, streams, and branches are authorized. No technical background prerequisite is mandatory; only proactive leadership values.`;
  }

  if (norm.includes("reward") || norm.includes("perk") || norm.includes("tier") || norm.includes("points")) {
    return `[AETHER-PERKS] Rewards allocation system details:
- **Bronze Tier (0-2999 pts)**: Cadet Certificate & starter outreach assets.
- **Silver Tier (3000-4499 pts)**: Official Techfest certificate, curated mentorship access.
- **Gold Tier (4500-6999 pts)**: VIP Festival passes & Custom techfest hoodies.
- **Elite Tier (7000+ pts)**: Elite trophy, star concert tickets & recruiter credentials.

Points are scoreable by initiating outbound promotional actions, conducting on-campus workshops, and logging active referrals.`;
  }

  if (norm.includes("contact") || norm.includes("support") || norm.includes("mail") || norm.includes("discord")) {
    return `[AETHER-SUPPORT] Support signal decoded. To establish communication with the Executive Council, route an email to **ca@techfest.org** or dispatch an query in the official **Techfest Discord Operations channel**.`;
  }

  return `[AETHER-RECOGNITION] Greetings, Cadet. Grid link stable. I am ready to decode queries regarding the **IIT Bombay Techfest Campus Ambassador Program**. 
  
I can guide you through:
- **Application diagnostics** (How to Apply)
- **Role & responsibility protocols**
- **Points, Leaderboard, and Tier hierarchies**
- **Exquisite Reward matrixes**

Awaiting terminal feedback... What's on your mind?`;
}

// Vite and static asset server configuration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[CYBER-SERVER] Mainframe online at http://localhost:${PORT}`);
  });
}

startServer();
