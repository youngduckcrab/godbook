---
written_by: Claude
status: reviewed
sources:
  - ref: semmes-p-adic-numbers
    loc: "p.7, 식 (44) 뒤의 첫 문단 — 문제 'ℚ₅ 의 닫힌 공을 25조각으로 나누기'와 같은 발상(닫힌 공 하나를 서로 만나지 않는 pⁿ 개의 더 작은 닫힌 공으로 나눈다. 출처는 일반적인 공을 말로 다룬다)"
added: 2026-12-22
---

:::exercise[18 과 60 이 만드는 아이디얼의 합과 교집합]
$p$를 소수라 하고, $x, y \in \widehat{\mathbb{Z}}_p$가 $|y|_p \le |x|_p$를 만족한다고 하자.

1. $\{xa + yb : a, b \in \widehat{\mathbb{Z}}_p\} = x\widehat{\mathbb{Z}}_p$이고 $x\widehat{\mathbb{Z}}_p \cap y\widehat{\mathbb{Z}}_p = y\widehat{\mathbb{Z}}_p$임을 보여라.
2. $p = 2, 3, 5, 7$일 때 $18a + 60b$($a, b \in \widehat{\mathbb{Z}}_p$) 꼴의 원소 전체의 집합과 $18\widehat{\mathbb{Z}}_p \cap 60\widehat{\mathbb{Z}}_p$를 각각 $p^n\widehat{\mathbb{Z}}_p$의 꼴로 써라.
:::

:::solution
**1.** [[ideals-of-p-adic-integers|p진 정수환의 아이디얼]]의 (2)의 (ii)에 의해 $x \mid y$이다. 곧 $y = xc$인 $c \in \widehat{\mathbb{Z}}_p$가 있다. 이것은 $x = 0$일 때도 맞다. 그때는 $y = 0$이다.

$a, b \in \widehat{\mathbb{Z}}_p$이면 $xa + yb = x(a + cb) \in x\widehat{\mathbb{Z}}_p$이다. 거꾸로 $xa = xa + y \cdot 0$이다. 따라서 첫째 등식이 성립한다. 또 $yb = x(cb)$이므로 $y\widehat{\mathbb{Z}}_p \subseteq x\widehat{\mathbb{Z}}_p$이고, 교집합은 작은 쪽인 $y\widehat{\mathbb{Z}}_p$이다.

**2.** $18 = 2 \cdot 3^2$이고 $60 = 2^2 \cdot 3 \cdot 5$이다. 두 수에서 $p$의 지수를 적고 1을 쓰면, 지수가 작은 쪽(절댓값이 큰 쪽)이 합을, 큰 쪽이 교집합을 정한다. $0$이 아닌 $x$에서 $p$의 지수가 $k$이면 같은 항목의 (2)의 (i)에 의해 $x\widehat{\mathbb{Z}}_p = p^k\widehat{\mathbb{Z}}_p$이다.

| $p$ | $18$ | $60$ | 합 | 교집합 |
|---|---|---|---|---|
| $2$ | $1$ | $2$ | $2\widehat{\mathbb{Z}}_2$ | $4\widehat{\mathbb{Z}}_2$ |
| $3$ | $2$ | $1$ | $3\widehat{\mathbb{Z}}_3$ | $9\widehat{\mathbb{Z}}_3$ |
| $5$ | $0$ | $1$ | $\widehat{\mathbb{Z}}_5$ | $5\widehat{\mathbb{Z}}_5$ |
| $7$ | $0$ | $0$ | $\widehat{\mathbb{Z}}_7$ | $\widehat{\mathbb{Z}}_7$ |

둘째와 셋째 열은 $p$의 지수이다. $18$과 $60$의 최대공약수 $6$과 최소공배수 $180$에서 $p$의 지수가 각각 합과 교집합의 지수와 같다.
:::

:::exercise[ℚ₅ 의 닫힌 공을 25조각으로 나누기]
$\mathbb{Q}_5$의 닫힌 공 $C(0, 7)$을 생각하자.

1. $C(0, 7) = 5^{-1}\widehat{\mathbb{Z}}_5$임을 보이고, 이것을 $5\widehat{\mathbb{Z}}_5$를 옮긴 집합 $25$개로, 어느 둘도 서로 만나지 않게 나누어라.
2. $\dfrac{3}{10}$, $-\dfrac{7}{15}$, $\dfrac{1}{3}$은 각각 어느 조각에 속하는가?
:::

