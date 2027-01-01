// cpu-emulator / low-level

const address_size = 10
const cell_size = 16
const cell_num = 2 ** address_size

// 16 bit = 4 bit operation; 2 bit address mode; 10 number

const operations = {
    "0000": "HALT",  //halt execution
    "0001": "LOAD",  //load from memory
    "0010": "STORE", //store to memory
    "0011": "CALL",  //branch to procedure
    "0100": "BR",    //unconditional branch
    "0101": "BREQ",  //branch if ac = 0
    "0110": "BRGE",  //branch if ac ⩾ 0
    "0111": "BRLT",  //branch if ac < 0
    "1000": "ADD",   //integer addition
    "1001": "SUB",   //integer subtraction
    "1010": "MUL",   //integer multiplication
    "1011": "DIV",   //integer division
}

const ad_mode = {
    "00": "",  // direct
    "01": "=", // immediate
    "10": "$", // indexed
    "11": "@", // indirect
}


function factorial (num) {
    let result = 1
    for (let i = 2; i <= num; i ++) {
        result = result * i
    }
    return result
}

num = 5
console.log(factorial(num))

function sorted (nums) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > nums[i+1]) {
            return false
        }
    }
    return true
}

nums = [1,2,3,4]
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
            //console.log(row, sum_rows)
            sum_rows = sum(row,sum_rows)
        }
    }
    return sum_rows.slice(-cell_size).padStart(cell_size, "0")
}

