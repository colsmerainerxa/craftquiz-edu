// Vercel Serverless Function (Node.js Web API)
// Syncs quiz attempts, roster, teacher accounts, and rules via Upstash Redis REST API
// Falls back gracefully when Redis env vars are not configured yet.

const DEFAULT_TEACHERS = [
  { id: 'aan', name: 'Mr. Aan', pin: 'Coding2026' },
  { id: 'rizqi', name: 'Mr. Rizqi', pin: 'Coding2026' },
  { id: 'ghana', name: 'Mr. Ghana', pin: 'Coding2026' }
];

const DEFAULT_STUDENTS = [
  'Liam Anthony Hopff',
  'Elliot Putu Manifold McCabe',
  'Sean Dominico Zheng',
  'Alexander Adrian Rodriguez Charlex',
  'Anak Agung Gde Arkana Darmawangsa Dalem',
  'Amelie Kyla Arianto',
  'Romano Leonardo Ronca',
  'Inez Maia Saraswati Jarvis',
  'Calvin Alvario Saelendra (Yin Hao)',
  'Elsa Mira Zaunbrecher',
  'Fabian Bimasakti Permata',
  'Oscar Philip Riddington',
  'Zacharias Nyoman Taihuttu',
  'Nadine Saffiya Carey C',
  'Camilla Luna Boegh'
];

const DEFAULT_CONFIG = {
  secondsPerQuestion: 30,
  allowHints: true,
  shuffleQuestions: true,
  leaderboardLocked: false,
  leaderboardLockedAt: '',
  leaderboardLockedBy: '',
  frozenLeaderboard: null
};

const KEYS = {
  ATTEMPTS: 'craftquiz:v1:attempts',
  ROSTER: 'craftquiz:v1:roster',
  TEACHERS: 'craftquiz:v1:teachers',
  CONFIG: 'craftquiz:v1:config',
  CHECKPOINTS: 'craftquiz:v1:checkpoints'
};

function getRedisCreds() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

async function redisCmd(creds, commandParts) {
  const res = await fetch(creds.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(commandParts)
  });
  if (!res.ok) {
    throw new Error(`Upstash HTTP ${res.status}`);
  }
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

async function getJson(creds, key, fallback) {
  const raw = await redisCmd(creds, ['GET', key]);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error('JSON parse error for key', key, err);
    return fallback;
  }
}

async function setJson(creds, key, value) {
  await redisCmd(creds, ['SET', key, JSON.stringify(value)]);
}

async function verifyTeacher(creds, teacherId, password) {
  const teachers = await getJson(creds, KEYS.TEACHERS, DEFAULT_TEACHERS);
  const found = teachers.find((t) => t.id === teacherId);
  if (!found || found.pin !== String(password || '').trim()) {
    return { ok: false, teachers };
  }
  return { ok: true, teacher: found, teachers };
}

export async function GET(request) {
  const creds = getRedisCreds();
  if (!creds) {
    return Response.json({ cloudEnabled: false });
  }

  try {
    const url = new URL(request.url);
    const studentName = (url.searchParams.get('student') || '').trim();

    const [roster, teachers, adminConfig, attempts, checkpoints] = await Promise.all([
      getJson(creds, KEYS.ROSTER, DEFAULT_STUDENTS),
      getJson(creds, KEYS.TEACHERS, DEFAULT_TEACHERS),
      getJson(creds, KEYS.CONFIG, DEFAULT_CONFIG),
      getJson(creds, KEYS.ATTEMPTS, []),
      getJson(creds, KEYS.CHECKPOINTS, {})
    ]);

    const teachersPublic = teachers.map(({ id, name }) => ({ id, name }));
    const studentAttempts = studentName
      ? attempts.filter((a) => a.name === studentName).slice(0, 20)
      : [];
    const studentCheckpoint = studentName && checkpoints && checkpoints[studentName]
      ? checkpoints[studentName]
      : null;
    const leaderboard = attempts.map((a) => ({
      name: a.name,
      score: a.score,
      accuracy: a.accuracy,
      correctCount: a.correctCount,
      total: a.total,
      date: a.date
    }));

    return Response.json({
      cloudEnabled: true,
      roster,
      teachers: teachersPublic,
      adminConfig,
      studentAttempts,
      studentCheckpoint,
      leaderboard
    });
  } catch (err) {
    console.error('GET /api/quiz-data error:', err);
    return Response.json({ cloudEnabled: false, error: 'Failed to load cloud data' }, { status: 500 });
  }
}

