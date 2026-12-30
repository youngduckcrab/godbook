---
title: 축소비의 지수와 상자 차원의 위 어림
title_en: The Similarity Exponent and an Upper Bound for the Box Dimension
aliases: [축소비의 지수, 닮음 차원, 멈춤 낱말, similarity dimension, similarity exponent, Moran equation, stopping words]
kind: theorem
field: measure-theory
msc: ["28A80", "26A48"]
level: undergrad
summary: "축소비들의 s제곱의 합이 1 이 되는 지수 s 가 정확히 하나 있다. 조각이 정해진 눈금보다 처음으로 작아지는 자리에서 낱말을 끊으면 그런 낱말들의 무게의 합이 1 이고 개수가 눈금의 거듭제곱으로 눌린다. 이것으로 끌개의 위 상자 차원이 그 지수 이하라는 것을 증명한다."
requires: [iterated-function-system, attractor-of-an-iterated-function-system, address-map, covering-number-at-a-scale, box-dimension, probability-on-infinite-sequences, stationary-measure-on-sequences, set-algebra-probability, finite-product-of-reals, sum-over-a-finite-set, real-power, natural-logarithm, differentiable-implies-continuous, continuity-of-sum-and-product, intermediate-value-theorem, geometric-sequence-limit, number-of-functions, diameter, complete-metric-space, compact-metric-closed-and-bounded, lipschitz-map]
proof: full
sources:
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2)"
    checked: original
    note: "출처는 닮음사상들의 축소비의 s제곱의 합이 1 인 양수 s 를 similarity dimension 이라 부르고, 길이가 같은 낱말의 조각들로 덮어 하우스도르프 차원이 그 수 이하임을 쉽게 확인할 수 있다고 적는다. 이 항목은 닮음사상이 아닌 축소 사상도 허락하고, 하우스도르프 차원 대신 위 상자 차원을 누르며, 그러기 위해 길이가 아니라 조각의 크기로 낱말을 끊는다. 출처는 하우스도르프 차원이 그 수보다 작아지는 두 까닭으로, 그 수가 공간의 차원보다 큰 경우와 두 사상(또는 길이가 같은 두 낱말의 합성)이 같은 경우를 든다. 반례 '조각이 겹치면 상자 차원이 지수보다 작을 수 있다'의 두 예가 차례로 이 두 경우이다. 사상이 하나이면 방정식의 해가 0 이므로 0 이상인 s 로 적었다. (1)–(4)의 증명은 이 사이트의 도구로 썼다."
  - ref: michelucci-hausdorff-examples
    loc: "Definition 3.5, 식 (24), (25) (p.12), 3.6절 식 (30) (p.13)"
    checked: original
    note: "같은 방정식으로 정한 수와, 축소비가 모두 같을 때의 식이 있다. (1)의 (iii)이 뒤의 것이다. (30)은 칸토어의 삼분 집합에서 이 수가 log 2/log 3 이라는 것이고, 확인 질문 '비가 1/3 인 사상 두 개의 멈춤 낱말'의 지수와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$은 자연수이고 $S = \{1, \dots, N\}$이다. 낱말, 빈 낱말, $S^{\mathbb{N}}$, 기둥집합 $[u]$와 "낱말 $v$가 $u$로 시작한다"는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이고, 양수의 거듭제곱 $a^t$은 [[real-power|양수의 실수 거듭제곱]], $\ln$은 [[natural-logarithm|자연로그]], 지름 $\operatorname{diam}$은 [[diameter]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이고 $|W|$는 유한집합 $W$의 원소의 개수이다. $r_1, \dots, r_N$은 $0 < r_i < 1$인 실수이고 $r_{\min} = \min_i r_i$, $r_{\max} = \max_i r_i$이다. 길이 $n$인 낱말 $u$에 대하여 $r_u = r_{u_1} r_{u_2} \cdots r_{u_n}$으로 쓴다. 빈 낱말에서는 $1$이다.

