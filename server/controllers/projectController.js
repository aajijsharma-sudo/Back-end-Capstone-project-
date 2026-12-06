const Project = require('../models/Project');
const Task = require('../models/Task');

exports.createProject = async (req, res) => {
  try {
    const { workspace, name, description, startDate, endDate } = req.body;
    if (!workspace || !name) {
      return res
        .status(400)
        .json({ message: 'Workspace and project name are required' });
    }

    const project = await Project.create({
      workspace,
      name,
      description,
      startDate,
      endDate,
      createdBy: req.user._id,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectsByWorkspace = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const projects = await Project.find({ workspace: workspaceId }).populate(
      'createdBy',
      'name email'
    );
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate(
      'workspace',
      'name members'
    );
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    const tasks = await Task.find({ project: project._id }).populate(
      'assignee',
      'name email'
    );
    res.json({ project, tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
