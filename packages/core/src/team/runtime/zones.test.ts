import { describe, expect, it } from 'vitest';
import { zoneViolations } from './zones';

const ZONE = ['backend/src/modules/orders/**', 'frontend/src/features/orders/OrdersPage.tsx', 'frontend/src/features/_orders/**'];

describe('vùng sở hữu của Build Agent', () => {
  it('module: chỉ file trong vùng; file ngoài vùng là vi phạm', () => {
    expect(zoneViolations(['backend/src/modules/orders/a.ts', 'frontend/src/features/_orders/x/y.tsx', 'frontend/src/features/orders/OrdersPage.tsx', 'frontend/src/router.tsx'], ZONE)).toEqual(['frontend/src/router.tsx']);
    expect(zoneViolations(['frontend/src/features/orders/OrdersDetailPage.tsx'], ZONE)).toEqual(['frontend/src/features/orders/OrdersDetailPage.tsx']);
  });

  it('file cấm luôn vi phạm, kể cả phần không giới hạn thư mục', () => {
    for (const p of ['docs/API.md', 'docs/TASKS.md', 'DECISIONS.md', 'acceptance/e2e/a.spec.ts', 'CONSTITUTION.md', 'PROMPT.md', 'backend/prisma/schema.prisma', '.aipso/x.json', 'playwright.config.ts']) {
      expect(zoneViolations([p], []), p).toEqual([p]);
    }
    expect(zoneViolations(['backend/src/common/x.ts', 'backend/prisma/migrations/1_init/migration.sql'], [])).toEqual([]);
  });

  it('docs/HDSD.md chỉ được ở tích hợp; PROCESS.md, HISTORY.md chỉ khi allowNotes', () => {
    expect(zoneViolations(['docs/HDSD.md'], [])).toEqual(['docs/HDSD.md']);
    expect(zoneViolations(['docs/HDSD.md', 'PROCESS.md', 'HISTORY.md'], [], { allowHdsd: true, allowNotes: true })).toEqual([]);
    expect(zoneViolations(['PROCESS.md'], [])).toEqual(['PROCESS.md']);
  });

  it('ảnh bằng chứng browser-check: mọi task được thêm ảnh vào docs/evidence/, file khác hay thư mục con thì không', () => {
    expect(zoneViolations(['docs/evidence/menu-1-mo-trang.png', 'docs/evidence/don-2.JPG'], ZONE)).toEqual([]);
    expect(zoneViolations(['docs/evidence/ghi-chu.md', 'docs/evidence/a/b.png'], ZONE)).toEqual(['docs/evidence/ghi-chu.md', 'docs/evidence/a/b.png']);
  });
});
