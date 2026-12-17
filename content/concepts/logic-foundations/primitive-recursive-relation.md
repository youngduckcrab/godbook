---
title: 원시 재귀 관계
title_en: Primitive Recursive Relation
aliases: [특성함수, 유계 한정, 경우 나누기, characteristic function, bounded quantification, definition by cases, primitive recursive relation]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 0 이상인 정수의 길이 k 인 기호열 전체의 부분집합을 k자리 관계라 하고, 관계에 드는 곳에서 1, 아닌 곳에서 0 인 함수를 그 특성함수라 한다. 특성함수가 원시 재귀 함수인 관계를 원시 재귀 관계라 한다. 같음과 대소, 여집합·교집합·합집합, 원시 재귀 함수의 대입, 유계 한정, 그래프가 원시 재귀이고, 원시 재귀 관계로 경우를 나누어 정한 함수는 원시 재귀 함수이다.
requires: [primitive-recursive-function, basic-primitive-recursive-functions, number-of-functions, set-operations, function, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Primitive Recursive Relations 절, 정의와 그 뒤의 문단, 논리 연산에 대한 Proposition, 유계 한정에 대한 Proposition, cond 와 경우 나누기의 Proposition, content/computability/recursive-functions/pr-relations.tex:13–166; Introduction 절, introduction.tex:12–52"
    checked: original
    note: "출처는 관계 R(x⃗) 의 특성함수 χ_R 을 정의하고(13–25행) 자리 수를 따로 밝히지 않는다. 이 항목은 관계를 길이 k 인 기호열의 집합의 부분집합으로 두고 자리 수 k 를 늘 함께 정한다. 출처의 IsZero 예(26–36행)는 χ_IsZero(0) = 1, χ_IsZero(x+1) = 0 을 재귀로 쓰는데, 출처의 원시 재귀는 1자리 이상의 f 에서만 정해지므로(pr-functions.tex:16–17) 이 재귀는 출처의 틀에 그대로 들지 않는다. 예시 '$x = 0$인지 가리는 관계'는 같은 관계를 1 ∸ x 로 쓴다. 출처는 같음과 대소가 원시 재귀라는 것을 'It should be clear' 라고만 하고(38–45행), 42–43행에서 'The less-than relation, x ≤ y' 라고 이름과 식을 어긋나게 적는다(식 IsZero(x ∸ y) 는 x ≤ y 이다). (1)은 x < y 와 x ≤ y 를 따로 진술하고 증명한다. 논리 연산(48–86행)에서 출처는 교집합을 곱이나 min, 합집합을 max 로 쓰고 조건문도 다룬다. (2)는 여집합·교집합·합집합만 진술한다. 유계 한정(88–119행)의 y = 0 약속(∀z<0 은 참, ∃z<0 은 거짓)과 ≤ y 를 < y+1 로 바꾸는 것은 출처와 같다. 출처는 ∀ 를 min 으로 재귀하고 이 항목은 곱으로 한다. 함수 상한 b(x⃗) 를 쓰는 꼴은 이 항목이 (4)에 진술했다. 경우 나누기(126–166행)는 출처의 cond(x, y, z) 가 첫 인자로 재귀하고 m > 1 은 '이 꼴의 정의를 합성하면 된다'고만 한다. (5)는 cond 없이 특성함수의 곱과 합으로 쓰고 m 에 대한 귀납으로 증명했으며, 앞에서부터 처음 맞는 경우를 고르는 것은 출처와 같다. (3)의 함수 대입과 (6)의 그래프는 출처가 따로 명제로 두지 않는 것을 진술한 것이다(검색어 'substitut', 'graph', 'compose relations', 'composing' 으로 content/computability/recursive-functions/ 의 모든 절을 찾았고 pr-relations.tex 의 Problem(121–124행)을 읽었다. 걸린 것은 38행의 'one can compose relations with other primitive recursive functions' 하나뿐이다)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오식 지적을 원문으로 대조, 경계 경우 확인"
updated: 2026-12-17
---

:::statement
$k$자리 함수, $\vec{x}$와 그 표기, $\operatorname{Comp}_n$, $\operatorname{Proj}^k_i$, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$, $\max$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 것이다.

**$k$자리 관계.** $k \ge 0$인 정수 $k$에 대하여 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$, 곧 $\mathbb{Z}_{\ge 0}$ 위의 길이 $k$인 기호열 전체의 집합의 부분집합을 **$k$자리 관계**($k$-place relation)라 한다. 관계를 말할 때는 자리 수 $k$를 늘 함께 정한다. $\vec{x} \in R$을 $R(\vec{x})$로도 쓰고, "$R(\vec{x})$가 참이다"라고도 한다.

**특성함수.** $k$자리 관계 $R$의 **특성함수**(characteristic function) $\chi_R$은 $R(\vec{x})$이면 $\chi_R(\vec{x}) = 1$이고 아니면 $\chi_R(\vec{x}) = 0$인 $k$자리 함수이다. 이것은 $A = (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$로 둔 $c_R : A \to \{0, 1\}$과 같은 집합이다. $k$자리 관계 $R$이 **원시 재귀 관계**(primitive recursive relation)라는 것은 $\chi_R$이 원시 재귀 함수라는 것이다.

다음이 성립한다. 아래에서 $R$, $S$는 $k$자리 관계이다.

1. (같음과 대소) $x = y$인 $\langle x, y \rangle$ 전체, $x < y$인 $\langle x, y \rangle$ 전체, $x \le y$인 $\langle x, y \rangle$ 전체는 원시 재귀인 $2$자리 관계이다.
2. (논리 연산) $R$, $S$가 원시 재귀 관계이면 여집합 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}} - R$, 교집합 $R \cap S$, 합집합 $R \cup S$는 원시 재귀인 $k$자리 관계이다. 특성함수는 차례로 $1 \mathbin{\dot{-}} \chi_R(\vec{x})$, $\chi_R(\vec{x}) \cdot \chi_S(\vec{x})$, $\max(\chi_R(\vec{x}), \chi_S(\vec{x}))$이다.
3. (함수의 대입) $R$이 원시 재귀인 $k$자리 관계이고 $g_1, \dots, g_k$가 $n$자리 원시 재귀 함수이면, $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$가 참인 길이 $n$인 $\vec{x}$ 전체는 원시 재귀인 $n$자리 관계이고, 그 특성함수는 $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$이다. 특히 [[primitive-recursive-function|원시 재귀 함수]]의 (7)처럼 인자의 순서를 바꾸거나 겹치거나 더해도 원시 재귀 관계이다.
4. (유계 한정) $R$이 원시 재귀인 $(k+1)$자리 관계이면 다음은 원시 재귀인 $(k+1)$자리 관계이다.
   - (i) $z < y$인 모든 $z$에서 $R(\vec{x}, z)$인 $\langle \vec{x}, y \rangle$ 전체. 이것을 $\forall z < y\, R(\vec{x}, z)$로 쓴다.
   - (ii) $z < y$인 어떤 $z$에서 $R(\vec{x}, z)$인 $\langle \vec{x}, y \rangle$ 전체. 이것을 $\exists z < y\, R(\vec{x}, z)$로 쓴다.
   - (iii) (i), (ii)에서 $z < y$를 $z \le y$로 바꾼 것. 이것을 $\forall z \le y\, R(\vec{x}, z)$, $\exists z \le y\, R(\vec{x}, z)$로 쓴다. $\forall z \le y\, R(\vec{x}, z)$는 $\forall z < y + 1\, R(\vec{x}, z)$와 같은 뜻이고 $\exists$도 같다.

   $y = 0$이면 $\forall z < 0\, R(\vec{x}, z)$는 참이고 $\exists z < 0\, R(\vec{x}, z)$는 거짓이다. 또 $b$가 $k$자리 원시 재귀 함수이면 $\forall z < b(\vec{x})\, R(\vec{x}, z)$, $\exists z < b(\vec{x})\, R(\vec{x}, z)$와 그 $\le$ 꼴이 참인 길이 $k$인 $\vec{x}$ 전체는 원시 재귀인 $k$자리 관계이다.
