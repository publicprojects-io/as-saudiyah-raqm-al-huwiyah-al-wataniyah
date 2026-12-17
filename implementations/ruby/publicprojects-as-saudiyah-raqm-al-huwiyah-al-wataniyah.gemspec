# frozen_string_literal: true

require_relative "lib/publicprojects/as_saudiyah_raqm_al_huwiyah_al_wataniyah/version"

Gem::Specification.new do |spec|
  spec.name = "publicprojects-as-saudiyah-raqm-al-huwiyah-al-wataniyah"
  spec.version = PublicProjects::AsSaudiyahRaqmAlHuwiyahAlWataniyah::VERSION
  spec.authors = ["Joel Parker Henderson"]
  spec.email = ["joel@joelparkerhenderson.com"]
  spec.summary = "Validate the National Identification Number of Saudi Arabia: format, embedded date and check digit where published."
  spec.description = "The Ruby twin of the Rust crate as-saudiyah-raqm-al-huwiyah-al-wataniyah: validate the National Identification Number of Saudi Arabia (رقم الهوية الوطنية (Raqm Al-Huwiyah Al-Wataniyah)) with the same rules, error kinds and worked examples. No dependencies."
  spec.homepage = "https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/ruby"
  spec.licenses = ["MIT", "Apache-2.0", "BSD-3-Clause", "GPL-2.0-only", "GPL-3.0-only", "OGL-UK-3.0", "CC-BY-SA-4.0"]
  spec.required_ruby_version = ">= 3.0"
  spec.metadata = {
    "source_code_uri" => "https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/tree/main/implementations/ruby",
    "documentation_uri" => "https://github.com/publicprojects-io/as-saudiyah-raqm-al-huwiyah-al-wataniyah/blob/main/implementations/ruby/spec/index.md",
    "rubygems_mfa_required" => "true"
  }
  spec.files = Dir.glob(["lib/**/*.rb", "README.md", "LICENSE.md", "LICENSES/**/*", "spec/index.md"], base: __dir__)
  spec.require_paths = ["lib"]
end
