// ข้อ 4: การคำนวณวันสุดท้ายของเดือนและการจัดการปีอธิกสุรทิน (Leap Year) (ง่าย)โจทย์:ให้เขียนฟังก์ชันชื่อ getLastDayOfMonth(year, month) ที่รับค่าตัวเลขแทน ปี (Year) และ เดือน (Month) (โดยที่ $1$ คือมกราคม และ $12$ คือธันวาคม) และ Return เป็นจำนวนวันสุดท้ายของเดือนนั้น ๆ (เช่น 31, 30, 29, หรือ 28)ข้อกำหนด:ฟังก์ชันต้องสามารถจัดการกับปีอธิกสุรทิน (Leap Year) ได้อย่างถูกต้อง (เดือนกุมภาพันธ์มี 29 วัน)Leap Year Rule: ปีอธิกสุรทินเกิดขึ้นทุก ๆ 4 ปี ยกเว้นปีที่หารด้วย 100 ลงตัว แต่ไม่หารด้วย 400 ลงตัว
function getLastDayOfMonth(year, month) {
    // JavaScript Date Object: เดือนเริ่มจาก 0 (ม.ค.=0, ธ.ค.=11)
    // การสร้าง Date ด้วย (year, month, 0) จะเป็นการเลื่อนไปที่ 'วันสุดท้าย' ของเดือนก่อนหน้า
    // ตัวอย่าง: new Date(2025, 4, 0) จะหมายถึง วันที่ 0 ของเดือน 5 (พ.ค.) ซึ่งคือวันสุดท้ายของเดือน 4 (เม.ย.)
    
    // month ในโจทย์คือ 1-12, ดังนั้นต้องใช้ month ตัวเดิม (ไม่ได้ลด 1) เพื่อให้ JavaScript นับไปเดือนถัดไป (month + 1)
    // แล้วใช้วันที่ 0 เพื่อย้อนกลับมายังวันสุดท้ายของเดือนที่เราต้องการ (month)
    
    // ตัวอย่าง: หาเดือน กุมภาพันธ์ (2) ปี 2024
    // new Date(2024, 2, 0) จะสร้างวันที่ 0 ของเดือนมีนาคม (Index 2) ปี 2024
    // ซึ่งผลลัพธ์คือ วันที่ 29 กุมภาพันธ์ 2024
    const date = new Date(year, month, 0); 
    
    // getDay() จะได้ค่าวันที่ (1-31)
    return date.getDate();
}

