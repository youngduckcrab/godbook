---
written_by: Claude
status: reviewed
sources: []
added: 2026-11-28
---

:::exercise[부호에 따라 세 점으로 보내는 함수가 정하는 위상]
$Y = \{-1, 0, 1\}$이라 하고, 함수 $f : \mathbb{R} \to Y$를
$$
f(x) = \begin{cases} -1 & (x < 0) \\ 0 & (x = 0) \\ 1 & (0 < x) \end{cases}
$$
로 정한다. $\mathbb{R}$에는 보통 위상을 주고, $\mathcal{T}_f$는 $f$가 $Y$에 정하는 위상이다.

1. $\mathcal{T}_f$의 원소를 모두 구하라.
2. $(Y, \mathcal{T}_f)$에서 한 점 집합 $\{-1\}$, $\{0\}$, $\{1\}$ 가운데 닫힌집합인 것을 모두 구하라.
3. $f : \mathbb{R} \to (Y, \mathcal{T}_f)$는 열린 사상이지만 닫힌 사상이 아님을 보여라.
:::

:::solution
$\mathcal{T}_f$와 몫위상은 [[quotient-topology|몫위상]]의 것이고, 열린 사상과 닫힌 사상은 [[homeomorphism|위상동형사상]]의 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (i)과 (iii)에 의해 모든 실수 $x$는 $x < 0$, $x = 0$, $0 < x$ 가운데 정확히 하나를 만족하므로, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $f$는 함수이다. [[standard-topology-on-reals|실수의 보통 위상]]의 (5)에 의해 $\mathbb{R}$의 부분집합이 보통 위상에서 열려 있는 것은 정확히 보통 거리에서 열려 있을 때이므로, 아래에서 둘을 구별하지 않는다. $N = \{x \in \mathbb{R} : x < 0\}$, $P = \{x \in \mathbb{R} : 0 < x\}$로 쓴다.

**1.** $f$의 정의에 의해 $f^{-1}(\{-1\}) = N$, $f^{-1}(\{0\}) = \{0\}$, $f^{-1}(\{1\}) = P$이고, $V \subseteq Y$의 역상은 $V$의 점들 위의 역상의 합집합이다([[preimage-and-set-operations|역상과 집합의 연산]]의 (1)의 (iv)). $Y$의 부분집합 여덟 개를 차례로 따진다.

- 역상과 집합의 연산 항목의 (7)에 의해 $f^{-1}(\emptyset) = \emptyset$이고 $f^{-1}(Y) = \mathbb{R}$이며, [[topological-space|위상공간]]의 조건 (i)에 의해 둘 다 열려 있다.
- $f^{-1}(\{-1\}) = N$과 $f^{-1}(\{1\}) = P$는 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)에 의해 열려 있고, $f^{-1}(\{-1, 1\}) = N \cup P$는 위상공간 항목의 (1)에 의해 열려 있다.
- $f^{-1}(\{-1, 0\}) = \{x \in \mathbb{R} : x \le 0\}$과 $f^{-1}(\{0, 1\}) = \{x \in \mathbb{R} : 0 \le x\}$는 실수의 열린집합과 닫힌집합 항목의 (4)에 의해 열려 있지 않다.
- $f^{-1}(\{0\}) = \{0\}$은 열려 있지 않다. 열려 있다면 [[open-set-in-metric-space|거리공간의 열린집합]]의 정의에 의해 $B(0, r) \subseteq \{0\}$인 실수 $r > 0$이 있는데, 순서의 성질 (8)에 의해 $0 < r/2 < r$이므로 $|r/2 - 0| = r/2 < r$이고 $r/2 \in B(0, r)$이다. $r/2 \ne 0$이므로 어긋난다.

$\mathcal{T}_f$의 정의에 의해
$$
\mathcal{T}_f = \bigl\{\emptyset, \{-1\}, \{1\}, \{-1, 1\}, Y\bigr\}
$$
이다.

**2.** [[closed-set|닫힌집합]]의 정의에 의해 $\{y\}$가 닫힌집합인 것은 정확히 $Y - \{y\} \in \mathcal{T}_f$일 때이다. $Y - \{0\} = \{-1, 1\} \in \mathcal{T}_f$이므로 $\{0\}$은 닫힌집합이다. $Y - \{-1\} = \{0, 1\}$과 $Y - \{1\} = \{-1, 0\}$은 1에 의해 $\mathcal{T}_f$의 원소가 아니므로 $\{-1\}$과 $\{1\}$은 닫힌집합이 아니다. 닫힌 한 점 집합은 $\{0\}$ 하나뿐이다.

