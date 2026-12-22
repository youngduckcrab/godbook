---
title: 초거리 공간의 코시 수열
title_en: Cauchy Sequences in an Ultrametric Space
aliases: [이웃한 항의 거리로 하는 코시 판정, 절댓값이 일정해지는 수열, Cauchy criterion in ultrametric spaces]
kind: proposition
field: topology
msc: ["54E35", "12J25", "40A05"]
level: undergrad
summary: "초거리 공간의 수열이 코시 수열인 것은 정확히 이웃한 두 항의 거리가 0 으로 갈 때이다. 코시 수열이 한 점으로 수렴하지 않으면 그 점까지의 거리는 어느 번호부터 일정하다. 따라서 비아르키메데스 절댓값을 준 체에서 0 으로 수렴하지 않는 코시 수열의 절댓값은 어느 번호부터 변하지 않는다. 실수에서는 이웃한 두 항의 차가 0 으로 가도 코시 수열이 아닐 수 있다."
requires: [ultrametric-space, metric-space, cauchy-sequence-in-metric-space, complete-metric-space, convergence-in-metric-spaces, sequence-in-a-space, limit-of-sequence, absolute-value-on-a-field, non-archimedean-absolute-value, p-adic-absolute-value, p-adic-limits-in-the-rationals, harmonic-series-diverges, series-and-partial-sums, cauchy-iff-convergent, finite-sums-in-a-ring, metric-space-examples]
proof: full
sources:
  - ref: semmes-p-adic-numbers
    loc: "p.4, 식 (24)와 그 뒤의 문단; p.5, 식 (30)–(34)와 그 사이의 문단"
    checked: original
    note: "출처는 유리수체의 p진 거리에서, 코시 수열이면 이웃한 두 항의 차가 0 으로 간다는 것은 보통 거리에서도 성립하고 거꾸로는 p진 거리에서 초거리 부등식 때문에 성립한다고 적는다. 식 (31)은 p진수체에서의 같은 진술이다. (1)은 이것을 아무 초거리 공간에서 진술한 것이다. 식 (32), (33)은 |x − y| < |x| 이면 |x| = |y| 라는 것으로, (3)의 (i)의 증명이 쓰는 사실이다. 그 뒤의 문단은 p진수의 급수가 일반항이 0 으로 갈 때 수렴한다고 적는다."
  - ref: caruso-p-adic-computations
    loc: "1.1.4 Completeness, Corollary 1.3 과 증명, p.7"
    checked: original
    note: "출처의 진술은 p진수의 급수가 수렴하는 것이 정확히 일반항이 0 으로 갈 때라는 것이다. 증명은 부분합이 코시 수열임을 초거리 부등식으로 보이는 것이고, (1)의 증명도 같은 길이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Analytic perspective 절, Ultrametric space 소절의 Proposition '|x_k|_p → 0 iff convergence of series', tex/calculus/p-adic.tex:404–425"
    checked: original
    note: "출처는 p진수의 급수에서 같은 진술을 하고 실수의 조화급수와 대비한다. 증명은 법 p, 법 p² 으로 부분합의 나머지가 차례로 정해진다는 것이다. (4)는 조화급수의 부분합으로 이 대비를 적은 것이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2 Completeness, Corollary 14.2.4 의 증명, p.148; 20장 Exercises, 연습문제 9, p.209"
    checked: original
    note: "출처는 비아르키메데스 절댓값의 완비화에서 값의 집합이 늘지 않는다는 것을 보이면서 |b − c| < |b| 이면 |b| = |c| 라는 것을 쓴다. (3)의 (i)도 이 사실에서 나온다. 연습문제 9 는 계승으로 만든 급수가 N진수의 공간에서 수렴함을 보이라는 것으로, 예시 '항이 p진으로 0에 가는 급수'와 같은 발상이다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/PadicNumbers.lean:180 (stationary)"
    checked: original
    note: "유리수의 p진 코시 수열이 0 으로 가지 않으면 어느 번호부터 p진 절댓값이 일정하다는 정리로, (3)의 (ii)의 p진 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
