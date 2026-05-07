const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const complaintsController = require('../controllers/complaintTextController');

// 🔥 MULTER CONFIG
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const name = file.originalname.replace(/\s+/g, '-');
    cb(null, `${timestamp}-${name}`);
  }
});

const upload = multer({ storage });

// ✅ ROUTES
router.get('/', complaintsController.getAllComplaints);
router.get('/stats', complaintsController.getStats);
router.get('/:id', complaintsController.getComplaintById);
router.post('/', upload.single('image'), complaintsController.createComplaint);
router.patch('/:id', complaintsController.updateComplaintStatus);
router.delete('/:id', complaintsController.deleteComplaint);

module.exports = router;