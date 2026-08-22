const { Op } = require('sequelize');
const Application = require('../models/Application');

const formatApplication = (app) => {
  if (!app) return null;
  const json = app.toJSON ? app.toJSON() : app;
  json._id = json.id;
  return json;
};

// @desc    Get all job applications for logged-in user with search & filters
// @route   GET /api/applications
// @access  Private
const getApplications = async (req, res, next) => {
  try {
    const { search, status, jobType, dateFilter, startDate, endDate } = req.query;

    const whereClause = { userId: req.user.id };

    // Dynamic Live Search (Company, Job Role, Location)
    if (search && search.trim() !== '') {
      const searchPattern = `%${search.trim()}%`;
      whereClause[Op.or] = [
        { companyName: { [Op.like]: searchPattern } },
        { jobRole: { [Op.like]: searchPattern } },
        { location: { [Op.like]: searchPattern } }
      ];
    }

    // Status Filter
    if (status && status !== 'All') {
      whereClause.status = status;
    }

    // Job Type Filter
    if (jobType && jobType !== 'All') {
      whereClause.jobType = jobType;
    }

    // Date Filter
    if (dateFilter && dateFilter !== 'All') {
      const now = new Date();
      let dateFrom;

      if (dateFilter === 'Today') {
        dateFrom = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        whereClause.applicationDate = { [Op.gte]: dateFrom };
      } else if (dateFilter === 'This Week') {
        const firstDayOfWeek = now.getDate() - now.getDay();
        dateFrom = new Date(now.setDate(firstDayOfWeek));
        dateFrom.setHours(0, 0, 0, 0);
        whereClause.applicationDate = { [Op.gte]: dateFrom };
      } else if (dateFilter === 'This Month') {
        dateFrom = new Date(now.getFullYear(), now.getMonth(), 1);
        whereClause.applicationDate = { [Op.gte]: dateFrom };
      } else if (dateFilter === 'Custom' && startDate && endDate) {
        whereClause.applicationDate = {
          [Op.gte]: new Date(startDate),
          [Op.lte]: new Date(new Date(endDate).setHours(23, 59, 59, 999))
        };
      }
    }

    const applications = await Application.findAll({
      where: whereClause,
      order: [
        ['applicationDate', 'DESC'],
        ['createdAt', 'DESC']
      ]
    });

    res.json(applications.map(formatApplication));
  } catch (error) {
    next(error);
  }
};

// @desc    Get single application by ID
// @route   GET /api/applications/:id
// @access  Private
const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!application) {
      res.status(404);
      throw new Error('Application not found');
    }

    res.json(formatApplication(application));
  } catch (error) {
    next(error);
  }
};

// @desc    Create new job application
// @route   POST /api/applications
// @access  Private
const createApplication = async (req, res, next) => {
  try {
    const {
      companyName,
      jobRole,
      location,
      jobType,
      jobUrl,
      applicationDate,
      status,
      interviewDate,
      salary,
      notes
    } = req.body;

    if (!companyName || !jobRole) {
      res.status(400);
      throw new Error('Company name and job role are required');
    }

    const application = await Application.create({
      userId: req.user.id,
      companyName,
      jobRole,
      location: location || 'Remote',
      jobType: jobType || 'Full Time',
      jobUrl: jobUrl || '',
      applicationDate: applicationDate ? new Date(applicationDate) : new Date(),
      status: status || 'Applied',
      interviewDate: interviewDate ? new Date(interviewDate) : null,
      salary: salary || '',
      notes: notes || ''
    });

    res.status(201).json(formatApplication(application));
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing application
// @route   PUT /api/applications/:id
// @access  Private
const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!application) {
      res.status(404);
      throw new Error('Application not found');
    }

    const {
      companyName,
      jobRole,
      location,
      jobType,
      jobUrl,
      applicationDate,
      status,
      interviewDate,
      salary,
      notes
    } = req.body;

    if (companyName) application.companyName = companyName;
    if (jobRole) application.jobRole = jobRole;
    if (location !== undefined) application.location = location;
    if (jobType) application.jobType = jobType;
    if (jobUrl !== undefined) application.jobUrl = jobUrl;
    if (applicationDate) application.applicationDate = new Date(applicationDate);
    if (status) application.status = status;
    application.interviewDate = interviewDate ? new Date(interviewDate) : null;
    if (salary !== undefined) application.salary = salary;
    if (notes !== undefined) application.notes = notes;

    await application.save();

    res.json(formatApplication(application));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an application
// @route   DELETE /api/applications/:id
// @access  Private
const deleteApplication = async (req, res, next) => {
  try {
    const deletedCount = await Application.destroy({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!deletedCount) {
      res.status(404);
      throw new Error('Application not found');
    }

    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication
};
