# Windows: right-click > Run with PowerShell, from inside the site folder. Run BEFORE switching off WordPress.
$B = "https://lghomecomfortontario.ca/wp-content/uploads"
New-Item -ItemType Directory -Force -Path "assets/img" | Out-Null
$files = @(
  @{u="2025/07/logo-2.png"; f="logo.png"},
  @{u="2025/07/logo-2.png"; f="favicon.png"},
  @{u="2025/07/2-LG-Home-Comfort-installs-high-performance-heat-pumps-in-Milton-ON-for-maximum-energy-savings.jpg"; f="hero-heat-pump.jpg"},
  @{u="2025/07/tmp_1733849246065.jpg"; f="hero-technician.jpg"},
  @{u="2025/07/2-LG-Home-Comfort-installs-eco-friendly-AC-systems-to-lower-energy-costs-in-Milton-ON-homes.jpg"; f="about-ac-install.jpg"},
  @{u="2025/07/ChatGPT-Image-Jul-2-2025-09_31_37-PM-Edited.png"; f="svc-heating.png"},
  @{u="2025/07/ChatGPT-Image-Jul-2-2025-09_35_34-PM-Edited.png"; f="svc-cooling.png"},
  @{u="2025/07/f434f6fc-2b61-4ca3-95d4-abd5dba08e03.png"; f="svc-water-treatment.png"},
  @{u="2025/07/695ca2ec-ffb2-40c7-aa4f-c39d6a272133.png"; f="svc-water-heaters.png"},
  @{u="2025/07/ChatGPT-Image-Jul-2-2025-09_45_11-PM-Edited.png"; f="svc-air-quality.png"},
  @{u="2025/07/1e7b29b1-4950-4341-9175-ad180bb4d0d4.png"; f="svc-combos.png"},
  @{u="2025/07/Mail-banenrs-5.jpg"; f="unsubscribe-banner.jpg"}
)
foreach ($x in $files) { try { Invoke-WebRequest -Uri "$B/$($x.u)" -OutFile "assets/img/$($x.f)"; "ok  $($x.f)" } catch { "FAILED  $($x.f)" } }
