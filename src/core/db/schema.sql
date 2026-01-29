PRAGMA foreign_keys ON;

CREATE TABLE IF NOT EXISTS clientes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_code TEXT NOT NULL UNIQUE,
    nombre TEXT NOT NULL,
    documento TEXT NOT NULL,
    telefono TEXT,
    direccion TEXT,
    device_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    sync_status TEXT NOT NULL DEFAULT 'pending',
    last_sync_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_clientes_documento
ON clientes (documento);

CREATE TABLE IF NOT EXISTS creditos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    credito_code TEXT NOT NULL UNIQUE,
    cliente_id INTEGER NOT NULL,
    monto_original REAL NOT NULL,
    saldo_actual REAL NOT NULL,
    tasa_interes REAL NOT NULL,
    numero_cuotas INTEGER NOT NULL,
    fecha_apertura TEXT NOT NULL,
    fecha_vencimiento TEXT,
    estado TEXT NOT NULL,
    device_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    sync_status TEXT NOT NULL DEFAULT 'pending',
    last_sync_at TEXT,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_creditos_cliente_id
ON creditos (cliente_id);

CREATE INDEX IF NOT EXISTS idx_creditos_estado
ON creditos (estado);

CREATE TABLE IF NOT EXISTS pagos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pago_code TEXT NOT NULL UNIQUE,
    credito_id INTEGER NOT NULL,
    fecha_pago TEXT NOT NULL,
    numero_cuota INTEGER,
    monto REAL NOT NULL,
    saldo_anterior REAL NOT NULL,
    saldo_nuevo REAL NOT NULL,
    medio_pago TEXT,
    observaciones TEXT,
    device_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    sync_status TEXT NOT NULL DEFAULT 'pending',
    last_sync_at TEXT,
    FOREIGN KEY (credito_id) REFERENCES creditos(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_pagos_credito_id
ON pagos (credito_id);

CREATE INDEX IF NOT EXISTS idx_pagos_fecha_pago
ON pagos (fecha_pago);

CREATE TRIGGER IF NOT EXISTS trg_clientes_set_timestamp
AFTER INSERT ON clientes
BEGIN
    UPDATE clientes
    SET created_at = COALESCE(created_at, datetime('now')),
        updated_at = datetime('now')
    WHERE id = NEW.id;
END;

CREATE TRIGGER IF NOT EXISTS trg_clientes_update_timestamp
AFTER UPDATE ON clientes
BEGIN
    UPDATE clientes
    SET updated_at = datetime('now')
    WHERE id = NEW.id;
END;

CREATE TRIGGER IF NOT EXISTS trg_creditos_set_timestamp
AFTER INSERT ON creditos
BEGIN
    UPDATE creditos
    SET created_at = COALESCE(created_at, datetime('now')),
        updated_at = datetime('now')
    WHERE id = NEW.id;
END;

CREATE TRIGGER IF NOT EXISTS trg_pagos_set_timestamp
AFTER INSERT ON pagos
BEGIN
    UPDATE pagos
    SET created_at = COALESCE(created_at, datetime('now')),
        updated_at = datetime('now')
    WHERE id = NEW.id;
END;    

CREATE TRIGGER IF NOT EXISTS trg_pagos_update_timestamp
AFTER UPDATE ON pagos
BEGIN
    UPDATE pagos
    SET updated_at = datetime('now')
    WHERE id = NEW.id;
END;