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
        // console.log(nums[i],nums[i+1])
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
    for (let i = a.length-1; i >= 0; i --) {
        let bitA = Number(a[i])
        let bitB = Number(b[i])
        let total = bitA + bitB + carry
        if (total == 1) {
            carry = 0
            result = "1" + result
        } else if (total == 3) {
            carry = 1
            result = "1" + result
        } else if (total == 2) {
            carry = 1
            result = "0" + result
        } else if (total == 0) {
            carry = 0
            result = "0" + result
        }
        // console.log({ i, bitA, bitB, total, carry, result })

    }

    return result
}

function multiply (a,b) {
    let sum_rows = "0"

    for (let i = b.length - 1; i >= 0; i--) {
        if (b[i] == "1"){
            let row = a + "0".repeat(b.length - 1 - i)
            if (row.length > sum_rows.length) {
                sum_rows = "0".repeat(row.length - sum_rows.length) + sum_rows
            } else {
                row = "0".repeat(sum_rows.length - row.length) + row
            }
            console.log(row, sum_rows)
            sum_rows = sum(row,sum_rows)
        }
    }
    return sum_rows
}

function bin_to_int (num) {
    let pow = 0
    let result = 0
    for (let i = num.length - 1; i >= 0; i--) {
        result += num[i] * 2 ** pow
        pow += 1
    }
    return result
}

function int_to_bin (num) {
    let result = ""
    
    while (num != 0) {
        result = (num % 2) + result
        num = Math.trunc(num / 2)
    }
    
    return result
    
}

// 375 = 5 * 1 + 7 * 10 + 3 * 100
//       5 * 10^0 + 7 * 10^1 + 3 * 10^2 

// 010 = 0 * 2^2 + 1 * 2^1 + 0 * 2^0 = 0 + 2 + 0 = 2
// 2 = 
// (5 * 10^0) / 10 + (7 * 10^0) + (3 * 10^1)
// Math.trunc(7 / 2)
const d = 123
console.log(int_to_bin(d))

const c = "1111011"
console.log(bin_to_int(c))

// const a = "1111"
// const b = "0001"
// console.log(sum(a,b))
// console.log(multiply(a,b))

// отладить печать строки - done
// HW написать функцию которая делает перемножение также в столбик (для этого необходимо сложение) - done
// HW посмотреть видео о том что такое дополнительный код (представление отриц чисел в двоичном коде)