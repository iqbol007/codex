package main

import (
	"example/internal/banner"
	"fmt"
)

func init() {
	fmt.Println(banner.Text())
}

func main() {
	fmt.Println(banner.Text())
}
