const express = require('express');
const router = express.Router();
const auth = require('../middlewares/usersOnly');
const {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing
} = require('../controllers/follow');





router.get('/followers', auth, getFollowers);
router.get('/following', auth, getFollowing);

router.post('/:id', auth, followUser);
router.delete('/:userId', auth, unfollowUser);


module.exports = router;
