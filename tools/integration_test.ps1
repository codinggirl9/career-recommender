# Integration test: register -> login -> upload -> generate
# Requires: curl.exe (native on Windows 10+), PowerShell

$base = 'http://127.0.0.1:8000'

# 1) register
$reg = @{name='Integration User'; email='integration@example.com'; password='testpass'} | ConvertTo-Json
Write-Output "Registering user..."
$regRes = Invoke-RestMethod -Uri "$base/api/auth/register" -Method Post -ContentType 'application/json' -Body $reg
Write-Output "Register response: $($regRes | ConvertTo-Json -Compress)"

# 2) login
$login = @{email='integration@example.com'; password='testpass'} | ConvertTo-Json
Write-Output "Logging in..."
$loginRes = Invoke-RestMethod -Uri "$base/api/auth/login" -Method Post -ContentType 'application/json' -Body $login
Write-Output "Login response: $($loginRes | ConvertTo-Json -Compress)"
$user_id = $loginRes.user_id

# 3) upload resume (use existing sample docx in backend/uploads)
$uploadPath = 'backend/uploads/69424b452a9a11adf0d95054_HTML Lab.docx'
if (-Not (Test-Path $uploadPath)) {
    Write-Error "Sample upload file not found: $uploadPath"
    exit 1
}
Write-Output "Uploading resume for user $user_id..."
$cmd = "curl.exe -s -X POST -F \"file=@$uploadPath\" $base/api/resume/upload/$user_id -i"
Write-Output "Running: $cmd"
$uploadOut = iex $cmd
Write-Output "Upload response:`n$uploadOut"

# 4) generate recommendation
Write-Output "Generating recommendation..."
$gen = Invoke-RestMethod -Uri "$base/api/recommendation/generate/$user_id" -Method Post -ContentType 'application/json'
Write-Output "Generate response: $($gen | ConvertTo-Json -Compress)"
