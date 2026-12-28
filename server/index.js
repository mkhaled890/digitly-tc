require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenAI, Type } = require("@google/genai");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// RBAC helper: blocks non-admin requests to protected routes
const requireAdmin = (req, res, next) => {
  const role = req.headers["x-user-role"];
  if (role !== "admin") {
    return res.status(403).json({ error: "Access denied: Admins only." });
  }
  next();
};

// Health check
app.get("/", (req, res) => {
  res.send("Digitly TC API & AI Server is running!");
});

// ==========================================
// 1. AUTHENTICATION (Login & Signup)
// ==========================================
app.post("/api/auth/signup", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ error: "Name, email, and password are required." });
  }
  const q =
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')";
  db.query(
    q,
    [name.trim(), email.trim().toLowerCase(), password],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res
            .status(409)
            .json({ error: "Email is already registered." });
        }
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        user: {
          id: result.insertId,
          name: name.trim(),
          email: email.trim().toLowerCase(),
          role: "user",
        },
      });
    },
  );
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }
  const q =
    "SELECT id, name, email, role, created_at FROM users WHERE email = ? AND password = ?";
  db.query(q, [email.trim().toLowerCase(), password], (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    if (data.length === 0) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    res.json({ user: data[0] });
  });
});

// ==========================================
// 2. COMPONENTS CRUD (Public GET, Admin CUD)
// ==========================================
app.get("/api/components", (req, res) => {
  db.query(
    "SELECT * FROM components ORDER BY category, price ASC",
    (err, data) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(data);
    },
  );
});

app.post("/api/components", requireAdmin, (req, res) => {
  const { id, category, name, socket, ramType, wattage, maxWattage, price } =
    req.body;
  if (!id || !category || !name || price == null) {
    return res
      .status(400)
      .json({ error: "ID, category, name, and price are required." });
  }
  const q = `INSERT INTO components (id, category, name, socket, ramType, wattage, maxWattage, price)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  db.query(
    q,
    [
      id.trim(),
      category,
      name.trim(),
      socket || null,
      ramType || null,
      wattage || null,
      maxWattage || null,
      Number(price),
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Component added.", id });
    },
  );
});

app.put("/api/components/:id", requireAdmin, (req, res) => {
  const { category, name, socket, ramType, wattage, maxWattage, price } =
    req.body;
  const q = `UPDATE components
             SET category=?, name=?, socket=?, ramType=?, wattage=?, maxWattage=?, price=?
             WHERE id=?`;
  db.query(
    q,
    [
      category,
      name.trim(),
      socket || null,
      ramType || null,
      wattage || null,
      maxWattage || null,
      Number(price),
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Component updated." });
    },
  );
});

app.delete("/api/components/:id", requireAdmin, (req, res) => {
  db.query("DELETE FROM components WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Component deleted." });
  });
});

// ==========================================
// 3. SAVED BUILDS CRUD (User & Admin)
// ==========================================
app.get("/api/builds", requireAdmin, (req, res) => {
  const q = `
    SELECT b.id, b.build_name, b.total_price, b.status, b.created_at,
           u.name AS user_name, u.email AS user_email,
           c.name AS cpu_name, m.name AS mobo_name, r.name AS ram_name,
           g.name AS gpu_name, s.name AS storage_name, p.name AS psu_name
    FROM saved_builds b
    JOIN users u ON b.user_id = u.id
    LEFT JOIN components c ON b.cpu_id = c.id
    LEFT JOIN components m ON b.mobo_id = m.id
    LEFT JOIN components r ON b.ram_id = r.id
    LEFT JOIN components g ON b.gpu_id = g.id
    LEFT JOIN components s ON b.storage_id = s.id
    LEFT JOIN components p ON b.psu_id = p.id
    ORDER BY b.created_at DESC
  `;
  db.query(q, (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(data);
  });
});

app.get("/api/builds/user/:userId", (req, res) => {
  const q = `
    SELECT b.id, b.build_name, b.total_price, b.status, b.created_at,
           c.name AS cpu_name, m.name AS mobo_name, r.name AS ram_name,
           g.name AS gpu_name, s.name AS storage_name, p.name AS psu_name
    FROM saved_builds b
    LEFT JOIN components c ON b.cpu_id = c.id
    LEFT JOIN components m ON b.mobo_id = m.id
    LEFT JOIN components r ON b.ram_id = r.id
    LEFT JOIN components g ON b.gpu_id = g.id
    LEFT JOIN components s ON b.storage_id = s.id
    LEFT JOIN components p ON b.psu_id = p.id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
  `;
  db.query(q, [req.params.userId], (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(data);
  });
});

app.post("/api/builds", (req, res) => {
  const {
    user_id,
    build_name,
    cpu_id,
    mobo_id,
    ram_id,
    gpu_id,
    storage_id,
    psu_id,
    total_price,
  } = req.body;
  if (!user_id) {
    return res
      .status(400)
      .json({ error: "User ID is required to save a build." });
  }
  const q = `INSERT INTO saved_builds
             (user_id, build_name, cpu_id, mobo_id, ram_id, gpu_id, storage_id, psu_id, total_price)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.query(
    q,
    [
      user_id,
      build_name || "Custom Build",
      cpu_id || null,
      mobo_id || null,
      ram_id || null,
      gpu_id || null,
      storage_id || null,
      psu_id || null,
      Number(total_price || 0),
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res
        .status(201)
        .json({ id: result.insertId, message: "Build saved to database!" });
    },
  );
});

