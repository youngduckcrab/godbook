---
title: 이상적분과 극한의 순서
title_en: Limits of Improper Integrals
aliases: [이상적분과 극한의 순서 바꾸기, 이상적분의 극한, 하나의 함수로 눌린 함수열의 이상적분, interchange of limit and improper integral]
kind: theorem
field: real-analysis
msc: ["26A42", "40A30"]
level: undergrad
summary: "연속인 복소수값 함수의 열이 모든 닫힌 부분구간 위에서 고르게 수렴하고, 이상적분이 수렴하는 하나의 함수 g 가 모든 항의 절댓값을 누르면, 극한함수의 이상적분은 절대수렴하고 이상적분의 극한과 같다. 오차를 닫힌구간 위의 차와 g 의 꼬리로 어림하는 식을 함께 진술한다."
requires: [improper-integral-of-complex-valued-function, integral-of-complex-valued-function, modulus-of-complex-number, convergence-of-complex-sequences, continuous-map, uniform-convergence, continuity-of-complex-operations, uniform-convergence-and-complex-valued-integrals, complex-triangle-inequality, limits-preserve-inequalities, riemann-integral, addition-law-of-complex-exponential, p-integrals, fundamental-theorem-for-complex-valued-functions, archimedean-property, well-ordering-principle]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: "6.2절 Interchange of limits, Theorem 6.2.4 (p.237); 6.2.5소절 Exercises, Exercise 6.2.15 (p.244), Exercise 6.2.22 (p.245)"
    checked: original
    note: "출처 Exercise 6.2.15 는 ℝ 의 모든 [−k, k] 위에서 고르게 수렴하는 함수열의 극한이 연속이고, 닫힌구간 위의 적분이 극한의 적분으로 간다는 것을 증명하게 한다. 이 항목의 (1)의 연속과, (2)의 증명에서 [c, d] 위의 적분을 다루는 단계가 이것과 같은 내용이다. Exercise 6.2.22 는 0 으로 고르게 수렴하는데 ℝ 위의 이상적분이 모두 1 인 함수열을 찾게 한다. 반례 '0 으로 고르게 수렴하는데 이상적분은 모두 1 인 함수열'이 그 물음의 [0, ∞) 꼴이다. 닫힌구간 위에서 극한과 적분의 순서를 바꾸는 정리는 출처 Theorem 6.2.4 이다."
  - ref: laugesen-harmonic-analysis
    loc: "14장 (p.80), 16장 (p.96)"
    checked: original
    note: "출처는 푸리에 변환의 연속(p.80)과 반전 공식(p.96)에서 극한과 적분의 순서를 'by dominated convergence'로 바꾼다. 출처의 적분은 르베그 적분이고 그 정리는 점별 수렴만 요구한다. 이 항목은 이상적분에 대한 것이고, 연속과 닫힌 부분구간 위의 고른 수렴을 가정한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이상적분의 구간, 복소수값 함수와 실함수의 국소 적분가능, 이상적분 $\int_J$와 그 수렴, 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. 닫힌구간 위의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이고, 복소수의 절댓값은 [[modulus-of-complex-number]], 복소수열의 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다. $\mathbb{R}$의 부분집합과 $\mathbb{C}$에는 보통의 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]], "$[c, d]$ 위에서" 고르게 수렴한다는 것은 [[uniform-convergence|고른 수렴]]의 것이다. $|f|$, $f - h$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이다.

$J$가 이상적분의 구간, $(f_n)$이 연속함수 $f_n : J \to \mathbb{C}$의 열, $f : J \to \mathbb{C}$가 함수, $g : J \to \mathbb{R}$가 국소 적분가능한 함수라 하고 다음을 가정하자.

- (가) $c < d$인 $J$의 모든 원소 $c$, $d$에서 $(f_n)$은 $[c, d]$ 위에서 $f|_{[c, d]}$로 고르게 수렴한다.
- (나) 모든 자연수 $n$과 $J$의 모든 원소 $x$에서 $|f_n(x)| \le g(x)$이고, $\int_J g$는 수렴한다.

