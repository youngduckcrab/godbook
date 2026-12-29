---
written_by: Claude
status: reviewed
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "Theorem 4.32, p. 102 — 문제 '서로 다른 두 원소의 합으로 덮는 크기'와 겹친다(크기가 m 인 모든 부분집합에서 서로 다른 두 원소의 합이 ℤ_n 전체가 되는 가장 작은 m 이 ⌊n/2⌋ + 2 라는 정리이고, 문제는 홀수인 소수만 묻는다)"
added: 2026-12-29
---

:::exercise[계수 하나로 구하는 합]
[[power-sums-over-a-finite-field|유한체의 거듭제곱의 합]]의 (3)을 써서 다음 두 합을 구하고, 직접 계산한 값과 같은지 확인하라.

1. $\displaystyle\sum_{x \in \mathbb{Z}_7} (x^2 + x + [1])^3$
2. $\displaystyle\sum_{(x, y) \in \mathbb{Z}_5^2} (xy + x + y)^4$
:::

:::solution
**1.** $q = 7$, $n = 1$이다. $f = (X^2 + X + [1])^3$의 전체 차수는 $6 = 1 \cdot (7 - 1)$이고 $X^6$의 계수는 $[1]$이다. 따라서 유한체의 거듭제곱의 합의 (3)에 의해 합은 $(-1)^1 \cdot [1] = [-1] = [6]$이다.

직접 계산하면 $x = [0], [1], \dots, [6]$에서 $x^2 + x + [1]$의 값은 차례로
$$
[1], [3], [0], [6], [0], [3], [1]
$$
이고, $3^3 = 27 \equiv 6$, $6^3 \equiv (-1)^3 \equiv 6 \pmod 7$이므로 세제곱은 차례로
$$
[1], [6], [0], [6], [0], [6], [1]
$$
이다. 합은 $[20] = [6]$으로 같다.

**2.** $q = 5$, $n = 2$이다. $f = (XY + X + Y)^4$의 전체 차수는 $8 = 2 \cdot (5 - 1)$이다. $f$를 네 인수의 곱으로 펼칠 때 전체 차수가 $8$인 항은 네 인수에서 모두 $XY$를 고른 $X^4Y^4$뿐이므로, $X^4 Y^4$의 계수는 $[1]$이다. 따라서 합은 $(-1)^2 \cdot [1] = [1]$이다.

