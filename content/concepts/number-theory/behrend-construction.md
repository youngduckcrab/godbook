---
title: 베렌트의 구성
title_en: Behrend's Construction
aliases: [베렌트의 정리, 베렌트 집합, Behrend's theorem, Behrend set, large progression-free sets of integers]
kind: theorem
field: number-theory
msc: ["11B25", "11B30"]
level: undergrad
summary: 1 부터 N 까지의 정수에는 세 항 등차수열이 없으면서 원소가 N·2^(−5√log₂N) 개 이상인 집합이 있다. 고차원 격자점 가운데 원점에서의 거리가 같은 것들을 진법의 자릿수로 읽어 정수로 옮긴다.
requires: [three-term-progression-free-sets, division-theorem, counting-by-fibres, number-of-functions, sum-over-a-finite-set, floor-function, natural-logarithm, real-power, square-root-exists, power-of-a-real-number, mathematical-induction, order-properties-of-reals]
proof: full
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/AP/Three/Behrend.lean:110 (sphere), 133 (map), 175 (threeAPFree_sphere), 244 (exists_large_sphere), 261 (bound_aux'), 480 (roth_lower_bound)"
    checked: original
    note: "반지름이 같은 격자점을 진법의 자릿수로 읽는 구성과 비둘기집 원리를 형식화하고, 자연로그로 쓴 하한 N·exp(−4√log N) 을 증명한다. 자릿수의 밑은 2d − 1 이고, (1)은 밑을 2M 으로 둔 같은 구성이다. bound_aux' 가 계산으로 다듬기 전의 하한으로, (1)에 해당한다. (2)의 상수는 밑이 2 인 로그로 쓰고 여기서 따로 계산한 것이다."
  - ref: zhang-roth-type-theorems
    loc: "3.2. Roth's Theorem and the Relative Version in the Primes, Theorem 3.7 과 그 다음 문단, p. 4"
    checked: original
    note: "하한을 상수를 밝히지 않은 꼴로 적고, 고차원의 구면 위의 서로 다른 세 점은 한 직선 위에 있지 않다는 생각과 밑이 2d − 1 인 자릿수로 쓴 집합을 소개한다. 비둘기집 원리로 큰 집합이 나온다고만 적고 계산은 싣지 않는다."
  - ref: green-wolf-behrend-construction
    loc: "1. Introduction, p. 1"
    checked: original
    note: "베렌트의 구성을 꼼꼼히 분석해 얻는 하한과 엘킨이 그것을 개선한 하한을 적는다. 역사와 맥락의 뒷문장이 이 자리의 두 식을 따른다."
  - ref: green-finite-field-models
    loc: "4. Roth's Theorem and the iteration method, p. 6; p. 8"
    checked: original
    note: "베렌트의 예가 1946년의 것이라고 적는다. 역사와 맥락의 첫 문장의 근거이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
세 항 등차수열이 없는 집합과 $\mathrm{r}_{\mathrm{AP}}(N)$은 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]], $\ln$은 [[natural-logarithm|자연로그]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $x > 0$에 대하여 $\log_2 x = \frac{\ln x}{\ln 2}$로 쓴다. 곧 $2^{\log_2 x} = x$이다.

1. (구면의 구성) $d$, $M$, $N$이 자연수이고 $(2M)^d \le N$이면
   $$
   \mathrm{r}_{\mathrm{AP}}(N) \ge \frac{M^d}{dM^2}
   $$
   이다.
2. (베렌트의 하한) 모든 자연수 $N$에서
   $$
   \mathrm{r}_{\mathrm{AP}}(N) \ge N \cdot 2^{-5\sqrt{\log_2 N}}
   $$
   이다.
:::

:::english
Here $\mathrm{r}_{\mathrm{AP}}(N)$ is the largest size of a subset of $\{1, \dots, N\}$ without three-term arithmetic progressions, and $\log_2 x = \frac{\ln x}{\ln 2}$ for $x > 0$.

1. (Construction from spheres) If $d$, $M$, $N$ are positive integers with $(2M)^d \le N$, then
   $$
   \mathrm{r}_{\mathrm{AP}}(N) \ge \frac{M^d}{dM^2}.
   $$
2. (Behrend's lower bound) For every positive integer $N$,
   $$
   \mathrm{r}_{\mathrm{AP}}(N) \ge N \cdot 2^{-5\sqrt{\log_2 N}}.
   $$
:::

## 직관

원 위의 두 점을 이은 선분의 가운데 점은 원의 안쪽에 있습니다. 원 위에 다시 올라오지 못합니다. 그래서 원 위의 점들에는 "한 점이 다른 두 점의 한가운데"인 일이 없습니다. 차원이 높은 구면에서도 마찬가지입니다. 구면은 세 항 등차수열이 없는 집합의 자연스러운 예입니다.

우리가 바라는 것은 정수의 집합입니다. 그래서 $d$차원의 격자점 $(x_1, \dots, x_d)$를 자릿수로 삼아 정수 하나로 읽습니다. 성분을 모두 $M$보다 작게 하고 진법의 밑을 $2M$으로 하면, 두 점을 더할 때 받아올림이 없습니다. 그러면 정수에서의 $x + y = 2z$가 격자점에서의 $x + y = 2z$와 같은 말이 되고, 구면의 성질이 정수로 넘어옵니다.

성분이 $0$ 이상 $M$ 미만인 격자점은 $M^d$개이고, 원점에서의 거리의 제곱이 될 수 있는 값은 $dM^2$개 이하입니다. 그러니 어느 한 구면에는 격자점이 평균 이상, 곧 $\frac{M^d}{dM^2}$개 이상 놓입니다. $d$를 키우면 $\frac{1}{dM^2}$의 손실이 줄고, 대신 밑을 $2M$으로 잡느라 생기는 $2^{-d}$의 손실이 커집니다. $d$를 $\sqrt{\log_2 N}$쯤으로 잡으면 두 손실이 비슷해집니다.

## 증명

:::idea
(1)은 $\{0, 1, \dots, M - 1\}^d$의 점을 성분의 제곱의 합에 따라 나누어 가장 큰 묶음을 고르고, $2M$진법의 자릿수로 읽는다. (2)는 $d$를 $\sqrt{\log_2 N}$ 이상인 가장 작은 정수로 잡는다.
:::

:::hint
$x + y = 2z$이고 $x$, $y$, $z$의 성분의 제곱의 합이 모두 $k$이면 $\sum (x_i - y_i)^2$은 얼마인가?
:::

:::hint
$u = \sqrt{\log_2 N}$으로 쓰면 $N = 2^{u^2}$이다. $u \le 5$이면 (2)의 오른쪽은 $1$ 이하이다.
:::

:::proof
**(1)** $D = \{0, 1, \dots, M - 1\}^d$라 하고 $x \in D$에 대하여
$$
\begin{aligned}
\phi(x) &= 1 + \sum_{i=1}^{d} x_i(2M)^{i-1}, \\
|x|^2 &= \sum_{i=1}^{d} x_i^2
\end{aligned}
$$
으로 둔다.

*자릿수의 유일성.* $v, w \in \{0, 1, \dots, 2M - 1\}^d$이고 $\sum_i v_i(2M)^{i-1} = \sum_i w_i(2M)^{i-1}$이면 $v = w$이고, 이 합은 $0$ 이상 $(2M)^d - 1$ 이하이다. $d$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $d = 1$이면 분명하다. $d \ge 2$이면 합은 $v_1 + 2M\sum_{i=2}^{d} v_i(2M)^{i-2}$이므로, [[division-theorem|나눗셈 정리]]에 의해 $2M$으로 나눈 나머지 $v_1$과 몫이 합으로 정해진다. 몫에 귀납 가정을 쓴다. 합은 $(2M - 1) + 2M\bigl((2M)^{d-1} - 1\bigr) = (2M)^d - 1$ 이하이다.

따라서 $\phi$는 $D$에서 단사이고 그 값은 $1$ 이상 $(2M)^d \le N$ 이하이다.

*구면의 상.* 정수 $k$에 대하여 $D_k = \{x \in D : |x|^2 = k\}$라 하자. $\phi(D_k)$에는 세 항 등차수열이 없다. $x, y, z \in D_k$이고 $\phi(x) + \phi(y) = 2\phi(z)$라 하면
$$
\begin{aligned}
&\sum_{i=1}^{d} (x_i + y_i)(2M)^{i-1} \\
&\qquad = \sum_{i=1}^{d} 2z_i(2M)^{i-1}
\end{aligned}
$$
이고, $x_i + y_i$와 $2z_i$는 $0$ 이상 $2M - 2$ 이하이므로 자릿수의 유일성에 의해 모든 $i$에서 $x_i + y_i = 2z_i$이다. 그러면
$$
\begin{aligned}
\sum_{i=1}^{d} (x_i - y_i)^2 &= 2|x|^2 + 2|y|^2 \\
&\qquad - \sum_{i=1}^{d} (2z_i)^2 \\
&= 2k + 2k - 4k = 0
\end{aligned}
$$
이므로 $x = y$이고, $2z_i = 2x_i$에서 $z = x$이다.

*큰 구면.* $x \in D$이면 $|x|^2$은 $0$ 이상 $d(M - 1)^2$ 이하인 정수이다. 그 값의 개수 $d(M - 1)^2 + 1$은 $dM^2$ 이하이다. $dM^2 - d(M - 1)^2 = d(2M - 1) \ge 1$이기 때문이다. $|D| = M^d$이므로([[number-of-functions|함수의 개수]]의 (3)), 모든 $k$에서 $|D_k| < \frac{M^d}{dM^2}$이면 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|D| < M^d$가 되어 모순이다. 따라서 $|D_k| \ge \frac{M^d}{dM^2}$인 $k$가 있고, $\phi(D_k) \subseteq \{1, \dots, N\}$은 원소가 $|D_k|$개이며 세 항 등차수열이 없다.

**(2)** $u = \sqrt{\log_2 N}$이라 하자. $N = 2^{u^2}$이고 (2)의 오른쪽은 $2^{u^2 - 5u}$이다. $u \le 5$이면 $u(u - 5) \le 0$이므로 오른쪽은 $1$ 이하이고, $\mathrm{r}_{\mathrm{AP}}(N) \ge 1$이다.

$u > 5$라 하자. $d$를 $u$ 이상인 가장 작은 정수라 하면 $u \le d < u + 1$이고 $d \ge 6$이다. $t = N^{1/d} = 2^{u^2/d}$로 두자. $\frac{u^2}{d} > \frac{u^2}{u + 1} > u - 1 > 4$이므로 $t > 16$이다. $M = \bigl\lfloor \frac t2 \bigr\rfloor$로 두면([[floor-function|바닥 함수]]) $(2M)^d \le t^d = N$이고
$$
M > \frac t2 - 1 > \frac t2 - \frac{t}{16} = \frac{7t}{16}
$$
이다. (1)에 의해
$$
\mathrm{r}_{\mathrm{AP}}(N) \ge \frac{M^{d-2}}{d} \ge \frac1d\Bigl(\frac{7}{16}\Bigr)^{d-2}t^{d-2}
$$
이다. 세 인수를 $2$의 거듭제곱으로 어림한다.

- $d \ge u$이므로 $t^{d-2} = 2^{u^2 - 2u^2/d} \ge 2^{u^2 - 2u}$이다.
- $16^5 = 1048576 < 1075648 = 2^6 \cdot 7^5$이므로 $\frac{7}{16} > 2^{-1.2}$이다. $d - 2 < u - 1$이므로 $\bigl(\frac{7}{16}\bigr)^{d-2} \ge 2^{-1.2(u - 1)}$이다.
- $d \le 2^{d-1}$이고 $d - 1 < u$이므로 $\frac1d > 2^{-u}$이다.

지수를 더하면
$$
\begin{aligned}
&(u^2 - 2u) - 1.2(u - 1) - u \\
&\quad = u^2 - 4.2u + 1.2 \ge u^2 - 5u
\end{aligned}
$$
이므로 $\mathrm{r}_{\mathrm{AP}}(N) \ge 2^{u^2 - 5u}$이다.
:::

## 예시와 반례

:::example[3차원의 구면 하나]
$d = 3$, $M = 3$이면 $D = \{0, 1, 2\}^3$의 점은 $27$개이고 밑은 $6$입니다. 성분의 제곱의 합이 $5$인 점은 $0, 1, 2$를 늘어놓은 $6$개입니다. 이것을 $1 + x_1 + 6x_2 + 36x_3$으로 읽으면
$$
\{9, 14, 39, 49, 74, 79\}
$$
이고 여기에는 세 항 등차수열이 없습니다. 예컨대 $9 + 49 = 58$의 절반 $29$와 $39 + 79 = 118$의 절반 $59$는 집합에 없습니다. (1)이 보장하는 원소의 개수는 $\frac{27}{27} = 1$뿐이니, 작은 경우에 (1)은 실제보다 많이 낮은 값을 줍니다.
:::

:::example[자릿수가 0 과 1 뿐인 집합과 견주기]
$3$진법의 자릿수가 $0$과 $1$뿐인 수에 $1$을 더한 것들에는 세 항 등차수열이 없습니다. 가장 큰 원소가 $N$ 이하가 되게 자릿수를 $m$개 쓰면 원소는 $2^m$개이고, 대략 $N^{\log_3 2} \approx N^{0.63}$입니다. (2)의 하한은 $N$의 지수가 $1$보다 작은 어떤 거듭제곱보다도 결국 커집니다. $N = 2^{u^2}$에서 $N^{c}$는 $2^{cu^2}$이고, $c < 1$이면 $u^2 - 5u > cu^2$인 것은 $u > \frac{5}{1 - c}$일 때이기 때문입니다.
:::

:::counterexample[받아올림이 있을 때]
밑을 $2M$보다 작게 잡으면 구면의 성질이 정수로 넘어오지 않을 수 있습니다. $d = 2$, $M = 6$에서 성분의 제곱의 합이 $25$인 점 $(5, 0)$, $(3, 4)$, $(4, 3)$, $(0, 5)$를 밑 $2$로 읽어 $1 + x_1 + 2x_2$를 계산하면 $6, 12, 11, 11$입니다. 서로 다른 두 점이 같은 수가 되어 $\phi$가 단사조차 아닙니다.
:::

## 역사와 맥락

베렌트의 예는 1946년의 것입니다(Green의 글 4절). Green과 Wolf의 글은 베렌트의 구성을 꼼꼼히 분석하면 $\frac{1}{\log^{1/4}N} \cdot \frac{N}{2^{2\sqrt2\sqrt{\log_2 N}}}$의 상수배 이상을 얻는다고 적고, 엘킨(Elkin)이 앞의 인수를 $\log^{1/4}N$으로 개선한 결과의 짧은 증명을 싣습니다.

## 확인 질문

:::check[(1)에서 $d = 1$이나 $M = 1$이면 무엇이 되나요?]
$d = 1$이면 오른쪽이 $\frac1M$이고 $M = 1$이면 $\frac1d$입니다. 둘 다 $1$ 이하이므로 원소가 하나인 집합으로 이미 성립합니다. 구면이 쓸모 있으려면 $M^{d-2} > d$는 되어야 합니다.
:::

:::check[로스 정리와 이 정리는 서로 어긋나지 않나요?]
어긋나지 않습니다. 로스 정리는 $\frac{\mathrm{r}_{\mathrm{AP}}(N)}{N}$이 $0$으로 간다고 말하고, 이 정리는 그 비가 $2^{-5\sqrt{\log_2 N}}$보다 빨리 작아지지는 않는다고 말합니다. $2^{-5\sqrt{\log_2 N}}$도 $0$으로 갑니다.
:::
