---
title: 유계 최소화
title_en: Bounded Minimization
aliases: [유계 μ 연산자, 가장 작은 증인, bounded minimization, bounded mu operator, bounded search]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 관계 R 과 상한 y 에 대해, R 을 만족하는 y 보다 작은 가장 작은 수를 내고 그런 수가 없으면 y 를 내는 함수를 유계 최소화라 한다. R 이 원시 재귀 관계이면 유계 최소화는 원시 재귀 함수이고, 상한을 원시 재귀 함수로 바꾸어도 같으며, 늘 상한 안에 증인이 있으면 가장 작은 증인을 내는 함수가 원시 재귀이다.
requires: [primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, well-ordering-principle, prime-number, function]
sources:
  - ref: open-logic-project-text
    loc: "Bounded Minimization 절, explain 과 Proposition, 그 증명과 Problem, content/computability/recursive-functions/bounded-minimization.tex:12–69"
    checked: original
    note: "출처는 R(x⃗, z) 를 만족하는 z < y 가운데 가장 작은 것을, 없으면 y 를 내는 함수 m_R(x⃗, y) 를 min_{z<y} R(x⃗, z) 로 쓰고(27–35행), 증명에서 m_R(x⃗, 0) = 0 과 세 경우로 나눈 재귀를 적는다(37–59행). 이 항목은 같은 함수를 μz<y[R(x⃗, z)] 로 쓰고, 재귀의 세 경우를 primitive-recursive-relation 의 경우 나누기 (5)로 원시 재귀 함수 g 하나에 담아 원시 재귀의 유일성으로 증명했다. 출처는 셋째 경우를 m_R(z⃗, y+1) = y+1 로 적는데(48행) x⃗ 여야 한다. 출처의 둘째 줄 재귀 조건은 'm_R(x⃗, y) ≠ y' 이고(55행) 이 항목은 'm_R(x⃗, y) < y' 를 쓴다. (1)에 의해 m_R(x⃗, y) ≤ y 이므로 두 조건은 같다. 출처는 '∃z<y R(x⃗, z) 인 것은 정확히 m_R(x⃗, y) ≠ y 일 때'를 증명 끝에 적기만 한다(60–61행). (1)이 그것을 증명한 것이다. 출처의 Problem(64–69행)은 증인이 없을 때 0 을 내는 m′_R 을 정의하라는 것이다. 이 항목의 확인 질문 '증인이 없을 때 $y$ 대신 $0$을 내게 하려면?'은 같은 함수를 묻는다. ≤ 꼴과 함수 상한 b(x⃗) 의 꼴 (3), (4), 증인이 늘 있을 때의 (5)는 출처가 primes.tex 의 nextPrime 정의(57–60행, 상한 x! + 1)에서 쓰는 꼴을 진술로 올린 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오식 지적을 원문으로 대조, 경계 경우 확인"
updated: 2026-12-17
---

:::statement
$k$자리 관계, $R(\vec{x})$, 원시 재귀 관계, $\forall z < y$, $\exists z < y$는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $k$자리 함수, 원시 재귀 함수, $\operatorname{Rec}$, $\operatorname{Const}^k_c$는 [[primitive-recursive-function|원시 재귀 함수]]와 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. 아래에서 $R$은 $(k+1)$자리 관계이고 $\vec{x}$는 길이 $k$인 기호열, $y \in \mathbb{Z}_{\ge 0}$이다.

**유계 최소화.** $z < y$이고 $R(\vec{x}, z)$인 수 $z$가 있으면 그런 $z$ 가운데 가장 작은 것을, 없으면 $y$를
$$
\mu z < y\, [R(\vec{x}, z)]
$$
로 쓴다. 가장 작은 것은 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 있다($0$ 이상인 정수의 집합은 $0$으로 아래로 유계이다). $\langle \vec{x}, y \rangle$에서 값이 $\mu z < y\, [R(\vec{x}, z)]$인 $(k+1)$자리 함수를 $R$의 **유계 최소화**(bounded minimization)라 한다. 최소화하는 변수 $z$는 $R$의 마지막 자리에 있고, 상한 $y$는 이 함수의 마지막 자리에 있다. 또
$$
\begin{aligned}
&\mu z \le y\, [R(\vec{x}, z)] \\
&\quad = \mu z < y + 1\, [R(\vec{x}, z)]
\end{aligned}
$$
로 쓴다. 이것은 $z \le y$이고 $R(\vec{x}, z)$인 가장 작은 $z$이고, 그런 $z$가 없으면 $y + 1$이다.

다음이 성립한다. $m = \mu z < y\, [R(\vec{x}, z)]$로 둔다.

