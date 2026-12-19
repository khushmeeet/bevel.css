// Gates that read bevel.css and the docs pages directly: size, version,
// tokens, colours, assets, ordering, coverage and releases. The lint, visual
// and accessibility gates live in Stylelint and Playwright; `make test` runs
// them all.
package bevel

import (
	"os"
	"regexp"
	"slices"
	"strings"
	"testing"
)

// The spec's size budget: under 12 KB unminified.
const maxBytes = 12 * 1024

// Every token in the spec's Design tokens block. bevel.css may define more,
// but never fewer.
var specTokens = []string{
	"--page", "--well", "--well-2", "--bar-top", "--bar-bottom",
	"--rule", "--rule-soft", "--rule-bar", "--edge", "--edge-strong",
	"--text", "--text-2", "--muted", "--faint",
	"--accent", "--accent-top", "--accent-edge", "--accent-tint", "--accent-tint-edge",
	"--ok-bg", "--ok", "--warn-bg", "--warn", "--bad-bg", "--bad", "--neutral-bg", "--neutral",
	"--dot-coral", "--dot-sky", "--dot-sun", "--dot-lilac", "--dot-gray",
	"--lift", "--shadow-rgb", "--raise", "--raise-accent", "--sink", "--press", "--press-accent",
	"--font", "--mono", "--fs-label", "--fs-meta", "--fs-small", "--fs-body", "--fs-lead",
	"--fs-title", "--fs-display", "--lh",
	"--control-h", "--icon-btn", "--seg-h", "--nav-item-h", "--row-h", "--bar-h",
	"--s1", "--s2", "--s3", "--s4", "--s5", "--s6", "--s7", "--s8", "--s9", "--s10",
	"--r", "--r-sm", "--r-seg", "--r-pill",
	"--t-press", "--t-state", "--ease-settle",
}

// The spec's Ordering: tokens, base, layout helpers, components in the order
// of the Components table, touch query, reduced-motion query. Each section
// opens with one of these comments.
var sections = []string{
	"/* Base */", "/* Layout */",
	"/* Navbar */", "/* Button */", "/* Text field */", "/* Segmented control */",
	"/* Switch", "/* Checkbox", "/* Sidebar item */", "/* List row", "/* Table */",
	"/* Status pill", "/* Category dot */", "/* Info banner */", "/* Progress",
	"/* Section label */", "/* Touch */", "/* Reduced motion */",
}

var (
	commentRE   = regexp.MustCompile(`(?s)/\*.*?\*/`)
	attributeRE = regexp.MustCompile(`\[[^\]]*\]`)
	classRE     = regexp.MustCompile(`\.(-?[_a-zA-Z][_a-zA-Z0-9-]*)`)
	tokenDefRE  = regexp.MustCompile(`(--[a-z0-9-]+)\s*:`)
	tokenUseRE  = regexp.MustCompile(`var\(\s*(--[a-z0-9-]+)`)
	hexRE       = regexp.MustCompile(`(#[0-9a-fA-F]{3,8})\b`)
	htmlClassRE = regexp.MustCompile(`(?s)<[a-zA-Z][^>]*?\sclass\s*=\s*"([^"]*)"`)
	versionRE   = regexp.MustCompile(`^/\* bevel\.css v(\d+\.\d+\.\d+) \*/\n`)

	releaseRE      = regexp.MustCompile(`(?m)^## \[(\d+\.\d+\.\d+)\]`)
	releaseIDRE    = regexp.MustCompile(`<h2 id="v(\d+\.\d+\.\d+)"`)
	namedReleaseRE = regexp.MustCompile(`(?:bevel-|bevel\.css v?|download/v)(\d+\.\d+\.\d+)`)
)

// The docs pages and the demo. Each may use only classes bevel.css defines:
// the docs' page-only styles, in site/docs.css, hang off data attributes.
var pages = []string{
	"site/index.html", "site/reference.html", "site/changelog.html", "site/source.html",
	"demo/index.html",
}

func TestSize(t *testing.T) {
	css := read(t, "bevel.css")
	t.Logf("bevel.css: %d bytes (limit %d)", len(css), maxBytes)
	if len(css) >= maxBytes {
		t.Errorf("bevel.css is %d bytes, over the %d byte budget", len(css), maxBytes)
	}
}

// Line 1 names the version, and it is the newest release in CHANGELOG.md.
func TestVersion(t *testing.T) {
	m := versionRE.FindStringSubmatch(read(t, "bevel.css"))
	if m == nil {
		t.Fatal(`bevel.css must start with a "/* bevel.css vX.Y.Z */" line`)
	}
	releases := allMatches(releaseRE, read(t, "CHANGELOG.md"))
	if len(releases) == 0 || m[1] != releases[0] {
		t.Errorf("bevel.css says v%s; the newest release in CHANGELOG.md is %v", m[1], releases[:min(1, len(releases))])
	}
}

func TestTokens(t *testing.T) {
	root, rest := splitRoot(t)
	defined := matches(tokenDefRE, root)
	used := matches(tokenUseRE, root+rest)

	for _, name := range specTokens {
		if !slices.Contains(defined, name) {
			t.Errorf("%s is in the spec but not defined on :root", name)
		}
	}
	for _, name := range used {
		if !slices.Contains(defined, name) {
			t.Errorf("%s is used but never defined on :root", name)
		}
	}
	if extra := matches(tokenDefRE, rest); len(extra) > 0 {
		t.Errorf("tokens must be defined once, on :root; also defined elsewhere: %v", extra)
	}
}

