import { Badge } from '@/ui/Badge';

const items = [
  { name: 'Office chair', category: 'Furniture', color: 'violet', stock: 'Low stock', status: 'warning' },
  { name: 'USB-C cable', category: 'Electronics', color: 'sky', stock: 'In stock', status: 'success' },
  { name: 'Plant pot', category: 'Garden', color: 'lime', stock: 'Out of stock', status: 'danger' },
  { name: 'Notebook', category: 'Stationery', color: 'pink', stock: 'In stock', status: 'success' },
] as const;

export const BadgeTableExample = () => {
  return (
    <table className="w-full max-w-2xl text-left text-sm">
      <caption className="sr-only">Stock of four items</caption>
      <thead className="text-fg-muted">
        <tr>
          <th scope="col" className="py-2 pr-4 font-medium">
            Item
          </th>
          <th scope="col" className="py-2 pr-4 font-medium">
            Category
          </th>
          <th scope="col" className="py-2 font-medium">
            Stock
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border border-t border-border">
        {items.map(({ name, category, color, stock, status }) => (
          <tr key={name}>
            <th scope="row" className="py-2 pr-4 font-normal">
              {name}
            </th>
            <td className="py-2 pr-4">
              <Badge variant={color} shape="rounded">
                {category}
              </Badge>
            </td>
            <td className="py-2">
              <Badge variant={status}>{stock}</Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
