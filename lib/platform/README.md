# ScripticX platform tour

The browser demos use a snapshot of the ScripticX web app at `54aaf12`
under the accompanying MIT license. This directory contains the MiniScript+
interpreter, graph parser and lesson quiz logic. The console, Monaco
configuration, graph renderer and quiz in `components/platform` adapt the
same revision for the smaller public page.

The tour uses local examples and keeps visitor edits in memory. It never
reads a student account or submits work. The public demo limits programs
to 8,000 characters, string concatenations to 8,192 characters and graphs
to 40 nodes. Monaco assets are copied from npm before dev and build.

When updating the snapshot, check the tour in both languages. The editor
should print 14, replace 2048 with 12345, step through the debugger and
finish at 15. The quiz should finish with 2/2. The graph should gain a
directed edge from 1 to 3. Clicking into
any scene should stop the guide and preserve edits across tab switches.