1. (가장 작은 증인) $0 \le m \le y$이다. $m < y$인 것은 정확히 $\exists z < y\, R(\vec{x}, z)$일 때이고, 그때 $R(\vec{x}, m)$이며 $z < m$인 어떤 $z$에서도 $R(\vec{x}, z)$가 아니다. $m = y$인 것은 정확히 $z < y$인 어떤 $z$에서도 $R(\vec{x}, z)$가 아닐 때이다. $z < y$이고 $R(\vec{x}, z)$이면 $m \le z$이다.
2. (원시 재귀성) $R$이 원시 재귀 관계이면 $R$의 유계 최소화는 원시 재귀 함수이다.
3. ($\le$ 꼴) $R$이 원시 재귀 관계이면 $\langle \vec{x}, y \rangle$에서 값이 $\mu z \le y\, [R(\vec{x}, z)]$인 $(k+1)$자리 함수는 원시 재귀 함수이다.
4. (함수 상한) $R$이 원시 재귀 관계이고 $b$가 $k$자리 원시 재귀 함수이면 $\vec{x}$에서 값이 $\mu z < b(\vec{x})\, [R(\vec{x}, z)]$인 $k$자리 함수와 $\mu z \le b(\vec{x})\, [R(\vec{x}, z)]$인 $k$자리 함수는 원시 재귀 함수이다.
5. (증인이 늘 있을 때) $R$이 원시 재귀 관계이고 $b$가 $k$자리 원시 재귀 함수이며, 길이 $k$인 모든 $\vec{x}$에서 $z \le b(\vec{x})$이고 $R(\vec{x}, z)$인 $z$가 있다고 하자. 그러면 $\vec{x}$에서 값이 "$R(\vec{x}, z)$인 가장 작은 수 $z$"인 $k$자리 함수는 $\mu z \le b(\vec{x})\, [R(\vec{x}, z)]$와 같고, 원시 재귀 함수이다.
:::

:::english
$k$-place relations, $R(\vec{x})$, primitive recursive relations, $\forall z < y$ and $\exists z < y$ are as in "primitive recursive relation", and $k$-place functions, primitive recursive functions, $\operatorname{Rec}$ and $\operatorname{Const}^k_c$ are as in "primitive recursive function" and "addition, multiplication, powers and truncated subtraction are primitive recursive". Below, $R$ is a $(k+1)$-place relation, $\vec{x}$ is a string of length $k$, and $y \in \mathbb{Z}_{\ge 0}$.

**Bounded minimization.** If there is a number $z$ with $z < y$ and $R(\vec{x}, z)$, the least such $z$ is denoted $\mu z < y\, [R(\vec{x}, z)]$; otherwise $\mu z < y\, [R(\vec{x}, z)]$ is $y$. The least one exists by (3) of "well-ordering principle" (a set of integers $\ge 0$ is bounded below by $0$). The $(k+1)$-place function with value $\mu z < y\, [R(\vec{x}, z)]$ at $\langle \vec{x}, y \rangle$ is called the **bounded minimization** of $R$. The minimized variable $z$ is in the last place of $R$, and the bound $y$ is in the last place of this function. We also write $\mu z \le y\, [R(\vec{x}, z)] = \mu z < y + 1\, [R(\vec{x}, z)]$; it is the least $z \le y$ with $R(\vec{x}, z)$, and $y + 1$ if there is none.

The following hold. Let $m = \mu z < y\, [R(\vec{x}, z)]$.

1. (Least witness) $0 \le m \le y$. We have $m < y$ exactly when $\exists z < y\, R(\vec{x}, z)$, and then $R(\vec{x}, m)$ holds and $R(\vec{x}, z)$ fails for every $z < m$. We have $m = y$ exactly when $R(\vec{x}, z)$ fails for every $z < y$. If $z < y$ and $R(\vec{x}, z)$, then $m \le z$.
2. (Primitive recursiveness) If $R$ is primitive recursive, its bounded minimization is a primitive recursive function.
3. (The $\le$ form) If $R$ is primitive recursive, the $(k+1)$-place function with value $\mu z \le y\, [R(\vec{x}, z)]$ at $\langle \vec{x}, y \rangle$ is primitive recursive.
4. (Function bounds) If $R$ is primitive recursive and $b$ is a $k$-place primitive recursive function, the $k$-place functions with values $\mu z < b(\vec{x})\, [R(\vec{x}, z)]$ and $\mu z \le b(\vec{x})\, [R(\vec{x}, z)]$ at $\vec{x}$ are primitive recursive.
5. (When a witness always exists) Let $R$ be primitive recursive and $b$ a $k$-place primitive recursive function, and suppose that for every $\vec{x}$ of length $k$ there is $z \le b(\vec{x})$ with $R(\vec{x}, z)$. Then the $k$-place function whose value at $\vec{x}$ is "the least number $z$ with $R(\vec{x}, z)$" equals $\mu z \le b(\vec{x})\, [R(\vec{x}, z)]$ and is primitive recursive.
:::

