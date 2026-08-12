function getAverage(scores) {
    if (!scores || scores.length === 0) return 0;
    const sum = scores.reduce((acc, curr) => acc + curr, 0);
    return sum / scores.length;
}

function getRank(average) {
    if (average >= 8.5) return 'Giỏi';
    if (average >= 7.0) return 'Khá';
    if (average >= 5.0) return 'Trung bình';
    return 'Yếu';
}

function printReport(student) {
    const avg = getAverage(student.scores);
    const rank = getRank(avg);
    console.log('--------------------------------');
    console.log(`Học viên: ${student.name}`);
    console.log(`Điểm các môn: ${student.scores.join(', ')}`);
    console.log(`Điểm trung bình: ${avg.toFixed(2)}`);
    console.log(`Xếp loại: ${rank}`);
    console.log('--------------------------------\n');
}

module.exports = {
    getAverage,
    getRank,
    printReport
};
