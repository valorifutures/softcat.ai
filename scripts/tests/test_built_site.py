import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("built_site_audit", Path(__file__).resolve().parents[1] / "validate-built-site.py")
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)


class BuiltSiteTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.root = Path(self.temporary.name)
        self.write("index.html", '<html lang="en-GB"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>Home</title></head><body><main id="main-content"><h1>Home</h1><a href="/guide#part">Guide</a><a href="https://elsewhere.example/missing">External</a><img src="/pixel.svg" alt=""></main></body></html>')
        self.write("guide/index.html", '<html lang="en-GB"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>Guide</title></head><body><main id="main-content"><h1>Guide</h1><h2 id="part">Part</h2><a name="old-anchor"></a><a href="../">Home</a></main></body></html>')
        self.write("pixel.svg", '<svg xmlns="http://www.w3.org/2000/svg"/>')
        self.write("search-index.json", json.dumps([{"url": "/guide#part"}]))
        self.write("feed.xml", '<rss><channel><item><link>https://softcat.ai/guide</link></item></channel></rss>')
        self.write("sitemap-index.xml", '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>https://softcat.ai/sitemap-0.xml</loc></sitemap></sitemapindex>')
        self.write("sitemap-0.xml", '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://softcat.ai/guide</loc></url></urlset>')
        self.write("llms.txt", '[Guide](https://softcat.ai/guide)')
        self.write("llms-full.txt", 'URL: https://softcat.ai/guide#part')

    def tearDown(self):
        self.temporary.cleanup()

    def write(self, path, content):
        target = self.root / path
        target.parent.mkdir(parents=True, exist_ok=True)
        if path.endswith(".html") and not content.lstrip().lower().startswith("<html"):
            content = f'<html lang="en-GB"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>Fixture</title></head><body>{content}</body></html>'
        target.write_text(content)

    def errors(self, **kwargs):
        return "\n".join(audit.audit_site(self.root, **kwargs)["errors"])

    def test_clean_site_checks_local_routes_assets_indexes_and_fragments(self):
        report = audit.audit_site(self.root)
        self.assertEqual(report["errors"], [])
        self.assertEqual(report["htmlPages"], 2)
        self.assertGreater(report["internalLinksChecked"], 4)
        self.assertEqual(report["localAssetsAndMetadataChecked"], 1)

    def test_missing_destinations_assets_and_fragments_are_reported(self):
        self.write("index.html", '<main id="main-content"><h1>Home</h1><a href="/missing">Missing</a><a href="/guide#absent">Bad fragment</a><script src="/lost.js"></script></main>')
        errors = self.errors()
        for text in ["missing destination /missing", "missing fragment /guide#absent", "missing destination /lost.js"]:
            self.assertIn(text, errors)

    def test_duplicate_ids_nested_links_and_shared_layout_headings_fail(self):
        self.write("index.html", '<main id="main-content"><h1>One</h1><h1>Two</h1><p id="same"></p><p id="same"></p><a href="/"><a href="/">Nested</a></a></main>')
        errors = self.errors()
        for text in ["duplicate IDs", "nested links", "exactly one h1"]:
            self.assertIn(text, errors)

    def test_accessibility_structure_is_checked_before_publication(self):
        self.write("index.html", '''
            <main id="main-content">
              <h1>Home</h1><h3>Skipped level</h3>
              <img src="/pixel.svg">
              <input id="unnamed"><button tabindex="2">Later</button>
              <textarea aria-labelledby="missing-label" aria-describedby="missing-help"></textarea>
              <button aria-controls="missing-panel">Open panel</button>
              <label for="missing-control">Missing control</label>
              <label for="not-a-control">Wrong target</label><div id="not-a-control"></div>
            </main>
        ''')
        errors = self.errors()
        for text in ["images need alt attributes", "input needs an accessible label", "aria-labelledby references missing IDs", "aria-describedby references missing IDs", "aria-controls references missing IDs", "label references missing or non-labelable control ID", "heading levels skip", "positive tabindex"]:
            self.assertIn(text, errors)

    def test_document_language_title_charset_and_mobile_viewport_are_required(self):
        self.write("index.html", '<html><head><title> </title></head><body><main><h1>Home</h1></main></body></html>')
        errors = self.errors()
        for text in ["document needs a language", "document needs a title", "document needs UTF-8 charset metadata", "document needs mobile viewport metadata"]:
            self.assertIn(text, errors)

    def test_explicit_wrapped_and_aria_labels_are_valid(self):
        self.write("index.html", '''
            <main id="main-content">
              <h1>Home</h1><h2>Form</h2>
              <img src="/pixel.svg" alt="">
              <label for="name">Name</label><input id="name">
              <label>Notes<textarea aria-describedby="notes-help"></textarea></label><p id="notes-help">Optional</p>
              <p id="choice-label">Choice</p><select aria-labelledby="choice-label"><option>One</option></select>
              <input aria-label="Search" aria-controls="results"><div id="results"></div>
            </main>
        ''')
        self.assertEqual(self.errors(), "")

    def test_links_and_buttons_need_accessible_names(self):
        self.write("index.html", '''
            <main id="main-content">
              <h1>Home</h1>
              <a href="/guide"><span aria-hidden="true">→</span></a>
              <button><svg aria-hidden="true"></svg></button>
              <a href="/" aria-labelledby="missing-action-name"></a>
            </main>
        ''')
        errors = self.errors()
        self.assertIn("a needs an accessible name", errors)
        self.assertIn("button needs an accessible name", errors)
        self.assertIn("a aria-labelledby references missing IDs", errors)

    def test_action_text_image_alt_and_aria_names_are_valid(self):
        self.write("index.html", '''
            <main id="main-content">
              <h1>Home</h1>
              <a href="/guide"><span>Read the guide</span></a>
              <a href="/"><img src="/pixel.svg" alt="Home"></a>
              <button aria-label="Open search"><svg aria-hidden="true"></svg></button>
              <p id="save-name">Save result</p><button aria-labelledby="save-name"></button>
            </main>
        ''')
        self.assertEqual(self.errors(), "")

    def test_redirects_and_encoded_named_fragments_are_checked(self):
        self.write("redirect/index.html", '<meta http-equiv="refresh" content="0; url=/guide#old-anchor">')
        self.write("encoded/index.html", '<a href="/guide#%70art">Part</a>')
        self.assertEqual(self.errors(), "")
        self.write("redirect/index.html", '<meta http-equiv="refresh" content="0; url=/missing">')
        self.assertIn("redirect: missing destination", self.errors())

    def test_encoded_path_escape_is_rejected_without_reading_outside_output(self):
        self.write("index.html", '<a href="/%2e%2e/outside.html">Outside</a>')
        self.assertIn("escapes the built directory", self.errors())

    def test_drafts_and_stale_tag_routes_are_not_allowed_to_reappear(self):
        self.write("draft/index.html", '<h1>Unpublished</h1>')
        self.write("tags/draft-only/index.html", '<h1>Draft tag</h1>')
        records = [{"path": "source/draft.md", "route": "/draft", "draft": True, "tags": ["draft-only"]}]
        errors = self.errors(records=records)
        self.assertIn("unpublished draft has a public route", errors)
        self.assertIn("stale or draft-only tag route", errors)

    def test_published_content_must_have_a_route_but_shared_tags_are_valid(self):
        self.write("tags/useful/index.html", '<h1>Useful</h1>')
        records = [{"path": "source/guide.md", "route": "/guide", "draft": False, "tags": ["useful"]}, {"path": "source/draft.md", "route": "/draft", "draft": True, "tags": ["useful"]}]
        self.assertEqual(self.errors(records=records), "")
        records[0]["route"] = "/missing"
        self.assertIn("published content has no built route", self.errors(records=records))

    def test_retirement_notices_need_noindex_and_the_exact_preserved_blob(self):
        entry = {"id": "old", "sourceBlob": "a" * 40}
        self.write("tools/old/index.html", '<meta name="robots" content="noindex, follow"><h1>Retired</h1>')
        args = {"retirements": [("tools", entry)], "verify_blob": lambda record: "a" * 40}
        self.assertEqual(self.errors(**args), "")
        args["verify_blob"] = lambda record: "b" * 40
        self.assertIn("preserved source blob does not match", self.errors(**args))
        self.write("tools/old/index.html", '<h1>Retired</h1>')
        self.assertIn("noindex metadata", self.errors(**args))

    def test_retired_entries_cannot_remain_in_search_or_sitemap(self):
        entry = {"id": "old"}
        self.write("tools/old/index.html", '<meta name="robots" content="noindex"><h1>Retired</h1>')
        self.write("search-index.json", json.dumps([{"url": "/tools/old/"}]))
        self.assertIn("retired content is still indexed", self.errors(retirements=[("tools", entry)]))

    def test_missing_and_malformed_discovery_files_fail_closed(self):
        self.write("search-index.json", "{")
        self.write("feed.xml", "<unclosed>")
        self.assertIn("Invalid or missing search index", self.errors())
        self.assertIn("Invalid or missing feed.xml", self.errors())

    def test_ai_discovery_manifests_need_local_urls_that_resolve(self):
        self.write("llms.txt", '[Missing](https://softcat.ai/missing)')
        self.assertIn("llms.txt: missing destination", self.errors())
        self.write("llms.txt", "No published URL")
        self.assertIn("Invalid or missing llms.txt", self.errors())
        (self.root / "llms-full.txt").unlink()
        self.assertIn("Invalid or missing llms-full.txt", self.errors())

    def test_discovery_indexes_reject_wrong_formats_and_nonlocal_search_urls(self):
        for url in ["javascript:alert(1)", "https://elsewhere.example/", "//elsewhere.example/"]:
            self.write("search-index.json", json.dumps([{"url": url}]))
            self.assertIn("root-relative URL", self.errors())
        self.write("feed.xml", "<other />")
        self.assertIn("expected rss XML", self.errors())
        self.write("sitemap-0.xml", "<urlset><url><loc /></url></urlset>")
        self.assertIn("empty discovery URL", self.errors())

    def test_404_recovery_is_not_a_search_result(self):
        self.write("404.html", '<meta name="robots" content="noindex"><main id="main-content"><h1>Not found</h1></main>')
        self.assertEqual(self.errors(), "")
        self.write("search-index.json", json.dumps([{"url": "/404.html"}]))
        self.assertIn("404 recovery page must be noindex", self.errors())


if __name__ == "__main__":
    unittest.main()
