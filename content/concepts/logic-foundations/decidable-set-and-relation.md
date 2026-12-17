---
title: 재귀 관계와 결정가능 집합
title_en: Recursive Relations and Decidable Sets
aliases: [재귀 관계, 결정가능한 관계, 결정가능 집합, 계산 가능한 집합, recursive relation, decidable relation, decidable set, computable set]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 특성함수가 재귀 함수인 k자리 관계를 재귀 관계(결정가능한 관계)라 하고, 0 이상인 정수의 집합 가운데 그 특성함수가 재귀 함수인 것을 결정가능 집합이라 한다. 원시 재귀 관계는 재귀 관계이고, 재귀 관계는 여집합·교집합·합집합, 재귀 함수의 대입, 유계 한정에 대해 닫혀 있으며, 재귀 관계로 경우를 나눈 함수는 재귀 함수이다. 재귀 관계의 최소화는 부분 재귀 함수이고, 증인이 늘 있으면 재귀 함수이다.
requires: [ackermann-function-is-recursive, partial-recursive-function, unbounded-minimization, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, partial-functions-of-several-variables, prime-number, well-ordering-principle]
sources:
  - ref: open-logic-project-text
    loc: "Computable Sets 절, content/computability/computability-theory/computable-sets.tex:15–30"
    checked: original
    note: "출처는 자연수의 집합 S 를 특성함수가 계산 가능할 때 computable 이라 하고, 관계도 특성함수가 계산 가능할 때 computable 이라 하며, 둘을 decidable 이라고도 부른다고 정의한다(15–30행). 이 항목은 '계산 가능'을 재귀 함수로 읽은 같은 정의이다. 관계를 이 사이트의 k자리 관계(길이 k 인 기호열의 집합)로 두고, 집합 A ⊆ ℤ≥0 과 1자리 관계 {⟨x⟩ : x ∈ A} 를 (7)로 잇는다. (2), (3), (4), (6)은 이 사이트의 원시 재귀 관계 항목의 (2), (3), (5), (4)와 같은 꼴을 재귀 관계에 대해 진술한 것이고, 출처가 원시 재귀 관계에 대해 진술하는 논리 연산·유계 한정·경우 나누기의 명제(content/computability/recursive-functions/pr-relations.tex:48–58, 88–99, 140–156)와도 같은 꼴이다."
  - ref: open-logic-project-text
    loc: "Partial Recursive Functions 절, content/computability/recursive-functions/partial-functions.tex:89–96"
    checked: original
    note: "출처는 관계 R 에 대해 μx R(x, z⃗) 를 1 ∸ χ_R 의 최소화로 정의한다(89–96행). 이 항목의 (5)는 그것을 χ_R 이 재귀 함수인 관계에 대해 진술한 것이고, 최소화하는 변수는 마지막 자리이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 재귀 관계의 최소화 진술과 유계 한정의 경계값 y = 0, 출처 complement-ce 의 d 와 e 를 확인"
updated: 2026-12-17
---

:::statement
$k$자리 관계, 특성함수 $\chi_R$, $R(\vec{x})$, 원시 재귀 관계, 유계 한정 $\forall z < y$, $\exists z < y$와 그 $\le$ 꼴은 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $k$자리 함수, $\vec{x}$, $\operatorname{Comp}_n$, $\operatorname{Proj}^k_i$는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이고, $\mu y\, [R(\vec{x}, y)]$는 [[unbounded-minimization|최소화]]의 것이며, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다.

**재귀 관계.** $k$자리 관계 $R$이 **재귀 관계**(recursive relation)라는 것은 그 특성함수 $\chi_R$이 재귀 함수라는 것이다. 재귀 관계를 **결정가능한 관계**(decidable relation)라고도 한다.

**결정가능 집합.** $A \subseteq \mathbb{Z}_{\ge 0}$일 때, $x \in A$이면 $1$이고 아니면 $0$인 값을 $\langle x \rangle$에서 갖는 $1$자리 함수를 $A$의 특성함수라 하고 $\chi_A$로 쓴다. $\chi_A$가 재귀 함수일 때 $A$를 **결정가능 집합**(decidable set)이라 한다.

