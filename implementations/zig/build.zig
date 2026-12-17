//! Build file for the as_saudiyah_raqm_al_huwiyah_al_wataniyah package: `zig build test` runs the unit tests and the README
//! examples. Other packages get the module with `b.dependency("as_saudiyah_raqm_al_huwiyah_al_wataniyah", ...).module("as_saudiyah_raqm_al_huwiyah_al_wataniyah")`.

const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});

    // The library module, src/root.zig.
    const mod = b.addModule("as_saudiyah_raqm_al_huwiyah_al_wataniyah", .{
        .root_source_file = b.path("src/root.zig"),
        .target = target,
        .optimize = optimize,
    });

    const test_step = b.step("test", "Run the unit tests and the README examples");

    // The unit tests in src/root.zig.
    const unit_tests = b.addTest(.{ .root_module = mod });
    test_step.dependOn(&b.addRunArtifact(unit_tests).step);

    // The README examples, which import the module as a user would.
    const readme_tests = b.addTest(.{
        .root_module = b.createModule(.{
            .root_source_file = b.path("src/readme_test.zig"),
            .target = target,
            .optimize = optimize,
            .imports = &.{.{ .name = "as_saudiyah_raqm_al_huwiyah_al_wataniyah", .module = mod }},
        }),
    });
    test_step.dependOn(&b.addRunArtifact(readme_tests).step);
}
