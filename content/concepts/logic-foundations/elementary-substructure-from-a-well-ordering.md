---
title: 정렬이 주어진 구조의 초등 부분구조
title_en: Elementary substructures of a structure with a well-ordered domain
aliases: [정렬이 정하는 초등 부분구조, 아래 방향 뢰벤하임–스콜렘 정리의 부분구조판, downward Löwenheim–Skolem theorem for substructures]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 정의역에 정렬 순서가 주어지면 해가 있는 조건마다 가장 작은 해를 함수의 값으로 삼을 수 있다. 이 함수들에 닫힌 부분집합은 초등 부분구조의 정의역이고, 가산집합에서 시작하면 가산이다. 그래서 정렬할 수 있는 정의역의 모든 가산 부분집합은 가산인 초등 부분구조에 들어 있다.
requires: [tarski-vaught-test, elementary-substructure, substructure, formula-with-parameters, theory-and-elementary-equivalence, first-order-language, term-and-first-order-formula, structure-for-a-language, formulas-of-countable-language-are-countable, well-ordered-set, partial-order, countably-infinite-set, operations-on-countable-sets, comparing-cardinalities, finite-set, downward-lowenheim-skolem-theorem, recursion-theorem, hartogs-theorem, isomorphic-structures, orders-and-graphs-as-structures]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Downward Löwenheim-Skolem 절, Theorem thm_lowenheimskolemallingiu 와 증명, elementarity.tex:1113–1157, 둘째 증명, elementarity.tex:1177–1188, 연습문제 ex_elem_sub_of_omega1, elementarity.tex:1202–1205"
    checked: original
    note: "출처의 정리는 아무 무한 구조 N 과 부분집합 A 에 대하여 크기가 |L(A)| 이하인 초등 부분구조가 A 를 품는다는 것이다. 증명은 단계마다 해를 갖는 논리식마다 해를 하나씩 고르고('For every k pick a_k') 그 합집합에 타르스키–보트 판정을 쓴다. 이 항목은 정의역에 정렬 순서가 주어진 구조에서만, 가산인 부분집합에 대해서만 진술하고, 고르는 대신 가장 작은 해를 쓴다. 단계마다 더해 가는 합집합 대신 새 함수 기호를 더한 언어에서 생성하는 부분구조를 쓴다. 연습문제 ex_elem_sub_of_omega1 은 첫 비가산 순서수의 순서에 가산인 초등 부분구조가 있음을 묻는다. 예시 '가산이 아닌 정렬집합의 가산 초등 부분구조'가 그와 닮은 대상을 다룬다. 둘째 증명(1177–1188행)은 원소를 한 단계에 하나씩 더하도록 논리식을 늘어놓는다."
  - ref: mathlib4-model-theory
    loc: "skolem₁, skolem₁Structure, skolem₁_reduct_isElementary, exists_elementarySubstructure_card_eq, Skolem.lean:41–45, 73–77, 81–90, 121–156"
    checked: original
    note: "출처는 (n + 1)개의 변수를 갖는 논리식마다 n자리 함수 기호를 더한 언어를 만들고, 해를 고르는 함수(Classical.epsilon)로 해석한 다음, 그 언어의 부분구조가 본디 언어에서 초등 부분구조임을 타르스키–보트 판정으로 보인다. 이 항목의 증명과 같은 틀이고, 이 항목은 해석을 정렬 순서의 최소 원소로 정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어와 함수 기호 $f^n_m$($n$자리이고 번호가 $m$)은 [[first-order-language|1차 언어]]의 것이고, $\mathrm{Frm}_L$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 구조, 정의역, 해석은 [[structure-for-a-language|L-구조]]의 것이다. $n$-논리식과 $\mathfrak{M} \models A[\vec{a}, b]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 생성하는 부분구조와 $\mathfrak{M}[B]$는 [[substructure|부분구조와 매장]]의 것이며, 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다. 정렬 순서, $\min$, 정렬할 수 있다는 말은 [[well-ordered-set|정렬집합]]의 것이고, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어이고 $\mathfrak{M} = (D, I)$는 $L$-구조이다.

