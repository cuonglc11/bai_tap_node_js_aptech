# bai_tap_node_js_aptech

## Backend API Library
- API chạy ở port: 3000 (cấu hình trong file .env)
- Nếu k có .env thì chạy port 3000 luôn

## ReactJS frontend kết nối
Frontend sẽ dùng fetch hoặc axios gọi vào mấy link này:
- GET `/books` : hiển thị tất cả sách lên table
- GET `/books/:id` : lấy 1 cuốn sách ra xem chi tiết
- GET `/books/category/:category` : tìm sách theo thể loại
- POST `/books` : lưu sách mới
- PUT `/books/:id` : sửa thông tin sách
- DELETE `/books/:id` : bấm nút xóa là gọi cái này

## Cấu trúc JSON của Book
```json
{
  "_id": "64abcd1234567890",
  "title": "Tôi thấy hoa vàng trên cỏ xanh",
  "author": "Nguyễn Nhật Ánh",
  "category": "Truyện dài",
  "price": 100000,
  "__v": 0
}
```

## Các màn hình bên frontend dự tính làm
- Màn hình 1: Danh sách sách (bảng, có nút xóa, nút sửa)
- Màn hình 2: Thêm sách mới (form điền tên, tác giả, giá...)
- Màn hình 3: Sửa sách (form giống thêm nhưng hiện sẵn data cũ)
- Màn hình 4: Lọc sách theo category (có ô search nhập category vô)
