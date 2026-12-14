const express = require('express');
const router = express.Router();
const c = require('../controllers/diaryController');

router.route('/').get(c.getDiaries).post(c.createDiary);
router.get('/new', c.newDiaryForm);
router.get('/:id/edit', c.editDiaryForm);
router.route('/:id').put(c.updateDiary).delete(c.deleteDiary);

module.exports = router;