**3.** *열린 사상이다.* $U$가 $\mathbb{R}$의 열린집합이라 하자.

- $0 \in U$이면 $B(0, r) \subseteq U$인 $r > 0$이 있다. 1에서처럼 $r/2 \in B(0, r)$이고, 같은 방법으로 $-r/2 \in B(0, r)$이다. 순서의 성질 (3)의 (ii)에 의해 $-r/2 < 0$이므로 $f(-r/2) = -1$, $f(0) = 0$, $f(r/2) = 1$이고, $f(U) = Y \in \mathcal{T}_f$이다.
- $0 \notin U$이면 $U$의 점에서 $f$의 값은 $-1$이나 $1$이므로 $f(U) \subseteq \{-1, 1\}$이다. $\{-1, 1\}$의 부분집합 $\emptyset$, $\{-1\}$, $\{1\}$, $\{-1, 1\}$은 모두 $\mathcal{T}_f$의 원소이므로 $f(U) \in \mathcal{T}_f$이다.

따라서 $f$는 열린 사상이다.

*닫힌 사상이 아니다.* $\{1\}$은 실수의 열린집합과 닫힌집합 항목의 (2)와 닫힌집합 항목의 (6)에 의해 $\mathbb{R}$의 닫힌집합이고, $f(\{1\}) = \{1\}$은 2에 의해 $(Y, \mathcal{T}_f)$의 닫힌집합이 아니다.

$f$는 전사이므로 [[quotient-map|몫사상]]의 (3)에 의해 $f : \mathbb{R} \to (Y, \mathcal{T}_f)$는 몫사상이다. 이것은 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (1)과도 맞는다.
:::

:::exercise[포화된 집합의 여집합, 합집합, 교집합]
$(X, \mathcal{T}_X)$가 위상공간이고 $Y$가 집합이며 $q : X \to Y$가 함수이다. 포화된 집합은 $q$에 대한 것이다.

1. $U \subseteq X$가 포화된 집합이면 $X - U$도 포화된 집합임을 보여라.
2. $\mathcal{U}$가 $X$의 집합족이고 그 원소가 모두 포화된 집합이면, $\bigcup \mathcal{U}$와 ($X$의 집합족으로 본) $\bigcap \mathcal{U}$도 포화된 집합임을 보여라.
3. $U \subseteq X$가 포화된 집합이고 $W \subseteq X$이면 $q(U \cap W) = q(U) \cap q(W)$임을 보여라.
4. 3에서 $U$가 포화된 집합이라는 가정을 뺄 수 없는 예를 들어라.
:::

:::solution
포화된 집합은 [[quotient-topology|몫위상]]의 것이다. 그 항목의 (4)의 (i)에 의해 $U \subseteq X$가 포화된 집합인 것은 정확히 $U = q^{-1}(V)$인 $V \subseteq Y$가 있을 때이다.

**1.** $U = q^{-1}(V)$인 $V \subseteq Y$가 있다. [[preimage-and-set-operations|역상과 집합의 연산]]의 (3)에 의해 $X - U = X - q^{-1}(V) = q^{-1}(Y - V)$이므로, 몫위상 항목의 (4)의 (i)에 의해 $X - U$는 포화된 집합이다.

**2.** 역상과 집합의 연산 항목의 (5)에 의해 $\mathcal{V} = \{q(U) : U \in \mathcal{U}\}$는 $Y$의 집합족이다. 먼저 $\{q^{-1}(V) : V \in \mathcal{V}\} = \mathcal{U}$임을 보인다. 집합 $C$가 왼쪽의 원소인 것은 정확히 $C = q^{-1}(V)$인 $V \in \mathcal{V}$가 있을 때, 곧 $C = q^{-1}(q(U))$인 $U \in \mathcal{U}$가 있을 때이다. $\mathcal{U}$의 원소는 포화된 집합이므로 $q^{-1}(q(U)) = U$이고, 따라서 이것은 $C = U$인 $U \in \mathcal{U}$가 있다는 것, 곧 $C \in \mathcal{U}$와 같다.

