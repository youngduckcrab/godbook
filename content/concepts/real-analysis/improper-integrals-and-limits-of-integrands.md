---
title: 이상적분과 피적분함수의 극한
title_en: Improper Integrals and Limits of Integrands
aliases: [이상적분이 수렴하면 피적분함수는 0 으로 가는가, integrand of a convergent improper integral]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: a 부터 무한대까지의 이상적분이 수렴하고 피적분함수가 무한대에서 수렴하면 그 극한은 0 이고, 피적분함수가 무한대로 발산하면 이상적분도 무한대로 발산한다. 0 이상이고 단조감소인 함수의 이상적분이 수렴하면 f(x) 와 x f(x) 가 0 으로 간다. 0 이상이고 위로 유계가 아니며 무한대에서 수렴하지 않는 함수의 이상적분이 수렴할 수 있다는 것과, f 가 0 으로 가도 이상적분이 발산할 수 있다는 것도 보인다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, upper-bound-and-supremum, interval, unbounded-interval-notation, real-valued-function, sequence, sequence-diverges-to-infinity, comparison-test, derivative-and-monotonicity, natural-logarithm, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, changing-finitely-many-values, fundamental-theorem-of-calculus-second-form, integrals-with-logarithm-and-exponential, limit-at-infinity, limit-laws-at-infinity, function-diverges-to-infinity, limit-of-composition, limits-of-monotone-functions, limits-of-exponential-logarithm-and-powers, improper-integral, properties-of-improper-integrals, cauchy-criterion-for-improper-integrals, p-integrals, improper-integral-of-nonnegative-function, comparison-test-for-improper-integrals, conditionally-convergent-improper-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5.2 소절 연습문제 5.5.9, 5.5.10 (p.225); 5.5.1 소절 Proposition 5.5.13 의 증명 (p.223); 2.5절 연습문제 2.5.16 b) (p.99)
    checked: original
    note: "출처의 연습문제 5.5.9(p.225)는 [0, ∞) 위의 0 이상이고 감소하는 f 의 ∫_0^∞ f 가 유한하면 lim_{x→∞} f(x) = 0 임을 보이고(a), 그 역은 성립하지 않음을 보이라(b)고 한다. 이 항목의 (2)는 (a)를 시작점이 일반인 [a, ∞) 로 쓰고 x f(x) 도 0 으로 간다는 것을 더하며, (4)가 (b)의 예이다. 연습문제 5.5.10(p.225)은 0 이상이고 유계가 아닌 연속함수인데 ∫_0^∞ f 가 유한한 것을 찾으라고 하고, [k, k + 1] 위의 적분이 2^{−k} 보다 작게 하라는 힌트를 준다. 이 항목의 (3)은 같은 발상(조각마다 높이는 커지고 적분은 n^{−2} 로 작아진다)을 연속이 아닌 계단 모양의 함수로 만든 것이다. 출처는 연습문제 5.5.9 (a)의 증명을 적지 않는다. 이 항목의 (1)의 (i)은 단조성 대신 f 가 ∞ 에서 수렴한다는 가정으로 같은 결론(극한이 0)을 얻는 꼴이다. Proposition 5.5.13(적분 판정)의 증명(p.223)은 감소하고 0 이상인 f 의 ∫_k^∞ f 가 수렴하면 'f 는 0 으로 감소해야 한다(why?)'고 적고 이유를 독자에게 맡기며, (2)의 첫 결론이 그것이다. 반례 'x f(x) 만 0 으로 가는 함수'의 1/(x ln x) 는 2.5절 연습문제 2.5.16 b)(p.99)가 코시 응축으로 판정하라고 하는 급수 Σ 1/(n ln n) 의 적분판이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Example 3.4.15, trench_real_analysis.tex:11827–11850; 연습문제 3.4.9 (e), tex:12056–12068; 4.4 Sequences and Series of Functions, 연습문제 4.4.31, tex:18482–18494"
    checked: original
    note: "출처의 Example 3.4.15(tex:11827–11850)는 피적분함수가 x → ∞ 에서 0 으로 가지 않는다는 것만으로 발산을 말하는 것은 흔한 실수라고 하고 그것이 발산을 뜻하지 않는다고 적는다(연습문제 4.4.31 을 가리킨다). 이 항목의 (3)은 0 으로 가지 않는(수렴조차 하지 않는) 피적분함수의 이상적분이 수렴하는 예이고, (1)은 피적분함수가 0 이 아닌 수로 수렴하면 발산한다는, 그 실수의 옳은 부분이다. 연습문제 4.4.31(tex:18482–18494)은 n ≥ 2 에서 n 을 가운데로 하는 폭 2n^{−3}, 높이 n 의 삼각형 모양 조각들을 더한 연속함수 F 의 ∫_0^∞ F 가 수렴하지만 F(x) 가 0 으로 가지 않음을 보이게 하고, (3)의 함수는 같은 발상(조각의 높이 n, 폭 n^{−3})을 직사각형 조각으로 만든 것이다. 연습문제 3.4.9 (e)(tex:12056–12068)는 ∫_1^∞ dx/(x (log x)^p) 가 수렴하는 p 를 묻고, 반례 'x f(x) 만 0 으로 가는 함수'의 1/(x ln x) 는 그 p = 1 인 것을 [2, ∞) 위에서 본 것이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 수열 판정의 역방향 대신 코시 판정법으로 썼고, sin 대신 계단 모양 함수와 물결 함수로 조건수렴의 예를 만들었다"
