const { Op } = require('sequelize');
const Application = require('../models/Application');

const formatApplication = (app) => {
  if (!app) return null;
  const json = app.toJSON ? app.toJSON() : app;
  json._id = json.id;
  return json;
};

// @desc    Get dashboard statistics, rates, and chart data
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Get all user applications
    const applications = await Application.findAll({ where: { userId } });

    const total = applications.length;
    const applied = applications.filter((app) => app.status === 'Applied').length;
    const test = applications.filter((app) => app.status === 'Test').length;
    const interview = applications.filter((app) => app.status === 'Interview').length;
    const selected = applications.filter((app) => app.status === 'Selected').length;
    const rejected = applications.filter((app) => app.status === 'Rejected').length;

    // Calculate rates (%)
    const interviewRate = total > 0 ? ((interview / total) * 100).toFixed(1) : 0;
    const selectionRate = total > 0 ? ((selected / total) * 100).toFixed(1) : 0;
    const rejectionRate = total > 0 ? ((rejected / total) * 100).toFixed(1) : 0;

    // Applications submitted this month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const applicationsThisMonth = applications.filter(
      (app) => new Date(app.applicationDate) >= startOfMonth
    ).length;

    // Status breakdown for Pie/Donut Chart
    const statusData = [
      { name: 'Applied', value: applied, color: '#3b82f6' },
      { name: 'Test', value: test, color: '#8b5cf6' },
      { name: 'Interview', value: interview, color: '#f59e0b' },
      { name: 'Selected', value: selected, color: '#10b981' },
      { name: 'Rejected', value: rejected, color: '#ef4444' }
    ];

    // Applications over time (Monthly) for Line Chart
    const monthlyMap = {};
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString('default', { month: 'short', year: '2-digit' });
      monthlyMap[label] = 0;
    }

    applications.forEach((app) => {
      const date = new Date(app.applicationDate);
      const label = date.toLocaleString('default', { month: 'short', year: '2-digit' });
      if (monthlyMap[label] !== undefined) {
        monthlyMap[label]++;
      }
    });

    const applicationsOverTime = Object.keys(monthlyMap).map((key) => ({
      month: key,
      applications: monthlyMap[key]
    }));

    // Job Type breakdown for Bar Chart
    const fullTime = applications.filter((app) => app.jobType === 'Full Time').length;
    const internship = applications.filter((app) => app.jobType === 'Internship').length;
    const partTime = applications.filter((app) => app.jobType === 'Part Time').length;
    const contract = applications.filter((app) => app.jobType === 'Contract').length;

    const jobTypeData = [
      { name: 'Full Time', count: fullTime },
      { name: 'Internship', count: internship },
      { name: 'Part Time', count: partTime },
      { name: 'Contract', count: contract }
    ];

    res.json({
      counts: {
        total,
        applied,
        test,
        interview,
        selected,
        rejected
      },
      rates: {
        interviewRate: parseFloat(interviewRate),
        selectionRate: parseFloat(selectionRate),
        rejectionRate: parseFloat(rejectionRate),
        applicationsThisMonth
      },
      charts: {
        statusData,
        applicationsOverTime,
        jobTypeData
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recent applications (latest 5 to 10)
// @route   GET /api/dashboard/recent
// @access  Private
const getRecentApplications = async (req, res, next) => {
  try {
    const recent = await Application.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
      limit: 8
    });

    res.json(recent.map(formatApplication));
  } catch (error) {
    next(error);
  }
};

// @desc    Get upcoming and today's interviews with days remaining calculation
// @route   GET /api/dashboard/interviews
// @access  Private
const getInterviews = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const allInterviews = await Application.findAll({
      where: {
        userId: req.user.id,
        interviewDate: { [Op.ne]: null }
      },
      order: [['interviewDate', 'ASC']]
    });

    const todaysInterviews = [];
    const upcomingInterviews = [];

    allInterviews.forEach((app) => {
      const interviewDate = new Date(app.interviewDate);
      const interviewDateStart = new Date(interviewDate);
      interviewDateStart.setHours(0, 0, 0, 0);

      const diffTime = interviewDateStart.getTime() - today.getTime();
      const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      const formattedItem = {
        _id: app.id,
        id: app.id,
        companyName: app.companyName,
        jobRole: app.jobRole,
        location: app.location,
        status: app.status,
        interviewDate: app.interviewDate,
        formattedDate: interviewDate.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }),
        formattedTime: interviewDate.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        daysRemaining
      };

      if (daysRemaining === 0) {
        todaysInterviews.push(formattedItem);
      } else if (daysRemaining > 0) {
        upcomingInterviews.push(formattedItem);
      }
    });

    res.json({
      todaysInterviews,
      upcomingInterviews
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getRecentApplications,
  getInterviews
};