1. (축소비의 지수)
   - (i) $\sum_{i=1}^{N} r_i^s = 1$인 실수 $s$가 정확히 하나 있고 $s \ge 0$이다. 이 $s$를 $r_1, \dots, r_N$의 **축소비의 지수**, 줄여서 **지수**라 한다. $N = 1$이면 $s = 0$이고 $N \ge 2$이면 $s > 0$이다.
   - (ii) 실수 $t$에 대하여 $t > s$인 것은 정확히 $\sum_{i=1}^{N} r_i^t < 1$일 때이다.
   - (iii) $r_1 = \dots = r_N = r$이면 $s = \dfrac{\ln N}{\ln (1/r)}$이다.

**멈춤 낱말.** 길이가 $1$ 이상인 낱말 $u$에서 끝 글자를 뗀 낱말을 $u^-$로 쓴다. $0 < \delta < 1$인 실수 $\delta$에 대하여
$$
W_\delta = \{u : r_u \le \delta < r_{u^-}\}
$$
로 정하고($u$는 길이가 $1$ 이상인 낱말이다), 그 원소를 눈금 $\delta$의 **멈춤 낱말**(stopping word)이라 한다.

2. (멈춤 낱말의 셈) $0 < \delta < 1$이고 $s$가 $r_1, \dots, r_N$의 지수라 하자.
   - (i) $S^{\mathbb{N}}$의 모든 열은 $W_\delta$의 낱말 정확히 하나로 시작한다. $W_\delta$는 유한집합이고, $S^{\mathbb{N}}$은 $[u]$($u \in W_\delta$)들의 서로소인 합집합이다. $W_\delta$의 서로 다른 두 낱말은 어느 쪽도 다른 쪽으로 시작하지 않는다.
   - (ii) 모든 $u \in W_\delta$에서 $r_{\min}\,\delta < r_u \le \delta$이다.
   - (iii) $\sum_{u \in W_\delta} r_u^s = 1$이다.
   - (iv) $\delta^{-s} \le |W_\delta| \le (r_{\min}\,\delta)^{-s}$이다.
3. (끌개의 위 어림) $\mathbf{f} = (f_1, \dots, f_N)$이 공집합이 아닌 완비 거리공간 $X$ 위의 [[iterated-function-system|축소사상계]]이고 그 축소 상수가 $r_1, \dots, r_N$이라 하자. $K$는 그 [[attractor-of-an-iterated-function-system|끌개]]이고 $s$는 $r_1, \dots, r_N$의 지수이다.
   - (i) $0 < \delta < 1$이면
     $$
     K = \bigcup_{u \in W_\delta} f_u(K)
     $$
     이고, 모든 $u \in W_\delta$에서 $\operatorname{diam} f_u(K) \le \delta \operatorname{diam} K$이다.
   - (ii) $X$가 $\mathbb{R}^n$의 부분집합이고 거리가 부분공간 거리이면, $K$의 [[box-dimension|위 상자 차원]]은 $\overline{\dim}_{\mathrm B} K \le \min\{n, s\}$를 만족한다. $X$가 $\mathbb{R}$의 부분집합이면 $n = 1$로 두고 같은 부등식이 성립한다.
4. (축소 상수가 $0$인 사상이 있을 때) $X$가 $\mathbb{R}^n$이나 $\mathbb{R}$의 공집합이 아닌 부분집합이고 부분공간 거리로 [[complete-metric-space|완비]]라 하자. $\mathbf{f} = (f_1, \dots, f_N)$이 $X$ 위의 축소사상계이고 그 축소 상수가 $c_1, \dots, c_N$이라 하자. $K$는 그 끌개이고 $I = \{i \in S : c_i > 0\}$이다. $I = \emptyset$이면 $K$는 유한집합이고 $\dim_{\mathrm B} K = 0$이다. $I \ne \emptyset$이면 $\overline{\dim}_{\mathrm B} K$는 $I$의 원소 $i$마다의 $c_i$들의 지수 이하이다.
:::

:::english
$N$ is a natural number and $S = \{1, \dots, N\}$. Words, the empty word, $S^{\mathbb{N}}$, the cylinders $[u]$ and "a word $v$ begins with $u$" are as in the entry on probabilities on spaces of infinite sequences, and $a^t$ is the real power of a positive number. $r_1, \dots, r_N$ are real numbers with $0 < r_i < 1$, $r_{\min} = \min_i r_i$ and $r_{\max} = \max_i r_i$. For a word $u$ of length $n$ we write $r_u = r_{u_1} r_{u_2} \cdots r_{u_n}$, which is $1$ for the empty word.

