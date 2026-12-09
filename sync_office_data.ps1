# ==============================================================================
# sync_office_data.ps1
# Tự động quét toàn bộ dữ liệu thật từ Văn phòng AI (kobe_projects / du_an_xay_dung)
# và xuất ra office-data.json để đồng bộ lên GitHub Pages kiểm soát từ xa.
# ==============================================================================

$ErrorActionPreference = 'Stop'
$scratchRoot = 'C:\Users\admin\.gemini\antigravity\scratch'
$outDir = Join-Path $scratchRoot 'van-phong-ai-hien-dai'
$outFile = Join-Path $outDir 'office-data.json'

$projectRoots = @(
    (Join-Path $scratchRoot 'kobe_projects'),
    (Join-Path $scratchRoot 'du_an_xay_dung')
)

$knownProjectMeta = @{
    'dv-69' = @{
        displayName = 'Căn DV-69 — Ý tưởng Mặt bằng 4 tầng (PA1 & Tối ưu)'
        client      = 'Vinhomes Royal Island (6×12m)'
        stage       = 2
        stageLabel  = 'GĐ 2: Thiết kế Mặt bằng & Cổng 1'
    }
    'dv-69-vinhomes' = @{
        displayName = 'DV-69 Vinhomes Royal Island — BOQ, Dự toán & HĐ Tổ đội'
        client      = 'CĐT Mr. Cao Hùng Việt'
        stage       = 3
        stageLabel  = 'GĐ 3: BOQ · Dự toán · Hợp đồng'
    }
    'hg12a-49-vinhomes' = @{
        displayName = 'Biệt thự HG12A-49 Vinhomes Vũ Yên — BOQ & Báo giá'
        client      = 'CĐT Anh Hưng'
        stage       = 3
        stageLabel  = 'GĐ 2–3: Đã duyệt Cổng 2 · Gộp Báo giá'
    }
    'mau-bao-gia-3-phan-khuc' = @{
        displayName = 'Bộ Mẫu Báo Giá Chuẩn 3 Phân Khúc BĐHP (V1–V3)'
        client      = 'Chuẩn Nội bộ Công ty BĐHP'
        stage       = 3
        stageLabel  = 'GĐ 3: Định mức & Đơn giá 3 Phân khúc'
    }
}

function Resolve-AgentForFile($fileName) {
    $n = $fileName.ToLower()
    if ($n -match 'brief|tong_hop_kobe|trich_xuat_thong_so') { return 'kobe' }
    if ($n -match 'kiem_soat_y_tuong|tp_thiet_ke|bien_ban_tp_tk') { return 'truong-phong-thiet-ke' }
    if ($n -match 'y_tuong|matbang|phuongan|clean_t|pa1|toiuu') { return 'thiet-ke-y-tuong' }
    if ($n -match 'ho_so_ban_ve|trien_khai') { return 'thiet-ke-trien-khai' }
    if ($n -match 'ket_cau|mep') { return 'ky-su-ket-cau-mep' }
    if ($n -match 'noi_that|3d') { return 'thiet-ke-noi-that' }
    if ($n -match 'tp_noi_nghiep|kiem_soat_kl|kiem_soat_dinh_muc|kiem_soat_v3') { return 'truong-phong-noi-nghiep' }
    if ($n -match 'boq|boc_khoi_luong') { return 'noi-nghiep-boc-khoi-luong' }
    if ($n -match 'du_toan|bao_gia|so_sanh_3_phan_khuc|de_xuat_vat_tu') { return 'du-toan-bao-gia' }
    if ($n -match 'hd_|hop_dong|phap_che|to_doi') { return 'hop-dong-phap-che' }
    if ($n -match 'vat_tu|cung_ung') { return 'vat-tu-cung-ung' }
    if ($n -match 'thi_cong|tien_do|nhat_ky') { return 'chi-huy-truong-thi-cong' }
    if ($n -match 'qa|qc|punch|nghiem_thu') { return 'giam-sat-qa-qc' }
    if ($n -match 'hse|an_toan') { return 'an-toan-hse' }
    if ($n -match 'quyet_toan|bao_hanh|hoan_cong') { return 'thanh-quyet-toan-bao-hanh' }
    if ($n -match 'khao_sat|gpxd') { return 'khao-sat-phap-ly' }
    if ($n -match 'kinh_doanh|khai_toan') { return 'kinh-doanh-tu-van' }
    return 'giam-doc-du-an'
}

$projects = @()
$agentWork = @{}
$totalFiles = 0
$approvedGates = 0

