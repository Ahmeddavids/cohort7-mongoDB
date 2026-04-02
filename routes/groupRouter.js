const { createGroup, getGroupById } = require('../controllers/groupController');
const { authenticate } = require('../middlewares/authentication');

const router = require('express').Router();

router.post('/create-group', authenticate, createGroup);

router.get('/group/:id', authenticate, getGroupById);

module.exports = router

// .populate('groupOwnerId', 'fullName email').populate('groupMembersId', 'fullName email');