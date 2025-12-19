import createError from 'http-errors';
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';

import adminRouter from './routes/admin.js';
import usersRouter from './routes/users.js';
import connectToMongoDBWithMongoose from './config/dbConfig.js';
import dotenv from "dotenv";
import cors from 'cors'

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();



// ✅ view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(cors({
  origin:'*'
}))
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use("/images", express.static(path.join(process.cwd(), "public/images")));
// ✅ Routes
app.use('/admin', adminRouter);
app.use('/', usersRouter);

// ✅ MongoDB Connection
connectToMongoDBWithMongoose();

// ✅ catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// ✅ error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

// ✅ ES Module export
export default app;
