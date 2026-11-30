cmake_minimum_required(VERSION 3.20)
project(NTHNative LANGUAGES C CXX)
set(CMAKE_CXX_STANDARD 17)
find_package(Python3 REQUIRED COMPONENTS Interpreter)
include(FetchContent)
set(BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
FetchContent_Declare(raylib GIT_REPOSITORY https://github.com/raysan5/raylib.git GIT_TAG 5.5)
FetchContent_MakeAvailable(raylib)
set(NTH_CSS "${CMAKE_CURRENT_SOURCE_DIR}/example.css" CACHE FILEPATH "CSS input")
add_custom_command(OUTPUT "${CMAKE_CURRENT_BINARY_DIR}/generated.cpp"
 COMMAND Python3::Interpreter "${CMAKE_CURRENT_SOURCE_DIR}/compiler.py" "${NTH_CSS}" -o "${CMAKE_CURRENT_BINARY_DIR}/generated.cpp"
 DEPENDS "${NTH_CSS}" "${CMAKE_CURRENT_SOURCE_DIR}/compiler.py" VERBATIM)
add_executable(nth-native "${CMAKE_CURRENT_BINARY_DIR}/generated.cpp")
target_link_libraries(nth-native PRIVATE raylib)
