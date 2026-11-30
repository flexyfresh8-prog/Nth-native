cmake_minimum_required(VERSION 3.20)
project(NthNative LANGUAGES C CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

find_program(NTH_NODE_EXECUTABLE NAMES node REQUIRED)
find_program(NTH_NPM_EXECUTABLE NAMES npm npm.cmd REQUIRED)
execute_process(COMMAND "${NTH_NPM_EXECUTABLE}" run build
  WORKING_DIRECTORY "${CMAKE_CURRENT_SOURCE_DIR}"
  RESULT_VARIABLE NTH_BUILD_RESULT)
if(NOT NTH_BUILD_RESULT EQUAL 0)
  message(FATAL_ERROR "The TypeScript compiler build failed.")
endif()

set(NTH_GENERATED_CPP "${CMAKE_CURRENT_BINARY_DIR}/generated.cpp")
add_custom_command(OUTPUT "${NTH_GENERATED_CPP}"
  COMMAND "${NTH_NODE_EXECUTABLE}" "${CMAKE_CURRENT_SOURCE_DIR}/dist/compiler/cli.js"
          "${CMAKE_CURRENT_SOURCE_DIR}/examples/index.html"
          --css "${CMAKE_CURRENT_SOURCE_DIR}/examples/styles.css"
          --out "${NTH_GENERATED_CPP}"
  WORKING_DIRECTORY "${CMAKE_CURRENT_SOURCE_DIR}"
  DEPENDS examples/index.html examples/styles.css
          compiler/cli.ts compiler/pipeline.ts compiler/parser/css.ts
          compiler/parser/html.ts compiler/cascade/cascade.ts
          compiler/layout/layout.ts compiler/codegen/cpp.ts
  VERBATIM)

include(FetchContent)
set(BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
set(BUILD_GAMES OFF CACHE BOOL "" FORCE)
FetchContent_Declare(raylib GIT_REPOSITORY https://github.com/raysan5/raylib.git GIT_TAG 5.5)
FetchContent_MakeAvailable(raylib)
add_executable(nth-native "${NTH_GENERATED_CPP}" runtime/nth_runtime.hpp)
target_include_directories(nth-native PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}")
target_link_libraries(nth-native PRIVATE raylib)
