import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cors());
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '50mb' }));

const JWT_SECRET = process.env.JWT_SECRET || 'change_me';

app.get('/api/health', (_req, res) => res.json({ ok: true, app: 'Flourish API', time: new Date().toISOString() }));

app.post('/api/auth/login', (req, res) => {
  const { email, role } = req.body;
  const token = jwt.sign({ email, role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ ok: true, token, user: { email, role } });
});

app.get('/api/modules', (_req, res) => {
  res.json({ ok: true, modules: ['branches','employees','clients','attendance','payroll','crm','calendar','reports','notifications','credentials'] });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Flourish API running on :${port}`));
