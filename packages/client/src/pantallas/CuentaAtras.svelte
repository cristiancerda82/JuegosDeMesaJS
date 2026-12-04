<script lang="ts">
  /**
   * Cuenta atrás «m:ss» de una sala que empieza sola (change salas-abiertas). Cuenta en el
   * dispositivo desde los milisegundos que dio el servidor y vuelve a empezar cuando llegan otros.
   */
  interface Props {
    ms: number;
  }

  let { ms }: Props = $props();

  let quedan = $state(0);
  $effect(() => {
    const hasta = Date.now() + ms;
    const contar = () => (quedan = Math.max(0, Math.ceil((hasta - Date.now()) / 1000)));
    contar();
    const reloj = setInterval(contar, 250);
    return () => clearInterval(reloj);
  });

  const texto = $derived(`${Math.floor(quedan / 60)}:${String(quedan % 60).padStart(2, '0')}`);
</script>

<span class="cuenta" data-testid="cuenta-atras">{texto}</span>

<style>
  .cuenta {
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    color: var(--acento);
  }
</style>