## 직관

서랍이 $y$개 있고 $0$번부터 차례로 열어 보며 물건 $R$이 든 첫 서랍의 번호를 적는다고 합시다. 끝까지 없으면 "없다"는 표시로 $y$를 적습니다. 이것이 유계 최소화입니다. 비유와 맞는 곳은 열어 볼 서랍의 수가 처음부터 $y$개로 정해져 있다는 것이고, 그래서 이 탐색은 반드시 끝납니다. 다른 곳은 "없다"는 표시가 따로 있지 않고 $y$라는 수 자체여서, 값이 $y$이면 증인이 없다는 뜻으로 읽어야 한다는 것입니다((1)).

원시 재귀로 쓰려면 상한을 $y$에서 $y + 1$로 늘릴 때 값이 어떻게 바뀌는지만 보면 됩니다. 이미 증인을 찾았으면 그대로이고, 못 찾았는데 $y$번 서랍에 있으면 $y$, 거기도 없으면 새 상한 $y + 1$입니다. 상한 없이 "가장 작은 증인"을 찾는 일은 증인이 없으면 끝나지 않을 수 있어 원시 재귀의 틀에 들지 않습니다. 증인이 일정한 상한 안에 늘 있다는 것을 미리 알면 (5)처럼 원시 재귀가 됩니다.

## 성질의 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR"로 줄여 번호를 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1), (L2)로 다룬다.

**(1)** $W = \{z \in \mathbb{Z}_{\ge 0} : z < y,\ R(\vec{x}, z)\}$로 두자. $W \ne \emptyset$이면 $m$은 $W$의 최소 원소이므로 $m \in W$, 곧 $0 \le m < y$이고 $R(\vec{x}, m)$이며, $z < m$인 $z$가 $W$에 있으면 최소 원소라는 것과 (L1)에 어긋나므로 $z < m$인 어떤 $z$에서도 $R(\vec{x}, z)$가 아니다. $z < y$이고 $R(\vec{x}, z)$이면 $z \in W$이므로 $m \le z$이다. $W = \emptyset$이면 $m = y$이다. 따라서 늘 $0 \le m \le y$이다. $\exists z < y\, R(\vec{x}, z)$인 것은 정확히 $W \ne \emptyset$일 때이고, 그때 $m < y$이며 아닐 때 $m = y$이다. (Z5)에 의해 $m < y$와 $m = y$는 함께 성립하지 않으므로 "정확히"의 두 문장이 나온다.

**(2)** $h$를 $R$의 유계 최소화라 하자. $(k+2)$자리 관계 $R_1 = \{\langle \vec{x}, y, t \rangle : t < y\}$, $R_2 = \{\langle \vec{x}, y, t \rangle : R(\vec{x}, y)\}$는 PRR의 (1), (3)에 의해 원시 재귀이다(인자를 고른 것). PRR의 (5)에 의해
$$
\begin{aligned}
&g(\vec{x}, y, t) \\
&\quad = \begin{cases}
t & (t < y) \\
y & (t \ge y,\ R(\vec{x}, y)) \\
y + 1 & (\text{그 밖})
\end{cases}
\end{aligned}
$$
인 $(k+2)$자리 함수 $g$는 원시 재귀 함수이다($g_1 = \operatorname{Proj}^{k+2}_{k+2}$, $g_2 = \operatorname{Proj}^{k+2}_{k+1}$, $g_0(\vec{x}, y, t) = y + 1$). $h$가 $\operatorname{Rec}(\operatorname{Const}^k_0, g)$의 두 등식을 만족함을 보이면 PRF의 (3)에 의해 $h = \operatorname{Rec}(\operatorname{Const}^k_0, g)$이고 PRF의 (4)에 의해 원시 재귀 함수이다.

$z < 0$인 수가 없으므로 $h(\vec{x}, 0) = 0$이다. $t = h(\vec{x}, y)$로 두면 (1)에 의해 $t \le y$이다. (Z1)과 (Z5)에 의해 $z < y + 1$인 것은 정확히 $z < y$이거나 $z = y$일 때이다.
- $t < y$이면 (1)에 의해 $R(\vec{x}, t)$이고 $z < t$에서는 $R(\vec{x}, z)$가 아니다. $t < y + 1$이므로 $t$는 $z < y + 1$인 증인 가운데 가장 작은 것이고, $h(\vec{x}, y + 1) = t = g(\vec{x}, y, t)$이다.
- $t = y$이고 $R(\vec{x}, y)$이면, (1)에 의해 $z < y$인 증인이 없으므로 $z < y + 1$인 증인 가운데 가장 작은 것은 $y$이고 $h(\vec{x}, y + 1) = y = g(\vec{x}, y, t)$이다.
- $t = y$이고 $R(\vec{x}, y)$가 아니면, $z < y + 1$인 증인이 없으므로 $h(\vec{x}, y + 1) = y + 1 = g(\vec{x}, y, t)$이다.

