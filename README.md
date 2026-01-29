# CreditOS App - Gestión de Créditos y Cobranzas

**CreditOS** es una aplicación móvil offline-first diseñada para la gestión eficiente de créditos y cobranzas en entornos locales. Registra clientes, emite créditos, controla pagos y genera reportes CSV exportables. Opera completamente sin conexión mediante SQLite en almacenamiento interno (Android 9-15).

## Características Principales
- Offline completo con SQLite local y migraciones automáticas
- Generación automática de códigos únicos: `CLT-2026-00001`, `CRD-2026-00001`, `PAY-2026-00001`
- CRUD transaccional: Clientes → Créditos → Pagos con cálculo automático de saldos
- Funcionalidades para cobradores: Captura fotográfica, geolocalización, backups SD
- Reportes CSV diarios/mensuales para Excel
- APK optimizado **18MB** para dispositivos básicos
- Cobertura de tests unitarios + E2E

## Stack Técnico
React 18 + Vite + Capacitor 6 + TypeScript 5 + Capacitor SQLite
├── Android Studio / Gradle 8.5 / JDK 21
└── 172 archivos production-ready


## Instalación y Despliegue

### Desarrollo Web
```bash
git clone https://github.com/DedSecHCK/creditos_app.git
cd creditos_app
npm ci
npm run dev

Acceso: http://localhost:5174

APK Android Debug

npm run build
npx cap sync android
cd android
gradlew clean
gradlew assembleDebug

APK: android/app/build/outputs/apk/debug/app-debug.apk

Release Firmado
# Keystore (una vez)
keytool -genkey -v -keystore release.keystore -alias creditos -keyalg RSA -keysize 2048 -validity 10000

# Android Studio
Build → Generate Signed Bundle/APK → APK → Release

Flujo Operativo Completo
ClientesListScreen → ClienteFormScreen (CLT-2026-00001)
         ↓
CreditosListScreen → CreditoFormScreen ($150, 3 cuotas)
         ↓
PagosListScreen → PagoFormScreen ($50) → Saldo: $100
         ↓
ReportesScreen → Export CSV → SD Card

Troubleshooting
| Incidencia          | Solución                           |
| ------------------- | ---------------------------------- |
| ./screens/Home/Home | ✅ HomeScreen.tsx incluido v1.0     |
| Gradle sync         | JDK 21 + gradlew clean             |
| DB init             | npx cap sync + rebuild             |
| APK instalación     | "Orígenes desconocidos" habilitado |







