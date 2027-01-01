<script lang="ts">
  import { Table, Vstack } from 'switchback-ui';
</script>

<Vstack gap={5}>
  <Table
    color="brand"
    variant="solid"
  >
    <caption>Solid brand header (`color="brand" variant="solid"`)</caption>
    <thead>
      <tr>
        <th scope="col">Service</th>
        <th scope="col">Region</th>
        <th scope="col">Uptime</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>API Gateway</td>
        <td>us-west-2</td>
        <td>99.99%</td>
      </tr>
      <tr class="table-warning">
        <td>Search Index</td>
        <td>eu-central-1</td>
        <td>99.42%</td>
      </tr>
      <tr data-active>
        <td>Auth Worker</td>
        <td>us-east-1</td>
        <td>100.00%</td>
      </tr>
    </tbody>
  </Table>

  <Table
    color="info"
    hover
  >
    <caption>Subtle info header (`color="info"`)</caption>
    <thead>
      <tr>
        <th scope="col">Check</th>
        <th scope="col">Result</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table-success">
        <td>Contrast ratio</td>
        <td>Pass (7.4:1)</td>
      </tr>
      <tr class="table-danger">
        <td>Missing alt text</td>
        <td>Action required</td>
      </tr>
    </tbody>
  </Table>
</Vstack>
