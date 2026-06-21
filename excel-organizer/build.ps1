$html = [System.IO.File]::ReadAllText("$PSScriptRoot\index.html", [System.Text.Encoding]::UTF8)
$css = [System.IO.File]::ReadAllText("$PSScriptRoot\styles.css", [System.Text.Encoding]::UTF8)
$js1 = [System.IO.File]::ReadAllText("$PSScriptRoot\xlsx.full.min.js", [System.Text.Encoding]::UTF8)
$js2 = [System.IO.File]::ReadAllText("$PSScriptRoot\app.js", [System.Text.Encoding]::UTF8)

# Replace css
$html = $html -replace '<link rel="stylesheet" href="styles\.css">', "<style>`n$css`n</style>"

# Replace js
$html = $html.Replace('<script src="xlsx.full.min.js"></script>', "<script>`n$js1`n</script>")
$html = $html.Replace('<script src="app.js"></script>', "<script>`n$js2`n</script>")

[System.IO.File]::WriteAllText("$PSScriptRoot\app.txt", $html, [System.Text.Encoding]::UTF8)
Write-Host "Done!"
