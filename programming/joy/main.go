package main

import (
	"fmt"
	"os"
	"strconv"
)

type Node struct {
	Val  any
	Next *Node
}

func convert(a []any) *Node {
	var b *Node

	for i := len(a) - 1; i >= 0; i-- {
		switch v := a[i].(type) {
		case int, string:
			b = &Node{
				Val:  a[i],
				Next: b,
			}
		case []any:
			b = &Node{
				Val:  convert(v),
				Next: b,
			}
		}
	}
	return b
}

func print_list(head *Node) {
	for head != nil {
		print_value(head.Val)
		if head.Next != nil {
			fmt.Print(" ")
		}
		head = head.Next
	}
}

func print_array(a []any) {
	for i := 0; i < len(a); i++ {
		print_value(a[i])
		if i != len(a)-1 {
			fmt.Print(" ")
		}
	}
}

func print_value(value any) {
	switch v := value.(type) {
	case int, string:
		fmt.Print(v)
	case *Node:
		fmt.Print("[")
		print_list(v)
		fmt.Print("]")
	}
}

func take_1_element(stack []any) (any, []any) {
	if len(stack) < 1 {
		fmt.Println("Less than 1 element on stack")
		os.Exit(1)
	}
	return stack[len(stack)-1], stack[:len(stack)-1]
}

func take_1_int(stack []any) (int, []any) {
	a, stack := take_1_element(stack)
	aInt, ok := a.(int)
	if !ok {
		fmt.Print("Error: expected int, got ")
		print_value(a)
		fmt.Printf(" (type: %T)\n", a)
		os.Exit(1)
	}
	return aInt, stack
}

func take_1_non_empty_list(stack []any) (*Node, []any) {
	a, stack := take_1_element(stack)
	aNode, ok := a.(*Node)

	if !ok {
		fmt.Print("Error: expected *Node, got ")
		print_value(a)
		fmt.Printf(" (type: %T)\n", a)
		os.Exit(1)
	}
	if aNode == nil {
		fmt.Println("Error: list is empty")
		os.Exit(1)
	}
	return aNode, stack
	// Проверяем тип

	// Проверяем, что список не пуст

	// Возвращаем список и оставшийся стек
}

func take_2_elements(stack []any) (any, any, []any) {
	if len(stack) < 2 {
		fmt.Println("Less than 2 elements on stack")
		os.Exit(1)
	}
	return stack[len(stack)-2], stack[len(stack)-1], stack[:len(stack)-2]
}

func take_2_ints(stack []any) (int, int, []any) {
	a, b, stack := take_2_elements(stack)
	aInt, ok := a.(int)
	if !ok {
		fmt.Print("Error: expected int, got ")
		print_value(a)
		fmt.Printf(" (type: %T)\n", a)
		os.Exit(1)
	}
	bInt, ok := b.(int)
	if !ok {
		fmt.Print("Error: expected int, got ")
		print_value(b)
		fmt.Printf(" (type: %T)\n", b)
		os.Exit(1)
	}
	return aInt, bInt, stack
}

func take_3_elements(stack []any) (any, any, any, []any) {
	if len(stack) < 3 {
		fmt.Println("Less than 3 elements on stack")
		os.Exit(1)
	}
	return stack[len(stack)-3], stack[len(stack)-2], stack[len(stack)-1], stack[:len(stack)-3]
}

func concat_recursion(a *Node, b *Node) *Node {
	if a == nil {
		return b
	}

	return &Node{
		Val:  a.Val,
		Next: concat_recursion(a.Next, b),
	}
}

// func empty_list (a *Node) bool {

// }

