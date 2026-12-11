export const codes = {
	glass: `type IconProps = Pick<ComponentProps<typeof Icon>, 'type'>;
type Props = {
  mini?: boolean;
  isDark?: boolean;
} & ((DomAttributes['div'] & {
  as?: 'div';
}) | (DomAttributes['section'] & {
  as: 'section';
}) | (DomAttributes['a'] & {
  as: 'a';
  href: string;
  icon?: IconProps['type'];
}));`
} as const;