다음이 성립한다. 아래에서 $R$, $S$는 $k$자리 관계이다.

1. (원시 재귀 관계) 원시 재귀 관계는 재귀 관계이다.
2. (논리 연산) $R$, $S$가 재귀 관계이면 여집합 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}} - R$, 교집합 $R \cap S$, 합집합 $R \cup S$는 재귀 관계이다.
3. (재귀 함수의 대입) $R$이 재귀 관계이고 $g_1, \dots, g_k$가 $n$자리 재귀 함수이면, $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$가 참인 길이 $n$인 $\vec{x}$ 전체는 재귀 관계이고, 그 특성함수는 $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$이다. 특히 $f$가 $k$자리 재귀 함수이면 $f(\vec{x}) = y$인 $\langle \vec{x}, y \rangle$ 전체, 곧 $f$의 그래프는 재귀 관계이다.
4. (경우 나누기) $m \ge 1$이고 $R_1, \dots, R_m$이 $k$자리 재귀 관계, $g_0, g_1, \dots, g_m$이 $k$자리 재귀 함수라 하자. 길이 $k$인 $\vec{x}$마다, $R_i(\vec{x})$가 참인 $i$가 있으면 그런 가장 작은 $i$에서 $h(\vec{x}) = g_i(\vec{x})$이고, 없으면 $h(\vec{x}) = g_0(\vec{x})$인 $k$자리 함수 $h$는 재귀 함수이다.
5. (재귀 관계의 최소화) $R$이 $(k+1)$자리 관계이고 $\chi_R$이 재귀 함수이면, $\mu y\, [R(\vec{x}, y)]$가 정의되는 $\vec{x}$에서 그 값을 갖는 $k$자리 부분함수는 부분 재귀 함수이다. 길이 $k$인 모든 $\vec{x}$에서 $R(\vec{x}, y)$인 수 $y$가 있으면 이것은 재귀 함수이고, 그 값은 $R(\vec{x}, y)$인 가장 작은 $y$이다.
6. (유계 한정) $R$이 $(k+1)$자리 재귀 관계이면 $\forall z < y\, R(\vec{x}, z)$, $\exists z < y\, R(\vec{x}, z)$와 그 $\le$ 꼴은 재귀인 $(k+1)$자리 관계이다. $b$가 $k$자리 재귀 함수이면 $\forall z < b(\vec{x})\, R(\vec{x}, z)$, $\exists z < b(\vec{x})\, R(\vec{x}, z)$와 그 $\le$ 꼴이 참인 길이 $k$인 $\vec{x}$ 전체는 재귀인 $k$자리 관계이다.
7. (집합과 $1$자리 관계) $A \subseteq \mathbb{Z}_{\ge 0}$의 특성함수 $\chi_A$는 $1$자리 관계 $\{\langle x \rangle : x \in A\}$의 특성함수와 같다. 따라서 $A$가 결정가능 집합인 것은 정확히 이 $1$자리 관계가 재귀 관계일 때이다. $A$가 결정가능 집합이면 $\mathbb{Z}_{\ge 0} - A$도 결정가능 집합이다.
:::

:::english
$k$-place relations, characteristic functions $\chi_R$, $R(\vec{x})$, primitive recursive relations, bounded quantifiers and their $\le$ forms are as in "primitive recursive relation"; $k$-place functions, $\vec{x}$, $\operatorname{Comp}_n$, $\operatorname{Proj}^k_i$ are as in "primitive recursive function"; $\operatorname{Const}^n_c$ and $\mathbin{\dot{-}}$ are as in "basic primitive recursive functions"; $\mu y\, [R(\vec{x}, y)]$ is as in "unbounded minimization"; partial recursive and recursive functions are as in "partial recursive functions and recursive functions".

**Recursive relations.** A $k$-place relation $R$ is a **recursive relation** if its characteristic function $\chi_R$ is a recursive function. Recursive relations are also called **decidable relations**.

**Decidable sets.** For $A \subseteq \mathbb{Z}_{\ge 0}$, the $1$-place function whose value at $\langle x \rangle$ is $1$ if $x \in A$ and $0$ otherwise is called the characteristic function of $A$ and written $\chi_A$. $A$ is a **decidable set** if $\chi_A$ is a recursive function.

