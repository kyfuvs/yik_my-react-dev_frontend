import One_to_zero from "./One_to_zero"
import Three_to_one from "./Three_to_one"

export default function Opposition_code(code) {
    const c6 = code[5]
    const c5 = code[4]
    const c4 = code[3]
    const c3 = code[2]
    const c2 = code[1]
    const c1 = code[0]
    
    const c_up = Three_to_one(c6+c5+c4)
    const c_down = Three_to_one(c3+c2+c1)
    const c_full = c_up + c_down
    // const c_full = c6 + c5 + c4 + c3 + c2 + c1
    return c_full
}