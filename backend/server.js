// // const express = require('express');
// // const cors = require('cors');
// // const multer = require('multer');
// // const OpenAI = require('openai');
// // const nodemailer = require('nodemailer');
// // require('dotenv').config();

// // const app = express();
// // const PORT = process.env.PORT || 5000;

// // // Middleware
// // app.use(cors());
// // app.use(express.json());
// // app.use(express.urlencoded({ extended: true }));

// // // Configure multer for file uploads
// // const upload = multer({ 
// //   storage: multer.memoryStorage(),
// //   limits: {
// //     fileSize: 10 * 1024 * 1024 // 10MB limit
// //   }
// // });

// // // Initialize OpenAI
// // const openai = new OpenAI({
// //   apiKey: process.env.OPENAI_API_KEY
// // });

// // // Email transporter setup
// // const transporter = nodemailer.createTransporter({
// //   service: 'gmail',
// //   auth: {
// //     user: process.env.EMAIL_USER,
// //     pass: process.env.EMAIL_PASS
// //   }
// // });

// // // Test route
// // app.get('/', (req, res) => {
// //   res.json({ message: 'Meeting Notes Summarizer API is running!' });
// // });

// // // Routes
// // app.post('/api/upload-transcript', upload.single('transcript'), (req, res) => {
// //   try {
// //     if (!req.file) {
// //       return res.status(400).json({ error: 'No file uploaded' });
// //     }

// //     const transcript = req.file.buffer.toString('utf-8');
// //     res.json({ transcript });
// //   } catch (error) {
// //     res.status(500).json({ error: 'Error processing file: ' + error.message });
// //   }
// // });

// // app.post('/api/generate-summary', async (req, res) => {
// //   try {
// //     const { transcript, customPrompt } = req.body;

// //     if (!transcript) {
// //       return res.status(400).json({ error: 'Transcript is required' });
// //     }

// //     if (!process.env.OPENAI_API_KEY) {
// //       return res.status(500).json({ error: 'OpenAI API key not configured' });
// //     }

// //     const prompt = customPrompt || "Summarize this meeting transcript in a clear and organized manner, highlighting key points, decisions, and action items.";

// //     const completion = await openai.chat.completions.create({
// //       model: "gpt-3.5-turbo",
// //       messages: [
// //         {
// //           role: "system",
// //           content: "You are an expert meeting summarizer. Provide clear, well-structured summaries based on the given instructions."
// //         },
// //         {
// //           role: "user",
// //           content: `${prompt}\n\nTranscript:\n${transcript}`
// //         }
// //       ],
// //       max_tokens: 2000,
// //       temperature: 0.7
// //     });

// //     const summary = completion.choices[0].message.content;
// //     res.json({ summary });
// //   } catch (error) {
// //     console.error('OpenAI Error:', error);
// //     res.status(500).json({ error: 'Error generating summary: ' + error.message });
// //   }
// // });

// // app.post('/api/send-email', async (req, res) => {
// //   try {
// //     const { recipients, subject, summary } = req.body;

// //     if (!recipients || !recipients.length) {
// //       return res.status(400).json({ error: 'Recipients are required' });
// //     }

// //     if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
// //       return res.status(500).json({ error: 'Email credentials not configured' });
// //     }

// //     const mailOptions = {
// //       from: process.env.EMAIL_USER,
// //       to: recipients.join(', '),
// //       subject: subject || 'Meeting Summary',
// //       html: `
// //         <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
// //           <h2 style="color: #333;">Meeting Summary</h2>
// //           <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px;">
// //             ${summary.replace(/\n/g, '<br>')}
// //           </div>
// //           <p style="color: #666; font-size: 12px; margin-top: 20px;">
// //             This summary was generated using AI Meeting Notes Summarizer
// //           </p>
// //         </div>
// //       `
// //     };

// //     await transporter.sendMail(mailOptions);
// //     res.json({ message: 'Email sent successfully' });
// //   } catch (error) {
// //     console.error('Email Error:', error);
// //     res.status(500).json({ error: 'Error sending email: ' + error.message });
// //   }
// // });

// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// //   console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
// // });

// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const nodemailer = require('nodemailer');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// console.log('🚀 Starting Meeting Notes Summarizer Backend...');

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Configure multer for file uploads
// const upload = multer({ 
//   storage: multer.memoryStorage(),
//   limits: {
//     fileSize: 10 * 1024 * 1024 // 10MB limit
//   }
// });

// // Initialize OpenAI (with error handling)
// let openai = null;
// try {
//   if (process.env.OPENAI_API_KEY) {
//     const OpenAI = require('openai');
//     openai = new OpenAI({
//       apiKey: process.env.OPENAI_API_KEY
//     });
//     console.log('✅ OpenAI initialized successfully');
//   } else {
//     console.log('⚠️  OpenAI API key not found in environment variables');
//   }
// } catch (error) {
//   console.log('❌ Error initializing OpenAI:', error.message);
// }

// // Email transporter setup (with error handling)
// let transporter = null;
// try {
//   if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
//     transporter = nodemailer.createTransporter({
//       service: 'gmail',
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//       }
//     });
//     console.log('✅ Email transporter initialized successfully');
//   } else {
//     console.log('⚠️  Email credentials not found in environment variables');
//   }
// } catch (error) {
//   console.log('❌ Error initializing email transporter:', error.message);
// }

// // Test route
// app.get('/', (req, res) => {
//   res.json({ 
//     message: 'Meeting Notes Summarizer API is running!',
//     status: 'OK',
//     timestamp: new Date().toISOString(),
//     services: {
//       openai: !!openai,
//       email: !!transporter
//     }
//   });
// });

// // Health check route
// app.get('/api/health', (req, res) => {
//   res.json({
//     status: 'healthy',
//     services: {
//       openai: !!openai,
//       email: !!transporter
//     },
//     environment: {
//       nodeVersion: process.version,
//       port: PORT
//     }
//   });
// });

// // Routes
// app.post('/api/upload-transcript', upload.single('transcript'), (req, res) => {
//   try {
//     console.log('📄 File upload request received');
    
//     if (!req.file) {
//       return res.status(400).json({ error: 'No file uploaded' });
//     }

//     const transcript = req.file.buffer.toString('utf-8');
//     console.log('✅ File processed successfully, length:', transcript.length);
    
//     res.json({ transcript });
//   } catch (error) {
//     console.error('❌ File upload error:', error);
//     res.status(500).json({ error: 'Error processing file: ' + error.message });
//   }
// });

// app.post('/api/generate-summary', async (req, res) => {
//   try {
//     console.log('🤖 Summary generation request received');
    
//     const { transcript, customPrompt } = req.body;

//     if (!transcript) {
//       return res.status(400).json({ error: 'Transcript is required' });
//     }

//     if (!openai) {
//       return res.status(500).json({ error: 'OpenAI service not available. Check API key configuration.' });
//     }

//     const prompt = customPrompt || "Summarize this meeting transcript in a clear and organized manner, highlighting key points, decisions, and action items.";

//     console.log('📝 Calling OpenAI API...');
    
//     const completion = await openai.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [
//         {
//           role: "system",
//           content: "You are an expert meeting summarizer. Provide clear, well-structured summaries based on the given instructions."
//         },
//         {
//           role: "user",
//           content: `${prompt}\n\nTranscript:\n${transcript}`
//         }
//       ],
//       max_tokens: 2000,
//       temperature: 0.7
//     });

//     const summary = completion.choices[0].message.content;
//     console.log('✅ Summary generated successfully');
    
//     res.json({ summary });
//   } catch (error) {
//     console.error('❌ OpenAI Error:', error);
//     res.status(500).json({ error: 'Error generating summary: ' + error.message });
//   }
// });

// app.post('/api/send-email', async (req, res) => {
//   try {
//     console.log('📧 Email send request received');
    
