+++
title = "Ansi Previewer"
description = "View ANSI."
+++

ANSI Text:
<textarea class="ansi-input" style="resize: horizontal;">
  \x1b[1mBold text\x1b[0m
</textarea>

Result:
<div class="card ansi-result">
  
</div>

<script type="module">
  import { AnsiUp } from "https://cdn.jsdelivr.net/npm/ansi_up@6.0.6/ansi_up.min.js";

  const input = document.querySelector(".ansi-input");
  const result = document.querySelector(".ansi-result");
  const ansiUp = new AnsiUp();

  function convert() {
    let formattedCode = input.value.replace(/\\x1b/g, '\x1b')
    result.innerHTML = ansiUp.ansi_to_html(formattedCode)
  }


  convert();
  
  input.oninput = () => {
    convert();
  }
</script>