:::solution
**1.** $5^{-n} \le 7$인 정수 $n$ 가운데 가장 작은 것은 $-1$이다($5^1 = 5 \le 7 < 25 = 5^2$). [[topology-of-p-adic-numbers|p진수체의 위상]]의 (1)의 (i)에 의해 $C(0, 7) = 5^{-1}\widehat{\mathbb{Z}}_5$이다. 같은 항목의 (2)를 $a = 0$, $n = -1$, $m = 2$에 쓰면 이 집합은 서로 만나지 않는 $25$개의 집합
$$
\frac{s}{5} + 5\widehat{\mathbb{Z}}_5 \qquad (s = 0, 1, \dots, 24)
$$
의 합집합이다.

**2.** $x \in 5^{-1}\widehat{\mathbb{Z}}_5$가 $\dfrac{s}{5} + 5\widehat{\mathbb{Z}}_5$에 속하는 것은 정확히 $5x - s \in 25\widehat{\mathbb{Z}}_5$, 곧 $5x \equiv s \pmod{25}$일 때이다. [[p-adic-integers|p진 정수환]]의 (6)의 (ii)에 의해, 분모가 $5$의 배수가 아닌 유리수의 법 $25$의 값은 분모의 법 $25$의 역원을 곱해 구한다. $2 \cdot 13 = 26 \equiv 1$이고 $3 \cdot 17 = 51 \equiv 1 \pmod{25}$이다.

- $x = \dfrac{3}{10}$이면 $5x = \dfrac{3}{2} \equiv 3 \cdot 13 = 39 \equiv 14$이므로 $\dfrac{14}{5} + 5\widehat{\mathbb{Z}}_5$에 속한다.
- $x = -\dfrac{7}{15}$이면 $5x = -\dfrac{7}{3} \equiv -7 \cdot 17 = -119 \equiv 6$이므로 $\dfrac{6}{5} + 5\widehat{\mathbb{Z}}_5$에 속한다.
- $x = \dfrac{1}{3}$이면 $5x = \dfrac{5}{3} \equiv 5 \cdot 17 = 85 \equiv 10$이므로 $\dfrac{10}{5} + 5\widehat{\mathbb{Z}}_5 = 2 + 5\widehat{\mathbb{Z}}_5$에 속한다.

차를 직접 계산해도 된다. $\dfrac{3}{10} - \dfrac{14}{5} = -\dfrac{5}{2}$, $-\dfrac{7}{15} - \dfrac{6}{5} = -\dfrac{5}{3}$, $\dfrac{1}{3} - 2 = -\dfrac{5}{3}$이고 모두 $5\widehat{\mathbb{Z}}_5$의 원소이다.
:::

:::exercise[닫힌집합에서 가장 가까운 점]
$A$를 $\mathbb{Q}_p$의 공집합이 아닌 닫힌집합, $x \in \mathbb{Q}_p$라 하자.

1. 모든 $a \in A$에서 $|x - a_0|_p \le |x - a|_p$인 $a_0 \in A$가 있음을 보여라. $A$가 유계라는 가정은 없다.
2. 1의 $a_0$이 하나가 아닌 예를 들어라.
3. $A$가 닫혀 있다는 가정을 빼면 1이 성립하지 않는 예를 들어라.
:::

