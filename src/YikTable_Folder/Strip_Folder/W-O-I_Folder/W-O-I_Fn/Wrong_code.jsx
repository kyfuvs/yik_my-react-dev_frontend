import One_to_zero from "./One_to_zero"
import Three_to_one from "./Three_to_one"

export default function Wrong_code(code) {
    const c6 = One_to_zero(code[0]) 
    const c5 = One_to_zero(code[1]) 
    const c4 = One_to_zero(code[2]) 
    const c3 = One_to_zero(code[3]) 
    const c2 = One_to_zero(code[4]) 
    const c1 = One_to_zero(code[5]) 
    const c_up = Three_to_one(c6+c5+c4)
    const c_down = Three_to_one(c3+c2+c1)
    const c_full = c_up + c_down
    return c_full
}