1. (The exponent)
   - (i) There is exactly one real number $s$ with $\sum_{i=1}^{N} r_i^s = 1$, and $s \ge 0$. It is called the **similarity exponent**, or simply the **exponent**, of $r_1, \dots, r_N$. If $N = 1$ then $s = 0$, and if $N \ge 2$ then $s > 0$.
   - (ii) For a real number $t$ we have $t > s$ if and only if $\sum_{i=1}^{N} r_i^t < 1$.
   - (iii) If $r_1 = \dots = r_N = r$, then $s = \dfrac{\ln N}{\ln (1/r)}$.

**Stopping words.** For a word $u$ of length at least $1$, $u^-$ denotes $u$ with its last letter removed. For a real number $\delta$ with $0 < \delta < 1$ put
$$
W_\delta = \{u : r_u \le \delta < r_{u^-}\},
$$
where $u$ ranges over words of length at least $1$. Its elements are the **stopping words** at scale $\delta$.

2. (Counting stopping words) Let $0 < \delta < 1$ and let $s$ be the exponent of $r_1, \dots, r_N$.
   - (i) Every sequence in $S^{\mathbb{N}}$ begins with exactly one word of $W_\delta$. The set $W_\delta$ is finite, and $S^{\mathbb{N}}$ is the disjoint union of the $[u]$ with $u \in W_\delta$. Of two distinct words of $W_\delta$ neither begins with the other.
   - (ii) $r_{\min}\,\delta < r_u \le \delta$ for every $u \in W_\delta$.
   - (iii) $\sum_{u \in W_\delta} r_u^s = 1$.
   - (iv) $\delta^{-s} \le |W_\delta| \le (r_{\min}\,\delta)^{-s}$.
3. (Upper bound for attractors) Let $\mathbf{f} = (f_1, \dots, f_N)$ be an iterated function system on a nonempty complete metric space $X$ with contraction constants $r_1, \dots, r_N$. Let $K$ be its attractor and $s$ the exponent of $r_1, \dots, r_N$.
   - (i) If $0 < \delta < 1$, then
     $$
     K = \bigcup_{u \in W_\delta} f_u(K),
     $$
     and $\operatorname{diam} f_u(K) \le \delta \operatorname{diam} K$ for every $u \in W_\delta$.
   - (ii) If $X$ is a subset of $\mathbb{R}^n$ with the subspace metric, then the upper box dimension of $K$ satisfies $\overline{\dim}_{\mathrm B} K \le \min\{n, s\}$. If $X$ is a subset of $\mathbb{R}$, the same holds with $n = 1$.
4. (Maps with contraction constant $0$) Let $\mathbf{f} = (f_1, \dots, f_N)$ be an iterated function system with contraction constants $c_1, \dots, c_N$ on a nonempty subset $X$ of $\mathbb{R}^n$ or of $\mathbb{R}$ that is complete in the subspace metric. Let $K$ be its attractor and $I = \{i \in S : c_i > 0\}$. If $I = \emptyset$, then $K$ is finite and $\dim_{\mathrm B} K = 0$. If $I \ne \emptyset$, then $\overline{\dim}_{\mathrm B} K$ is at most the exponent of the numbers $c_i$ with $i \in I$.
:::

## 직관

어떤 집합이 자신을 $r$배로 줄인 것 $N$개로 이루어져 있다고 합시다. 조각들이 겹치지 않는다면, 눈금을 $r$배로 줄일 때 조각이 $N$배 필요할 테니, 덮개 수가 $\delta^{-s}$ 꼴로 자란다면 $N = r^{-s}$, 곧 $N r^s = 1$이어야 합니다. 줄이는 비가 조각마다 다르면 이 식은 $r_1^s + \cdots + r_N^s = 1$이 됩니다. $r_i^s$을 $i$번째 조각이 전체에서 차지하는 무게로 읽으면, 무게의 합이 $1$이라는 말입니다. 무게의 합이 $1$이 되게 하는 지수는 하나뿐입니다((1)).

