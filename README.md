# BizFlow — Dashboard SaaS Premium

BizFlow es una plataforma moderna de gestión empresarial construida con **Next.js 15**, **TypeScript**, **Tailwind CSS** y **Base UI**. Diseñada para ofrecer una experiencia de usuario fluida y profesional, ideal para portafolios y presentaciones de productos SaaS.

![Landing Page Preview](public/preview.png) (Captura sugerida)

## 🚀 Características

- **Panel de Control Robusto**: Visualización de métricas críticas y actividad comercial.
- **Gestión de Clientes (CRM)**: Lista avanzada con TanStack Table, búsqueda y filtrado.
- **Gestión de Equipos**: Control de acceso basado en roles con una interfaz intuitiva.
- **Modo Demo Inteligente**: Funciona inmediatamente con datos locales si no hay conexión a base de datos.
- **Preparado para Supabase**: Estructura lista para conectar con autenticación y base de datos en minutos.
- **Diseño Premium**: Interfaz moderna con soporte nativo para Modo Oscuro/Claro.

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Componentes**: Base UI / Lucide React
- **Estado/Datos**: TanStack Query & Table
- **Backend (Opcional)**: Supabase (Auth & DB)

## 📦 Despliegue Rápido en Vercel

Este proyecto está configurado para ser desplegado en Vercel con un solo clic.

1.  Haz un **Fork** de este repositorio.
2.  Crea un nuevo proyecto en **Vercel** y selecciona el repositorio.
3.  (Opcional) Agrega las variables de entorno si quieres usar Supabase:
    - `NEXT_PUBLIC_SUPABASE_URL`
    - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4.  ¡Haz clic en **Deploy**! La aplicación funcionará en modo demo si omites las variables.

## 🔧 Configuración Local

```bash
# Clonar el repositorio
git clone <tu-repo>

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 📄 Licencia

Este proyecto es de uso libre para portafolios personales y fines educativos.
