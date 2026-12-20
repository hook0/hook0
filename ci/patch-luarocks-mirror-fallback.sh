#!/bin/sh
# Repairs the mirror fallback of LuaRocks 3.13.0, in the `fetch.lua` named by the only argument.
#
# LuaRocks tries the next mirror when a download from a rocks server fails. In 3.12.0 through
# 3.13.0 the failing branch concatenates `name`, which is nil precisely because the download failed,
# so one network error aborts the install with "LuaRocks 3.13.0 bug" before any mirror is tried and
# without saying what went wrong. The two substitutions below are upstream's own fix, which no
# release carries yet. Going back to 3.11 is not the way out: `clients.lua.check` runs the LuaRocks
# its image ships, and the documentation examples are held to that same release.
#
# Exits non-zero, leaving the file untouched, unless each of the two lines is there exactly once.
# A LuaRocks bump that changes them therefore stops the job here, which is the moment to delete this
# script (if the release has the fix) or to rewrite it (if it does not).
set -eu

file="${1:?usage: $0 <path to luarocks/fetch.lua>}"

for line in \
  'local name, _, _, from_cache = fs.download(try_url, filename, cache)' \
  'err = err .. name .. "\n"'
do
  if [ "$(grep --count --fixed-strings -- "$line" "$file")" != 1 ]; then
    echo "$0: expected exactly one \`$line\` in $file: this is not the LuaRocks code the patch was written against" >&2
    exit 1
  fi
done

sed -i \
  -e 's/local name, _, _, from_cache = fs\.download(try_url, filename, cache)/local name, dl_err, _, from_cache = fs.download(try_url, filename, cache)/' \
  -e 's/err = err \.\. name \.\. "\\n"/err = err .. (dl_err or "download failed") .. "\\n"/' \
  "$file"
