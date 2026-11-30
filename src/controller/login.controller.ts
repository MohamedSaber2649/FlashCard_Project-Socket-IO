import { ApplicationError } from "../lib/errors.ts";
import { Env } from "../lib/env.ts";
import { UserRebository } from "../Repositories/user.repository.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
export class LoginService {
    private userRebository: UserRebository;
    // Dependency Injection
    constructor() {
        this.userRebository = new UserRebository();
    }
    // create a new user in database
    async login(email: string, password: string) {
        // find if user is exsit or not?
        const [exsitingUser] = await this.userRebository.findByEmail(email);
        // check email
        if (!exsitingUser) {
            throw new ApplicationError("Email or password is invalid", 401)
        }
        //check password if true or not
        const checkpass = await bcrypt.compare(password, exsitingUser.password_hash)
        if (!checkpass) {
            throw new ApplicationError("Email or password is invalid", 401)
        }
        // generate the token
        const token = jwt.sign({ userId: exsitingUser.id, email: exsitingUser.email }, Env.JWT_SECRET, { expiresIn: "7d" })
        return { token, user: exsitingUser }
    }
}