// No component uses a raw hex value except #fff in gradient stops and
// highlights.
func TestNoRawHex(t *testing.T) {
	_, rest := splitRoot(t)
	for _, hex := range allMatches(hexRE, rest) {
		if strings.ToLower(hex) != "#fff" {
			t.Errorf("raw colour %s outside :root; use a token", hex)
		}
	}
}

// No imports and no assets: no images, web fonts or icon fonts.
func TestNoAssets(t *testing.T) {
	css := commentRE.ReplaceAllString(read(t, "bevel.css"), "")
	for _, banned := range []string{"@import", "url(", "@font-face", "@layer"} {
		if strings.Contains(css, banned) {
			t.Errorf("bevel.css contains %s", banned)
		}
	}
}

func TestOrder(t *testing.T) {
	css := read(t, "bevel.css")
	last := strings.Index(css, ":root {")
	for _, section := range sections {
		at := strings.Index(css, section)
		if at < 0 {
			t.Errorf("no %q section", section)
			continue
		}
		if at < last {
			t.Errorf("%q is out of order", section)
		}
		last = at
	}
}

func TestCoverage(t *testing.T) {
	cssClasses := classesInCSS(read(t, "bevel.css"))
	referenceClasses := classesInHTML(read(t, "site/reference.html"))

	if len(cssClasses) == 0 {
		t.Fatal("found no classes in bevel.css")
	}
	for _, class := range cssClasses {
		if !slices.Contains(referenceClasses, class) {
			t.Errorf(".%s is in bevel.css but missing from site/reference.html", class)
		}
	}
	for _, page := range pages {
		for _, class := range classesInHTML(read(t, page)) {
			if !slices.Contains(cssClasses, class) {
				t.Errorf(".%s is used in %s but bevel.css doesn't define it", class, page)
			}
		}
	}
}

// The changelog page has a section for every release in CHANGELOG.md, in the
// same order, and every page that names a release names the newest one, so a
// release can't leave the docs behind.
func TestReleases(t *testing.T) {
	releases := allMatches(releaseRE, read(t, "CHANGELOG.md"))
	if len(releases) == 0 {
		t.Fatal("found no releases in CHANGELOG.md")
	}
	if onPage := allMatches(releaseIDRE, read(t, "site/changelog.html")); !slices.Equal(onPage, releases) {
		t.Errorf("site/changelog.html has releases %v; CHANGELOG.md has %v", onPage, releases)
	}

	newest := releases[0]
	for _, name := range append([]string{"README.md"}, pages...) {
		for _, release := range unique(allMatches(namedReleaseRE, read(t, name))) {
			if release != newest {
				t.Errorf("%s names release %s; the newest is %s", name, release, newest)
			}
		}
	}
}

// splitRoot returns the body of the :root block and everything after it,
// both without comments.
func splitRoot(t *testing.T) (root, rest string) {
	t.Helper()
	css := commentRE.ReplaceAllString(read(t, "bevel.css"), "")
	start := strings.Index(css, ":root {")
	if start < 0 {
		t.Fatal("no :root block in bevel.css")
	}
	end := start + strings.Index(css[start:], "}")
	return css[start:end], css[end+1:]
}

// classesInCSS returns every class named in a selector of a style rule.
func classesInCSS(css string) []string {
	var classes []string
	for _, selector := range selectors(css) {
		selector = attributeRE.ReplaceAllString(selector, "")
		classes = append(classes, matches(classRE, selector)...)
	}
	return unique(classes)
}

// selectors returns the selector list of every style rule, skipping at-rule
// preludes such as "@media (pointer: coarse)" and every declaration block,
// keyframe selectors included. bevel.css doesn't use native nesting.
func selectors(css string) []string {
	css = commentRE.ReplaceAllString(css, "")

	var out []string
	start, inKeyframes := 0, false
	for i := 0; i < len(css); i++ {
		switch css[i] {
		case '{':
			prelude := strings.TrimSpace(css[start:i])
			switch {
			case strings.HasPrefix(prelude, "@keyframes"):
				inKeyframes = true
			case strings.HasPrefix(prelude, "@"):
			default:
				if !inKeyframes {
					out = append(out, prelude)
				}
				i += strings.IndexByte(css[i:], '}')
			}
			start = i + 1
		case '}':
			inKeyframes = false
			start = i + 1
		case ';':
			start = i + 1
		}
	}
	return out
}

// classesInHTML returns every class in a class attribute of a real tag, so
// escaped markup in code samples doesn't count.
func classesInHTML(html string) []string {
	var classes []string
	for _, m := range htmlClassRE.FindAllStringSubmatch(html, -1) {
		classes = append(classes, strings.Fields(m[1])...)
	}
	return unique(classes)
}

// matches returns the first group of every match, sorted, without repeats.
func matches(re *regexp.Regexp, s string) []string {
	return unique(allMatches(re, s))
}

// allMatches returns the first group of every match, in order.
func allMatches(re *regexp.Regexp, s string) []string {
	var out []string
	for _, m := range re.FindAllStringSubmatch(s, -1) {
		out = append(out, m[1])
	}
	return out
}

func unique(s []string) []string {
	slices.Sort(s)
	return slices.Compact(s)
}

func read(t *testing.T, name string) string {
	t.Helper()
	b, err := os.ReadFile(name)
	if err != nil {
		t.Fatal(err)
	}
	return string(b)
}
