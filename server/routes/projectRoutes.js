const express = require('express');
const router = express.Router();
const {
  createProject,
  getProjectsByWorkspace,
  getProjectById,
} = require('../controllers/projectController');
const {
  protect,
  authorizeWorkspaceRole,
} = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', authorizeWorkspaceRole('Admin', 'Manager'), createProject);
router.get(
  '/workspace/:workspaceId',
  authorizeWorkspaceRole(),
  getProjectsByWorkspace
);
router.get('/:id', getProjectById);

module.exports = router;