function divide (a,b) {
    let result  = ""
    let remainder = ""
    let divisor = b

    if (!divisor.includes("1")) {
        return "division by zero"
    }

    for (let i = 0; i < a.length; i++) {
        remainder = remainder + a[i]
        
        if (remainder.length > divisor.length) {
            divisor = "0".repeat(remainder.length - divisor.length) + divisor
        } else {
            remainder = "0".repeat(divisor.length - remainder.length) + remainder
        }
        if (remainder >= divisor) {
            remainder = bin_subtr(remainder, divisor)
            result = result + "1"
        } else {
            result = result + "0"
        }
    }
    return {result, remainder}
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

function bin_to_signint (num) {
    if (num[0] == 0) {
        return bin_to_int(num)
    }

    let mod = twos_complement(num)
    let result = bin_to_int(mod)

    return -result
}

function extend(num, size) {
    if (num.length < size) {
        return num.padStart(size, "0")
    }
    else if (num.length > size) {
        console.log("Error: length is more than size");
        process.exit(1); 
    }
}

function int_to_bin (num, size) {
    let result = ""
    
    while (num != 0) {
        result = (num % 2) + result
        num = Math.trunc(num / 2)
    }
    return extend(result, size)
}

function increment (num) {
    let one = "0".repeat(num.length - 1) + "1"
    return sum(num, one)
}

function twos_complement(num) {
    let sub = [...num].map((item) => item == "0" ? "1" : "0").join('')
    let one = "0".repeat(sub.length - 1) + "1"

    return sum(sub, one)
}

function bin_subtr (a,b) {
    return sum(a,twos_complement(b))
}

function to_mnemonic(num) {
    let command = num.slice(0,4)
    let mode = num.slice(4,6)
    let number = num.slice(6,17)
    let result = ""

    if (command in operations) {
        result += operations[command] + " "
    }
    if (mode in ad_mode) {
        result += ad_mode[mode] 
    }
    result += bin_to_int(number)

    return result

}

// Look up the bit pattern for a mnemonic or addressing mode, e.g. "ADD" → "1000".
function getKeyByValue(obj, value) {
    return Object.keys(obj).find(key => obj[key] === value);
}

function to_binary(num) {
    if (num.trim() === "HALT") {
        return "0".repeat(cell_size)
    }

    let regex = /\s*([A-Z]+)\s+([=$@]?)([0-9]+)/
    let match = num.match(regex)

    if (!match) return null;

    let command = getKeyByValue(operations,`${match[1]}`)
    let mode = getKeyByValue(ad_mode,`${match[2]}`)
    let number = int_to_bin(`${match[3]}`, 10)

    return command + mode + number

}

function create_memory(cell_num, cell_size) {
    return Array(cell_num).fill("0".repeat(cell_size))
}

function print_memory(memory, start, end) {
    let piece = memory.slice(start, end)

    for (let i = 0; i < piece.length; i++) {
        console.log("addr: " + (start + i) + " " + "bin: " + piece[i] + " " + "int: " + bin_to_int(piece[i]) + " " + "mnemonic: " + to_mnemonic(piece[i]))
    }
}

function execute() {
    let PC = "0".repeat(10)
    let MAR = "0".repeat(10)
    let MBR = "0".repeat(cell_size)
    let IR = "0".repeat(cell_size)
    let AC = "0".repeat(cell_size)
    let memory = create_memory(cell_num, cell_size)

    // memory[0] = to_binary("LOAD =10")
    // memory[1] = to_binary("SUB =1")
    // memory[2] = to_binary("BREQ 4")
    // memory[3] = to_binary("BR 1")
    // memory[4] = to_binary("HALT")

    memory[0]  = to_binary("LOAD =5")
    memory[1]  = to_binary("CALL 14")
    memory[2]  = to_binary("SUB =10")
    memory[3]  = to_binary("HALT")
    memory[14] = "0".repeat(cell_size)
    memory[15] = to_binary("LOAD =5")
    memory[16] = to_binary("STORE 28")
    memory[17] = to_binary("SUB =1")
    memory[18] = to_binary("BREQ 24")
    memory[19] = to_binary("STORE 27")
    memory[20] = to_binary("MUL 28")
    memory[21] = to_binary("STORE 28")
    memory[22] = to_binary("LOAD 27")
    memory[23] = to_binary("BRGE 17")
    memory[24] = to_binary("LOAD 28")
    memory[25] = to_binary("BR @14")
    memory[26] = to_binary("HALT")
    memory[27] = "0".repeat(cell_size)  // between
    memory[28] = "0".repeat(cell_size)  // result

    print_memory(memory, 0, 28)

    let exit = false

    while (!exit) {
        // fetch:
        MAR = PC
        MBR = memory[bin_to_int(MAR)]
        IR = MBR

        // effective addressing:
        let OP = IR.slice(0,4)
        let MODE = IR.slice(4,6)
        let ADDR = IR.slice(6,16)

        // direct
        if (MODE == "00") {
            MAR = ADDR
        }
        // immediate
        else if (MODE == "01") {
            MAR = ADDR
            MBR = MAR.padStart(cell_size, "0")
        }
        // indirect
        else if (MODE == "11") {
            MAR = ADDR
            MBR = memory[bin_to_int(MAR)]
            MAR = MBR.slice(6,16)
        }

        // update PC
        PC = sum(PC, "1".padStart(10, "0"))

        // execute
        // HALT
        if (OP == "0000") {
            exit = true
        }
        // LOAD
        if (OP == "0001") { 
            if (MODE != "01") {
                MBR = memory[bin_to_int(MAR)]
            }
            AC = MBR
        }
        // STORE
        if (OP == "0010") { 
            MBR = AC
            memory[bin_to_int(MAR)] = MBR
        }
        // BR
        if (OP == "0100") { 
            PC = MAR
        }
        // BREQ
        if (OP == "0101") { 
            if (AC == "0".repeat(cell_size)) {
                PC = MAR
            }
        }
        // BRGE
        if (OP == "0110") { 
            if (AC[0] == "0") {
                PC = MAR
            }
        }
        // BRLT
        if (OP == "0111") { 
            if (AC[0] == "1") {
                PC = MAR
            }
        }
        // ADD
        if (OP == "1000") { 
            if (MODE != "01") {
                MBR = memory[bin_to_int(MAR)]
            }
            AC = sum(AC, MBR)
        }
        // SUB
        if (OP == "1001") { 
            if (MODE != "01") {
                MBR = memory[bin_to_int(MAR)]
            }
            AC = bin_subtr(AC, MBR)
        }
        // MUL
        if (OP == "1010") { 
            if (MODE != "01") {
                MBR = memory[bin_to_int(MAR)]
            }
            AC = multiply(AC, MBR)
        }
        // DIV
        if (OP == "1011") { 
            if (MODE != "01") {
                MBR = memory[bin_to_int(MAR)]
            }
            AC = divide(AC, MBR).result
        }
        // CALL
        if (OP == "0011") {
            MBR = extend(PC, cell_size)
            memory[bin_to_int(MAR)] = MBR
            PC = MAR
            PC = increment(PC)
        }
 
        console.log({
            instruction: to_mnemonic(IR),
            PC: bin_to_int(PC),
            MAR: bin_to_int(MAR),
            MBR: bin_to_int(MBR),
            AC: bin_to_int(AC)
        })

    }
}

execute()


// 375 = 5 * 1 + 7 * 10 + 3 * 100
//       5 * 10^0 + 7 * 10^1 + 3 * 10^2 

// 010 = 0 * 2^2 + 1 * 2^1 + 0 * 2^0 = 0 + 2 + 0 = 2
// 2 = 
// (5 * 10^0) / 10 + (7 * 10^0) + (3 * 10^1)
// Math.trunc(7 / 2)
// const d = 123
// console.log(int_to_bin(d))

// const c = "1111011"
// console.log(bin_to_int(c))

// const a = int_to_bin(425)
// const b = int_to_bin(491)
// const bin = (bin_subtr(a,b))
// console.log(bin_to_signint(bin))
// console.log(bin_to_int("1"))

// const q = "101"
// const w = "01"

// console.log(divide(q,w))

// console.log(bin_to_signint(bin))
// console.log(sum(a,b))
// console.log(multiply(a,b))

// отладить печать строки - done
// HW написать функцию которая делает перемножение также в столбик (для этого необходимо сложение) - done
// HW посмотреть видео о том что такое дополнительный код (представление отриц чисел в двоичном коде)

// 373 - 185 
// 999 - 185
//  999
// -185
//  814 - nines complement
// 814 + 1 = 815 - tens complement
// 815 + 373 = 188 - 1 вышла за "сетку" 

// 373 - 185 = 
// 373 - 185 + 1000 - 1000
// 373 - 185 + 999 + 1 - 1000
// 373 + 999 - 185 + 1 - 1000
// 373 + 815 - 1000
// 1188 - 1000 = 188

// 1110 - 0101
// 1111 - 0101

//  1111
// -0101
// =1010 + 1 = 1011
// 1110 + 1011 = 

//  1110
// +1011
// =1001 - 1 в начале за границей, убираем ее

// Dijkstra "toilets" - объяснит почему map лучше for
// mathematics for programming computers: прочитать страницы 34-36 раздел the complement method

// 425 - 491 + 1000 - 1000
// 425 - 491 + 999 + 1 - 1000
// 425 + 999 - 491 + 1 - 1000
// 425 + 508 + 1 - 1000
// 933 + 1 - 1000
// 934 - 1000
// 1000 = 999 + 1
// 999 - 934 = -65 + 1 = -66

// 00000000
// 10000001 

// почитать:
// Компьютер Сетунь - работал на троичной системе счисления --
// manchester baby -- 
// HW вспомнить школьные алгоритмы деления в столбик, прочитать про аналог деления в столбик для двоичной системы --
// реализовать деление для двоичной системы --

// доделать to_binary --
// почитать книгу до 19 страницы по внутренней нумерации --
// регулярки - https://regexcrossword.com --

// До появления электронных компьютеров computer был профессией.
// Во время Второй мировой войны женщины-вычислители
// выполняли сложные математические расчеты.
//
// Фейнман описывает, как Стэнли Фрэнкел организовал
// вычислительную систему из машин IBM, а до их доставки
// программу отлаживали на людях, каждый из которых
// выполнял отдельную арифметическую операцию.
//
// Идея разделения памяти и процессора появилась
// еще у Чарльза Бэббиджа в 1830-х годах.
//
// Почитать: Human Computers, Stanley Frankel,
// Analytical Engine, ENIAC, EDVAC, Manchester Baby.

// HW - при печати памяти, также печатать адрес ячеек -- 
// сделать программу на этом процессоре, которая считает от 10 до 0 в обратном порядке --
// на основе этого сделать факториал --

// program
// HALT
// data

// HW:
// time of unix, Brian Kernigan
// загрузить программу из файла - добавить команду "DATA <num>"
// написать функцию вычисления чисел Фибоначчи AC -> AC (функция принимает индекс числа, возвращает это число)
// стандартный способ реализации перевести на assembly