added: 2026-11-29
---

:::statement
유계가 아닌 구간의 기호 $[a, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분, 이상적분이 $\infty$로 발산한다는 것, 구간의 끝 가까이에서 성립한다는 것은 [[improper-integral|이상적분]]의 것이다. $\infty$에서의 수렴과 $\infty$로의 발산은 [[limit-at-infinity|무한대에서의 극한]]과 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이고, 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. (1), (2)에서 $a$는 실수, $J = [a, \infty)$이고 $f : J \to \mathbb{R}$는 $J$에서 국소 적분가능하다.

1. (피적분함수의 극한)
   - (i) $\int_a^\infty f$가 수렴하고 $f$가 $\infty$에서 실수 $L$로 수렴하면 $L = 0$이다.
   - (ii) $f$가 $\infty$에서 $\infty$($-\infty$)로 발산하면 $f$의 이상적분은 $\infty$($-\infty$)로 발산한다.
2. (단조감소인 함수) $J$의 모든 원소 $x$에서 $0 \le f(x)$이고 $f$가 단조감소이며 $\int_a^\infty f$가 수렴하면, $f$는 $\infty$에서 $0$으로 수렴하고, $x$에서의 값이 $x\,f(x)$인 함수 $J \to \mathbb{R}$도 $\infty$에서 $0$으로 수렴한다.
3. (극한이 없는 피적분함수) $[1, \infty)$의 원소 $x$에 대하여 $n$을 $n \le x < n + 1$인 자연수라 하고, $x < n + n^{-3}$이면 $f(x) = n$, 그렇지 않으면 $f(x) = 0$으로 정한 $f : [1, \infty) \to \mathbb{R}$를 생각하자. 그러면 $f$는 모든 점에서 $0$ 이상이고 국소 적분가능하며, $\int_1^\infty f$는 수렴한다. 그러나 $f$는 위로 유계가 아니고 $\infty$에서 수렴하지 않는다.
4. ((2)의 거꾸로는 성립하지 않는다) $f(x) = x^{-1}$로 정한 $f : [1, \infty) \to \mathbb{R}$는 양수 값을 갖고 단조감소이며 $\infty$에서 $0$으로 수렴하지만, $f$의 이상적분은 $\infty$로 발산한다.
:::

:::english
The unbounded-interval notation $[a, \infty)$ is as in [[unbounded-interval-notation]]; local integrability, improper integrals, an improper integral diverging to $\infty$, and holding near an end of an interval are as in [[improper-integral]]. Convergence at $\infty$ and divergence to $\infty$ are as in [[limit-at-infinity]] and [[function-diverges-to-infinity]], and decreasing is as in [[derivative-and-monotonicity]]. In (1), (2), $a$ is real, $J = [a, \infty)$, and $f : J \to \mathbb{R}$ is locally integrable on $J$.

1. (Limits of integrands)
   - (i) If $\int_a^\infty f$ converges and $f$ converges to a real number $L$ at $\infty$, then $L = 0$.
   - (ii) If $f$ diverges to $\infty$ ($-\infty$) at $\infty$, then the improper integral of $f$ diverges to $\infty$ ($-\infty$).
2. (Decreasing functions) If $0 \le f(x)$ for every element $x$ of $J$, $f$ is decreasing, and $\int_a^\infty f$ converges, then $f$ converges to $0$ at $\infty$, and so does the function $J \to \mathbb{R}$ whose value at $x$ is $x\,f(x)$.
3. (An integrand without a limit) For an element $x$ of $[1, \infty)$ let $n$ be the natural number with $n \le x < n + 1$, and consider $f : [1, \infty) \to \mathbb{R}$ defined by $f(x) = n$ if $x < n + n^{-3}$ and $f(x) = 0$ otherwise. Then $f$ is nonnegative everywhere and locally integrable, and $\int_1^\infty f$ converges. However, $f$ is not bounded above and does not converge at $\infty$.
4. (The converse of (2) fails) The function $f : [1, \infty) \to \mathbb{R}$ defined by $f(x) = x^{-1}$ takes positive values, is decreasing, and converges to $0$ at $\infty$, but its improper integral diverges to $\infty$.
:::

## 직관

급수에서는 항이 $0$으로 가지 않으면 급수가 발산합니다. 이상적분에서는 그만큼 강하게 말할 수 없습니다. (1)은 피적분함수가 극한을 가질 때만 그 극한이 $0$이어야 한다는 것이고, (3)은 피적분함수가 극한을 갖지 않으면 이상적분이 수렴하면서도 $f$가 점점 높이 솟을 수 있다는 것입니다. 솟는 곳의 폭을 높이가 커지는 것보다 빨리 좁히면 넓이의 합이 유한하게 남을 수 있습니다. 비유하자면 가늘어지는 바늘을 점점 높이 세워도 바늘이 차지하는 넓이의 합은 유한할 수 있습니다. 비유가 맞지 않는 곳은, 바늘은 두께가 있어 보이지만 여기서는 폭 $n^{-3}$이 정확히 계산되는 직사각형이라는 것입니다.

단조감소이고 $0$ 이상이면 솟을 수 없으므로, 이상적분의 수렴이 $f \to 0$을 강제하고 더 나아가 $x\,f(x) \to 0$까지 줍니다. $[x/2, x]$ 위에서 $f$는 $f(x)$ 이상이어서 그 위의 적분이 $(x/2)f(x)$ 이상이고, 그 적분은 코시 판정법에 의해 작아지기 때문입니다. (4)는 그 거꾸로가 성립하지 않음을 $x^{-1}$로 보입니다. $x\,f(x) = 1$이 $0$으로 가지 않으므로 (2)와도 맞습니다.

## 증명

:::idea
(1)은 끝 가까이에서 $f$가 양의 상수 $L/2$ 이상이 되어, 상수함수와의 비교로 이상적분이 $\infty$로 발산하는 것을 써서 귀류법으로 보인다. (2)는 단조함수의 극한과 (1), 그리고 $[x/2, x]$ 위의 적분의 어림이다.
:::

:::hint
값이 양수 $k$인 상수함수의 $a$부터 $x$까지의 적분은 $k(x - a)$이고 이것은 $\infty$로 발산합니다.
:::

:::hint
(3)에서 $[n, n + 1]$ 위의 적분은 높이 $n$, 폭 $n^{-3}$인 직사각형의 넓이 $n^{-2}$입니다.
:::

:::proof
"비교 (1)"처럼 쓴 것은 [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 번호이고, "이상적분 (6)"은 [[improper-integral|이상적분]]의 번호, "발산 함수 (9)"는 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 번호, "극한의 성질 (3)"은 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호이다.

먼저 다음을 보인다.

- (ㄱ) 양수 $k$에 대하여 $J$ 위의 값이 $k$인 상수함수의 이상적분은 $\infty$로 발산한다. [[oriented-integral]]의 (4)에 의해 $\int_a^x k\,dt = k(x - a) = kx + (-ka)$이다. 발산 함수 (11)의 (i)에 의해 항등함수 $i_J$는 $\infty$에서 $\infty$로 발산하고, (9)의 (ii)에 의해 $k\,i_J$도 그렇고, (9)의 (i)과 (12)의 (i)(상수함수 $-ka$는 수렴한다)에 의해 $k(x - a)$도 $\infty$에서 $\infty$로 발산한다. 이상적분 (6)의 (ii)에 의해 이것은 $J$의 오른쪽 끝에서 $\infty$로 발산한다는 것이다.

**1의 증명.** (i) $0 < L$이라 하자. 극한의 성질 (3)의 (i)에 의해 "$L/2 < f(x)$"가 충분히 큰 $x$에서 성립하고, 이상적분 (6)의 (ii)에 의해 $J$의 오른쪽 끝 가까이에서 성립한다. 그러면 "$0 \le L/2 \le f(x)$"가 오른쪽 끝 가까이에서 성립하고, (ㄱ)에 의해 값이 $L/2$인 상수함수의 이상적분은 수렴하지 않으므로, 비교 (1)의 (ii)를 작은 쪽에 상수함수, 큰 쪽에 $f$를 두고 쓰면 $f$의 이상적분은 $\infty$로 발산한다. 이상적분 (6)의 (iv)에 의해 그것은 수렴하지 않아 가정과 어긋난다. $L < 0$이면 [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $-f$의 이상적분이 수렴하고, 극한의 성질 (2)의 (i)에 의해 $-f$는 $\infty$에서 $-L > 0$으로 수렴하므로 방금과 같이 모순이다. 순서 성질 (1)의 (iii)에 의해 $L = 0$이다.

(ii) $f$가 $\infty$에서 $\infty$로 발산하면 정의에 의해 "$1 < f(x)$"가 충분히 큰 $x$에서 성립하고, 이상적분 (6)의 (ii)에 의해 $J$의 오른쪽 끝 가까이에서 성립한다. (ㄱ)과 비교 (1)의 (ii)를 값이 $1$인 상수함수와 $f$에 쓰면 $f$의 이상적분은 $\infty$로 발산한다. $-\infty$이면 발산 함수 (3)에 의해 $-f$가 $\infty$로 발산하므로 $-f$의 이상적분이 $\infty$로 발산하고, [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $\int_a^x f = -\int_a^x (-f)$이므로 발산 함수 (3)과 이상적분 (6)의 (ii)에 의해 $f$의 이상적분은 $-\infty$로 발산한다.

**2의 증명.** $J$는 위로 유계가 아니고 $f(J)$는 $0$을 하계로 가지므로, [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)(단조감소의 경우)에 의해 $f$는 $\infty$에서 어떤 실수 $L$로 수렴한다. (1)의 (i)에 의해 $L = 0$이다.

이제 $x f(x)$를 보자. 양수 $\varepsilon$을 잡는다. [[cauchy-criterion-for-improper-integrals|이상적분의 코시 판정법]]의 (1)에 의해 $J$의 원소 $r$가 있어 $r \le x_1$, $r \le x_2$인 $J$의 모든 원소에서 $\left|\int_{x_1}^{x_2} f\right| < \varepsilon/2$이다. $K = 2|r| + 1$로 두고 $K < x$인 $x$를 잡으면 $0 < x$이고 $|r| < x/2$이므로([[absolute-value|절댓값]]의 (6)) $r < x/2 < x$이며, $x/2$와 $x$는 $J$의 원소이다($a \le r$). $x/2 \le t \le x$이면 $f$가 단조감소이므로 $f(x) \le f(t)$이고, [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)과 [[oriented-integral]]의 (4)에 의해
$$
\begin{aligned}
\frac{x}{2}\,f(x) &= \int_{x/2}^{x} f(x)\,dt \\
&\le \int_{x/2}^{x} f < \frac{\varepsilon}{2}
\end{aligned}
$$
이다. $0 \le f(x)$이고 $0 < x$이므로 $0 \le x f(x) < \varepsilon$, 곧 $|x f(x) - 0| < \varepsilon$이다. 따라서 $x f(x)$는 $\infty$에서 $0$으로 수렴한다.

**3의 증명.** 이 $f$는 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 $\nu$로 $n = \nu(x)$이고, 모든 값은 $0$이거나 자연수이므로 $0$ 이상이다. 자연수 $n$에서 $[n, n + 1]$ 위의 적분을 구한다. $n \le x < n + n^{-3}$이면 $f(x) = n$이고, $n + n^{-3} \le x < n + 1$이면 $f(x) = 0$이며, $f(n + 1) = n + 1$이다. $n = 1$이면 $n + n^{-3} = 2$이므로 $[1, 2]$ 위에서 $f$는 값이 $1$인 상수함수와 $2$ 한 점에서만 다르고, [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)와 [[oriented-integral]]의 (4)에 의해 $\int_1^2 f = 1$이다. $2 \le n$이면 $n^{-3} \le 8^{-1} < 1$이므로 $n < n + n^{-3} < n + 1$이고, $[n, n + n^{-3}]$ 위에서 $f$는 값이 $n$인 상수함수와 $n + n^{-3}$ 한 점에서만, $[n + n^{-3}, n + 1]$ 위에서는 값이 $0$인 상수함수와 $n + 1$ 한 점에서만 다르다. 같은 이유와 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1), (5)에 의해 $f$는 $[n, n + 1]$에서 적분가능하고 $\int_n^{n+1} f = n \cdot n^{-3} + 0 = n^{-2}$이다($n = 1$에서도 같은 값이다).

조건수렴하는 이상적분의 예의 (1)의 (i)에 의해 $f$는 국소 적분가능하고, $(n^{-2})$의 부분합 수열 $(s_m)$에 대하여 $\int_1^{m+1} f = s_m$이다. [[comparison-test|비교 판정법]]의 (6)에 의해 $(n^{-2})$의 급수는 수렴하므로 $(s_m)$은 수렴하고, [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (3)을 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4), (8)에 의해 $\infty$로 발산하는 수열 $x_m = m + 1$에 쓰면($f$는 $0$ 이상이다) $\int_1^\infty f$가 수렴한다.

모든 자연수 $n$에서 $f(n) = n$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 모든 실수 $M$에 대하여 $M < n$인 자연수 $n$이 있으므로 $f$는 위로 유계가 아니다. $f$가 $\infty$에서 실수 $L$로 수렴한다면 극한의 성질 (2)의 (ii)에 의해 실수 $K$가 있어 $K < x$인 모든 $x$에서 $|f(x)| < |L| + 1$이지만, $\max\{K, |L| + 1\} < n$인 자연수 $n$에서 $f(n) = n > |L| + 1$이어서 모순이다. 따라서 $f$는 $\infty$에서 수렴하지 않는다.

**4의 증명.** $1 \le x$에서 $0 < x^{-1}$이고, [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $f$는 단조감소이며, 극한의 성질 (4)에 의해 $\infty$에서 $0$으로 수렴한다. [[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 1$로 쓰면 $f$의 이상적분은 $\infty$로 발산한다. $\blacksquare$
:::

## 예시와 반례

:::example[x f(x) 로 보는 1/(1 + x) 의 발산]
$J = [0, \infty)$ 위의 $f(x) = (1 + x)^{-1}$은 양수 값을 갖고, [[order-properties-of-reals]]의 (6)의 (ii)에 의해 단조감소입니다. $x\,f(x) = x(1 + x)^{-1} = (1 + x^{-1})^{-1}$($0 < x$)는 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4), (2)의 (i), (iii)과 [[limit-at-infinity]]의 (6)의 (iii)에 의해 $\infty$에서 $1$로 수렴합니다. $1 \ne 0$이므로 (2)에 의해 $\int_0^\infty f$는 수렴하지 않습니다. 원시함수를 구하지 않고 발산을 알 수 있는 예입니다.
:::

:::counterexample[x f(x) 만 0 으로 가는 함수]
(2)의 결론 "$x f(x) \to 0$"을 거꾸로 써서, 단조감소이고 $x f(x) \to 0$인 $0$ 이상의 함수의 이상적분이 수렴한다고 할 수는 없습니다. $J = [2, \infty)$ 위의 $f(x) = (x \ln x)^{-1}$을 봅시다. $2 \le x$이면 [[natural-logarithm]]의 (3)에 의해 $0 < \ln 2 \le \ln x$이므로 $f$는 양수이고, $2 \le x < y$이면 $\ln x < \ln y$이고 [[order-properties-of-reals]]의 (11)의 (ii)에 의해 $x \ln x < y \ln y$이므로, (6)의 (ii)에 의해 $f$는 단조감소입니다. $x f(x) = (\ln x)^{-1}$이고 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)와 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (10)의 (i)에 의해 $\infty$에서 $0$으로 수렴합니다.

그러나 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (4)를 $g = \ln$에 쓰면 $\int_2^x f = \ln(\ln x) - \ln(\ln 2)$이고, 같은 극한 항목의 (2)와 [[limit-of-composition|극한의 합성]]의 (2)의 (iii)에 의해 $\ln(\ln x)$는 $\infty$에서 $\infty$로 발산하므로, $f$의 이상적분은 $\infty$로 발산합니다.
:::

## 확인 질문

:::check[0 부터 무한대까지의 이상적분이 수렴하는 0 이상인 f 는 반드시 무한대에서 0 으로 수렴하는가?]
그렇지 않습니다. (3)의 함수(정의역을 $[1, \infty)$로 둔 것)는 $0$ 이상이고 이상적분이 수렴하지만 $\infty$에서 수렴하지 않습니다. $f$가 $\infty$에서 수렴한다는 것까지 알면 (1)의 (i)에 의해 그 극한은 $0$입니다.
:::

:::check[1 부터 무한대까지 x/(x + 1) 의 이상적분은 수렴하는가?]
수렴하지 않고 $\infty$로 발산합니다. $x(x + 1)^{-1} = (1 + x^{-1})^{-1}$은 $\infty$에서 $1$로 수렴하므로([[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4), (2)의 (i), (iii)), (1)의 (i)에 의해 이상적분이 수렴할 수 없습니다. 이 함수는 $0$ 이상이므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 수렴하지 않는 이상적분은 $\infty$로 발산합니다.
:::