foreach ($root in $projectRoots) {
    if (-not (Test-Path $root)) { continue }
    $dirs = Get-ChildItem -Path $root -Directory | Sort-Object LastWriteTime -Descending

    foreach ($dir in $dirs) {
        $allFiles = Get-ChildItem -Path $dir.FullName -File -Recurse | Where-Object { $_.Extension -ne '.bak' } | Sort-Object LastWriteTime -Descending
        if ($allFiles.Count -eq 0) { continue }

        $folderKey = $dir.Name
        $meta = $knownProjectMeta[$folderKey]
        $displayName = if ($meta) { $meta.displayName } else { $folderKey }
        $clientName = if ($meta) { $meta.client } else { 'Dự án AI' }
        $stageNum = if ($meta) { $meta.stage } else { 2 }
        $stageLabel = if ($meta) { $meta.stageLabel } else { 'Đang triển khai' }

        $gate1 = 'PENDING'
        $gate2 = 'PENDING'
        $projectAgents = New-Object System.Collections.Generic.HashSet[string]
        $fileItems = @()
        $latestTime = $dir.LastWriteTime

        foreach ($f in $allFiles) {
            $totalFiles++
            if ($f.LastWriteTime -gt $latestTime) { $latestTime = $f.LastWriteTime }
            $agentId = Resolve-AgentForFile $f.Name
            [void]$projectAgents.Add($agentId)

            $ext = $f.Extension.TrimStart('.').ToLower()
            $statusTag = ''

            if ($ext -eq 'md') {
                $head = (Get-Content $f.FullName -TotalCount 40 -Encoding UTF8 -ErrorAction SilentlyContinue) -join "`n"
                if ($head -match 'STATUS:\s*APPROVED') {
                    $statusTag = 'APPROVED'
                    if ($agentId -eq 'truong-phong-thiet-ke') { $gate1 = 'APPROVED' }
                    if ($agentId -eq 'truong-phong-noi-nghiep') { $gate2 = 'APPROVED' }
                } elseif ($head -match 'STATUS:\s*REJECTED') {
                    $statusTag = 'REJECTED'
                    if ($agentId -eq 'truong-phong-thiet-ke') { $gate1 = 'REJECTED' }
                    if ($agentId -eq 'truong-phong-noi-nghiep') { $gate2 = 'REJECTED' }
                }
            }

            $fileObj = [ordered]@{
                name      = $f.Name
                ext       = $ext
                sizeKB    = [math]::Round($f.Length / 1KB, 1)
                updatedAt = $f.LastWriteTime.ToString('dd/MM/yyyy HH:mm')
                agentId   = $agentId
                status    = $statusTag
            }
            $fileItems += $fileObj

            if (-not $agentWork.ContainsKey($agentId)) {
                $agentWork[$agentId] = [ordered]@{
                    agentId      = $agentId
                    fileCount    = 0
                    projects     = @()
                    recentFiles  = @()
                    latestUpdate = ''
                    latestTs     = [datetime]::MinValue
                }
            }
            $aw = $agentWork[$agentId]
            $aw.fileCount++
            if ($aw.projects -notcontains $folderKey) { $aw.projects += $folderKey }
            if ($aw.recentFiles.Count -lt 6) {
                $aw.recentFiles += [ordered]@{
                    project   = $folderKey
                    name      = $f.Name
                    ext       = $ext
                    updatedAt = $f.LastWriteTime.ToString('dd/MM HH:mm')
                    status    = $statusTag
                }
            }
            if ($f.LastWriteTime -gt $aw.latestTs) {
                $aw.latestTs = $f.LastWriteTime
                $aw.latestUpdate = $f.LastWriteTime.ToString('dd/MM/yyyy HH:mm')
            }
        }

        if ($gate1 -eq 'APPROVED') { $approvedGates++ }
        if ($gate2 -eq 'APPROVED') { $approvedGates++ }

        # Always include PM & Kobe oversight on active kobe projects
        [void]$projectAgents.Add('giam-doc-du-an')
        [void]$projectAgents.Add('kobe')

        $projects += [ordered]@{
            id          = $folderKey
            name        = $displayName
            client      = $clientName
            stage       = $stageNum
            stageLabel  = $stageLabel
            gate1       = $gate1
            gate2       = $gate2
            fileCount   = $allFiles.Count
            updatedAt   = $latestTime.ToString('dd/MM/yyyy HH:mm')
            agents      = @($projectAgents)
            files       = $fileItems
        }
    }
}

# Clean temporary latestTs field before JSON export
$cleanAgentWork = [ordered]@{}
foreach ($k in $agentWork.Keys) {
    $entry = $agentWork[$k]
    $cleanAgentWork[$k] = [ordered]@{
        agentId      = $entry.agentId
        fileCount    = $entry.fileCount
        projects     = $entry.projects
        recentFiles  = $entry.recentFiles
        latestUpdate = $entry.latestUpdate
    }
}

# Preserve existing remoteCommands if office-data.json already exists
$remoteCommands = @()
if (Test-Path $outFile) {
    try {
        $existing = Get-Content $outFile -Raw -Encoding UTF8 | ConvertFrom-Json
        if ($existing.remoteCommands) { $remoteCommands = @($existing.remoteCommands) }
    } catch {}
}

$now = Get-Date
$payload = [ordered]@{
    schemaVersion = 2
    company       = 'Kul Company AI — BĐHP Design & Build'
    officeAddress = 'Biệt thự TL23-28, Vinhomes Royal Island, Hải Phòng'
    repo          = 'PhanAnh0702/Kul-Company-AI'
    syncedAt      = $now.ToString('dd/MM/yyyy HH:mm:ss')
    syncedIso     = $now.ToString('o')
    summary       = [ordered]@{
        totalProjects = $projects.Count
        totalFiles    = $totalFiles
        approvedGates = $approvedGates
        activeAgents  = $cleanAgentWork.Keys.Count
    }
    projects       = $projects
    agentWork      = $cleanAgentWork
    remoteCommands = $remoteCommands
}

$json = $payload | ConvertTo-Json -Depth 8
[System.IO.File]::WriteAllText($outFile, $json, [System.Text.UTF8Encoding]::new($false))
Write-Host "Synced $($projects.Count) projects ($totalFiles files, $approvedGates approved gates) -> $outFile"
