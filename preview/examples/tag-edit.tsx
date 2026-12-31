import { useState } from 'react';
import { Flex } from 'antd';
import { AddTag, Tag } from '@wavegroup/design-system';

export default function Example() {
  const [tags, setTags] = useState(['Lofi', 'Piano', 'Giáng sinh']);
  const [next] = ['Jazz', 'Acoustic', 'Bolero'].filter((tag) => !tags.includes(tag));

  return (
    <Flex wrap gap="small" align="center">
      {tags.map((tag) => (
        <Tag key={tag} color="blue" closable onClose={() => setTags(tags.filter((x) => x !== tag))}>{tag}</Tag>
      ))}
      {next && <AddTag onClick={() => setTags([...tags, next])} />}
    </Flex>
  );
}