[[ultrametric-space|초거리 공간]] $(X, d)$에 거리위상을 준다. $(x_n)$은 $X$의 [[sequence-in-a-space|수열]]이고, 코시 수열은 [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 것이다.

1. (코시 수열의 판정) $(x_n)$이 코시 수열인 것은 정확히 $n$번째 항이 $d(x_n, x_{n+1})$인 실수열이 $0$으로 수렴할 때이다. $(X, d)$가 [[complete-metric-space|완비]]이면 $(x_n)$이 수렴하는 것도 정확히 그때이다.
2. (한 점까지의 거리는 일정해진다) $y \in X$라 하자.
   - (i) $(x_n)$이 코시 수열이고 $y$로 수렴하지 않으면, 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $d(x_n, y) = d(x_M, y)$이다. 이 값은 $0$보다 크다.
   - (ii) $(x_n)$이 $x$로 수렴하고 $x \ne y$이면, 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $d(x_n, y) = d(x, y)$이다.
3. (비아르키메데스 절댓값) $K$가 체이고 $|\cdot|$이 $K$ 위의 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]이며 $(x_n)$이 $K$의 수열이라 하자.
   - (i) $(x_n)$이 $x \in K$로 수렴하고 $x \ne 0$이면, 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $|x_n| = |x|$이다.
   - (ii) $(x_n)$이 코시 수열이고 $0$으로 수렴하지 않으면, 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $|x_n| = |x_M| > 0$이다.
4. (실수에서는 다르다) 보통 거리를 준 $\mathbb{R}$에서 [[harmonic-series-diverges|조화급수]]의 부분합 수열은 이웃한 두 항의 거리가 $0$으로 수렴하지만 코시 수열이 아니다.
:::

:::english
Give an ultrametric space $(X, d)$ the metric topology, and let $(x_n)$ be a sequence in $X$.

1. (Criterion for Cauchy sequences) $(x_n)$ is a Cauchy sequence if and only if the real sequence with $n$th term $d(x_n, x_{n+1})$ converges to $0$. If $(X, d)$ is complete, this is also exactly the condition for $(x_n)$ to converge.
2. (The distance to a point becomes constant) Let $y \in X$.
   - (i) If $(x_n)$ is a Cauchy sequence that does not converge to $y$, there is a natural number $M$ such that $d(x_n, y) = d(x_M, y)$ for all natural numbers $n \ge M$. This value is greater than $0$.
   - (ii) If $(x_n)$ converges to $x$ and $x \ne y$, there is a natural number $M$ such that $d(x_n, y) = d(x, y)$ for all natural numbers $n \ge M$.
3. (Non-archimedean absolute values) Let $K$ be a field, $|\cdot|$ a non-archimedean absolute value on $K$, and $(x_n)$ a sequence in $K$.
   - (i) If $(x_n)$ converges to $x \in K$ and $x \ne 0$, there is a natural number $M$ such that $|x_n| = |x|$ for all natural numbers $n \ge M$.
   - (ii) If $(x_n)$ is a Cauchy sequence that does not converge to $0$, there is a natural number $M$ such that $|x_n| = |x_M| > 0$ for all natural numbers $n \ge M$.
4. (The real numbers behave differently) In $\mathbb{R}$ with the usual metric, the distance between consecutive partial sums of the harmonic series converges to $0$, but the sequence of partial sums is not a Cauchy sequence.
:::

## 직관

코시 수열의 정의는 멀리 떨어진 번호의 두 항도 서로 가까울 것을 요구합니다. 실수에서는 이웃한 항끼리만 가까워서는 모자랍니다. 작은 걸음도 쌓이면 멀리 가기 때문이고, 조화급수의 부분합이 바로 그런 수열입니다.

