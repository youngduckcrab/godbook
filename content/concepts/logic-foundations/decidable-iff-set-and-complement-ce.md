---
title: 결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다
title_en: A Set Is Decidable iff It and Its Complement Are Computably Enumerable
aliases: [결정가능 ⇔ 집합과 여집합이 계산 가능 열거, 계산 가능 열거 집합의 여집합, complement of c.e. set, decidable iff c.e. and co-c.e.]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 0 이상인 정수의 집합 A 가 결정가능 집합인 것은 정확히 A 와 그 여집합이 둘 다 계산 가능 열거 집합일 때이다. 거꾸로 방향은, 두 증인 관계 R, S 가운데 어느 한쪽의 증인을 찾는 최소화 h(x) = μy[R(x, y) 이거나 S(x, y)] 가 모든 x 에서 끝난다는 것과, x ∈ A 인 것이 정확히 R(x, h(x)) 일 때라는 것으로 보인다.
requires: [computably-enumerable-set, decidable-set-and-relation, unbounded-minimization, partial-recursive-function]
sources:
  - ref: open-logic-project-text
    loc: "Computably Enumerable Sets not Closed under Complement 절, Theorem thm:ce-comp, content/computability/computability-theory/complement-ce.tex:17–42"
    checked: original
    note: "출처의 정리는 이 항목의 (1)과 같다(17–21행). 앞 방향은 χ_A = 1 ∸ χ_{Ā} 로 여집합도 계산 가능하다는 것으로 한다(24–26행). 뒤 방향은 A 와 여집합을 표준형의 번호 d, e 가 나타내는 부분 계산 가능 함수의 정의역으로 두고 h(x) = μs(T(d, x, s) ∨ T(e, x, s)) 를 쓴다(28–41행). 이 항목은 표준형 대신 계산 가능 열거 집합의 정의에 있는 재귀 관계 R, S 로 같은 최소화를 쓴다. 출처 38–39행은 'x ∈ A if and only if T(e, x, h(x))' 라고 적는데, 29–30행에서 e 는 여집합 쪽의 번호이므로 그 관계는 x ∉ A 를 판정한다. A 쪽 번호 d 를 써서 T(d, x, h(x)) 로 읽어야 한다(이 항목의 (2)는 A 쪽 관계 R 로 진술한다)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 재귀 관계의 최소화 진술과 유계 한정의 경계값 y = 0, 출처 complement-ce 의 d 와 e 를 확인"
updated: 2026-12-17
---

:::statement
계산 가능 열거 집합과 증인은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 재귀 관계, 결정가능 집합, $\chi_A$는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, $\mu y\, [R(\vec{x}, y)]$는 [[unbounded-minimization|최소화]]의 것이다. $A \subseteq \mathbb{Z}_{\ge 0}$이다.

1. $A$가 결정가능 집합인 것은 정확히 $A$와 $\mathbb{Z}_{\ge 0} - A$가 둘 다 계산 가능 열거 집합일 때이다.
2. $R$, $S$가 $2$자리 재귀 관계이고 $A = \{x : \exists y\, R(x, y)\}$, $\mathbb{Z}_{\ge 0} - A = \{x : \exists y\, S(x, y)\}$라 하자. 그러면 $\langle x \rangle$에서의 값이 $\mu y\, [R(x, y) \text{ 이거나 } S(x, y)]$인 $1$자리 함수 $h$는 재귀 함수이고, 모든 $x$에서 $x \in A$인 것은 정확히 $R(x, h(x))$일 때이다.
:::

:::english
Computably enumerable sets and witnesses are as in "computably enumerable set"; recursive relations, decidable sets and $\chi_A$ are as in "recursive relations and decidable sets"; $\mu y\, [R(\vec{x}, y)]$ is as in "unbounded minimization". Let $A \subseteq \mathbb{Z}_{\ge 0}$.

1. $A$ is decidable if and only if both $A$ and $\mathbb{Z}_{\ge 0} - A$ are computably enumerable.
2. Let $R$ and $S$ be $2$-place recursive relations with $A = \{x : \exists y\, R(x, y)\}$ and $\mathbb{Z}_{\ge 0} - A = \{x : \exists y\, S(x, y)\}$. Then the $1$-place function $h$ with value $\mu y\, [R(x, y) \text{ or } S(x, y)]$ at $\langle x \rangle$ is a recursive function, and for every $x$, $x \in A$ exactly when $R(x, h(x))$.
:::

## 직관

$A$와 여집합이 모두 계산 가능 열거 집합이면, $x$가 어느 쪽에 드는지 알기 위해 두 증인 찾기를 번갈아, 곧 같은 $y$에서 $R(x, y)$와 $S(x, y)$를 함께 물어 가며 진행할 수 있습니다. $x$는 $A$나 여집합 가운데 꼭 한쪽에 드므로 둘 가운데 하나는 반드시 증인을 만나 찾기가 끝나고, 끝난 자리 $h(x)$가 어느 쪽의 증인인지가 답입니다. 한쪽 찾기만 쓰면 $x$가 그 집합에 들지 않을 때 영원히 기다리게 되는데, 다른 쪽 찾기가 그 경우를 끝내 줍니다.

