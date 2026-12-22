---
title: 산술 위계가 닫혀 있는 연산
title_en: Closure Properties of the Arithmetical Hierarchy
aliases: [산술 위계의 닫힘 성질, 산술 위계의 포함 관계, closure properties of the arithmetical hierarchy, inclusions in the arithmetical hierarchy]
kind: proposition
field: logic-foundations
msc: ["03D55"]
level: undergrad
proof: full
summary: Σ⁰ₙ-관계와 Π⁰ₙ-관계는 재귀 함수의 대입, 교집합과 합집합, 유계 한정에 대해 닫혀 있고, 둘 다 Δ⁰ₙ₊₁-관계이다. n 이 1 이상이면 Σ⁰ₙ-관계는 "어떤 y 가 있다"를, Π⁰ₙ-관계는 "모든 y 에서"를 더 붙여도 같은 단에 남는다. 그래서 어떤 관계가 몇 단에 드는지는 그것을 적은 식의 모양에서 바로 읽을 수 있다.
requires: [arithmetical-hierarchy, partial-functions-of-several-variables, primitive-recursive-relation, partial-recursive-function, code-of-finite-sequence, decidable-set-and-relation, primitive-recursive-function, pairing-on-nonnegative-integers, well-ordering-principle, kleene-normal-form-theorem, kleene-t-predicate, halting-problem]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Definition 3.15 뒤의 포함 관계와 Theorem 3.10 의 앞; 3.3절 Computable and Computably Enumerable Sets, Proposition 3.3; 3.5.1절 The many-one degrees, Proposition 3.5"
    checked: original
    note: "(2)의 포함 관계는 출처가 'Σ⁰ₙ ⊆ Δ⁰ₙ₊₁ ⊆ Σ⁰ₙ₊₁', 'Π⁰ₙ ⊆ Δ⁰ₙ₊₁ ⊆ Π⁰ₙ₊₁' 이라고 적는 것이다. 출처는 그 근거로 정의의 양화사 묶음이 비어 있어도 된다는 것을 든다. 이 사이트의 정의는 양화사를 하나씩 붙이므로, 쓰지 않는 자리를 하나 더하는 것과 귀납법으로 보인다. 예시 '유한 개의 수에서만 정의된다' 는 출처가 Definition 3.15 뒤에서 FIN 이 Σ⁰₂ 라고 적는 것과 같다. 3.3절의 Proposition 3.3(계산 가능 열거 집합은 합집합과 교집합에 닫혀 있다)은 (4)의 Σ⁰₁-집합의 경우이고, 3.5.1절의 Proposition 3.5(A ≤_m B 이고 B 가 계산 가능하거나 계산 가능 열거이면 A 도 그렇다)는 (1)의 마지막 문장에서 m = 1 이고 0단과 1단의 Σ 인 경우이다."
  - ref: coq-synthetic-computability
    loc: "theories/PostsTheorem/ArithmeticalHierarchySemantic.v:129–137, 140–161, 164–189, 209–214, 217–228, 231–262, 305–457, 784–808, 824–862"
    checked: original
    note: "출처의 보조정리들이 이 항목의 진술에 하나씩 대응한다. (1)은 isΣsem_m_red_closed(140–161행), (2)는 isΣΠn_In_ΣΠSn(129–137행)과 isΣΠn_In_ΠΣSn(217–228행), (3)은 isΣsemE(183–189행)와 isΠsemA(209–214행), (4)는 isΣsem_and_closed(231–262행)와 isΣsem_or_closed(784–808행), isΠsem_or_closed(824–862행), (5)의 ∀ 쪽은 isΣΠball(305–457행)이다. (3)의 증명에서 두 인자를 짝 하나로 묶는 것(isΣsemTwoEx, 164–180행)과 (4)의 교집합, (5)에서 증인의 유한열을 수 하나로 부호화하는 것도 출처와 같은 발상이다. 출처의 부호화는 길이가 정해진 벡터와 자연수 사이의 전단사를 가정한 것이고, 이 항목은 '유한열의 부호' 항목의 부호를 쓰며 증인을 z 마다 가장 작은 것으로 정한다. 합집합은 출처가 0 인지로 경우를 나누는 관계로 보이고(797–807행) 이 항목은 '어떤 y' 를 합집합 바깥으로 꺼낸다. 출처는 배중률을 쓰지 않아 Π 쪽의 합집합에 가정을 하나 더 둔다(824–825행). 이 항목은 여집합을 잡아 Σ 쪽에서 얻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Sigma^0_n(k)$, $\Pi^0_n(k)$, $\Delta^0_n(k)$와 그 원소인 $\Sigma^0_n$-관계, $\Pi^0_n$-관계, $\Delta^0_n$-관계, $\Sigma^0_n$-집합 같은 말, $\exists y\, R(\vec{x}, y)$와 $\forall y\, R(\vec{x}, y)$는 [[arithmetical-hierarchy|산술 위계]]의 것이다. $W_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, $k$자리 관계와 유계 한정 $\forall z < y\, R(\vec{x}, z)$, $\exists z < y\, R(\vec{x}, z)$와 그 $\le$ 꼴은 [[primitive-recursive-relation|원시 재귀 관계]]의 것이며, 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $\operatorname{code}$는 [[code-of-finite-sequence|유한열의 부호]]의 것이다. 아래에서 $k, m, n \ge 0$은 정수이다.

