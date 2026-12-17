// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
using System.Linq;
using Xunit;

namespace PublicProjects.Tests;

public class AsSaudiyahRaqmAlHuwiyahAlWataniyahReadmeTests
{
    /// <summary>README: 1. Validate what the user typed</summary>
    [Fact]
    public void Tutorial1()
    {
        var typed = "1000000008";
        if (AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate(typed) is null)
        {
            // Accept the value.
        }
        Assert.True(AsSaudiyahRaqmAlHuwiyahAlWataniyah.IsValid(typed));
    }

    /// <summary>README: 2. Tell the user what is wrong</summary>
    [Fact]
    public void Tutorial2()
    {
        static string Message(AsSaudiyahRaqmAlHuwiyahAlWataniyahError error) => error switch
        {
                AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters => "This number contains characters that are not allowed.",
                AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Length => "This number has the wrong number of characters.",
                AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Checksum => "This number looks mistyped: its check digit does not match.",
                AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Date => "The date of birth in this number is not a real date.",
                AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Structure => "This number does not follow the issuing rules.",
            _ => "This number is not valid.",
        };

        var error = AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate("\u00a7000000008");
        Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
    }

    /// <summary>README: 3. Keep the validated value</summary>
    [Fact]
    public void Tutorial3()
    {
        static string Record(AsSaudiyahRaqmAlHuwiyahAlWataniyah id) => $"stored {id.Value.Length} characters";

        var id = AsSaudiyahRaqmAlHuwiyahAlWataniyah.Parse("1000000008");
        Assert.Equal("1000000008", id.Value);
        Assert.Equal("stored 10 characters", Record(id));
    }

    /// <summary>README: 4. Normalize before storing</summary>
    [Fact]
    public void Tutorial4()
    {
        Assert.Equal("1000000008", AsSaudiyahRaqmAlHuwiyahAlWataniyah.Compact("1000000008"));
    }

    /// <summary>README: 5. Check many values at once</summary>
    [Fact]
    public void Tutorial5()
    {
        string[] inputs = ["1000000008", "\u00a7000000008", ""];
        var accepted = inputs.Where(AsSaudiyahRaqmAlHuwiyahAlWataniyah.IsValid).ToArray();
        Assert.Equal(new[] { "1000000008" }, accepted);

        var problems = inputs.Select(AsSaudiyahRaqmAlHuwiyahAlWataniyah.Validate).Where(error => error is not null).ToArray();
        Assert.Equal(2, problems.Length);
    }

    /// <summary>README: 6. Catch an invalid value</summary>
    [Fact]
    public void Tutorial6()
    {
        var thrown = Assert.Throws<AsSaudiyahRaqmAlHuwiyahAlWataniyahException>(() => AsSaudiyahRaqmAlHuwiyahAlWataniyah.Parse("\u00a7000000008"));
        Assert.Equal(AsSaudiyahRaqmAlHuwiyahAlWataniyahError.Characters, thrown.Error);
        Assert.False(AsSaudiyahRaqmAlHuwiyahAlWataniyah.TryParse("\u00a7000000008", out _));
    }
}