5. (경우 나누기) $m \ge 1$이고 $R_1, \dots, R_m$이 원시 재귀인 $k$자리 관계, $g_0, g_1, \dots, g_m$이 $k$자리 원시 재귀 함수라 하자. 길이 $k$인 $\vec{x}$마다, $R_i(\vec{x})$가 참인 $i$가 있으면 그런 가장 작은 $i$에서 $h(\vec{x}) = g_i(\vec{x})$이고, 없으면 $h(\vec{x}) = g_0(\vec{x})$인 $k$자리 함수 $h$는 원시 재귀 함수이다. 특히 $R_1, \dots, R_m$이 쌍마다 서로소이면 $h$는 $R_i$ 위에서 $g_i$이고, 어느 $R_i$에도 들지 않는 곳에서 $g_0$이다.
6. (그래프) $f$가 $k$자리 원시 재귀 함수이면 $f(\vec{x}) = y$인 $\langle \vec{x}, y \rangle$ 전체, 곧 $f$의 **그래프**는 원시 재귀인 $(k+1)$자리 관계이다.
:::

:::english
$k$-place functions, $\vec{x}$ and its notation, $\operatorname{Comp}_n$, $\operatorname{Proj}^k_i$ and primitive recursive functions are as in "primitive recursive function", and $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$ and $\max$ are as in "addition, multiplication, powers and truncated subtraction are primitive recursive". $c_S$ is as in (5) of "number of functions and number of subsets".