비가 서로 다르면 낱말의 길이로는 조각의 크기를 맞출 수 없습니다. 비가 $\frac12$과 $\frac14$인 두 사상에서 길이가 $3$인 낱말의 조각은 $\frac18$배로 줄어든 것도 있고 $\frac{1}{64}$배로 줄어든 것도 있습니다. 그래서 글자를 하나씩 읽어 가다가 조각이 눈금 $\delta$ 이하로 처음 작아지는 순간에 멈춥니다. 바로 앞에서는 아직 $\delta$보다 컸으므로 멈춘 조각은 너무 작지도 않습니다. 크기가 모두 $r_{\min}\delta$와 $\delta$ 사이에 듭니다.

멈춘 조각들의 무게를 모두 더하면 여전히 $1$입니다. 조각 하나를 그 안의 $N$개로 나누어도 무게의 합은 달라지지 않기 때문입니다. 무게가 저마다 $\delta^s$쯤이고 합이 $1$이니 개수는 $\delta^{-s}$쯤입니다((2)). 이만큼의 조각이 끌개를 덮으므로 상자 차원은 $s$를 넘지 못합니다((3)).

이것은 위에서만 누르는 어림입니다. 조각들이 겹치면 실제로 필요한 개수는 더 적을 수 있습니다.

## 증명

:::idea
(1)은 $\sum r_i^t$이 $t$의 순감소하는 연속함수라는 데서 나옵니다. (2)의 핵심은 무게 $r_u^s$이 글자를 서로 독립으로 고르는 확률에서 $[u]$의 확률과 같다는 것입니다. 전체의 확률이 $1$이므로 멈춤 낱말들의 무게의 합도 $1$입니다. (3)은 그 개수를 덮개 수에 넣고, (4)는 상수 $0$을 아주 작은 양수로 바꾸어 (3)을 씁니다.
:::

:::hint
$t = 0$에서 $\sum r_i^t$의 값은 얼마입니까? $t$가 크면 어떻게 됩니까?
:::

:::hint
열 $x$의 처음 $n$글자의 축소비 $r_{x_1 \cdots x_n}$은 $n$이 커질 때 어떻게 변합니까? $\delta$ 이하가 되는 가장 작은 $n$을 보십시오.
:::

:::hint
$\rho(i) = r_i^s$으로 정한 $\rho$의 베르누이 확률에서 $[u]$의 확률은 얼마입니까?
:::

:::proof
**1의 증명.** 실수 $t$에 대하여 $h(t) = \sum_{i=1}^{N} r_i^t$이라 하자. $0 < r_i < 1$이므로 [[real-power|실수 거듭제곱]]의 (6)의 (i)에 의해 각 $r_i^t$은 $t$의 순감소함수이고, 따라서 $h$도 순감소한다. 같은 항목의 (7)의 (i)과 [[differentiable-implies-continuous|미분가능하면 연속이라는 정리]]의 (2)에 의해 각 $r_i^t$은 $t$의 연속함수이고, [[continuity-of-sum-and-product|연속함수의 합과 곱]]에 의해 $h$도 연속이다. 또 $h(0) = N \ge 1$이다.

$h$가 순감소하므로 $h(s) = 1$인 $s$는 많아야 하나이다. $N = 1$이면 $h(0) = 1$이므로 $s = 0$이다. $N \ge 2$라 하자. $0 < r_{\max} < 1$이므로 [[geometric-sequence-limit|거듭제곱 수열의 극한]]의 (1)에 의해 $r_{\max}^m < \frac1N$인 자연수 $m$이 있고, 이때 $h(m) \le N r_{\max}^m < 1 < h(0)$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $h(s) = 1$이고 $0 < s < m$인 $s$가 있다. 이것으로 (i)이 증명되었다.

$h$가 순감소하므로 $t > s$이면 $h(t) < h(s) = 1$이고, $t \le s$이면 $h(t) \ge 1$이다. 이것이 (ii)이다. (iii)에서는 $N r^s = 1$, 곧 $r^s = N^{-1}$이고, 실수 거듭제곱의 (4)의 (i)에 의해 $s \ln r = -\ln N$이다. $\ln r = -\ln(1/r) \ne 0$이므로 식을 얻는다.