//     const { recipients, subject, summary } = req.body;

//     if (!recipients || !recipients.length) {
//       return res.status(400).json({ error: 'Recipients are required' });
//     }

//     if (!transporter) {
//       return res.status(500).json({ error: 'Email service not available. Check email credentials.' });
//     }

//     const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: recipients.join(', '),
//       subject: subject || 'Meeting Summary',
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
//           <h2 style="color: #333;">Meeting Summary</h2>
//           <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px;">
//             ${summary.replace(/\n/g, '<br>')}
//           </div>
//           <p style="color: #666; font-size: 12px; margin-top: 20px;">
//             This summary was generated using AI Meeting Notes Summarizer
//           </p>
//         </div>
//       `
//     };

//     await transporter.sendMail(mailOptions);
//     console.log('✅ Email sent successfully to:', recipients.join(', '));
    
//     res.json({ message: 'Email sent successfully' });
//   } catch (error) {
//     console.error('❌ Email Error:', error);
//     res.status(500).json({ error: 'Error sending email: ' + error.message });
//   }
// });

// // Error handling middleware
// app.use((error, req, res, next) => {
//   console.error('❌ Unhandled error:', error);
//   res.status(500).json({ error: 'Internal server error' });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
//   console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
//   console.log('📋 Services status:');
//   console.log(`   OpenAI: ${openai ? '✅ Ready' : '❌ Not configured'}`);
//   console.log(`   Email: ${transporter ? '✅ Ready' : '❌ Not configured'}`);
// });

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

console.log('🚀 Starting server...');
console.log('Environment check:');
console.log('- OpenAI Key:', process.env.OPENAI_API_KEY ? '✅ Found' : '❌ Missing');
console.log('- Email User:', process.env.EMAIL_USER ? '✅ Found' : '❌ Missing');
console.log('- Email Pass:', process.env.EMAIL_PASS ? '✅ Found' : '❌ Missing');

// Middleware
app.use(cors());
app.use(express.json());

// Root route - TEST THIS FIRST
app.get('/', (req, res) => {
  console.log('📍 Root endpoint accessed');
  res.json({ 
    message: 'Server is working!', 
    timestamp: new Date().toISOString(),
    env_loaded: {
      openai: !!process.env.OPENAI_API_KEY,
      email_user: !!process.env.EMAIL_USER,
      email_pass: !!process.env.EMAIL_PASS
    }
  });
});

// API routes
app.get('/api', (req, res) => {
  console.log('📍 /api endpoint accessed');
  res.json({ message: 'API is working!' });
});

app.get('/api/health', (req, res) => {
  console.log('📍 /api/health endpoint accessed');
  res.json({ 
    status: 'healthy',
    env_variables: {
      openai_key: !!process.env.OPENAI_API_KEY,
      email_user: !!process.env.EMAIL_USER,
      email_pass: !!process.env.EMAIL_PASS
    }
  });
});

// Test route to check environment variables
app.get('/api/test-env', (req, res) => {
  console.log('📍 /api/test-env endpoint accessed');
  res.json({
    message: 'Environment variable test',
    openai_key_length: process.env.OPENAI_API_KEY ? process.env.OPENAI_API_KEY.length : 0,
    email_user: process.env.EMAIL_USER || 'not found',
    email_pass_length: process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 0,
    all_env_vars: Object.keys(process.env).filter(key => 
      key.includes('OPENAI') || key.includes('EMAIL') || key === 'PORT'
    )
  });
});

// Catch-all for debugging
app.use('*', (req, res) => {
  console.log(`📍 Unknown route accessed: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ 
    error: `Route not found: ${req.method} ${req.originalUrl}`,
    available_routes: [
      'GET /',
      'GET /api',
      'GET /api/health',
      'GET /api/test-env'
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Test URLs:`);
  console.log(`   Root: http://localhost:${PORT}`);
  console.log(`   API: http://localhost:${PORT}/api`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
  console.log(`   Env Test: http://localhost:${PORT}/api/test-env`);
});