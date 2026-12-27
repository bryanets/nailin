import { siteConfig } from '@data/site';

export function buildPageTitle(pageTitle?: string): string {
  if (!pageTitle || pageTitle === siteConfig.nombreProfesional) {
    return `${siteConfig.nombreProfesional} | ${siteConfig.brandTitle}`;
  }
  return `${pageTitle} | ${siteConfig.nombreProfesional}`;
}

export function formatSoles(amount: number): string {
  return `S/ ${amount}`;
}