**2의 (i)과 (ii)의 증명.** $x \in S^{\mathbb{N}}$이라 하고 $a_n = r_{x_1 \cdots x_n}$으로 두자($a_0 = 1$). [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 $a_n = a_{n-1} r_{x_n}$이고 $0 < r_{x_n} < 1$이므로 $a_0 > a_1 > a_2 > \cdots > 0$이며, 귀납법으로 $a_n \le r_{\max}^n$이다. $r_{\max}^m \le \delta$인 자연수 $m$이 있으므로 $a_n \le \delta$인 $n$이 있고, 그 가운데 가장 작은 것을 $n_0$이라 하자. $a_0 = 1 > \delta$이므로 $n_0 \ge 1$이고 $a_{n_0} \le \delta < a_{n_0 - 1}$, 곧 $x_1 \cdots x_{n_0} \in W_\delta$이다. $1 \le n < n_0$이면 $a_n > \delta$이고, $n > n_0$이면 $a_{n-1} \le a_{n_0} \le \delta$이므로 이런 $n$에서 $x_1 \cdots x_n$은 $W_\delta$의 원소가 아니다. 따라서 $x$는 $W_\delta$의 낱말 정확히 하나로 시작한다.

위의 $m$은 $x$와 상관없이 잡을 수 있고 $n_0 \le m$이다. $u \in W_\delta$이면 $u$로 시작하는 열이 있고, 그 열의 $n_0$이 $u$의 길이이다. 따라서 $W_\delta$의 낱말의 길이는 모두 $m$ 이하이고, 길이가 $m$ 이하인 낱말은 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한 개이므로 $W_\delta$는 유한집합이다. 모든 열이 $W_\delta$의 낱말 정확히 하나로 시작하므로 $S^{\mathbb{N}}$은 $[u]$($u \in W_\delta$)들의 서로소인 합집합이다. $u, v \in W_\delta$이고 $v$가 $u$로 시작하면 $v$로 시작하는 열은 $u$와 $v$ 둘 다로 시작하므로 $u = v$이다.

$u \in W_\delta$의 끝 글자를 $i$라 하면 $r_u = r_{u^-} r_i > \delta\, r_i \ge r_{\min}\,\delta$이다. 이것이 (ii)이다.

**2의 (iii)과 (iv)의 증명.** $\rho(i) = r_i^s$으로 정하면 $\rho$의 값은 양수이고 합이 $1$이므로 $\rho$의 [[stationary-measure-on-sequences|베르누이 확률]] $\mu_\rho$가 있다. $\mu_\rho$에서 $[u]$의 확률은 $p_\rho(u) = r_{u_1}^s \cdots r_{u_n}^s$이고, 이것은 실수 거듭제곱의 (4)의 (iv)를 되풀이해 쓰면 $r_u^s$이다. (i)과 [[set-algebra-probability|집합대수 위의 확률]]의 (2)의 (ii)에 의해
$$
\begin{aligned}
1 &= \mu_\rho(S^{\mathbb{N}}) \\
&= \sum_{u \in W_\delta} \mu_\rho([u]) = \sum_{u \in W_\delta} r_u^s
\end{aligned}
$$
이다. $s \ge 0$이므로 (ii)와 실수 거듭제곱의 (6)의 (ii)에 의해 모든 $u \in W_\delta$에서 $(r_{\min}\,\delta)^s \le r_u^s \le \delta^s$이다. $u \in W_\delta$에 걸쳐 더하면
$$
|W_\delta|\,(r_{\min}\,\delta)^s \le 1 \le |W_\delta|\,\delta^s
$$
이고, 양쪽을 나누면 (iv)를 얻는다.

**3의 증명.** 축소사상계의 $c_u$는 여기서 $r_u$이다. [[attractor-of-an-iterated-function-system|끌개]]의 (1)과 (5)에 의해 $K = \operatorname{adr}(S^{\mathbb{N}})$이고 $\operatorname{adr}([u]) = f_u(K)$이다. $\operatorname{adr}$는 [[address-map|주소 사상]]이다. (2)의 (i)에 의해
$$
\begin{aligned}
K &= \operatorname{adr}\Bigl(\bigcup_{u \in W_\delta} [u]\Bigr) \\
&= \bigcup_{u \in W_\delta} f_u(K)
\end{aligned}
$$
이고, 끌개의 (5)에 의해 $\operatorname{diam} f_u(K) \le r_u \operatorname{diam} K \le \delta \operatorname{diam} K$이다.

(ii)를 보이자. 콤팩트 집합 $K$는 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합에 관한 정리]]의 (3)에 의해 유계이다. 지름은 바깥 공간을 $X$로 보든 $\mathbb{R}^n$으로 보든 같다. $D = \operatorname{diam} K$라 하자.

