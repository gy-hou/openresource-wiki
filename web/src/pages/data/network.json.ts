import { getWiki } from '../../lib/wiki';
export async function GET() {
  const { nodes, edges } = await getWiki();
  return Response.json({ nodes, edges });
}
