# Árkalkulátor

A Viktoria Photo Passion fotózásainak árkalkulátora: https://viktoriaphotopassion.github.io/arkalkulator/

Ha változik egy ár, az `index.html` „ÁRAK” részét kell átírni.

## Beágyazás

A `beagyaz.js` a befogadó oldalon a keret magasságát a tartalomhoz igazítja. Nélküle a keret fix magasságú, és belül görgethető.

```html
<iframe id="arkalkulator" src="https://viktoriaphotopassion.github.io/arkalkulator/" title="Árkalkulátor, Viktoria Photo Passion" allow="clipboard-write" style="display:block;width:100%;height:90vh;min-height:600px;border:0"></iframe>
<script src="https://viktoriaphotopassion.github.io/arkalkulator/beagyaz.js" async></script>
```