그러면 다음이 성립한다.

1. $f$는 연속이고 $J$의 모든 원소 $x$에서 $|f(x)| \le g(x)$이며, $f$와 모든 $f_n$의 이상적분은 절대수렴한다.
2. $n$번째 항이 $\int_J |f_n - f|$인 실수열은 $0$으로 수렴하고, $n$번째 항이 $\int_J f_n$인 복소수열은 $\int_J f$로 수렴한다. 곧
   $$
   \lim_{n \to \infty} \int_J f_n = \int_J f
   $$
   이다.
3. (오차의 어림) 모든 자연수 $n$과 $c < d$인 $J$의 모든 원소 $c$, $d$에서
   $$
   \begin{aligned}
   &\Bigl|\int_J f_n - \int_J f\Bigr| \\
   &\quad \le \int_J |f_n - f| \\
   &\quad \le \int_c^d |f_n - f| \\
   &\qquad + 2\Bigl(\int_J g - \int_c^d g\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Intervals of improper integration, local integrability of complex-valued and real functions, improper integrals $\int_J$, their convergence and absolute convergence are those of the entry on the improper integral of a complex-valued function. Integrals over closed intervals are those of the entry on the integral of a complex-valued function, and the modulus and convergence of complex sequences are those of their entries. Subsets of $\mathbb{R}$ and $\mathbb{C}$ carry their usual metrics; continuity is that of the entry on continuous maps between topological spaces, and uniform convergence "on $[c, d]$" is that of the entry on uniform convergence. The functions $|f|$ and $f - h$ are those of the preamble of the entry on continuity of complex operations.

Let $J$ be an interval of improper integration, $(f_n)$ a sequence of continuous functions $f_n : J \to \mathbb{C}$, $f : J \to \mathbb{C}$ a function, and $g : J \to \mathbb{R}$ a locally integrable function, and assume the following.

- (a) For all elements $c < d$ of $J$, $(f_n)$ converges uniformly to $f|_{[c, d]}$ on $[c, d]$.
- (b) $|f_n(x)| \le g(x)$ for every natural number $n$ and every element $x$ of $J$, and $\int_J g$ converges.

Then the following hold.

1. $f$ is continuous, $|f(x)| \le g(x)$ for every element $x$ of $J$, and the improper integrals of $f$ and of all $f_n$ converge absolutely.
2. The real sequence with $n$th term $\int_J |f_n - f|$ converges to $0$, and the complex sequence with $n$th term $\int_J f_n$ converges to $\int_J f$. That is,
   $$
   \lim_{n \to \infty} \int_J f_n = \int_J f.
   $$
3. (Error estimate) For every natural number $n$ and all elements $c < d$ of $J$,
   $$
   \begin{aligned}
   &\Bigl|\int_J f_n - \int_J f\Bigr| \\
   &\quad \le \int_J |f_n - f| \\
   &\quad \le \int_c^d |f_n - f| \\
   &\qquad + 2\Bigl(\int_J g - \int_c^d g\Bigr).
   \end{aligned}
   $$
:::

## 직관

닫힌구간에서는 고른 수렴만 있으면 적분과 극한의 순서를 바꿀 수 있습니다. 구간의 길이가 유한하므로 높이의 오차가 작아지면 넓이의 오차도 작아집니다. 이상적분에서는 사정이 다릅니다. 높이가 아무리 낮아져도 옆으로 그만큼 길게 퍼지면 넓이는 줄지 않습니다. 밀가루 반죽을 얇게 밀어도 반죽의 양은 그대로인 것과 같습니다.

(나)의 $g$는 반죽이 퍼질 수 있는 틀입니다. 모든 $f_n$이 같은 틀 안에 있고 틀의 전체 넓이가 유한하면, 넓은 $[c, d]$ 바깥에 남은 틀의 넓이는 얼마든지 작게 할 수 있습니다. 그 바깥에서 $f_n$과 $f$가 어떻게 다르든 오차는 틀의 남은 넓이의 두 배를 넘지 못합니다. $[c, d]$ 안쪽은 닫힌구간이므로 고른 수렴이 처리합니다. (3)의 두 항이 이 안쪽과 바깥쪽입니다.

고른 수렴을 $J$ 전체에서 요구하지 않는 것도 중요합니다. 끝 가까이에서 수렴이 고르지 않아도 닫힌 부분구간마다 고르기만 하면 됩니다.

## 증명

:::idea
(3)을 먼저 얻는다. $|f_n - f| \le 2g$이므로 꼬리의 어림을 $|f_n - f|$에 쓴다. (2)는 $[c, d]$를 먼저 정하고 $n$을 나중에 크게 하는 것이다.
:::

:::hint
$\varepsilon$이 주어지면 $g$의 꼬리가 $\varepsilon/4$보다 작은 $[c, d]$를 먼저 잡습니다. 이 $[c, d]$는 $n$과 관계없습니다.
:::

:::proof
"이상적분 (n)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 번호이다.

**1의 증명.** $c < d$가 $J$의 원소이면 $f_n|_{[c, d]}$는 연속이고 $f|_{[c, d]}$로 고르게 수렴하므로 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (2)에 의해 $f|_{[c, d]}$는 연속이다. 이상적분 (1)의 (iii)에 의해 $f$는 연속이다. $x \in J$라 하자. $J$는 서로 다른 두 원소를 가지므로 $x$를 원소로 갖는 $J$ 안의 $[c, d]$가 있고, $f_n(x)$는 $f(x)$로 수렴한다. [[complex-triangle-inequality]]의 (4)에 의해 $|f_n(x)|$는 $|f(x)|$로 수렴하고, 모든 항이 $g(x)$ 이하이므로 [[limits-preserve-inequalities]]의 (3)에 의해 $|f(x)| \le g(x)$이다. $f$와 $f_n$은 연속이므로 국소 적분가능하고(이상적분 (1)의 (ii)), 이상적분 (6)의 (i)에 의해 그 이상적분은 절대수렴한다.

**3의 증명.** $n$과 $c < d$를 잡고 $h = f_n - f$로 두자. $h$는 연속이고 $|h| \le |f_n| + |f| \le 2g$이다. $2g$는 국소 적분가능하고 이상적분은 $2\int_J g$로 수렴한다(이상적분 (2), (5)). 이상적분 (6)의 (i)에 의해 $h$의 이상적분은 절대수렴하고, 이상적분 (5)와 함께
$$
\begin{aligned}
\Bigl|\int_J f_n - \int_J f\Bigr| &= \Bigl|\int_J h\Bigr| \\
&\le \int_J |h|
\end{aligned}
$$
이다. 이것이 첫째 부등식이다. 이상적분 (8)의 (i)을 $\iota \circ |h|$와 $2g$에 쓰면
$$
\int_J |h| - \int_c^d |h| \le 2\int_J g - 2\int_c^d g
$$
이고, 옮겨 적으면 둘째 부등식이다.

**2의 증명.** $\varepsilon > 0$이라 하자. 이상적분 (8)의 (ii)에 의해 $J$의 원소 $c < d$가 있어 $\int_J g - \int_c^d g < \varepsilon/4$이다. (가)에 의해 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 $[c, d]$의 모든 $x$에서 $|f_n(x) - f(x)| < \varepsilon/(4(d - c))$이다. 그런 $n$에서 $\int_c^d |f_n - f| \le \varepsilon/4$이므로([[riemann-integral]]의 (2)) (3)에 의해
$$
\int_J |f_n - f| \le \frac{\varepsilon}{4} + 2 \cdot \frac{\varepsilon}{4} < \varepsilon
$$
이다. 따라서 $\int_J |f_n - f|$는 $0$으로 수렴한다. (3)의 첫째 부등식에 의해 $|\int_J f_n - \int_J f| < \varepsilon$이기도 하므로 [[convergence-of-complex-sequences]]의 (1)에 의해 $\int_J f_n$은 $\int_J f$로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[회전이 느려지는 감쇠 함수]
$[0, \infty)$에서 $f_n(x) = \exp(-x + ix/n)$, $f(x) = \exp(-x)$, $g(x) = \exp(-x)$로 둡시다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|f_n(x)| = \exp(-x) = g(x)$이고 [[p-integrals]]의 (4)에 의해 $\int_0^\infty g = 1$이므로 (나)가 성립합니다. $0 \le x \le d$이면
$$
\begin{aligned}
|f_n(x) - f(x)| &\le |\exp(ix/n) - 1| \\
&= \Bigl|\int_0^{x/n} i\exp(is)\,ds\Bigr| \\
&\le \frac{x}{n} \le \frac{d}{n}
\end{aligned}
$$
이므로([[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)) (가)도 성립합니다. (2)에 의해 $\int_0^\infty f_n$은 $\int_0^\infty f = 1$로 수렴합니다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 예시에서 $c_0 = -1 + i/n$으로 두면 $\int_0^\infty f_n = 1/(1 - i/n)$이고, 이것이 $1$로 가는 것과 맞습니다.
:::

:::counterexample[0 으로 고르게 수렴하는데 이상적분은 모두 1 인 함수열]
$[0, \infty)$에서 $f_n(x) = \frac{1}{n}\exp(-x/n)$으로 둡시다. $0 \le f_n(x) \le \frac{1}{n}$이므로 $(f_n)$은 $[0, \infty)$ 전체에서 $0$으로 고르게 수렴합니다. 그런데 [[p-integrals]]의 (4)에 의해 $\int_0^\infty f_n = \frac{1}{n} \cdot n = 1$이므로 이상적분의 극한은 $1$이고, 극한함수의 이상적분은 $0$입니다. (가)는 성립하므로 (나)를 만족하는 $g$가 없습니다. 고른 수렴을 $J$ 전체에서 얻어도 (나)를 빼면 결론이 나오지 않을 수 있습니다.
:::

## 확인 질문

:::check[0 보다 큰 실수 x 에서 값이 exp(−x)/(1 + inx) 인 함수들의 이상적분은 어디로 수렴하는가?]
$0$으로 수렴합니다. $J = (0, \infty)$, $f = 0$, $g(x) = \exp(-x)$로 둡니다. $|1 + inx| \ge 1$이므로 (나)가 성립합니다. $0 < c \le x \le d$이면 $|1 + inx| \ge nx \ge nc$이므로 $|f_n(x)| \le \frac{1}{nc}$이고, $[c, d]$ 위에서 $0$으로 고르게 수렴합니다. 같은 식을 $[0, \infty)$에서 보면 $f_n(0) = 1$이라 점별 극한이 $0$에서 연속이 아니고, $[0, d]$ 위의 고른 수렴이 깨집니다. $0$을 뺀 구간에서는 $0$에 닿는 닫힌 부분구간이 없으므로 이 문제가 생기지 않습니다.
:::

:::check[위의 반례에서 모든 항을 누르면서 이상적분이 수렴하는 g 가 없다는 것을 직접 보일 수 있는가?]
그렇습니다. $x \ge 1$이면 $x \le n \le 2x$인 자연수 $n$이 있습니다($x$ 이상인 자연수 가운데 가장 작은 $n$은 [[archimedean-property]]과 [[well-ordering-principle]]에 의해 있고, $n < x + 1 \le 2x$를 만족합니다). 그 $n$에서 $f_n(x) = \frac{1}{n}\exp(-x/n) \ge \frac{\exp(-1)}{2x}$이므로, 모든 $f_n$을 누르는 $g$는 $x \ge 1$에서 $g(x) \ge \frac{\exp(-1)}{2x}$입니다. [[p-integrals]]의 (1)에 의해 $[1, \infty)$ 위의 $1/x$의 이상적분은 발산하므로 비교하면 $g$의 이상적분도 수렴할 수 없습니다.
:::
