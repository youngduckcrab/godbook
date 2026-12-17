---
title: 계산 가능 열거 집합
title_en: Computably Enumerable Set
aliases: [계산 가능 열거, 재귀적 열거 집합, computably enumerable set, c.e. set, recursively enumerable set, r.e. set]
kind: definition
field: logic-foundations
msc: ["03D25"]
level: undergrad
summary: 0 이상인 정수의 집합 A 가 계산 가능 열거 집합이라는 것은 2자리 재귀 관계 R 이 있어 A 가 어떤 y 에서 R(x, y) 인 x 전체라는 것이다. 결정가능 집합은 계산 가능 열거 집합이고, 계산 가능 열거 집합 둘의 합집합과 교집합도 계산 가능 열거 집합이며, 계산 가능 열거 집합은 어떤 1자리 부분 재귀 함수의 정의역이다.
requires: [decidable-set-and-relation, basic-primitive-recursive-functions, partial-recursive-function, unbounded-minimization, primitive-recursive-relation, primitive-recursive-function, pairing-on-nonnegative-integers, partial-functions-of-several-variables]
sources:
  - ref: open-logic-project-text
    loc: "Computably Enumerable Sets 절, content/computability/computability-theory/ce-sets.tex:12–15, 40–51"
    checked: original
    note: "출처는 계산 가능 열거 집합을 '공집합이거나 계산 가능 함수의 상'으로 정의하고(12–15행), 계산 가능한 집합이 계산 가능 열거 집합이라는 것을 그 정의로 보인다(40–51행). 이 항목의 정의는 출처의 정의가 아니라, 출처가 Theorem thm:exists-char 로 증명하는 동치인 꼴(재귀 관계 R 에 대해 {x : ∃y R(x, y)}, equiv-ce-defs.tex:140–147)이다. 이 항목의 (1)은 출처 40–51행과 같은 사실을 이 정의로 보인 것이다."
  - ref: open-logic-project-text
    loc: "Equivalent Definitions of Computably Enumerable Sets 절, content/computability/computability-theory/equiv-ce-defs.tex:140–162"
    checked: original
    note: "출처의 Theorem thm:exists-char 는 '계산 가능 열거 ⇔ 계산 가능한 관계 R 에 대해 S = {x : ∃y R(x, y)}' 이다(140–147행). 그 증명의 뒤 방향은 f(x) ≃ μy R(x, y) 로 S 가 부분 계산 가능 함수의 정의역임을 보이는데(156–161행), 이 항목의 (3)과 같은 논법이다."
  - ref: open-logic-project-text
    loc: "Union and Intersection of C.E. Sets 절, content/computability/computability-theory/ce-closed-cup-cap.tex:17–34"
    checked: original
    note: "출처는 계산 가능 열거 집합 A, B 의 A ∩ B, A ∪ B 가 계산 가능 열거 집합이라는 정리를 진술하고(17–20행), 첫 증명에서 열거 함수 f, g 로 μy(f(y) = x ∨ g(y) = x) 와 μy(f((y)_0) = x ∧ g((y)_1) = x) 의 정의역을 쓴다(27–34행). 이 항목의 (2)는 같은 정리이고, 교집합에서 증인 둘을 짝 하나로 묶는 발상이 같다. 확인 질문 '(2)의 교집합에서 증인을 $y$ 하나로 두지 않고 \"$R(x, y)$이고 $S(x, y)$\"로 두면 왜 안 되는가?'가 묻는 것도 출처의 j(x) 가 y 하나 대신 (y)_0, (y)_1 을 쓰는 까닭이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 재귀 관계의 최소화 진술과 유계 한정의 경계값 y = 0, 출처 complement-ce 의 d 와 e 를 확인"
updated: 2026-12-17
---

:::statement
재귀 관계, 결정가능 집합, 특성함수 $\chi_A$는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, $\mu y\, [R(\vec{x}, y)]$는 [[unbounded-minimization|최소화]]의 것이며, 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고, $\operatorname{Const}^n_c$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이고, $\operatorname{Proj}^k_i$는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. $2$자리 관계 $R$과 수 $x$에 대해 "$R(x, y)$인 수 $y$가 있다"를 $\exists y\, R(x, y)$로 쓴다.

