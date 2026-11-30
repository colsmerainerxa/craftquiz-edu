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
      id: a.id,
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
      const alreadyExists = entry.id && attempts.some((a) => a && a.id === entry.id);
      if (!alreadyExists) {
        attempts.unshift(entry);
        const trimmed = attempts.slice(0, 500);
        await setJson(creds, KEYS.ATTEMPTS, trimmed);
      }
      return Response.json({ ok: true, cloudEnabled: true });
    }

    if (action === 'syncLocalProgress') {
      const adminConfig = await getJson(creds, KEYS.CONFIG, DEFAULT_CONFIG);
      if (adminConfig && adminConfig.leaderboardLocked) {
        return Response.json({ ok: false, locked: true, error: 'Leaderboard is locked by teacher' }, { status: 403 });
      }

      const incomingAttempts = Array.isArray(body.attempts) ? body.attempts.slice(0, 100) : [];
      const incomingCheckpoints = body.checkpoints && typeof body.checkpoints === 'object' ? body.checkpoints : {};

      const [serverAttempts, serverCheckpoints] = await Promise.all([
        getJson(creds, KEYS.ATTEMPTS, []),
        getJson(creds, KEYS.CHECKPOINTS, {})
      ]);

      const attemptSig = (a) => `${a.name || ''}|${a.score}|${a.correctCount ?? ''}|${a.total ?? ''}|${a.date || ''}`;
      const seenIds = new Set(serverAttempts.filter((a) => a && a.id).map((a) => a.id));
      const seenSigs = new Set(serverAttempts.filter(Boolean).map(attemptSig));

      const addedAttempts = [];
      incomingAttempts.forEach((entry) => {
        if (!entry || !entry.name || typeof entry.score !== 'number') return;
        const sig = attemptSig(entry);
        if ((entry.id && seenIds.has(entry.id)) || seenSigs.has(sig)) return;
        if (entry.id) seenIds.add(entry.id);
        seenSigs.add(sig);
        addedAttempts.push(entry);
      });

      let mergedCheckpointsCount = 0;
      const nextCheckpoints = { ...(serverCheckpoints || {}) };
      Object.keys(incomingCheckpoints).forEach((studentName) => {
        const cleanName = String(studentName || '').trim();
        const localCp = incomingCheckpoints[studentName];
        if (!cleanName || !localCp || typeof localCp !== 'object') return;
        const hasProgress =
          (Array.isArray(localCp.missedIds) && localCp.missedIds.length > 0) ||
          (Array.isArray(localCp.masteredIds) && localCp.masteredIds.length > 0) ||
          Boolean(localCp.inProgress);
        if (!hasProgress) return;

        const existingCp = nextCheckpoints[cleanName];
        const localUpdated = Number(localCp.updatedAt) || 0;
        const serverUpdated = existingCp ? (Number(existingCp.updatedAt) || 0) : -1;
        if (!existingCp || localUpdated > serverUpdated) {
          nextCheckpoints[cleanName] = {
            missedIds: Array.isArray(localCp.missedIds) ? localCp.missedIds : [],
            masteredIds: Array.isArray(localCp.masteredIds) ? localCp.masteredIds : [],
            xpByQuestion: localCp.xpByQuestion && typeof localCp.xpByQuestion === 'object' ? localCp.xpByQuestion : {},
            bestStreak: Number(localCp.bestStreak) || 0,
            inProgress: localCp.inProgress && typeof localCp.inProgress === 'object' ? localCp.inProgress : null,
            updatedAt: localUpdated || Date.now()
          };
          mergedCheckpointsCount += 1;
        }
      });

      const writes = [];
      if (addedAttempts.length > 0) {
        const combined = [...addedAttempts, ...serverAttempts]
          .sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0))
          .slice(0, 500);
        writes.push(setJson(creds, KEYS.ATTEMPTS, combined));
      }
      if (mergedCheckpointsCount > 0) {
        writes.push(setJson(creds, KEYS.CHECKPOINTS, nextCheckpoints));
      }
      if (writes.length > 0) {
        await Promise.all(writes);
      }

      return Response.json({
        ok: true,
        cloudEnabled: true,
        syncedAttempts: addedAttempts.length,
        syncedCheckpoints: mergedCheckpointsCount
      });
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
