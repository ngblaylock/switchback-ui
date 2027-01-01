<script lang="ts">
  import { Table, Vstack } from 'switchback-ui';
</script>

<Vstack gap={5}>
  <Table size="sm">
    <caption>Small (`size="sm"`)</caption>
    <thead>
      <tr>
        <th scope="col">Item</th>
        <th scope="col">Status</th>
        <th
          scope="col"
          class="text-end"
        >
          Qty
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Keycaps</td>
        <td>In stock</td>
        <td class="text-end tabular-nums">42</td>
      </tr>
      <tr>
        <td>Switches</td>
        <td>Low stock</td>
        <td class="text-end tabular-nums">8</td>
      </tr>
    </tbody>
  </Table>

  <Table size="lg">
    <caption>Large (`size="lg"`)</caption>
    <thead>
      <tr>
        <th scope="col">Item</th>
        <th scope="col">Status</th>
        <th
          scope="col"
          class="text-end"
        >
          Qty
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Keycaps</td>
        <td>In stock</td>
        <td class="text-end tabular-nums">42</td>
      </tr>
      <tr>
        <td>Switches</td>
        <td>Low stock</td>
        <td class="text-end tabular-nums">8</td>
      </tr>
    </tbody>
  </Table>
</Vstack>