**계산 가능 열거 집합.** $A \subseteq \mathbb{Z}_{\ge 0}$가 **계산 가능 열거 집합**(computably enumerable set)이라는 것은 $2$자리 재귀 관계 $R$이 있어
$$
A = \{x \in \mathbb{Z}_{\ge 0} : \exists y\, R(x, y)\}
$$
라는 것이다. 이때 $R(x, y)$인 $y$를 $x$의 **증인**이라 한다.

다음이 성립한다.

1. (결정가능이면 계산 가능 열거) 결정가능 집합은 계산 가능 열거 집합이다. 특히 $\emptyset$과 $\mathbb{Z}_{\ge 0}$은 계산 가능 열거 집합이다.
2. (합집합과 교집합) $A$, $B$가 계산 가능 열거 집합이면 $A \cup B$와 $A \cap B$는 계산 가능 열거 집합이다.
3. (부분 재귀 함수의 정의역) $A = \{x : \exists y\, R(x, y)\}$이고 $R$이 $2$자리 재귀 관계이면, $\mu y\, [R(x, y)]$가 정의되는 $\langle x \rangle$에서 그 값을 갖는 $1$자리 부분함수는 부분 재귀 함수이고, 그 정의역은 $\{\langle x \rangle : x \in A\}$이다.
:::

:::english
Recursive relations, decidable sets and the characteristic function $\chi_A$ are as in "recursive relations and decidable sets"; $\mu y\, [R(\vec{x}, y)]$ is as in "unbounded minimization"; partial recursive functions are as in "partial recursive functions and recursive functions"; $\operatorname{left}$ and $\operatorname{right}$ are as in "pairing on nonnegative integers". For a $2$-place relation $R$ and a number $x$, write $\exists y\, R(x, y)$ for "there is a number $y$ with $R(x, y)$".

**Computably enumerable sets.** A set $A \subseteq \mathbb{Z}_{\ge 0}$ is **computably enumerable** if there is a $2$-place recursive relation $R$ with $A = \{x \in \mathbb{Z}_{\ge 0} : \exists y\, R(x, y)\}$. A $y$ with $R(x, y)$ is called a **witness** for $x$.

The following hold.

1. Every decidable set is computably enumerable. In particular $\emptyset$ and $\mathbb{Z}_{\ge 0}$ are computably enumerable.
2. If $A$ and $B$ are computably enumerable, then so are $A \cup B$ and $A \cap B$.
3. If $A = \{x : \exists y\, R(x, y)\}$ with $R$ a $2$-place recursive relation, then the $1$-place partial function with value $\mu y\, [R(x, y)]$ wherever this is defined is partial recursive, and its domain is $\{\langle x \rangle : x \in A\}$.
:::

## 직관

$A$가 계산 가능 열거 집합이면, $x$가 $A$에 드는지는 "증인 $y$를 $0, 1, 2, \dots$에서 차례로 찾아보는" 방법으로 확인할 수 있습니다. $R$이 재귀 관계이므로 각 $y$에서 $R(x, y)$인지는 답이 납니다. $x \in A$이면 언젠가 증인을 만나 찾기가 끝나지만, $x \notin A$이면 찾기가 끝나지 않습니다. 그래서 계산 가능 열거 집합은 "들어 있다"는 답만 늘 낼 수 있는 집합이고, (3)이 그것을 부분 재귀 함수의 정의역으로 말합니다.

## 성질의 증명

:::proof
[[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DR", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR"로 줄여 번호를 인용한다.

**(1)** $A$가 결정가능 집합이라 하고 $R(x, y)$를 "$x \in A$"인 $2$자리 관계로 정한다. $R$은 DR의 (7)의 $1$자리 재귀 관계에 사영 $\operatorname{Proj}^2_1$을 넣은 것이므로 DR의 (3)에 의해 재귀 관계이다. $x \in A$이면 모든 $y$, 예를 들어 $y = 0$이 증인이고, $x \notin A$이면 증인이 없으므로 $A = \{x : \exists y\, R(x, y)\}$이다. $\emptyset$과 $\mathbb{Z}_{\ge 0}$의 특성함수는 상수함수 $\operatorname{Const}^1_0$, $\operatorname{Const}^1_1$이고 원시 재귀 함수이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)) 재귀 함수이고, 따라서 결정가능 집합이다.

