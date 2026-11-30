import { ApplicationError } from "../lib/errors.ts";
import { UserRebository } from "../Repositories/user.repository.ts";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";
import { Env } from "../lib/env.ts";
export class RegisterService {
    private userRebository: UserRebository;
    // Dependency Injection
    constructor() {
        this.userRebository = new UserRebository();
    }
    // create a new user in database
    async Register(email: string, password: string) {
        // find if user is exsit or not?
        const exsitingUser = await this.userRebository.findByEmail(email);
        if (exsitingUser.length > 0)
            throw new ApplicationError("Email already exists", 409);
        // passwordHash
        const passwordHash = await bcrypt.hash(password, 10);
        // create the user
        const user = await this.userRebository.createUser(email, passwordHash)
        if (!user) {
            throw new ApplicationError("Failed to create user", 500);
        }
        // generate the token
        const token = jwt.sign({ userId: user.id, email: user.email }, Env.JWT_SECRET, { expiresIn: "7d" })
        return { user, token };
    }
}