func evalPNR(head *Node) []any {
	var stack []any
	var a, b, c any
	var d *Node
	var aInt, bInt int

	dict := map[string]*Node{
		"+":      nil,
		"-":      nil,
		"/":      nil,
		"*":      nil,
		"=":      nil,
		">":      nil,
		"<":      nil,
		"neg":    nil,
		"swap":   nil,
		"first":  nil,
		"rest":   nil,
		"dup":    nil,
		"cons":   nil,
		"true":   nil,
		"false":  nil,
		"if":     nil,
		"empty":  nil,
		"rot":    nil,
		"define": nil,
		"drop":   nil,
		"stop":   nil,
	}

	step := 1

	for curr := head; curr != nil; {

		fmt.Printf("step %d (element: ", step)
		print_value(curr.Val)
		fmt.Printf(")\n")
		fmt.Print("  stack:    ")
		if len(stack) == 0 {
			fmt.Println("empty")
		} else {
			print_array(stack)
			fmt.Println()
		}

		fmt.Print("  remainder: ")
		if curr.Next == nil {
			fmt.Println("empty")
		} else {
			print_list(curr.Next)
		}
		println()
		step++

		switch v := curr.Val.(type) {
		case int:
			stack = append(stack, v)
			curr = curr.Next
		case *Node:
			stack = append(stack, v)
			curr = curr.Next
		case string:
			switch v {
			case "+":
				aInt, bInt, stack = take_2_ints(stack)
				stack = append(stack, aInt+bInt)
				curr = curr.Next
				fmt.Println(aInt, bInt, stack)
			case "-":
				aInt, bInt, stack = take_2_ints(stack)
				stack = append(stack, aInt-bInt)
				curr = curr.Next
			case "=":
				aInt, bInt, stack = take_2_ints(stack)
				if aInt == bInt {
					stack = append(stack, "true")
				} else {
					stack = append(stack, "false")
				}
				curr = curr.Next
			case ">":
				aInt, bInt, stack = take_2_ints(stack)
				if aInt > bInt {
					stack = append(stack, "true")
				} else {
					stack = append(stack, "false")
				}
				curr = curr.Next
			case "<":
				aInt, bInt, stack = take_2_ints(stack)
				if aInt < bInt {
					stack = append(stack, "true")
				} else {
					stack = append(stack, "false")
				}
				curr = curr.Next
			case "*":
				aInt, bInt, stack = take_2_ints(stack)
				stack = append(stack, aInt*bInt)
				curr = curr.Next
			case "/":
				aInt, bInt, stack = take_2_ints(stack)
				if bInt == 0 {
					fmt.Println("Error: can't divide by zero")
					os.Exit(1)
				}
				stack = append(stack, aInt/bInt)
				curr = curr.Next
			case "neg":
				aInt, stack = take_1_int(stack)
				stack = append(stack, -aInt)
				curr = curr.Next
			case "swap":
				a, b, stack = take_2_elements(stack)
				stack = append(stack, b, a)
				curr = curr.Next
			case "first":
				d, stack = take_1_non_empty_list(stack)
				stack = append(stack, d.Val)
				curr = curr.Next
			case "rest":
				d, stack = take_1_non_empty_list(stack)
				stack = append(stack, d.Next)
				curr = curr.Next
			case "dup":
				a, stack = take_1_element(stack)
				stack = append(stack, a)
				stack = append(stack, a)
				curr = curr.Next
			case "rot":
				a, b, c, stack = take_3_elements(stack)
				stack = append(stack, b, c, a)
				curr = curr.Next
			case "cons":
				a, b, stack = take_2_elements(stack)
				list, ok := b.(*Node)
				if !ok {
					fmt.Println("Error: second argument needs to be list")
					os.Exit(1)
				}
				d = &Node{
					Val:  a,
					Next: list,
				}
				stack = append(stack, d)
				curr = curr.Next
			case "true", "false":
				stack = append(stack, v)
				curr = curr.Next
			case "if":
				a, b, c, stack = take_3_elements(stack)
				curr = curr.Next
				fmt.Println(a, b, c)
				if a == "true" {
					curr = concat_recursion(b.(*Node), curr)
				}

				if a == "false" {
					curr = concat_recursion(c.(*Node), curr)
				}
			case "empty":
				a, stack = take_1_element(stack)
				list, ok := a.(*Node)
				if !ok {
					fmt.Print("Error: expected *Node, got ")
					print_value(a)
					fmt.Printf(" (type: %T)\n", a)
					os.Exit(1)
				}
				if list == nil {
					stack = append(stack, "true")
				} else {
					stack = append(stack, "false")
				}
				curr = curr.Next
			case "define":
				d, stack = take_1_non_empty_list(stack)
				name, ok := d.Val.(string)
				if !ok {
					fmt.Println("Error: name should be string")
					os.Exit(1)
				}
				if d.Next != nil {
					if _, ok := dict[name]; ok {
						fmt.Println("Error: variable name incorrect(reserved)")
						os.Exit(1)
					}
				} else {
					fmt.Println("Error: funcation can't be only name")
					os.Exit(1)
				}
				dict[name] = d.Next
				curr = curr.Next
			case "drop":
				a, stack = take_1_element(stack)
				curr = curr.Next
			case "stop":
				fmt.Println("Program stopped")
				os.Exit(0)
			case "i":
				a, stack = take_1_element(stack)
				curr = concat_recursion(a.(*Node), curr.Next)
			default:
				if body, ok := dict[v]; !ok {
					fmt.Printf("Error: unknown command %q\n", v)
					os.Exit(1)
				} else {
					curr = concat_recursion(body, curr.Next)
				}
			}
		}

	}
	return stack

}

func split(input string) []any {
	var result []any
	start := -1
	for i := 0; i <= len(input); i++ {
		isDelimiter := i == len(input) || input[i] == ' ' || input[i] == '\t' || input[i] == '\n' || input[i] == '\r'
		isBracket := i < len(input) && (input[i] == '[' || input[i] == ']')

		if !isDelimiter && !isBracket && start == -1 {
			start = i
		} else if (isDelimiter || isBracket) && start != -1 {
			token := input[start:i]
			start = -1

			if num, err := strconv.Atoi(token); err == nil {
				result = append(result, num)
			} else {
				result = append(result, token)
			}
		}
		if isBracket {
			result = append(result, string(input[i]))
		}
	}

	return result
}

