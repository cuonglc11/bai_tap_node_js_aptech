const querystring = require('querystring');

const queryStr = 'name=Lan&course=NodeJS&score=9';

// Parse chuỗi thành object
const parsedObj = querystring.parse(queryStr);

// In ra các thuộc tính
console.log('--- Kết quả Parse ---');
console.log(`Name: ${parsedObj.name}`);
console.log(`Course: ${parsedObj.course}`);
console.log(`Score: ${parsedObj.score}`);

// Tạo object mới
const newObj = {
  name: 'Tuan',
  course: 'React',
  score: 10
};

// Sử dụng stringify() để chuyển object thành query string
const newQueryStr = querystring.stringify(newObj);
console.log('\n--- Kết quả Stringify ---');
console.log(`Query String mới: ${newQueryStr}`);
