param(
    [int]$port = 3000,
    [string]$url = "http://localhost:$port/portfolio",
    [string]$screenshotPath = "final_test.png"
)

Add-Type -AssemblyName "System.Windows.Forms"
$errorActionPreference = "Stop"

try {
    Write-Host "[$(Get-Date)] Launching Edge/Chromium via Playwright..."

    # Use PowerShell's built-in .NET approach or invoke the playwright npm module
    # Since playwright is installed as dev dependency, let's use npx or the local node_modules

    $command = "cd `O:\MyProjects\MyProjects\Matriotic` && npx --no-install playwright test --help 2>&1 | head -1"
    $npResult = Invoke-Expression $command 2>&1
    Write-Host "Playwright available: $($npResult -match 'playwright')"

    # Write a JS file and execute it
    $jsScript = @"
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('$url', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForLoadState('networkidle');

  // Check for Real Projects section
  const realProjects = await page.locator('text=Real Projects').first();
  const realProjectsExists = await realProjects.count() > 0;
  console.log('Real Projects section exists:', realProjectsExists);

  // Check for Demo Projects section
  const demoProjects = await page.locator('text=Demo Projects').first();
  const demoProjectsExists = await demoProjects.count() > 0;
  console.log('Demo Projects section exists:', demoProjectsExists);

  // Check for Noctave text
  const noctaveText = await page.locator('text=Noctave').first();
  const noctaveExists = await noctaveText.count() > 0;
  console.log('Noctave text exists:', noctaveExists);

  // Take screenshot
  await page.screenshot({ path: '$screenshotPath' });
  console.log('Screenshot saved to: $screenshotPath');

  // Get page title
  const title = await page.title();
  console.log('Page title:', title);

  await browser.close();
})().catch(e => { console.error('Error:', e); process.exit(1); });
"@

    $jsPath = Join-Path -Path $env:TEMP -ChildPath "verify-portfolio.js"
    Set-Content -Path $jsScript -Value $jsScript -Encoding utf8

    Write-Host "[$(Get-Date)] Running Playwright verification script..."
    $runCmd = "node `"`$jsScript`"`"
    Write-Host "Running: $runCmd"

    $result = Invoke-Expression $runCmd 2>&1
    Write-Host "=== PLAYWRIGHT OUTPUT ==="
    Write-Host $result

    # Check if screenshot was created
    $screenshotExists = Test-Path -Path `O:\MyProjects\MyProjects\Matriotic\$screenshotPath`
    Write-Host "Screenshot exists: $screenshotExists"

    if ($screenshotExists) {
        Write-Host "SUCCESS: Verification complete"
    } else {
        Write-Host "FAILURE: Screenshot not created"
    }

    # Cleanup
    Remove-Item -Path $jsScript -Force -ErrorAction SilentlyContinue

} catch {
    Write-Error "Error during verification: $_"
    exit 1
}