역상과 집합의 연산 항목의 (2)에 의해
$$
\begin{aligned}
q^{-1}\Bigl(\bigcup \mathcal{V}\Bigr) &= \bigcup \{q^{-1}(V) : V \in \mathcal{V}\} \\
&= \bigcup \mathcal{U}, \\
q^{-1}\Bigl(\bigcap \mathcal{V}\Bigr) &= \bigcap \{q^{-1}(V) : V \in \mathcal{V}\} \\
&= \bigcap \mathcal{U}
\end{aligned}
$$
이다. 둘째 등식의 왼쪽은 $Y$의 집합족으로, 오른쪽은 $X$의 집합족으로 본 교집합이고, $\mathcal{U} = \emptyset$이어도 성립한다(그때 $\mathcal{V} = \emptyset$이고 양쪽은 $X$이다). 몫위상 항목의 (4)의 (i)에 의해 $\bigcup \mathcal{U}$와 $\bigcap \mathcal{U}$는 포화된 집합이다.

**3.** 역상과 집합의 연산 항목의 (1)의 (i)에 의해 $q(U \cap W) \subseteq q(U) \cap q(W)$이다. 거꾸로 $y \in q(U) \cap q(W)$라 하자. [[image-and-preimage|상과 역상]]의 (1)에 의해 $q(u) = y$인 $u \in U$와 $q(w) = y$인 $w \in W$가 있다. $q(w) = q(u) \in q(U)$이므로 $w \in q^{-1}(q(U))$이고, $U$가 포화된 집합이므로 $w \in U$이다. 따라서 $w \in U \cap W$이고 $y = q(w) \in q(U \cap W)$이다.

**4.** $a \ne b$인 $X = \{a, b\}$에 이산위상을 주고, $Y = \{p\}$, $q(a) = q(b) = p$로 정한다. $U = \{a\}$, $W = \{b\}$이면 $U \cap W = \emptyset$이므로 $q(U \cap W) = \emptyset$이지만 $q(U) \cap q(W) = \{p\} \cap \{p\} = \{p\}$이다. 이때 $q^{-1}(q(U)) = q^{-1}(\{p\}) = X \ne U$이므로 $U$는 포화된 집합이 아니다. $W$도 같은 까닭으로 포화된 집합이 아니다.
:::

