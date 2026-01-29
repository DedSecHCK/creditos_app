import { generateClienteCode } from '../../../core/utils/idGenerator';

test('generateClienteCode formatea correctamente', () => {
  const code = generateClienteCode(1, 2026);
  expect(code).toBe('CLT-2026-00001');
});