다음이 성립한다.

1. (재귀 함수의 대입) $R \in \Sigma^0_n(k)$이고 $g_1, \dots, g_k$가 $m$자리 재귀 함수이면, $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$인 $\vec{x} \in W_m$ 전체는 $\Sigma^0_n(m)$의 원소이다. $\Sigma$를 $\Pi$나 $\Delta$로 바꾸어도 같다. 특히 인자의 순서를 바꾸거나 겹치거나 쓰지 않는 인자를 더해도 같은 단에 남고, $A$가 $\Sigma^0_n$-집합이고 $g$가 $m$자리 재귀 함수이면 $g(\vec{x}) \in A$인 $\vec{x} \in W_m$ 전체는 $\Sigma^0_n(m)$의 원소이다.
2. (포함 관계) $\Sigma^0_n(k) \cup \Pi^0_n(k) \subseteq \Delta^0_{n+1}(k)$이다. 따라서 $m < n$이면 $\Sigma^0_m(k) \cup \Pi^0_m(k) \subseteq \Delta^0_n(k)$이다. 특히 $k$자리 재귀 관계는 모든 $n$에서 $\Delta^0_n(k)$의 원소이다.
3. (같은 한정 기호를 더 붙이기) $n \ge 1$이라 하자. $R \in \Sigma^0_n(k+1)$이면 $\exists y\, R(\vec{x}, y)$는 $\Sigma^0_n(k)$의 원소이고, $R \in \Pi^0_n(k+1)$이면 $\forall y\, R(\vec{x}, y)$는 $\Pi^0_n(k)$의 원소이다.
4. (교집합과 합집합) $R, S \in \Sigma^0_n(k)$이면 $R \cap S$와 $R \cup S$는 $\Sigma^0_n(k)$의 원소이다. $\Sigma$를 $\Pi$나 $\Delta$로 바꾸어도 같다.
5. (유계 한정) $R \in \Sigma^0_n(k+1)$이면 $\forall z < y\, R(\vec{x}, z)$와 $\exists z < y\, R(\vec{x}, z)$인 $\langle \vec{x}, y \rangle$ 전체는 각각 $\Sigma^0_n(k+1)$의 원소이고, $\le$ 꼴도 그렇다. $b$가 $k$자리 재귀 함수이면 $\forall z < b(\vec{x})\, R(\vec{x}, z)$, $\exists z < b(\vec{x})\, R(\vec{x}, z)$와 그 $\le$ 꼴이 참인 $\vec{x} \in W_k$ 전체는 $\Sigma^0_n(k)$의 원소이다. $\Sigma$를 $\Pi$나 $\Delta$로 바꾸어도 같다.
6. (수의 집합으로 옮기기) $k$자리 관계 $R$에 대하여 $A_R = \{\operatorname{code}(\vec{x}) : \vec{x} \in R\}$로 두면, $R \in \Sigma^0_n(k)$인 것은 정확히 $A_R$이 $\Sigma^0_n$-집합일 때이고, $R \in \Pi^0_n(k)$인 것은 정확히 $A_R$이 $\Pi^0_n$-집합일 때이다.
:::

