const db = require("../config/db");


exports.getDashboardSummary = (req, res) => {
  try {
    const summaryQuery = `
      SELECT
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS totalIncome,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS totalExpense
      FROM financial_records
    `;

    db.query(summaryQuery, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to fetch dashboard summary",
          error: err.message
        });
      }

      const totalIncome = parseFloat(results[0].totalIncome) || 0;
      const totalExpense = parseFloat(results[0].totalExpense) || 0;
      const netBalance = totalIncome - totalExpense;

      res.status(200).json({
        success: true,
        summary: {
          totalIncome,
          totalExpense,
          netBalance
        }
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching dashboard summary",
      error: error.message
    });
  }
};


exports.getCategorySummary = (req, res) => {
  try {
    const query = `
      SELECT category, type, SUM(amount) AS total
      FROM financial_records
      GROUP BY category, type
      ORDER BY total DESC
    `;

    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to fetch category summary",
          error: err.message
        });
      }

      res.status(200).json({
        success: true,
        categorySummary: results
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching category summary",
      error: error.message
    });
  }
};


exports.getMonthlyTrends = (req, res) => {
  try {
    const query = `
      SELECT
        DATE_FORMAT(record_date, '%Y-%m') AS month,
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS income,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS expense
      FROM financial_records
      GROUP BY month
      ORDER BY month ASC
    `;

    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to fetch monthly trends",
          error: err.message
        });
      }

      res.status(200).json({
        success: true,
        monthlyTrends: results
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching monthly trends",
      error: error.message
    });
  }
};


exports.getRecentActivity = (req, res) => {
  try {
    const query = `
      SELECT * FROM financial_records
      ORDER BY created_at DESC
      LIMIT 5
    `;

    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to fetch recent activity",
          error: err.message
        });
      }

      res.status(200).json({
        success: true,
        recentActivity: results
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching recent activity",
      error: error.message
    });
  }
};