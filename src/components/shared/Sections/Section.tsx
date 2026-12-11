import { propsClass } from "@/_global/lib/utils";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Section.sass";

export default function Section(props: DeepGuard<DomAttributes['section']>) {
	return (
		<section { ...props } class="section" classList={ propsClass(props) }>{props.children}</section>
	)
}
