import { propsClass } from "@/_global/lib/utils";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./HorizontalList.sass";

export default function HorizontalList(props: DeepGuard<DomAttributes['ul']>) {
	return (
		<ul { ...props } class="horizontal_list" classList={ propsClass(props) }>
			{ props.children }
		</ul>
	)
}
