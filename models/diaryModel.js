const mongoose = require('mongoose');

const diarySchema = new mongoose.Schema({
	title: { type: String, required: true },
	date: { type: String, required: true }, // YYYY-MM-DD
	content: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Diary', diarySchema);