**(2)** $A = \{x : \exists y\, R(x, y)\}$, $B = \{x : \exists y\, S(x, y)\}$이고 $R$, $S$가 재귀 관계라 하자.

합집합: $U(x, y)$를 "$R(x, y)$이거나 $S(x, y)$"로 두면 DR의 (2)에 의해 재귀 관계이고, $x \in A \cup B$인 것은 정확히 $\exists y\, U(x, y)$일 때이다.

교집합: $I(x, y)$를 "$R(x, \operatorname{left}(y))$이고 $S(x, \operatorname{right}(y))$"로 둔다. $\operatorname{left}$, $\operatorname{right}$는 원시 재귀 함수이므로([[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4)) DR의 (3), (2)에 의해 $I$는 재귀 관계이다. $x \in A \cap B$이면 $R(x, y_1)$, $S(x, y_2)$인 $y_1$, $y_2$가 있고, $y = \operatorname{pair}(y_1, y_2)$에서 짝짓기의 (2)에 의해 $\operatorname{left}(y) = y_1$, $\operatorname{right}(y) = y_2$이므로 $I(x, y)$이다. 거꾸로 $I(x, y)$이면 $\operatorname{left}(y)$, $\operatorname{right}(y)$가 각각 $R$, $S$의 증인이므로 $x \in A \cap B$이다.

**(3)** DR의 (5)의 앞 문장에 의해 이 부분함수는 부분 재귀 함수이다. [[unbounded-minimization|최소화]]의 (3)에 의해 $\mu y\, [R(x, y)]$가 정의되는 것은 정확히 $R(x, y)$인 $y$가 있을 때, 곧 $x \in A$일 때이다.
:::

## 예시와 반례

:::example[완전제곱수의 집합]
완전제곱수 전체의 집합 $A = \{y \cdot y : y \in \mathbb{Z}_{\ge 0}\}$은 $R(x, y)$를 "$y \cdot y = x$"로 둔 $\{x : \exists y\, R(x, y)\}$이고, $R$은 원시 재귀 관계이므로 재귀 관계입니다. 따라서 $A$는 계산 가능 열거 집합입니다. $y \cdot y = x$이면 $y \le x$이므로 $A$는 "$\exists y \le x\, R(x, y)$"인 $x$ 전체이기도 하고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (6), (7)에 의해 결정가능 집합이기도 합니다.
:::

:::example[증인은 하나로 정해지지 않는다]
$R(x, y)$를 "$x \le y$"로 두면 원시 재귀 관계이므로 재귀 관계이고, 모든 $x$에서 $y = x, x + 1, x + 2, \dots$가 모두 증인입니다. 그래서 $\{x : \exists y\, R(x, y)\}$는 $\mathbb{Z}_{\ge 0}$ 전체입니다. 증인은 여럿일 수 있고, (3)의 부분 재귀 함수는 그 가운데 가장 작은 것, 곧 $x$를 냅니다.
:::

## 확인 질문

:::check[정의에서 $R$이 재귀 관계라는 조건을 빼면 무엇이 되는가?]
모든 집합이 됩니다. 아무 $A \subseteq \mathbb{Z}_{\ge 0}$이나 $R(x, y)$를 "$x \in A$"로 두면 $A = \{x : \exists y\, R(x, y)\}$이기 때문입니다. 계산 가능 열거 집합이라는 이름의 내용은 모두 "$R$이 재귀 관계"라는 조건에 있습니다.
:::

:::check[(2)의 교집합에서 증인을 $y$ 하나로 두지 않고 "$R(x, y)$이고 $S(x, y)$"로 두면 왜 안 되는가?]
$x$의 $R$-증인과 $S$-증인이 같은 수라는 보장이 없기 때문입니다. 예를 들어 $R(x, y)$를 "$y = 0$", $S(x, y)$를 "$y = 1$"로 두면 $\{x : \exists y\, R(x, y)\}$와 $\{x : \exists y\, S(x, y)\}$는 모두 $\mathbb{Z}_{\ge 0}$이지만, "$R(x, y)$이고 $S(x, y)$"인 $y$는 없습니다. 짝 $\operatorname{pair}(y_1, y_2)$ 하나에 두 증인을 담으면 이 문제가 없습니다.
:::
