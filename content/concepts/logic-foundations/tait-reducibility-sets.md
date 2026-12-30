---
title: 테이트 집합
title_en: Tait's Reducibility Sets
aliases: [유형의 테이트 집합, 테이트의 계산 가능성, 중립 항, 축약 가능 집합, reducibility set, reducible terms, Tait computability, neutral term, RED]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 유형마다 람다 항의 집합을 하나씩 정한다. 화살표가 아닌 유형에는 강정규화하는 항 전체를 주고, 화살표 유형에는 왼쪽 유형의 항을 받아 오른쪽 유형의 항을 내는 항 전체를 준다. 이 집합의 항은 모두 강정규화하고, 축약에 대해 닫혀 있으며, 추상화가 아닌 항은 한 걸음 간 항이 모두 들면 자신도 든다는 것을 증명한다.
requires: [simply-typed-lambda-terms, generation-and-substitution-for-typing, propositional-formula, recursion-on-propositional-formulas, unique-readability-of-propositional-formulas, lambda-term, beta-reduction, strongly-normalizing-term, beta-normal-form]
sources:
  - ref: selinger-lambda-calculus
    loc: "7.2절 Weak and strong normalization in typed lambda calculus, Theorem 7.2 와 그 다음 문단, p.72–73"
    checked: original
    note: "출처는 강정규화 정리를 진술하고 증명은 다른 책에 맡긴다. 이 항목의 집합은 그 증명을 위한 준비이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/StrongNorm.lean:32–70; Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/StrongNorm.lean:75–84, Neutral"
    checked: original
    note: "semanticMap 이 이 항목의 집합과 같은 재귀로 정한 것이다. 출처가 그 집합에 대해 증명하는 성질(Saturated)은 다르다. 출처의 중립 항은 변수가 강정규화하는 인수를 받은 항이고, 닫힘은 레덱스를 바꾼 항에서 바꾸기 전의 항으로 가는 조건으로 적는다. 이 항목의 중립 항은 추상화가 아닌 항이고, 한 걸음 간 항이 모두 드는지로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유형, 화살표 유형은 [[simply-typed-lambda-terms|단순 유형]]의 것이고, 원자 항, $\Lambda$, $MN_1 \cdots N_k$는 [[lambda-term|람다 항]]의 것이다. $\to_\beta$, $\twoheadrightarrow_\beta$는 [[beta-reduction|베타 축약]]의 것이고 $\mathrm{SN}$은 [[strongly-normalizing-term|강정규화하는 항]]의 것이다. $A$, $B$는 유형, $M$, $M'$, $N$과 첨자를 붙인 것은 항, $k$는 수이다.

**중립 항.** 추상화가 아닌 항을 **중립 항**(neutral term)이라 한다. 곧 원자 항과 적용이 중립 항이다.

**테이트 집합.** 유형 $A$마다 $\Lambda$의 부분집합 $\mathrm{RED}_A$를 [[recursion-on-propositional-formulas|논리식 위의 재귀]]의 (3)으로 정한다. $A$가 화살표 유형이 아니면
$$\mathrm{RED}_A = \mathrm{SN}$$
이고, 화살표 유형에서는
$$
\begin{aligned}
&\mathrm{RED}_{A \to B} \\
&\quad = \{M \in \Lambda : \text{모든 } N \in \mathrm{RED}_A \\
&\qquad\quad \text{에서 } MN \in \mathrm{RED}_B\}
\end{aligned}
$$
이다. $\mathrm{RED}_A$를 유형 $A$의 **테이트 집합**(reducibility set)이라 한다. 이 정의는 항이 유형을 갖는지를 묻지 않는다.

모든 유형 $A$에서 다음이 성립한다.

1. (강정규화한다) $\mathrm{RED}_A \subseteq \mathrm{SN}$이다.
2. (축약에 대해 닫혀 있다) $M \in \mathrm{RED}_A$이고 $M \twoheadrightarrow_\beta M'$이면 $M' \in \mathrm{RED}_A$이다.
3. (중립 항) $M$이 중립 항이고 $M \to_\beta M'$인 모든 $M'$이 $\mathrm{RED}_A$의 원소이면 $M \in \mathrm{RED}_A$이다.
4. (원자 항이 머리인 항) $a$가 원자 항이고 $N_1, \dots, N_k \in \mathrm{SN}$이면 $aN_1 \cdots N_k \in \mathrm{RED}_A$이다. 특히 변수와 상수는 모두 $\mathrm{RED}_A$의 원소이고, $\mathrm{RED}_A$는 공집합이 아니다.
:::