**가장 작은 해.** $\preceq$가 $D$ 위의 정렬 순서이고 $A$가 $(n+1)$-논리식인 $L$-논리식이면($n \ge 0$), $D$의 원소의 길이 $n$인 열 $\vec{a}$에 대하여
$$
\begin{gathered}
\operatorname{ls}_{A,n}(\vec{a}) = \min \{b \in D : \mathfrak{M} \models A[\vec{a}, b]\} \\
\text{(집합이 공집합이 아닐 때)}, \\
\operatorname{ls}_{A,n}(\vec{a}) = \min D \quad \text{(공집합일 때)}
\end{gathered}
$$
로 정한다. $\operatorname{ls}_{A,n}$은 $\mathfrak{M}$, $\preceq$, $A$, $n$으로 정해지는 함수이고, 어떤 것도 고르지 않는다.

다음이 성립한다. (1)과 (2)에서 $\preceq$는 $D$ 위의 정렬 순서이다.

1. (가장 작은 해에 닫힌 집합) $B \subseteq D$가, 모든 정수 $n \ge 0$과 $(n+1)$-논리식인 모든 $L$-논리식 $A$와 $B$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\operatorname{ls}_{A,n}(\vec{a}) \in B$를 만족하면, $B$는 $\mathfrak{M}$의 초등 부분구조의 정의역이다.
2. (가장 작은 것과 그 크기) $S \subseteq D$이면, $S$를 포함하고 (1)의 조건을 만족하는 $D$의 부분집합 가운데 가장 작은 것 $B$가 있다. $S$가 가산이면 $B$는 가산이다.
3. (가산 초등 부분구조) $D$를 정렬할 수 있고 $S \subseteq D$가 가산이면, $\mathfrak{M}$의 초등 부분구조로서 정의역이 가산이고 $S$를 포함하는 것이 있다. $D$가 무한집합이면 그 정의역은 가산 무한이다.

$D$를 정렬할 수 있다는 가정은 $D$에서 어떤 정렬집합으로의 단사가 있으면 성립한다. (3)은 이 가정이 확인되지 않은 구조에 대해서는 아무 말도 하지 않는다. [[downward-lowenheim-skolem-theorem|아래 방향 뢰벤하임–스콜렘 정리]]는 $D$에 대한 가정 없이 $\operatorname{Th}(\mathfrak{M})$의 가산 모형을 주지만, 그 모형이 $\mathfrak{M}$의 부분구조라고는 말하지 않는다. 두 결과는 서로 다른 것을 말한다.
:::

:::english
Let $L$ be a language and $\mathfrak{M} = (D, I)$ an $L$-structure.

**Least solutions.** If $\preceq$ is a well-ordering of $D$ and $A$ is an $L$-formula that is an $(n+1)$-formula ($n \ge 0$), then for a sequence $\vec{a}$ in $D$ of length $n$ let $\operatorname{ls}_{A,n}(\vec{a})$ be the least element of $\{b \in D : \mathfrak{M} \models A[\vec{a}, b]\}$ if this set is nonempty, and $\min D$ if it is empty. The function $\operatorname{ls}_{A,n}$ is determined by $\mathfrak{M}$, $\preceq$, $A$ and $n$; nothing is chosen.

In (1) and (2), $\preceq$ is a well-ordering of $D$.

1. (Sets closed under least solutions) If $B \subseteq D$ satisfies $\operatorname{ls}_{A,n}(\vec{a}) \in B$ for all integers $n \ge 0$, all $L$-formulas $A$ that are $(n+1)$-formulas and all sequences $\vec{a}$ in $B$ of length $n$, then $B$ is the domain of an elementary substructure of $\mathfrak{M}$.
2. (The smallest one and its size) If $S \subseteq D$, there is a smallest subset $B$ of $D$ that contains $S$ and satisfies the condition of (1). If $S$ is countable, so is $B$.
3. (Countable elementary substructures) If $D$ can be well-ordered and $S \subseteq D$ is countable, then $\mathfrak{M}$ has an elementary substructure whose domain is countable and contains $S$. If $D$ is infinite, that domain is countably infinite.

