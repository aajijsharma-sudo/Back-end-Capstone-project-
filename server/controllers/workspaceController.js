const crypto = require('crypto');
const Workspace = require('../models/Workspace');

exports.createWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Workspace name is required' });
    }

    const inviteCode = crypto.randomBytes(4).toString('hex').toUpperCase();

    const workspace = await Workspace.create({
      name,
      description,
      inviteCode,
      owner: req.user._id,
      members: [{ user: req.user._id, role: 'Admin' }],
    });

    res.status(201).json(workspace);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getWorkspaces = async (req, res) => {
  try {
    const workspaces = await Workspace.find({
      'members.user': req.user._id,
    }).populate('members.user', 'name email');

    res.json(workspaces);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.joinWorkspace = async (req, res) => {
  try {
    const { inviteCode } = req.body;
    const workspace = await Workspace.findOne({
      inviteCode: inviteCode?.toUpperCase(),
    });

    if (!workspace) {
      return res.status(404).json({ message: 'Invalid invite code' });
    }

    const alreadyMember = workspace.members.some(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (alreadyMember) {
      return res
        .status(400)
        .json({ message: 'You are already a member of this workspace' });
    }

    workspace.members.push({ user: req.user._id, role: 'Member' });
    await workspace.save();

    res.json(workspace);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
