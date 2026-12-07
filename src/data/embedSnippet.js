// The code a host site pastes in to show the calculator. Shown on
// /calculator and used by scripts/build-embed.mjs (plain Node, hence .js).
//
// The link under the frame is an ordinary link on the host's page; the
// one inside the frame is not on their page at all.
export const EMBED_SNIPPET = `<iframe src="https://hielda.com/embed/calculator" title="UK late payment interest calculator" width="100%" height="430" style="border:0;max-width:520px" loading="lazy"></iframe>
<p style="font-size:13px">Late payment interest calculator by <a href="https://hielda.com/calculator">Hielda</a></p>`
