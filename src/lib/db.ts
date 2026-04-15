import fs from "fs";
import path from "path";

// Đường dẫn file lưu trữ dữ liệu giả lập
const DB_PATH = path.join(process.cwd(), "prisma", "mock_db.json");

// Khởi tạo file nếu chưa có
if (!fs.existsSync(DB_PATH)) {
    if (!fs.existsSync(path.dirname(DB_PATH))) {
        fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [], logs: [] }, null, 2));
}

const db = {
    user: {
        findUnique: async ({ where }: any) => {
            const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
            return data.users.find((u: any) => u.email === where.email) || null;
        },
        create: async ({ data }: any) => {
            const dbData = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
            const newUser = { id: Math.random().toString(36).substr(2, 9), ...data, createdAt: new Date() };
            dbData.users.push(newUser);
            fs.writeFileSync(DB_PATH, JSON.stringify(dbData, null, 2));
            return newUser;
        }
    }
};

export default db;