## 증명

:::proof
[[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DR", [[computably-enumerable-set|계산 가능 열거 집합]]을 "CE"로 줄여 번호를 인용한다.

**(2)** $Q(x, y)$를 "$R(x, y)$이거나 $S(x, y)$"인 $2$자리 관계로 두면 DR의 (2)에 의해 재귀 관계이다. 모든 $x$에서 $Q$의 증인이 있다. $x \in A$이면 $R(x, y)$인 $y$가 있고, $x \notin A$이면 $x \in \mathbb{Z}_{\ge 0} - A$이므로 $S(x, y)$인 $y$가 있기 때문이다. 따라서 DR의 (5)에 의해 $h$는 재귀 함수이고, $h(x)$는 $Q(x, y)$인 가장 작은 $y$이다. 특히 모든 $x$에서 $Q(x, h(x))$이다.

$R(x, h(x))$이면 $x \in A$이다. 정의에 의해 $h(x)$가 $x$의 증인이기 때문이다. 거꾸로 $x \in A$이고 $R(x, h(x))$가 아니라 하자. $Q(x, h(x))$이므로 $S(x, h(x))$이고, 그러면 $x \in \mathbb{Z}_{\ge 0} - A$이므로 $x \in A$와 어긋난다. 따라서 $x \in A$이면 $R(x, h(x))$이다.

**(1)** 앞 방향: $A$가 결정가능 집합이면 DR의 (7)에 의해 $\mathbb{Z}_{\ge 0} - A$도 결정가능 집합이고, CE의 (1)에 의해 둘 다 계산 가능 열거 집합이다.

뒤 방향: $A$와 $\mathbb{Z}_{\ge 0} - A$가 계산 가능 열거 집합이면 정의에 의해 (2)의 가정을 만족하는 $2$자리 재귀 관계 $R$, $S$가 있다. (2)에 의해 $\{\langle x \rangle : x \in A\}$는 $\langle x \rangle$에서 $R(x, h(x))$가 참인 관계, 곧 재귀 관계 $R$에 재귀 함수 $\operatorname{Proj}^1_1$과 $h$를 넣은 관계이다. DR의 (3)에 의해 이것은 재귀 관계이고, DR의 (7)에 의해 $A$는 결정가능 집합이다.
:::

## 예시와 반례

:::example[짝수와 홀수]
$A$를 짝수 전체의 집합이라 하고 $R(x, y)$를 "$y + y = x$", $S(x, y)$를 "$y + y + 1 = x$"로 두면 둘 다 원시 재귀 관계이므로 재귀 관계이고, $A = \{x : \exists y\, R(x, y)\}$, $\mathbb{Z}_{\ge 0} - A = \{x : \exists y\, S(x, y)\}$입니다. 이때 (2)의 $h(x)$는 $x$를 $2$로 나눈 몫입니다. 예를 들어 $h(7) = 3$이고 $S(7, 3)$이므로 $R(7, 3)$이 아니며, 따라서 $7 \notin A$입니다.
:::

:::counterexample[한쪽 증인만 찾는 최소화]
(2)에서 $S$를 빼고 $h'(x) = \mu y\, [R(x, y)]$로 두면 $h'$은 [[computably-enumerable-set|계산 가능 열거 집합]]의 (3)에 의해 부분 재귀 함수이지만 정의역이 $\{\langle x \rangle : x \in A\}$뿐입니다. 위의 짝수 예에서 $h'(7)$은 정의되지 않습니다. 그래서 $h'$으로는 $x \notin A$라는 답을 얻을 수 없고, 여집합 쪽의 증인 $S$가 있어야 $h$가 전역이 됩니다.
:::

## 확인 질문

:::check[(2)에서 $R(x, h(x))$와 $S(x, h(x))$가 둘 다 참일 수 있는가?]
없습니다. $R(x, h(x))$이면 $x \in A$이고, $S(x, h(x))$이면 $x \in \mathbb{Z}_{\ge 0} - A$인데, 두 집합은 서로소입니다. 그래서 $h(x)$는 정확히 한쪽의 증인입니다.
:::

:::check[(1)의 앞 방향에서 $\mathbb{Z}_{\ge 0} - A$의 증인 관계로 무엇을 쓸 수 있는가?]
"$x \notin A$"인 $2$자리 관계, 곧 $\langle x, y \rangle$에서 $x \notin A$이면 참인 관계를 쓸 수 있습니다. $A$가 결정가능 집합이면 이것은 재귀 관계이고([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3), (7)), $x \notin A$이면 모든 $y$가 증인이며 $x \in A$이면 증인이 없습니다.
:::
