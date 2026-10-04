/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "NxtCore-SRT", "index.html", [
    [ "NxtCore-SRT", "md_docs_2index.html", [
      [ "Secure Real-Time Operating System", "md_docs_2index.html#autotoc_md1", null ],
      [ "Project Status", "md_docs_2index.html#autotoc_md2", null ],
      [ "Core Features", "md_docs_2index.html#autotoc_md3", null ],
      [ "Documentation", "md_docs_2index.html#autotoc_md4", [
        [ "Architecture", "md_docs_2index.html#autotoc_md5", null ],
        [ "Getting Started", "md_docs_2index.html#autotoc_md6", null ],
        [ "Configuration", "md_docs_2index.html#autotoc_md7", null ],
        [ "Testing", "md_docs_2index.html#autotoc_md8", null ],
        [ "API Reference", "md_docs_2index.html#autotoc_md9", null ]
      ] ],
      [ "Source Organization", "md_docs_2index.html#autotoc_md10", null ],
      [ "Design Goals", "md_docs_2index.html#autotoc_md11", null ],
      [ "License", "md_docs_2index.html#autotoc_md12", null ],
      [ "Versioning", "md_docs_2index.html#autotoc_md13", null ],
      [ "Development", "md_docs_2index.html#autotoc_md14", null ]
    ] ],
    [ "NxtCore-SRT Architecture", "md_docs_2overview.html", [
      [ "1. Overview", "md_docs_2overview.html#autotoc_md16", null ],
      [ "2. Source Architecture", "md_docs_2overview.html#autotoc_md17", [
        [ "<span class=\"tt\">api/</span>", "md_docs_2overview.html#autotoc_md18", null ],
        [ "<span class=\"tt\">kernel/</span>", "md_docs_2overview.html#autotoc_md19", null ],
        [ "<span class=\"tt\">modules/</span>", "md_docs_2overview.html#autotoc_md20", null ],
        [ "<span class=\"tt\">port/</span>", "md_docs_2overview.html#autotoc_md21", null ]
      ] ],
      [ "3. Kernel Architecture", "md_docs_2overview.html#autotoc_md22", null ],
      [ "4. Scheduler", "md_docs_2overview.html#autotoc_md23", [
        [ "Scheduling Flow", "md_docs_2overview.html#autotoc_md24", null ]
      ] ],
      [ "5. Task Management", "md_docs_2overview.html#autotoc_md25", null ],
      [ "6. Context Switching", "md_docs_2overview.html#autotoc_md26", null ],
      [ "7. Synchronization", "md_docs_2overview.html#autotoc_md27", [
        [ "Mutex", "md_docs_2overview.html#autotoc_md28", null ],
        [ "Semaphore", "md_docs_2overview.html#autotoc_md29", null ],
        [ "Event Flags", "md_docs_2overview.html#autotoc_md30", null ]
      ] ],
      [ "8. Inter-Task Communication", "md_docs_2overview.html#autotoc_md31", [
        [ "Queue", "md_docs_2overview.html#autotoc_md32", null ],
        [ "Mailbox", "md_docs_2overview.html#autotoc_md33", null ],
        [ "Message Buffer", "md_docs_2overview.html#autotoc_md34", null ],
        [ "Stream Buffer", "md_docs_2overview.html#autotoc_md35", null ]
      ] ],
      [ "9. Timers", "md_docs_2overview.html#autotoc_md36", null ],
      [ "10. Memory", "md_docs_2overview.html#autotoc_md37", null ],
      [ "11. System Calls", "md_docs_2overview.html#autotoc_md38", null ],
      [ "12. Interrupts", "md_docs_2overview.html#autotoc_md39", null ],
      [ "13. Trace Architecture", "md_docs_2overview.html#autotoc_md40", null ],
      [ "14. Modules", "md_docs_2overview.html#autotoc_md41", [
        [ "nxtChannel", "md_docs_2overview.html#autotoc_md42", null ],
        [ "nxtTrace", "md_docs_2overview.html#autotoc_md43", null ],
        [ "nxtTest", "md_docs_2overview.html#autotoc_md44", null ]
      ] ],
      [ "15. Port Layer", "md_docs_2overview.html#autotoc_md45", null ],
      [ "16. Configuration", "md_docs_2overview.html#autotoc_md46", null ],
      [ "17. Design Principles", "md_docs_2overview.html#autotoc_md47", [
        [ "Separation of concerns", "md_docs_2overview.html#autotoc_md48", null ],
        [ "Portability", "md_docs_2overview.html#autotoc_md49", null ],
        [ "Determinism", "md_docs_2overview.html#autotoc_md50", null ],
        [ "Configurability", "md_docs_2overview.html#autotoc_md51", null ],
        [ "Testability", "md_docs_2overview.html#autotoc_md52", null ],
        [ "Observability", "md_docs_2overview.html#autotoc_md53", null ],
        [ "Maintainability", "md_docs_2overview.html#autotoc_md54", null ]
      ] ]
    ] ],
    [ "NxtCore-SRT Architecture Progress Report", "md_docs_2architecture.html", [
      [ "Project Overview", "md_docs_2architecture.html#autotoc_md56", null ],
      [ "Completed Components", "md_docs_2architecture.html#autotoc_md58", [
        [ "1. Kernel Core", "md_docs_2architecture.html#autotoc_md59", [
          [ "Completed", "md_docs_2architecture.html#autotoc_md60", null ]
        ] ],
        [ "2. Task Management", "md_docs_2architecture.html#autotoc_md62", [
          [ "Features", "md_docs_2architecture.html#autotoc_md63", null ]
        ] ],
        [ "3. Scheduler", "md_docs_2architecture.html#autotoc_md65", [
          [ "Features", "md_docs_2architecture.html#autotoc_md66", null ]
        ] ],
        [ "4. ARM Cortex-M Port Layer", "md_docs_2architecture.html#autotoc_md68", [
          [ "Features", "md_docs_2architecture.html#autotoc_md69", null ]
        ] ],
        [ "5. Secure System Call Framework", "md_docs_2architecture.html#autotoc_md71", [
          [ "Architecture", "md_docs_2architecture.html#autotoc_md72", null ],
          [ "Features", "md_docs_2architecture.html#autotoc_md73", null ]
        ] ],
        [ "6. Kernel Object Manager", "md_docs_2architecture.html#autotoc_md75", [
          [ "Supported Objects", "md_docs_2architecture.html#autotoc_md76", null ],
          [ "Object Features", "md_docs_2architecture.html#autotoc_md77", null ]
        ] ],
        [ "7. Mutex Implementation", "md_docs_2architecture.html#autotoc_md79", [
          [ "Completed Features", "md_docs_2architecture.html#autotoc_md80", null ],
          [ "Planned", "md_docs_2architecture.html#autotoc_md81", null ]
        ] ],
        [ "8. Timeout Manager", "md_docs_2architecture.html#autotoc_md83", [
          [ "Features", "md_docs_2architecture.html#autotoc_md84", null ]
        ] ],
        [ "9. Software Timer Module", "md_docs_2architecture.html#autotoc_md86", [
          [ "Features", "md_docs_2architecture.html#autotoc_md87", null ]
        ] ],
        [ "10. API Layer", "md_docs_2architecture.html#autotoc_md89", null ],
        [ "11. Security Architecture", "md_docs_2architecture.html#autotoc_md91", [
          [ "Implemented", "md_docs_2architecture.html#autotoc_md92", null ],
          [ "Planned", "md_docs_2architecture.html#autotoc_md93", null ]
        ] ],
        [ "12. Current Kernel Object Hierarchy", "md_docs_2architecture.html#autotoc_md95", null ]
      ] ],
      [ "Current Project Status", "md_docs_2architecture.html#autotoc_md97", null ],
      [ "Next Development Roadmap", "md_docs_2architecture.html#autotoc_md99", [
        [ "Synchronization", "md_docs_2architecture.html#autotoc_md100", null ],
        [ "IPC", "md_docs_2architecture.html#autotoc_md102", null ],
        [ "Memory Management", "md_docs_2architecture.html#autotoc_md104", null ],
        [ "Scheduler Improvements", "md_docs_2architecture.html#autotoc_md106", null ],
        [ "Security", "md_docs_2architecture.html#autotoc_md108", null ],
        [ "Diagnostics", "md_docs_2architecture.html#autotoc_md110", null ],
        [ "Future Platform Support", "md_docs_2architecture.html#autotoc_md112", null ]
      ] ],
      [ "Long-Term Vision", "md_docs_2architecture.html#autotoc_md114", null ]
    ] ],
    [ "NxtCore-SRT Configuration", "md_docs_2configuration.html", [
      [ "1. Overview", "md_docs_2configuration.html#autotoc_md116", null ],
      [ "2. Configuration Flow", "md_docs_2configuration.html#autotoc_md117", null ],
      [ "3. Root Kconfig", "md_docs_2configuration.html#autotoc_md118", null ],
      [ "4. Configuration File", "md_docs_2configuration.html#autotoc_md119", null ],
      [ "5. Generated Configuration", "md_docs_2configuration.html#autotoc_md120", null ],
      [ "6. Configuration Categories", "md_docs_2configuration.html#autotoc_md121", null ],
      [ "7. Configuration Principles", "md_docs_2configuration.html#autotoc_md122", [
        [ "Clear names", "md_docs_2configuration.html#autotoc_md123", null ],
        [ "Safe defaults", "md_docs_2configuration.html#autotoc_md124", null ],
        [ "Minimal dependencies", "md_docs_2configuration.html#autotoc_md125", null ],
        [ "Explicit relationships", "md_docs_2configuration.html#autotoc_md126", null ],
        [ "Deterministic builds", "md_docs_2configuration.html#autotoc_md127", null ]
      ] ],
      [ "8. Adding a New Configuration Option", "md_docs_2configuration.html#autotoc_md128", null ],
      [ "9. Module Configuration", "md_docs_2configuration.html#autotoc_md129", null ],
      [ "10. Documentation Generation", "md_docs_2configuration.html#autotoc_md130", null ],
      [ "11. Configuration Validation", "md_docs_2configuration.html#autotoc_md131", null ],
      [ "12. Best Practices", "md_docs_2configuration.html#autotoc_md132", null ]
    ] ],
    [ "NxtCore-SRT Testing", "md_docs_2testing.html", [
      [ "1. Overview", "md_docs_2testing.html#autotoc_md134", null ],
      [ "2. Testing Objectives", "md_docs_2testing.html#autotoc_md135", null ],
      [ "3. Test Organization", "md_docs_2testing.html#autotoc_md136", null ],
      [ "4. Unit Tests", "md_docs_2testing.html#autotoc_md137", null ],
      [ "5. Integration Tests", "md_docs_2testing.html#autotoc_md138", null ],
      [ "6. Scheduler Testing", "md_docs_2testing.html#autotoc_md139", null ],
      [ "7. Synchronization Testing", "md_docs_2testing.html#autotoc_md140", null ],
      [ "8. Timer Testing", "md_docs_2testing.html#autotoc_md141", null ],
      [ "9. Security Testing", "md_docs_2testing.html#autotoc_md142", null ],
      [ "10. Trace-Based Validation", "md_docs_2testing.html#autotoc_md143", null ],
      [ "11. Regression Testing", "md_docs_2testing.html#autotoc_md144", null ],
      [ "12. Test Configuration", "md_docs_2testing.html#autotoc_md145", null ],
      [ "13. Test Development Guidelines", "md_docs_2testing.html#autotoc_md146", null ],
      [ "14. Test Failure Investigation", "md_docs_2testing.html#autotoc_md147", null ],
      [ "15. Definition of Done", "md_docs_2testing.html#autotoc_md148", null ]
    ] ],
    [ "Data Structures", "annotated.html", [
      [ "Data Structures", "annotated.html", "annotated_dup" ],
      [ "Data Structure Index", "classes.html", null ],
      [ "Data Fields", "functions.html", [
        [ "All", "functions.html", "functions_dup" ],
        [ "Variables", "functions_vars.html", "functions_vars" ]
      ] ]
    ] ],
    [ "Files", "files.html", [
      [ "File List", "files.html", "files_dup" ],
      [ "Globals", "globals.html", [
        [ "All", "globals.html", "globals_dup" ],
        [ "Functions", "globals_func.html", "globals_func" ],
        [ "Variables", "globals_vars.html", null ],
        [ "Typedefs", "globals_type.html", null ],
        [ "Enumerations", "globals_enum.html", null ],
        [ "Enumerator", "globals_eval.html", "globals_eval" ],
        [ "Macros", "globals_defs.html", null ]
      ] ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"annotated.html",
"nxt__api_8h.html#a5a0a15aa7e9a017ad481498f18334988",
"nxt__kernel_8h.html#a35c00a31bc66d43a3ce3aa2881de98e8af9ab2d20cc8a5341bcb50cd27cd89a00",
"nxt__policy__edf_8c.html#a3d9ea163c0d5d183b14abad2d381baf5",
"nxt__stack_8h_source.html",
"nxt__test_8h.html#a4bb2c8022b1160d3c34effc7ac011b3aa1e2787fa8043720cd0b53aadc35f2b91",
"nxt__trace_8h.html#a5208ea9273aafd74b7f2bd9c3aecc3b0ab2734e87ba35eb889ecb20e451318e26",
"structnxt__mutex__t.html#a2d8b03b0fad8cba530bb73e5a1038a61",
"test__event__flags_8c.html"
];

const SYNCONMSG = 'click to disable panel synchronization';
const SYNCOFFMSG = 'click to enable panel synchronization';
const LISTOFALLMEMBERS = 'List of all members';