console.log("--- ข้อ 4 ผลลัพธ์ (วันสุดท้ายของเดือน) ---");
console.log(`2024, 2 (ก.พ.): ${getLastDayOfMonth(2024, 2)}`); // 29 (Leap Year)
console.log(`2023, 2 (ก.พ.): ${getLastDayOfMonth(2023, 2)}`); // 28
console.log(`2000, 2 (ก.พ.): ${getLastDayOfMonth(2000, 2)}`); // 29 (หาร 400 ลงตัว)
console.log(`1900, 2 (ก.พ.): ${getLastDayOfMonth(1900, 2)}`); // 28 (หาร 100 ลงตัว แต่ไม่หาร 400)
console.log(`2025, 4 (เม.ย.): ${getLastDayOfMonth(2025, 4)}`); // 30
// ได้เลยครับ! ต่อไปนี้คือโจทย์ Datetime อีก 3 ข้อ เน้นที่การใช้งานฟังก์ชันขั้นสูงและการจัดการชุดข้อมูลที่เกี่ยวข้องกับเวลาครับ⏳ โจทย์ฝึกฝนการจัดการ Datetime ชุดที่ 2 (3 ข้อ)ข้อ 4: การคำนวณวันสุดท้ายของเดือนและการจัดการปีอธิกสุรทิน (Leap Year) (ง่าย)โจทย์:ให้เขียนฟังก์ชันชื่อ getLastDayOfMonth(year, month) ที่รับค่าตัวเลขแทน ปี (Year) และ เดือน (Month) (โดยที่ $1$ คือมกราคม และ $12$ คือธันวาคม) และ Return เป็นจำนวนวันสุดท้ายของเดือนนั้น ๆ (เช่น 31, 30, 29, หรือ 28)ข้อกำหนด:ฟังก์ชันต้องสามารถจัดการกับปีอธิกสุรทิน (Leap Year) ได้อย่างถูกต้อง (เดือนกุมภาพันธ์มี 29 วัน)Leap Year Rule: ปีอธิกสุรทินเกิดขึ้นทุก ๆ 4 ปี ยกเว้นปีที่หารด้วย 100 ลงตัว แต่ไม่หารด้วย 400 ลงตัวตัวอย่าง Input/Output:Input: year, monthExpected Output (จำนวนวัน)2024, 2 (ก.พ.)29 (2024 คือ Leap Year)2023, 2 (ก.พ.)282000, 2 (ก.พ.)29 (2000 หารด้วย 400 ลงตัว)1900, 2 (ก.พ.)28 (1900 หารด้วย 100 ลงตัว, ไม่ใช่ Leap Year)2025, 4 (เม.ย.)30ข้อ 5: การรวมช่วงเวลาที่ซ้อนทับกัน (Merging Overlapping Intervals) (ปานกลาง)โจทย์:ให้เขียนฟังก์ชันชื่อ mergeTimeIntervals(intervals) ที่รับ Array ของช่วงเวลา (intervals) โดยแต่ละช่วงเวลาเป็น Object { start: Timestamp, end: Timestamp } และ Return Array ใหม่ของช่วงเวลาที่ รวมช่วงเวลาที่ซ้อนทับกัน เข้าไว้ด้วยกัน (Merged Intervals)ข้อกำหนด:ช่วงเวลาที่รับเข้ามา ไม่ได้เรียงลำดับ (Unsorted)ถ้าช่วงเวลา $A$ และ $B$ ซ้อนทับกัน หรือ $A$'s end เท่ากับ $B$'s start (ติดกันพอดี) ให้รวมเป็นช่วงเวลาเดียว
function mergeTimeIntervals(intervals) {
    if (!intervals || intervals.length === 0) {
        return [];
    }

    // 1. เรียงลำดับช่วงเวลาตามเวลาเริ่มต้น (start)
    // ต้องทำก่อนเพื่อตรวจสอบการซ้อนทับตามลำดับได้อย่างถูกต้อง
    intervals.sort((a, b) => a.start - b.start);

    const merged = [];
    let currentInterval = intervals[0];

    for (let i = 1; i < intervals.length; i++) {
        const nextInterval = intervals[i];
        
        // ตรวจสอบการซ้อนทับ หรือ ติดกันพอดี
        // Overlap: current.end > next.start
        // Adjacent: current.end == next.start
        if (currentInterval.end >= nextInterval.start) {
            // ซ้อนทับหรือติดกัน: ขยายช่วงเวลาปัจจุบัน
            // เวลาสิ้นสุดใหม่คือค่าสูงสุดระหว่าง current.end และ next.end
            currentInterval.end = Math.max(currentInterval.end, nextInterval.end);
        } else {
            // ไม่ซ้อนทับ: สิ้นสุดช่วงเวลาปัจจุบัน และเริ่มต้นช่วงเวลาใหม่
            merged.push(currentInterval);
            currentInterval = nextInterval; // เริ่มช่วงเวลาใหม่
        }
    }

    // อย่าลืมเพิ่มช่วงเวลาสุดท้าย
    merged.push(currentInterval);

    return merged;
}

const intervals = [
    { start: 10, end: 30 },
    { start: 60, end: 80 },
    { start: 20, end: 40 }, 
    { start: 40, end: 50 }, 
    { start: 70, end: 90 }, 
    { start: 55, end: 60 } // ติดกับ 40-50, 50-55, 55-60 -> 10-60
];

console.log("\n--- ข้อ 5 ผลลัพธ์ (Merged Intervals) ---");
const mergedIntervals = mergeTimeIntervals(intervals);
console.log(mergedIntervals);

