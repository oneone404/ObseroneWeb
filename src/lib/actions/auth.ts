"use server";

import db from "@/lib/db";
import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Helper for hashing using built-in crypto
function hashPassword(password: string) {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
    return `${salt}:${hash}`;
}

function verifyPassword(password: string, storedHash: string) {
    const [salt, hash] = storedHash.split(":");
    const verifyHash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
    return hash === verifyHash;
}

// Manual validation since Zod might be problematic in this environment
function validateSignUp(data: any) {
    if (!data.firstName || data.firstName.length < 2) return { error: "First name must be at least 2 characters" };
    if (!data.lastName || data.lastName.length < 2) return { error: "Last name must be at least 2 characters" };
    if (!data.email || !data.email.includes("@")) return { error: "Invalid email address" };
    if (!data.password || data.password.length < 8) return { error: "Password must be at least 8 characters" };
    return { data };
}

function validateSignIn(data: any) {
    if (!data.email || !data.email.includes("@")) return { error: "Invalid email address" };
    if (!data.password) return { error: "Password is required" };
    return { data };
}

export async function signUp(formData: FormData) {
    const rawData = Object.fromEntries(formData.entries());
    const validatedData = validateSignUp(rawData);

    if (validatedData.error) {
        return { error: validatedData.error };
    }

    const { firstName, lastName, email, password } = validatedData.data;

    try {
        const existingUser = await db.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return { error: "Operator already registered with this credential" };
        }

        const hashedPassword = hashPassword(password);

        await db.user.create({
            data: {
                email,
                password: hashedPassword,
                name: `${firstName} ${lastName}`,
            },
        });

        return { success: "Account initialized. You can now establish connection." };
    } catch (error) {
        console.error("Signup error:", error);
        return { error: "Failed to initialize account. System kernel error." };
    }
}

export async function signIn(formData: FormData) {
    const rawData = Object.fromEntries(formData.entries());
    const validatedData = validateSignIn(rawData);

    if (validatedData.error) {
        return { error: validatedData.error };
    }

    const { email, password } = validatedData.data;

    try {
        const user = await db.user.findUnique({
            where: { email },
        });

        if (!user) {
            return { error: "Invalid operator credentials" };
        }

        const isPasswordMatch = verifyPassword(password, user.password);

        if (!isPasswordMatch) {
            return { error: "Invalid operator credentials" };
        }

        // Simulating session with a cookie
        const cookieStore = await cookies();
        cookieStore.set("obserone-session", JSON.stringify({ id: user.id, email: user.email, name: user.name }), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
        });

    } catch (error) {
        console.error("Signin error:", error);
        return { error: "Authentication failed. Kernel interface error." };
    }

    redirect("/dashboard");
}

export async function signOut() {
    const cookieStore = await cookies();
    cookieStore.delete("obserone-session");
    redirect("/");
}

export async function getSession() {
    const cookieStore = await cookies();
    const session = cookieStore.get("obserone-session");
    if (!session) return null;
    try {
        return JSON.parse(session.value);
    } catch {
        return null;
    }
}