func groupTokens(tokens []any) []any {
	var stack [][]any
	stack = append(stack, []any{})

	for _, token := range tokens {
		switch token {
		case "[":
			stack = append(stack, []any{})
		case "]":
			subarr := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			stack[len(stack)-1] = append(stack[len(stack)-1], subarr)
		default:
			stack[len(stack)-1] = append(stack[len(stack)-1], token)
		}

	}
	return stack[0]
}

func isValid(s string) bool {
	stack := []rune{}
	pairs := map[rune]rune{
		']': '[',
		'}': '{',
		')': '(',
	}

	for _, ch := range s {
		openBracket, isClosing := pairs[ch]

		if ch == '(' || ch == '{' || ch == '[' {
			stack = append(stack, ch)
		} else if isClosing {
			if len(stack) > 0 && stack[len(stack)-1] == openBracket {
				stack = stack[:len(stack)-1]
			} else {
				return false
			}
		}
	}
	return len(stack) == 0
}

func main() {

	if len(os.Args) < 2 {
		fmt.Println("Usage: go run main.go <path_to_file>")
		os.Exit(1)
	}
	filePath := os.Args[1]
	data, err := os.ReadFile(filePath)
	if err != nil {
		fmt.Printf("Cant open %s: %v\n", filePath, err)
		os.Exit(1)
	}

	sourceCode := string(data)

	if !isValid(sourceCode) {
		fmt.Println("invalid brackets")
		return
	}
	tokens := split(sourceCode)
	group := groupTokens(tokens)
	head := convert(group)

	print_list(head)
	fmt.Println()

	result := evalPNR(head)
	print_array(result)
	fmt.Println()

}

// 1 + 2
// 1 2 + - обратная Польская запись

// 1 2 + 3 -

// (3 + 2) * 4
// 3 2 + 4 *

// 4 * (3 + 2)
// 4 3 2 + *

// (3 + 2) * (1 + 4)
// 3 2 + 1 4 + *

// HW 1: дописать функции конвертации и печати этого списка - done
// посмотреть на вики - алгоритм вычисления обратной польской записи (stack, slice/list без разницы) - done
// написать функцию которая берет список и возвращает число(вычислитель обратной польской записи) - done

// Clojure диалект LISP
// SKIM - среда DR racket для работы с книгой Structure and Interpretation of Computer Programs(SICP) -> https://web.mit.edu/6.001/6.037/sicp.pdf)

// HW 2: реализовать свой split(), для считывания с клавиатуры выражения, которое надо сконвертировать в список
// split должен нормально реагировать когда есть лишние пробелы(trim), включая лишний пробел на конце строки
// -> функция конвертации строки в список

// программа должна печатать шаги которые она делает, при каждом действии выводить стек и остаток программы, который еще не вычислен

// HW 3: конвертацию из строки в список с подсписками
// перед этим потренироваться на задачке: нужно выяснить что скобки сбалансированы в записи типа [1 2 3] * [1 2 3]
// у каждой открывающей есть своя закрывающая
// подсказка: для этого нужен стэк
// split надо модифицировать так, чтобы квадратные скобки воспринимал как пробелы, но при этом добавлял в результирующий массив

// HW 4: отладить операцию cons - done
// на этом же языке программы:
// 1. есть список [1 2 3 4] нужно преобразовать его в [1 3 4] (удалить второй элемент) - [1 2 3 4] dup rest rest swap first swap cons
// 2. тоже самое, только переставить первые два элемента местами [1 2 3 4] -> [2 1 3 4] - [1 2 3 4] dup rest first swap dup first swap rest rest cons cons
// добавить на Go, реакцию остановки, при пустом списке(напр. first/rest нельзя использовать если список пустой)
// проверки если арифметические операции применяются не к числам, писать ошибку - программа не должна падать от ошибки Go, она должна падать под моим контролем()

// true [1 2 +] [3 4 *] if
//
// RL wrap поставить через brew - done

// HW 5: сделать создание новых функций
// [sq dup *] define -> сохраняется в словарь
// 3 sq
// если получится это сделать, дальше:
// закодировать функцию которая считает длину списка(define) - функция разложится на мелкие операции(как выполняется рекурсия в реальном времени)

// лимит на этом языке сделаем для себя - закодировать quick_sort

// list len - 		   [len dup empty [drop 0] [rest len 1 +] if] define [1 2 3] len
// list last element - [last dup rest empty [first] [rest last] if] define [1 2 3] last

// HW 6:
// 1. Добавить считывание программы из файла (для запуска множества функций) - done
// 2. Название файла берется из аргументов командной строки
// 3. Функции добавить:
// 1. сумма элементов списка - done
// 2. возврат элемента по номеру(num, [1 2 3] - подумать, от порядка может зависеть определение функции, посмотреть как удобнее) - done
// 3. Удалить последний элемент списка [1 2 3]
// удалять элементы, а потои их склеивать через cons, так чтобы последний элемент не попал в эту "склейку"

// сделать функцию stop(базовый набор): останавливать программу, должен застыть на том моменте где я вставил stop
// таким образом можно запускать условие с базовой веткой stop и смореть в момент выполнения на стек -> дописывать функцию дальше исходя из stop

// HW в питоне надо проработать тему функций высшего порядка(lambda)
// сделать функцию filter на joy
