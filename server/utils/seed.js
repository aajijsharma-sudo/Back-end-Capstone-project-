require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Workspace = require('../models/Workspace');
const Project = require('../models/Project');
const Task = require('../models/Task');

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Workspace.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});

    const manager = await User.create({
      name: 'Ajij Sharma',
      email: 'manager@taskflow.demo',
      password: 'Demo@1234',
    });

    const member = await User.create({
      name: 'Rohan Verma',
      email: 'member@taskflow.demo',
      password: 'Demo@1234',
    });

    const workspace = await Workspace.create({
      name: 'Engineering Core Team',
      description: 'Main workspace for full-stack product development',
      inviteCode: 'TASK2026',
      owner: manager._id,
      members: [
        { user: manager._id, role: 'Admin' },
        { user: member._id, role: 'Member' },
      ],
    });

    const project = await Project.create({
      workspace: workspace._id,
      name: 'TaskFlow MVP Release',
      description: 'Core Kanban board, authentication, and REST API endpoints',
      status: 'Active',
      createdBy: manager._id,
    });

    await Task.insertMany([
      {
        project: project._id,
        title: 'Design MongoDB Schemas & Relationships',
        description: 'Define User, Workspace, Project, Task, and Comment models',
        status: 'Done',
        priority: 'High',
        assignee: manager._id,
        createdBy: manager._id,
      },
      {
        project: project._id,
        title: 'Implement JWT Authentication & RBAC',
        description: 'Secure routes with Bearer tokens and role checks',
        status: 'Review',
        priority: 'High',
        assignee: manager._id,
        createdBy: manager._id,
      },
      {
        project: project._id,
        title: 'Build Interactive Kanban Board UI',
        description: 'Create 4 status columns with instant status transitions',
        status: 'In Progress',
        priority: 'Medium',
        assignee: member._id,
        createdBy: manager._id,
      },
      {
        project: project._id,
        title: 'Write API Integration Tests',
        description: 'Test CRUD endpoints using Postman',
        status: 'To Do',
        priority: 'Low',
        assignee: member._id,
        createdBy: manager._id,
      },
    ]);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