:::english
Types and arrow types are as in "simple types", and atomic terms, $\Lambda$ and $MN_1 \cdots N_k$ are as in "lambda term". $\to_\beta$ and $\twoheadrightarrow_\beta$ are as in "beta reduction", and $\mathrm{SN}$ is as in "strongly normalizing term". $A$, $B$ are types, $M$, $M'$, $N$, with or without subscripts, are terms and $k$ is a number.

**Neutral terms.** A term that is not an abstraction is called a **neutral term**. Thus the neutral terms are the atomic terms and the applications.

**Tait's reducibility sets.** For each type $A$ we define a subset $\mathrm{RED}_A$ of $\Lambda$ by part 3 of recursion on formulas. If $A$ is not an arrow type, then
$$\mathrm{RED}_A = \mathrm{SN},$$
and for arrow types
$$
\begin{aligned}
&\mathrm{RED}_{A \to B} \\
&\quad = \{M \in \Lambda : MN \in \mathrm{RED}_B \\
&\qquad\quad \text{for all } N \in \mathrm{RED}_A\}.
\end{aligned}
$$
$\mathrm{RED}_A$ is called the **reducibility set** of the type $A$. The definition does not ask whether a term is typable.

For every type $A$ the following hold.

1. (Strong normalization) $\mathrm{RED}_A \subseteq \mathrm{SN}$.
2. (Closure under reduction) If $M \in \mathrm{RED}_A$ and $M \twoheadrightarrow_\beta M'$, then $M' \in \mathrm{RED}_A$.
3. (Neutral terms) If $M$ is a neutral term and every $M'$ with $M \to_\beta M'$ belongs to $\mathrm{RED}_A$, then $M \in \mathrm{RED}_A$.
4. (Terms with an atomic head) If $a$ is an atomic term and $N_1, \dots, N_k \in \mathrm{SN}$, then $aN_1 \cdots N_k \in \mathrm{RED}_A$. In particular, all variables and constants belong to $\mathrm{RED}_A$, and $\mathrm{RED}_A$ is not empty.
:::

## 직관

유형을 갖는 항이 강정규화한다는 것을 항에 대한 귀납법으로 바로 증명하려 하면 적용에서 막힙니다. $M$과 $N$이 강정규화해도 $MN$이 그렇다는 보장이 없습니다. $\lambda(v_0v_0)$은 줄일 곳조차 없는데 자기 자신에 적용하면 끝나지 않습니다. 귀납 가정이 약한 것입니다.

그래서 요구를 높입니다. 새 부품을 검사할 때 그 부품만 켜 보는 것이 아니라, 거기에 연결할 수 있는 모든 정상 부품과 연결해서도 정상인지 보는 것과 같습니다. 화살표 유형의 항에게는 "혼자서 끝난다"가 아니라 "왼쪽 유형의 검사를 통과한 어떤 인수를 받아도 결과가 오른쪽 유형의 검사를 통과한다"를 요구합니다. 이렇게 정하면 적용에서 막히던 곳은 정의 그대로가 됩니다.

대신 확인할 것이 생깁니다. 높인 요구가 정말 강정규화를 주는지가 (1)이고, 그것을 증명하려면 연결해 볼 정상 부품이 적어도 하나 있어야 합니다. 변수가 그 구실을 합니다. (3)은 추상화가 아닌 항이라면 한 걸음 뒤만 보아도 된다는 규칙입니다. 추상화가 아닌 $M$에 인수를 붙인 $MN$에서는 $M$과 $N$이 만나 새 레덱스가 되는 일이 없어서, $MN$의 한 걸음이 모두 $M$ 안이나 $N$ 안에서 일어나기 때문입니다.

## 성질의 증명

:::idea
세 성질을 유형에 대한 귀납법으로 한꺼번에 증명합니다. (1)을 화살표 유형에서 보이려면 왼쪽 유형의 (3)이, (3)을 보이려면 왼쪽 유형의 (1)과 (2)가 필요하기 때문입니다.
:::

:::hint
화살표 유형의 (1)에서는 $M$에 변수 $v_0$을 적용해 봅니다. $Mv_0$이 강정규화하면 $M$도 그렇습니다.
:::

:::hint
화살표 유형의 (3)에서는 $N \in \mathrm{RED}_A$를 잡고 $MN$에서 나가는 걸음을 모두 적습니다. $N$이 움직이는 걸음에는 $N$의 축약 높이에 대한 귀납법을 씁니다.
:::

