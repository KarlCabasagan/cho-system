<?php
/**
 * Global Sidebar partial for CHO Marawi Portal.
 * Clean Flowbite Logo Sidebar using official CHO Marawi Logo.
 * Desktop: Left-docked (wider width: w-72).
 * Mobile: Right-side off-canvas drawer (translate-x-full to right-0).
 */
?>

<!-- Mobile Drawer Trigger Button (Positioned at top right for right-side drawer) -->
<div class="sm:hidden flex justify-end p-3">
   <button id="cho-sidebar-mobile-open-btn" data-drawer-placement="right" aria-controls="logo-sidebar" type="button" class="text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm p-2 focus:outline-none inline-flex items-center">
      <span class="sr-only">Open sidebar</span>
      <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
         <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h10"/>
      </svg>
   </button>
</div>

<!-- Sidebar: Desktop Left (w-72), Mobile Right Drawer (right-0 translate-x-full sm:translate-x-0 sm:left-0 sm:right-auto) -->
<aside id="logo-sidebar" class="fixed top-0 right-0 sm:left-0 sm:right-auto z-40 w-72 h-full transition-transform translate-x-full sm:translate-x-0" tabindex="-1" aria-label="Sidebar">
   <div class="relative h-full overflow-hidden bg-cho-blue-900 text-white border-s sm:border-s-0 sm:border-e border-cho-blue-800">
      <!-- Background Slideshow: CHO Building 1 & 2 (full top-to-bottom fill with 85% primary overlay) -->
      <div id="cho-sidebar-bg-slideshow" class="absolute inset-0 pointer-events-none">
         <img loading="lazy" decoding="async" id="cho-sidebar-bg-slide-1"
              src="<?= asset('images/CHO-Building.webp') ?>"
              loading="lazy" decoding="async"
              alt=""
              aria-hidden="true"
              class="absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-opacity duration-700 ease-in-out" />
         <img loading="lazy" decoding="async" id="cho-sidebar-bg-slide-2"
              src="<?= asset('images/CHO-Building2.webp') ?>"
              loading="lazy" decoding="async"
              data-fallback-src="<?= asset('images/CHO-Building.webp') ?>"
              alt=""
              aria-hidden="true"
              class="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-700 ease-in-out" />
      </div>
      <div class="absolute inset-0 bg-cho-blue-900/85 pointer-events-none"></div>

      <div class="relative z-10 h-full px-4 py-5 overflow-y-auto flex flex-col justify-between gap-4">
      <div>
      <!-- Header with CHO Logo and Close Button (visible on mobile) -->
      <div class="flex items-center justify-between ps-2.5 mb-6">
         <a href="<?= url('/dashboard') ?>" class="flex items-center">
            <img loading="lazy" decoding="async" src="<?= asset('images/cho-logo.png') ?>" class="h-8 me-3 drop-shadow-sm" alt="CHO Logo" />
            <span class="self-center text-lg text-white font-bold whitespace-nowrap tracking-tight">CHO MARAWI</span>
         </a>
         <button type="button" id="cho-sidebar-mobile-close-btn" aria-controls="logo-sidebar" class="sm:hidden text-white/80 bg-transparent hover:text-white hover:bg-white/10 rounded-base w-8 h-8 flex items-center justify-center p-1 cursor-pointer">
            <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6"/></svg>
            <span class="sr-only">Close sidebar</span>
         </button>
      </div>

      <!-- Mini Smart Search above Homepage -->
      <div id="cho-sidebar-search-wrap" class="mb-3">
         <label for="cho-sidebar-search-input" class="sr-only">Search sidebar navigation</label>
         <div class="relative">
            <div class="absolute inset-y-0 start-0 flex items-center ps-2.5 pointer-events-none text-white/60">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
               </svg>
            </div>
            <input type="text"
                   id="cho-sidebar-search-input"
                   autocomplete="off"
                   class="block w-full ps-8 pe-7 py-2 text-xs text-white bg-white/10 border border-white/20 rounded-lg placeholder-white/60 focus:ring-2 focus:ring-white/40 focus:border-white/40 focus:bg-white/15 focus:outline-none transition-colors"
                   placeholder="Search menu (e.g. Homepage)..." />
            <button type="button"
                    id="cho-sidebar-search-clear"
                    class="hidden absolute inset-y-0 end-0 flex items-center pe-2 text-white/60 hover:text-white cursor-pointer"
                    aria-label="Clear menu search">
               <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
               </svg>
            </button>
         </div>
      </div>

      <ul id="cho-sidebar-nav-list" class="space-y-2 font-medium">
         <!-- Homepage (Formerly Dashboard) -->
         <li id="cho-sidebar-item-dashboard" data-sidebar-parent="Portal">
            <a href="<?= url('/dashboard') ?>" id="cho-sidebar-link-dashboard" data-tooltip-target="cho-sidebar-tip-dashboard" data-tooltip-placement="right" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-dashboard" class="w-5 h-5 text-white/90 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"/>
               </svg>
               <span id="cho-sidebar-text-dashboard" class="ms-3 text-sm font-semibold">Homepage</span>
            </a>
         </li>

         <!-- NIP Program Info Multi-level Dropdown (Role Based) -->
         <li id="cho-sidebar-item-nip-system">
            <button type="button" id="cho-nip-dropdown-btn" data-collapse-toggle="cho-nip-dropdown-menu" aria-controls="cho-nip-dropdown-menu" aria-expanded="false" class="flex items-center justify-between gap-2 w-full px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors cursor-pointer">
               <div class="flex items-center min-w-0">
                  <svg id="cho-sidebar-icon-nip" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                     <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2m14 0V9a2 2 0 0 0-2-2M5 11V9a2 2 0 0 1 2-2m0 0V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M7 7h10"/>
                  </svg>
                  <span class="ms-3 text-[13px] sm:text-sm font-semibold truncate">NIP Program Info</span>
               </div>
               <svg id="cho-nip-dropdown-chevron" class="shrink-0 w-4 h-4 transition-transform duration-200 cho-dropdown-chevron group-aria-expanded:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
               </svg>
            </button>

            <!-- NIP Submenu Items -->
            <ul id="cho-nip-dropdown-menu" class="hidden py-1 pl-6 space-y-1">
               <li id="cho-sidebar-subitem-nip-dash" data-sidebar-parent="NIP Program Info">
                  <a href="<?= url('/frontend/pages/NIP/dashboard/') ?>" id="cho-sidebar-link-nip-dash" data-tooltip-target="cho-sidebar-tip-nip-dash" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg id="cho-sidebar-icon-nip-dash" class="w-4 h-4 me-2 text-white/85 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.5 3c-.169 0-.334.014-.5.025V11h7.975c.011-.166.025-.331.025-.5A7.5 7.5 0 0 0 13.5 3Z"/>
                     </svg>
                     Dashboard
                  </a>
               </li>
               <li id="cho-sidebar-subitem-nip-population" data-sidebar-parent="NIP Program Info">
                  <button type="button" id="cho-sidebar-link-nip-population" data-collapse-toggle="cho-nip-pop-submenu" aria-controls="cho-nip-pop-submenu" aria-expanded="false" class="flex items-center justify-between gap-2 w-full p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group cursor-pointer">
                     <span class="flex items-center min-w-0">
                        <svg id="cho-sidebar-icon-nip-population" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                           <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                           <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.8 13.938h-.011a7 7 0 1 0-11.464.144h-.016l.14.171c.1.127.2.251.3.371L12 21l5.13-6.248c.194-.209.374-.429.54-.659l.13-.155Z"/>
                        </svg>
                        <span class="truncate">Marawi Population</span>
                     </span>
                     <svg class="shrink-0 w-3.5 h-3.5 transition-transform duration-200 cho-dropdown-chevron group-aria-expanded:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                     </svg>
                  </button>
                  <ul id="cho-nip-pop-submenu" class="hidden py-1 pl-4 space-y-1">
                     <li id="cho-sidebar-subitem-nip-population-local" data-sidebar-parent="NIP Program Info">
                        <a href="<?= url('/frontend/pages/NIP/population/') ?>" id="cho-sidebar-link-nip-population-local" class="flex items-center justify-between gap-1.5 p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                           <span class="flex items-center min-w-0">
                              <svg id="cho-sidebar-icon-nip-population-local" class="w-3.5 h-3.5 me-2 shrink-0 text-emerald-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                 <path d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7a1 1 0 0 0 1.414 1.414L4 10.414V17a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-6.586l.293.293a1 1 0 0 0 1.414-1.414l-7-7Z"/>
                              </svg>
                              <span class="truncate">Local</span>
                           </span>
                           <span class="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-600 text-white shadow-2xs">Priority</span>
                        </a>
                     </li>
                     <li id="cho-sidebar-subitem-nip-population-region" data-sidebar-parent="NIP Program Info">
                        <a href="<?= url('/frontend/pages/NIP/region/') ?>" id="cho-sidebar-link-nip-population-region" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                           <svg id="cho-sidebar-icon-nip-population-region" class="w-3.5 h-3.5 me-2 shrink-0 text-sky-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                              <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM4.332 8.027a6.012 6.012 0 0 1 1.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 0 1 9 7.5V8a2 2 0 0 0 4 0 2 2 0 0 1 1.523-1.943A5.977 5.977 0 0 1 16 10c0 .34-.028.675-.083 1H15a2 2 0 0 0-2 2v2.197A5.973 5.973 0 0 1 10 16v-2a2 2 0 0 0-2-2 2 2 0 0 1-2-2 2 2 0 0 0-1.668-1.973Z" clip-rule="evenodd"/>
                           </svg>
                           <span class="truncate">Regional</span>
                        </a>
                     </li>
                  </ul>
               </li>
               <li id="cho-sidebar-subitem-nip-stock" data-sidebar-parent="NIP Program Info">
                  <a href="#" id="cho-sidebar-link-nip-stock" data-tooltip-target="cho-sidebar-tip-nip-stock" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg class="w-4 h-4 me-2 text-white/85 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                     </svg>
                     Vaccine Stock Log
                  </a>
               </li>
            </ul>
         </li>

         <!-- NIP Program Inputs Multi-level Dropdown (Database-Driven) -->
         <li id="cho-sidebar-item-nip-system2">
            <button type="button" id="cho-nip-dropdown-btn2" data-collapse-toggle="cho-nip-dropdown-menu2" aria-controls="cho-nip-dropdown-menu2" aria-expanded="false" class="flex items-center justify-between gap-2 w-full px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors cursor-pointer">
               <div class="flex items-center min-w-0">
                  <svg id="cho-sidebar-icon-nip2" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:hidden group-aria-expanded:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                     <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 6c0 1.657-3.134 3-7 3S5 7.657 5 6m14 0c0-1.657-3.134-3-7-3S5 4.343 5 6m14 0v6M5 6v6m0 0c0 1.657 3.134 3 7 3s7-1.343 7-3M5 12v6c0 1.657 3.134 3 7 3s7-1.343 7-3v-6"/>
                  </svg>
                  <svg id="cho-sidebar-icon-nip2-active" class="hidden shrink-0 w-5 h-5 text-white transition duration-75 group-hover:block group-aria-expanded:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M12 7.205c4.418 0 8-1.165 8-2.602C20 3.165 16.418 2 12 2S4 3.165 4 4.603c0 1.437 3.582 2.602 8 2.602ZM12 22c4.963 0 8-1.686 8-2.603v-4.404c-.052.032-.112.06-.165.09a7.75 7.75 0 0 1-.745.387c-.193.088-.394.173-.6.253-.063.024-.124.05-.189.073a18.934 18.934 0 0 1-6.3.998c-2.135.027-4.26-.31-6.3-.998-.065-.024-.126-.05-.189-.073a10.143 10.143 0 0 1-.852-.373 7.75 7.75 0 0 1-.493-.267c-.053-.03-.113-.058-.165-.09v4.404C4 20.315 7.037 22 12 22Zm7.09-13.928a9.91 9.91 0 0 1-.6.253c-.063.025-.124.05-.189.074a18.935 18.935 0 0 1-6.3.998c-2.135.027-4.26-.31-6.3-.998-.065-.024-.126-.05-.189-.074a10.163 10.163 0 0 1-.852-.372 7.816 7.816 0 0 1-.493-.268c-.055-.03-.115-.058-.167-.09V12c0 .917 3.037 2.603 8 2.603s8-1.686 8-2.603V7.596c-.052.031-.112.059-.165.09a7.816 7.816 0 0 1-.745.386Z"/>
                  </svg>
                  <span class="ms-3 text-[13px] sm:text-sm font-semibold truncate">NIP Program Inputs</span>
               </div>
               <svg id="cho-nip-dropdown-chevron2" class="shrink-0 w-4 h-4 transition-transform duration-200 cho-dropdown-chevron group-aria-expanded:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
               </svg>
            </button>

            <!-- NIP2 Submenu Items -->
            <ul id="cho-nip-dropdown-menu2" class="hidden py-1 pl-6 space-y-1">
               <li id="cho-sidebar-subitem-nip-population2" data-sidebar-parent="NIP Program Inputs">
                  <a href="<?= url('/frontend/pages/NIP/newborns/') ?>" id="cho-sidebar-link-nip-population2" data-tooltip-target="cho-sidebar-tip-nip-population2" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg id="cho-sidebar-icon-nip-population2" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                        <path d="M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                        <path d="M2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6" />
                        <path d="M6 9h14" />
                        <path d="M9 17l1 -3" />
                        <path d="M16 14l1 3" />
                     </svg>
                     <span class="truncate">Newborns Baby</span>
                  </a>
               </li>
               <li id="cho-sidebar-subitem-nip-reports" data-sidebar-parent="NIP Program Inputs">
                  <a href="<?= url('/frontend/pages/NIP/quarterly/') ?>" id="cho-sidebar-link-nip-reports" data-tooltip-target="cho-sidebar-tip-nip-reports" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg id="cho-sidebar-icon-nip-reports" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:text-white" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                     </svg>
                     <span class="truncate">Quarterly Reports</span>
                  </a>
               </li>
            </ul>
         </li>

         <li id="cho-sidebar-item-logger">
            <a href="<?= url('/frontend/pages/logger/') ?>" id="cho-sidebar-link-logger" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-logger" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4"/>
               </svg>
               <span id="cho-sidebar-label-logger" class="flex-1 ms-3 whitespace-nowrap text-sm font-semibold">Activity Logger</span>
               <span id="cho-sidebar-logger-badge" class="inline-flex items-center justify-center min-w-5 h-5 px-1.5 ms-2 text-xs font-bold text-cho-blue-950 bg-sky-200 border border-sky-300 rounded-full">0</span>
            </a>
         </li>
         <li id="cho-sidebar-item-exports">
            <a href="<?= url('/frontend/pages/exports/') ?>" id="cho-sidebar-link-exports" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-exports-outline" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linejoin="round" stroke-width="2" d="M16.444 18H19a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2.556M17 11V5a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v6h10ZM7 15h10v4a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-4Z"/>
               </svg>
               <svg id="cho-sidebar-icon-exports-solid" class="hidden shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:block group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" d="M8 3a2 2 0 0 0-2 2v3h12V5a2 2 0 0 0-2-2H8Zm-3 7a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1v-4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4h1a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H5Zm4 11a1 1 0 0 1-1-1v-4h8v4a1 1 0 0 1-1 1H9Z" clip-rule="evenodd"/>
               </svg>
               <span id="cho-sidebar-label-exports" class="flex-1 ms-3 whitespace-nowrap text-sm font-semibold">Exports Data</span>
            </a>
         </li>
         <li id="cho-sidebar-item-users">
            <a href="#" id="cho-sidebar-link-users" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-users" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>
               <span class="flex-1 ms-3 whitespace-nowrap text-sm font-semibold">Users</span>
            </a>
         </li>
         <li id="cho-sidebar-item-auth">
            <a href="#" id="cho-logout-btn" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-rose-500/20 hover:text-rose-200 group transition-colors">
               <svg id="cho-sidebar-icon-logout" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:text-rose-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
               </svg>
               <span class="flex-1 ms-3 whitespace-nowrap text-sm font-semibold">Log out</span>
            </a>
         </li>
      </ul>
      </div>

      <!-- Trimmed Sidebar Bottom-Left Offline Banner (shown when bottom-center banner was dismissed, 5-day cookie) -->
      <div id="cho-sidebar-offline-banner"
           role="alert"
           data-tooltip-target="cho-sidebar-offline-tooltip"
           data-tooltip-placement="top"
           class="hidden mt-auto w-full px-3 py-2 text-white bg-rose-600/95 border border-rose-400/70 rounded-xl shadow-md opacity-80 hover:opacity-100 transition-all duration-200 cursor-help">
         <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
               <svg class="w-4 h-4 shrink-0 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"/>
               </svg>
               <div class="min-w-0 leading-tight">
                  <p class="text-[11px] font-bold text-white truncate">Offline Mode</p>
                  <p id="cho-sidebar-offline-msg" class="text-[10px] text-rose-100 truncate">Saved to IndexedDB</p>
               </div>
            </div>
            <button type="button"
                    id="cho-sidebar-offline-close"
                    data-tooltip-target="cho-sidebar-offline-close-tooltip"
                    data-tooltip-placement="top"
                    aria-label="Dismiss sidebar offline notice"
                    class="shrink-0 text-rose-100 hover:text-white hover:bg-rose-700/80 rounded-lg p-1 transition-colors cursor-pointer">
               <svg class="w-3 h-3" fill="none" viewBox="0 0 14 14"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/></svg>
            </button>
         </div>
      </div>
      <div id="cho-sidebar-offline-tooltip"
           role="tooltip"
           class="absolute z-50 invisible inline-block max-w-xs px-3 py-2 text-xs font-medium text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-sm opacity-0 tooltip">
         <span id="cho-sidebar-offline-tooltip-msg">Offline Mode: Changes are saved locally to IndexedDB and auto-synced when internet stabilizes.</span>
         <div class="tooltip-arrow" data-popper-arrow></div>
      </div>
      <div id="cho-sidebar-offline-close-tooltip"
           role="tooltip"
           class="absolute z-50 invisible inline-block px-2.5 py-1 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-sm opacity-0 tooltip">
         Move back to bottom-center
         <div class="tooltip-arrow" data-popper-arrow></div>
      </div>
      </div>
   </div>

   <!-- Flowbite Sidebar Tooltips (Specifies Parent Dropdown + Item) -->
   <div id="cho-sidebar-tip-dashboard" role="tooltip" class="absolute z-50 invisible inline-block px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      Portal &rarr; Homepage
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-dash" role="tooltip" class="absolute z-50 invisible inline-block px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Info &rarr; Dashboard
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-population" role="tooltip" class="absolute z-50 invisible inline-block px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Info &rarr; Marawi Population
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-reports" role="tooltip" class="absolute z-50 invisible inline-block px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Inputs &rarr; Quarterly Reports
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-stock" role="tooltip" class="absolute z-50 invisible inline-block px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Info &rarr; Vaccine Stock Log
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-population2" role="tooltip" class="absolute z-50 invisible inline-block max-w-xs px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip">
      NIP Program Inputs &rarr; Newborns Baby (TCL 0&ndash;12 Months)
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
</aside>
