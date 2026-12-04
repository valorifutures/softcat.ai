"""Keep the browser-refresh record complete enough to preserve its published label."""
import json
import unittest
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


class RunStateFromHtml(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.states = []
        self.current = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "span" and "data-run-state" in attributes:
            self.current = {"attributes": attributes, "text": []}

    def handle_data(self, data):
        if self.current is not None:
            self.current["text"].append(data)

    def handle_endtag(self, tag):
        if tag == "span" and self.current is not None:
            self.current["text"] = "".join(self.current["text"]).strip()
            self.states.append(self.current)
            self.current = None


class PipelineStatePublicationTests(unittest.TestCase):
    def test_home_refresh_receives_the_latest_run_counts(self):
        runs = json.loads((ROOT / "src/data/pipeline/runs.json").read_text(encoding="utf-8"))
        latest = max(runs, key=lambda run: datetime.fromisoformat(run["timestamp"].replace("Z", "+00:00")))
        home = ROOT / "dist/index.html"
        self.assertTrue(home.is_file(), "Build the site before checking the published run state")
        states = RunStateFromHtml(home.read_text(encoding="utf-8")).states
        self.assertTrue(states, "The home page must publish its latest run state")
        state = states[0]
        self.assertEqual(state["attributes"].get("data-timestamp"), latest["timestamp"])
        self.assertEqual(state["attributes"].get("data-status"), latest["status"])
        for field, attribute in (("items_published", "data-items-published"), ("items_rejected", "data-items-rejected")):
            if isinstance(latest.get(field), int) and not isinstance(latest[field], bool):
                self.assertEqual(state["attributes"].get(attribute), str(latest[field]))
        if latest["status"] == "partial" and latest.get("items_published", 0) > 0 and latest.get("items_rejected", 0) > 0:
            self.assertEqual(state["text"], "Published with review holds")


if __name__ == "__main__":
    unittest.main()
