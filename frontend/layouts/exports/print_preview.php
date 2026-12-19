<?php
/**
 * CHO MARAWI PORTAL - EXPORTS PRINT PREVIEW LAYOUT
 * Location: frontend/layouts/exports/print_preview.php
 * Exclusive print-ready document layout used both for on-screen preview and window.print().
 */
?>
<section id="cho-exports-panel-print"
         data-export-panel="print"
         class="cho-print-area space-y-4">

    <div id="cho-exports-print-sheet"
         class="mx-auto max-w-5xl bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-10 space-y-6 print:border-0 print:shadow-none print:rounded-none print:p-0 print:max-w-none">

        <!-- Official Print Header -->
        <div id="cho-exports-print-header" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-cho-blue-900 pb-4">
            <div class="space-y-1">
                <p class="text-[11px] font-bold uppercase tracking-widest text-cho-blue-700">
                    Republic of the Philippines &bull; City Government of Marawi
                </p>
                <h2 id="cho-exports-print-title" class="text-xl sm:text-2xl font-black font-heading text-cho-blue-900">
                    City Health Office &mdash; Consolidated Data Export Report
                </h2>
                <p id="cho-exports-print-subtitle" class="text-xs text-slate-500 font-medium">
                    National Immunization Program (NIP) &bull; Overall Summary &amp; Registry Snapshot
                </p>
            </div>
            <div class="text-xs text-slate-600 sm:text-right space-y-0.5 shrink-0">
                <div><span class="font-bold text-slate-800">Generated:</span> <span id="cho-exports-print-date">&mdash;</span></div>
                <div><span class="font-bold text-slate-800">Scope:</span> <span id="cho-exports-print-scope">All Datasets (Overall)</span></div>
                <div><span class="font-bold text-slate-800">Records:</span> <span id="cho-exports-print-total-rows" class="font-money font-bold text-cho-blue-900">0</span></div>
            </div>
        </div>

        <!-- Executive KPI Strip -->
        <div id="cho-exports-print-kpis" class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <!-- Populated dynamically by ExportsPreviewRenderer -->
        </div>

        <!-- Live ApexCharts Visual Section (Rendered from charts.js) -->
        <div id="cho-exports-print-charts" class="space-y-4 break-inside-avoid">
            <div class="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <h3 class="text-sm font-black uppercase tracking-wide text-cho-blue-900">
                    Visual Analytics &amp; Dashboard Charts
                </h3>
                <span id="cho-exports-print-charts-badge" class="text-[11px] font-semibold text-slate-500">Overall • Rendered from CHO Charts Module</span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div class="border border-slate-200 rounded-xl p-4 bg-white break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Outpatient &amp; Maternal Care Trend</h4>
                    <div id="cho-chart-outpatient-area" class="w-full min-h-[260px]"></div>
                </div>
                <div class="border border-slate-200 rounded-xl p-4 bg-white break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Barangay Health Services</h4>
                    <div id="cho-chart-barangay-bar" class="w-full min-h-[260px]"></div>
                </div>
                <div class="border border-slate-200 rounded-xl p-4 bg-white break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Services Breakdown</h4>
                    <div id="cho-chart-services-donut" class="w-full min-h-[260px]"></div>
                </div>
                <div class="border border-slate-200 rounded-xl p-4 bg-white break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">NIP Antigen Coverage by Year</h4>
                    <div id="cho-exports-nip-antigens-chart" class="w-full min-h-[260px]"></div>
                </div>
            </div>
        </div>

        <!-- Dynamic Print Sections (Dashboard, Local Pop, Regional Pop, Quarterly) -->
        <div id="cho-exports-print-sections" class="space-y-6">
            <div class="py-12 text-center text-sm text-slate-400">
                Preparing print preview from portal data...
            </div>
        </div>

        <!-- Print Footer -->
        <div id="cho-exports-print-footer" class="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-slate-500">
            <span>City Health Office &mdash; Marawi City &bull; Automated Export Engine</span>
            <span>Preview Only &bull; Use &ldquo;Direct Print&rdquo; to print or save as PDF</span>
        </div>
    </div>
</section>
