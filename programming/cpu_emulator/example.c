#include <stdio.h>

unsigned int num = 4294967295;

int main () {
    printf("%u\n", num);
    num = num + 1;
    printf("%u\n", num);
}