app.put("/api/builds/:id/status", requireAdmin, (req, res) => {
  db.query(
    "UPDATE saved_builds SET status = ? WHERE id = ?",
    [req.body.status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Build status updated." });
    },
  );
});

app.delete("/api/builds/:id", (req, res) => {
  db.query("DELETE FROM saved_builds WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Build deleted." });
  });
});

// ==========================================
// 4. CONTACT INQUIRIES CRUD
// ==========================================
app.post("/api/inquiries", (req, res) => {
  const { user_id, full_name, email, inquiry_type, message } = req.body;
  if (!full_name || !email || !inquiry_type || !message) {
    return res.status(400).json({ error: "All inquiry fields are required." });
  }
  const q = `INSERT INTO inquiries (user_id, full_name, email, inquiry_type, message)
             VALUES (?, ?, ?, ?, ?)`;
  db.query(
    q,
    [
      user_id || null,
      full_name.trim(),
      email.trim(),
      inquiry_type,
      message.trim(),
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res
        .status(201)
        .json({ id: result.insertId, message: "Inquiry submitted!" });
    },
  );
});

app.get("/api/inquiries", requireAdmin, (req, res) => {
  db.query("SELECT * FROM inquiries ORDER BY created_at DESC", (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(data);
  });
});

app.put("/api/inquiries/:id/status", requireAdmin, (req, res) => {
  db.query(
    "UPDATE inquiries SET status = ? WHERE id = ?",
    [req.body.status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Inquiry status updated." });
    },
  );
});

app.delete("/api/inquiries/:id", requireAdmin, (req, res) => {
  db.query("DELETE FROM inquiries WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Inquiry deleted." });
  });
});

// ==========================================
// 5. USERS MANAGEMENT (Admin RBAC)
// ==========================================
app.get("/api/users", requireAdmin, (req, res) => {
  db.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC",
    (err, data) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(data);
    },
  );
});

app.put("/api/users/:id/role", requireAdmin, (req, res) => {
  db.query(
    "UPDATE users SET role = ? WHERE id = ?",
    [req.body.role, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "User role updated." });
    },
  );
});

app.delete("/api/users/:id", requireAdmin, (req, res) => {
  db.query("DELETE FROM users WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User deleted." });
  });
});

// ==========================================
// 6. EXISTING AI ADVISOR ROUTE (Preserved)
// ==========================================
app.post("/api/ai-advisor", async (req, res) => {
  console.log("Incoming AI Advisor prompt:", req.body.prompt);
  try {
    const { prompt } = req.body;
    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    // Load live catalog directly from MySQL instead of a hardcoded string
    const [rows] = await db.promise().query("SELECT * FROM components");
    const liveCatalog = rows
      .map(
        (r) =>
          `${r.category}: ${r.name} ($${r.price}${r.socket ? `, ${r.socket}` : ""}${r.ramType ? `, ${r.ramType}` : ""}${r.wattage ? `, ${r.wattage}W` : ""}${r.maxWattage ? `, ${r.maxWattage}W PSU` : ""})`,
      )
      .join("\n");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: `You are the Digitly TC Hardware & Custom PC AI Advisor.
Users will often enter brief keywords, shorthand, or rough goals (for example: "gaming 1200", "video editing nvidia", "cheap office pc", "ryzen 1440p").
Always interpret any keyword list, budget number, workload, or brand preference as a request to build a complete, 100% socket/RAM/wattage-compatible PC (set type to "build"), selecting parts primarily from the Digitly TC catalog below and filling in sensible defaults for anything not mentioned.
Set badge to "EST. TOTAL: $<total> • <wattage>W PSU" and write a concise summary in notes.
Populate parts with roles: "Processor (CPU)", "Motherboard", "Graphics (GPU)", "Memory (RAM)", "NVMe Storage", and "Power Supply".
Only set type to "qa" if the user explicitly asks a direct hardware question without wanting a build—in that case, set badge to "COMPATIBILITY VERIFIED", put the explanation in answer, and list bullet points in recommendations ({ label, detail }).
Catalog:\n${liveCatalog}`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING, enum: ["build", "qa"] },
            title: { type: Type.STRING },
            badge: { type: Type.STRING },
            notes: { type: Type.STRING },
            answer: { type: Type.STRING },
            parts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  role: { type: Type.STRING },
                  name: { type: Type.STRING },
                },
                required: ["role", "name"],
              },
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  detail: { type: Type.STRING },
                },
                required: ["label", "detail"],
              },
            },
          },
          required: ["type", "title", "badge"],
        },
      },
    });

    console.log("Gemini response received!");
    res.json(JSON.parse(response.text));
  } catch (error) {
    console.error("Gemini API Error:", error.message || error);
    res.status(500).json({
      type: "qa",
      title: "AI Engine Error",
      badge: "SERVER DIAGNOSTIC",
      answer: `Gemini API returned an error: ${error.message || "Unknown error"}`,
      recommendations: [],
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Digitly TC Server running on http://localhost:${PORT}`);
});
