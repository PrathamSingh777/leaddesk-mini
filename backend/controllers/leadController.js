import { db, admin } from '../config/firebase.js';

// Simple email regex validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Create a new Lead
 * POST /api/leads
 */
export const createLead = async (req, res) => {
  try {
    const { name, email, budget, message } = req.body;

    // Backend Validation - Do not trust frontend validation
    const errors = {};

    if (!name || typeof name !== 'string') {
      errors.name = 'Name is required.';
    } else if (name.trim().length < 3) {
      errors.name = 'Name must be at least 3 characters.';
    }

    if (!email || typeof email !== 'string') {
      errors.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Invalid email address format.';
    }

    const validBudgets = ['Below 50k', '50k–100k', 'Above 100k'];
    if (!budget) {
      errors.budget = 'Budget range is required.';
    } else if (!validBudgets.includes(budget)) {
      errors.budget = `Budget must be one of: ${validBudgets.join(', ')}`;
    }

    if (!message || typeof message !== 'string') {
      errors.message = 'Message is required.';
    } else if (message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const cleanedName = name.trim();
    const cleanedEmail = email.trim().toLowerCase();
    const cleanedMessage = message.trim();

    // Store in Firestore
    const leadsCollection = db.collection('Leads');
    const docRef = leadsCollection.doc();

    const newLead = {
      id: docRef.id,
      name: cleanedName,
      email: cleanedEmail,
      budget,
      message: cleanedMessage,
      status: 'New',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    await docRef.set(newLead);

    return res.status(201).json({
      success: true,
      message: 'Lead submitted successfully.',
      leadId: docRef.id,
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while saving the lead.',
      error: error.message,
    });
  }
};

/**
 * Get all Leads (Admin only)
 * GET /api/leads
 */
export const getLeads = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      status = 'All',
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    let query = db.collection('Leads');

    // Filter by status if specified and not 'All'
    if (status && status !== 'All') {
      query = query.where('status', '==', status);
    }

    // Fetch the leads matching the status filter (if any)
    const snapshot = await query.get();
    let leadsList = [];

    snapshot.forEach((doc) => {
      const data = doc.data();
      // Format createdAt timestamp to ISO string/Millis for client consumption
      let createdAtMillis = Date.now();
      if (data.createdAt) {
        createdAtMillis = data.createdAt.toDate
          ? data.createdAt.toDate().getTime()
          : data.createdAt;
      }

      leadsList.push({
        ...data,
        createdAt: createdAtMillis,
      });
    });

    // In-memory text search filtering (matches name or email case-insensitively)
    if (search && search.trim() !== '') {
      const searchTerms = search.toLowerCase().trim();
      leadsList = leadsList.filter((lead) => {
        const nameMatch = lead.name ? lead.name.toLowerCase().includes(searchTerms) : false;
        const emailMatch = lead.email ? lead.email.toLowerCase().includes(searchTerms) : false;
        return nameMatch || emailMatch;
      });
    }

    // In-memory sorting (since we might have combined filters or missing composite indices)
    leadsList.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      if (sortBy === 'createdAt') {
        valA = a.createdAt || 0;
        valB = b.createdAt || 0;
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    // Pagination
    const totalCount = leadsList.length;
    const totalPages = Math.ceil(totalCount / limitNum);
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedLeads = leadsList.slice(startIndex, startIndex + limitNum);

    return res.status(200).json({
      success: true,
      leads: paginatedLeads,
      pagination: {
        totalCount,
        totalPages,
        currentPage: pageNum,
        limit: limitNum,
      },
    });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching leads.',
      error: error.message,
    });
  }
};

/**
 * Update Lead Status (Admin only)
 * PATCH /api/leads/:id/status
 */
export const updateLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['New', 'Contacted', 'Closed'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Status must be one of: ${validStatuses.join(', ')}`,
      });
    }

    const docRef = db.collection('Leads').doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }

    // Update status in Firestore immediately
    await docRef.update({
      status,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return res.status(200).json({
      success: true,
      message: `Lead status updated to ${status} successfully.`,
      lead: {
        id,
        status,
      },
    });
  } catch (error) {
    console.error('Error updating lead status:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while updating the lead status.',
      error: error.message,
    });
  }
};
