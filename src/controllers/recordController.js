const db = require("../config/db");


exports.createRecord = (req, res) => {
  try {
    const { amount, type, category, record_date, notes } = req.body;

    const query = `
      INSERT INTO financial_records (amount, type, category, record_date, notes, created_by)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
      query,
      [amount, type, category, record_date, notes, req.user.id],
      (err, result) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "Failed to create financial record",
            error: err.message
          });
        }

        res.status(201).json({
          success: true,
          message: "Financial record created successfully",
          recordId: result.insertId
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while creating record",
      error: error.message
    });
  }
};


exports.getAllRecords = (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    let query = "SELECT * FROM financial_records WHERE 1=1";
    const values = [];

    if (type) {
      query += " AND type = ?";
      values.push(type);
    }

    if (category) {
      query += " AND category = ?";
      values.push(category);
    }

    if (startDate && endDate) {
      query += " AND record_date BETWEEN ? AND ?";
      values.push(startDate, endDate);
    }

    query += " ORDER BY record_date DESC";

    db.query(query, values, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to fetch records",
          error: err.message
        });
      }

      res.status(200).json({
        success: true,
        count: results.length,
        records: results
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching records",
      error: error.message
    });
  }
};


exports.getSingleRecord = (req, res) => {
  try {
    const { id } = req.params;

    const query = "SELECT * FROM financial_records WHERE id = ?";

    db.query(query, [id], (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to fetch record",
          error: err.message
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Record not found"
        });
      }

      res.status(200).json({
        success: true,
        record: results[0]
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching record",
      error: error.message
    });
  }
};


exports.updateRecord = (req, res) => {
  try {
    const { id } = req.params;
    const { amount, type, category, record_date, notes } = req.body;

    const query = `
      UPDATE financial_records
      SET amount = ?, type = ?, category = ?, record_date = ?, notes = ?
      WHERE id = ?
    `;

    db.query(query, [amount, type, category, record_date, notes, id], (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to update record",
          error: err.message
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Record not found"
        });
      }

      res.status(200).json({
        success: true,
        message: "Record updated successfully"
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while updating record",
      error: error.message
    });
  }
};


exports.deleteRecord = (req, res) => {
  try {
    const { id } = req.params;

    const query = "DELETE FROM financial_records WHERE id = ?";

    db.query(query, [id], (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to delete record",
          error: err.message
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Record not found"
        });
      }

      res.status(200).json({
        success: true,
        message: "Record deleted successfully"
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while deleting record",
      error: error.message
    });
  }
};