# Exporta a PDF, con el Word instalado, los .docx de esta carpeta. Uso: pwsh exportar-pdf.ps1
$word = New-Object -ComObject Word.Application
try {
  $word.Visible = $false; $word.DisplayAlerts = 0
  foreach ($f in Get-ChildItem $PSScriptRoot -Filter *.docx | Where-Object Name -notlike '~$*') {
    $doc = $word.Documents.Open($f.FullName, $false, $true)
    $doc.ExportAsFixedFormat([IO.Path]::ChangeExtension($f.FullName, 'pdf'), 17)
    "$($f.BaseName): $($doc.ComputeStatistics(2)) pag."
    $doc.Close(0)
  }
} finally { $word.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($word) }