:::english
Notation is as in "the arithmetical hierarchy".

1. (Recursive substitution) If $R \in \Sigma^0_n(k)$ and $g_1, \dots, g_k$ are $m$-place recursive functions, then the set of $\vec{x} \in W_m$ with $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$ belongs to $\Sigma^0_n(m)$; likewise for $\Pi$ and $\Delta$.
2. (Inclusions) $\Sigma^0_n(k) \cup \Pi^0_n(k) \subseteq \Delta^0_{n+1}(k)$. Hence $\Sigma^0_m(k) \cup \Pi^0_m(k) \subseteq \Delta^0_n(k)$ for $m < n$, and recursive relations lie in $\Delta^0_n(k)$ for every $n$.
3. (Repeating a quantifier) Let $n \ge 1$. If $R \in \Sigma^0_n(k+1)$ then $\exists y\, R(\vec{x}, y)$ is in $\Sigma^0_n(k)$; if $R \in \Pi^0_n(k+1)$ then $\forall y\, R(\vec{x}, y)$ is in $\Pi^0_n(k)$.
4. (Intersections and unions) $\Sigma^0_n(k)$, $\Pi^0_n(k)$ and $\Delta^0_n(k)$ are closed under $\cap$ and $\cup$.
5. (Bounded quantification) If $R \in \Sigma^0_n(k+1)$, then $\forall z < y\, R(\vec{x}, z)$ and $\exists z < y\, R(\vec{x}, z)$ define members of $\Sigma^0_n(k+1)$, also with $\le$ in place of $<$, and the same holds with a recursive bound $b(\vec{x})$ in place of $y$; likewise for $\Pi$ and $\Delta$.
6. (Passing to sets of numbers) For a $k$-place relation $R$ let $A_R = \{\operatorname{code}(\vec{x}) : \vec{x} \in R\}$. Then $R \in \Sigma^0_n(k)$ iff $A_R$ is a $\Sigma^0_n$-set, and similarly for $\Pi$.
:::

## 직관

이 항목은 관계가 몇 단에 드는지를 식의 모양에서 읽는 규칙을 모은 것입니다. 재귀 함수를 대입하는 것, 같은 쪽에 있는 두 관계의 교집합과 합집합을 잡는 것, 범위가 정해진 한정을 붙이는 것은 단을 올리지 않습니다. 범위가 없는 한정을 붙일 때에도, 재귀 관계에 처음 붙이는 것이 아니고 이미 맨 앞에 있는 것과 같은 종류이면 단이 오르지 않습니다. "있다"가 이어서 두 번 나와도 한 번 나온 것과 같기 때문입니다.

(3), (4)의 교집합, (5)의 $\forall z < y$는 모두 찾는 대상 여럿을 수 하나로 묶어 증명합니다. $y$와 $z$를 둘 다 찾으라는 말은 그 짝 하나를 찾으라는 말과 같고, "$y$보다 작은 $z$마다 $w$를 찾아라"는 말은 그 $w$들을 차례로 늘어놓은 유한열의 부호 하나를 찾으라는 말과 같습니다. 뒤의 것이 되는 까닭은 $z$가 유한 개뿐이어서 $w$들이 유한열 하나에 다 들어가기 때문입니다. $z$에 범위가 없으면 $w$가 끝없이 많아 수 하나로 묶을 수 없고, 그때는 단이 올라갈 수 있습니다.

