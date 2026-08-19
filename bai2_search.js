const http = require('http');
const url = require('url');
const querystring = require('querystring');

const port = 3000;

const server = http.createServer((req, res) => {
  // Parse URL để lấy phần query
  const parsedUrl = url.parse(req.url);
  
  if (parsedUrl.pathname === '/search') {
    // Dùng querystring.parse() để phân tích query string
    const query = querystring.parse(parsedUrl.query);
    
    // Lấy keyword và page, nếu page không có thì mặc định là 1
    const keyword = query.keyword;
    const page = query.page || 1;
    
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    
    if (keyword) {
      res.end(`
        <h1>Kết quả tìm kiếm</h1>
        <ul>
          <li>Keyword: <b>${keyword}</b></li>
          <li>Page: <b>${page}</b></li>
        </ul>
      `);
    } else {
      res.end('<h1>Vui lòng nhập keyword tìm kiếm!</h1>');
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
  console.log('Thử truy cập: http://localhost:3000/search?keyword=nodejs&page=1');
});
