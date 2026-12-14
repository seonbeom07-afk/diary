const mongoose = require('mongoose');
require('dotenv').config();

let connecting; // 한 번 연결하면 재사용

const connectDB = () => {
	if (!connecting) {
		connecting = mongoose.connect(process.env.DB_CONNECT).catch((error) => {
			connecting = null; // 실패하면 다음 요청에서 다시 시도
			throw error;
		});
	}
	return connecting;
};

// 내 컴퓨터에서는 공용 DNS로 DB 주소를 찾기
if (!process.env.VERCEL) require('dns').setServers(['8.8.8.8', '1.1.1.1']);

module.exports = connectDB;
