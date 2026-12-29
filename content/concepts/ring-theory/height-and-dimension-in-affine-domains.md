---
title: 체 위의 유한생성 정역의 높이와 차원
title_en: Height and Dimension in Affine Domains
aliases: [극대 아이디얼의 높이, 높이와 크룰 차원의 합, catenary]
kind: theorem
field: ring-theory
msc: ["13C15", "13E15"]
level: undergrad
summary: 체 위의 유한생성 가환 대수인 정역에서는 소 아이디얼의 높이와 그것으로 나눈 환의 크룰 차원을 더하면 언제나 전체의 크룰 차원이다. 그래서 극대 아이디얼의 높이가 모두 같고, 더 끼워 넣을 수 없는 소 아이디얼의 사슬은 양 끝이 같으면 길이가 같다. 정역이 아닐 때에는 소 아이디얼에 포함되는 극소 소 아이디얼마다 견주어 센다.
requires: [field, integral-domain, mathematical-induction, ideal, quotient-ring, maximal-and-prime-ideals, ideals-of-a-quotient-ring, third-isomorphism-theorem-for-rings, minimal-prime-ideals, ring-of-fractions, maximal-condition-on-submodules, finitely-generated-algebra, krull-dimension, dimension-and-algebraic-independence, height-of-a-prime-ideal, minimal-primes-over-an-element-of-an-affine-domain]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Dimension of finite type algebras over fields, Lemma 00OR, algebra.tex:27754–27778, Lemma 00OS, algebra.tex:27780–27797, Lemma 00OT 와 그 증명, algebra.tex:27804–27870; 절 Dimension of finite type algebras over fields, reprise, Lemma 00P0, algebra.tex:28195–28216"
    checked: original
    note: "(2)의 앞부분은 00OS 이고 00P0 의 뒤 문장이기도 하다. 00OR 은 다항식환에서의 (3)의 (ii)이다. (4)의 극대 아이디얼에 대한 문장은 00OT 의 증명 안에서, 극대 아이디얼에서의 국소환의 차원이 그 점을 지나는 기약성분의 차원의 최댓값이라고 적은 것이다. 출처는 다항식환의 국소환이 코언–매콜리 환이라는 것에서 00OR 을 얻는다. 이 항목은 그것을 쓰지 않고, 원소 하나로 자를 때 차원이 꼭 하나 준다는 정리로 (1)을 귀납법으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 $k$ 위의 [[finitely-generated-algebra|유한생성 가환 대수]]라 하자. 소 아이디얼의 사슬과 [[krull-dimension|크룰 차원]] $\operatorname{kdim}$, [[height-of-a-prime-ideal|높이]] $\operatorname{ht}$, [[minimal-prime-ideals|극소 소 아이디얼]]은 각 항목의 것이다. 소 아이디얼 $P \subseteq Q$에 대하여 $Q/P$는 $A/P$의 소 아이디얼 $\{a + P : a \in Q\}$이다. (1)–(3)에서는 $A$가 [[integral-domain|정역]]이고 $d = \operatorname{kdim} A$라 하자.

1. (높이와 차원) $A$의 모든 소 아이디얼 $P$에서 $\operatorname{ht} P + \operatorname{kdim} A/P = d$이다.
2. (극대 아이디얼) $\mathfrak{m}$이 $A$의 극대 아이디얼이면 $\operatorname{ht} \mathfrak{m} = d$이고, [[ring-of-fractions|분수환]] $A_{\mathfrak{m}}$의 크룰 차원도 $d$이다. 거꾸로 높이가 $d$인 소 아이디얼은 극대 아이디얼이다.
3. (사슬의 길이) $P \subseteq Q$가 $A$의 소 아이디얼이라 하자.
   - (i) $\operatorname{ht} Q = \operatorname{ht} P + \operatorname{ht} Q/P$이다.
   - (ii) $P = P_0, P_1, \dots, P_l = Q$가 소 아이디얼의 사슬이고, $1 \le i \le l$인 모든 $i$에서 $P_{i-1} \subseteq J \subseteq P_i$인 소 아이디얼 $J$가 $P_{i-1}$과 $P_i$뿐이면, $l = \operatorname{ht} Q - \operatorname{ht} P$이다. 특히 $P = \{0\}$이고 $Q$가 극대 아이디얼이면 $l = d$이다.