The following hold, where $R$ and $S$ are $k$-place relations.

1. Primitive recursive relations are recursive relations.
2. If $R$ and $S$ are recursive relations, then so are the complement, $R \cap S$ and $R \cup S$.
3. If $R$ is a recursive relation and $g_1, \dots, g_k$ are $n$-place recursive functions, then the set of $\vec{x}$ of length $n$ with $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$ is a recursive relation with characteristic function $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$. In particular the graph of a $k$-place recursive function is a recursive relation.
4. (Definition by cases) If $m \ge 1$, $R_1, \dots, R_m$ are $k$-place recursive relations and $g_0, \dots, g_m$ are $k$-place recursive functions, then the $k$-place function $h$ with $h(\vec{x}) = g_i(\vec{x})$ for the least $i$ with $R_i(\vec{x})$, and $h(\vec{x}) = g_0(\vec{x})$ if there is no such $i$, is a recursive function.
5. (Minimization of recursive relations) If $R$ is a $(k+1)$-place relation and $\chi_R$ is a recursive function, then the $k$-place partial function with value $\mu y\, [R(\vec{x}, y)]$ wherever this is defined is partial recursive. If for every $\vec{x}$ of length $k$ there is $y$ with $R(\vec{x}, y)$, it is a recursive function whose value is the least such $y$.
6. (Bounded quantifiers) If $R$ is a $(k+1)$-place recursive relation, then $\forall z < y\, R(\vec{x}, z)$, $\exists z < y\, R(\vec{x}, z)$ and their $\le$ forms are recursive $(k+1)$-place relations. If $b$ is a $k$-place recursive function, the sets of $\vec{x}$ of length $k$ where $\forall z < b(\vec{x})\, R(\vec{x}, z)$, $\exists z < b(\vec{x})\, R(\vec{x}, z)$ or their $\le$ forms hold are recursive $k$-place relations.
7. (Sets and $1$-place relations) The characteristic function $\chi_A$ of $A \subseteq \mathbb{Z}_{\ge 0}$ equals that of the $1$-place relation $\{\langle x \rangle : x \in A\}$. Hence $A$ is decidable exactly when this relation is recursive. If $A$ is decidable, so is $\mathbb{Z}_{\ge 0} - A$.
:::

## 직관

원시 재귀 관계의 특성함수는 정해진 횟수의 반복으로 계산되었습니다. 재귀 관계는 특성함수를 계산하는 데 끝을 미리 모르는 찾기를 써도 되는 관계입니다. 그래도 특성함수가 전역이므로, 어떤 $\vec{x}$에서든 계산은 끝나서 "든다" 또는 "들지 않는다"라는 답을 냅니다. 그래서 결정가능하다고 부릅니다.

원시 재귀 관계에서 쓰던 도구들, 곧 논리 연산, 함수의 대입, 경우 나누기, 유계 한정은 재귀 관계에서도 그대로 쓸 수 있습니다((2), (3), (4), (6)). (2)–(4)의 증명은 "원시 재귀 관계 쪽에서 만든 원시 재귀 함수에 재귀 함수를 넣는다"는 한 가지 방법입니다. 유계 한정은 최소화로 "$y$보다 작은 증인이 있는가"를 묻는 방법으로 보입니다((6)의 증명).

## 성질의 증명

