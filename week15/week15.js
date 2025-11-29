// ข้อ 1: การเรียกข้อมูล GET พื้นฐานและการแปลง JSON (ง่าย)
// โจทย์:

// ให้เขียนฟังก์ชันชื่อ fetchUserData(userId) ที่รับ userId (ตัวเลข) และทำสิ่งต่อไปนี้:

// ใช้ฟังก์ชัน fetch เพื่อดึงข้อมูลผู้ใช้จาก Endpoint: https://jsonplaceholder.typicode.com/users/ + userId (เช่น /users/1).

// จัดการ Response โดยการแปลงข้อมูลให้อยู่ในรูปแบบ JSON.

// ใช้ .then() เพื่อแสดงชื่อ (name) และอีเมล (email) ของผู้ใช้ที่ดึงมาได้ไปยัง console.

// ใช้ .catch() เพื่อจับข้อผิดพลาด (เช่น การเชื่อมต่อล้มเหลว หรือ Network Error) และแสดงข้อความ "Failed to fetch user data: [Error Message]"
function fetchUserData(userId) {
    const url = `https://jsonplaceholder.typicode.com/users/${userId}`;
    
    console.log(`\n--- Fetching User ID: ${userId} ---`);

    fetch(url)
        .then(response => {
            // 2. จัดการ Response โดยการแปลงข้อมูลให้อยู่ในรูปแบบ JSON
            if (!response.ok) {
                // ตรวจสอบ HTTP error status เช่น 404
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // 3. แสดงชื่อและอีเมล
            console.log(`User fetched: ${data.name}, ${data.email}`);
        })
        .catch(error => {
            // 4. จับข้อผิดพลาด
            console.error(`Failed to fetch user data: ${error.message}`);
        });
}

// ตัวอย่างการเรียกใช้
fetchUserData(1); // ผู้ใช้มีอยู่
fetchUserData(999); // ผู้ใช้ไม่มีอยู่ (ทดสอบ 404/Error)
// แน่นอนครับ! การใช้งาน fetch API เป็นหัวใจสำคัญของการพัฒนาเว็บไซต์สมัยใหม่ โดยเฉพาะในการเรียกใช้ RESTful APIs ต่อไปนี้คือโจทย์ 3 ข้อที่ออกแบบมาเพื่อฝึกฝนการใช้ fetch ตั้งแต่พื้นฐานไปจนถึงการจัดการข้อมูลและการจัดการข้อผิดพลาดที่ซับซ้อนขึ้นครับ

// 🌐 โจทย์ฝึกฝนการใช้งาน Fetch API (3 ข้อ: ง่าย, ปานกลาง, ยาก)
// ข้อ 1: การเรียกข้อมูล GET พื้นฐานและการแปลง JSON (ง่าย)
// โจทย์:

// ให้เขียนฟังก์ชันชื่อ fetchUserData(userId) ที่รับ userId (ตัวเลข) และทำสิ่งต่อไปนี้:

// ใช้ฟังก์ชัน fetch เพื่อดึงข้อมูลผู้ใช้จาก Endpoint: https://jsonplaceholder.typicode.com/users/ + userId (เช่น /users/1).

// จัดการ Response โดยการแปลงข้อมูลให้อยู่ในรูปแบบ JSON.

// ใช้ .then() เพื่อแสดงชื่อ (name) และอีเมล (email) ของผู้ใช้ที่ดึงมาได้ไปยัง console.

// ใช้ .catch() เพื่อจับข้อผิดพลาด (เช่น การเชื่อมต่อล้มเหลว หรือ Network Error) และแสดงข้อความ "Failed to fetch user data: [Error Message]"

// Output ที่คาดหวัง (สำหรับ userId = 1):

// User fetched: Leanne Graham, leanne.graham@april.biz
// ข้อ 2: การส่งข้อมูล POST และการจัดการ HTTP Status (ปานกลาง)
// โจทย์:

// ให้เขียนฟังก์ชันชื่อ createPost(title, body, userId) ที่ส่งคำขอ POST เพื่อสร้างโพสต์ใหม่ไปยัง Endpoint: https://jsonplaceholder.typicode.com/posts

// ใช้ fetch โดยกำหนด method เป็น 'POST'

// กำหนด headers ให้มี 'Content-type': 'application/json; charset=UTF-8'

// กำหนด body ของคำขอเป็น Object JSON ที่มี title, body, และ userId ที่รับเข้ามา โดยต้องใช้ JSON.stringify() แปลง Object ก่อน

// หลังจากได้รับ Response กลับมา ให้ ตรวจสอบ HTTP Status Code

// ถ้า Status Code เป็น 201 (Created) ให้แปลง Response เป็น JSON และแสดง Object ของโพสต์ใหม่ที่ถูกสร้าง (ซึ่งมักจะมี id เพิ่มเข้ามา)

// ถ้า Status Code ไม่ใช่ 201 ให้โยน Error ที่ระบุ Status Code ออกไป เช่น throw new Error('Post creation failed with status: ' + response.status)

// ใช้ .catch() เพื่อจับข้อผิดพลาดใด ๆ (รวมถึงข้อผิดพลาดที่โยนจาก Step 4)
function createPost(title, body, userId) {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    console.log(`\n--- Creating Post for User ${userId} ---`);

    fetch(url, {
        method: 'POST', // 1. กำหนด method
        headers: {      // 2. กำหนด headers
            'Content-type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify({ // 3. กำหนด body (ต้อง stringify)
            title: title,
            body: body,
            userId: userId,
        }),
    })
    .then(response => {
        // 4. ตรวจสอบ HTTP Status Code
        if (response.status === 201) {
            console.log("Success: Post created (Status 201)");
            return response.json();
        } else {
            // ถ้า Status ไม่ใช่ 201 ให้โยน Error
            throw new Error(`Post creation failed with status: ${response.status}`);
        }
    })
    .then(data => {
        // แสดง Object ของโพสต์ใหม่ที่ถูกสร้าง (จะมี ID ถูกเพิ่มเข้ามา)
        console.log("Created Post Object:", data);
    })
    .catch(error => {
        // 5. จับข้อผิดพลาด
        console.error("Post Creation Failed:", error.message);
    });
}

