# An alternative to the Makefile:
#   cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
cmake_minimum_required(VERSION 3.16)
project(as_saudiyah_raqm_al_huwiyah_al_wataniyah LANGUAGES C)

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)

add_library(as_saudiyah_raqm_al_huwiyah_al_wataniyah STATIC src/as_saudiyah_raqm_al_huwiyah_al_wataniyah.c)
target_include_directories(as_saudiyah_raqm_al_huwiyah_al_wataniyah PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)
if(NOT MSVC)
  target_compile_options(as_saudiyah_raqm_al_huwiyah_al_wataniyah PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
endif()

include(CTest)
if(BUILD_TESTING)
  add_executable(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah tests/test_as_saudiyah_raqm_al_huwiyah_al_wataniyah.c)
  target_link_libraries(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah PRIVATE as_saudiyah_raqm_al_huwiyah_al_wataniyah)
  if(NOT MSVC)
    target_compile_options(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
  endif()
  add_test(NAME test_as_saudiyah_raqm_al_huwiyah_al_wataniyah COMMAND test_as_saudiyah_raqm_al_huwiyah_al_wataniyah)
endif()