4. (정역이 아닐 때) $A$가 정역이 아니어도 된다고 하자. $P$가 $A$의 소 아이디얼이고 $P_1, \dots, P_s$가 $P$에 포함되는 $A$의 극소 소 아이디얼 전체이면 $s \ge 1$이고, $\operatorname{ht} P + \operatorname{kdim} A/P$는 $\operatorname{kdim} A/P_1, \dots, \operatorname{kdim} A/P_s$ 가운데 가장 큰 수이다. 특히 $\mathfrak{m}$이 극대 아이디얼이면 $\operatorname{ht} \mathfrak{m}$은 $\mathfrak{m}$에 포함되는 극소 소 아이디얼 $P_i$에 대한 $\operatorname{kdim} A/P_i$ 가운데 가장 큰 수이다.
:::

:::english
Let $k$ be a field and let $A$ be a finitely generated commutative $k$-algebra. Chains of prime ideals and the Krull dimension $\operatorname{kdim}$, the height $\operatorname{ht}$, and minimal prime ideals are as in the respective entries. For prime ideals $P \subseteq Q$, $Q/P$ is the prime ideal $\{a + P : a \in Q\}$ of $A/P$. In (1)–(3) let $A$ be an integral domain and $d = \operatorname{kdim} A$.

1. (Height and dimension) For every prime ideal $P$ of $A$ we have $\operatorname{ht} P + \operatorname{kdim} A/P = d$.
2. (Maximal ideals) If $\mathfrak{m}$ is a maximal ideal of $A$, then $\operatorname{ht} \mathfrak{m} = d$, and the Krull dimension of the ring of fractions $A_{\mathfrak{m}}$ is also $d$. Conversely, a prime ideal of height $d$ is a maximal ideal.
3. (Lengths of chains) Let $P \subseteq Q$ be prime ideals of $A$.
   - (i) $\operatorname{ht} Q = \operatorname{ht} P + \operatorname{ht} Q/P$.
   - (ii) Let $P = P_0, P_1, \dots, P_l = Q$ be a chain of prime ideals such that, for every $i$ with $1 \le i \le l$, the only prime ideals $J$ with $P_{i-1} \subseteq J \subseteq P_i$ are $P_{i-1}$ and $P_i$. Then $l = \operatorname{ht} Q - \operatorname{ht} P$. In particular, if $P = \{0\}$ and $Q$ is a maximal ideal, then $l = d$.
4. (When $A$ is not a domain) Here $A$ need not be an integral domain. If $P$ is a prime ideal of $A$ and $P_1, \dots, P_s$ are all the minimal prime ideals of $A$ contained in $P$, then $s \ge 1$ and $\operatorname{ht} P + \operatorname{kdim} A/P$ is the largest of $\operatorname{kdim} A/P_1, \dots, \operatorname{kdim} A/P_s$. In particular, if $\mathfrak{m}$ is a maximal ideal, then $\operatorname{ht} \mathfrak{m}$ is the largest of the numbers $\operatorname{kdim} A/P_i$ for the minimal prime ideals $P_i$ contained in $\mathfrak{m}$.
:::

## 직관

소 아이디얼 $P$를 도형 안의 작은 도형으로 봅시다. 높이는 작은 도형에서 시작해 전체 도형까지 키워 가는 걸음 수이고, $A/P$의 크룰 차원은 작은 도형 안에서 점까지 줄여 가는 걸음 수입니다. 두 수를 더한 것이 전체의 차원보다 클 수 없다는 것은 어느 환에서나 참입니다. 두 길을 이으면 사슬 하나가 되기 때문입니다. 이 정리는 체 위의 유한생성 정역에서는 언제나 꼭 같다고 말합니다. 곡면 위의 점은 어느 점이나 높이가 $2$이고, 곡면 위의 곡선은 어느 곡선이나 높이가 $1$입니다.

까닭은 걸음을 하나씩 낭비 없이 뗄 수 있다는 데 있습니다. $P$에 드는 식 하나로 전체를 자르면 차원이 꼭 하나 줄고, 줄어든 도형 안에서 같은 일을 되풀이합니다. 자를 때마다 하나씩만 줄어드니, $P$에 닿을 때까지 자른 횟수가 줄어든 차원과 같습니다.

도형이 한 덩어리가 아니면 점마다 사정이 다릅니다. 평면과 직선을 붙인 도형에서 직선 쪽의 점은 높이가 $1$이고 평면 쪽의 점은 $2$입니다. (4)는 그 점을 지나는 덩어리만 보고 세면 된다는 말입니다.