:::proof
[[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"으로 줄여 번호를 인용한다. 원시 재귀 함수는 재귀 함수이고(PRec의 (4)), 재귀 함수의 합성은 재귀 함수이다(PRec의 (5)). 이 두 사실을 아래에서 "합성"이라고만 한다.

**(1)** $\chi_R$이 원시 재귀 함수이면 PRec의 (4)에 의해 재귀 함수이다.

**(2)** PRR의 (2)의 식대로, 여집합, 교집합, 합집합의 특성함수는 $\vec{x}$에서 값이 차례로 $1 \mathbin{\dot{-}} \chi_R(\vec{x})$, $\chi_R(\vec{x}) \cdot \chi_S(\vec{x})$, $\max(\chi_R(\vec{x}), \chi_S(\vec{x}))$인 함수이다. 이것은 원시 재귀 함수 $\mathbin{\dot{-}}$, 곱셈, $\max$에 원시 재귀 함수 $\operatorname{Const}^k_1$과 재귀 함수 $\chi_R$, $\chi_S$를 넣은 합성이다([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2), (5), (6)). 합성에 의해 재귀 함수이다.

**(3)** $\vec{x}$가 새 관계에 드는 것은 정확히 $\chi_R(g_1(\vec{x}), \dots, g_k(\vec{x})) = 1$일 때이므로 그 특성함수는 $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$이고, 합성에 의해 재귀 함수이다. 그래프는 원시 재귀 관계 $=$(PRR의 (1))에 길이 $k + 1$인 $\langle \vec{x}, y \rangle$의 재귀 함수 $f(x_1, \dots, x_k)$와 $\operatorname{Proj}^{k+1}_{k+1}$을 넣은 것이다. $f(x_1, \dots, x_k)$를 $\langle \vec{x}, y \rangle$의 $(k+1)$자리 함수로 본 것은 PRec의 (5)의 인자 바꾸기로 부분 재귀 함수이고, 전역이므로 재귀 함수이다.

**(4)** $\vec{z} = \langle z_0, z_1, \dots, z_m \rangle$, $\vec{w} = \langle w_1, \dots, w_m \rangle$으로 두고 길이 $2m + 1$인 $\langle \vec{z}, \vec{w} \rangle$의 관계 $W_i$를 "$w_i = 1$"로 정한다($1 \le i \le m$). $W_i$는 PRR의 (1), (3)에 의해 원시 재귀 관계이다. PRR의 (5)를 $W_1, \dots, W_m$과 $\langle \vec{z}, \vec{w} \rangle$에서 값이 $z_i$인 사영($0 \le i \le m$)에 쓰면, $w_i = 1$인 $i$가 있으면 가장 작은 그런 $i$에서 $z_i$이고 없으면 $z_0$인 $(2m+1)$자리 원시 재귀 함수 $H$를 얻는다. 그러면 모든 $\vec{x}$에서
$$
\begin{aligned}
h(\vec{x}) = H\bigl(&g_0(\vec{x}), \dots, g_m(\vec{x}), \\
&\chi_{R_1}(\vec{x}), \dots, \chi_{R_m}(\vec{x})\bigr)
\end{aligned}
$$
이다. $\chi_{R_i}(\vec{x}) = 1$인 것은 정확히 $R_i(\vec{x})$일 때이기 때문이다. 합성에 의해 $h$는 재귀 함수이다.

**(5)** [[unbounded-minimization|최소화]]의 정의에 의해 이 부분함수는 $\operatorname{Mn}(g)$이고, 여기서 $g = \operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_R)$이다. 합성에 의해 $g$는 재귀 함수이므로 PRec의 (1)에 의해 $\operatorname{Mn}(g)$는 부분 재귀 함수이다. 모든 $\vec{x}$에 증인이 있으면 최소화의 (3)에 의해 $\operatorname{Mn}(g)$는 모든 $\vec{x}$에서 정의되고 값이 가장 작은 증인이다. 전역인 부분 재귀 함수이므로 재귀 함수이다.

**(6)** 길이 $k + 2$인 $\langle \vec{x}, y, z \rangle$의 관계 $Q$를 "$R(\vec{x}, z)$이거나 $z = y$"로 정한다. (3)과 PRR의 (1)에 의해 "$R(\vec{x}, z)$"와 "$z = y$"는 $\langle \vec{x}, y, z \rangle$의 재귀 관계이고(사영을 넣는다), (2)에 의해 $Q$는 재귀 관계이다. 모든 $\langle \vec{x}, y \rangle$에서 $z = y$가 $Q$의 증인이므로, (5)에 의해 $\langle \vec{x}, y \rangle$에서 값이 $\mu z\, [Q(\vec{x}, y, z)]$인 $(k+1)$자리 함수 $e$는 재귀 함수이다.

$\exists z < y\, R(\vec{x}, z)$인 것은 정확히 $e(\vec{x}, y) < y$일 때이다. $R(\vec{x}, z)$인 $z < y$가 있으면 그 $z$는 $Q$의 증인이므로 가장 작은 증인 $e(\vec{x}, y)$는 $z$ 이하이고 $y$보다 작다. 거꾸로 $e(\vec{x}, y) < y$이면 $Q(\vec{x}, y, e(\vec{x}, y))$이고 $e(\vec{x}, y) \ne y$이므로 $R(\vec{x}, e(\vec{x}, y))$이다. "$e(\vec{x}, y) < y$"는 원시 재귀 관계 $<$(PRR의 (1))에 재귀 함수 $e$와 사영을 넣은 것이므로 (1)과 (3)에 의해 재귀 관계이다.

$\forall z < y\, R(\vec{x}, z)$는 "$\exists z < y$ 여집합"의 여집합이므로 (2)에 의해 재귀 관계이다. $\le$ 꼴은 PRR의 (4)(iii)대로 $y$ 자리에 $y + 1$을 넣은 것이고, $b(\vec{x})$ 꼴은 $y$ 자리에 $b(\vec{x})$를 넣은 것이므로(나머지 자리에는 사영) (3)에 의해 재귀 관계이다.

**(7)** 두 특성함수는 모두 $\langle x \rangle$에서 값이 "$x \in A$이면 $1$, 아니면 $0$"인 $1$자리 함수이므로 같다. $\{\langle x \rangle : x \in \mathbb{Z}_{\ge 0} - A\}$는 $\{\langle x \rangle : x \in A\}$의 여집합이므로 (2)에 의해 재귀 관계이다.
:::

## 예시와 반례

:::example[원시 재귀 함수의 값으로 정한 집합]
짝수 전체의 집합 $E$는 결정가능 집합입니다. $\langle x, z \rangle$의 관계 "$z + z = x$"는 원시 재귀 관계이므로 (1)에 의해 재귀 관계이고, (6)을 $b(x) = x$로 쓰면 "$\exists z \le x\, (z + z = x)$"가 참인 $\langle x \rangle$ 전체는 재귀 관계입니다. 이것이 $E$에 대응하는 $1$자리 관계이므로 (7)에 의해 $E$는 결정가능 집합입니다. $x$가 짝수이면 $z + z = x$인 $z$는 $x$ 이하이기 때문입니다.
:::

:::example[아커만 함수의 그래프]
$\operatorname{ack}(m, n) = v$인 $\langle m, n, v \rangle$ 전체는 재귀 관계입니다. [[ackermann-function-is-recursive|아커만 함수는 재귀 함수이다]]의 (5)에 의해 $\operatorname{ack}$는 재귀 함수이고, (3)에 의해 그 그래프는 재귀 관계입니다.
:::

:::counterexample[증인이 없는 곳이 있는 최소화]
$R(x, y)$를 "$y \cdot y = x$"인 $2$자리 관계라 하면 원시 재귀 관계이므로 (1)에 의해 재귀 관계입니다. (5)의 앞 문장에 의해 $\mu y\, [R(x, y)]$의 부분함수는 부분 재귀 함수이지만, $x = 2$에는 증인이 없어 이 부분함수는 $\langle 2 \rangle$에서 정의되지 않습니다. 그래서 (5)의 뒤 문장의 가정, 곧 모든 $\vec{x}$에 증인이 있다는 것을 빼면 결론이 "재귀 함수"가 되지 않습니다.
:::

## 확인 질문

:::check[(6)의 증명에서 $Q$에 "$z = y$"를 더한 까닭은?]
$R(\vec{x}, z)$인 $z$가 없는 $\vec{x}$가 있을 수 있기 때문입니다. "$z = y$"를 더하면 모든 $\langle \vec{x}, y \rangle$에 증인 $z = y$가 있으므로 (5)의 뒤 문장으로 $e$가 재귀 함수가 됩니다. 증인이 $y$에서 처음 나오면 $e(\vec{x}, y) = y$이고, 그것은 $y$보다 작은 증인이 없다는 뜻입니다.
:::

:::check[결정가능 집합 $A$의 여집합 $\mathbb{Z}_{\ge 0} - A$의 특성함수를 $\chi_A$로 적으면?]
$\langle x \rangle$에서의 값이 $1 \mathbin{\dot{-}} \chi_A(x)$입니다. $x \in A$이면 $0$, 아니면 $1$이기 때문입니다.
:::