The hypothesis that $D$ can be well-ordered holds if there is an injection from $D$ into some well-ordered set. (3) says nothing about structures for which this has not been verified. The downward Löwenheim–Skolem theorem gives a countable model of $\operatorname{Th}(\mathfrak{M})$ without any assumption on $D$, but does not say that this model is a substructure of $\mathfrak{M}$. The two results say different things.
:::

## 직관

타르스키–보트 판정에 따르면, $B$의 원소로 적은 조건이 해를 가질 때마다 해 하나가 $B$에 들어 있으면 충분합니다. 그러니 모자란 해를 계속 넣어 주면 됩니다. 문제는 해가 여럿일 때 무엇을 넣느냐입니다. 정렬 순서가 있으면 고민할 것이 없습니다. 가장 작은 해를 넣습니다. 조건과 원소가 정해지면 넣을 원소도 정해지므로, 넣는 일은 함수의 값을 계산하는 일이 됩니다.

이렇게 보면 크기를 세는 일도 이미 해 둔 일입니다. 가산 개의 논리식이 가산 개의 함수를 주고, 가산 개의 원소에서 시작해 가산 개의 함수를 거듭 써서 얻는 값은 항으로 적을 수 있으며, 항은 가산 개입니다.

처음 구조가 매우 커도 결론은 같습니다. 가산이 아닌 정렬집합이 정의역이어도, 모든 1차 논리식의 참이 똑같은 가산 조각이 그 안에 있습니다.

## 증명

:::idea
(1)은 타르스키–보트 판정이다. (2)는 $\operatorname{ls}_{A,n}$들을 해석으로 갖는 함수 기호로 이루어진 새 언어를 만들고, 그 구조에서 $S$가 생성하는 부분구조의 정의역을 $B$로 잡는 것이다. 새 언어도 언어이므로 항 전체가 가산이다.
:::

:::hint
$L$-논리식을 자연수로 번호 매긴 뒤, $m$번 논리식이 $(n+1)$-논리식일 때 가장 작은 해의 함수를 함수 기호 $f^n_m$의 해석으로 삼아 보라.
:::

:::proof
$\{b \in D : \mathfrak{M} \models A[\vec{a}, b]\}$는 $D$의 부분집합이므로 공집합이 아니면 최소 원소를 하나만 갖고([[well-ordered-set|정렬집합]]의 (3)의 (i)), $D \ne \emptyset$이므로 $\min D$도 있다. 그래서 $\operatorname{ls}_{A,n}$은 값으로 정한 함수이다([[recursion-theorem|재귀 정리]]의 (1)).

**(1)** $\vec{a}$가 $B$의 원소의 길이 $n$인 열이고 $\mathfrak{M} \models (\exists x_{n+1} A)[\vec{a}]$이면 [[formula-with-parameters|원소를 넣은 논리식]]의 (2)의 (ii)에 의해 $\{b \in D : \mathfrak{M} \models A[\vec{a}, b]\}$는 공집합이 아니다. 따라서 $b = \operatorname{ls}_{A,n}(\vec{a})$는 $\mathfrak{M} \models A[\vec{a}, b]$를 만족하고 가정에 의해 $B$의 원소이다. [[tarski-vaught-test|타르스키–보트 판정]]의 (1)에 의해 $B$는 초등 부분구조의 정의역이다.

