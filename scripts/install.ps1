# Prepares the program in this folder and puts a shortcut on the desktop.
# Usage: powershell -ExecutionPolicy Bypass -File scripts\install.ps1 [-NoShortcut]
param([switch]$NoShortcut)
$root = Split-Path -Parent $PSScriptRoot
$venv = Join-Path $root ".venv"

function Test-Python($exe) {
    # 3.11 to 3.13, with what a virtual environment and the folder dialog need
    $check = "import sys, venv, ensurepip, tkinter; sys.exit(not (3, 11) <= sys.version_info[:2] <= (3, 13))"
    try { & $exe -c $check 2>$null | Out-Null; return $LASTEXITCODE -eq 0 } catch { return $false }
}

function Find-Python {
    $found = @()
    if (Get-Command py -ErrorAction SilentlyContinue) {
        # both sides in UTF-8, or a user name with an accent would arrive broken
        $before = [Console]::OutputEncoding
        try { [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false } catch { }
        foreach ($v in "3.13", "3.12", "3.11") {
            $path = & py "-$v" -X utf8 -c "import sys; print(sys.executable)" 2>$null
            if ($LASTEXITCODE -eq 0 -and $path) { $found += $path }
        }
        try { [Console]::OutputEncoding = $before } catch { }
    }
    $found += Get-Command python -All -ErrorAction SilentlyContinue | ForEach-Object { $_.Source }
    $found += Get-ChildItem "$env:APPDATA\uv\python\cpython-3.1[123]*\python.exe" -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName }
    foreach ($exe in $found) { if (Test-Python $exe) { return $exe } }
}

function Invoke-Step($text, [scriptblock]$action) {
    Write-Host $text
    & $action
    if ($LASTEXITCODE -ne 0) { Write-Host "Falhou: $text"; exit 1 }
}

$python = Join-Path $venv "Scripts\python.exe"
if (-not (Test-Path $python)) {
    $base = Find-Python
    if (-not $base) {
        Write-Host "Falta o Python 3.11, 3.12 ou 3.13. Baixe em https://www.python.org/downloads/ e rode este arquivo de novo."
        exit 1
    }
    Invoke-Step "Preparando o ambiente com $base" { & $base -m venv $venv }
}
Invoke-Step "Instalando as bibliotecas. Leva alguns minutos na primeira vez." {
    & $python -m pip install --disable-pip-version-check --quiet -r (Join-Path $root "requirements.txt")
}
Invoke-Step "Instalando o programa" {
    & $python -m pip install --disable-pip-version-check --quiet --no-deps -e $root
}

if (-not $NoShortcut) {
    $link = Join-Path ([Environment]::GetFolderPath("Desktop")) "chart-to-3d.lnk"
    $shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($link)
    $shortcut.TargetPath = Join-Path $venv "Scripts\pythonw.exe"
    $shortcut.Arguments = "-m chart_to_3d"
    $shortcut.WorkingDirectory = $root
    $shortcut.Description = "Graficos 2D em 3D"
    $shortcut.Save()
    Write-Host "Atalho criado: $link"
}
Write-Host "Pronto."