$D = 0$이면 [[diameter]]의 (3)에 의해 $K$는 한 점 집합이므로 [[box-dimension|상자 차원]]의 (4)의 (i)에 의해 상자 차원이 $0$이고, $s \ge 0$이다. $D > 0$이라 하자. $2^{-k} < D$인 자연수 $k$에 대하여 $\delta = 2^{-k}/D$로 두면 $0 < \delta < 1$이다. (i)에 의해 $K$는 지름이 $\delta D = 2^{-k}$ 이하인 집합 $|W_\delta|$개로 덮이므로, [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (1)의 (ii)와 (2)의 (iv)에 의해
$$
\begin{aligned}
\operatorname{cvn}_k(K) &\le |W_\delta| \\
&\le \Bigl(\frac{r_{\min}}{D}\, 2^{-k}\Bigr)^{-s} \\
&= \Bigl(\frac{D}{r_{\min}}\Bigr)^{s} 2^{ks}
\end{aligned}
$$
이다. 이 부등식은 충분히 큰 모든 $k$에서 성립하고 $2^{ks}$ 앞의 수는 $k$와 상관없는 양수이다. 상자 차원의 (1)의 (v)를 $b = 2$, $t = s$로 쓰면 $\overline{\dim}_{\mathrm B} K \le s$이다. $n$ 이하라는 것은 상자 차원의 (2)이다.

**4의 증명.** $I = \emptyset$이면 모든 $f_i$가 $0$-립시츠이므로 상이 한 점 집합이고, $K = \bigcup_{i \in S} f_i(K)$는 원소가 많아야 $N$개인, 공집합이 아닌 집합이다. 상자 차원의 (4)의 (i)에 의해 $\dim_{\mathrm B} K = 0$이다.

$I \ne \emptyset$이라 하고 $s$를 $c_i$($i \in I$)들의 지수라 하자. $t > s$인 실수 $t$를 하나 잡는다. $t > 0$이고, (1)의 (ii)에 의해 $\eta = 1 - \sum_{i \in I} c_i^t$은 양수이다. $\varepsilon = \min\left\{\frac12, \left(\frac{\eta}{N}\right)^{1/t}\right\}$로 두면 $0 < \varepsilon < 1$이고 $N \varepsilon^t \le \eta$이다. $i \in I$이면 $r_i = c_i$, $i \notin I$이면 $r_i = \varepsilon$으로 정하자. [[lipschitz-map|립시츠 사상]]의 (1)에 의해 각 $f_i$는 $r_i$-립시츠이므로, 같은 사상들을 축소 상수 $r_1, \dots, r_N$과 함께 축소사상계로 볼 수 있다. 끌개는 $\operatorname{Hut}_{\mathbf{f}}(K) = K$인 하나뿐인 공집합이 아닌 콤팩트 집합이므로 그대로 $K$이다. 또
$$
\begin{aligned}
\sum_{i=1}^{N} r_i^t &= \sum_{i \in I} c_i^t + (N - |I|)\,\varepsilon^t \\
&\le (1 - \eta) + \frac{N - |I|}{N}\,\eta < 1
\end{aligned}
$$
이다. $|I| \ge 1$이기 때문이다. (1)의 (ii)에 의해 $r_1, \dots, r_N$의 지수는 $t$보다 작고, (3)의 (ii)에 의해 $\overline{\dim}_{\mathrm B} K < t$이다. $t$는 $s$보다 큰 임의의 실수였으므로 $\overline{\dim}_{\mathrm B} K \le s$이다.
:::

## 예시와 반례

:::example[비가 1/2 과 1/4 인 두 사상]
$r_1 = \frac12$, $r_2 = \frac14$이라 합시다. $q = 2^{-s}$으로 두면 방정식은 $q + q^2 = 1$이고, 양수인 해는 $q = \frac{\sqrt5 - 1}{2}$입니다. 따라서 $s = \frac{\ln(1/q)}{\ln 2}$이고 약 $0.694$입니다.

$\delta = \frac14$의 멈춤 낱말은 $2$, $11$, $12$입니다. $r_2 = \frac14$과 $r_{11} = \frac14$, $r_{12} = \frac18$은 $\frac14$ 이하이고, 끝 글자를 떼면 $1$이나 $\frac12$이 되어 $\frac14$보다 큽니다. 무게의 합은 $q^2 + q^2 + q^3$인데, $q^2 + q^3 = q(q + q^2) = q$이므로 $q^2 + q = 1$입니다. (2)의 (iv)의 양 끝은 $q^{-2}$과 $q^{-4}$이고 약 $2.6$과 $6.9$이므로 개수 $3$은 그 사이에 있습니다.
:::

:::example[값이 하나뿐인 사상이 섞인 끌개]
$\mathbb{R}$에서 $f_1(x) = \frac{x}{2}$이고 $f_2$는 모든 점을 $1$로 보낸다고 합시다. $f_2$의 축소 상수는 $0$으로 잡습니다. $K = \{0\} \cup \{2^{-m} : m \ge 0\}$은 콤팩트 집합이고, $f_1(K)$는 $K$에서 $1$을 뺀 것이며 $f_2(K) = \{1\}$이므로 $K$가 끌개입니다. $I = \{1\}$이고 $\frac12$ 하나의 지수는 $0$이므로, (4)에 의해 $K$의 상자 차원은 $0$입니다. $K$는 무한집합입니다.

$f_2$의 축소 상수를 $\frac12$로 적어도 틀린 것은 아니지만, 그러면 두 비 $\frac12$, $\frac12$의 지수가 $1$이라 (3)에서 얻는 것은 상자 차원이 $1$ 이하라는 말뿐입니다. 축소 상수는 될 수 있는 대로 작게 잡는 것이 어림에 유리합니다.
:::

:::counterexample[조각이 겹치면 상자 차원이 지수보다 작을 수 있다]
$\mathbb{R}$에서 $f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x}{2} + \frac14$, $f_3(x) = \frac{x + 1}{2}$이라 합시다. $[0, 1]$의 상은 $\left[0, \frac12\right]$, $\left[\frac14, \frac34\right]$, $\left[\frac12, 1\right]$이고 합집합이 $[0, 1]$이므로 끌개는 $[0, 1]$이고 상자 차원은 $1$입니다. 그런데 비 $\frac12$ 셋의 지수는 $\frac{\ln 3}{\ln 2}$이고 $1$보다 큽니다. 겹친 조각들이 같은 자리를 거듭 덮기 때문입니다. (3)의 (ii)에서 $\min$ 안의 $n$이 일을 하는 경우이기도 합니다.

