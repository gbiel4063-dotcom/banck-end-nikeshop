#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/b67d708eec66f930814e5de70660f997a5c25fac4d45a4d675e454ae0ec13c4e/contract';
import endContract from '../../snapshots/b67d708eec66f930814e5de70660f997a5c25fac4d45a4d675e454ae0ec13c4e/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e332684a095fdc1f991aa90500bd13e41768ecada2587adca8431f7543b2048f/contract';
import startContract from '../../snapshots/e332684a095fdc1f991aa90500bd13e41768ecada2587adca8431f7543b2048f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'User', column: 'username' }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('password', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_password_key',
        columns: ['password'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