초거리 공간에서는 걸음이 쌓이지 않습니다. $m$번째 항에서 $n$번째 항까지의 거리는 그 사이의 걸음 가운데 가장 긴 것을 넘지 못합니다. 그러니 걸음의 길이가 $0$으로 가기만 하면 코시 수열입니다. 급수로 말하면 부분합의 걸음이 곧 급수의 항이므로, 항이 $0$으로 가는지만 보면 됩니다.

(2)와 (3)은 극한에 다가가는 모습이 실수와 다르다는 것을 보여 줍니다. 실수의 수열이 $5$로 갈 때 그 절댓값은 대개 $5$에 조금씩 다가갑니다. 비아르키메데스 절댓값에서는, 극한이 $0$이 아니면, 절댓값이 다가가지 않고 어느 순간 정확히 같아집니다. 극한과의 차이가 극한의 크기보다 작아지면, 그 차이는 크기에 아무 영향을 주지 못하기 때문입니다.

## 증명

:::idea
(1)은 여러 걸음을 가장 긴 걸음 하나로 누르는 초거리 공간의 성질입니다. (2)는 삼각형의 두 변의 길이가 다르면 나머지 변이 긴 쪽과 같다는 성질에서 나옵니다.
:::

:::hint
(2)의 (i)에서 $(x_n)$이 $y$로 수렴하지 않는다는 것을 $\varepsilon$으로 적고, 그 $\varepsilon$을 코시 수열의 조건에 넣어 봅시다.
:::

:::proof
**(1).** $(x_n)$이 코시 수열이고 $\varepsilon$이 양의 실수라 하자. 코시 수열의 정의의 $M$을 잡으면 $n \ge M$일 때 $n + 1 \ge M$이므로 $d(x_n, x_{n+1}) < \varepsilon$이다. 곧 $d(x_n, x_{n+1})$은 $0$으로 수렴한다. 이쪽은 아무 거리공간에서나 성립한다.

거꾸로 $d(x_n, x_{n+1})$이 $0$으로 수렴한다고 하고 $\varepsilon$이 양의 실수라 하자. 자연수 $M$이 있어 $k \ge M$인 모든 자연수 $k$에서 $d(x_k, x_{k+1}) < \varepsilon$이다. $M \le m < n$이면 [[ultrametric-space|초거리 공간]]의 (5)에 의해 $d(x_m, x_n) < \varepsilon$이다. $m = n$이면 거리는 $0$이고, $n < m$이면 거리의 대칭성을 쓴다. 따라서 $(x_n)$은 코시 수열이다. 완비인 경우의 문장은 [[complete-metric-space|완비 거리공간]]의 (1)이다.

**(2).** (i) $(x_n)$이 $y$로 수렴하지 않으므로 [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 (1)에 의해, 양의 실수 $\varepsilon$이 있어 모든 자연수 $N$에 대하여 $k \ge N$이고 $d(x_k, y) \ge \varepsilon$인 자연수 $k$가 있다. $(x_n)$은 코시 수열이므로 이 $\varepsilon$에 대하여 자연수 $N$이 있어 $n, k \ge N$이면 $d(x_n, x_k) < \varepsilon$이다. 이 $N$에 대하여 $M \ge N$이고 $d(x_M, y) \ge \varepsilon$인 자연수 $M$을 잡는다. $n \ge M$이면
$$
d(x_n, x_M) < \varepsilon \le d(x_M, y)
$$
이므로 [[ultrametric-space|초거리 공간]]의 (2)의 (i)에 의해 $d(x_n, y) = d(x_M, y)$이고, 이 값은 $\varepsilon$ 이상이다.

(ii) $x \ne y$이므로 $d(x, y) > 0$이다. 자연수 $M$이 있어 $n \ge M$이면 $d(x_n, x) < d(x, y)$이고, [[ultrametric-space|초거리 공간]]의 (2)의 (i)에 의해 $d(x_n, y) = d(x, y)$이다.

**(3).** [[ultrametric-space|초거리 공간]]의 (3)에 의해 $|\cdot|$이 정하는 거리를 준 $K$는 초거리 공간이고, [[absolute-value-on-a-field|체 위의 절댓값]]의 (7)의 (i)에 의해 $d(z, 0) = |z|$이다. (2)를 $y = 0$으로 쓰면 된다.

**(4).** 부분합 수열을 $(s_n)$이라 하면 $|s_{n+1} - s_n| = (n + 1)^{-1}$이고 이것은 $0$으로 수렴한다([[harmonic-series-diverges|조화급수의 발산]]의 (2)와 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)). $(s_n)$은 같은 (2)에 의해 발산하므로 [[cauchy-iff-convergent|코시 수열은 수렴한다는 정리]]에 의해 코시 수열이 아니다.
:::

