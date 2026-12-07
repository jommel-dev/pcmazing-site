import { DOCUMENT } from '@angular/common';
import { Component, HostListener, OnDestroy, Renderer2, computed, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { filter } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';
import { filterNavSectionsForRole } from '../data/admin-modules.data';
import { resolveAllowedModules } from '../rbac/admin-permissions';
import {
  getLogoutRoute,
  getRoleHomeRoute,
  isSuperAdmin,
} from '../rbac/admin-roles';
import { AdminApiService } from '../services/admin-api.service';
import { AdminAuthService } from '../services/admin-auth.service';
import { AdminThemeService } from '../services/admin-theme.service';
import { AdminPageTitleService } from '../services/admin-page-title.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent implements OnInit {
  private readonly adminAuth = inject(AdminAuthService);
  private readonly adminApi = inject(AdminApiService);
  private readonly router = inject(Router);
  private readonly titleService = inject(Title);
  private readonly pageTitleService = inject(AdminPageTitleService);
  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);
  readonly themeService = inject(AdminThemeService);

  readonly user = signal(this.adminAuth.getStoredUser());
  readonly sidebarOpen = signal(false);
  readonly sidebarCollapsed = signal(false);
  readonly profileMenuOpen = signal(false);
  readonly pageTitle = this.pageTitleService.title;

  readonly navSections = computed(() => {
    const user = this.user();
    const allowed = resolveAllowedModules({
      role: user?.role,
      permissionKeys: user?.permissionKeys,
      payrollEnabled: Boolean(user?.payrollEnabled),
    });
    return filterNavSectionsForRole(user?.role, allowed, {
      payrollEnabled: Boolean(user?.payrollEnabled),
    });
  });

  readonly homeRoute = computed(() => getRoleHomeRoute(this.user()?.role));
  readonly showAdminDashboardLink = computed(() => isSuperAdmin(this.user()?.role));

  readonly logoSrc = '/images/logo.png';
  readonly collapsedLogoSrc = '/images/favico.png';

  ngOnInit(): void {
    this.renderer.addClass(this.document.body, 'admin-shell-active');
    this.pageTitleService.setTitle(this.getPageTitle());
    void this.loadProfile();

    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.pageTitleService.setTitle(this.getPageTitle());
      this.user.set(this.adminAuth.getStoredUser());
      this.closeSidebar();
      this.closeProfileMenu();
    });
  }

  private getPageTitle(): string {
    let route = this.router.routerState.snapshot.root;
    let routeTitle = '';

    while (route) {
      if (typeof route.title === 'string' && route.title.trim()) {
        routeTitle = route.title;
      }
      const child = route.firstChild;
      if (!child) break;
      route = child;
    }

    const title = routeTitle || this.titleService.getTitle();
    return title.replace(/\s*\|\s*PCMazing(?: Admin)?$/i, '').trim() || 'Admin';
  }

  ngOnDestroy(): void {
    this.renderer.removeClass(this.document.body, 'admin-shell-active');
  }

  toggleSidebar(event: Event): void {
    event.stopPropagation();
    this.sidebarOpen.update((open) => !open);
  }

  toggleSidebarCollapse(): void {
    this.sidebarCollapsed.update((collapsed) => !collapsed);
  }

  navIcon(key: string): string {
    const icons: Record<string, string> = {
      dashboard: 'M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z',
      marketing_dashboard: 'm3 11 18-5v12L3 13v-2ZM5 14l2 7h4l-2-6M21 9v6',
      sales_dashboard: 'M3 3v18h18M7 14l4-4 4 4 6-7',
      developers_dashboard: 'm8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16',
      contact_inquiries: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-4.2A8.5 8.5 0 1 1 21 11.5Z',
      customer_reviews: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z',
      demo_requests: 'M3 4h18v13H3zM8 21h8M12 17v4M10 8l5 2.5-5 2.5V8Z',
      sales_order: 'M3 3h2l2.5 12h10L21 7H6M9 20h.01M17 20h.01M8 15l-1 2h12',
      job_order: 'M5 4h14v17H5zM9 4V2h6v2M8 9h8M8 13h8M8 17h5',
      quotation: 'M5 3h10l4 4v14H5zM15 3v5h4M8 12h8M8 16h5',
      local_price_lists: 'm3 12 9-9h8v8l-9 9-8-8ZM16 8h.01',
      inventory: 'm12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9',
      customers: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
      company_expenses: 'M3 6h18v13H3zM3 10h18M7 15h4M16 4V2',
      lead_generation: 'M4 4h16l-6 7v7l-4 2v-9L4 4Z',
      organization_team: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M17 11h6',
      projects: 'M3 7h18v14H3zM8 7V4h8v3M3 12h18M10 12v2h4v-2',
      kanban: 'M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z',
      developers_team: 'M8 8 4 12l4 4M16 8l4 4-4 4M14 4l-4 16',
      payroll: 'M3 6h18v13H3zM3 10h18M7 15h4M16 14h2',
      accounting: 'M5 3h14v18H5zM8 7h8M8 11h2M14 11h2M8 15h2M14 15h2M8 18h2M14 18h2',
      user_management: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 8v6M16 11h6',
      settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.09-.02a1.7 1.7 0 0 0-1.73.57l-.06.07h-3.4l-.03-.09a1.7 1.7 0 0 0-1.3-1.16l-.1-.02-1.7-2.94.06-.07A1.7 1.7 0 0 0 9.8 14l-.08-.05v-3.4l.08-.04a1.7 1.7 0 0 0 .62-1.72l-.02-.09 1.7-2.94.09.02a1.7 1.7 0 0 0 1.73-.57l.06-.07h3.4l.03.09a1.7 1.7 0 0 0 1.3 1.16l.1.02 1.7 2.94-.06.07a1.7 1.7 0 0 0-.34 1.88l.08.05v3.4l-.08.04Z',
      marketing: 'm3 11 18-5v12L3 13v-2ZM5 14l2 7h4l-2-6M21 9v6',
      sales_home: 'M3 3v18h18M7 14l4-4 4 4 6-7',
      sales_operations: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',
      system_development: 'M4 5h16v14H4zM8 9l-2 3 2 3M16 9l2 3-2 3M13 8l-2 8',
      system_management: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 12h2M18 12h2M12 4v2M12 18v2',
      my_portal: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',
      printing_generator: 'M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6zM18 11h.01',
      time_clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2',
      website: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
    };
    return icons[key] ?? 'M5 3h10l4 4v14H5zM15 3v5h4M8 12h8M8 16h8';
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  toggleProfileMenu(event: Event): void {
    event.stopPropagation();
    this.profileMenuOpen.update((open) => !open);
  }

  closeProfileMenu(): void {
    this.profileMenuOpen.set(false);
  }

  openEditProfile(): void {
    this.closeProfileMenu();
    void this.router.navigate(['/admin/profile']);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  userInitials(): string {
    const fullName = this.user()?.fullName?.trim();
    if (!fullName) {
      return 'AD';
    }

    const parts = fullName.split(/\s+/).filter(Boolean);
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
  }

  profileImageUrl(): string | null {
    return this.adminApi.resolveProfileImageUrl(this.user()?.profileImageUrl);
  }

  logout(): void {
    this.closeProfileMenu();
    const role = this.user()?.role;
    this.adminAuth.logout();
    void this.router.navigateByUrl(getLogoutRoute(role));
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.closeProfileMenu();
    this.closeSidebar();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeProfileMenu();
    this.closeSidebar();
  }

  private async loadProfile(): Promise<void> {
    try {
      const response = await firstValueFrom(this.adminAuth.getProfile());
      this.user.set(response.data);
      this.adminAuth.updateStoredUser(response.data);
    } catch (error: unknown) {
      // Only force logout on auth failure — transient/network/5xx must not wipe the session
      // while child pages are still loading (leaves UI looking signed-in with no token).
      const status =
        error && typeof error === 'object' && 'status' in error
          ? Number((error as { status?: number }).status)
          : 0;
      if (status === 401 || status === 403) {
        const role = this.user()?.role;
        this.adminAuth.logout();
        void this.router.navigateByUrl(getLogoutRoute(role));
      }
    }
  }
}
