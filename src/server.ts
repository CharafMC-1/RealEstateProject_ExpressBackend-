// import 'dotenv/config';
// import express from 'express';
// import cookieParser from 'cookie-parser';
// import authRoutes from './routes/auth';
// import customerRoutes from './routes/customers';
// import { errorHandler } from './middlewares/errorHandler';

// if (!process.env.JWT_SECRET) {
//     throw new Error('Set JWT_SECRET in .env');
// }

// const app = express();

// app.use(express.json());
// app.use(cookieParser());
// app.use('/api/auth', authRoutes);
// app.use('/api/customers', customerRoutes);
// app.use((req, res) => {
//     res.status(404).json({ error: 'Route not found' });
// });
// app.use(errorHandler);

// const port = Number(process.env.PORT) || 3000;
// app.listen(port, () => {
//     console.log(`Listening on port ${port}`);
// });
