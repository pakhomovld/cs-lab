// cpu-emulator / low-level

// for (let i = 0; i < 10; i ++){
//     console.log("Hello world")
// }

function factorial (num) {
    let result = 1
    for (let i = 2; i <= num; i ++) {
        result = result * i
    }
    return result
}

num = 5
console.log(factorial(num))

nums = [1,2,3,4]

function sorted (nums) {
    for (let i = 0; i < nums.length; i++) {
        console.log(nums[i],nums[i+1])
        if (nums[i] > nums[i+1]) {
            return false
        }
    }
    return true
}

console.log(sorted(nums))


function sum (a,b) {
    let result = ""
    let carry = 0
    console.assert(a.length == b.length, "a len not equal to b len")
    for (let i = a.length-1; i > a.length; i --) {
        if (a[i] + b[i] + carry == 1) {
            carry = 0
            result = result + "1"
        } else if (a[i] + b[i] + carry == 3) {
            carry = 1
            result = result + "1"
        } else if (a[i] + b[i] + carry == 2) {
            carry = 1
            result = result + "0"
        } else if (a[i] + b[i] + carry == 0) {
            carry = 0
            result = result + "0"
        }
    }
    return result
}

a = "101"
b = "010"
console.log(sum(a,b))

// отладить печать строки
// HW написать функцию которая делает перемножение также в столбик (для этого необходимо сложение)
