cmake_minimum_required(VERSION 3.16)

project(as_saudiyah_raqm_al_huwiyah_al_wataniyah
  VERSION 0.1.1
  DESCRIPTION "Validate the National Identification Number of Saudi Arabia"
  HOMEPAGE_URL "https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/cpp"
  LANGUAGES CXX)

include(GNUInstallDirs)

# The header-only library: link publicprojects::as_saudiyah_raqm_al_huwiyah_al_wataniyah to get the include path and C++17.
add_library(as_saudiyah_raqm_al_huwiyah_al_wataniyah INTERFACE)
add_library(publicprojects::as_saudiyah_raqm_al_huwiyah_al_wataniyah ALIAS as_saudiyah_raqm_al_huwiyah_al_wataniyah)
target_include_directories(as_saudiyah_raqm_al_huwiyah_al_wataniyah INTERFACE
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>)
target_compile_features(as_saudiyah_raqm_al_huwiyah_al_wataniyah INTERFACE cxx_std_17)

# cmake --install puts the header and a package configuration in place, so that
# find_package(as_saudiyah_raqm_al_huwiyah_al_wataniyah CONFIG REQUIRED) provides publicprojects::as_saudiyah_raqm_al_huwiyah_al_wataniyah.
install(TARGETS as_saudiyah_raqm_al_huwiyah_al_wataniyah EXPORT as_saudiyah_raqm_al_huwiyah_al_wataniyah-targets)
install(DIRECTORY include/ DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT as_saudiyah_raqm_al_huwiyah_al_wataniyah-targets
  FILE as_saudiyah_raqm_al_huwiyah_al_wataniyahConfig.cmake
  NAMESPACE publicprojects::
  DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/as_saudiyah_raqm_al_huwiyah_al_wataniyah)

# The tests build only when this is the top-level project, not when it is fetched by another.
if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)
  option(BUILD_TESTING "Build the tests" ON)
  if(BUILD_TESTING)
    enable_testing()
    add_executable(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah tests/test_as_saudiyah_raqm_al_huwiyah_al_wataniyah.cpp tests/second_unit.cpp)
    target_link_libraries(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah PRIVATE publicprojects::as_saudiyah_raqm_al_huwiyah_al_wataniyah)
    set_target_properties(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah PROPERTIES CXX_EXTENSIONS OFF)
    if(MSVC)
      target_compile_options(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah PRIVATE /W4 /WX /utf-8)
    else()
      target_compile_options(test_as_saudiyah_raqm_al_huwiyah_al_wataniyah PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion -Wshadow)
    endif()
    add_test(NAME test_as_saudiyah_raqm_al_huwiyah_al_wataniyah COMMAND test_as_saudiyah_raqm_al_huwiyah_al_wataniyah)
  endif()
endif()