/*
Expected Output:
[
    { start: 10, end: 50 }, // รวม 10-30, 20-40, 40-50 
    { start: 60, end: 90 }  // รวม 60-80, 70-90
]

เมื่อรวม 55-60 เข้าไปด้วย
[
    { start: 10, end: 60 }, // รวม 10-30, 20-40, 40-50, 55-60
    { start: 60, end: 90 }
]
*/
// ได้เลยครับ! ต่อไปนี้คือโจทย์ Datetime อีก 3 ข้อ เน้นที่การใช้งานฟังก์ชันขั้นสูงและการจัดการชุดข้อมูลที่เกี่ยวข้องกับเวลาครับ⏳ โจทย์ฝึกฝนการจัดการ Datetime ชุดที่ 2 (3 ข้อ)ข้อ 4: การคำนวณวันสุดท้ายของเดือนและการจัดการปีอธิกสุรทิน (Leap Year) (ง่าย)โจทย์:ให้เขียนฟังก์ชันชื่อ getLastDayOfMonth(year, month) ที่รับค่าตัวเลขแทน ปี (Year) และ เดือน (Month) (โดยที่ $1$ คือมกราคม และ $12$ คือธันวาคม) และ Return เป็นจำนวนวันสุดท้ายของเดือนนั้น ๆ (เช่น 31, 30, 29, หรือ 28)ข้อกำหนด:ฟังก์ชันต้องสามารถจัดการกับปีอธิกสุรทิน (Leap Year) ได้อย่างถูกต้อง (เดือนกุมภาพันธ์มี 29 วัน)Leap Year Rule: ปีอธิกสุรทินเกิดขึ้นทุก ๆ 4 ปี ยกเว้นปีที่หารด้วย 100 ลงตัว แต่ไม่หารด้วย 400 ลงตัวตัวอย่าง Input/Output:Input: year, monthExpected Output (จำนวนวัน)2024, 2 (ก.พ.)29 (2024 คือ Leap Year)2023, 2 (ก.พ.)282000, 2 (ก.พ.)29 (2000 หารด้วย 400 ลงตัว)1900, 2 (ก.พ.)28 (1900 หารด้วย 100 ลงตัว, ไม่ใช่ Leap Year)2025, 4 (เม.ย.)30ข้อ 5: การรวมช่วงเวลาที่ซ้อนทับกัน (Merging Overlapping Intervals) (ปานกลาง)โจทย์:ให้เขียนฟังก์ชันชื่อ mergeTimeIntervals(intervals) ที่รับ Array ของช่วงเวลา (intervals) โดยแต่ละช่วงเวลาเป็น Object { start: Timestamp, end: Timestamp } และ Return Array ใหม่ของช่วงเวลาที่ รวมช่วงเวลาที่ซ้อนทับกัน เข้าไว้ด้วยกัน (Merged Intervals)ข้อกำหนด:ช่วงเวลาที่รับเข้ามา ไม่ได้เรียงลำดับ (Unsorted)ถ้าช่วงเวลา $A$ และ $B$ ซ้อนทับกัน หรือ $A$'s end เท่ากับ $B$'s start (ติดกันพอดี) ให้รวมเป็นช่วงเวลาเดียวตัวอย่าง Input:JavaScriptconst intervals = [
//     { start: 10, end: 30 },
//     { start: 60, end: 80 },
//     { start: 20, end: 40 }, // ซ้อนทับกับ 10-30
//     { start: 40, end: 50 }, // ต่อเนื่องจากช่วง 20-40
//     { start: 70, end: 90 }, // ซ้อนทับกับ 60-80
// ];
// Expected Output:JavaScript[
//     { start: 10, end: 50 }, // รวม 10-30, 20-40, 40-50
//     { start: 60, end: 90 }  // รวม 60-80, 70-90
// ]
// ข้อ 6: การคำนวณเวลาที่ใช้ไปทั้งหมด (Total Duration) จาก Log File (ยาก)โจทย์:คุณมี Log File การทำงานของพนักงานเป็น Array ของ Object โดยแต่ละ Object จะบันทึกเหตุการณ์เข้าออกงาน (Clock In/Out) และต้องคำนึงถึง Time Zone ของพนักงานที่ทำงานในพื้นที่ที่แตกต่างกันให้เขียนฟังก์ชันชื่อ calculateTotalWorkDuration(workLogs, timezone) ที่รับ:workLogs: Array ของ Log Object แต่ละ Object มี:type: String ('IN' หรือ 'OUT')timestamp: String เวลาตามมาตรฐาน ISO 8601 ใน Time Zone ของพนักงาน (เช่น '2025-11-29T09:00:00+07:00')timezone: String ของ Time Zone ที่ต้องการแสดงผลรวม (เช่น 'Asia/Bangkok')ข้อกำหนด:Log อาจไม่สมบูรณ์ (เช่น มี 'IN' แต่ไม่มี 'OUT' หรือในทางกลับกัน) ให้ ละเว้น Log ที่ไม่เป็นคู่การคำนวณทั้งหมดต้องแปลงเวลาทั้งหมดเป็น UTC ก่อนเพื่อเปรียบเทียบและคำนวณที่ถูกต้องReturn ผลรวมของเวลาทำงานทั้งหมด (Duration) ในหน่วย วินาที (Seconds)
const { DateTime } = require('luxon');

