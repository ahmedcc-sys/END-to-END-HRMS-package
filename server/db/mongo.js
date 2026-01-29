const mongoose = require('mongoose');
const multer = require('multer');
const { GridFsStorage } = require('multer-gridfs-storage');
const Grid = require('gridfs-stream');
require('dotenv').config();

let gfs, gridfsBucket;
let isConnected = false;

// Default URI
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/hrms';

// Create connection (using standard mongoose for event handling)
const conn = mongoose.createConnection(mongoURI);

conn.on('connected', () => {
    console.log('MongoDB: Connected successfully');
    isConnected = true;
    
    // Init stream only when connected
    gridfsBucket = new mongoose.mongo.GridFSBucket(conn.db, {
        bucketName: 'uploads'
    });
    gfs = Grid(conn.db, mongoose.mongo);
    gfs.collection('uploads');
});

conn.on('error', (err) => {
    console.error('MongoDB Connection Error:', err.message);
    isConnected = false;
});

// Storage engine - lazy initialization safe
const storage = new GridFsStorage({
  url: mongoURI,
  file: (req, file) => {
    return new Promise((resolve, reject) => {
      // Fail fast if not connected
      if (!isConnected) {
          return reject(new Error('MongoDB not connected'));
      }
      const filename = `${Date.now()}-${file.originalname}`;
      const fileInfo = {
        filename: filename,
        bucketName: 'uploads'
      };
      resolve(fileInfo);
    });
  }
});

const upload = multer({ storage });

function getBucket() {
    if (!isConnected) return null;
    return gridfsBucket;
}

module.exports = {
    conn,
    upload,
    getBucket
};
