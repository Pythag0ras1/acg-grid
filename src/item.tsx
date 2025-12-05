import type { GridItem } from './types';

export default function Item(props: GridItem) {
  const { desc, img } = props;

  return <div className='item'></div>;
}
