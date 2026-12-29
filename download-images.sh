#!/usr/bin/env bash
# Run this ONCE, before you switch off WordPress, from inside the site folder:
#   bash download-images.sh
set -e
B="https://lghomecomfortontario.ca/wp-content/uploads"
D="assets/img"
mkdir -p "$D"
get(){ curl -fsSL "$B/$1" -o "$D/$2" && echo "ok  $2" || echo "FAILED  $2"; }
get 2025/07/logo-2.png logo.png
get 2025/07/logo-2.png favicon.png
get 2025/07/2-LG-Home-Comfort-installs-high-performance-heat-pumps-in-Milton-ON-for-maximum-energy-savings.jpg hero-heat-pump.jpg
get 2025/07/tmp_1733849246065.jpg hero-technician.jpg
get 2025/07/2-LG-Home-Comfort-installs-eco-friendly-AC-systems-to-lower-energy-costs-in-Milton-ON-homes.jpg about-ac-install.jpg
get 2025/07/ChatGPT-Image-Jul-2-2025-09_31_37-PM-Edited.png svc-heating.png
get 2025/07/ChatGPT-Image-Jul-2-2025-09_35_34-PM-Edited.png svc-cooling.png
get 2025/07/f434f6fc-2b61-4ca3-95d4-abd5dba08e03.png svc-water-treatment.png
get 2025/07/695ca2ec-ffb2-40c7-aa4f-c39d6a272133.png svc-water-heaters.png
get 2025/07/ChatGPT-Image-Jul-2-2025-09_45_11-PM-Edited.png svc-air-quality.png
get 2025/07/1e7b29b1-4950-4341-9175-ad180bb4d0d4.png svc-combos.png
get 2025/07/Mail-banenrs-5.jpg unsubscribe-banner.jpg