직접 계산하자. $xy + x + y = (x + [1])(y + [1]) - [1]$이다. 이 값이 $[0]$인 것은 정확히 $(x + [1])(y + [1]) = [1]$일 때이다. $x + [1]$은 $[0]$이 아닌 네 값을 가질 수 있고, 그때마다 $y + [1]$은 그 역원 하나로 정해지므로 그런 점은 $4$개이다. 나머지 $25 - 4 = 21$개의 점에서는 값이 $[0]$이 아니고, [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 그 네제곱은 $[1]$이다. 합은 $[21] = [1]$로 같다.
:::

:::exercise[두 일차식을 함께 피하는 점]
$F$가 체이고 $a, b, c, d, u, v \in F$이며 $S$, $T$가 각각 원소가 $2$개인 $F$의 부분집합이라 하자.

1. $ad + bc \ne 0$이면 $ax + by \ne u$이고 $cx + dy \ne v$인 $x \in S$, $y \in T$가 있음을 보여라.
2. $ad + bc = 0$이면 그런 $x$, $y$가 없을 수도 있음을 $F = \mathbb{R}$, $S = T = \{0, 1\}$에서 보여라. $a$, $b$, $c$, $d$는 모두 $0$이 아니게 골라라.
:::

:::solution
**1.** $f = (aX + bY - u)(cX + dY - v) \in F[X, Y]$라 하자. $XY$의 계수는 $ad + bc$이다. 이것이 $0$이 아니므로 $f \ne 0$이고 $\operatorname{tdeg} f \ge 2$이다. $f$를 펼치면 전체 차수가 $2$보다 큰 항이 없으므로 $\operatorname{tdeg} f = 2$이다. $t = (1, 1)$로 두면 $|t| = 2$이고 $|S| = |T| = 2 > 1$이다. [[combinatorial-nullstellensatz|조합적 영점정리]]의 (1)에 의해 $f(x, y) \ne 0$인 $x \in S$, $y \in T$가 있다. 곱이 $0$이 아니므로 두 인수가 모두 $0$이 아니다. 곧 $ax + by \ne u$이고 $cx + dy \ne v$이다.

**2.** $a = b = c = 1$, $d = -1$, $u = 1$, $v = 0$이라 하자. $ad + bc = -1 + 1 = 0$이다. $x + y \ne 1$이고 $x - y \ne 0$인 점을 찾는다. $x = y$이면 둘째 조건이 깨지고, $\{0, 1\}^2$에서 $x \ne y$이면 $\{x, y\} = \{0, 1\}$이므로 $x + y = 1$이 되어 첫째 조건이 깨진다. 따라서 그런 점은 없다.
:::

:::exercise[서로 다른 두 원소의 합으로 덮는 크기]
$p$가 홀수인 소수이고 $m$이 $1 \le m \le p$인 정수라 하자.

1. $|A| = m$인 $\mathbb{Z}_p$의 모든 부분집합 $A$에서 $A \dotplus A = \mathbb{Z}_p$인 것은 정확히 $m \ge \dfrac{p + 3}{2}$일 때임을 보여라.
2. $A \dotplus A$를 $A + A$로 바꾸면 $\dfrac{p + 3}{2}$을 어떤 수로 바꾸어야 하는가?
:::

:::solution
**1.** *$m \ge \frac{p + 3}{2}$일 때.* $2m - 3 \ge p$이므로 [[erdos-heilbronn-theorem|에르되시–하일브론 정리]]의 (2)에 의해 $|A \dotplus A| \ge \min\{p, 2m - 3\} = p$이고 $A \dotplus A = \mathbb{Z}_p$이다.

*$m < \frac{p + 3}{2}$일 때.* $p$가 홀수이므로 $\frac{p + 3}{2}$은 정수이고 $m \le \frac{p + 1}{2}$이다. $A = \{[0], [1], \dots, [m - 1]\}$이라 하자. $m = 1$이면 $A \dotplus A = \emptyset$이다. $m \ge 2$이면 $A$의 서로 다른 두 원소의 합은 $1 \le s \le (m - 1) + (m - 2) = 2m - 3$인 정수 $s$의 동치류 $[s]$이다. 따라서 $|A \dotplus A| \le 2m - 3 \le p - 2$이고 $A \dotplus A \ne \mathbb{Z}_p$이다.

**2.** $\frac{p + 1}{2}$로 바꾸면 된다.

*$m \ge \frac{p + 1}{2}$일 때.* $2m - 1 \ge p$이므로 같은 정리의 (3)에 의해 $|A + A| \ge \min\{p, 2m - 1\} = p$이다.

*$m \le \frac{p - 1}{2}$일 때.* 위의 $A$에서 두 원소의 합은 $0 \le s \le 2m - 2$인 정수 $s$의 동치류이므로 $|A + A| \le 2m - 1 \le p - 2$이다.

같은 두 원소의 합을 금지하면 필요한 크기가 정확히 하나 늘어난다.
:::

:::exercise[한 점에서만 0이 아닌 다항식]
$F$가 유한체이고 $q = |F|$이며 $n$이 자연수, $a = (a_1, \dots, a_n) \in F^n$이라 하자.

1. $f \in F[X_1, \dots, X_n]$이 $f(a) \ne 0$이고 $x \ne a$인 모든 $x \in F^n$에서 $f(x) = 0$이면 $\operatorname{tdeg} f \ge n(q - 1)$임을 보여라.
2. $g = \prod_{i=1}^{n} \bigl(1 - (X_i - a_i)^{q-1}\bigr)$이 1의 가정을 만족하고 $\operatorname{tdeg} g = n(q - 1)$임을 보여라.
3. $S \subseteq F^n$이고 $|S|$가 $p = \operatorname{char} F$의 배수가 아니라 하자. $x \in S$이면 $h(x) = 1$이고 $x \notin S$이면 $h(x) = 0$인 다항식 $h$의 전체 차수도 $n(q - 1)$ 이상임을 보여라.
:::

:::solution
**1.** $f(a) \ne 0$이므로 $f \ne 0$이다. $f$의 값 가운데 $0$이 아닌 것은 $f(a)$뿐이므로 $\sum_{x \in F^n} f(x) = f(a) \ne 0$이다. $\operatorname{tdeg} f < n(q - 1)$이면 [[power-sums-over-a-finite-field|유한체의 거듭제곱의 합]]의 (3)에 의해 이 합이 $0$이어야 하므로 모순이다.

**2.** $x = a$이면 모든 $i$에서 $x_i - a_i = 0$이고 $q - 1 \ge 1$이므로 $0^{q-1} = 0$이다. 따라서 모든 인수가 $1$이고 $g(a) = 1$이다. $x \ne a$이면 $x_i \ne a_i$인 $i$가 있고, [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $(x_i - a_i)^{q-1} = 1$이다. 그 인수가 $0$이므로 $g(x) = 0$이다. 따라서 $g$는 1의 가정을 만족하고 $\operatorname{tdeg} g \ge n(q - 1)$이다.

한편 $X_i - a_i$의 전체 차수는 $1$이다. [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)의 (ii), (iii)에 의해 각 인수의 전체 차수는 $q - 1$ 이하이고, 인수 $n$개의 곱의 전체 차수는 $n(q - 1)$ 이하이다. 두 부등식을 합치면 $\operatorname{tdeg} g = n(q - 1)$이다.

**3.** $\sum_{x \in F^n} h(x)$는 $1$을 $|S|$번 더한 $|S| \cdot 1$이다. $|S|$가 $F$의 표수 $p$의 배수가 아니므로 이 합은 $0$이 아니다. 특히 $h \ne 0$이다. $\operatorname{tdeg} h < n(q - 1)$이면 유한체의 거듭제곱의 합의 (3)에 의해 합이 $0$이어야 하므로 모순이다. $|S| = 1$이면 1의 특별한 경우이다.
:::

:::exercise[합이 0인 벡터 묶음]
$p$가 소수이고 $n$이 자연수라 하자. $\mathbb{Z}_p^n$은 $\mathbb{Z}_p$의 원소의 길이 $n$인 열 전체의 집합이고 성분마다 더한다.

1. $N = n(p - 1) + 1$이고 $v_1, \dots, v_N \in \mathbb{Z}_p^n$이면(같은 벡터가 여러 번 나와도 된다), $\sum_{i \in I} v_i = \mathbf{0}$이고 공집합이 아닌 $I \subseteq \{1, \dots, N\}$이 있음을 보여라.
2. $N$을 $n(p - 1)$로 바꾸면 거짓임을 보여라.
:::

:::solution
**1.** $v_i$의 $j$번째 성분을 $v_{ij}$라 하고, $1 \le j \le n$마다
$$
\begin{aligned}
f_j &= \sum_{i=1}^{N} v_{ij} X_i^{p-1} \\
&\in \mathbb{Z}_p[X_1, \dots, X_N]
\end{aligned}
$$
으로 둔다. $f_1, \dots, f_n$ 가운데 $0$이 아닌 것만 모으면 그 개수는 $n$ 이하이고, 각각의 전체 차수는 $p - 1$이며 상수항은 $0$이다. 따라서 전체 차수의 합은 $n(p - 1)$ 이하이고 $N$보다 작다. [[chevalley-warning-theorem|셰발리–워닝 정리]]의 (2)에 의해 모든 $f_j$에서 값이 $0$인 $x \in \mathbb{Z}_p^N$, $x \ne \mathbf{0}$이 있다. $0$인 $f_j$는 어디서나 값이 $0$이므로 빼고 생각해도 된다. 모든 $f_j$가 $0$일 때는 그 정리를 $m = 0$으로 쓴 것이다.

$I = \{i : x_i \ne [0]\}$이라 하면 $x \ne \mathbf{0}$이므로 $I \ne \emptyset$이다. [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $i \in I$이면 $x_i^{p-1} = [1]$이고, $i \notin I$이면 $p - 1 \ge 1$이므로 $x_i^{p-1} = [0]$이다. 따라서 모든 $j$에서
$$
[0] = f_j(x) = \sum_{i \in I} v_{ij}
$$
이고, 이것은 $\sum_{i \in I} v_i = \mathbf{0}$이라는 것이다.

**2.** $e_j$를 $j$번째 성분이 $[1]$이고 다른 성분이 $[0]$인 벡터라 하고, $e_1, \dots, e_n$이 각각 $p - 1$번씩 나오는 길이 $n(p - 1)$인 열을 잡는다. 번호의 집합 $I$에 $e_j$의 번호가 $t_j$개 들어 있으면 $0 \le t_j \le p - 1$이고 합의 $j$번째 성분은 $[t_j]$이다. 합이 $\mathbf{0}$이면 모든 $t_j$가 $p$의 배수이므로 $t_j = 0$이고 $I = \emptyset$이다. 따라서 공집합이 아닌 $I$에서는 합이 $\mathbf{0}$이 아니다.
:::

:::exercise[변수가 둘인 이차식]
[[chevalley-warning-theorem|셰발리–워닝 정리]]의 (3)은 변수가 셋 이상이면 $0$이 아닌 이차 동차다항식에 $\mathbf{0}$이 아닌 영점이 있다고 말한다. 변수가 둘이면 어떤 소수에서도 이 결론이 성립하지 않음을 보여라. 곧 모든 소수 $p$에 대하여, $\mathbb{Z}_p^2$에서의 영점이 $\mathbf{0}$뿐인 $0$이 아닌 $2$차 동차다항식 $f \in \mathbb{Z}_p[X, Y]$를 하나씩 찾아라.
:::

:::solution
*$p = 2$일 때.* $f = X^2 + XY + Y^2$으로 둔다. $f([0], [0]) = [0]$이고 $f([1], [0]) = f([0], [1]) = [1]$, $f([1], [1]) = [3] = [1]$이다. 영점은 $\mathbf{0}$뿐이다.

*$p$가 홀수일 때.* 먼저 제곱이 아닌 원소가 있음을 본다. [[cauchy-davenport-examples|코시–대븐포트 정리의 예]]의 (1)의 (i)을 $k = 2$에 쓰면 $\gcd(2, p - 1) = 2$이므로 $\mathbb{Z}_p$의 제곱은 $\frac{p - 1}{2} + 1 = \frac{p + 1}{2}$개이다. $p > 1$이므로 이 수는 $p$보다 작다. 따라서 제곱이 아닌 $a \in \mathbb{Z}_p$가 있다. $[0]$은 제곱이므로 $a \ne [0]$이다.

$f = X^2 - aY^2$으로 두고 $f(x, y) = [0]$, 곧 $x^2 = ay^2$이라 하자. $y \ne [0]$이면 $a = (xy^{-1})^2$이 되어 $a$가 제곱이 아니라는 것에 어긋난다. 따라서 $y = [0]$이고 $x^2 = [0]$이다. $\mathbb{Z}_p$는 체이므로 $x = [0]$이다. 영점은 $\mathbf{0}$뿐이다.

두 경우 모두 영점의 개수는 $1$이고 $p$의 배수가 아니다. 전체 차수와 변수의 수가 $2$로 같아서, 셰발리–워닝 정리의 가정 $\operatorname{tdeg} f < n$이 꼭 하나 모자라게 깨진 경우이다.
:::

:::exercise[상자를 덮는 초평면]
$F$가 체이고 $n$이 자연수라 하자. $S_1, \dots, S_n$이 모두 $0$을 원소로 갖는 $F$의 유한 부분집합이고 $k_i = |S_i| - 1$이라 하자. $B$를 모든 $i$에서 $x_i \in S_i$인 $x \in F^n$ 전체의 집합이라 하고, $M = k_1 + \cdots + k_n$이라 하자.

1. $F^n$의 아핀 초평면 $m$개가 $\mathbf{0}$이 아닌 $B$의 점을 모두 덮고 $\mathbf{0}$은 어느 것에도 속하지 않으면 $m \ge M$임을 보여라.
2. $M$개로 그렇게 덮을 수 있음을 보여라.
3. $F = \mathbb{R}$이고 $n = 2$, $S_1 = S_2 = \{0, 1, 2\}$일 때 필요한 초평면(직선)의 개수를 구하라.
:::

:::solution
**1.** $m < M$이라 하자. $j$번째 초평면이 $\{x : \ell_j(x) = c_j\}$라 하자. 여기서 $\ell_j = a_{j1}X_1 + \cdots + a_{jn}X_n$이다. $\mathbf{0}$이 여기 속하지 않으므로 $c_j \ne 0$이다. 두 다항식
$$
\begin{aligned}
P &= \prod_{j=1}^{m} (\ell_j - c_j), \\
Q &= \prod_{i=1}^{n}\ \prod_{s \in S_i - \{0\}} (X_i - s)
\end{aligned}
$$
를 만든다. 곱하는 인수가 없으면 곱은 $1$이다. $P(\mathbf{0})$은 $-c_j$들의 곱이고 $Q(\mathbf{0})$은 $0$이 아닌 $-s$들의 곱이다. 체는 정역이므로 둘 다 $0$이 아니다.

$$
h = Q(\mathbf{0})\,P - P(\mathbf{0})\,Q
$$
로 둔다.

*$h$는 $B$의 모든 점에서 $0$이다.* $h(\mathbf{0}) = Q(\mathbf{0})P(\mathbf{0}) - P(\mathbf{0})Q(\mathbf{0}) = 0$이다. $x \in B$이고 $x \ne \mathbf{0}$이면 $x$는 어떤 초평면에 속하므로 $P(x) = 0$이고, $x_i \ne 0$인 $i$가 있어 $x_i \in S_i - \{0\}$이므로 $Q(x) = 0$이다.

*계수를 본다.* $t = (k_1, \dots, k_n)$이라 하면 $|t| = M$이다. [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)의 (iii)에 의해 $P$의 전체 차수는 $m$ 이하이다. $m < M$이므로 $\operatorname{coef}_t(P) = 0$이다. $Q$는 전체 차수가 $1$인 인수 $M$개의 곱이고, 인수 $X_i - s$의 $1$차 동차 부분은 $X_i$이다. 같은 (3)의 (iii)을 되풀이해 쓰면 $\operatorname{tdeg} Q = M$이고 $Q$의 $M$차 동차 부분은 $X_1^{k_1} \cdots X_n^{k_n}$이다. 따라서 $\operatorname{coef}_t(Q) = 1$이고
$$
\operatorname{coef}_t(h) = -P(\mathbf{0}) \ne 0
$$
이다. 특히 $h \ne 0$이고, 같은 항목의 (3)의 (ii)에 의해 $\operatorname{tdeg} h \le M = |t|$이다. 모든 $i$에서 $|S_i| = k_i + 1 > k_i$이므로 [[combinatorial-nullstellensatz|조합적 영점정리]]의 (2)에 의해 $\operatorname{coef}_t(h) = 0$이어야 한다. 모순이다. 따라서 $m \ge M$이다.

**2.** $1 \le i \le n$과 $s \in S_i - \{0\}$마다 초평면 $\{x \in F^n : x_i = s\}$를 잡으면 모두 $M$개이다. $s \ne 0$이므로 $\mathbf{0}$은 어느 것에도 속하지 않는다. $x \in B$이고 $x \ne \mathbf{0}$이면 $x_i \ne 0$인 $i$가 있고 $x$는 $\{x \in F^n : x_i = s\}$에 $s = x_i$로 속한다. $M = 0$이면 $B = \{\mathbf{0}\}$이고 덮을 점이 없으므로 초평면 $0$개로 충분하다.

**3.** $k_1 = k_2 = 2$이므로 1과 2에 의해 $4$개이다. 직선 $x_1 = 1$, $x_1 = 2$, $x_2 = 1$, $x_2 = 2$가 나머지 여덟 점을 덮는다. 모든 $S_i$가 $\{0, 1\}$이면 $M = n$이고, 이것은 [[hyperplanes-covering-the-cube|정육면체를 덮는 초평면의 개수]]의 (1)과 (2)이다.
:::