**(2)** $\mathrm{Frm}_L$은 가산이고([[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]의 (1)) 공집합이 아니므로 전사 $E : \mathbb{N} \to \mathrm{Frm}_L$이 있다. 그런 $E$를 하나 고정하고
$$
\begin{aligned}
&L^\ast = \{f^n_m : n \ge 0,\ m \in \mathbb{N}, \\
&\quad E(m) \text{은 } (n+1)\text{-논리식이다}\}
\end{aligned}
$$
로 둔다. $n$과 $m$이 다르면 $f^n_m$은 다른 기호이고 $f^n_m$은 $n$자리 함수 기호이므로 $L^\ast$는 언어이다. $f^n_m \in L^\ast$의 해석을, $E(m)$을 $(n+1)$-논리식으로 보아 정한 $\operatorname{ls}_{E(m),n}$으로 하는, 정의역이 $D$인 $L^\ast$-구조를 $\mathfrak{M}^\ast$라 하자. $L^\ast$의 기호는 $L$의 기호와 겹칠 수 있지만 두 구조를 따로 쓰므로 상관이 없다.

$E$가 전사이므로, $B \subseteq D$가 (1)의 조건을 만족하는 것은 정확히 $B$가 $\mathfrak{M}^\ast$의 항 기호에 대해 닫혀 있을 때이다. $E(m) = (x_1 \doteq x_1)$인 $m$이 있고 이것은 $1$-논리식이므로 $f^0_m \in L^\ast$는 $0$자리 항 기호이다. 그래서 $S = \emptyset$이어도 [[substructure|부분구조와 매장]]의 (5)를 $\mathfrak{M}^\ast$와 $S$에 쓸 수 있고, (5)의 (i)에 의해 가장 작은 $B$가 있다. $S$가 가산이면 (5)의 (iii)에 의해 $B$는 가산이다.

가산이라는 부분을 이 경우에 풀어 적으면 다음과 같다. $L^\ast$가 언어이므로 $L^\ast$-항 전체 $\mathrm{Trm}_{L^\ast}$는 가산이다. $S \ne \emptyset$이면 전사 $\mathbb{N} \to S$ 하나를 할당 $s$로 쓰고, $B$는 $L^\ast$-항 $t$에 $t^{\mathfrak{M}^\ast}[s]$를 대응시키는 함수의 상이다. $S = \emptyset$이면 닫힌 $L^\ast$-항에 그 값을 대응시키는 함수의 상이다. 가산집합에서 정의된 함수의 상은 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (i)). 있다는 것을 써서 잡은 것은 $E$와 $s$ 두 개뿐이고, 함수 $\operatorname{ls}_{A,n}$들과 $\mathfrak{M}^\ast$는 식으로 정해졌다.

**(3)** $D$ 위의 정렬 순서를 하나 잡아 (1)과 (2)를 쓰면 정의역이 가산이고 $S$를 포함하는 초등 부분구조 $\mathfrak{K}$를 얻는다. $\mathfrak{K} \equiv \mathfrak{M}$이므로([[elementary-substructure|초등 부분구조와 초등 매장]]의 (2)의 (i)) $D$가 무한집합이면 $\mathfrak{K}$의 정의역도 무한집합이고([[theory-and-elementary-equivalence|이론과 초등 동치]]의 (6)의 (i)), 가산인 무한집합은 가산 무한이다.

정렬집합으로의 단사가 있으면 $D$를 정렬할 수 있다는 것은 정렬집합의 (5)의 (ii)이다.
:::

## 예시와 반례

:::example[기호가 없는 언어에서 정렬 순서에 따라 달라지는 결과]
$L = \emptyset$, $D = \mathbb{Z}_{\ge 0} \times \{0, 1\}$이고 $S = \emptyset$이라 합시다. $D$를 $(k, 0)$들이 먼저 $k$의 순서로 오고 그 뒤에 $(k, 1)$들이 $k$의 순서로 오도록 정렬합니다. 논리식 $x_1 \doteq x_1$의 가장 작은 해는 $(0, 0)$이고, "$x_2$가 $x_1$과 다르다"에 $(0, 0)$을 넣으면 가장 작은 해는 $(1, 0)$입니다. 이미 얻은 유한 개와 모두 다르다는 조건을 거듭 쓰면 모든 $(k, 0)$이 $B$에 듭니다. $(k, 1)$은 하나도 들지 않습니다. 기호가 없으므로 넣은 원소들이 아닌 원소는 서로 맞바꿀 수 있어서, $(k, 1)$ 꼴이 해이면 $(j, 0)$ 꼴의 해도 있기 때문입니다. $D$는 그 자체로 가산이어서 (3)은 $D$ 전체로도 성립하지만, (2)의 $B$는 그보다 작습니다.
:::

