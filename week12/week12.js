// ข้อ 3: การใช้ Promise.all() (ปานกลาง)
// โจทย์:

// จำลองสถานการณ์ที่ต้องดึงข้อมูลจากหลายแหล่งพร้อมกัน

// สร้างฟังก์ชัน fetchData(id, delay) ที่รับ id (ตัวเลข) และ delay (ตัวเลขมิลลิวินาที) และ Return Promise ที่ Resolve ด้วย Object { id: id, data: 'Data from source ' + id } หลังจากหน่วงเวลาตามค่า delay ที่กำหนด

// ใช้ Promise.all() เพื่อเรียกฟังก์ชัน fetchData พร้อมกัน 3 ครั้ง ด้วยค่าต่อไปนี้:

// fetchData(1, 2000)

// fetchData(2, 500)

// fetchData(3, 1500)

// แสดงผลลัพธ์ทั้งหมดเมื่อทุก Promise เสร็จสมบูรณ์

// ลองเพิ่ม Promise ที่ Reject เข้าไปใน Promise.all() และสังเกตผลลัพธ์
// 1. ฟังก์ชัน Fetch Data
function fetchData(id, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // ทดสอบ Promise ที่ Reject
            // if (id === 2) {
            //     return reject(`Error: Failed to fetch data from source ${id}`);
            // }

            const data = { 
                id: id, 
                data: `Data from source ${id}` 
            };
            console.log(`[Promise ${id}] Completed after ${delay}ms`);
            resolve(data);
        }, delay);
    });
}

// 2. การใช้ Promise.all()
console.log("Starting Promise.all() for 3 data sources...");

const promise1 = fetchData(1, 2000); // ช้าสุด
const promise2 = fetchData(2, 500);  // เร็วสุด
const promise3 = fetchData(3, 1500); // กลาง

Promise.all([promise1, promise2, promise3])
    .then(resultsArray => {
        console.log("\n--- Promise.all Complete ---");
        console.log("All data fetched:", resultsArray);
    })
    .catch(error => {
        // จะถูกเรียกทันทีที่ Promise ตัวใดตัวหนึ่ง Reject
        console.error("\n--- Promise.all Failed ---");
        console.error("An error occurred:", error);
    });
//     ข้อ 4: การจัดการ Error ใน Chaining และการใช้ Promise.allSettled() (ยาก)
// โจทย์:

// ขยายโจทย์ข้อ 2 โดยเพิ่มการจัดการข้อผิดพลาด และใช้ Promise.allSettled()

// ปรับปรุงฟังก์ชัน step2(value) จากข้อ 2 ให้ Reject ด้วยข้อความ "Error: Value is too high!" ถ้า value ที่รับเข้ามามีค่าเกิน 30

// เขียน Promise Chain เริ่มต้นด้วยค่า 5 และค่า 25 ตามลำดับ

// Chain A (เริ่มต้น 5): ต้องสำเร็จ

// Chain B (เริ่มต้น 25): ต้องล้มเหลวที่ step2

// ใช้ Promise.allSettled() เพื่อรัน Chain A และ Chain B พร้อมกัน และแสดงสถานะ (status) และผลลัพธ์/เหตุผลที่ Reject (value หรือ reason) ของแต่ละ Chain
// ฟังก์ชัน Step 1: +10 (จากข้อ 2)
function step1(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            const nextValue = value + 10;
            resolve(nextValue);
        }, 500);
    });
}

// 1. ฟังก์ชัน Step 2 ที่ปรับปรุง: Reject ถ้าค่าเกิน 30
function step2(value) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (value > 30) {
                console.warn(`Step 2 (Start ${value}): REJECTED - Value too high!`);
                reject("Error: Value is too high!"); // Reject!
            } else {
                const nextValue = value * 2;
                resolve(nextValue);
            }
        }, 500);
    });
}

// ฟังก์ชัน Step 3: Final message (จากข้อ 2)
function step3(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`Final result is: ${value}`);
        }, 500);
    });
}

// Helper function สำหรับสร้าง Chain
function createChain(initialValue) {
    return step1(initialValue)
        .then(result1 => step2(result1))
        .then(result2 => step3(result2))
        .then(finalMessage => `Chain from ${initialValue} succeeded: ${finalMessage}`)
        .catch(error => Promise.reject(`Chain from ${initialValue} failed: ${error}`)); // ส่ง error ต่อไปเพื่อให้ allSettled จัดการได้ง่ายขึ้น
}

// 2. การใช้ Promise.allSettled()
console.log("--- Starting Promise.allSettled() ---");

const chainA = createChain(5);   // 5 -> 15 -> 30 (Succeed)
const chainB = createChain(25);  // 25 -> 35 (Reject ที่ step2)

Promise.allSettled([chainA, chainB])
    .then(results => {
        console.log("\n--- Promise.allSettled Results ---");
        // 4. แสดงสถานะและผลลัพธ์/เหตุผล
        results.forEach((r, index) => {
            console.log(`Chain ${index + 1} Status: ${r.status}`);
            if (r.status === 'fulfilled') {
                console.log(`  Value: ${r.value}`);
            } else {
                console.log(`  Reason: ${r.reason}`);
            }
        });
    });
//     ข้อ 5: การใช้ async/await ร่วมกับ Promise (ยาก)
// โจทย์:

// เปลี่ยนโค้ดจากข้อ 2 (Promise Chaining) ให้ใช้ไวยากรณ์ async/await แทน .then()/.catch()

// ใช้ฟังก์ชัน step1, step2, และ step3 จากโจทย์ข้อ 2

// สร้างฟังก์ชัน runChain(initialValue) แบบ async

// ภายในฟังก์ชัน runChain ให้ใช้ await เพื่อเรียก step1, step2, และ step3 ตามลำดับ เพื่อให้การประมวลผลเป็นแบบ Synchronous-looking (ดูเหมือนทำงานตามลำดับ)

// ใช้บล็อก try...catch เพื่อจัดการข้อผิดพลาด (เช่น การ Reject ใน step2 ถ้าค่าเกิน 30)

// เรียกใช้ runChain ด้วยค่าเริ่มต้น 5 และค่าเริ่มต้น 25 เพื่อทดสอบทั้งกรณีสำเร็จและล้มเหลว
// ใช้ฟังก์ชัน step1, step2, step3 จากโจทย์ข้อ 4/2

// 2. สร้างฟังก์ชัน async
async function runChain(initialValue) {
    console.log(`\n--- Running async Chain for value: ${initialValue} ---`);
    
    // 4. ใช้ try...catch เพื่อจัดการ Error
    try {
        // 3. ใช้ await เพื่อรอผลลัพธ์ทีละขั้นตอน
        const result1 = await step1(initialValue);
        console.log(`- After Step 1 (await): ${result1}`);

        const result2 = await step2(result1);
        console.log(`- After Step 2 (await): ${result2}`);

        const finalMessage = await step3(result2);
        
        console.log("\n--- ASYNC/AWAIT Complete ---");
        console.log(`FINAL OUTPUT: ${finalMessage}`);

    } catch (error) {
        // จัดการข้อผิดพลาดจากการ Reject (step2)
        console.error("\n--- ASYNC/AWAIT Failed ---");
        console.error("Caught Error:", error);
    }
}

// 5. เรียกใช้เพื่อทดสอบ
// กรณีที่ 1: สำเร็จ (5 -> 15 -> 30)
runChain(5);

// กรณีที่ 2: ล้มเหลว (25 -> 35 -> Reject)
runChain(25);