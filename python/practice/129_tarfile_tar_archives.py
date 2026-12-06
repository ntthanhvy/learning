# Practice 129 — tarfile: reading and writing .tar archives
# Run:  cd ~/learning/python && uv run python3 practice/129_tarfile_tar_archives.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the lesson.

import io
import tarfile
from pathlib import Path


# ---------------------------------------------------------------------------
# Exercise 1 — write two files into a new .tar.gz with chosen internal names.
# Write make_archive(archive_path, members) where `members` is a list of
# (arcname, data) pairs (arcname: str, data: bytes). Open archive_path with
# tarfile.open(archive_path, "w:gz"), and for each (arcname, data) pair add
# it as a member using tarfile.TarInfo(name=arcname) with .size set to
# len(data), via tf.addfile(info, io.BytesIO(data)). Return nothing.
def make_archive(archive_path, members):
    # TODO: with tarfile.open(archive_path, "w:gz") as tf:
    #           for arcname, data in members:
    #               info = tarfile.TarInfo(name=arcname)
    #               info.size = len(data)
    #               tf.addfile(info, io.BytesIO(data))
    pass


# ---------------------------------------------------------------------------
# Exercise 2 — list members and read one back without extracting anything.
# Write names_and_one_member(archive_path, name) that opens archive_path
# with tarfile.open(archive_path, "r:gz"), gets the full list of member
# names with tf.getnames(), reads the bytes of the member called `name`
# with tf.extractfile(name).read(), and returns a tuple:
# (sorted list of names, bytes of that one member).
def names_and_one_member(archive_path, name):
    # TODO: with tarfile.open(archive_path, "r:gz") as tf:
    #           names = sorted(tf.getnames())
    #           data = tf.extractfile(name).read()
    #       return names, data
    pass


# ---------------------------------------------------------------------------
# Exercise 3 — extractall(filter="data") rejects a path-traversal member.
# Write safe_extract(archive_path, dest_dir) that opens archive_path with
# tarfile.open(archive_path, "r") and calls tf.extractall(dest_dir,
# filter="data"). If extraction succeeds, return True. If it raises any
# tarfile exception (e.g. tarfile.OutsideDestinationError), catch it and
# return False instead of letting it propagate.
def safe_extract(archive_path, dest_dir):
    # TODO: try:
    #           with tarfile.open(archive_path, "r") as tf:
    #               tf.extractall(dest_dir, filter="data")
    #           return True
    #       except tarfile.TarError:
    #           return False
    pass


# ---------------------------------------------------------------------------
# Checks — don't edit below this line.
def check(name, cond):
    try:
        ok = bool(cond())
    except Exception:
        ok = False
    print(("✓" if ok else "✗"), name)
    return ok


def _ex1(tmp):
    archive_path = Path(tmp) / "archive.tar.gz"
    members = [("report.csv", b"a,b\n1,2\n"), ("logs/app.txt", b"log line\n")]
    make_archive(archive_path, members)
    if not archive_path.exists():
        return False
    with tarfile.open(archive_path, "r:gz") as tf:
        names = sorted(tf.getnames())
        report = tf.extractfile("report.csv").read()
    return names == ["logs/app.txt", "report.csv"] and report == b"a,b\n1,2\n"


def _ex2(tmp):
    archive_path = Path(tmp) / "archive2.tar.gz"
    members = [("one.txt", b"first file"), ("two.txt", b"second file")]
    with tarfile.open(archive_path, "w:gz") as tf:
        for arcname, data in members:
            info = tarfile.TarInfo(name=arcname)
            info.size = len(data)
            tf.addfile(info, io.BytesIO(data))
    names, data = names_and_one_member(archive_path, "two.txt")
    return names == ["one.txt", "two.txt"] and data == b"second file"


def _ex3(tmp):
    good_path = Path(tmp) / "good.tar"
    with tarfile.open(good_path, "w") as tf:
        info = tarfile.TarInfo(name="fine.txt")
        data = b"nothing wrong here"
        info.size = len(data)
        tf.addfile(info, io.BytesIO(data))
    good_dest = Path(tmp) / "good_dest"
    good_ok = safe_extract(good_path, good_dest) is True and (good_dest / "fine.txt").exists()

    evil_path = Path(tmp) / "evil.tar"
    with tarfile.open(evil_path, "w") as tf:
        info = tarfile.TarInfo(name="../escape.txt")
        data = b"pwned"
        info.size = len(data)
        tf.addfile(info, io.BytesIO(data))
    evil_dest = Path(tmp) / "evil_dest"
    evil_blocked = safe_extract(evil_path, evil_dest) is False

    return good_ok and evil_blocked


import tempfile

with tempfile.TemporaryDirectory() as _tmp1:
    r1 = check("Ex 1: make_archive() writes a .tar.gz with chosen arcnames", lambda: _ex1(_tmp1))

with tempfile.TemporaryDirectory() as _tmp2:
    r2 = check("Ex 2: names_and_one_member() lists + reads without full extraction", lambda: _ex2(_tmp2))

with tempfile.TemporaryDirectory() as _tmp3:
    r3 = check("Ex 3: safe_extract() allows a normal member, blocks a path-traversal one", lambda: _ex3(_tmp3))

results = [r1, r2, r3]
print("\nAll green — lesson 129 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