## 증명

:::idea
(1)은 $d$에 관한 귀납법이다. $P \ne \{0\}$이면 $P$의 $0$이 아닌 원소 $f$로 자르고, $P$에 포함되는 $fA$ 위의 극소 소 아이디얼 $Q$로 나눈 환 $A/Q$에 귀납 가정을 쓴다. (2)와 (3)은 (1)을 $A$와 $A/P$에 쓴 것이다.
:::

:::hint
$\operatorname{ht} P + \operatorname{kdim} A/P \le d$는 이미 압니다. 반대쪽을 얻으려면 $A/Q$에서 $P/Q$로 끝나는 가장 긴 사슬을 $A$로 끌어올린 뒤 앞에 무엇을 더 놓을 수 있는지 보십시오.
:::

:::hint
(3)의 (ii)에서는 $A/P_{i-1}$ 안에서 $P_i/P_{i-1}$의 높이가 얼마인지 보십시오.
:::

:::proof
$A$의 진아이디얼로 나눈 몫환은 유한생성 가환 $k$-대수이고(유한생성 대수의 (3)의 (i)), 극대 조건을 가지며(그 (4)) 크룰 차원이 유한하다([[dimension-and-algebraic-independence|크룰 차원과 대수적 독립]]의 (2)). 따라서 $A$의 모든 소 아이디얼의 높이는 유한하다([[height-of-a-prime-ideal|높이]]의 (4)의 (i)).

$P$가 $A$의 소 아이디얼이면, [[ideals-of-a-quotient-ring|몫환의 소 아이디얼]]의 (3)과 (4)에 의해 $J$를 $J/P$로 보내는 것은 $P$를 포함하는 $A$의 소 아이디얼과 $A/P$의 소 아이디얼 사이의 전단사이고, 두 방향으로 포함관계를 지킨다. [[third-isomorphism-theorem-for-rings|환의 제3 동형 정리]]의 (2)에 의해 $(A/P)/(J/P) \cong A/J$이고 두 환의 크룰 차원은 같다.

**(1)** $d$에 관한 [[mathematical-induction|귀납법]]으로, 크룰 차원이 $d$인 모든 유한생성 가환 $k$-대수인 정역에서 보인다. $P = \{0\}$이면 $\operatorname{ht} P = 0$이고(높이의 (2)) $A/P \cong A$이므로 성립한다. $d = 0$이면 $A$는 체이고(크룰 차원의 (3)의 (iii)) 소 아이디얼은 $\{0\}$뿐이므로 이 경우이다.

$d \ge 1$이고 $P \ne \{0\}$이며 크룰 차원이 $d - 1$일 때 성립한다고 하자. $f \in P$, $f \ne 0$을 잡자. $P$는 진아이디얼이므로 $f$는 가역원이 아니다. 극소 소 아이디얼의 (2)에 의해 $Q \subseteq P$인 $fA$ 위의 극소 소 아이디얼 $Q$가 있고, [[minimal-primes-over-an-element-of-an-affine-domain|원소 하나로 자르기]]의 (2)에 의해 $\operatorname{kdim} A/Q = d - 1$이다. $A/Q$는 유한생성 가환 $k$-대수인 정역이므로 귀납 가정을 $A/Q$와 그 소 아이디얼 $P/Q$에 쓰면
$$
\operatorname{ht} P/Q + \operatorname{kdim} A/P = d - 1
$$
이다. $h = \operatorname{ht} P/Q$라 하고 $P/Q$로 끝나는 $A/Q$의 길이 $h$인 사슬을 $A$로 끌어올리면, $Q$를 포함하는 소 아이디얼의 사슬 $J_0, \dots, J_h = P$를 얻는다. $f \in Q \subseteq J_0$이므로 $J_0 \ne \{0\}$이고, 앞에 $\{0\}$을 놓은 $\{0\}, J_0, \dots, J_h$는 $P$로 끝나는 길이 $h + 1$인 사슬이다. 그러므로 $\operatorname{ht} P \ge h + 1$이고
$$
\begin{aligned}
&\operatorname{ht} P + \operatorname{kdim} A/P \\
&\quad \ge h + 1 + \operatorname{kdim} A/P = d
\end{aligned}
$$
이다. 반대쪽 부등식은 높이의 (4)의 (ii)이다.

