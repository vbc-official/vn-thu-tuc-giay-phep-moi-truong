<#
.SYNOPSIS
PowerShell runner for standalone skill repository vn-thu-tuc-giay-phep-moi-truong.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/vn-thu-tuc-giay-phep-moi-truong'
)

$ErrorActionPreference = 'Stop'
$SkillId = '512'
$SkillSlug = 'vn-thu-tuc-giay-phep-moi-truong'
$RepoUrl = 'https://github.com/vbc-official/vn-thu-tuc-giay-phep-moi-truong.git'

$RequiredInputs = @(
    @{ Field = 'Ngành nghề & Công suất'; Detail = 'Loại hình sản xuất, công suất thiết kế và quy mô vốn.' },
    @{ Field = 'Dòng thải phát sinh'; Detail = 'Lưu lượng nước thải (m3/ngày), khí thải (m3/giờ) và lượng chất thải nguy hại (kg/năm).' }
)
$Checklist = @(
    'Kết quả phân loại nghĩa vụ môi trường (GPMT hay ĐKMT)',
    'Danh mục hồ sơ pháp lý và lịch báo cáo môi trường định kỳ'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập Hồ sơ Đăng ký Môi trường và Xin Cấp Giấy phép Môi trường Doanh nghiệp'
            Category = 'Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