(2)는 쓰지 않는 변수를 하나 더하는 것입니다. $R(\vec{x})$는 "어떤 $y$가 있어 $R(\vec{x})$"와도 같고 "모든 $y$에서 $R(\vec{x})$"와도 같습니다.

## 증명

:::idea
모두 $n$에 대한 귀납이고, 모든 자리 수를 한꺼번에 다룬다. $\Pi$ 쪽은 되도록 여집합을 잡아 $\Sigma$ 쪽에서 얻는다. (1)을 먼저 보이면 나머지에서 인자를 마음대로 옮길 수 있다.
:::

:::hint[(3)에서 $\exists$ 둘을 하나로]
$y$와 $z$가 둘 다 있다는 것을 수 $w$ 하나로 말하려면 $w$에서 $y$와 $z$를 되찾을 수 있어야 한다. 짝짓기의 왼쪽 성분과 오른쪽 성분을 쓴다.
:::

:::hint[(5)에서 $\forall z < y$와 $\exists w$를 바꾸기]
$z = 0, 1, \dots, y - 1$마다 가장 작은 증인 $w_z$를 잡고 $\langle w_0, \dots, w_{y-1} \rangle$의 부호를 $c$로 둔다. $z$의 증인은 $c$의 $z + 1$번째 성분이다.
:::