:::example[가산이 아닌 정렬집합의 가산 초등 부분구조]
[[hartogs-theorem|하르톡스 정리]]의 $(H(\mathbb{N}), \preceq_H)$는 정렬집합이고 $H(\mathbb{N})$에서 $\mathbb{N}$으로의 단사가 없으므로 가산이 아닙니다. 이것을 $L_<$-구조로 보고 (3)을 쓰면, 가산 무한인 부분집합 $B$로서 제한한 순서가 처음 순서의 초등 부분구조인 것이 있습니다. $H(\mathbb{N})$의 가산 부분집합을 아무것이나 $S$로 넣어도 됩니다. 두 순서는 크기가 다르지만 $B$의 원소에 대한 1차 논리식의 참은 모두 같습니다.
:::

:::counterexample[본디 언어에서 생성하기만 한 부분구조]
$\mathfrak{M} = (\mathbb{Z}, <)$에서 $S = \{0\}$이 생성하는 부분구조의 정의역은 $\{0\}$입니다. 항 기호가 없으므로 더 들어오는 원소가 없습니다. 이것은 초등 부분구조가 아닙니다. 가장 작은 해를 주는 함수를 더해야 "$0$보다 큰 원소가 있다"와 같은 조건의 해가 들어옵니다. 정수를 $0, 1, -1, 2, -2, \dots$의 차례로 정렬하면 (2)의 $B$는 $\mathbb{Z}$ 전체입니다. "이미 얻은 유한 개와 다르다"의 가장 작은 해를 거듭 넣으면 이 차례의 모든 정수가 들기 때문입니다.
:::

## 확인 질문

:::check[$D$가 가산이면 이 정리는 새로운 것을 말하는가?]
$D$가 가산이면 $\mathfrak{M}$ 자신이 정의역이 가산이고 $S$를 포함하는 초등 부분구조이므로 (3)의 결론은 바로 성립합니다. 그래도 (1)과 (2)는 가장 작은 해에 닫힌 특정한 초등 부분구조를 줍니다. 위의 첫째 예처럼 그것이 $D$보다 작을 수 있습니다.
:::

:::check[해가 없을 때의 값을 $\min D$로 정한 것이 결론에 영향을 주는가?]
$\min D$는 $x_1 \doteq x_1$의 가장 작은 해이므로, 해가 있는 경우의 조건만으로도 $B$에 들어옵니다. 그래서 $\min D$를 값으로 정해도 새로 들어오는 원소는 없습니다. 다른 원소를 값으로 정하면 $B$에 그 원소가 더 들어올 수 있지만, (1)과 (2)의 증명은 그대로 됩니다. 값을 하나 정해 두는 까닭은 구조의 해석이 $D^{\{1, \dots, n\}}$ 전체에서 정의된 함수여야 하기 때문입니다.
:::

:::check[증명에서 정렬 순서는 어디에 쓰이는가?]
$\operatorname{ls}_{A,n}$을 정하는 데에만 쓰입니다. 논리식과 원소의 열마다 해가 있다는 것을 아는 것과, 그 모두에 해를 하나씩 대응시키는 함수가 있다는 것은 다른 말입니다. 정렬 순서가 있으면 가장 작은 해라는 식이 그 함수를 정합니다. 그 뒤의 단계, 곧 타르스키–보트 판정과 항의 개수를 세는 일에는 정렬 순서가 쓰이지 않습니다.
:::