// ตัวอย่างการเรียกใช้
createPost("My First Fetch Post", "This is the body of the new post created via the POST method.", 101);
// ข้อ 3: การจัดการ Asynchronous Flow ด้วย async/await และ Error Handling (ยาก)
// โจทย์:

// คุณต้องการดึงรายการโพสต์ทั้งหมดของผู้ใช้คนหนึ่ง และกรองโพสต์เหล่านั้น ให้เขียนฟังก์ชัน fetchAndFilterPosts(userId) โดยใช้ไวยากรณ์ async/await

// Fetch ผู้ใช้: ดึงข้อมูลผู้ใช้จาก Endpoint: https://jsonplaceholder.typicode.com/users/ + userId (เช่นเดียวกับข้อ 1)

// ตรวจสอบการมีอยู่: ถ้าผู้ใช้ไม่ถูกพบ (เช่น Response status 404) ให้โยน Error ทันที

// Fetch โพสต์: ใช้ ID ผู้ใช้ที่ดึงมาได้ (จาก Step 1) เพื่อดึงโพสต์ทั้งหมดของผู้ใช้จาก Endpoint: https://jsonplaceholder.typicode.com/posts?userId= + userId

// กรองข้อมูล: กรอง Array ของโพสต์ที่ได้มา โดยเก็บเฉพาะโพสต์ที่มีความยาวของ body เกิน 100 ตัวอักษร

// ส่งผลลัพธ์: Return เป็น Array ของโพสต์ที่ผ่านการกรอง (มีเฉพาะ id และ title ของโพสต์)

// ใช้บล็อก try...catch เพื่อจัดการข้อผิดพลาดทั้งหมดที่เกิดขึ้นในระหว่างการทำงาน และแสดงข้อความแจ้งเตือน

async function fetchAndFilterPosts(userId) {
    console.log(`\n--- Fetching and Filtering Posts for User ${userId} ---`);
    const userUrl = `https://jsonplaceholder.typicode.com/users/${userId}`;
    const postUrl = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

    // 6. ใช้ try...catch เพื่อจัดการข้อผิดพลาดทั้งหมด
    try {
        // 1. Fetch ผู้ใช้
        let userResponse = await fetch(userUrl);

        // 2. ตรวจสอบการมีอยู่ (เช่น 404)
        if (!userResponse.ok) {
            // โยน Error ถ้าผู้ใช้ไม่ถูกพบ
            throw new Error(`User with ID ${userId} not found (Status: ${userResponse.status})`);
        }
        const user = await userResponse.json();
        console.log(`Found user: ${user.name}`);
        
        // 3. Fetch โพสต์ทั้งหมดของผู้ใช้
        let postResponse = await fetch(postUrl);
        if (!postResponse.ok) {
             // โยน Error ถ้าการดึงโพสต์ล้มเหลว
            throw new Error(`Failed to fetch posts (Status: ${postResponse.status})`);
        }
        const allPosts = await postResponse.json();
        console.log(`Fetched ${allPosts.length} total posts.`);

        // 4. กรองข้อมูล (เก็บเฉพาะโพสต์ที่มี body เกิน 100 ตัวอักษร)
        const filteredPosts = allPosts
            .filter(post => post.body.length > 100)
            .map(post => ({ // 5. ส่งผลลัพธ์: มีเฉพาะ id และ title
                id: post.id,
                title: post.title
            }));

        console.log(`Filtered down to ${filteredPosts.length} posts (body length > 100).`);
        
        // 5. Return ผลลัพธ์
        return filteredPosts;

    } catch (error) {
        console.error("Operation Failed:", error.message);
        // หากเกิดข้อผิดพลาด ให้ return เป็น Array ว่าง หรือโยน Error ต่อไปได้
        return []; 
    }
}

// ตัวอย่างการเรียกใช้ (ใช้ .then() เพื่อรับค่าที่ถูก return จาก async function)

// Test Case 1: สำเร็จ (User 1)
fetchAndFilterPosts(1)
    .then(result => {
        console.log("Final Filtered Posts (User 1):", result);
    });

// Test Case 2: ล้มเหลว (User 999)
fetchAndFilterPosts(999)
    .then(result => {
        console.log("Final Filtered Posts (User 999):", result);
    });