**$k$-place relations.** For an integer $k \ge 0$, a subset of $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$, that is, of the set of all strings of length $k$ over $\mathbb{Z}_{\ge 0}$, is called a **$k$-place relation**. Whenever we speak of a relation, its number of places $k$ is fixed along with it. We also write $R(\vec{x})$ for $\vec{x} \in R$ and say "$R(\vec{x})$ holds".

**Characteristic functions.** The **characteristic function** $\chi_R$ of a $k$-place relation $R$ is the $k$-place function with $\chi_R(\vec{x}) = 1$ if $R(\vec{x})$ and $\chi_R(\vec{x}) = 0$ otherwise. It is the same set as $c_R : A \to \{0, 1\}$ with $A = (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$. A $k$-place relation $R$ is **primitive recursive** if $\chi_R$ is a primitive recursive function.

The following hold. Below, $R$ and $S$ are $k$-place relations.

1. (Equality and order) The set of all $\langle x, y \rangle$ with $x = y$, the set of all $\langle x, y \rangle$ with $x < y$, and the set of all $\langle x, y \rangle$ with $x \le y$ are primitive recursive $2$-place relations.
2. (Boolean operations) If $R$ and $S$ are primitive recursive, then the complement $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}} - R$, the intersection $R \cap S$ and the union $R \cup S$ are primitive recursive $k$-place relations. Their characteristic functions are $1 \mathbin{\dot{-}} \chi_R(\vec{x})$, $\chi_R(\vec{x}) \cdot \chi_S(\vec{x})$ and $\max(\chi_R(\vec{x}), \chi_S(\vec{x}))$, respectively.
3. (Substituting functions) If $R$ is a primitive recursive $k$-place relation and $g_1, \dots, g_k$ are $n$-place primitive recursive functions, then the set of all $\vec{x}$ of length $n$ with $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$ is a primitive recursive $n$-place relation, whose characteristic function is $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$. In particular, as in (7) of "primitive recursive function", permuting, repeating or adding arguments yields primitive recursive relations.
4. (Bounded quantification) If $R$ is a primitive recursive $(k+1)$-place relation, the following are primitive recursive $(k+1)$-place relations.
   - (i) The set of all $\langle \vec{x}, y \rangle$ such that $R(\vec{x}, z)$ for every $z < y$, written $\forall z < y\, R(\vec{x}, z)$.
   - (ii) The set of all $\langle \vec{x}, y \rangle$ such that $R(\vec{x}, z)$ for some $z < y$, written $\exists z < y\, R(\vec{x}, z)$.
   - (iii) The relations obtained from (i) and (ii) by replacing $z < y$ with $z \le y$, written $\forall z \le y\, R(\vec{x}, z)$ and $\exists z \le y\, R(\vec{x}, z)$. $\forall z \le y\, R(\vec{x}, z)$ means the same as $\forall z < y + 1\, R(\vec{x}, z)$, and likewise for $\exists$.

   For $y = 0$, $\forall z < 0\, R(\vec{x}, z)$ holds and $\exists z < 0\, R(\vec{x}, z)$ does not. Moreover, if $b$ is a $k$-place primitive recursive function, the set of all $\vec{x}$ of length $k$ for which $\forall z < b(\vec{x})\, R(\vec{x}, z)$, $\exists z < b(\vec{x})\, R(\vec{x}, z)$, or their $\le$ forms hold, is a primitive recursive $k$-place relation.