:::exercise[연속인 오른쪽 역함수를 갖는 연속함수]
$(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$가 위상공간이고, $q : X \to Y$와 $s : Y \to X$가 함수이며 $q \circ s = i_Y$이다($i_Y$는 $Y$의 항등함수).

1. $q$와 $s$가 둘 다 연속이면 $q$는 몫사상임을 보여라.
2. 1에서 $s$가 연속이라는 가정을 뺄 수 없는 예를 들어라.
:::

:::solution
몫사상은 [[quotient-map|몫사상]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

**1.** $y \in Y$이면 $q(s(y)) = i_Y(y) = y$이므로 $q$는 전사이다. 몫사상 항목의 (1)의 (b)를 확인한다. $q$는 연속이다. $V \subseteq Y$이고 $q^{-1}(V)$가 $X$에서 열려 있다고 하자. [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)와 연속함수 항목의 (1)에 의해
$$
\begin{aligned}
s^{-1}\bigl(q^{-1}(V)\bigr) &= (q \circ s)^{-1}(V) \\
&= i_Y^{-1}(V) = V
\end{aligned}
$$
이고, $s$가 연속이므로 왼쪽은 $Y$에서 열려 있다. 따라서 $V$는 $Y$에서 열려 있다. 몫사상 항목의 (1)에 의해 (b)에서 (a)가 나오므로 $q$는 몫사상이다.

**2.** $a \ne b$인 $S = \{a, b\}$를 두고, [[topology-examples|위상의 예]]의 (1)과 (7)의 위상으로 $X = (S, \mathscr{P}(S))$, $Y = (S, \{\emptyset, \{a\}, S\})$라 하며 $q = s = i_S$로 둔다. $q \circ s = i_S$이다. $q : X \to Y$는 연속함수 항목의 (3)에 의해 연속이다. $\{b\}$는 $X$에서 열려 있고 $q^{-1}(\{b\}) = \{b\}$이지만 $\{b\}$는 $Y$에서 열려 있지 않으므로, 몫사상의 정의에 의해 $q$는 몫사상이 아니다. 같은 까닭으로 $s^{-1}(\{b\}) = \{b\}$가 $Y$에서 열려 있지 않으므로 $s : Y \to X$는 연속이 아니다. 1의 가정 가운데 깨지는 것은 $s$의 연속 하나뿐이다.
:::

:::exercise[포화된 열린집합과 포화된 닫힌집합으로 줄인 몫사상]
$(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$가 위상공간이고 $q : X \to Y$가 몫사상이며, $U \subseteq X$가 $q$에 대하여 포화된 집합이다. $U$와 $q(U)$에는 부분공간 위상을 주고, $q$를 $U$로 제한하고 공역을 $q(U)$로 둔 함수를 $r : U \to q(U)$로 쓴다. 곧 $x \in U$이면 $r(x) = q(x)$이다.

1. $U$가 $X$의 열린집합이면 $r$은 몫사상임을 보여라.
2. $U$가 $X$의 닫힌집합이면 $r$은 몫사상임을 보여라.
:::

:::solution
몫사상은 [[quotient-map|몫사상]]의 것이고, 포화된 집합은 [[quotient-topology|몫위상]]의 것이다. 부분공간 위상과 "$U$에서 열린"은 [[subspace-topology|부분공간 위상]]의 것이고, 제한과 공역을 줄이는 것은 [[subspace-and-continuity|부분공간과 연속]]의 (2), (3)의 것이다.

*$r$은 연속인 전사이다.* 몫사상 항목의 (2)의 (i)에 의해 $q$는 연속이고, 부분공간과 연속 항목의 (2)에 의해 $q|_U : U \to Y$는 연속이며, 그 값은 모두 $q(U)$에 들므로 같은 항목의 (3)의 (i)에 의해 $r : U \to q(U)$는 연속이다. $q(U)$의 점은 [[image-and-preimage|상과 역상]]의 (1)에 의해 $U$의 어떤 점에서의 $q$의 값이므로 $r$은 전사이다.

*역상의 계산.* $V \subseteq q(U)$이면 $r^{-1}(V) = q^{-1}(V)$이다. 정의에 의해 $r^{-1}(V) = \{x \in U : q(x) \in V\} = q^{-1}(V) \cap U$이다. 또 $V \subseteq q(U)$이므로 [[preimage-and-set-operations|역상과 집합의 연산]]의 (7)에 의해 $q^{-1}(V) \subseteq q^{-1}(q(U))$이고, $U$가 포화된 집합이므로 $q^{-1}(q(U)) = U$이다. 따라서 $q^{-1}(V) \subseteq U$이고 $r^{-1}(V) = q^{-1}(V)$이다.

**1.** 몫사상 항목의 (1)의 (b)를 확인한다. $r$은 연속이다. $V \subseteq q(U)$이고 $r^{-1}(V)$가 $U$에서 열려 있다고 하자. 위의 계산에 의해 $r^{-1}(V) = q^{-1}(V)$이고, $U$가 $X$에서 열려 있으므로 부분공간 위상 항목의 (3)의 (ii)에 의해 $q^{-1}(V)$는 $X$에서 열려 있다. $q$가 몫사상이므로 $V$는 $Y$에서 열려 있고, $V \subseteq q(U)$이므로 부분공간 위상 항목의 (3)의 (i)에 의해 $V$는 $q(U)$에서 열려 있다. 몫사상 항목의 (1)에 의해 $r$은 몫사상이다.

**2.** 몫사상 항목의 (1)의 (c)를 확인한다. $F \subseteq q(U)$라 하자. $F$가 $q(U)$에서 닫혀 있으면 $r$이 연속이므로 [[continuity-criteria|연속의 판정]]의 (1)에 의해 $r^{-1}(F)$는 $U$에서 닫혀 있다. 거꾸로 $r^{-1}(F)$가 $U$에서 닫혀 있다고 하자. 위의 계산에 의해 $r^{-1}(F) = q^{-1}(F)$이고, $U$가 $X$에서 닫혀 있으므로 부분공간 위상 항목의 (3)의 (iii)에 의해 $q^{-1}(F)$는 $X$에서 닫혀 있다. 몫사상 항목의 (1)의 (c)에 의해 $F$는 $Y$에서 닫혀 있고, 부분공간 위상 항목의 (3)의 (i)에 의해 $F$는 $q(U)$에서 닫혀 있다. 따라서 $r$은 (c)를 만족하고, 몫사상 항목의 (1)에 의해 몫사상이다.
:::

:::exercise[곱이 같은 순서쌍끼리 묶은 몫공간]
$\mathbb{R} \times \mathbb{R}$과 $\mathbb{R}$에는 보통 위상을 준다. 함수 $m : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$를 $m(x, y) = xy$로 정하고, $\mathbb{R} \times \mathbb{R}$ 위의 관계 $\approx$를, $(x, y) \approx (x', y')$인 것이 정확히 $xy = x'y'$일 때로 정한다.

1. $s(t) = (t, 1)$로 정한 함수 $s : \mathbb{R} \to \mathbb{R} \times \mathbb{R}$가 연속이고 $m \circ s = i_{\mathbb{R}}$임을 보이고, $m$이 몫사상임을 보여라. 문제 3을 써도 된다.
2. $\approx$가 동치관계이고 몫공간 $(\mathbb{R} \times \mathbb{R})/{\approx}$가 $\mathbb{R}$과 위상동형임을 보여라.
3. $(0, 0)$의 동치류는 두 좌표축의 합집합 $\{(x, y) \in \mathbb{R} \times \mathbb{R} : x = 0 \text{ 이거나 } y = 0\}$임을 보여라.
:::

:::solution
$\mathbb{R} \times \mathbb{R}$의 보통 위상은 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (2)에 의해 곱위상이다. 몫사상은 [[quotient-map|몫사상]]의 것이고, 섬유의 관계 $\sim_m$은 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 것이며, 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**1.** 최대 거리의 위상은 곱위상이다 항목의 (3)에 의해 $m$은 연속이다. [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (iii)을 $X_1 = X_2 = \mathbb{R}$, $y_0 = 1$에 쓰면 $s$는 연속이다. 계산 법칙의 (K4)에 의해 $m(s(t)) = t \cdot 1 = t$이므로 $m \circ s = i_{\mathbb{R}}$이다. 문제 3의 1에 의해 $m$은 몫사상이다(특히 전사이다).

**2.** $\approx$의 정의는 "$m(x, y) = m(x', y')$"과 같은 말이므로 $\approx$는 $m$의 섬유의 관계 $\sim_m$과 같고, 몫사상과 몫공간 항목의 (1)에 의해 동치관계이다. 1에 의해 $m$은 연속인 전사이고 몫사상이므로, 같은 항목의 (5)에 의해 모든 $(x, y)$에서 $\bar m([(x, y)]) = xy$인 함수 $\bar m : (\mathbb{R} \times \mathbb{R})/{\approx} \to \mathbb{R}$는 위상동형사상이고 $(\mathbb{R} \times \mathbb{R})/{\approx} \simeq \mathbb{R}$이다.

**3.** 계산 법칙의 (K9)에 의해 $0 \cdot 0 = 0$이므로 $(x, y) \approx (0, 0)$인 것은 정확히 $xy = 0$일 때이다. (K10)에 의해 $xy = 0$이면 $x = 0$이거나 $y = 0$이고, 거꾸로 $x = 0$이거나 $y = 0$이면 (K9)에 의해 $xy = 0$이다. 따라서 $(0, 0)$의 동치류는 두 좌표축의 합집합이다. 몫공간에서 이 동치류는 한 점이고, $\bar m$에 의해 $0$으로 간다.
:::

:::exercise[포화되지 않은 열린집합으로 줄인 몫사상]
[[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (4)의 몫사상 $f : [0, 1] \to [0, 1]$를 생각한다. 곧 $0 \le t \le \tfrac{1}{2}$이면 $f(t) = 0$이고 $\tfrac{1}{2} \le t \le 1$이면 $f(t) = 2t - 1$이다. $[0, 1]$과 그 부분집합에는 $\mathbb{R}$의 보통 위상의 부분공간 위상을 주고, $t < \tfrac{1}{3}$이거나 $\tfrac{1}{2} < t$인 $t \in [0, 1]$ 전체의 집합을 $W$로 둔다.

1. $W$는 $[0, 1]$에서 열려 있지만 $f$에 대하여 포화된 집합이 아님을 보여라.
2. $f$를 $W$로 제한하고 공역을 $[0, 1]$로 둔 함수 $r : W \to [0, 1]$는 연속인 전사이지만 몫사상이 아님을 보여라. 따라서 문제 4에서 $U$가 포화된 집합이라는 가정을 뺄 수 없다.
:::

:::solution
몫사상은 [[quotient-map|몫사상]]의 것이고, 포화된 집합은 [[quotient-topology|몫위상]]의 것이며, 부분공간 위상과 "$W$에서 열린"은 [[subspace-topology|부분공간 위상]]의 것이다. 한 집합을 한 점으로 모은 몫공간 항목의 (4)의 (i), (ii)에 의해 $f$는 연속인 전사이고 몫사상이다. 보통 위상에서 열린집합과 보통 거리에서 열린집합은 [[standard-topology-on-reals|실수의 보통 위상]]의 (5)에 의해 같다.

$f$의 값을 먼저 본다. $t \in [0, 1]$이고 $\tfrac{1}{2} < t$이면 $1 < 2t$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (3)의 (i)에 의해 $0 < 2t - 1 = f(t)$이다. 따라서 $t \in [0, 1]$에서 $f(t) = 0$인 것은 정확히 $t \le \tfrac{1}{2}$일 때이다.

**1.** $W = \bigl((-1, \tfrac{1}{3}) \cup (\tfrac{1}{2}, 2)\bigr) \cap [0, 1]$이고, [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 [[topological-space|위상공간]]의 (1)에 의해 괄호 안의 합집합은 $\mathbb{R}$에서 열려 있으므로, 부분공간 위상의 정의에 의해 $W$는 $[0, 1]$에서 열려 있다. $0 \in W$이고 $f(0) = 0 = f(\tfrac{2}{5})$이므로 $\tfrac{2}{5} \in f^{-1}(f(W))$이다. 그런데 $\tfrac{1}{3} < \tfrac{2}{5} < \tfrac{1}{2}$이므로 $\tfrac{2}{5} \notin W$이다. 따라서 $f^{-1}(f(W)) \ne W$이고 $W$는 포화된 집합이 아니다.

**2.** *연속인 전사.* [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해 $r$은 연속이다. $f(0) = 0$이고 $0 \in W$이다. $0 < y \le 1$이면 $t = (y + 1)/2$에 대하여 순서의 성질 (2)와 (4)에 의해 $\tfrac{1}{2} < t \le 1$이므로 $t \in W$이고 $f(t) = 2t - 1 = y$이다. 따라서 $r$은 전사이다.

*몫사상이 아니다.* $V = \{0\}$을 본다. 위의 값의 계산에 의해
$$
\begin{aligned}
r^{-1}(V) &= \bigl\{t \in W : t \le \tfrac{1}{2}\bigr\} \\
&= \bigl\{t \in [0, 1] : t < \tfrac{1}{3}\bigr\} \\
&= (-1, \tfrac{1}{3}) \cap W
\end{aligned}
$$
이므로 $r^{-1}(V)$는 $W$에서 열려 있다. 한편 $\{0\}$은 $[0, 1]$에서 열려 있지 않다. 열려 있다면 $\{0\} = G \cap [0, 1]$인 $\mathbb{R}$의 열린집합 $G$가 있고, $0 \in G$이므로 [[open-set-in-metric-space|거리공간의 열린집합]]의 정의에 의해 $B(0, \rho) \subseteq G$인 $\rho > 0$이 있다. $c = \min\{\rho/2, 1\}$로 두면 [[absolute-value|절댓값]]의 (10)과 순서의 성질 (8)에 의해 $0 < c < \rho$이고 $c \le 1$이므로 $c \in B(0, \rho) \cap [0, 1] = \{0\}$이 되어 $c \ne 0$과 어긋난다. 역상이 열려 있는데 $V$는 열려 있지 않으므로 몫사상의 정의에 의해 $r$은 몫사상이 아니다.

$W$는 열려 있고 $f(W) = [0, 1]$이므로, 문제 4의 1의 가정 가운데 여기서 깨지는 것은 $W$가 포화된 집합이라는 것 하나뿐이다.
:::
