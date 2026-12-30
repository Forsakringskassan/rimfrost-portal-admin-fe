# rimfrost-portal-admin-fe changelog

Changelog of rimfrost-portal-admin-fe.

## 0.2.0 (2026-12-29)

### Features

-  use generated types from portal-admin-bff-openapi and type-check the build (FKPOC-1592) ([338a6](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/338a688e0dfc449) julolsso)  

## 0.1.1 (2026-12-11)

### Bug Fixes

-  Adapt api types to bff openapi ([1f168](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/1f168bd15d2b639) Lars Persson)  

## 0.1.0 (2026-12-08)

### Features

-  time out the task list request and offer retry (FKPOC-1571) ([cfecb](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/cfecbbcf09274ae) LisaWedin_Ductus)  
-  show modal when a move is blocked because of SID (FKPOC-1570) ([e8e33](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/e8e33c075b2ce0a) LisaWedin_Ductus)  

### Bug Fixes

-  address review comments (FKPOC-1571) ([87043](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/87043d0605664c2) LisaWedin_Ductus)  
-  address review comments (FKPOC-1570) ([aafaf](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/aafaf2b753094ac) LisaWedin_Ductus)  
-  address review comments (FKPOC-1569) ([8ec5d](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/8ec5d93e7b6ea8c) LisaWedin_Ductus)  
-  make "Rimfrost Admin" header link always show and reload the task list (FKPOC-1569) ([f12b4](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/f12b4b9a0fd9305) LisaWedin_Ductus)  

### Other changes

**Merge branch 'feat/FKPOC-1570-sid-modal-flytt' into feat/FKPOC-1571-tidsgrans-uppgiftslista**

* # Conflicts: 
* #	src/components/OulUppgiftLista.vue 
* #	src/utils/__tests__/get-oul-uppgifter.spec.ts 

[5dab1](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/5dab1c2b2fe01be) LisaWedin_Ductus *2026-12-07 13:31:08*

**Merge branch 'fix/FKPOC-1569-rimfrost-admin-lank' into feat/FKPOC-1570-sid-modal-flytt**


[1aaf6](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/1aaf68af0245e9c) LisaWedin_Ductus *2026-12-07 13:30:49*


## rimfrost-1_3 (2026-11-23)

## 0.0.3 (2026-11-05)

### Bug Fixes

-  remove sort dropdown above tables and tighten toolbar layout (FKPOC-1092) ([00322](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/003225a14826e1a) julolsso)  
-  hide current handläggare from move target list (FKPOC-1093) ([66342](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/6634278b1c44f6e) julolsso)  
-  add header to action column in OUL task list (FKPOC-1089) ([8dadc](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/8dadc02d75d39eb) julolsso)  
-  hide form when sorteringsordning fails to load (FKPOC-1087) ([124d4](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/124d42dab7cf6c3) julolsso)  
-  add missing loader and adjust loader placement (FKPOC-1087) ([98f51](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/98f515dcdaf54dc) julolsso)  
-  move aktiv tooltip panel below the checkbox (FKPOC-1088) ([6b2e8](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/6b2e8ed78ccf151) julolsso)  

### Other changes


## rimfrost-1_2 (2026-09-16)

## 0.0.2 (2026-09-15)

### Bug Fixes

-  namespace the runtime-config global per app ([0ad40](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/0ad4054e55e3cb1) LisaWedin_Ductus)  

## 0.0.1 (2026-09-11)

### Features