export async function POST(request) {
  const creds = getRedisCreds();
  if (!creds) {
    return Response.json({ cloudEnabled: false });
  }

  try {
    const body = await request.json();
    const { action } = body || {};

    if (action === 'submitScore') {
      const adminConfig = await getJson(creds, KEYS.CONFIG, DEFAULT_CONFIG);
      if (adminConfig && adminConfig.leaderboardLocked) {
        return Response.json({ ok: false, locked: true, error: 'Leaderboard is locked by teacher' }, { status: 403 });
      }
      const entry = body.entry;
      if (!entry || !entry.name || typeof entry.score !== 'number') {
        return Response.json({ ok: false, error: 'Invalid score entry' }, { status: 400 });
      }
      const attempts = await getJson(creds, KEYS.ATTEMPTS, []);
      attempts.unshift(entry);
      const trimmed = attempts.slice(0, 500);
      await setJson(creds, KEYS.ATTEMPTS, trimmed);
      return Response.json({ ok: true, cloudEnabled: true });
    }

    if (action === 'saveCheckpoint') {
      const adminConfig = await getJson(creds, KEYS.CONFIG, DEFAULT_CONFIG);
      if (adminConfig && adminConfig.leaderboardLocked) {
        return Response.json({ ok: false, locked: true, error: 'Leaderboard is locked by teacher' }, { status: 403 });
      }
      const studentName = String(body.studentName || '').trim();
      const checkpoint = body.checkpoint;
      if (!studentName || !checkpoint || typeof checkpoint !== 'object') {
        return Response.json({ ok: false, error: 'Invalid checkpoint payload' }, { status: 400 });
      }
      const checkpoints = await getJson(creds, KEYS.CHECKPOINTS, {});
      checkpoints[studentName] = checkpoint;
      await setJson(creds, KEYS.CHECKPOINTS, checkpoints);
      return Response.json({ ok: true, cloudEnabled: true });
    }

    if (action === 'adminLogin') {
      const check = await verifyTeacher(creds, body.teacherId, body.password);
      if (!check.ok) {
        return Response.json({ ok: false, error: 'Invalid credentials' }, { status: 401 });
      }
      const [attempts, roster, adminConfig, checkpoints] = await Promise.all([
        getJson(creds, KEYS.ATTEMPTS, []),
        getJson(creds, KEYS.ROSTER, DEFAULT_STUDENTS),
        getJson(creds, KEYS.CONFIG, DEFAULT_CONFIG),
        getJson(creds, KEYS.CHECKPOINTS, {})
      ]);
      return Response.json({
        ok: true,
        cloudEnabled: true,
        teacher: { id: check.teacher.id, name: check.teacher.name },
        attempts,
        roster,
        adminConfig,
        checkpoints
      });
    }

    if (action === 'adminAction') {
      const check = await verifyTeacher(creds, body.teacherId, body.password);
      if (!check.ok) {
        return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      }

      const { subAction, payload } = body;

      if (subAction === 'saveRoster' && Array.isArray(payload?.roster)) {
        await setJson(creds, KEYS.ROSTER, payload.roster);
        return Response.json({ ok: true });
      }

      if (subAction === 'saveConfig' && payload?.adminConfig) {
        await setJson(creds, KEYS.CONFIG, payload.adminConfig);
        return Response.json({ ok: true });
      }

      if (subAction === 'changePassword' && typeof payload?.newPassword === 'string' && payload.newPassword.trim().length >= 4) {
        const updatedTeachers = check.teachers.map((t) =>
          t.id === check.teacher.id ? { ...t, pin: payload.newPassword.trim() } : t
        );
        await setJson(creds, KEYS.TEACHERS, updatedTeachers);
        return Response.json({ ok: true });
      }

      if (subAction === 'deleteAttempt') {
        const attempts = await getJson(creds, KEYS.ATTEMPTS, []);
        const next = attempts.filter((a, idx) =>
          payload?.id ? a.id !== payload.id : idx !== payload?.index
        );
        await setJson(creds, KEYS.ATTEMPTS, next);
        return Response.json({ ok: true, attempts: next });
      }

      if (subAction === 'clearScores') {
        await Promise.all([
          setJson(creds, KEYS.ATTEMPTS, []),
          setJson(creds, KEYS.CHECKPOINTS, {})
        ]);
        return Response.json({ ok: true, attempts: [], checkpoints: {} });
      }

      return Response.json({ ok: false, error: 'Unknown admin subAction' }, { status: 400 });
    }

    return Response.json({ ok: false, error: 'Unknown action' }, { status: 400 });
  } catch (err) {
    console.error('POST /api/quiz-data error:', err);
    return Response.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
