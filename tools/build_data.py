"""Builds data.json for the guide from the theme's own *.schema.json files, so the reference always matches the theme.
Usage: python -X utf8 tools/build_data.py [path-to-atelier-theme]  (default ../atelier-theme)"""
import glob, json, os, sys

root = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "..", "atelier-theme")


def load(p):
    with open(p, encoding="utf8") as f:
        return json.load(f)


def bi(v):
    if isinstance(v, dict):
        return {"ar": v.get("ar", ""), "en": v.get("en", "")}
    return {"ar": "" if v is None else str(v), "en": "" if v is None else str(v)}


def setting(x):
    o = {"id": x["id"], "t": x.get("type", "text"), "l": bi(x.get("label", x["id"]))}
    if "default" in x and x["default"] is not None and not isinstance(x["default"], (list, dict)):
        o["d"] = x["default"]
    if x.get("info"):
        o["i"] = bi(x["info"])
    if x.get("options"):
        o["o"] = [{"v": op.get("value"), "l": bi(op.get("label", op.get("value")))} for op in x["options"]]
    for k, n in (("min", "min"), ("max", "max"), ("step", "step"), ("unit", "u"), ("max_items", "mx")):
        if k in x:
            o[n] = x[k]
    if x.get("visible_if"):
        o["vi"] = x["visible_if"]
    if isinstance(x.get("settings"), list):
        o["s"] = [setting(c) for c in x["settings"]]
    return o


def group_of(s):
    i = s["id"]
    if i.startswith("hide_") or i in ("hide_mobile", "hide_desktop"):
        return "vis"
    if i.startswith("anim") or "anim" in i.split("_")[:1]:
        return "motion"
    if i.startswith(("style_", "head_")) or i.endswith(("_color", "_bg")) or i in ("rail_color",):
        return "style"
    return "content"


out = {"sections": [], "theme": []}
for f in sorted(glob.glob(os.path.join(root, "sections", "*.schema.json"))):
    d = load(f)
    key = os.path.basename(f)[: -len(".schema.json")]
    st = [setting(x) for x in d.get("settings", [])]
    for s in st:
        s["g"] = group_of(s)
    out["sections"].append({"key": key, "name": bi(d.get("name", key)), "n": sum(1 + len(s.get("s", [])) for s in st), "settings": st})
for name, label in (("layout", {"ar": "إعدادات القالب العامة", "en": "Global theme settings"}), ("header", {"ar": "الهيدر", "en": "Header"}), ("footer", {"ar": "الفوتر", "en": "Footer"})):
    d = load(os.path.join(root, f"{name}.schema.json"))
    out["theme"].append(
        {"key": name, "name": label, "groups": [{"id": g["id"], "name": bi(g["name"]), "settings": [setting(x) for x in g.get("settings", [])]} for g in d["groups"]]}
    )
dest = os.path.join(os.path.dirname(__file__), "..", "data.json")
with open(dest, "w", encoding="utf8") as f:
    json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
print("sections", len(out["sections"]), "bytes", os.path.getsize(dest))
