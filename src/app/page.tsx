"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Zap, ArrowRight, Shield, BarChart3, Users, LayoutDashboard } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            {/* Nav */}
            <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border/40 backdrop-blur-sm sticky top-0 z-50">
                <Link className="flex items-center justify-center gap-2" href="/">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md">
                        <Zap className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">BizFlow</span>
                </Link>
                <nav className="ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-sm font-medium hover:text-primary transition-colors mt-2" href="#features">
                        Características
                    </Link>
                    <Link href="/dashboard">
                        <Button variant="default" size="sm" className="font-semibold">
                            Ir al Dashboard
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Link>
                </nav>
            </header>

            <main className="flex-1">
                {/* Hero */}
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex justify-center text-center">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center space-y-4">
                            <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4 animate-fade-in">
                                Nueva Versión 2.0 disponible
                            </div>
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none max-w-3xl">
                                Gestiona tu negocio con <span className="text-primary">inteligencia</span> y fluidez
                            </h1>
                            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl lg:text-lg">
                                La plataforma centralizada para el control de clientes, métricas financieras y gestión de equipos en tiempo real.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 mt-8">
                                <Link href="/dashboard">
                                    <Button size="lg" className="h-12 px-8 text-base font-bold shadow-lg shadow-primary/20">
                                        Explorar Demo Live
                                    </Button>
                                </Link>
                                <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold">
                                    Documentación
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section id="features" className="w-full py-24 bg-muted/30 flex justify-center">
                    <div className="container px-4 md:px-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-border/50 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
                                <div className="p-3 rounded-xl bg-primary/10 text-primary mb-4">
                                    <Users className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">CRM Avanzado</h3>
                                <p className="text-muted-foreground text-sm">Gestiona tus clientes con perfiles detallados, historial de actividad y segmentación inteligente.</p>
                            </div>
                            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-border/50 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
                                <div className="p-3 rounded-xl bg-violet-500/10 text-violet-500 mb-4">
                                    <BarChart3 className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Métricas en Tiempo Real</h3>
                                <p className="text-muted-foreground text-sm">Visualiza el crecimiento de tus ingresos, tasas de conversión y KPIs críticos en un solo lugar.</p>
                            </div>
                            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-border/50 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
                                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Gestión de Equipos</h3>
                                <p className="text-muted-foreground text-sm">Control de acceso basado en roles para que tu equipo trabaje de forma segura y colaborativa.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Integration Info */}
                <section className="w-full py-24 flex justify-center">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
                            <LayoutDashboard className="w-12 h-12 text-primary opacity-50 mb-2" />
                            <h2 className="text-3xl font-bold">Arquitectura Escalable</h2>
                            <p className="text-muted-foreground italic">
                                "Diseñado para ser conectado a Supabase en minutos, manteniendo una experiencia fluida con datos optimizados y rendimiento de clase mundial."
                            </p>
                            <div className="flex items-center gap-4 pt-4 grayscale opacity-60">
                                <span className="font-bold text-xl uppercase tracking-widest italic">Supabase</span>
                                <span className="font-bold text-xl uppercase tracking-widest italic">Next.js</span>
                                <span className="font-bold text-xl uppercase tracking-widest italic">Tailwind</span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="w-full py-6 border-t border-border/40 px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground">
                    © 2026 BizFlow SaaS. Todos los derechos reservados.
                </p>
                <div className="flex gap-4">
                    <Link className="text-xs text-muted-foreground hover:underline" href="#">Términos</Link>
                    <Link className="text-xs text-muted-foreground hover:underline" href="#">Privacidad</Link>
                </div>
            </footer>
        </div>
    );
}
