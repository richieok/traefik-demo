<script>
  let { data } = $props();
</script>

<h1>Items</h1>

<ul>
  {#each data.items as item (item.id)}
    <li>
      <strong>{item.name}</strong> &mdash; {item.description}
    </li>
  {/each}
</ul>
