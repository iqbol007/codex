package main

import (
	"flag"
	"fmt"
	"strings"
)

var newPtr = flag.String("name", "anonimus", "имя по умолчанию")
var upperPtr = flag.Bool("upper", false, "Ввыводить тект в верхнем регистре")
var helpPtr = flag.Bool("help", false, "")

func main() {
	flag.Parse()
	var name string
	fmt.Print("имя: ")
	fmt.Scanln(&name)

	var newName string
	if name == "" {
		newName = *newPtr
	} else {
		newName = name
	}

	massage := "Hello " + newName

	if *upperPtr {
		massage = strings.ToUpper(massage)
	}

	if *helpPtr {
		fmt.Println("-upper (Ввыводить тект в верхнем регистре)")
		fmt.Println("-help (описание программы)")
	} else {
		fmt.Println(massage)
	}

}