**(2)** $\mathfrak{m}$이 극대 아이디얼이면 $A/\mathfrak{m}$은 체이고 $\operatorname{kdim} A/\mathfrak{m} = 0$이므로 (1)에 의해 $\operatorname{ht} \mathfrak{m} = d$이다. 높이의 (1)에 의해 $\operatorname{kdim} A_{\mathfrak{m}} = d$이다. 거꾸로 $\operatorname{ht} P = d$이면 (1)에 의해 정역 $A/P$의 크룰 차원이 $0$이므로 크룰 차원의 (3)의 (iii)에 의해 $A/P$는 체이고 $P$는 극대 아이디얼이다.

**(3)** (i) (1)을 $A$에 두 번, $A/P$에 한 번 쓰면
$$
\begin{aligned}
\operatorname{ht} P + \operatorname{kdim} A/P &= d, \\
\operatorname{ht} Q + \operatorname{kdim} A/Q &= d, \\
\operatorname{ht} Q/P + \operatorname{kdim} A/Q &= \operatorname{kdim} A/P
\end{aligned}
$$
이다. 셋째 식의 $\operatorname{kdim} A/P$를 첫째 식에 넣고 둘째 식과 견주면 $\operatorname{ht} P + \operatorname{ht} Q/P = \operatorname{ht} Q$이다.

(ii) $1 \le i \le l$이라 하자. $P_i/P_{i-1}$은 $\{0\}$이 아닌 $A/P_{i-1}$의 소 아이디얼이고, 가정에 의해 $P_i/P_{i-1}$에 포함되는 소 아이디얼은 $\{0\}$과 자기 자신뿐이다. 그러므로 $\operatorname{ht} P_i/P_{i-1} = 1$이고 (i)에 의해 $\operatorname{ht} P_i = \operatorname{ht} P_{i-1} + 1$이다. $i = 1, \dots, l$에서 더하면 $\operatorname{ht} Q = \operatorname{ht} P + l$이다. $P = \{0\}$이고 $Q$가 극대 아이디얼이면 $\operatorname{ht} P = 0$이고 (2)에 의해 $\operatorname{ht} Q = d$이다.

**(4)** 극소 소 아이디얼은 유한 개이고 $P$에 포함되는 것이 있다(극소 소 아이디얼의 (2)를 $I = \{0\}$에 쓴다). 먼저 $\operatorname{ht} P$가 $\operatorname{ht} P/P_1, \dots, \operatorname{ht} P/P_s$ 가운데 가장 큰 수임을 보이자. $A/P_i$에서 $P/P_i$로 끝나는 사슬을 끌어올리면 $A$에서 $P$로 끝나는 같은 길이의 사슬이므로 $\operatorname{ht} P/P_i \le \operatorname{ht} P$이다. 거꾸로 $J_0, \dots, J_h = P$가 길이 $h = \operatorname{ht} P$인 사슬이면, $J_0$에 포함되는 극소 소 아이디얼 $P_i$가 있다. $P_i \subseteq P$이고, $P_i$를 포함하는 $J_0, \dots, J_h$는 $A/P_i$에서 $P/P_i$로 끝나는 길이 $h$인 사슬을 주므로 $h \le \operatorname{ht} P/P_i$이다.

$A/P_i$는 유한생성 가환 $k$-대수인 정역이므로 (1)에 의해 $\operatorname{ht} P/P_i + \operatorname{kdim} A/P = \operatorname{kdim} A/P_i$이다. $\operatorname{kdim} A/P$는 $i$와 무관하므로, 양쪽에서 $i$에 관한 가장 큰 수를 취하면 구하는 식이다. $P$가 극대 아이디얼이면 $\operatorname{kdim} A/P = 0$이다.
:::

## 예시와 반례

:::example[다항식환에서 재어 보기]
$A = k[X, Y, Z]$이면 $d = 3$입니다. $P = (Y - X^2, Z - X^3)$으로 나눈 환은 $Y$와 $Z$를 $X^2$과 $X^3$으로 바꾼 $k[X]$와 동형이므로 $P$는 소 아이디얼이고 크룰 차원은 $1$입니다. (1)에 의해 $\operatorname{ht} P = 2$입니다. 사슬을 직접 찾지 않고 높이를 얻었습니다. 실제로 $\{0\}, (Y - X^2), P$가 길이 $2$인 사슬입니다.
:::