-  replace free-text handläggare fields with a name picker (FKPOC-995) ([79077](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/79077fef6dd7728) LisaWedin_Ductus)  
-  flytta uppgift till en specifik handläggare (FKPOC-995) ([c2c72](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/c2c720102b3d48e) LisaWedin_Ductus)  
-  aktiv markering och en hel del annat relaterat till sorteringsordning ([04073](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/040734be770246a) julolsso)  
-  added söka + sortera fields ([caeb9](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/caeb98c187be265) julolsso)  
-  wip ([59cd2](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/59cd2b0195f5f77) LisaWedin_Ductus)  
-  changes rendering conditions for de-allocation button and changes button type ([d1685](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/d1685197b71f56b) LisaWedin_Ductus)  
-  removes subheading and adds more sortable categories ([ad046](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/ad0468a0ccfd0c5) LisaWedin_Ductus)  
-  add unassign button to task list ([79628](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/79628e39f1ee36f) LisaWedin_Ductus)  
-  add preview of task order in sorteringsordning forms ([54f6f](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/54f6f83f7629699) LisaWedin_Ductus)  
-  adds more for update util ([021b3](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/021b3339d08b18f) LisaWedin_Ductus)  
-  adds util for future editing of sorteringsordning ([e6080](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/e6080af19b326d9) LisaWedin_Ductus)  
-  changes Sätt to Ange ([524fa](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/524fac8c0aeb583) LisaWedin_Ductus)  
-  fixes alignment and margin of buttons in table ([584a9](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/584a96499c8d83b) LisaWedin_Ductus)  
-  adds name field to sorteringsordning table and creation form ([14a8f](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/14a8ff851702dd6) LisaWedin_Ductus)  
-  adds basic sort configuration view and setup ([2a53a](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/2a53a9df2d879a2) LisaWedin_Ductus)  
-  updates utils for changes from be ([3e923](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/3e923b7721df7d6) LisaWedin_Ductus)  
-  adds util for unassign ([7437b](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/7437b44bbc668d4) LisaWedin_Ductus)  
-  adds util for sortering preview ([a7d48](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/a7d484c4014a198) LisaWedin_Ductus)  
-  adds util for deletion of a sorteringsordning ([1638e](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/1638e7fb33db2de) LisaWedin_Ductus)  
-  adds util and tests for put sorteringsordning as default ([5b22d](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/5b22d9a92246e25) LisaWedin_Ductus)  
-  adds util for patch task ([ba535](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/ba5354884f3a3f4) LisaWedin_Ductus)  
-  adds post util for new sorteringsordning ([98357](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/98357c410fded71) LisaWedin_Ductus)  
-  adds util for fetching unique sorteringsordning ([744c0](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/744c07cbcc5454f) LisaWedin_Ductus)  
-  adds get sorteringsordning endpoint ([1c79f](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/1c79f181c695070) LisaWedin_Ductus)  
-  adds get sorteringsordning endpoint ([df424](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/df424ac7a09bb18) LisaWedin_Ductus)  
-  adds get tasks endpoint from fe ([4cca0](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/4cca0e21dd9e76b) LisaWedin_Ductus)  
-  adds basic sorting of oul list ([183a8](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/183a89e5670bd9e) LisaWedin_Ductus)  
-  initial commit and basic portal ([8603a](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/8603ac82173726f) LisaWedin_Ductus)  

### Bug Fixes

-  address review findings on the default to aktiv rename (FKPOC-957) ([591af](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/591af457b6c2ea4) julolsso)  
-  replace ineffective disabled button prop with a real validation message ([0a3df](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/0a3df026e7c584d) LisaWedin_Ductus)  
-  tooltips and confirmations for sorteringsordningar comment fix ([c9bc6](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/c9bc6ae639c2187) julolsso)  
-  tooltips and confirmations for sorteringsordningar ([2a0ca](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/2a0cae4fe8bd37f) julolsso)  
-  removes redundant view path from doc ([c3b12](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/c3b12530e1d09b8) LisaWedin_Ductus)  
-  updates krav doc ([a41c1](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/a41c1f0b0707e16) LisaWedin_Ductus)  
-  merges development ([77888](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/778889a80105b56) LisaWedin_Ductus)  
-  name change konfiguration -> sorteringsordningar ([b0274](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/b0274cb4a561cc8) julolsso)  
-  restore null guard in handleSetDefault to prevent optimistic UI update on 404 ([635de](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/635def0f8c63f69) LisaWedin_Ductus)  
-  handle empty namn and null sort_by causing 400 on preview ([ac69f](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/ac69fac80566598) LisaWedin_Ductus)  
-  forgotten changes from last branch ([0547e](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/0547e8d047df545) LisaWedin_Ductus)  

### Other changes

**Update src/components/SorteringsordningarVy.vue**

* Co-authored-by: LisaWedin-Ductus &lt;lisa.wedin@ductus.se&gt; 

[4d5a6](https://github.com/Forsakringskassan/rimfrost-portal-admin-fe/commit/4d5a6a6bb4e0f38) Julia Olsson Ductus *2026-09-01 06:25:29*


