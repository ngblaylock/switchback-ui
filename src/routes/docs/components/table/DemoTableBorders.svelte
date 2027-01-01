<script lang="ts">
  import { Table, Vstack } from 'switchback-ui';
</script>

<Vstack gap={5}>
  <Table borders="all">
    <caption>Full cell grid (`borders="all"`)</caption>
    <thead>
      <tr>
        <th scope="col">Day</th>
        <th scope="col">Morning</th>
        <th scope="col">Afternoon</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Monday</th>
        <td>Design critique</td>
        <td>Sprint planning</td>
      </tr>
      <tr>
        <th scope="row">Tuesday</th>
        <td>Component review</td>
        <td>Documentation</td>
      </tr>
    </tbody>
  </Table>

  <Table borders="none">
    <caption>No internal dividers (`borders="none"`)</caption>
    <thead>
      <tr>
        <th scope="col">Day</th>
        <th scope="col">Morning</th>
        <th scope="col">Afternoon</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Monday</th>
        <td>Design critique</td>
        <td>Sprint planning</td>
      </tr>
      <tr>
        <th scope="row">Tuesday</th>
        <td>Component review</td>
        <td>Documentation</td>
      </tr>
    </tbody>
  </Table>
</Vstack>
