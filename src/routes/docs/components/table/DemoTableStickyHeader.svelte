<script lang="ts">
  import { Card, Table } from 'switchback-ui';

  const rows = [
    { id: 1, name: 'Alex Rivera', team: 'Design', city: 'Seattle' },
    { id: 2, name: 'Jordan Lee', team: 'Engineering', city: 'Denver' },
    { id: 3, name: 'Sam Patel', team: 'Systems', city: 'Austin' },
    { id: 4, name: 'Morgan Chen', team: 'Accessibility', city: 'Portland' },
    { id: 5, name: 'Casey Brooks', team: 'Product', city: 'Chicago' },
    { id: 6, name: 'Taylor Kim', team: 'Research', city: 'Boston' },
    { id: 7, name: 'Riley Gomez', team: 'Engineering', city: 'Phoenix' },
    { id: 8, name: 'Jamie Ng', team: 'Design', city: 'Atlanta' }
  ];
</script>

<Card>
  <div style="max-block-size: 220px; overflow-y: auto;">
    <Table
      fixed
      hover
      responsive={false}
      stickyHeader
    >
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Team</th>
          <th scope="col">City</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as row (row.id)}
          <tr>
            <td>{row.name}</td>
            <td>{row.team}</td>
            <td>{row.city}</td>
          </tr>
        {/each}
      </tbody>
    </Table>
  </div>
</Card>