function calculateTotalWorkDuration(workLogs) {
    // 1. เรียง Log ตามเวลาเพื่อจับคู่ IN/OUT ได้ถูกต้อง
    // การเรียงด้วย timestamp ISO String จะทำงานได้ดีเพราะ ISO เรียงตามเวลา
    const sortedLogs = workLogs.sort((a, b) => 
        DateTime.fromISO(a.timestamp).toMillis() - DateTime.fromISO(b.timestamp).toMillis()
    );

    let totalDurationSeconds = 0;
    let clockInTime = null;

    for (const log of sortedLogs) {
        // 2. แปลงเวลาทั้งหมดเป็น UTC ก่อนเพื่อการคำนวณที่ถูกต้อง
        // Luxon จะอ่าน ISO string พร้อม Offset (+07:00 หรือ -05:00) และแปลงเป็น UTC
        const currentTime = DateTime.fromISO(log.timestamp, { zone: 'utc' });

        if (log.type === 'IN') {
            // เริ่มต้นช่วงการทำงานใหม่
            clockInTime = currentTime;
        } else if (log.type === 'OUT') {
            // 3. ตรวจสอบ Log คู่ที่สมบูรณ์
            if (clockInTime) {
                // คำนวณความต่างของเวลาในหน่วยมิลลิวินาที
                const durationMs = currentTime.toMillis() - clockInTime.toMillis();
                
                // ตรวจสอบว่า IN ก่อน OUT
                if (durationMs > 0) {
                    // คำนวณเป็นวินาทีและบวกเพิ่ม
                    totalDurationSeconds += Math.floor(durationMs / 1000); 
                }

                // รีเซ็ต clockInTime เพื่อรอ IN ครั้งถัดไป
                clockInTime = null;
            }
            // ถ้า log.type === 'OUT' แต่ clockInTime เป็น null แสดงว่าเป็น Log ที่ไม่สมบูรณ์ (ละเว้น)
        }
    }

    // 4. Return ผลรวมในหน่วยวินาที
    return totalDurationSeconds;
}

// ตัวอย่าง Log
const workLogs = [
    { type: 'IN', timestamp: '2025-11-29T09:00:00+07:00' }, // 3 ชม.
    { type: 'OUT', timestamp: '2025-11-29T12:00:00+07:00' }, 
    
    { type: 'IN', timestamp: '2025-11-29T14:00:00-05:00' }, // 3.5 ชม.
    { type: 'OUT', timestamp: '2025-11-29T17:30:00-05:00' }, 
    
    { type: 'IN', timestamp: '2025-11-30T09:00:00+07:00' }, // Log ไม่ครบ (ละเว้น)
    { type: 'OUT', timestamp: '2025-11-28T10:00:00+07:00' } // OUT ก่อน IN ที่ตรงกัน (ละเว้น)
];

console.log("\n--- ข้อ 6 ผลลัพธ์ (Total Duration) ---");
const totalSeconds = calculateTotalWorkDuration(workLogs);
const totalHours = totalSeconds / 3600;

console.log(`รวมเวลาทำงานทั้งหมด: ${totalSeconds} วินาที`);
console.log(`หรือประมาณ: ${totalHours} ชั่วโมง`);

// Expected: 23400 วินาที (6.5 ชั่วโมง)