// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "as-saudiyah-raqm-al-huwiyah-al-wataniyah-with-swift",
    platforms: [.macOS(.v10_15), .iOS(.v13), .tvOS(.v13), .watchOS(.v6)],
    products: [
        .library(name: "PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah", targets: ["PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah"]),
    ],
    targets: [
        .target(name: "PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah", path: "implementations/swift/Sources/PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah"),
        .testTarget(name: "PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyahTests", dependencies: ["PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyah"], path: "implementations/swift/Tests/PublicProjectsAsSaudiyahRaqmAlHuwiyahAlWataniyahTests"),
    ]
)
