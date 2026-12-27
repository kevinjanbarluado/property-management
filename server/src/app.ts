import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';
import agentsRouter from './routes/agents.js';
import propertiesRouter from './routes/properties.js';
import { StoreError } from './store.js';

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api-docs.json', (_req, res) => {
  res.json(swaggerSpec);
});

app.get('/', (_req, res) => {
  res.json({ message: 'Property Management API', documentation: '/api-docs', openApiSpec: '/api-docs.json' });
});

app.use('/api/agents', agentsRouter);
app.use('/api/properties', propertiesRouter);

// Every error leaves as JSON
const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof StoreError) {
    return res.status(error.status).json({ error: error.message });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }
  console.error(error);
  res.status(500).json({ error: 'Something went wrong on the server' });
};
app.use(handleError);
