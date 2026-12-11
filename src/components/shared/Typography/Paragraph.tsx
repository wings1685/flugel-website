import { Dynamic } from "solid-js/web";
import { propsClass } from "@/_global/lib/utils";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Paragraph.sass";

type Props = (DomAttributes['p'] & {
	as?: 'p';
}) | (DomAttributes['div'] & {
	as: 'div';
});

export default function Paragraph(props: DeepGuard<Props>) {
	return (
		<Dynamic component={ props.as ?? 'p' } { ...props } class="paragraph" classList={ propsClass(props) }>{ props.children }</Dynamic>
	)
}
