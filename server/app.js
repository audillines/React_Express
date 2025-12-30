    import express from 'express';
    import cors from 'cors';
    import dotenv from 'dotenv';
    import path from 'path';
    import cookieParser from 'cookie-parser';
   

    // Initialize app
    const app = express();


    // Setto
    const __dirname = path.resolve();
    console.log(__dirname);

    //view engine setup
    app.set('views', path.join(__dirname, 'views'));
    app.set('view engine', 'ejs');

    // Load environment variables
    dotenv.config({ path: '.env' });

    // Middleware
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: false }));
    app.use(cookieParser());
    app.use('/styles',express.static(path.join(__dirname, '/res/styles')));

    //Routes
    import router from './routes/mainroutes.js';
    app.use('/', router);


    //Listening to port
    console.log(__dirname);
    const PORT = process.env.serverport || 3001;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

