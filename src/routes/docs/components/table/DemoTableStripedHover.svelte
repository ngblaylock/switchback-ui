<script lang="ts">
  import { Table, Vstack } from 'switchback-ui';
</script>

<Vstack gap={5}>
  <Table
    striped
    hover
  >
    <caption>Striped rows with hover and numeric footer</caption>
    <thead>
      <tr>
        <th scope="col">Quarter</th>
        <th
          scope="col"
          class="text-end"
        >
          Signups
        </th>
        <th
          scope="col"
          class="text-end"
        >
          Active Users
        </th>
        <th
          scope="col"
          class="text-end"
        >
          Retention
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Q1</th>
        <td class="text-end tabular-nums">1,240</td>
        <td class="text-end tabular-nums">890</td>
        <td class="text-end tabular-nums">71.8%</td>
      </tr>
      <tr>
        <th scope="row">Q2</th>
        <td class="text-end tabular-nums">1,580</td>
        <td class="text-end tabular-nums">1,192</td>
        <td class="text-end tabular-nums">75.4%</td>
      </tr>
      <tr>
        <th scope="row">Q3</th>
        <td class="text-end tabular-nums">1,910</td>
        <td class="text-end tabular-nums">1,510</td>
        <td class="text-end tabular-nums">79.1%</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Total</th>
        <td class="text-end tabular-nums">4,730</td>
        <td class="text-end tabular-nums">3,592</td>
        <td class="text-end tabular-nums">75.9%</td>
      </tr>
    </tfoot>
  </Table>

  <Table striped="columns">
    <caption>Striped columns (`striped="columns"`)</caption>
    <thead>
      <tr>
        <th scope="col">Plan</th>
        <th scope="col">Starter</th>
        <th scope="col">Team</th>
        <th scope="col">Enterprise</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Seats</th>
        <td>Up to 5</td>
        <td>Up to 25</td>
        <td>Unlimited</td>
      </tr>
      <tr>
        <th scope="row">Support</th>
        <td>Community</td>
        <td>Email</td>
        <td>Dedicated</td>
      </tr>
    </tbody>
  </Table>
</Vstack>