$t \le y$이므로 (Z5)에 의해 세 경우가 전부이고, 둘째와 셋째 경우에는 $t \ge y$이다.

**(3)** 이 함수는 (2)의 $h$에 $\vec{x}$와 $y + 1$을 대입한 $\operatorname{Comp}_{k+1}(h, \operatorname{Proj}^{k+1}_1, \dots, \operatorname{Proj}^{k+1}_k, s)$이다. 여기서 $s = \operatorname{Comp}_{k+1}(\operatorname{Succ}, \operatorname{Proj}^{k+1}_{k+1})$이다. PRF의 (4)에 의해 원시 재귀 함수이다.

**(4)** 두 함수는 (2)의 $h$와 (3)의 함수에 $\vec{x}$와 $b(\vec{x})$를 대입한 $\operatorname{Comp}_k(h, \operatorname{Proj}^k_1, \dots, \operatorname{Proj}^k_k, b)$ 꼴이므로 원시 재귀 함수이다.

**(5)** 가정에 의해 $R(\vec{x}, z)$인 $z$ 전체는 공집합이 아니고 $0$으로 아래로 유계이므로 정렬 원리의 (3)에 의해 가장 작은 것 $z_0$이 있다. 가정의 $z$에서 $z_0 \le z \le b(\vec{x})$이므로 $z_0 < b(\vec{x}) + 1$이고, $z_0$은 $z < b(\vec{x}) + 1$이고 $R(\vec{x}, z)$인 $z$ 가운데 가장 작은 것이기도 하다. 그래서 $z_0 = \mu z \le b(\vec{x})\, [R(\vec{x}, z)]$이고, PRF의 (1)에 의해 두 $k$자리 함수는 같으며 (4)에 의해 원시 재귀 함수이다.
:::

## 예시와 반례

:::example[제곱이 $x$를 넘는 가장 작은 수]
$R(x, z)$를 $x < z \cdot z$로 두면 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 원시 재귀인 $2$자리 관계이고, $z = x + 1$에서 $x < (x + 1)^2$이므로 증인이 늘 $x + 1$ 이하에 있습니다. (5)에 의해 $x < z \cdot z$인 가장 작은 $z$, 곧 $\mu z \le x + 1\, [x < z \cdot z]$는 원시 재귀 함수입니다. 값은 $x = 0$이면 $1$, $x = 3$이면 $2$($4 > 3$), $x = 4$이면 $3$($4 \not> 4$, $9 > 4$)입니다. 여기서 $1$을 빼면 $z \cdot z \le x$인 가장 큰 $z$, 곧 $\sqrt{x}$보다 크지 않은 가장 큰 정수가 됩니다.
:::

:::counterexample[상한 3과 증인 3]
$R(z)$를 $z = 3$으로 두면($k = 0$, $1$자리 관계) $\mu z < 3\, [z = 3] = 3$이고 $\mu z < 4\, [z = 3] = 3$입니다. 앞의 것은 "증인이 없다"는 뜻의 상한 $3$이고 뒤의 것은 진짜 증인 $3$입니다. 값만 보고 증인이 있는지 판단하려면 (1)처럼 값을 상한 $y$와 비교해야 하고, $\mu z \le y$ 꼴이면 상한 $y + 1$과 비교해야 합니다.
:::

## 확인 질문

:::check[증인이 없을 때 $y$ 대신 $0$을 내게 하려면?]
$\exists z < y\, R(\vec{x}, z)$일 때 $\mu z < y\, [R(\vec{x}, z)]$, 아니면 $0$인 함수를 경우 나누기로 정하면 됩니다. 관계 $\exists z < y\, R(\vec{x}, z)$는 [[primitive-recursive-relation|원시 재귀 관계]]의 (4)에 의해 원시 재귀이므로, 그 (5)에 의해 이 함수는 원시 재귀 함수입니다. 다만 이 함수에서는 값 $0$이 "증인 $0$"인지 "증인 없음"인지 구별되지 않습니다.
:::

:::check[$\mu z < 0\, [R(\vec{x}, z)]$와 $\mu z \le 0\, [R(\vec{x}, z)]$는 각각 무엇인가?]
앞의 것은 $R$이 무엇이든 $0$입니다($z < 0$인 수가 없으므로 상한 $0$). 뒤의 것은 $R(\vec{x}, 0)$이면 $0$, 아니면 상한 $0 + 1 = 1$입니다.
:::
