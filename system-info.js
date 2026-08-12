const os = require('os');

console.log('--- THÔNG TIN HỆ THỐNG ---');

console.log(`Tên hệ điều hành (OS Type): ${os.type()}`);

console.log(`Platform: ${os.platform()}`);

const totalRamGB = (os.totalmem() / (1024 ** 3)).toFixed(2);
console.log(`Tổng RAM: ${totalRamGB} GB`);

const freeRamGB = (os.freemem() / (1024 ** 3)).toFixed(2);
console.log(`RAM còn trống: ${freeRamGB} GB`);

const cpuCoresCount = os.cpus().length;
console.log(`Số CPU cores: ${cpuCoresCount}`);

console.log('--------------------------');
