const asyncHandler = require('express-async-handler');
const Diary = require('../models/diaryModel');

// 목록 (Read)
const getDiaries = asyncHandler(async (req, res) => {
	const diaries = await Diary.find().sort({ date: -1, createdAt: -1 });
	res.render('index', { diaries });
});

// 쓰기 화면
const newDiaryForm = (req, res) => {
	const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
	res.render('form', { diary: { date: today }, action: '/diaries', heading: '일기 쓰기' });
};

// 저장 (Create)
const createDiary = asyncHandler(async (req, res) => {
	const { title, date, content } = req.body;
	await Diary.create({ title, date, content });
	res.redirect('/diaries');
});

// 수정 화면
const editDiaryForm = asyncHandler(async (req, res) => {
	const diary = await Diary.findById(req.params.id);
	if (!diary) {
		res.status(404);
		throw new Error('Diary not found');
	}
	res.render('form', { diary, action: `/diaries/${diary.id}?_method=PUT`, heading: '일기 수정' });
});

// 수정 (Update)
const updateDiary = asyncHandler(async (req, res) => {
	const { title, date, content } = req.body;
	const diary = await Diary.findByIdAndUpdate(req.params.id, { title, date, content }, { runValidators: true });
	if (!diary) {
		res.status(404);
		throw new Error('Diary not found');
	}
	res.redirect('/diaries');
});

// 삭제 (Delete)
const deleteDiary = asyncHandler(async (req, res) => {
	const diary = await Diary.findByIdAndDelete(req.params.id);
	if (!diary) {
		res.status(404);
		throw new Error('Diary not found');
	}
	res.redirect('/diaries');
});

module.exports = { getDiaries, newDiaryForm, createDiary, editDiaryForm, updateDiary, deleteDiary };