:::proof
강정규화하는 항의 진술을 "강정규화의 (4)"처럼, 베타 축약의 진술을 "베타의 (1)"처럼 인용한다.

**정의.** 논리식 위의 재귀의 (3)에서 $Y = \mathscr{P}(\Lambda)$로 두고, 원자 논리식의 값을 $\mathrm{SN}$, $\neg$, $\land$, $\lor$에 대응하는 함수를 값이 늘 $\mathrm{SN}$인 함수, $\to$에 대응하는 함수를 $(S, S')$에서 값이 $\{M \in \Lambda : \text{모든 } N \in S \text{에서 } MN \in S'\}$인 함수로 둔다. 논리식의 [[unique-readability-of-propositional-formulas|유일한 읽기]]의 (6)에 의해 화살표 유형이 아닌 유형은 원자 논리식이거나 $\neg B$, $(B \land C)$, $(B \lor C)$의 꼴이므로 값이 $\mathrm{SN}$이다.

**(1), (2), (3).** 세 진술을 함께 $A$에 대한 귀납법([[propositional-formula|명제 논리식]]의 (2))으로 보인다. (2)는 한 걸음 $M \to_\beta M'$에서 보이면 된다. 걸음을 거듭하면 여러 걸음에서도 성립하기 때문이다.

*화살표 유형이 아닐 때.* 귀납 가정은 필요 없다. $\mathrm{RED}_A = \mathrm{SN}$이므로 (1)은 분명하고, (2)는 강정규화의 (7)의 (ii), (3)은 강정규화의 (7)의 (i)이다.

*화살표 유형 $A \to B$일 때.* $A$와 $B$에서 세 진술이 성립한다고 하자.

(1) $M \in \mathrm{RED}_{A \to B}$라 하자. $v_0$은 중립 항이고 베타의 (1)에 의해 나가는 걸음이 없으므로, $A$에서의 (3)에 의해 $v_0 \in \mathrm{RED}_A$이다. 그러므로 $Mv_0 \in \mathrm{RED}_B$이고, $B$에서의 (1)에 의해 $Mv_0 \in \mathrm{SN}$이다. 강정규화의 (7)의 (iv)에 의해 $M \in \mathrm{SN}$이다.

(2) $M \in \mathrm{RED}_{A \to B}$이고 $M \to_\beta M'$이라 하자. $N \in \mathrm{RED}_A$이면 $MN \in \mathrm{RED}_B$이고 $MN \to_\beta M'N$이므로, $B$에서의 (2)에 의해 $M'N \in \mathrm{RED}_B$이다. 따라서 $M' \in \mathrm{RED}_{A \to B}$이다.

(3) $M$이 중립 항이고 $M \to_\beta M'$인 모든 $M'$이 $\mathrm{RED}_{A \to B}$의 원소라 하자. 모든 $N \in \mathrm{RED}_A$에서 $MN \in \mathrm{RED}_B$임을 보인다. $A$에서의 (1)에 의해 그런 $N$은 $\mathrm{SN}$의 원소이므로, $N \notin \mathrm{RED}_A$이거나 $MN \in \mathrm{RED}_B$인 항 $N$ 전체의 집합을 $T$라 하고 강정규화의 (4)로 $\mathrm{SN} \subseteq T$를 보이면 된다.

$N \in \mathrm{SN}$이고 $N \to_\beta N'$인 모든 $N'$이 $T$의 원소라 하자. $N \notin \mathrm{RED}_A$이면 $N \in T$이다. $N \in \mathrm{RED}_A$라 하자. $MN$은 적용이므로 중립 항이다. $MN \to_\beta P$이면 베타의 (1)에 의해 다음 가운데 하나이다.
- $P = M'N$이고 $M \to_\beta M'$이다. 가정에서 $M' \in \mathrm{RED}_{A \to B}$이므로 $P \in \mathrm{RED}_B$이다.
- $P = MN'$이고 $N \to_\beta N'$이다. $A$에서의 (2)에 의해 $N' \in \mathrm{RED}_A$이고 $N' \in T$이므로 $P \in \mathrm{RED}_B$이다.
- $M = \lambda L$이고 $P = L[N]$이다. $M$이 중립 항이므로 이런 일은 없다.

그러므로 $MN \to_\beta P$인 모든 $P$가 $\mathrm{RED}_B$의 원소이고, $B$에서의 (3)에 의해 $MN \in \mathrm{RED}_B$이다. 곧 $N \in T$이다.

