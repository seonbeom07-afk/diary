const path = require('path');
const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/dbConnect');

const app = express();
const port = process.env.PORT || 3000;

app.engine('ejs', require('ejs').__express); // Vercel 빌드에 ejs가 포함되도록 직접 연결
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public'))); // 로컬용 (Vercel은 public을 자동 제공)
app.use(express.urlencoded({ extended: false }));        // 폼 데이터 -> req.body
app.use(methodOverride('_method'));                      // 폼에서 PUT, DELETE 사용

// 요청을 처리하기 전에 DB 연결 확인
app.use(async (req, res, next) => {
	await connectDB();
	next();
});

app.get('/', (req, res) => res.redirect('/diaries'));
app.use('/diaries', require('./routes/diaryRoutes'));

// 오류 처리
app.use((err, req, res, next) => {
	console.error(err.message);
	const status = err.name === 'CastError' ? 404 : err.name === 'ValidationError' ? 400 : res.statusCode >= 400 ? res.statusCode : 500;
	const message = status === 404 ? '일기를 찾을 수 없습니다.' : status === 400 ? '제목, 날짜, 내용을 모두 입력해 주세요.' : '서버 오류가 발생했습니다.';
	res.status(status).send(`<meta charset="UTF-8"><p>${message}</p><a href="/diaries">목록으로</a>`);
});

if (require.main === module) {
	app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));
}

module.exports = app;
