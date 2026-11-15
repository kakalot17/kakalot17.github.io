+++
title = "Random Image Generator"
description = "I dunno"
+++
Useless toy, tap the "spawn" button to generate new image.

<button onclick="spawnImage()">Spawn Image</button>

<div class="card image-container">
  Images: <br/><br/>
</div>

<style>
  .image-container {
    height: 300px;
    overflow: auto;
    
    img {
      margin: 0;
    }
  }
</style>

<script>
  const imageContainer = document.querySelector(".image-container");
  const spawnImage = () => {
    let image = document.createElement("img");
    let randomSize = Math.floor(Math.random()*500)
    
    image.src = `https://picsum.photos/${randomSize}`;

    imageContainer.appendChild(image);
  };
</script>
