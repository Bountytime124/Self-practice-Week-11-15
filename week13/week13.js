// ข้อ 1: การหาความแตกต่างของวันและรูปแบบวันที่ (ง่าย)
// โจทย์:

// ให้เขียนฟังก์ชันชื่อ formatDateDifference(dateString1, dateString2) ที่รับค่า String ของวันที่สองวันในรูปแบบ YYYY-MM-DD และทำสิ่งต่อไปนี้:

// แปลงและจัดรูปแบบ: แปลง dateString1 (วันที่แรก) ให้เป็นรูปแบบที่มนุษย์อ่านง่ายขึ้น เช่น "วันจันทร์ที่ 15 กุมภาพันธ์ พ.ศ. 2568"

// คำนวณความแตกต่าง: คำนวณหาจำนวน วันที่เต็ม ที่แตกต่างกันระหว่างวันที่สองวันนั้น (ไม่สนใจเวลา, วันที่ไหนมาก่อนก็ได้)

// ส่งผลลัพธ์: ส่งคืน Object ที่มีข้อมูลทั้งสอง:
// {
//   "formattedDate": "...", // ผลลัพธ์จากข้อ 1
//   "daysDifference": 123    // ผลลัพธ์จากข้อ 2
// }
function formatDateDifference(dateString1, dateString2) {
    const date1 = new Date(dateString1);
    const date2 = new Date(dateString2);

    // 1. แปลงและจัดรูปแบบ (ใช้ Intl.DateTimeFormat สำหรับภาษาไทย)
    const formatter = new Intl.DateTimeFormat('th-TH', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const formattedDate = formatter.format(date1); // จัดรูปแบบ Date 1

    // 2. คำนวณความแตกต่างของวัน
    // กำหนดค่าคงที่สำหรับมิลลิวินาทีในหนึ่งวัน
    const ONE_DAY_MS = 1000 * 60 * 60 * 24;

    // หาความแตกต่างในมิลลิวินาที
    const timeDifferenceMs = Math.abs(date1.getTime() - date2.getTime());

    // แปลงมิลลิวินาทีเป็นวันเต็ม และปัดเศษลง
    const daysDifference = Math.floor(timeDifferenceMs / ONE_DAY_MS);

    // 3. ส่งผลลัพธ์
    return {
        formattedDate: formattedDate,
        daysDifference: daysDifference
    };
}

// ตัวอย่าง Input
const dateString1 = "2024-11-30";
const dateString2 = "2025-01-15";

const result = formatDateDifference(dateString1, dateString2);
console.log("--- ข้อ 1 ผลลัพธ์ ---");
console.log(`วันที่ 1 (2024-11-30) ในรูปแบบไทย: ${result.formattedDate}`);
// Output ควรเป็น: วันเสาร์ที่ 30 พฤศจิกายน พ.ศ. 2567
console.log(`ความแตกต่างของวัน: ${result.daysDifference} วัน`);
// Output ควรเป็น: 46 วัน (30 พ.ย. ถึง 15 ม.ค.)
console.log(result);
// ข้อ 2: การจัดการเวลานัดหมายและการตรวจสอบความซ้ำซ้อน (ปานกลาง)โจทย์:คุณกำลังพัฒนาฟังก์ชันสำหรับระบบจองนัดหมาย ให้เขียนฟังก์ชันชื่อ isAppointmentConflict(existingAppointments, newAppointment) ที่รับ:existingAppointments: Array ของ Object นัดหมายที่มีอยู่ โดยแต่ละ Object มี start และ end เป็น Timestamp (มิลลิวินาที)newAppointment: Object นัดหมายใหม่ที่มี start และ end เป็น Timestamp (มิลลิวินาที) เช่นกันฟังก์ชันต้องตรวจสอบว่านัดหมายใหม่ซ้ำซ้อน (Conflict) กับนัดหมายที่มีอยู่หรือไม่ และ Return ค่า Boolean (true หากซ้ำซ้อน, false หากไม่ซ้ำซ้อน)เงื่อนไขการซ้ำซ้อน (Conflict):นัดหมายจะซ้ำซ้อนถ้าช่วงเวลาของนัดหมายใหม่ซ้อนทับกับช่วงเวลาของนัดหมายที่มีอยู่สูตรการตรวจสอบการซ้อนทับของช่วงเวลา (Interval Overlap):ช่วงเวลา A (A_start, A_end) และ ช่วงเวลา B (B_start, B_end) จะซ้อนทับกันเมื่อ:$A_{start} < B_{end}$ AND $A_{end} > B_{start}$
function isAppointmentConflict(existingAppointments, newAppointment) {
    const newStart = newAppointment.start;
    const newEnd = newAppointment.end;

    // วนลูปตรวจสอบนัดหมายที่มีอยู่
    for (const existing of existingAppointments) {
        const existingStart = existing.start;
        const existingEnd = existing.end;

        // สูตรการตรวจสอบการซ้อนทับของช่วงเวลา:
        // A_start < B_end AND A_end > B_start
        
        // ในที่นี้ A คือนัดหมายที่มีอยู่, B คือนัดหมายใหม่
        const isConflict = 
            existingStart < newEnd && // นัดหมายที่มีอยู่เริ่มต้นก่อนนัดหมายใหม่จะสิ้นสุด
            existingEnd > newStart;  // นัดหมายที่มีอยู่สิ้นสุดหลังนัดหมายใหม่จะเริ่มต้น

        if (isConflict) {
            return true; // พบความซ้ำซ้อน
        }
    }

    return false; // ไม่พบความซ้ำซ้อนใดๆ
}

// ตัวอย่าง Input (ใช้ Timestamp ในมิลลิวินาที)
// สมมติ: 1 ชั่วโมง = 3600000 ms
const ONE_HOUR = 3600000;
const now = Date.now();

const existingAppointments = [
    { start: now + ONE_HOUR * 2, end: now + ONE_HOUR * 4 }, // 2h -> 4h
    { start: now + ONE_HOUR * 8, end: now + ONE_HOUR * 10 } // 8h -> 10h
];

// Test Case 1: ซ้อนทับ (คาบเกี่ยวกลาง)
const newAppt1 = { start: now + ONE_HOUR * 3, end: now + ONE_HOUR * 5 }; // 3h -> 5h
const conflict1 = isAppointmentConflict(existingAppointments, newAppt1); 
console.log("\n--- ข้อ 2 ผลลัพธ์ (Conflict) ---");
console.log(`นัดหมายใหม่ 1 (ซ้อนทับ 3h-5h): Conflict? ${conflict1}`); // true

// Test Case 2: ไม่ซ้อนทับ
const newAppt2 = { start: now + ONE_HOUR * 5, end: now + ONE_HOUR * 7 }; // 5h -> 7h
const conflict2 = isAppointmentConflict(existingAppointments, newAppt2);
console.log("\n--- ข้อ 2 ผลลัพธ์ (No Conflict) ---");
console.log(`นัดหมายใหม่ 2 (ไม่ซ้อนทับ 5h-7h): Conflict? ${conflict2}`); // false

// Test Case 3: ซ้อนทับแบบคลุมทั้งหมด
const newAppt3 = { start: now + ONE_HOUR * 1, end: now + ONE_HOUR * 6 }; // 1h -> 6h
const conflict3 = isAppointmentConflict(existingAppointments, newAppt3);
console.log(`นัดหมายใหม่ 3 (ซ้อนทับแบบคลุม 1h-6h): Conflict? ${conflict3}`); // true
// 📅 โจทย์ฝึกฝนการจัดการ Datetime (3 ข้อ: ง่าย, ปานกลาง, ยาก)นี่คือโจทย์ 3 ข้อที่เน้นการจัดการและการคำนวณเกี่ยวกับวันที่และเวลา โดยจะใช้ JavaScript's built-in Date object หรือไลบรารีภายนอกที่คุณถนัด (เช่น Moment.js หรือ Date-fns)ข้อ 1: การหาความแตกต่างของวันและรูปแบบวันที่ (ง่าย)โจทย์:ให้เขียนฟังก์ชันชื่อ formatDateDifference(dateString1, dateString2) ที่รับค่า String ของวันที่สองวันในรูปแบบ YYYY-MM-DD และทำสิ่งต่อไปนี้:แปลงและจัดรูปแบบ: แปลง dateString1 (วันที่แรก) ให้เป็นรูปแบบที่มนุษย์อ่านง่ายขึ้น เช่น "วันจันทร์ที่ 15 กุมภาพันธ์ พ.ศ. 2568"คำนวณความแตกต่าง: คำนวณหาจำนวน วันที่เต็ม ที่แตกต่างกันระหว่างวันที่สองวันนั้น (ไม่สนใจเวลา, วันที่ไหนมาก่อนก็ได้)ส่งผลลัพธ์: ส่งคืน Object ที่มีข้อมูลทั้งสอง:JSON{
//   "formattedDate": "...", // ผลลัพธ์จากข้อ 1
//   "daysDifference": 123    // ผลลัพธ์จากข้อ 2
// }
// ตัวอย่าง Input:dateString1 = "2024-11-30"
// dateString2 = "2025-01-15"
// ข้อ 2: การจัดการเวลานัดหมายและการตรวจสอบความซ้ำซ้อน (ปานกลาง)โจทย์:คุณกำลังพัฒนาฟังก์ชันสำหรับระบบจองนัดหมาย ให้เขียนฟังก์ชันชื่อ isAppointmentConflict(existingAppointments, newAppointment) ที่รับ:existingAppointments: Array ของ Object นัดหมายที่มีอยู่ โดยแต่ละ Object มี start และ end เป็น Timestamp (มิลลิวินาที)newAppointment: Object นัดหมายใหม่ที่มี start และ end เป็น Timestamp (มิลลิวินาที) เช่นกันฟังก์ชันต้องตรวจสอบว่านัดหมายใหม่ซ้ำซ้อน (Conflict) กับนัดหมายที่มีอยู่หรือไม่ และ Return ค่า Boolean (true หากซ้ำซ้อน, false หากไม่ซ้ำซ้อน)เงื่อนไขการซ้ำซ้อน (Conflict):นัดหมายจะซ้ำซ้อนถ้าช่วงเวลาของนัดหมายใหม่ซ้อนทับกับช่วงเวลาของนัดหมายที่มีอยู่สูตรการตรวจสอบการซ้อนทับของช่วงเวลา (Interval Overlap):ช่วงเวลา A (A_start, A_end) และ ช่วงเวลา B (B_start, B_end) จะซ้อนทับกันเมื่อ:$A_{start} < B_{end}$ AND $A_{end} > B_{start}$ข้อ 3: การจัดการ Time Zone และการคำนวณวันทำการ (ยาก)โจทย์:ให้เขียนฟังก์ชันชื่อ calculateDeadline(startTime, businessDays) ที่คำนวณวันที่ครบกำหนด (Deadline) โดยนับเฉพาะ วันทำการ (Business Days) โดยมีข้อกำหนดเรื่อง Time Zone ดังนี้:startTime: String ที่แสดงวันที่และเวลาเริ่มต้นใน UTC (เช่น "2024-12-05T10:00:00Z")businessDays: จำนวนวันทำการเต็มที่ต้องบวกเพิ่ม (เช่น 5 วัน)ข้อกำหนด:วันทำการคือ วันจันทร์ถึงวันศุกร์ เท่านั้นวันหยุดสุดสัปดาห์ (เสาร์-อาทิตย์) ไม่นับเป็นวันทำการการคำนวณทั้งหมดต้องทำโดยอ้างอิงเวลาเริ่มต้นใน Time Zone ของกรุงเทพฯ (Asia/Bangkok หรือ UTC+07:00)คำอธิบายกระบวนการ:แปลง startTime (UTC) ไปเป็นเวลาท้องถิ่นของกรุงเทพฯนับวันทำการเพิ่มไปเรื่อยๆ ตามจำนวน businessDays โดยข้ามวันเสาร์-อาทิตย์วันที่ครบกำหนด (Deadline) คือ สิ้นวันทำการสุดท้าย ที่ถูกนับส่งผลลัพธ์:ส่งคืน String ของวันที่ครบกำหนดในรูปแบบ ISO 8601 ของกรุงเทพฯ (เช่น "2024-12-12T23:59:59+07:00")Hint: การจัดการ Time Zone ที่เชื่อถือได้ใน JavaScript มักต้องใช้ไลบรารีภายนอก เช่น date-fns-tz หรือ luxon (แนะนำให้ใช้ Luxon ในข้อนี้)
// ต้อง import Luxon ก่อนรัน
const { DateTime, Duration } = require('luxon');

function calculateDeadline(startTime, businessDays) {
    // 1. แปลง startTime (UTC) เป็นเวลาท้องถิ่นกรุงเทพฯ (Asia/Bangkok: UTC+07:00)
    let currentTime = DateTime.fromISO(startTime, { zone: 'utc' })
        .setZone('Asia/Bangkok');

    let daysCount = 0;
    
    // วนลูปจนกว่าจะนับวันทำการครบ
    while (daysCount < businessDays) {
        // เลื่อนเวลาไปข้างหน้า 1 วัน
        currentTime = currentTime.plus({ days: 1 });

        // 2. ตรวจสอบว่าเป็นวันทำการหรือไม่ (วันจันทร์=1, อาทิตย์=7)
        // 6 = วันเสาร์, 7 = วันอาทิตย์
        const weekday = currentTime.weekday;

        if (weekday >= 1 && weekday <= 5) {
            // เป็นวันจันทร์ถึงศุกร์ (วันทำการ)
            daysCount++;
        }
        // ถ้าเป็นเสาร์-อาทิตย์ (6 หรือ 7) จะข้ามไปโดยไม่เพิ่ม daysCount
    }

    // 3. กำหนดวันที่ครบกำหนดเป็นสิ้นวันทำการสุดท้าย
    // (23:59:59.999 ของวันนั้น)
    const deadline = currentTime
        .set({ hour: 23, minute: 59, second: 59, millisecond: 999 });

    // 4. ส่งผลลัพธ์ในรูปแบบ ISO 8601 ของกรุงเทพฯ
    return deadline.toISO({ includeOffset: true });
}

// ตัวอย่าง Input
const startTime1 = "2024-12-05T10:00:00Z"; // วันพฤหัสบดี (UTC)
const businessDays1 = 5;

console.log("\n--- ข้อ 3 ผลลัพธ์ (5 วันทำการ) ---");
console.log(`Start (UTC): ${startTime1}`);
console.log(`Business Days: ${businessDays1}`);

const deadline1 = calculateDeadline(startTime1, businessDays1);
console.log(`Deadline (Bangkok): ${deadline1}`); 
// 5 วันทำการถัดไปจาก พฤหัสบดี (5 ธ.ค.): ศุกร์, จันทร์, อังคาร, พุธ, พฤหัสบดี
// Deadline คือ สิ้นวันพฤหัสบดีที่ 12 ธ.ค. 2024

// ตัวอย่างที่ 2: ข้ามวันหยุด
const startTime2 = "2024-12-06T12:00:00Z"; // วันศุกร์ (UTC)
const businessDays2 = 2; // นับ จันทร์, อังคาร

console.log("\n--- ข้อ 3 ผลลัพธ์ (ข้ามวันหยุด) ---");
console.log(`Start (UTC): ${startTime2}`);
console.log(`Business Days: ${businessDays2}`);

const deadline2 = calculateDeadline(startTime2, businessDays2);
console.log(`Deadline (Bangkok): ${deadline2}`);
// 2 วันทำการถัดไปจาก ศุกร์ (6 ธ.ค.): จันทร์, อังคาร
// Deadline คือ สิ้นวันอังคารที่ 10 ธ.ค. 2024