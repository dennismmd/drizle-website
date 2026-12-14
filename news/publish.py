#!/usr/bin/env python3
"""Publish Kenya and international tourism headlines from attributed RSS/Atom sources.

Only headline, publisher, date and source link are stored. Article bodies are not copied.
The rolling six-month window keeps useful recent context while source-level topic filters
keep the Journal focused on tourism, travel and destination coverage.
"""
import datetime
import email.utils
import html
import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
NEWS = ROOT / "news"
SOURCES = json.loads((NEWS / "sources.json").read_text(encoding="utf-8"))
OUT = NEWS / "articles.json"
ARCHIVE = NEWS / "archive.json"
MAX_PER_SOURCE = 12
MAX_TOTAL = 150
LOOKBACK_DAYS = 180
ARCHIVE_AFTER_DAYS = 30


def clean(value):
    value = re.sub(r"<[^>]+>", " ", value or "")
    return re.sub(r"\s+", " ", html.unescape(value)).strip()


def text_of(node, names):
    for name in names:
        element = node.find(name)
        if element is not None and element.text:
            return element.text.strip()
    return ""


def safe_source_url(value):
    value = (value or "").strip()
    parsed = urlparse(value)
    return value if parsed.scheme == "https" and parsed.netloc else ""


def parse_date(value):
    if not value:
        return None
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=datetime.timezone.utc)
        return parsed.astimezone(datetime.timezone.utc).date()
    except (TypeError, ValueError, OverflowError):
        try:
            parsed = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
            if parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=datetime.timezone.utc)
            return parsed.astimezone(datetime.timezone.utc).date()
        except (TypeError, ValueError, OverflowError):
            return None


def parse_feed(raw):
    root = ET.fromstring(raw)
    items = root.findall(".//item")
    if items:
        for item in items:
            yield {
                "title": text_of(item, ["title"]),
                "link": text_of(item, ["link"]),
                "date": text_of(item, ["pubDate", "{http://purl.org/dc/elements/1.1/}date"]),
                "description": text_of(item, ["description", "{http://purl.org/rss/1.0/modules/content/}encoded"]),
            }
        return

    atom = "{http://www.w3.org/2005/Atom}"
    for item in root.findall(".//" + atom + "entry"):
        link = ""
        for element in item.findall(atom + "link"):
            if element.get("rel", "alternate") == "alternate":
                link = element.get("href", "")
                break
        yield {
            "title": text_of(item, [atom + "title"]),
            "link": link,
            "date": text_of(item, [atom + "published", atom + "updated"]),
            "description": text_of(item, [atom + "summary", atom + "content"]),
        }


def main():
    today = datetime.datetime.now(datetime.timezone.utc).date()
    cutoff = today - datetime.timedelta(days=LOOKBACK_DAYS)
    active_cutoff = today - datetime.timedelta(days=ARCHIVE_AFTER_DAYS)
    existing = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else []
    archived = json.loads(ARCHIVE.read_text(encoding="utf-8")) if ARCHIVE.exists() else []
    if not isinstance(existing, list):
        existing = []
    if not isinstance(archived, list):
        archived = []

    archive_by_link = {}
    for item in archived:
        if isinstance(item, dict):
            link = safe_source_url(item.get("source_url", ""))
            if link:
                item["source_url"] = link
                archive_by_link[link] = item

    retained = []
    known = set(archive_by_link)
    for item in existing:
        if not isinstance(item, dict):
            continue
        date = parse_date(item.get("date", ""))
        link = safe_source_url(item.get("source_url", ""))
        if not date or not link or link in known:
            continue
        item["date"] = date.isoformat()
        item["source_url"] = link
        known.add(link)
        if date < active_cutoff:
            archive_by_link[link] = item
        elif date <= today:
            retained.append(item)

    added = []
    for source in SOURCES:
        if not source.get("enabled", False):
            continue
        feed_url = safe_source_url(source.get("feed_url", ""))
        publisher = clean(source.get("publisher", "Original publisher"))
        if not feed_url:
            print("Skipping invalid feed URL:", publisher)
            continue
        try:
            request = urllib.request.Request(
                feed_url,
                headers={"User-Agent": "DRIZLE-JournalBot/2.0 (+https://drizle.online)"}
            )
            with urllib.request.urlopen(request, timeout=30) as response:
                entries = list(parse_feed(response.read()))
        except Exception as error:
            print("Feed error:", publisher, str(error))
            continue

        count = 0
        keywords = [str(word).lower() for word in source.get("keywords_any", [])]
        for entry in entries:
            if count >= MAX_PER_SOURCE:
                break
            title = clean(entry.get("title", ""))
            link = safe_source_url(entry.get("link", ""))
            date = parse_date(entry.get("date", ""))
            description = clean(entry.get("description", ""))
            haystack = (title + " " + description).lower()
            if not title or not link or not date or date < cutoff or date > today:
                continue
            if link in known:
                continue
            if keywords and not any(word in haystack for word in keywords):
                continue

            record = {
                "title": title,
                "source": publisher or "Original publisher",
                "region": source.get("region", "Kenya"),
                "source_url": link,
                "date": date.isoformat(),
                "summary": "Open the original publisher’s report for the full story and context.",
                "path": ""
            }
            if date < active_cutoff:
                archive_by_link[link] = record
            else:
                added.append(record)
            known.add(link)
            count += 1

    combined_all = sorted(added + retained, key=lambda item: item.get("date", ""), reverse=True)
    combined = combined_all[:MAX_TOTAL]
    for item in combined_all[MAX_TOTAL:]:
        link = safe_source_url(item.get("source_url", ""))
        if link:
            archive_by_link[link] = item

    archive_items = sorted(archive_by_link.values(), key=lambda item: item.get("date", ""), reverse=True)
    ARCHIVE.write_text(json.dumps(archive_items, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    OUT.write_text(json.dumps(combined, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Published", len(added), "new DRIZLE Journal links across Kenya and international sources; retained", len(retained), "recent links; archived", len(archive_items), "older links.")


if __name__ == "__main__":
    main()
