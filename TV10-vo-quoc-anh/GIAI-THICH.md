# TV10 · Võ Quốc Anh: giải thích

Mỗi phần làm trên **một nhánh riêng**: đẩy nhánh lên, mở PR, TV01 duyệt rồi gộp vào `main`.
Mở `LENH.txt`, tìm khối của hôm nay, copy **từng bước** (giữa hai dòng `# =====`) dán vào PowerShell, nhấn Enter.

## Lịch (8 phần)

| Phần | Ngày | Nhánh | Nội dung | Số file |
|---|---|---|---|---|
| 1 | T2 14/12 | `feat/S2-26-acceptance-agent` | Agent Tiêu chí chấp nhận Given/When/Then | 2 |
| 2 | T3 15/12 | `docs/S2-26-acceptance-agent` | tài liệu Agent Tiêu chí chấp nhận Given/When/Then | 1 |
| 3 | T4 16/12 | `feat/S3-21-roadmap-stress-check` | kiểm sức chịu kiến trúc theo lộ trình | 1 |
| 4 | T5 17/12 | `feat/S3-08-usage-dashboard-part1` | webview M7 Usage và M8 Dashboard (phần 1/2) | 2 |
| 5 | T2 21/12 | `feat/S3-08-usage-dashboard-part2` | webview M7 Usage và M8 Dashboard (phần 2/2) | 2 |
| 6 | T3 22/12 | `test/S3-08-usage-dashboard-part1` | kiểm thử webview M7 Usage và M8 Dashboard (phần 1/2) | 2 |
| 7 | T4 23/12 | `test/S3-08-usage-dashboard-part2` | kiểm thử webview M7 Usage và M8 Dashboard (phần 2/2) | 2 |
| 8 | T5 24/12 | `docs/S2-39-srs-update` | SRS 1.2, WBS và kế hoạch nâng cấp | 3 |

Lỡ một ngày thì hôm sau làm bù, theo đúng thứ tự. Phần hôm trước chưa được gộp vẫn làm phần hôm nay bình thường.

## Mỗi bước, đúng khi nào

| Bước | Làm gì | Đúng khi |
|---|---|---|
| 0.1 (lần đầu) | Kiểm tra phiên bản Git và Node | Hiện `git version ...` và `v...` |
| 0.2 (lần đầu) | Tự tạo thư mục `C:\dong-gop` (không có lệnh) | Có thư mục `C:\dong-gop` |
| 0.3 (lần đầu) | Clone repo | Có thư mục `C:\dong-gop\AI-Driven_Project-Scaffolding_HKDN` |
| 0.4 (lần đầu) | Vào thư mục repo | Dòng nhắc đổi thành `PS C:\dong-gop\AI-Driven_Project-Scaffolding_HKDN>` |
| 0.5 (lần đầu) | Khai tên, kiểm email | In ra đúng email GitHub của bạn |
| 1 | Lấy `main` mới nhất, tạo nhánh sạch cho phần hôm nay | Hiện `Switched to a new branch` (hoặc `Switched to and reset branch`) |
| 2 | Chép code của **riêng phần này** vào repo | Không báo lỗi |
| 3 | Commit | Hiện `[tên-nhánh ...]` kèm tiêu đề commit |
| 4 | So với bản gốc, kiểm tên và email của commit | Hiện `✅ Khớp` |
| 5 | Đẩy nhánh, mở trang PR | Hiện `* [new branch]`. Trên trang vừa mở, bấm **Create pull request** |

**Không làm:** mở và lưu file trong repo, chạy `npm`, `git add .`, `git push --force`, đẩy thẳng lên `main` (repo sẽ chặn).

**Gặp lỗi:** dừng lại, chụp màn hình gửi TV01.
