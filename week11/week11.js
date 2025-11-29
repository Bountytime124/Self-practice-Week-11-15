// ให้เขียนฟังก์ชันชื่อ simplePromise(shouldResolve) ที่รับค่า Boolean หนึ่งค่า (shouldResolve)

// ฟังก์ชันนี้ต้อง Return เป็น new Promise().

// ถ้า shouldResolve เป็น true ให้ Promise Resolve ด้วยข้อความ "Promise resolved successfully!" หลังจากหน่วงเวลา 1 วินาที

// ถ้า shouldResolve เป็น false ให้ Promise Reject ด้วยข้อความ "Promise rejected with an error." ทันที (ไม่ต้องหน่วงเวลา)

// เขียนโค้ดเรียกใช้ฟังก์ชันนี้ 2 ครั้ง โดยครั้งแรกให้ Resolve และครั้งที่สองให้ Reject พร้อมทั้งใช้ .then() และ .catch() เพื่อจัดการผลลัพธ์ทั้งสองกรณี
// 1. ฟังก์ชันที่ Return Promise
function simplePromise(shouldResolve) {
    return new Promise((resolve, reject) => {
        if (shouldResolve) {
            // กรณี Resolve: หน่วงเวลา 1 วินาที
            setTimeout(() => {
                resolve("Promise resolved successfully!");
            }, 1000);
        } else {
            // กรณี Reject: Reject ทันที
            reject("Promise rejected with an error.");
        }
    });
}

// 4. การเรียกใช้และจัดการผลลัพธ์

// กรณีที่ 1: Resolve
console.log("--- Test Case 1: Resolve ---");
simplePromise(true)
    .then(result => {
        console.log("Success (Resolve):", result);
    })
    .catch(error => {
        console.error("Failure (Reject):", error);
    });

// กรณีที่ 2: Reject
console.log("--- Test Case 2: Reject ---");
simplePromise(false)
    .then(result => {
        console.log("Success (Resolve):", result);
    })
    .catch(error => {
        console.error("Failure (Reject):", error);
    });
//     ข้อ 2: การจัดการ Chaining Promises (ปานกลาง)
// โจทย์:

// ให้สร้าง Promise Chain 3 ขั้นตอนเพื่อจำลองการทำงานของ Back-end ที่ต้องมีการประมวลผลต่อเนื่อง

// สร้างฟังก์ชัน step1(value) ที่รับค่าตัวเลข 1 ตัว และ Return Promise ที่ Resolve ด้วยค่า value + 10 หลังจากหน่วงเวลา 500 มิลลิวินาที

// สร้างฟังก์ชัน step2(value) ที่รับค่าจาก Step 1 และ Return Promise ที่ Resolve ด้วยค่า value * 2 หลังจากหน่วงเวลา 500 มิลลิวินาที

// สร้างฟังก์ชัน step3(value) ที่รับค่าจาก Step 2 และ Return Promise ที่ Resolve ด้วยข้อความ "Final result is: " + value หลังจากหน่วงเวลา 500 มิลลิวินาที

// เขียนโค้ดเริ่มต้นด้วยค่า 5 และต่อ Promise ทั้งสามเข้าด้วยกันเพื่อแสดงผลลัพธ์สุดท้าย
// 1. ฟังก์ชัน Step 1: +10
function step1(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            const nextValue = value + 10;
            console.log(`Step 1 (Start ${value}): Result is ${nextValue}`);
            resolve(nextValue);
        }, 500);
    });
}

// 2. ฟังก์ชัน Step 2: * 2
function step2(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            const nextValue = value * 2;
            console.log(`Step 2 (Start ${value}): Result is ${nextValue}`);
            resolve(nextValue);
        }, 500);
    });
}

// 3. ฟังก์ชัน Step 3: Final message
function step3(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            const message = `Final result is: ${value}`;
            console.log(`Step 3 (Start ${value}): Final message prepared`);
            resolve(message);
        }, 500);
    });
}

// 4. การ Chain Promise
const initialValue = 5;
console.log(`Starting Promise Chain with initial value: ${initialValue}`);

step1(initialValue)
    .then(result1 => step2(result1)) // นำผลลัพธ์จาก Step 1 ไป Step 2
    .then(result2 => step3(result2)) // นำผลลัพธ์จาก Step 2 ไป Step 3
    .then(finalMessage => {
        console.log("\n--- Chain Complete ---");
        console.log("FINAL OUTPUT:", finalMessage);
    })
    .catch(error => {
        console.error("Chain Failed:", error);
    });