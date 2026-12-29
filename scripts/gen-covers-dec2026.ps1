param(
  [string]$Project = "hybridge-npc-prod",
  [string]$Model = "gemini-2.5-flash-image",
  [string]$Only = ""
)

# Covers for the posts written on Dec 29, 2026, the diary project card and the
# intern course in Teaching. Same house style as the October covers (an
# object that stands for the problem, in glass). Prompts stay ASCII only.
# Originals land in image-originals/, the site serves .avif and .webp;
# teaching covers go to public/teaching/ as .png and .webp like the others.

[Net.ServicePointManager]::Expect100Continue = $false
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$style = "Dark cinematic 3D render on a near-black background, premium tech-editorial style. Translucent glass objects with thin glowing neon edges, soft volumetric fog hugging the floor, faint floating dust particles, gentle light haze, lots of negative space, dark moody lighting. No text, no letters, no numbers, no people, no faces, no logos. 16:9 composition, full bleed, no black bars."

$covers = [ordered]@{
  "smile-design" = "A slim glass phone standing upright on a pale porcelain plinth. Floating just in front of its screen, a gentle arc of twelve small clear glass teeth forms a smile line, and one thin cyan scan line passes across them. The scene fills the whole frame edge to edge. Crimson red edges with a soft white glow."
  "lab-reminders" = "A translucent glass envelope floating above a short neat stack of thin blank glass sheets, two tiny glowing tick marks hovering beside the envelope, and a faint calendar ring of three small lights behind it. The scene fills the whole frame edge to edge. Warm amber edges with a thin crimson glint."
  "team-skills" = "An open translucent glass binder of thin rule cards on a dark desk, one cool line of light leaving the binder and running into a neat row of small glass app tiles that light up one after another. The scene fills the whole frame edge to edge. Emerald green edges with a soft amber glow."
  "qlaws-drafting-agent" = "A single tall blank glass page standing upright in the dark, with several empty slots in it, and small glass tiles rising from the floor on thin beams of light to fit into the slots one by one. The scene fills the whole frame edge to edge. Emerald green edges with a soft white glow."
  "qlaws-platform" = "A row of small sealed glass vaults standing on one shared polished glass floor, each vault a plain smooth glass cube with an even soft glow inside and no marks, symbols or digits on it, with a single thin key of light travelling along a guarded path between two of them. The scene fills the whole frame edge to edge. Crimson red edges with a soft white glow."
  "personal-diary" = "An open glass journal lying on a dark desk, and rising above its pages a small glowing sculpture of thin glass rings and needles arranged like a year dial, with a tiny glass planet circling it. The scene fills the whole frame edge to edge. Soft violet edges with a warm white glow."
  "teaching/intern-courses" = "A clean glass practice workbench with a small glass terminal, a glass branch shaped like a tree of light growing from it into a soft glowing cloud above, and a neat row of small glass checkboxes along the front edge. The scene fills the whole frame edge to edge. Warm amber edges with a cool blue glow."
}

New-Item -ItemType Directory -Force -Path "image-originals/teaching" | Out-Null
$token = gcloud auth print-access-token
$url = "https://aiplatform.googleapis.com/v1/projects/$Project/locations/global/publishers/google/models/${Model}:generateContent"

foreach ($name in $covers.Keys) {
  if ($Only -and ($Only.Split(",") -notcontains $name)) { continue }
  $prompt = "$style $($covers[$name])"
  $body = @{
    contents = @(@{ role = "user"; parts = @(@{ text = $prompt }) })
    generationConfig = @{ responseModalities = @("IMAGE"); imageConfig = @{ aspectRatio = "16:9" } }
  } | ConvertTo-Json -Depth 10
  try {
    $resp = Invoke-RestMethod -Uri $url -Method Post -Headers @{ Authorization = "Bearer $token" } -ContentType "application/json" -Body $body
    $b64 = $resp.candidates[0].content.parts | Where-Object { $_.inlineData } | Select-Object -First 1 -ExpandProperty inlineData | Select-Object -ExpandProperty data
    if (-not $b64) { Write-Output "$name : no image in response"; continue }
    $out = Join-Path (Get-Location) "image-originals/$name.png"
    [IO.File]::WriteAllBytes($out, [Convert]::FromBase64String($b64))
    if ($name.StartsWith("teaching/")) {
      node -e "const s=require('sharp');Promise.all([s('image-originals/$name.png').resize(1344).png({compressionLevel:9}).toFile('public/$name.png'),s('image-originals/$name.png').resize(1344).webp({quality:78}).toFile('public/$name.webp')]).then(()=>console.log('$name : converted'))"
    } else {
      node -e "const s=require('sharp');Promise.all([s('image-originals/$name.png').resize(1600).avif({quality:52}).toFile('public/$name.avif'),s('image-originals/$name.png').resize(1600).webp({quality:78}).toFile('public/$name.webp')]).then(()=>console.log('$name : converted'))"
    }
  } catch {
    Write-Output "$name : $($_.Exception.Message)"
  }
}