더 심한 경우로 $f_1$과 $f_2$가 둘 다 $x$를 $\frac{x}{2}$로 보내면 끌개는 $\{0\}$이고 상자 차원이 $0$인데, 두 비 $\frac12$, $\frac12$의 지수는 $1$입니다.
:::

## 확인 질문

:::check[비가 1/3 인 사상 두 개의 멈춤 낱말]
$N = 2$이고 $r_1 = r_2 = \frac13$일 때 지수는 얼마일까요? $\delta = \frac19$일 때와 $\delta = \frac{1}{10}$일 때 멈춤 낱말은 몇 개일까요?

---

지수는 $\frac{\ln 2}{\ln 3}$입니다. 길이 $n$인 낱말의 $r_u$는 $3^{-n}$이므로 멈춤 낱말은 $3^{-n} \le \delta < 3^{-(n-1)}$인 길이 $n$의 낱말 전부입니다. $\delta = \frac19$이면 $n = 2$라 $4$개이고, $\delta = \frac{1}{10}$이면 $n = 3$이라 $8$개입니다.
:::

:::check[사상이 하나뿐일 때]
$N = 1$이면 (2)와 (3)은 무엇을 말할까요?

---

낱말은 길이마다 하나뿐이고 지수는 $0$입니다. $W_\delta$의 원소는 $r_1^n \le \delta$인 가장 작은 $n$을 길이로 갖는 낱말 하나이고, 무게는 $r_u^0 = 1$입니다. (2)의 (iv)는 $1 \le 1 \le 1$입니다. (3)은 끌개의 상자 차원이 $0$이라는 것인데, 이때 끌개는 $f_1$의 고정점 하나로 된 집합입니다.
:::
