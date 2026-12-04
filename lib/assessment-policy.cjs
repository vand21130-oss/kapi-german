// Shared connection, separate server-selected teaching criteria.
const profiles = Object.freeze({
 A1: 'Dùng câu ngắn, mỗi câu một ý, từ quen thuộc và mẫu đã học trong Lektion. Ưu tiên câu chính đơn giản; không tự nâng cấp thành cụm tính từ có biến cách, câu phụ hoặc chuỗi đảo ngữ. Không yêu cầu văn phong B2.',
 A2: 'Dùng câu đơn và liên kết cơ bản cho tình huống thường ngày; chỉ dùng thì và cấu trúc đã học trong Lektion. Chấp nhận đoạn ngắn dễ hiểu; không đòi lập luận hay từ vựng B1/B2.',
 B1: 'Đánh giá khả năng viết/nói thành đoạn liên kết về chủ đề quen thuộc, kể trải nghiệm và giải thích lý do đơn giản. Bản sửa ở B1; không đòi độ tinh tế, lập luận hoặc vốn từ B2.',
 B2: 'Giữ tiêu chí B2 của nhiệm vụ: nội dung, bố cục/liên kết, từ vựng, ngữ pháp và văn phong; bài nói còn xét tương tác khi phù hợp. Bản sửa tự nhiên ở B2, không tự nâng lên C1. Giọng nhẹ nhàng không làm giảm yêu cầu học thuật.'
});
const tone = 'Giọng nhận xét ấm áp, tôn trọng người lớn, dùng bạn/mình; không mỉa mai, không trách móc, không khen chung chung. Ghi nhận điều cụ thể có trong bài trước khi góp ý. Không khẳng định “có tiến bộ” khi không có bài trước để đối chiếu. Nêu ý còn thiếu bằng lời mời bổ sung, không mở đầu bằng danh sách thất bại. Vẫn chỉ rõ lỗi thật và cách sửa; không cho đạt chỉ để động viên.';
function policy(level) {
 if (!Object.hasOwn(profiles,level)) throw new Error('Trình độ chấm không được hỗ trợ.');
 return `TRÌNH ĐỘ ${level}: ${profiles[level]}\n${tone}\nChỉ chữa lỗi thật, giữ ý và dữ kiện người học. Chấp nhận cách diễn đạt đúng tương đương; lỗi nhỏ được nhắc rõ theo tiêu chí của nhiệm vụ.`;
}
module.exports={policy};
