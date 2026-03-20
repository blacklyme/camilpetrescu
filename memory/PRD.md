# PRD - Camil Petrescu Heritage Website

## Project Overview
**Date Created:** March 2026  
**Status:** MVP Complete  
**URL:** https://petrescu-legacy.preview.emergentagent.com

## Original Problem Statement
A heritage website for Romanian writer/dramatist Camil Petrescu, featuring an interactive 3-generation family tree:
1. Camil Petrescu (Tatăl) - died ~1894, before writer's birth
2. Camil Petrescu (Scriitorul, 1894-1957) - the famous writer and Academy member
3. Camil Valeriu Petrescu (Fiul, prezent) - historian, Lector Univ. Dr. at West University of Timișoara

Family connection confirmed personally by user. Site in Romanian language. Bold "Museum Noir" design.

## User Personas
- Romanian cultural audience and literature enthusiasts
- Literature students studying Camil Petrescu's works
- Academic researchers in Romanian literature
- Family members and those interested in Romanian cultural heritage
- History enthusiasts interested in Banat region

## Architecture
- **Frontend:** React 19 + Tailwind CSS + Framer Motion 12
- **Backend:** FastAPI (minimal, content is static)
- **Database:** MongoDB (minimal use)
- **Fonts:** Playfair Display (headings), Manrope (body), Courier Prime (mono/accents)
- **Design Theme:** Museum Noir - dark background (#0c0a09), rose/amber accents

## What's Been Implemented (March 2026)

### Core Sections
1. **Hero Section** - Full-screen with Camil Petrescu portrait ghost, massive typography, dates, quote, Academy badge
2. **Arbore Genealogic** - 3-generation interactive family tree with animated SVG connectors, scroll-triggered animations
   - Gen I: Tatăl (ghostly/faded style) 
   - Gen II: Scriitorul (prominent, with real Wikipedia portrait)
   - Gen III: Camil Valeriu Petrescu (modern/academic)
3. **Biografie** - Two-column layout with sticky portrait left, vertical timeline right (11 key events 1894-1957)
4. **Opera Literară** - Tabbed work showcase (Romane, Dramaturgie, Studii & Eseuri, Poezie) with animated cards
5. **Camil Valeriu Petrescu** - Historian section with academic details, research areas, selected publications
6. **Moștenirea în Cuvinte** - 6 famous quotes grid + closing statement
7. **Footer** - Simple footer with family info and heritage project note

### Components Created
- `Navbar.jsx` - Floating glassmorphism nav with smooth scroll, mobile menu
- `HeroSection.jsx` - Cinematic full-screen hero with parallax
- `FamilyTree.jsx` - Custom 3-generation vertical flow component
- `BiographySection.jsx` - Sticky-left / scrollable-right timeline
- `LiteraryWorks.jsx` - Tabbed works grid with AnimatePresence transitions
- `HistorianSection.jsx` - Two-column academic profile section
- `LegacySection.jsx` - Quotes grid + footer

### Libraries
- framer-motion@12.38.0 (animations, useInView, scroll effects)
- lucide-react (icons throughout)
- Google Fonts: Playfair Display, Manrope, Courier Prime

## Backlog / Future Enhancements

### P0 - Critical
- None currently blocking

### P1 - High Value
- [ ] Add language switcher (RO/EN) for international audience
- [ ] Add real photo of Camil Valeriu Petrescu when available
- [ ] SEO meta tags (Open Graph for social sharing)
- [ ] Loading state / skeleton screens for images

### P2 - Nice to Have
- [ ] Interactive reading room: embedded excerpts from novels
- [ ] Audio player with actor readings from works
- [ ] Gallery section with historical photos of the era
- [ ] Interactive timeline map (București, Timișoara, war routes)
- [ ] Print/PDF biography generation
- [ ] Dark/light mode toggle

## Key Content Details

### Camil Petrescu (Tatăl) - Generation I
- Died before writer's birth (~1894)
- Mother: Ana Cheler (also died shortly after writer's birth)
- Writer raised by nanny of police commissioner Tudor Popescu

### Camil Petrescu (Scriitorul) - Generation II  
- Born: 9/21 April 1894, București
- Died: 14 May 1957, București (buried: Cimitirul Bellu)
- Married: Eugenia Marian (1947)
- Sons: Camil Aurelian (1947), Octavian Eugeniu (1950)
- Romanian Academy Member: 1948
- Wikipedia photo used: https://upload.wikimedia.org/wikipedia/commons/c/c1/Camil_Petrescu.jpg

### Camil Valeriu Petrescu - Generation III
- Lector Universitar Doctor
- Facultatea de Litere, Istorie și Teologie  
- Departamentul de Istorie
- Universitatea de Vest din Timișoara
- Bd. Vasile Pârvan nr. 4, Timișoara
- Research: History of Banat region, Timișoara urbanization & industrialization

## Testing Status
- Frontend: 100% pass (all 11 features tested)
- Backend: N/A (static content site)
