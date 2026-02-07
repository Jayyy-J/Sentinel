const sqlite3 = require('sqlite3').verbose();
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const dbPath = path.resolve(__dirname, 'sentinel.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS mentions (
    id TEXT PRIMARY KEY,
    source TEXT,
    content TEXT,
    sentiment_score REAL,
    sentiment TEXT,
    author TEXT,
    timestamp TEXT,
    tenant_id TEXT,
    is_competitor_mention INTEGER DEFAULT 0,
    competitor_name TEXT
  )`);

  // Seed data if empty
  db.get("SELECT COUNT(*) as count FROM mentions", (err, row) => {
    if (row.count === 0) {
      const stmt = db.prepare(`INSERT INTO mentions (id, source, content, sentiment_score, sentiment, author, timestamp, tenant_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);

      const now = Date.now();
      stmt.run('1', 'Twitter', 'Love the new Sentinel AI dashboard! So intuitive.', 0.9, 'positive', '@johndoe', new Date(now - 1000 * 60 * 30).toISOString(), 'tenant-1');
      stmt.run('2', 'Google', 'The alert system is a bit slow to notify.', 0.4, 'neutral', 'Jane Smith', new Date(now - 1000 * 60 * 120).toISOString(), 'tenant-1');
      stmt.run('3', 'Twitter', 'Terrible customer service. I am switching to the competitor.', 0.1, 'negative', '@angryuser', new Date(now - 1000 * 60 * 15).toISOString(), 'tenant-1');
      stmt.finalize();
    }
  });
});

const dbActions = {
  getMentions: (tenantId, filters = {}) => {
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM mentions WHERE tenant_id = ?";
      const params = [tenantId];

      if (filters.source) {
        query += " AND source = ?";
        params.push(filters.source);
      }
      if (filters.sentiment) {
        query += " AND sentiment = ?";
        params.push(filters.sentiment);
      }

      query += " ORDER BY timestamp DESC";

      db.all(query, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  addMention: (mention) => {
    return new Promise((resolve, reject) => {
      const id = uuidv4();
      const timestamp = mention.timestamp || new Date().toISOString();
      const sentiment = mention.sentiment || (mention.sentiment_score > 0.6 ? 'positive' : mention.sentiment_score < 0.4 ? 'negative' : 'neutral');

      const stmt = db.prepare(`INSERT INTO mentions (id, source, content, sentiment_score, sentiment, author, timestamp, tenant_id, is_competitor_mention, competitor_name) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

      stmt.run(
        id,
        mention.source,
        mention.content,
        mention.sentiment_score,
        sentiment,
        mention.author,
        timestamp,
        mention.tenant_id,
        mention.is_competitor_mention ? 1 : 0,
        mention.competitor_name || null,
        function(err) {
          if (err) reject(err);
          else resolve({ id, ...mention, sentiment, timestamp });
        }
      );
      stmt.finalize();
    });
  },

  getStats: async (tenantId) => {
    const mentions = await dbActions.getMentions(tenantId);
    const total = mentions.length;
    const positive = mentions.filter(m => m.sentiment === 'positive').length;
    const neutral = mentions.filter(m => m.sentiment === 'neutral').length;
    const negative = mentions.filter(m => m.sentiment === 'negative').length;

    const oneHourAgo = new Date(Date.now() - 1000 * 60 * 60).toISOString();
    const recentNegative = mentions.filter(m =>
      m.sentiment === 'negative' && m.timestamp > oneHourAgo
    ).length;
    const recentTotal = mentions.filter(m =>
      m.timestamp > oneHourAgo
    ).length;

    const negativeThresholdExceeded = recentTotal > 0 && (recentNegative / recentTotal) > 0.2;

    return {
      total,
      sentiment: { positive, neutral, negative },
      negativeThresholdExceeded,
      recentNegativeCount: recentNegative
    };
  }
};

module.exports = dbActions;