5. (Definition by cases) Let $m \ge 1$, let $R_1, \dots, R_m$ be primitive recursive $k$-place relations and $g_0, g_1, \dots, g_m$ $k$-place primitive recursive functions. The $k$-place function $h$ such that, for each $\vec{x}$ of length $k$, $h(\vec{x}) = g_i(\vec{x})$ for the least $i$ with $R_i(\vec{x})$ if there is such an $i$, and $h(\vec{x}) = g_0(\vec{x})$ otherwise, is primitive recursive. In particular, if $R_1, \dots, R_m$ are pairwise disjoint, $h$ equals $g_i$ on $R_i$ and $g_0$ outside all the $R_i$.
6. (Graphs) If $f$ is a $k$-place primitive recursive function, the set of all $\langle \vec{x}, y \rangle$ with $f(\vec{x}) = y$, the **graph** of $f$, is a primitive recursive $(k+1)$-place relation.
:::

## 직관

관계는 "예/아니오"로 답하는 질문입니다. "$x$와 $y$가 같은가?", "$x$는 $y$보다 작은가?" 같은 질문을, 예이면 $1$, 아니오이면 $0$을 내는 함수로 바꾼 것이 특성함수입니다. 질문에 답하는 절차가 원시 재귀 함수로 적히면 원시 재귀 관계입니다. 비유와 다른 점은 관계가 질문이 아니라 "예"인 인자 전체의 집합이라는 것이고, 그래서 같은 집합을 주는 두 질문은 같은 관계입니다.

"그리고"는 곱, "아니다"는 $1$에서 빼기, "또는"은 큰 쪽을 고르기가 됩니다. "$y$보다 작은 어떤 $z$가 있는가?"는 $z = 0, 1, \dots, y - 1$을 차례로 보면 끝나는 질문이어서 원시 재귀로 답할 수 있습니다(4). 범위에 끝이 없는 "어떤 $z$가 있는가?"는 이 방법으로 답할 수 없고, 이 강의의 뒤쪽에서 다시 문제가 됩니다. $y = 0$이면 살펴볼 $z$가 하나도 없으므로 "모든"은 참, "어떤"은 거짓입니다.

## 성질의 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF"로, [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]를 "BPR"로 줄여 그 번호를 인용한다. 원시 재귀 함수의 합성은 PRF의 (4)에 의해 원시 재귀 함수이다. 특성함수의 값은 $0$이나 $1$이므로 다음을 쓴다: $0$ 또는 $1$인 $a$, $b$에서 $1 \mathbin{\dot{-}} a$는 $a = 0$일 때만 $1$이고, $ab$와 $\max(a, b)$는 각각 둘 다 $1$일 때만, 하나라도 $1$일 때만 $1$이다(네 경우를 계산한 것). 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1)으로 다룬다.