## 예시와 반례

:::example[항이 p진으로 0에 가는 급수]
$p$가 소수이고 $\mathbb{Q}$에 $p$진 거리를 줄 때 $x_n = \sum_{k=1}^{n} k\,p^k$라 합시다. $|x_{n+1} - x_n|_p = |n + 1|_p\,|p^{n+1}|_p \le p^{-(n+1)}$이므로 (1)에 의해 $(x_n)$은 $p$진 코시 수열입니다. 극한이 무엇인지, 유리수 안에 극한이 있는지 모르는 채로도 코시 수열이라는 것을 바로 알 수 있습니다.
:::

:::example[절댓값이 일정해지는 모습]
$x_n = 6 + 3^n$은 $3$진으로 $6$에 수렴합니다. $x_1 = 9$이므로 $|x_1|_3 = 1/9$이지만, $n \ge 2$이면 $|3^n|_3 \le 1/9 < 1/3 = |6|_3$이므로 $|x_n|_3 = 1/3$입니다. 첫 항에서만 다르고 둘째 항부터는 극한의 절댓값과 똑같습니다.
:::

:::counterexample[0으로 수렴하는 수열]
(3)의 (i)에서 $x \ne 0$이라는 가정은 뺄 수 없습니다. $x_n = p^n$은 $p$진으로 $0$에 수렴하지만([[p-adic-limits-in-the-rationals|유리수체 안의 p진 극한의 예]]의 (1)의 (ii)) $|x_n|_p = p^{-n}$은 어느 번호부터도 일정하지 않습니다.
:::

:::counterexample[실수에서 1로 수렴하는 수열]
보통 거리를 준 $\mathbb{R}$은 초거리 공간이 아니고 (3)도 성립하지 않습니다. $x_n = 1 + 1/n$은 $1$로 수렴하지만 $|x_n| = 1$인 $n$이 하나도 없습니다.
:::

## 확인 질문

:::check[초거리 공간의 수열이 모든 자연수 $n$에서 $d(x_n, x_{n+1}) \le 1/n$을 만족합니다. $d(x_{10}, x_{1000})$은 얼마 이하라고 말할 수 있을까요?]
$1/10$ 이하입니다. $10 \le k < 1000$이면 $d(x_k, x_{k+1}) \le 1/k \le 1/10$이므로 [[ultrametric-space|초거리 공간]]의 (5)를 $c = 1/10$로 쓰면 됩니다. 걸음이 $990$번이지만 더할 필요가 없습니다.
:::

:::check[초거리 공간의 수열이 모든 자연수 $n$에서 $d(x_n, x_{n+1}) = 2^{-n}$을 만족합니다. $d(x_5, x_9)$는 정확히 얼마일까요?]
$2^{-5}$입니다. $6 \le k < 9$이면 $d(x_k, x_{k+1}) \le 2^{-6}$이므로 $d(x_6, x_9) \le 2^{-6}$입니다. $d(x_5, x_6) = 2^{-5}$는 이보다 크므로 [[ultrametric-space|초거리 공간]]의 (2)의 (i)에 의해 $d(x_5, x_9) = 2^{-5}$입니다.
:::
