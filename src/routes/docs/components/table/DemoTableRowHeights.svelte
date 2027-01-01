<script lang="ts">
  import { Badge, Button, Card, Hstack, IconButton, Table } from 'switchback-ui';
</script>

<Card>
  <Table
    borders="all"
    hover
  >
    <thead>
      <tr>
        <th
          scope="col"
          class="text-nowrap"
        >
          Member
        </th>
        <th scope="col">Notes</th>
        <th scope="col">Status</th>
        <th
          scope="col"
          class="text-end text-nowrap"
        >
          Actions
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="text-nowrap">Alex Rivera</td>
        <td>Text-only row (48px)</td>
        <td>Active</td>
        <td class="text-end text-nowrap">—</td>
      </tr>
      <tr>
        <td class="text-nowrap">Jordan Lee</td>
        <td>With badge (48px)</td>
        <td>
          <Badge
            color="success"
            variant="subtle"
          >
            Verified
          </Badge>
        </td>
        <td class="text-end text-nowrap">—</td>
      </tr>
      <tr>
        <td class="text-nowrap">Sam Patel</td>
        <td>With button &amp; icon button (still 48px)</td>
        <td>Pending</td>
        <td class="text-end text-nowrap">
          <Hstack
            gap={1}
            class="justify-content-end flex-nowrap"
          >
            <Button
              size="md"
              variant="outline"
            >
              Review
            </Button>
            <IconButton
              icon="close"
              label="Remove Sam Patel"
              size="md"
              variant="ghost"
            />
          </Hstack>
        </td>
      </tr>
      <tr>
        <td class="text-nowrap">Morgan Chen</td>
        <td>
          Longer wrapped note that naturally expands past the 48px row height while still keeping
          vertical breathing room above and below the text thanks to the safety block padding.
        </td>
        <td>Active</td>
        <td class="text-end text-nowrap">—</td>
      </tr>
    </tbody>
  </Table>
</Card>
