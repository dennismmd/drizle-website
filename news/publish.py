#!/usr/bin/env python3
"""Publish attributed tourism-news links from configured RSS/Atom feeds.

This workflow does not call a paid AI API and does not copy article bodies.
It stores the headline, publisher, publication date and original source URL.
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
MAX_PER_SOURCE = 5
MAX_TOTAL = 150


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


def normalise_date(value):
    if not value:
        return datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=datetime.timezone.utc)
        return parsed.astimezone(datetime.timezone.utc).date().isoformat()
    except (TypeError, ValueError, OverflowError):
        try:
            parsed = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
            if parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=datetime.timezone.utc)
            return parsed.astimezone(datetime.timezone.utc).date().isoformat()
        except (TypeError, ValueError, OverflowError):
            return datetime.datetime.now(datetime.timezone.utc).date().isoformat()


def parse_feed(raw):
    root = ET.fromstring(raw)
    items = root.findall(".//item")
    if items:
        for item in items:
            yield {
                "title": text_of(item, ["title"]),
                "link": text_of(item, ["link"]),
                "date": text_of(item, ["pubDate", "{http://purl.org/dc/elements/1.1/}date"]),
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
        }


def main():
    existing = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else []
    if not isinstance(existing, list):
        existing = []
    known = {item.get("source_url") for item in existing if isinstance(item, dict)}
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
                headers={"User-Agent": "DRIZLE-JournalBot/1.0 (+https://drizle.online)"}
            )
            with urllib.request.urlopen(request, timeout=30) as response:
                entries = list(parse_feed(response.read()))
        except Exception as error:
            print("Feed error:", publisher, str(error))
            continue

        count = 0
        for entry in entries:
            if count >= MAX_PER_SOURCE:
                break
            title = clean(entry.get("title", ""))
            link = safe_source_url(entry.get("link", ""))
            if not title or not link or link in known:
                continue
            added.append({
                "title": title,
                "source": publisher or "Original publisher",
                "source_url": link,
                "date": normalise_date(entry.get("date", "")),
                "summary": "Open the original publisher’s report for the complete story and context.",
                "path": ""
            })
            known.add(link)
            count += 1

    if added:
        combined = (added + existing)[:MAX_TOTAL]
        OUT.write_text(
            json.dumps(combined, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8"
        )
    print("Published", len(added), "new DRIZLE Journal source links.")


if __name__ == "__main__":
    main()