**(1)** BPR의 (2), (5), (6)과 (1)의 $\operatorname{Const}^2_1$로 세 함수 $1 \mathbin{\dot{-}} |x - y|$, $1 \mathbin{\dot{-}} ((x + 1) \mathbin{\dot{-}} y)$, $1 \mathbin{\dot{-}} (x \mathbin{\dot{-}} y)$는 원시 재귀 함수이다. 이것이 차례로 세 관계의 특성함수임을 보인다. BPR의 (5)의 마지막 문장에 의해 $a \mathbin{\dot{-}} b = 0$인 것은 정확히 $a \le b$일 때이다. 그래서 $1 \mathbin{\dot{-}} |x - y| = 1$인 것은 $|x - y| \le 0$, 곧 $x = y$일 때이다. $1 \mathbin{\dot{-}} ((x + 1) \mathbin{\dot{-}} y) = 1$인 것은 $(x + 1) \mathbin{\dot{-}} y = 0$, 곧 $x + 1 \le y$일 때이고, (Z1)과 (Z7)에 의해 이것은 $x < y$와 같다. $1 \mathbin{\dot{-}} (x \mathbin{\dot{-}} y) = 1$인 것은 $x \le y$일 때이다. 세 함수의 값은 $1 \mathbin{\dot{-}} t$ 꼴이므로 $0$이나 $1$이다.

**(2)** 위의 $0$, $1$ 계산에 의해 세 식은 각각 $R$의 여집합, $R \cap S$, $R \cup S$의 특성함수이고, $\operatorname{Comp}_k(\mathbin{\dot{-}}, \operatorname{Const}^k_1, \chi_R)$, $\operatorname{Comp}_k(\operatorname{mult}, \chi_R, \chi_S)$, $\operatorname{Comp}_k(\max, \chi_R, \chi_S)$이므로 원시 재귀 함수이다.

**(3)** $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$의 $\vec{x}$에서의 값은 $\chi_R(g_1(\vec{x}), \dots, g_k(\vec{x}))$이므로, $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$이면 $1$이고 아니면 $0$이다. 둘째 문장은 $g_i$를 사영 $\operatorname{Proj}^n_{a(i)}$로 둔 경우이다($k = 0$이면 $\operatorname{Comp}_n(\chi_R)$).

