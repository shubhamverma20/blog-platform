const mongoose = require('mongoose');
require('dotenv').config();

mongoose.set('debug', true);

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000 // 5 seconds timeout to fail fast
})
.then(() => {
  console.log('Successfully connected!');
  process.exit(0);
})
.catch(err => {
  console.error('Connection error:', err);
  process.exit(1);
});
