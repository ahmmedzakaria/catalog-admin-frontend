import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({selector:'app-root',standalone:true,template:`<main class="layout"><section class="intro"><div class="brand"><span>C</span> CATALOG <small>ADMIN</small></div><div class="intro-copy"><p class="eyebrow">CATALOG WORKSPACE</p><h1>Everything your catalog needs, in one place.</h1><p>Manage your content, products and company information from a dedicated workspace.</p></div><p class="caption">Your catalog, thoughtfully managed.</p></section><section class="panel"><div class="content"><p class="eyebrow">ADMINISTRATION</p><h2>Welcome back</h2><p class="description">Sign in to manage your catalog.</p><div class="notice" role="status"><strong>Administration is not available yet</strong><p>Sign-in and account management are being set up. Please contact your administrator for updates.</p></div><button disabled>Sign in</button><p class="help">Need help? Contact your system administrator.</p></div></section></main>`})
class App {}
bootstrapApplication(App).catch(console.error);
