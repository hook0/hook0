// Which runtime the suite is held on.
//
// The package keeps `net8.0` as the oldest framework an application may consume it from, while the
// toolchain that builds, tests and publishes it has to stay one its vendor still patches. This case
// fails if the suite is moved back under a runtime that no longer is.

using System;
using Xunit;

namespace Hook0.Tests;

/// <summary>What the suite runs on.</summary>
public sealed class RuntimeTests
{
    /// <summary>Oldest major release still receiving security fixes that the suite accepts.</summary>
    private const int OldestSupportedMajor = 10;

    [Fact]
    public void TheSuiteRunsOnARuntimeThatIsStillPatched()
    {
        Assert.True(
            Environment.Version.Major >= OldestSupportedMajor,
            $"the suite runs on .NET {Environment.Version}, older than {OldestSupportedMajor}.0");
    }
}
