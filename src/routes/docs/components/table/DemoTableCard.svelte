<script lang="ts">
  import { Badge, Card, Table } from 'switchback-ui';
</script>

<Card>
  <Card.Header>
    <strong>Recent Invoices</strong>
  </Card.Header>
  <Table hover>
    <thead>
      <tr>
        <th scope="col">Invoice</th>
        <th scope="col">Client</th>
        <th scope="col">Status</th>
        <th
          scope="col"
          class="text-end"
        >
          Amount
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>INV-1042</td>
        <td>Northwind Studio</td>
        <td>
          <Badge
            color="success"
            variant="subtle"
          >
            Paid
          </Badge>
        </td>
        <td class="text-end tabular-nums">$1,200.00</td>
      </tr>
      <tr>
        <td>INV-1043</td>
        <td>Alder &amp; Co</td>
        <td>
          <Badge
            color="warning"
            variant="subtle"
          >
            Pending
          </Badge>
        </td>
        <td class="text-end tabular-nums">$850.00</td>
      </tr>
      <tr>
        <td>INV-1044</td>
        <td>Cedar Labs</td>
        <td>
          <Badge
            color="danger"
            variant="subtle"
          >
            Overdue
          </Badge>
        </td>
        <td class="text-end tabular-nums">$420.00</td>
      </tr>
    </tbody>
  </Table>
</Card>
