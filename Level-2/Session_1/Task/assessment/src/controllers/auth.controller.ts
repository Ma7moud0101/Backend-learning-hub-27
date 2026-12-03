import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user.model";
import { generateToken } from "../utils/token";

export const register = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, email, password from req.body
  // TODO: missing fields -> 400
  // TODO: email already exists -> 400
  // TODO: hash password with bcrypt (10 rounds)
  // TODO: User.create(...)
  // TODO: 201 { message: "User registered successfully" }
  // TODO: wrap in try/catch -> 500
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name: name.trim(), email: normalizedEmail, password: hashedPassword });

    return res.status(201).json({ message: "User registered successfully" });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
  
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read email, password from req.body
  // TODO: find user by email; not found -> 401 "Invalid credentials"
  // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
  // TODO: generateToken({ id, email, role })
  // TODO: 200 { token }
  // TODO: wrap in try/catch -> 500
  try {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return res.status(200).json({ token });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};
