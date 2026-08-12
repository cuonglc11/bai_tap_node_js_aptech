const studentModule = require('./student');

const students = [
    {
        name: 'Nguyễn Văn A',
        scores: [8, 9, 7.5, 9.5]
    },
    {
        name: 'Trần Thị B',
        scores: [6, 7, 5.5, 6.5]
    },
    {
        name: 'Lê Hoàng C',
        scores: [4, 5, 3.5, 5]
    }
];

console.log('--- KẾT QUẢ BÁO CÁO HỌC VIÊN ---\n');
students.forEach(student => {
    studentModule.printReport(student);
});
