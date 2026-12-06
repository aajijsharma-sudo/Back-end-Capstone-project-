const express = require('express');
const router = express.Router();
const {
  createWorkspace,
  getWorkspaces,
  joinWorkspace,
} = require('../controllers/workspaceController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', createWorkspace);
router.get('/', getWorkspaces);
router.post('/join', joinWorkspace);

module.exports = router;
