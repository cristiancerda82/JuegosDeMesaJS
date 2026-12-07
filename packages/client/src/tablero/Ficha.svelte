<script lang="ts">
  interface Props {
    /** El color de la ficha: el sufijo de `--ficha-…` (el asiento, o «negra» y «blanca»). */
    color: number | string;
    /** Ficha de una línea o jugada ganadora. */
    ganadora?: boolean;
    /** Última ficha jugada: lleva una marca. */
    ultima?: boolean;
    /** Lleva corona: es una dama de las Damas. */
    corona?: boolean;
  }

  let { color, ganadora = false, ultima = false, corona = false }: Props = $props();
</script>

<!-- Ficha redonda dibujada con CSS, sin imágenes; su tamaño lo da el contenedor. -->
<span class="ficha" class:ganadora class:ultima class:corona style:--color-ficha="var(--ficha-{color})" data-color={color}
></span>

<style>
  .ficha {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background:
      radial-gradient(circle at 35% 30%, rgb(255 255 255 / 0.55), transparent 32%),
      radial-gradient(circle at 50% 50%, var(--color-ficha) 55%, color-mix(in srgb, var(--color-ficha) 70%, #000) 100%);
    box-shadow:
      inset 0 -3px 4px rgb(0 0 0 / 0.35),
      0 2px 3px rgb(0 0 0 / 0.4);
  }

  /* El canto interior, como el de las fichas de verdad. */
  .ficha::before {
    content: '';
    position: absolute;
    inset: 14%;
    border-radius: 50%;
    border: 1.5px solid rgb(0 0 0 / 0.14);
  }

  .ultima::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 22%;
    height: 22%;
    translate: -50% -50%;
    border-radius: 50%;
    background: rgb(255 255 255 / 0.75);
  }

  /* La corona de las damas: tres puntas en el centro de la ficha. */
  .corona::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 44%;
    height: 30%;
    translate: -50% -50%;
    background: var(--resalte);
    clip-path: polygon(0 100%, 0 20%, 25% 60%, 50% 0, 75% 60%, 100% 20%, 100% 100%);
  }

  .ganadora {
    outline: 3px solid var(--resalte);
    outline-offset: 1px;
    animation: brillo 0.9s ease-in-out infinite alternate;
  }

  @keyframes brillo {
    to {
      box-shadow:
        inset 0 -3px 4px rgb(0 0 0 / 0.35),
        0 0 14px var(--resalte);
    }
  }
</style>