**(4)** $\mathrm{SN}$의 원소 가운데 $aN_1 \cdots N_k$ 꼴($a$는 원자 항, $k \ge 0$)인 것이 모두 $\mathrm{RED}_A$의 원소임을 보인다. 강정규화의 (7)의 (vi)에 의해 모든 $N_i$가 $\mathrm{SN}$의 원소이면 $aN_1 \cdots N_k \in \mathrm{SN}$이므로 이것으로 충분하다. 이 꼴이 아니거나 $\mathrm{RED}_A$의 원소인 항 전체의 집합을 $T$라 하고 강정규화의 (4)를 쓴다. $P = aN_1 \cdots N_k \in \mathrm{SN}$이고 $P \to_\beta P'$인 모든 $P'$이 $T$의 원소라 하자. 베타의 (3)에 의해 $P'$은 같은 꼴이므로 $P' \in \mathrm{RED}_A$이다. $P$는 원자 항이거나 적용이므로 중립 항이고, (3)에 의해 $P \in \mathrm{RED}_A$이다. $k = 0$으로 두면 변수와 상수가 $\mathrm{RED}_A$의 원소이다.
:::

## 예시와 반례

:::example[항등 함수는 모든 A → A 의 테이트 집합에 든다]
$N \in \mathrm{RED}_A$라 하고 $\mathsf{I}N \in \mathrm{RED}_A$인지 봅시다. $\mathsf{I}N$은 중립 항이고, 나가는 걸음은 $N$으로 가는 것과 $\mathsf{I}N'$($N \to_\beta N'$)으로 가는 것입니다. 앞의 것은 $\mathrm{RED}_A$의 원소입니다. 뒤의 것은 높이가 더 낮은 $N' \in \mathrm{RED}_A$에 대한 같은 물음이므로 귀납법으로 $\mathrm{RED}_A$의 원소입니다. (3)에 의해 $\mathsf{I}N \in \mathrm{RED}_A$이고, 따라서 $\mathsf{I} \in \mathrm{RED}_{A \to A}$입니다.
:::

:::counterexample[강정규화하지만 화살표 유형의 테이트 집합에 들지 않는 항]
$M = \lambda(v_0v_0)$은 [[beta-normal-form|베타 정규형]]이므로 $M \in \mathrm{SN} = \mathrm{RED}_{p_1}$입니다. 그런데 $MM = \boldsymbol{\Omega} \notin \mathrm{SN}$이므로 $M \notin \mathrm{RED}_{p_1 \to p_1}$입니다. 화살표 유형에서 (1)의 포함은 같음이 아닐 수 있습니다.
:::

:::counterexample[추상화에서는 한 걸음 뒤만 보아서는 모자란다]
같은 $M = \lambda(v_0v_0)$에서 나가는 걸음은 없습니다. 그러므로 "$M \to_\beta M'$인 모든 $M'$이 $\mathrm{RED}_{p_1 \to p_1}$의 원소이다"는 참이지만 $M$은 그 원소가 아닙니다. (3)에서 중립 항이라는 조건을 뺄 수 없습니다.
:::

:::example[유형을 갖지 않는 항도 테이트 집합에 들 수 있다]
$v_0v_0$은 [[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 (5)에 의해 유형을 갖지 않지만, (4)에 의해 모든 유형 $A$에서 $\mathrm{RED}_A$의 원소입니다. 테이트 집합은 유형을 갖는 항만 모은 것이 아니라 그 유형의 항에게 바라는 행동을 하는 항을 모은 것입니다.
:::

## 확인 질문

:::check[$\mathrm{RED}_{p_1}$과 $\mathrm{RED}_{\neg p_2}$는 같은가?]
같습니다. 두 유형 모두 화살표 유형이 아니므로 둘 다 $\mathrm{SN}$입니다. 이 정의는 $\to$만 구별해서 다룹니다.
:::

:::check[$\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 $\mathsf{I}$로 줄어들고 $\mathsf{I} \in \mathrm{RED}_{p_1 \to p_1}$이다. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$도 이 집합의 원소인가?]
아닙니다. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 강정규화하지 않으므로 (1)에 의해 어느 테이트 집합에도 들지 않습니다. (2)는 축약하는 방향으로만 성립합니다. (3)을 쓰려면 한 걸음 간 항이 모두 들어야 하는데, 자기 자신으로 가는 걸음이 있습니다.
:::
