# Resume and Bio-data Website — Project Plan

## Project brief

Create a small, assignment-ready, multi-page personal website from the resume. Keep it easy to explain and maintain, using only HTML, CSS, JavaScript, and a small amount of jQuery for simple animation. Use the navy blue and steel gray palette. Do not add a framework, backend, database, or features that are not needed for presenting the resume.

## VTU lab topics to demonstrate

The VTU 2022 scheme CSE fifth-semester course is **BCSL504 Web Technology Lab**. Its listed experiments cover:

- Basic HTML: page title, headings (`h1`–`h6`), paragraphs, horizontal rules, line breaks, block quotes, preformatted text, and text emphasis/subscript/superscript.
- Tables with header/footer, row and column spans, and cell/row styling.
- External CSS, tag and other selectors, and styling for headings, paragraphs, divs, spans, time, images, and links.
- Forms and a range of HTML input elements.
- Semantic HTML elements such as `header`, `footer`, `section`, `article`, `aside`, `figure`, and `table`.
- JavaScript and HTML/CSS calculator operations; JSON/date and CSV conversions; hashing.
- PHP exercises (visitor count and database sorting), jQuery append/animate/color changes, and Ajax exercises (plain JavaScript and jQuery requests, `getJSON`, `parseJSON`).
- A programming assignment specifically asks for a multiple-page website containing resume and bio-data, styled with CSS/jQuery/JavaScript.

For this resume assignment, use the HTML, CSS, JavaScript, and jQuery topics that fit naturally: semantic structure, tables, forms/inputs, selectors, and a restrained animation. The PHP, database, calculator, JSON/CSV, hashing, and Ajax exercises are separate lab exercises and do not belong in this simple resume website. This also respects the requested HTML/CSS/JS-only scope.

Source: [Official VTU 2022 scheme syllabus page](https://vtu.ac.in/b-e-scheme-syllabus/) and the [CSE 2022 scheme syllabus PDF](https://mite.ac.in/wp-content/uploads/2025/01/VTU_22_cse_Syllabus.pdf), BCSL504 experiment list and programming assignment.

## Suggested layout

Use a clean portfolio/resume layout with a shared header and navigation on every page. Choose a readable sans-serif font such as Arial or system-ui so no font download is required.

- **Navy blue** for the header, navigation, and prominent headings.
- **Steel gray** for secondary text, borders, and muted panels.
- **White or very light gray** page background, with one restrained accent color only if needed for links or buttons.
- Use generous spacing, consistent heading sizes, simple cards, and a single-column mobile layout. Avoid crowded effects, decorative gradients, and excessive animation.

“Suitable layout” means selecting a page structure and visual arrangement that makes the resume information easy to scan and navigate. A top navigation with clear page names and consistent content sections is suitable here.

## Pages and content

1. **`index.html` — Home / Bio-data**
   - Name, role or course, short introduction, and a profile image only if available.
   - Bio-data/contact details in a compact, accessible table or definition list.
   - Career objective as a short quotation or paragraph.
   - Links to the full resume and certificates.
2. **`resume.html` — Resume**
   - Academic qualifications in a real HTML table with column headings.
   - Technical skills grouped into readable lists.
   - Projects, work experience, co-curricular and extracurricular activities, leadership, hackathons, cultural activities, and seminars as semantic sections/articles.
3. **`certificates.html` — Certificates**
   - List certificates with title, issuer, date, and an optional link/image when supplied.

Keep every item grounded in the actual resume. Do not invent personal data, achievements, dates, grades, or certificate details. If the resume has little certificate content, this page can instead be a clearly labeled “Activities & Certificates” page.

## Build steps

1. **Collect and organize resume facts.** Group the supplied information into contact/bio-data, objective, academics, skills, projects, experience, activities, and certificates. Mark missing details for the owner to fill in; do not guess.
2. **Sketch the pages.** Decide the shared header/navigation, content order, and footer. Keep the same menu and palette across all pages.
3. **Create the HTML pages.** Use valid document structure (`doctype`, `html`, `head`, `title`, `body`), semantic landmarks, headings in order, paragraphs, lists, links, `time` for dates, and a table only for genuinely tabular information such as education. Use labels if any form/input is included. Add descriptive alt text to meaningful images.
4. **Add one shared external stylesheet.** Put the palette and spacing in CSS custom properties. Style headings, paragraphs, sections, cards, tables, links, images, and navigation with a few clear selectors. Add a small-screen media query so navigation and tables remain usable on phones.
5. **Add minimal JavaScript/jQuery.** Include jQuery only for one simple reveal/fade or menu interaction, and keep the page usable if animation does not run. Avoid adding a form that pretends to submit or storing personal details in the browser. Link the jQuery library in the simplest course-appropriate way; if using a hosted copy, internet access is needed at runtime.
6. **Check content and presentation manually.** Open each page in a browser, follow every navigation link, confirm the resume facts are accurate, check readable contrast and keyboard focus, resize to a narrow screen, and confirm no broken images or empty links. This is a simple visual/content check, not a need for elaborate tooling.
7. **Prepare the assignment hand-in.** Keep the three HTML files, shared CSS, JavaScript, and any supplied assets together in one folder. Add the hosted link only if hosting is required by the instructor; the VTU assignment text mentions hosting on a cloud platform.

## Simple folder structure

```text
resume-website/
  index.html
  resume.html
  certificates.html
  css/
    style.css
  js/
    script.js
  images/
    (optional supplied profile/certificate images)
```

## Keep the scope manageable

- No framework, PHP, database, login, visitor counter, contact backend, or elaborate dashboard.
- No need to force every lab experiment into the resume site. The multi-page resume/bio-data assignment is the direct match; demonstrate the relevant HTML/CSS/JS/jQuery topics naturally.
- Use jQuery for one small animation only. The content and navigation should remain clear without it.
- AI can help with an initial outline or proofreading, but use the resume as the source of truth and review all wording yourself. The page structure and code should be simple enough to explain in a lab demonstration.