**(4)** (i) $P$를 (i)의 관계라 하자. $g = \operatorname{Comp}_{k+2}(\operatorname{mult}, \operatorname{Proj}^{k+2}_{k+2}, \chi')$로 둔다. 여기서 $\chi'(\vec{x}, y, t) = \chi_R(\vec{x}, y)$인 $\chi'$은 PRF의 (7)에 의해 원시 재귀 함수이고, $g(\vec{x}, y, t) = t \cdot \chi_R(\vec{x}, y)$이다. $\chi_P$가 $\operatorname{Rec}(\operatorname{Const}^k_1, g)$의 두 등식을 만족함을 보이면 PRF의 (3)에 의해 $\chi_P = \operatorname{Rec}(\operatorname{Const}^k_1, g)$이고 원시 재귀 함수이다. $z < 0$인 수 $z$는 없으므로 $P(\vec{x}, 0)$은 참이고 $\chi_P(\vec{x}, 0) = 1$이다. (Z1)과 (Z5)에 의해 $z < y + 1$인 것은 정확히 $z < y$이거나 $z = y$일 때이므로, $P(\vec{x}, y + 1)$인 것은 정확히 $P(\vec{x}, y)$이고 $R(\vec{x}, y)$일 때이다. 그래서 $\chi_P(\vec{x}, y + 1) = \chi_P(\vec{x}, y) \cdot \chi_R(\vec{x}, y) = g(\vec{x}, y, \chi_P(\vec{x}, y))$이다.

(ii) $R' = (\mathbb{Z}_{\ge 0})^{\{1, \dots, k+1\}} - R$은 (2)에 의해 원시 재귀이고, $\exists z < y\, R(\vec{x}, z)$가 참인 것은 정확히 $\forall z < y\, R'(\vec{x}, z)$가 거짓일 때이다. 그래서 (ii)의 관계는 (i)을 $R'$에 쓴 관계의 여집합이고 (2)에 의해 원시 재귀이다. $y = 0$이면 (i)에서 본 것처럼 $\forall z < 0\, R'(\vec{x}, z)$가 참이므로 $\exists z < 0\, R(\vec{x}, z)$는 거짓이다.

(iii) (Z1)과 (L1)에 의해 정수 $z$, $y$에서 $z \le y$인 것은 정확히 $z < y + 1$일 때이므로 $\forall z \le y\, R(\vec{x}, z)$는 $\forall z < y + 1\, R(\vec{x}, z)$와 같은 뜻이고 $\exists$도 같다. 그래서 (iii)의 관계는 (i), (ii)의 관계에 $g_i = \operatorname{Proj}^{k+1}_i$ ($i \le k$), $g_{k+1} = \operatorname{Comp}_{k+1}(\operatorname{Succ}, \operatorname{Proj}^{k+1}_{k+1})$을 대입한 것이고 (3)에 의해 원시 재귀이다. 함수 상한 $b$의 꼴은 (i)–(iii)의 관계에 $g_i = \operatorname{Proj}^k_i$ ($i \le k$), $g_{k+1} = b$를 대입한 것이므로 (3)에 의해 원시 재귀이다.

**(5)** $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 진술의 $h$를 "$R_1, \dots, R_m$과 $g_0, \dots, g_m$으로 경우를 나눈 함수"라 하자. $m = 1$이면 $h(\vec{x}) = g_1(\vec{x}) \cdot \chi_{R_1}(\vec{x}) + g_0(\vec{x}) \cdot (1 \mathbin{\dot{-}} \chi_{R_1}(\vec{x}))$이다. 실제로 $R_1(\vec{x})$이면 오른쪽은 $g_1(\vec{x}) \cdot 1 + g_0(\vec{x}) \cdot 0$이고, 아니면 $g_1(\vec{x}) \cdot 0 + g_0(\vec{x}) \cdot 1$이다. 오른쪽은 BPR의 (2), (5)와 (1)의 $\operatorname{Const}^k_1$에서 합성으로 얻으므로 원시 재귀 함수이다.

$m$에서 성립한다고 하고 $R_1, \dots, R_{m+1}$, $g_0, \dots, g_{m+1}$이 주어졌다고 하자. 귀납 가정에 의해 $R_2, \dots, R_{m+1}$과 $g_0, g_2, \dots, g_{m+1}$로 경우를 나눈 함수 $h'$은 원시 재귀 함수이고, $m = 1$의 경우에 의해 $R_1$과 $g_0' = h'$, $g_1$로 경우를 나눈 함수 $h''$도 원시 재귀 함수이다. $h'' = h$임을 보인다. $R_1(\vec{x})$이면 가장 작은 $i$는 $1$이므로 $h(\vec{x}) = g_1(\vec{x}) = h''(\vec{x})$이다. 아니면 $h''(\vec{x}) = h'(\vec{x})$이고, $R_i(\vec{x})$인 $i$의 가장 작은 것은 $2$ 이상이므로 $h'$이 고르는 함수와 $h$가 고르는 함수가 같다(그런 $i$가 없으면 둘 다 $g_0$). PRF의 (1)에 의해 $h = h''$이다.

서로소인 경우: $R_i(\vec{x})$이면 $j \ne i$에서 $R_j(\vec{x})$가 거짓이므로 $R_j(\vec{x})$인 가장 작은 $j$는 $i$이다.

**(6)** $f$의 그래프는 (1)의 같음 관계에 $g_1(\vec{x}, y) = f(\vec{x})$, $g_2(\vec{x}, y) = y$를 대입한 것이다. $g_1 = \operatorname{Comp}_{k+1}(f, \operatorname{Proj}^{k+1}_1, \dots, \operatorname{Proj}^{k+1}_k)$, $g_2 = \operatorname{Proj}^{k+1}_{k+1}$은 원시 재귀 함수이므로 (3)에 의해 원시 재귀 관계이다($k = 0$이면 $g_1 = \operatorname{Comp}_1(f)$).
:::

## 예시와 반례

:::example[$x = 0$인지 가리는 관계]
$x = 0$인 $\langle x \rangle$ 전체인 $1$자리 관계 $Z$의 특성함수는 $\chi_Z(x) = 1 \mathbin{\dot{-}} x$입니다. $1 \mathbin{\dot{-}} 0 = 1$이고, $x \ge 1$이면 $1 \le x$이므로 $1 \mathbin{\dot{-}} x = 0$이기 때문입니다. $1 \mathbin{\dot{-}} x$는 $\operatorname{Comp}_1(\mathbin{\dot{-}}, \operatorname{Const}^1_1, \operatorname{Proj}^1_1)$이므로 $Z$는 원시 재귀 관계입니다. 같은 관계를 (1)의 같음 관계에 $x$와 상수 $0$을 대입한 것으로 보아도 (3)에 의해 원시 재귀입니다.
:::

:::example[홀수인 수의 집합]
$O = \{\langle x \rangle : \exists z \le x\, (2z + 1 = x)\}$는 원시 재귀인 $1$자리 관계입니다. $2z + 1 = x$인 $\langle x, z \rangle$ 전체는 (1)의 같음 관계에 원시 재귀 함수 $2z + 1$과 $x$를 대입한 것이므로 (3)에 의해 원시 재귀이고, (4)의 함수 상한 꼴을 $b(x) = x$로 쓰면 $O$가 원시 재귀입니다. $O$는 홀수인 수 전체입니다. $x = 2z + 1$이면 $z \le 2z + 1 = x$이므로 상한 $x$ 안에서 $z$가 찾아지기 때문입니다. 예를 들어 $7 \in O$($z = 3$)이고 $0 \notin O$, $6 \notin O$입니다.
:::

:::counterexample[$y = 0$에서의 유계 한정]
$R$을 모든 $\langle x, z \rangle$에서 참인 $2$자리 관계라 해도 $\exists z < 0\, R(x, z)$는 거짓입니다. $z < 0$인 수가 없으므로 "그런 $z$가 있다"가 거짓이기 때문입니다. 반대로 $R = \emptyset$($2$자리)이어도 $\forall z < 0\, R(x, z)$는 참입니다. 그래서 "모든 $z < y$에서"가 "어떤 $z < y$에서"를 함의한다는 것은 $y \ge 1$일 때만 맞습니다.
:::

## 확인 질문

:::check[$R \cap S$의 특성함수로 $\chi_R \cdot \chi_S$ 대신 $\min(\chi_R, \chi_S)$를 써도 되는가?]
됩니다. 두 값이 $0$이나 $1$이므로 $\min(a, b)$는 둘 다 $1$일 때만 $1$이고 그 밖에서는 $0$이어서 $ab$와 같은 값입니다. $\min$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (6)에 의해 원시 재귀 함수이므로 이렇게 써도 원시 재귀임을 보일 수 있습니다.
:::

:::check[$\forall z < x\, \lnot(z \cdot z = x)$가 참인 $x$ 가운데 $0$, $1$, $4$는 어느 것인가?]
$0$과 $1$입니다. $x = 0$이면 $z < 0$인 $z$가 없으므로 참입니다. $x = 1$이면 $z = 0$뿐이고 $0 \cdot 0 = 0 \ne 1$이므로 참입니다. $x = 4$이면 $z = 2 < 4$에서 $2 \cdot 2 = 4$이므로 거짓입니다. $0$과 $1$은 제곱수인데도 참이 되는 것은 상한이 $z < x$라서 $z = x$를 보지 않기 때문입니다.
:::