:::example[좌표가 k 에 없는 점]
$A = \mathbb{R}[X, Y]$의 $\mathfrak{m} = (X^2 + 1, Y)$로 나눈 환은 $\mathbb{R}[X]/(X^2 + 1)$이고 체이므로 $\mathfrak{m}$은 극대 아이디얼입니다. $\mathbb{R}^2$의 점에서 온 것이 아니지만 (2)에 의해 높이는 $2$입니다. $k$가 대수적으로 닫혀 있다는 가정이 필요하지 않습니다.
:::

:::example[원뿔 위의 서로 다른 두 사슬]
$A = k[X, Y, Z]/(XY - Z^2)$은 정역이고 $d = 2$입니다. $\{0\}, (x, z), (x, y, z)$와 $\{0\}, (x - z, y - z), (x - 1, y - 1, z - 1)$은 모두 $\{0\}$에서 극대 아이디얼까지의 사슬이고 길이가 $2$입니다. 뒤의 사슬에서 $(x - z, y - z)$로 나눈 환은 $k[Z]$와 동형입니다. 길이가 이미 $d$이므로 두 사슬에는 소 아이디얼을 더 끼울 수 없습니다. 거꾸로 더 끼울 수 없는 사슬은 이 환에서 언제나 길이가 $2$라는 것이 (3)의 (ii)입니다.
:::

:::counterexample[외딴 점이 있는 도형]
$A = k[X, Y]/(X^2 - X, XY)$는 직선 $X = 0$과 그 밖의 점 $(1, 0)$을 합친 도형의 환입니다. $x(x - 1) = 0$, $xy = 0$이므로 소 아이디얼은 $x$를 품거나, $x - 1$과 $y$를 품습니다. 극소 소 아이디얼은 $(x)$와 $\mathfrak{m} = (x - 1, y)$이고 $A/(x) \cong k[Y]$, $A/\mathfrak{m} \cong k$이므로 $A$의 크룰 차원은 $1$입니다. $\mathfrak{m}$은 극대 아이디얼이면서 극소 소 아이디얼이므로 높이가 $0$입니다. $0 + 0 \ne 1$이므로 (1)에서 정역이라는 가정을 뺄 수 없습니다. (4)로 세면 $\mathfrak{m}$에 포함되는 극소 소 아이디얼은 $\mathfrak{m}$뿐이고 $\operatorname{kdim} A/\mathfrak{m} = 0$이어서 맞습니다.
:::

:::counterexample[유한생성이 아닌 정역]
$V$가 $k[X]$의 소 아이디얼 $(X)$에서의 분수환이고 $A = V[Y]$라 합시다. $V$가 유일 인수분해 정역이므로 $A$도 그렇고, $XY - 1$이 생성하는 아이디얼 $\mathfrak{m}$으로 나눈 환은 $V$에 $X$의 역원을 붙인 체 $k(X)$입니다. $\mathfrak{m}$은 극대 아이디얼이고 기약원 하나로 생성되므로 높이가 $1$입니다. 한편 $(X, Y)$도 극대 아이디얼이고 $\{0\}, (X), (X, Y)$가 있으므로 높이가 $2$ 이상입니다. 극대 아이디얼의 높이가 서로 다릅니다.
:::

## 확인 질문

:::check[$\operatorname{kdim} A = 2$인 유한생성 정역 $A$에서 소 아이디얼은 높이에 따라 어떤 종류로 나뉩니까?]
높이 $0$, $1$, $2$ 셋입니다. 높이 $0$은 $\{0\}$ 하나이고, 높이 $2$는 정확히 극대 아이디얼입니다. 높이 $1$인 $P$에서는 (1)에 의해 $\operatorname{kdim} A/P = 1$입니다. 곡면 전체, 점, 곡선에 해당합니다.
:::

:::check[(4)에서 가장 큰 수가 아니라 가장 작은 수를 쓰면 왜 틀립니까?]
$k[X, Y, Z]/(XZ, YZ)$의 원점 $\mathfrak{m} = (x, y, z)$에서 어긋납니다. $\mathfrak{m}$에 포함되는 극소 소 아이디얼은 $(z)$와 $(x, y)$이고 나눈 환의 크룰 차원은 $2$와 $1$입니다. $(z), (x, z), (x, y, z)$가 길이 $2$인 사슬이므로 높이는 $1$이 아니라 $2$입니다. 높이는 가장 긴 사슬로 정했기 때문입니다.
:::