:::proof
[[arithmetical-hierarchy|산술 위계]]를 "AH", [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DEC"로 줄여 번호를 인용한다. 원시 재귀 함수는 재귀 함수이고([[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)), 재귀 함수의 인자를 바꾸거나 쓰지 않는 인자를 더한 것과 재귀 함수의 합성은 재귀 함수이다(같은 항목의 (5). 전역인 함수의 인자를 바꾼 것은 전역이다). 사영은 $\operatorname{Proj}$로 쓴다([[primitive-recursive-function|원시 재귀 함수]]).

**(1)** $n$에 대한 귀납으로, $\Sigma$와 $\Pi$의 진술을 모든 $k$, $m$과 모든 $g_1, \dots, g_k$에 대해 한꺼번에 보인다. $n = 0$이면 DEC의 (3)이다. $n$에서 성립한다고 하고 $R \in \Sigma^0_{n+1}(k)$라 하자. $S \in \Pi^0_n(k+1)$이 있어 $R$은 $\exists y\, S(\vec{x}, y)$이다. $1 \le i \le k$에서 $\hat{g}_i(\vec{x}, y) = g_i(\vec{x})$인 $(m+1)$자리 함수 $\hat{g}_i$는 $g_i$에 쓰지 않는 인자를 더한 것이므로 재귀 함수이다. 귀납 가정을 $S$와 $\hat{g}_1, \dots, \hat{g}_k, \operatorname{Proj}^{m+1}_{m+1}$에 쓰면 $S(g_1(\vec{x}), \dots, g_k(\vec{x}), y)$인 $\langle \vec{x}, y \rangle \in W_{m+1}$ 전체는 $\Pi^0_n(m+1)$의 원소이다. $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$인 것은 정확히 $S(g_1(\vec{x}), \dots, g_k(\vec{x}), y)$인 $y$가 있을 때이므로, 구하는 관계는 $\Sigma^0_{n+1}(m)$의 원소이다. $R \in \Pi^0_{n+1}(k)$이면 $S \in \Sigma^0_n(k+1)$과 "모든 $y$"로 같게 한다. $\Delta$는 둘을 합친 것이다.

인자의 순서를 바꾸는 것 등은 $g_i$를 사영으로 둔 경우이고, 마지막 문장은 $1$자리 관계 $\{\langle a \rangle : a \in A\}$에 $g$를 넣은 것이다.

**(2)** $R \in \Pi^0_n(k)$라 하자. $R(\vec{x})$인 $\langle \vec{x}, y \rangle \in W_{k+1}$ 전체를 $S$로 두면 (1)에 의해 $S \in \Pi^0_n(k+1)$이다. 수 $y$는 적어도 하나 있으므로 $R(\vec{x})$인 것은 정확히 $S(\vec{x}, y)$인 $y$가 있을 때이고, 그래서 $\Pi^0_n(k) \subseteq \Sigma^0_{n+1}(k)$이다. 같은 $S$와 "모든 $y$"로 $\Sigma^0_n(k) \subseteq \Pi^0_{n+1}(k)$이다.

이제 $\Sigma^0_n(k) \subseteq \Sigma^0_{n+1}(k)$와 $\Pi^0_n(k) \subseteq \Pi^0_{n+1}(k)$를 $n$에 대한 귀납으로 모든 $k$에 대해 함께 보인다. $n = 0$이면 AH의 (2)에 의해 $\Sigma^0_0(k) = \Pi^0_0(k)$이므로 방금 보인 두 포함이다. $n$에서 성립한다고 하자. $R \in \Sigma^0_{n+1}(k)$이면 $S \in \Pi^0_n(k+1)$로 $R$은 $\exists y\, S(\vec{x}, y)$이고, 귀납 가정에 의해 $S \in \Pi^0_{n+1}(k+1)$이므로 $R \in \Sigma^0_{n+2}(k)$이다. $\Pi$도 같다.

네 포함을 모으면 $\Sigma^0_n(k) \cup \Pi^0_n(k) \subseteq \Delta^0_{n+1}(k)$이다. $\Delta^0_{n+1}(k) \subseteq \Sigma^0_{n+1}(k)$이므로 이것을 되풀이하면 $m < n$인 경우를 얻고, $m = 0$이면 재귀 관계에 관한 마지막 문장이다($n = 0$이면 AH의 (2)이다).

**(3)** $n \ge 1$이고 $R \in \Sigma^0_n(k+1)$이라 하자. $S \in \Pi^0_{n-1}(k+2)$가 있어 $R(\vec{x}, y)$인 것은 정확히 $S(\vec{x}, y, z)$인 $z$가 있을 때이다. [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (2)에 의해, $S(\vec{x}, y, z)$인 $y$와 $z$가 있는 것은 정확히 $S(\vec{x}, \operatorname{left}(w), \operatorname{right}(w))$인 $w$가 있을 때이다. $y$, $z$가 있으면 $w = \operatorname{pair}(y, z)$로 두고, $w$가 있으면 $y = \operatorname{left}(w)$, $z = \operatorname{right}(w)$로 둔다. $\operatorname{left}$와 $\operatorname{right}$는 같은 항목의 (4)에 의해 원시 재귀 함수이므로, (1)에 의해 $S(\vec{x}, \operatorname{left}(w), \operatorname{right}(w))$인 $\langle \vec{x}, w \rangle$ 전체는 $\Pi^0_{n-1}(k+1)$의 원소이다. 그래서 $\exists y\, R(\vec{x}, y)$는 $\Sigma^0_n(k)$의 원소이다.

$R \in \Pi^0_n(k+1)$이면 $\forall y\, R(\vec{x}, y)$의 여집합은 $W_{k+1} - R$에 $\exists y$를 붙인 것이다. AH의 (3)에 의해 $W_{k+1} - R \in \Sigma^0_n(k+1)$이므로 이 여집합은 $\Sigma^0_n(k)$의 원소이고, 다시 AH의 (3)에 의해 $\forall y\, R(\vec{x}, y)$는 $\Pi^0_n(k)$의 원소이다.

**(4)** $n$에 대한 귀납으로 $\Sigma^0_n(k)$와 $\Pi^0_n(k)$가 $\cap$과 $\cup$에 대해 닫혀 있음을 모든 $k$에 대해 보인다. $n = 0$이면 DEC의 (2)이다. $n$에서 성립한다고 하고 $R, S \in \Sigma^0_{n+1}(k)$라 하자. $R', S' \in \Pi^0_n(k+1)$이 있어 $R$은 $\exists y\, R'(\vec{x}, y)$이고 $S$는 $\exists y\, S'(\vec{x}, y)$이다.

$\vec{x} \in R \cap S$인 것은 정확히 $R'(\vec{x}, \operatorname{left}(w))$이고 $S'(\vec{x}, \operatorname{right}(w))$인 $w$가 있을 때이다. $R'(\vec{x}, y)$와 $S'(\vec{x}, z)$인 $y$, $z$가 있으면 $w = \operatorname{pair}(y, z)$로 둔다. (1)과 귀납 가정에 의해 이 두 조건의 교집합은 $\Pi^0_n(k+1)$의 원소이므로 $R \cap S \in \Sigma^0_{n+1}(k)$이다. $\vec{x} \in R \cup S$인 것은 정확히 $\langle \vec{x}, y \rangle \in R' \cup S'$인 $y$가 있을 때이고, 귀납 가정에 의해 $R' \cup S' \in \Pi^0_n(k+1)$이므로 $R \cup S \in \Sigma^0_{n+1}(k)$이다.

$R, S \in \Pi^0_{n+1}(k)$이면 AH의 (3)에 의해 여집합이 $\Sigma^0_{n+1}(k)$에 든다. $W_k - (R \cap S) = (W_k - R) \cup (W_k - S)$이고 $W_k - (R \cup S) = (W_k - R) \cap (W_k - S)$이므로 방금 보인 것과 AH의 (3)에서 결론을 얻는다. $\Delta$는 둘을 합친 것이다.

**(5)** 첫 문장의 $<$ 꼴을 보이면 된다. $\le$ 꼴은 $y$ 자리에 $y + 1$을, $b(\vec{x})$ 꼴은 $y$ 자리에 $b(\vec{x})$나 $b(\vec{x}) + 1$을 넣은 것이므로 (1)에서 나온다. $n$에 대한 귀납으로, $\Sigma$와 $\Pi$의 진술을 모든 $k$에 대해 보인다. $n = 0$이면 DEC의 (6)이다. $n$에서 성립한다고 하고 $R \in \Sigma^0_{n+1}(k+1)$이라 하자. $S \in \Pi^0_n(k+2)$가 있어 $R(\vec{x}, z)$인 것은 정확히 $S(\vec{x}, z, w)$인 $w$가 있을 때이다.

*$\exists z < y$.* $\exists z < y\, R(\vec{x}, z)$인 것은 정확히 어떤 $w$에서, $z < y$이고 $S(\vec{x}, z, w)$인 $z$가 있을 때이다. (1)에 의해 $S(\vec{x}, z, w)$인 $\langle \vec{x}, w, z \rangle$ 전체는 $\Pi^0_n(k+2)$의 원소이다. 여기에 귀납 가정을 쓰면 "$z < y$이고 $S(\vec{x}, z, w)$인 $z$가 있다"인 $\langle \vec{x}, w, y \rangle$ 전체가 $\Pi^0_n(k+2)$의 원소이고, (1)로 인자의 순서를 $\langle \vec{x}, y, w \rangle$로 바꾼 뒤 $w$를 없애면 결론을 얻는다.

*$\forall z < y$.* 다음을 보인다: $\forall z < y\, R(\vec{x}, z)$인 것은 정확히, 어떤 수 $c$가 있어 $z < y$인 모든 $z$에서 $S(\vec{x}, z, (c)_{z+1})$일 때이다. 여기서 $(c)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 $i$번째 성분이다. 그런 $c$가 있으면 $z < y$마다 $w = (c)_{z+1}$이 있으므로 $R(\vec{x}, z)$이다. 거꾸로 $z < y$인 모든 $z$에서 $R(\vec{x}, z)$라 하자. $z < y$마다 $S(\vec{x}, z, w)$인 가장 작은 $w$를 $w_z$라 하고([[well-ordering-principle|정렬 원리]]) $c = \operatorname{code}(\langle w_0, \dots, w_{y-1} \rangle)$으로 둔다. 유한열의 부호의 (3)(iii)에 의해 $z < y$이면 $(c)_{z+1} = w_z$이므로 이 $c$가 조건을 만족한다. $y = 0$이면 두 쪽이 다 참이고 $c = \operatorname{code}(\varepsilon) = 0$이다.

유한열의 부호의 (4)에 의해 $(c)_{z+1}$은 $\langle c, z \rangle$의 원시 재귀 함수이므로, (1)에 의해 $S(\vec{x}, z, (c)_{z+1})$인 $\langle \vec{x}, c, z \rangle$ 전체는 $\Pi^0_n(k+2)$의 원소이다. 귀납 가정을 쓰고 (1)로 인자의 순서를 바꾼 뒤 $c$를 없애면 $\forall z < y\, R(\vec{x}, z)$인 $\langle \vec{x}, y \rangle$ 전체는 $\Sigma^0_{n+1}(k+1)$의 원소이다.

$R \in \Pi^0_{n+1}(k+1)$이면 $\forall z < y\, R(\vec{x}, z)$의 여집합은 $W_{k+1} - R$에 $\exists z < y$를, $\exists z < y\, R(\vec{x}, z)$의 여집합은 $W_{k+1} - R$에 $\forall z < y$를 붙인 것이므로, AH의 (3)을 두 번 써서 $\Sigma$ 쪽에서 얻는다. $\Delta$는 둘을 합친 것이다.

**(6)** 유한열의 부호의 (1)과 (3)에 의해 $\operatorname{code}$는 단사이고, 수 $a$에서 $a \in A_R$인 것은 정확히 $\operatorname{lh}(a) = k$이고 $R((a)_1, \dots, (a)_k)$일 때이다. $a = \operatorname{code}(s)$인 기호열 $s$가 하나 있고 $\operatorname{lh}(a)$는 $s$의 길이, $(a)_i$는 $s(i)$이기 때문이다. $R \in \Sigma^0_n(k)$이면 (1)에 의해 뒤의 조건은 $\Sigma^0_n(1)$에 들고, 앞의 조건은 재귀 관계이므로 (2)에 의해 $\Sigma^0_n(1)$에 들며, (4)에 의해 그 교집합도 그렇다. 거꾸로 $R(\vec{x})$인 것은 정확히 $\operatorname{code}(\vec{x}) \in A_R$일 때이고 길이 $k$인 $\vec{x}$에서 값이 $\operatorname{code}(\vec{x})$인 함수는 유한열의 부호의 (4)에 의해 원시 재귀 함수이므로, $A_R$이 $\Sigma^0_n$-집합이면 (1)에 의해 $R \in \Sigma^0_n(k)$이다. $\Pi$도 같다.
:::

## 예시와 반례

:::example[유한 개의 수에서만 정의된다]
$\llbracket e \rrbracket_1$이 유한 개의 $\langle x \rangle$에서만 정의되는 수 $e$ 전체의 집합은 $\Sigma^0_2$-집합입니다. 정의되는 $x$가 유한 개라는 것은 어떤 $b$가 있어 정의되는 $x$가 모두 $b$ 이하라는 것이고, [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 이것은 "어떤 $b$가 있어 모든 $x$와 모든 $s$에서, $\mathrm{T}_1(e, x, s)$이면 $x \le b$이다"입니다. "$\mathrm{T}_1(e, x, s)$이면 $x \le b$"는 재귀 관계이고(재귀 관계의 여집합과 합집합), 여기에 "모든 $s$", "모든 $x$"를 차례로 붙인 것은 정의와 (3)에 의해 $\Pi^0_1$-관계이며, "어떤 $b$"를 붙이면 $\Sigma^0_2$입니다. $1$자리 표기가 아닌 $e$에서는 정의되는 곳이 없으므로 $b = 0$으로 조건이 성립하고, 실제로 이런 $e$는 이 집합에 듭니다.
:::

:::example[$c$로 증인을 묶기]
$S(z, w)$를 "$w \cdot w = z$ 또는 $w = z + 1$"이라 하면 모든 $z$에 증인이 있습니다. $y = 3$이면 $z = 0, 1, 2$의 가장 작은 증인은 $w_0 = 0$, $w_1 = 1$, $w_2 = 3$이고, (5)의 증명의 $c$는 $\operatorname{code}(0, 1, 3)$입니다. $(c)_1 = 0$, $(c)_2 = 1$, $(c)_3 = 3$이므로 $z < 3$마다 $S(z, (c)_{z+1})$입니다.
:::

:::counterexample[(3)에서 $n = 0$인 경우]
$n = 0$이면 (3)이 성립하지 않습니다. $R = \{\langle e, s \rangle : \mathrm{T}_1(e, e, s)\}$는 [[kleene-t-predicate|클리니의 T 관계]]의 (1)과 인자 바꾸기에 의해 재귀 관계이므로 $\Sigma^0_0(2)$의 원소입니다. 그런데 $\exists s\, R(e, s)$는 [[halting-problem|정지 문제]]의 (1)에 의해 정지 집합 $\mathrm{K}$의 $1$자리 관계이고, 같은 항목의 (2)에 의해 $\mathrm{K}$는 결정가능 집합이 아니므로 이것은 $\Sigma^0_0(1)$의 원소가 아닙니다. $\Sigma^0_1$부터는 이미 "있다"가 하나 붙어 있어서 새로 붙인 "있다"를 거기에 합칠 수 있지만, 재귀 관계에는 합칠 "있다"가 없습니다.
:::

:::counterexample[증인 하나로 모든 $z$를 맡기기]
(5)의 증명에서 $\forall z < y$와 $\exists w$의 자리를 바꾼 것은 $z$의 범위가 유한했기 때문입니다. 수 하나로 묶는 대신 하나의 $w$로 모든 $z$를 맡기려 하면 범위가 있어도 안 됩니다. $S(z, w)$를 "$w = z$"라 하면 $z < 2$마다 $S(z, w)$인 $w$가 있지만, $z = 0$과 $z = 1$에 함께 맞는 $w$는 없습니다. 그래서 $c$에서 $z$마다 다른 성분 $(c)_{z+1}$을 꺼냅니다.
:::

## 확인 질문

:::check[$R \in \Sigma^0_2(k+1)$이면 $\forall y\, R(\vec{x}, y)$는 어느 단에 드는가?]
정의에 의해 $\Pi^0_3(k)$에 듭니다. 이 항목의 규칙만으로 $\Sigma^0_2(k)$나 $\Pi^0_2(k)$에 든다고 할 수는 없습니다. (3)은 $\Sigma$에는 "있다"를, $\Pi$에는 "모든"을 붙일 때의 규칙입니다. 다만 $y$에 재귀 함수로 정한 범위가 있으면 (5)에 의해 $\Sigma^0_2(k)$에 남습니다.
:::

:::check[$A$가 $\Sigma^0_2$-집합이고 $B$가 $\Pi^0_2$-집합이면 $A \cap B$는?]
(2)에 의해 둘 다 $\Delta^0_3$-집합이므로 (4)에 의해 $A \cap B$도 $\Delta^0_3$-집합입니다. $\Sigma^0_2$-집합이나 $\Pi^0_2$-집합이라고는 이 항목에서 나오지 않습니다. (4)는 두 관계가 같은 쪽에 있을 때의 규칙입니다.
:::
