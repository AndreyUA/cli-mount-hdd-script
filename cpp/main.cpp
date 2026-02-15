#include <cstdlib>
#include <iostream>

int main() {
    std::cout << "Mounting was started" << std::endl;
    system("/usr/local/bin/usb-connect.sh");
    std::cout << "Mounting completed" << std::endl;
    return 0;
}