:::solution
**1.** $x \in A$이면 $a_0 = x$로 두면 된다. $x \notin A$라 하자. $\mathbb{Q}_p - A$는 $x$가 속하는 열린집합이므로, [[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (i)에 의해 $x + p^m\widehat{\mathbb{Z}}_p$가 $A$와 만나지 않는 자연수 $m$이 있다.

$a \in A$이면 $x - a \ne 0$이다. $x - a$에서 $p$의 지수를 $k(a)$라 하면 $|x - a|_p = p^{-k(a)}$이고, $a \notin x + p^m\widehat{\mathbb{Z}}_p$이므로 $p^{-k(a)} > p^{-m}$, 곧 $k(a) < m$이다. 따라서 정수의 집합 $\{k(a) : a \in A\}$는 공집합이 아니고 위로 유계이며, [[well-ordering-principle|정렬 원리]]의 4번에 의해 최대 원소를 갖는다. 최대 원소가 $k(a_0)$이면 모든 $a \in A$에서 $|x - a_0|_p = p^{-k(a_0)} \le p^{-k(a)} = |x - a|_p$이다.

**2.** $x = 0$, $A = \widehat{\mathbb{Z}}_p^{\times}$로 두자. $A$는 같은 항목의 (3)의 (ii)에 의해 닫혀 있고, 모든 $a \in A$에서 $|0 - a|_p = 1$이다. $A$의 모든 원소가 $0$에서 가장 가까운 점이고, $1$과 $p + 1$은 $A$의 서로 다른 원소이다.

**3.** $x = 0$, $A = \mathbb{Q}_p - \{0\}$으로 두자. $a \in A$이면 $pa \in A$이고 $|pa|_p = \dfrac{1}{p}|a|_p < |a|_p$이다. 곧 어느 $a$보다도 $0$에 더 가까운 $A$의 원소가 있으므로 가장 가까운 점이 없다.
:::

:::exercise[정숫값만 갖는 연속 실함수]
1. $f : \widehat{\mathbb{Z}}_p \to \mathbb{R}$가 연속이고 모든 $x$에서 $f(x) \in \mathbb{Z}$라 하자. 자연수 $N$이 있어, $x \equiv y \pmod{p^N}$인 모든 $x, y \in \widehat{\mathbb{Z}}_p$에서 $f(x) = f(y)$임을 보여라. 따라서 $f$의 값은 많아야 $p^N$가지이다.
2. $\widehat{\mathbb{Z}}_p - \{0\}$에서 정의된 연속 실함수로서 정숫값만 갖고, 값이 무한히 많은 것을 하나 들어라.
:::

:::solution
**1.** $\widehat{\mathbb{Z}}_p$의 원소 $c$와 자연수 $n$으로 $U = c + p^n\widehat{\mathbb{Z}}_p$로 쓸 수 있고 $U$의 모든 점에서 $f$의 값이 같은 집합 $U$를 모두 모은 집합족을 $\mathcal{U}$라 하자. $\mathcal{U}$의 원소는 [[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (ii)에 의해 열린집합이다.

$\mathcal{U}$는 $\widehat{\mathbb{Z}}_p$를 덮는다. $c \in \widehat{\mathbb{Z}}_p$라 하자. [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해 양의 실수 $\delta$가 있어 $|y - c|_p < \delta$인 $y \in \widehat{\mathbb{Z}}_p$에서 $|f(y) - f(c)| < 1$이다. 두 값이 정수이므로 $f(y) = f(c)$이다. $p^{-n} < \delta$인 자연수 $n$을 잡으면 $c + p^n\widehat{\mathbb{Z}}_p \in \mathcal{U}$이다.

[[compactness-of-p-adic-integers|p진 정수환의 콤팩트성]]의 (1)에 의해 $\widehat{\mathbb{Z}}_p$를 덮는 유한 부분족 $\mathcal{F} \subseteq \mathcal{U}$가 있다. $U = c + p^n\widehat{\mathbb{Z}}_p$이면 $U$의 두 점 사이의 거리 가운데 가장 큰 것이 $p^{-n}$이므로($c$와 $c + p^n$) $n$은 $U$가 정한다. $\mathcal{F}$는 공집합이 아닌 유한집합이므로 그 원소들이 정하는 $n$ 가운데 가장 큰 것이 있다. 그것을 $N$이라 하자.

$x \equiv y \pmod{p^N}$이라 하자. $x$가 속하는 $U \in \mathcal{F}$를 잡고 $U = c + p^n\widehat{\mathbb{Z}}_p$로 쓰면 $n \le N$이므로
$$
\begin{aligned}
y - c &= (y - x) + (x - c) \\
&\in p^n\widehat{\mathbb{Z}}_p
\end{aligned}
$$
이다. 곧 $y \in U$이고 $f(x) = f(y)$이다. 모든 $x \in \widehat{\mathbb{Z}}_p$는 $0, 1, \dots, p^N - 1$ 가운데 하나와 법 $p^N$으로 합동이므로 $f$의 값은 $f(0), \dots, f(p^N - 1)$뿐이다.

**2.** $x \ne 0$인 $x \in \widehat{\mathbb{Z}}_p$에 $x$에서 $p$의 지수 $k(x)$를 대응시키자. $|y - x|_p < |x|_p$이면 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (ii)에 의해 $|y|_p = |x|_p$, 곧 $k(y) = k(x)$이므로 이 함수는 연속이다. 값은 정수이고 $k(p^n) = n$이므로 값이 무한히 많다. $\widehat{\mathbb{Z}}_p - \{0\}$은 콤팩트하지 않아서 1을 쓸 수 없다.
:::

:::exercise[p진 정수환에서 자신으로 가는 거리를 보존하는 사상]
1. $T : \widehat{\mathbb{Z}}_p \to \widehat{\mathbb{Z}}_p$가 모든 $x$, $y$에서 $|T(x) - T(y)|_p = |x - y|_p$를 만족하면 $T$는 전사임을 보여라.
2. $T : \mathbb{Q}_p \to \mathbb{Q}_p$가 모든 $x$, $y$에서 $|T(x) - T(y)|_p = |x - y|_p$를 만족해도 $T$는 전사임을 보여라.
3. $p$진 거리를 준 자연수 전체의 집합 $\mathbb{N}$에서 자신으로 가는, 거리를 보존하지만 전사가 아닌 함수를 하나 들어라.
:::

:::solution
**1.** $y \in \widehat{\mathbb{Z}}_p$라 하자. 먼저 모든 자연수 $n$에서 $T(a) \equiv y \pmod{p^n}$인 정수 $a$가 있음을 보인다. $0 \le a, b < p^n$인 정수 $a$, $b$가 $T(a) \equiv T(b) \pmod{p^n}$을 만족하면
$$
\begin{aligned}
|a - b|_p &= |T(a) - T(b)|_p \\
&\le p^{-n}
\end{aligned}
$$
이므로 $a \equiv b \pmod{p^n}$, 곧 $a = b$이다. 따라서 $a$에 $\operatorname{red}_n(T(a))$를 대응시키는 함수는 원소가 $p^n$개인 집합 $\{0, 1, \dots, p^n - 1\}$에서 원소가 $p^n$개인 집합 $\mathbb{Z}_{p^n}$으로의 단사이다. 이 함수가 어떤 원소를 빠뜨리면 원소가 $p^n - 1$개인 집합으로의 단사가 되어 [[pigeonhole-principle|비둘기집 원리]]의 2번에 어긋난다. 그러므로 전사이고, $\operatorname{red}_n(T(a)) = \operatorname{red}_n(y)$인 $a$가 있다.

$T$는 연속이므로 [[compactness-of-p-adic-integers|p진 정수환의 콤팩트성]]의 (1)과 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $T(\widehat{\mathbb{Z}}_p)$는 콤팩트하고, [[compact-subsets-of-p-adic-numbers|p진수체의 콤팩트 집합]]의 (1)의 (ii)에 의해 $\mathbb{Q}_p$에서 닫혀 있다. $y \notin T(\widehat{\mathbb{Z}}_p)$라면 [[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (i)에 의해 $y + p^n\widehat{\mathbb{Z}}_p$가 $T(\widehat{\mathbb{Z}}_p)$와 만나지 않는 자연수 $n$이 있는데, 이것은 앞에서 보인 것과 어긋난다. 따라서 $T$는 전사이다.

**2.** $y \in \mathbb{Q}_p$라 하고, $|y - T(0)|_p \le p^k$인 자연수 $k$를 잡자. $x \in \widehat{\mathbb{Z}}_p$에 대하여
$$
T_1(x) = p^k\bigl(T(p^{-k}x) - T(0)\bigr)
$$
로 두자. $x, x' \in \widehat{\mathbb{Z}}_p$이면 $|p^k|_p = p^{-k}$이므로
$$
\begin{aligned}
&|T_1(x) - T_1(x')|_p \\
&\quad = p^{-k}\,|p^{-k}x - p^{-k}x'|_p \\
&\quad = |x - x'|_p
\end{aligned}
$$
이다. $T_1(0) = 0$이므로 $|T_1(x)|_p = |x|_p \le 1$이고, $T_1$은 $\widehat{\mathbb{Z}}_p$에서 자신으로 가는 거리를 보존하는 함수이다. $p^k(y - T(0)) \in \widehat{\mathbb{Z}}_p$이므로 1에 의해 $T_1(x) = p^k(y - T(0))$인 $x \in \widehat{\mathbb{Z}}_p$가 있고, 이때 $T(p^{-k}x) = y$이다.

**3.** $T(x) = x + 1$로 두자. $|T(x) - T(y)|_p = |x - y|_p$이지만 $T(x) = 1$인 자연수 $x$는 없다. 1의 증명에서 쓴 콤팩트성이 $\mathbb{N}$에는 없다. 자연수의 상 $T(\mathbb{N})$은 $1$에 얼마든지 가까운 수 $1 + p^n$을 품지만 $1$을 품지 않는다.
:::

:::exercise[두 집합의 합이 닫혀 있을 조건]
$A, B \subseteq \mathbb{Q}_p$에 대하여 $A + B = \{a + b : a \in A,\ b \in B\}$로 두자.

1. $A$가 닫혀 있고 $B$가 콤팩트하면 $A + B$는 닫혀 있음을 보여라.
2. $A$와 $B$가 콤팩트하면 $A + B$도 콤팩트함을 보여라.
3. $A = \{p^{-n} : n \in \mathbb{N}\}$과 $B = \{p^n - p^{-n} : n \in \mathbb{N}\}$은 닫혀 있지만 $A + B$는 닫혀 있지 않음을 보여라.
:::

:::solution
**1.** $x \notin A + B$라 하고 $D = \{x - a : a \in A\}$로 두자. [[topology-of-p-adic-numbers|p진수체의 위상]]의 (7)에 의해 $t$에 $x - t$를 대응시키는 함수는 위상동형사상이므로 $D$는 닫혀 있다. $b \in B$가 $D$에 속하면 $b = x - a$, 곧 $x = a + b \in A + B$가 되므로 $B \cap D = \emptyset$이다.

$b \in B$와 자연수 $n$으로 $b + p^n\widehat{\mathbb{Z}}_p$라 쓸 수 있고 $D$와 만나지 않는 집합을 모두 모은 집합족을 $\mathcal{U}$라 하자. 원소는 모두 열린집합이다. $b \in B$이면 $b$는 열린집합 $\mathbb{Q}_p - D$의 점이므로 같은 항목의 (3)의 (i)에 의해 $b + p^n\widehat{\mathbb{Z}}_p \in \mathcal{U}$인 자연수 $n$이 있다. 따라서 $\mathcal{U}$는 $B$를 덮고, $B$를 덮는 유한 부분족 $\mathcal{F}$가 있다. $b + p^n\widehat{\mathbb{Z}}_p$의 두 점 사이의 가장 큰 거리가 $p^{-n}$이므로 $n$은 이 집합이 정한다. $\mathcal{F}$의 원소들이 정하는 $n$ 모두 이상인 자연수 $N$을 잡자($\mathcal{F} = \emptyset$이면 $N = 1$로 둔다).

$x + p^N\widehat{\mathbb{Z}}_p$는 $A + B$와 만나지 않는다. $h \in p^N\widehat{\mathbb{Z}}_p$이고 $x + h = a + b$($a \in A$, $b \in B$)라 하자. $b$가 속하는 $U \in \mathcal{F}$를 잡고 $U$가 정하는 수를 $n$이라 하면 $n \le N$이므로
$$
x - a = b - h \in b + p^n\widehat{\mathbb{Z}}_p = U
$$
이다. 마지막 등식은 같은 항목의 (1)의 (iii)이다. 그런데 $x - a \in D$이므로 $U \cap D = \emptyset$에 어긋난다. 따라서 $A + B$의 여집합은 (3)의 (i)에 의해 열려 있고, $A + B$는 닫혀 있다.

**2.** [[compact-subsets-of-p-adic-numbers|p진수체의 콤팩트 집합]]의 (1)의 (ii)에 의해 $A$는 닫혀 있고, 1에 의해 $A + B$는 닫혀 있다. 또 $A$와 $B$는 유계이므로 (1)의 (i)에 의해 $A \subseteq p^{-k}\widehat{\mathbb{Z}}_p$, $B \subseteq p^{-l}\widehat{\mathbb{Z}}_p$인 자연수 $k$, $l$이 있다. $m$을 $k$와 $l$ 가운데 큰 수라 하면 $A + B \subseteq p^{-m}\widehat{\mathbb{Z}}_p$이다. 따라서 $A + B$는 닫혀 있고 유계이므로 콤팩트하다.

**3.** $m < n$인 자연수에 대하여 $|p^{-m} - p^{-n}|_p = p^n \ge p^2$이다. $B$에서도 $|p^m - p^n|_p < 1$이므로 서로 다른 번호의 두 원소 사이의 거리는 $p^n \ge p^2$이다. 따라서 $A$와 $B$에서는 서로 다른 두 원소의 거리가 $1$보다 크고, $y + \widehat{\mathbb{Z}}_p$ 꼴의 집합은 $A$의 원소를 많아야 하나 갖는다. $y \notin A$이면 그 하나가 있더라도 $y$와 다르므로, 충분히 큰 자연수 $m$에서 $y + p^m\widehat{\mathbb{Z}}_p$는 $A$와 만나지 않는다. 곧 $A$는 닫혀 있다. $B$도 같다.

$p^n = p^{-n} + (p^n - p^{-n}) \in A + B$이고 $n$번째 항이 $p^n$인 수열은 $0$으로 수렴한다. 그러나 $0 \notin A + B$이다. $p^{-m} + p^n - p^{-n} = 0$이라면 $p^{-m} = p^{-n} - p^n$이고, 양변의 절댓값은 $p^m$과 $p^n$이므로 $m = n$이다. 그러면 $p^n = 0$이 되어 모순이다. 따라서 $0$은 $A + B$에 속하지 않는 폐포의 점이고 $A + B$는 닫혀 있지 않다.
:::

:::exercise[자릿수가 0 과 1 뿐인 3진 정수]
$3$진 전개의 모든 자릿수가 $0$이나 $1$인 $x \in \widehat{\mathbb{Z}}_3$ 전체의 집합을 $A$라 하자.

1. $A$는 $\mathbb{Q}_3$의 콤팩트 부분집합임을 보여라.
2. $A$는 $c + 3^n\widehat{\mathbb{Z}}_3$($c \in \mathbb{Q}_3$, $n$은 정수) 꼴의 집합을 하나도 포함하지 않음을 보여라.
3. $\widehat{\mathbb{Z}}_3$의 모든 원소는 $A$의 원소 둘의 합임을 보여라.
:::

:::solution
**1.** $A \subseteq \widehat{\mathbb{Z}}_3$이므로 $A$는 유계이다. $x \in \widehat{\mathbb{Z}}_3$이 $A$에 속하지 않으면 $3^k$의 자리의 자릿수가 $2$인 $k \ge 0$이 있다. $y \in x + 3^{k+1}\widehat{\mathbb{Z}}_3$이면 [[p-adic-expansion|p진 전개]]의 (3)의 (i)에 의해 $y$의 $3^k$의 자리의 자릿수도 $2$이므로 $y \notin A$이다. $x \in \mathbb{Q}_3$이 $\widehat{\mathbb{Z}}_3$에 속하지 않으면 $x + \widehat{\mathbb{Z}}_3$은 $\widehat{\mathbb{Z}}_3$과 만나지 않고, 따라서 $A$와도 만나지 않는다. [[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (i)에 의해 $A$의 여집합은 열려 있다. 곧 $A$는 닫혀 있고 유계이므로 [[compact-subsets-of-p-adic-numbers|p진수체의 콤팩트 집합]]의 (1)의 (ii)에 의해 콤팩트하다.

**2.** $c + 3^n\widehat{\mathbb{Z}}_3 \subseteq A$라 하자. $n < 0$이면 $c + \widehat{\mathbb{Z}}_3$도 $A$에 포함되므로 $n \ge 0$이라 해도 된다. $c \in A$이고, $c$의 자릿수를 $d_k$라 하자. $3^n$의 자리의 자릿수만 $2$로 바꾼 자릿수열을 전개로 갖는 $3$진 정수를 $y$라 하자. $c$와 $y$는 처음 $n$개의 자릿수가 같으므로 $|y - c|_3 \le 3^{-n}$, 곧 $y \in c + 3^n\widehat{\mathbb{Z}}_3$이다. 그러나 $y$는 자릿수 $2$를 가지므로 $A$에 속하지 않는다. 모순이다.

**3.** $x \in \widehat{\mathbb{Z}}_3$의 자릿수를 $d_k$라 하자. $d_k \ge 1$이면 $e_k = 1$, $d_k = 0$이면 $e_k = 0$으로 두고 $f_k = d_k - e_k$로 둔다. $d_k = 0, 1, 2$일 때 $(e_k, f_k)$는 차례로 $(0, 0)$, $(1, 0)$, $(1, 1)$이므로 $e_k$와 $f_k$는 모두 $0$이나 $1$이다. p진 전개의 (2)에 의해 이 자릿수열을 전개로 갖는 $u, v \in A$가 있다. 모든 $n$에서 부분합이
$$
\sum_{k=0}^{n-1} d_k 3^k = \sum_{k=0}^{n-1} e_k 3^k + \sum_{k=0}^{n-1} f_k 3^k
$$
를 만족하므로, [[continuity-of-field-operations|절댓값과 극한]]의 (2)에 의해 극한에서 $x = u + v$이다.

예를 들어 $2 = 1 + 1$이고, 모든 자릿수가 $2$인 $-1$은 모든 자릿수가 $1$인 $-\dfrac{1}{2}$ 둘의 합이다. 공을 하나도 포함하지 않는 집합이라도 둘을 더하면 $\widehat{\mathbb{Z}}_3$ 전체가 될 수 있다.
:::
