---
title: 노름공간의 예
title_en: Examples of Normed Spaces
aliases: [연속함수 공간의 적분 노름, 바나흐 공간이 아닌 노름공간, examples of normed spaces, integral norms on continuous functions]
kind: proposition
field: functional-analysis
msc: ["46B25", "46E15"]
level: undergrad
summary: 닫힌구간 위의 연속함수의 공간에 적분으로 정한 두 노름을 주면 완비가 아니고, 고른 노름과 함께 셋 가운데 어느 둘도 동치가 아니다. 고른 노름과 절댓값의 적분은 내적이 정하는 노름이 아니다. 유계인 수열의 공간은 바나흐 공간이지만 가분이 아니다.
requires: [normed-space, cantor-complete-metric-space, banach-space, space-of-bounded-functions-is-banach, separable-normed-space, metric-space, metric-space-examples, topology-examples, complete-metric-space, cauchy-sequence-in-metric-space, convergence-in-metric-spaces, lipschitz-map, continuous-function, interval, real-valued-function, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, complex-valued-products-and-integration-by-parts, continuity-of-complex-operations, inner-product-space, complex-inner-product-space, norm-in-inner-product-space, norm-in-complex-inner-product-space, cauchy-schwarz-inequality, square-root-exists, complex-field, complex-conjugate, modulus-of-complex-number, archimedean-property, order-properties-of-reals, absolute-value, recursion-theorem]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "1.1.1 Normed linear spaces, C[a, b] 의 노름 (p.2); 2.1.1, Lemma 2.2, Exercise 2.4 (pp.40–41); 3.3 The dual of a Banach space, Exercise 3.10 (i) (p.63)"
    checked: original
    note: "출처는 p.2 에서 연속함수 f : [a, b] → ℂ 의 L^p 노름과 고른 노름을 정한다. 이 항목의 두 적분 노름은 p = 1, 2 인 경우이다. 평행사변형 법칙이 깨지는 것으로 노름이 내적에서 오지 않음을 보이는 (4)의 방법은 Exercise 2.4 와 그 힌트의 것이고, 그 문제는 원소가 둘인 집합 위의 두 노름을 다룬다. (4)의 (i)의 S 가 원소 둘인 경우가 그 가운데 하나이다. (6)의 가분이 아니라는 것은 Exercise 3.10 (i)의 앞부분이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 1절, 1.5 Norm. Normed spaces, Theorem 1.11 과 그 앞뒤 (pp.123–124)"
    checked: original
    note: "출처는 노름이 내적에서 오는 것이 정확히 평행사변형 법칙이 성립할 때라고 진술하고, 좌표공간의 p ≠ 2 인 노름이 내적에서 오지 않는다고 적는다. (4)는 그 가운데 내적에서 온 노름이면 법칙이 성립한다는 방향만 쓴다."
  - ref: sandoval-romero-measure-and-integration
    loc: "7.4 Exercises, Exercise 7.2 (p.215–216)"
    checked: original
    note: "C([0, 1]) 위에서 |f| 의 적분이 노름임을 보이고((1)의 (i)), 1/2 의 왼쪽에서 0 에서 1 로 가파르게 오르는 꺾은선 함수의 열로 바나흐 공간인지 묻는 문제이다. (2)의 증명과 같은 모양의 함수를 쓴다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, 연습문제 8.1.25, trench_real_analysis.tex:37959–37976"
    checked: original
    note: "C[a, b] 위에서 |f| 의 적분이 노름이라는 것, ((x − a)/(b − a))ⁿ 이 그 노름으로 코시 수열이라는 것, 그 노름으로 완비가 아니라는 것을 차례로 보이라는 문제이다. (1)의 (i)과 (2)에 해당하고, 예시 '구간 [0, 1] 위의 거듭제곱 함수의 세 크기'의 tⁿ 이 a = 0, b = 1 일 때의 그 함수이다."
  - ref: lebl-basic-analysis-2
    loc: "11.8.7 Exercises, Exercise 11.8.5, Exercise 11.8.6 (p.206)"
    checked: original
    note: "리만 적분가능한 함수에서 적분의 코시–슈바르츠 부등식과 L² 노름의 삼각부등식을 보이라는 문제이다. (1)의 (ii), (iii)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$, 노름공간, $\mathbb{K}$ 위의 내적공간, 동치인 노름은 [[normed-space|노름공간]]의 것이고, 바나흐 공간은 [[banach-space|바나흐 공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 것이다. $\operatorname{Bd}(S, \mathbb{K})$, $C([a, b], \mathbb{K})$와 고른 노름 $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것이다. 실함수의 적분은 [[riemann-integral|리만 적분]], 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]이다. $a < b$는 실수이고 $f, g \in C([a, b], \mathbb{K})$이다.

**두 적분 노름.** 다음과 같이 둔다.
$$
\begin{aligned}
\lVert f \rVert_{L^1} &= \int_a^b |f(t)|\, dt, \\
\langle f, g \rangle &= \int_a^b f(t)\, \overline{g(t)}\, dt
\end{aligned}
$$

1. (노름과 내적)
   - (i) $\lVert \cdot \rVert_{L^1}$은 $C([a, b], \mathbb{K})$ 위의 노름이다.
   - (ii) $\langle \cdot, \cdot \rangle$는 $C([a, b], \mathbb{K})$ 위의 내적이고, $\mathbb{K} = \mathbb{C}$이면 복소 내적이다. 그것이 정하는 노름은
     $$
     \lVert f \rVert = \sqrt{\int_a^b |f(t)|^2\, dt}
     $$
     이다.
   - (iii) $\lVert f \rVert_{L^1} \le \sqrt{b - a}\; \lVert f \rVert$이고 $\lVert f \rVert \le \sqrt{b - a}\; \lVert f \rVert_\infty$이다. 따라서 $\lVert f \rVert_{L^1} \le (b - a)\, \lVert f \rVert_\infty$이다.
2. (완비가 아니다) $C([a, b], \mathbb{K})$는 $\lVert \cdot \rVert_{L^1}$로도, (1)의 내적이 정하는 노름 $\lVert \cdot \rVert$로도 완비가 아니다. 따라서 이 두 노름으로는 바나흐 공간이 아니다.
3. (동치가 아니다) $C([a, b], \mathbb{K})$ 위의 세 노름 $\lVert \cdot \rVert_{L^1}$, $\lVert \cdot \rVert$, $\lVert \cdot \rVert_\infty$ 가운데 서로 다른 어느 둘도 동치가 아니다.
4. (내적에서 오지 않는 노름) 다음 노름은 어떤 내적($\mathbb{K} = \mathbb{C}$이면 복소 내적)이 정하는 노름도 아니다.
   - (i) $S$가 서로 다른 두 원소를 갖는 집합일 때 $\operatorname{Bd}(S, \mathbb{K})$의 고른 노름
   - (ii) $C([a, b], \mathbb{K})$의 고른 노름
   - (iii) $C([a, b], \mathbb{K})$의 노름 $\lVert \cdot \rVert_{L^1}$
5. (가분) $C([a, b], \mathbb{K})$는 (3)의 세 노름 모두로 가분이다.
6. (가분이 아닌 바나흐 공간) $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$는 고른 노름으로 바나흐 공간이지만 가분이 아니다.
:::

:::english
The convention on scalars $\mathbb{K}$, normed spaces, inner product spaces over $\mathbb{K}$ and equivalent norms are as in the entry on normed spaces, Banach spaces as in the entry on Banach spaces, and separability as in the entry on separable metric spaces and separable normed spaces. $\operatorname{Bd}(S, \mathbb{K})$, $C([a, b], \mathbb{K})$ and the uniform norm $\lVert \cdot \rVert_\infty$ are as in the entry on the space of bounded functions. The integral of a real function is the Riemann integral, and that of a complex-valued function is as in the entry on integrals of complex-valued functions. $a < b$ are real numbers and $f, g \in C([a, b], \mathbb{K})$.

**Two integral norms.** Put
$$
\begin{aligned}
\lVert f \rVert_{L^1} &= \int_a^b |f(t)|\, dt, \\
\langle f, g \rangle &= \int_a^b f(t)\, \overline{g(t)}\, dt.
\end{aligned}
$$

1. (Norm and inner product)
   - (i) $\lVert \cdot \rVert_{L^1}$ is a norm on $C([a, b], \mathbb{K})$.
   - (ii) $\langle \cdot, \cdot \rangle$ is an inner product on $C([a, b], \mathbb{K})$, a complex inner product if $\mathbb{K} = \mathbb{C}$. The norm it gives is
     $$
     \lVert f \rVert = \sqrt{\int_a^b |f(t)|^2\, dt}.
     $$
   - (iii) $\lVert f \rVert_{L^1} \le \sqrt{b - a}\; \lVert f \rVert$ and $\lVert f \rVert \le \sqrt{b - a}\; \lVert f \rVert_\infty$. Hence $\lVert f \rVert_{L^1} \le (b - a)\, \lVert f \rVert_\infty$.
2. (Not complete) $C([a, b], \mathbb{K})$ is complete neither with $\lVert \cdot \rVert_{L^1}$ nor with the norm $\lVert \cdot \rVert$ given by the inner product in (1). Hence it is not a Banach space with either of these two norms.
3. (Not equivalent) No two different norms among the three norms $\lVert \cdot \rVert_{L^1}$, $\lVert \cdot \rVert$, $\lVert \cdot \rVert_\infty$ on $C([a, b], \mathbb{K})$ are equivalent.
4. (Norms not coming from an inner product) The following norms are not given by any inner product (complex inner product if $\mathbb{K} = \mathbb{C}$).
   - (i) The uniform norm on $\operatorname{Bd}(S, \mathbb{K})$ when $S$ is a set with two different elements
   - (ii) The uniform norm on $C([a, b], \mathbb{K})$
   - (iii) The norm $\lVert \cdot \rVert_{L^1}$ on $C([a, b], \mathbb{K})$
5. (Separability) $C([a, b], \mathbb{K})$ is separable with each of the three norms in (3).
6. (A Banach space that is not separable) $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$ is a Banach space with the uniform norm but is not separable.
:::

## 직관

같은 함수라도 크기를 재는 방법은 여럿입니다. 고른 노름은 그래프의 가장 높은 곳을 재고, $\lVert \cdot \rVert_{L^1}$은 그래프와 축 사이의 넓이를 잽니다. 내적이 정하는 노름은 값을 제곱해서 평균 내듯 잽니다. 높지만 아주 좁은 봉우리를 생각하면 차이가 분명합니다. 고른 노름은 봉우리의 높이를 그대로 크다고 하지만, 넓이는 봉우리가 좁아질수록 $0$에 가까워집니다. 그래서 고른 노름으로 멀리 떨어진 함수들이 넓이로는 얼마든지 가까울 수 있고, 두 노름은 동치가 아닙니다.

(2)도 같은 까닭에서 나옵니다. 계단처럼 갑자기 뛰는 함수를, 뛰는 자리만 가파른 비탈로 바꾼 연속함수로 흉내 낼 수 있습니다. 비탈을 가파르게 할수록 넓이로는 서로 가까워지는데, 그 끝에 있어야 할 것은 계단 함수이고 계단 함수는 연속이 아닙니다. 연속함수의 공간에는 그 자리가 구멍으로 남습니다. 고른 노름으로 재면 어느 비탈에 대해서도 그보다 두 배 가파른 비탈이 $1/2$만큼 떨어져 있으므로 이 수열은 코시 수열이 아니고, 구멍이 드러나지도 않습니다.

(4)는 노름이 내적에서 왔는지 알아보는 검사입니다. 내적이 정하는 노름에서는 평행사변형의 두 대각선의 길이의 제곱의 합이 네 변의 길이의 제곱의 합과 같습니다. 벡터 둘을 골라 이 등식이 깨지는 것만 보이면, 어떤 내적도 그 노름을 정하지 못합니다.

## 증명

:::idea
(2)는 가운데에서 $0$에서 $1$로 오르는, 기울기가 점점 커지는 꺾은선 함수를 쓴다. (3)은 왼쪽 끝에 붙은 좁은 봉우리, (4)는 평행사변형 법칙, (6)은 대각선 논법을 쓴다.
:::

:::hint
(2)에서 꺾은선 함수들이 연속함수 $f$로 수렴한다고 하고, 가운데 점의 왼쪽과 오른쪽에서 $f$의 값이 무엇이어야 하는지 따져 보라.
:::

:::hint
(6)에서 수열 $s$가 주어졌을 때, $n$번째 자리에서 $s(n)$과 $1/2$ 이상 떨어진 유계 함수를 만들어 보라.
:::

:::proof
연속함수는 적분가능하다([[continuous-implies-integrable|연속함수의 적분가능성]]의 (1), 복소수값 함수의 적분의 (3)). $f$가 연속이면 $|f|$도 연속이고, 적분의 선형성과 비교는 [[linearity-of-the-integral|적분의 선형성]]과 [[monotonicity-of-the-integral|적분의 단조성]], $\mathbb{K} = \mathbb{C}$일 때의 적분의 선형성과 켤레는 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)이다. 연속이고 $0$ 이상인 실함수 $u$에서 $\int_a^b u = 0$이면 모든 값이 $0$이라는 것은 같은 항목의 (5)이다.

**(1).** (i) $|f| \ge 0$이므로 $\lVert f \rVert_{L^1} \ge 0$이고, $\lVert f \rVert_{L^1} = 0$이면 $|f|$의 모든 값이 $0$이므로 $f$는 영함수이다. $|\alpha f(t)| = |\alpha||f(t)|$와 $|f(t) + g(t)| \le |f(t)| + |g(t)|$를 적분하면 나머지 두 조건을 얻는다.

(ii) 첫째 자리에 대한 선형성은 적분의 선형성이다. $\mathbb{K} = \mathbb{R}$이면 $f(t)g(t) = g(t)f(t)$이므로 대칭이고, $\mathbb{K} = \mathbb{C}$이면 [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (2)에 의해 켤레대칭이다. $f(t)\overline{f(t)} = |f(t)|^2$이므로 $\langle f, f \rangle = \int_a^b |f(t)|^2\, dt$이고($\mathbb{K} = \mathbb{C}$이면 오른쪽을 복소수로 읽는다), 이 수는 $0$ 이상이며, $0$이면 $f$는 영함수이다. 노름의 식은 내적이 정하는 노름의 정의이다.

(iii) $u(t) = |f(t)|$이고 $w$가 값이 $1$인 상수함수이면 $u, w \in C([a, b], \mathbb{R})$이고, 실내적공간 $C([a, b], \mathbb{R})$의 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\lVert f \rVert_{L^1} &= \langle u, w \rangle \\
&\le \lVert u \rVert\, \lVert w \rVert = \sqrt{b - a}\; \lVert f \rVert
\end{aligned}
$$
이다. $|f(t)|^2 \le \lVert f \rVert_\infty^2$을 적분하면 $\lVert f \rVert^2 \le (b - a) \lVert f \rVert_\infty^2$이다.

**(2).** $c = (a + b)/2$로 두고 자연수 $n$에 대하여
$$
f_n(t) = \min\{1,\ \max\{0,\ n(t - c)\}\}
$$
로 정한다. $f_n$은 연속이고 값이 $[0, 1]$에 들며, $t \le c$이면 $f_n(t) = 0$, $t \ge c + 1/n$이면 $f_n(t) = 1$이다. $n \le m$이면 $f_m$과 $f_n$은 $t \le c$와 $t \ge c + 1/n$에서 값이 같고, 그 사이에서 차의 절댓값이 $1$ 이하이다. $[a, b]$ 가운데 $c \le t \le c + 1/n$인 부분은 길이가 $1/n$ 이하인 구간이므로 [[additivity-of-the-integral|적분의 구간 덧셈]]에 의해
$$
\begin{gathered}
\int_a^b |f_m - f_n| \le \frac{1}{n}, \\
\int_a^b |f_m - f_n|^2 \le \frac{1}{n}
\end{gathered}
$$
이다. 따라서 $(f_n)$은 두 노름 모두로 코시 수열이다.

$(f_n)$이 $\lVert \cdot \rVert$로 $f \in C([a, b], \mathbb{K})$에 수렴하면 (1)의 (iii)에 의해 $\lVert \cdot \rVert_{L^1}$로도 $f$에 수렴한다. 그러므로 $\lVert f_n - f \rVert_{L^1}$이 $0$으로 수렴한다고 하고 모순을 얻으면 된다. 모든 $n$에서 $f_n$은 $[a, c]$에서 $0$이므로
$$
\int_a^c |f(t)|\, dt \le \lVert f_n - f \rVert_{L^1}
$$
이고, 왼쪽은 $n$과 상관없으므로 $0$이다. $|f|$는 연속이므로 $[a, c]$에서 $f = 0$이고, 특히 $f(c) = 0$이다. $0 < \delta < b - c$인 $\delta$를 잡으면 $1/n < \delta$인 모든 $n$에서 $f_n$은 $[c + \delta, b]$에서 $1$이므로 같은 방식으로 $\int_{c + \delta}^b |1 - f(t)|\, dt = 0$이고, $[c + \delta, b]$에서 $f = 1$이다. $\delta$는 임의이므로 $c < t \le b$이면 $f(t) = 1$이다. 이것은 $f$가 $c$에서 연속이라는 것과 어긋난다. 바나흐 공간은 [[banach-space|바나흐 공간]]의 (1)에 의해 완비이므로 뒤 문장이 따라 나온다.

**(3).** 자연수 $n$에 대하여
$$
u_n(t) = \max\Bigl\{0,\ 1 - \frac{n(t - a)}{b - a}\Bigr\}
$$
로 두면 $u_n$은 연속이고 $0 \le u_n \le 1$, $u_n(a) = 1$이므로 $\lVert u_n \rVert_\infty = 1$이다. $t \ge a + (b - a)/n$이면 $u_n(t) = 0$이므로 $\lVert u_n \rVert_{L^1} \le (b - a)/n$이고 $\lVert u_n \rVert^2 \le (b - a)/n$이다. $a \le t \le a + (b - a)/(2n)$이면 $u_n(t) \ge 1/2$이므로 $\lVert u_n \rVert^2 \ge (b - a)/(8n)$이다.

모든 $f$에서 $\lVert f \rVert_\infty \le C \lVert f \rVert_{L^1}$이거나 모든 $f$에서 $\lVert f \rVert_\infty \le C \lVert f \rVert$인 양의 실수 $C$가 있다면, $f = u_n$에서 오른쪽은 $0$으로 수렴하는데 왼쪽은 $1$이므로 모순이다. 모든 $f$에서 $\lVert f \rVert \le C \lVert f \rVert_{L^1}$이라면 $(b - a)/(8n) \le C^2 (b - a)^2 / n^2$, 곧 모든 자연수 $n$에서 $n \le 8 C^2 (b - a)$가 되어 [[archimedean-property|아르키메데스 성질]]의 (1)과 어긋난다.

**(4).** 노름 $\lVert \cdot \rVert_X$를 어떤 내적이 정하면 [[norm-in-inner-product-space|내적공간의 노름]]의 (7), [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (7)에 의해 모든 $x$, $y$에서 $\lVert x + y \rVert_X^2 + \lVert x - y \rVert_X^2 = 2 \lVert x \rVert_X^2 + 2 \lVert y \rVert_X^2$이다. 이 등식이 깨지는 $x$, $y$를 하나씩 든다.

(i) $p$, $q$가 $S$의 서로 다른 원소일 때, $p$에서 $1$이고 나머지에서 $0$인 함수를 $x$, $q$에서 $1$이고 나머지에서 $0$인 함수를 $y$라 하자. $x$, $y$, $x + y$, $x - y$의 고른 노름은 모두 $1$이므로 왼쪽은 $2$, 오른쪽은 $4$이다.

(ii) $x(t) = 1$, $y(t) = (t - a)/(b - a)$라 하자. $\lVert x \rVert_\infty = \lVert y \rVert_\infty = 1$, $\lVert x + y \rVert_\infty = 2$, $\lVert x - y \rVert_\infty = 1$이므로 왼쪽은 $5$, 오른쪽은 $4$이다.

(iii) $c = (a + b)/2$, $u(t) = \max\{0, c - t\}$, $v(t) = \max\{0, t - c\}$라 하자. 둘 다 연속이고 $0$ 이상이며 영함수가 아니므로 $\int_a^b u$와 $\int_a^b v$는 양수이다. $x = \bigl(\int_a^b u\bigr)^{-1} u$, $y = \bigl(\int_a^b v\bigr)^{-1} v$로 두면 $\lVert x \rVert_{L^1} = \lVert y \rVert_{L^1} = 1$이다. 모든 $t$에서 $x(t)$와 $y(t)$ 가운데 하나는 $0$이므로 $|x(t) + y(t)| = |x(t) - y(t)| = x(t) + y(t)$이고, $\lVert x + y \rVert_{L^1} = \lVert x - y \rVert_{L^1} = 2$이다. 왼쪽은 $8$, 오른쪽은 $4$이다.

**(5).** 고른 노름으로는 가분 거리공간과 가분 노름공간의 (8)의 (ii)이다. (1)의 (iii)에 의해 고른 노름을 준 공간에서 다른 두 노름을 준 공간으로의 항등사상은 립시츠 사상이고 전사이므로, 같은 항목의 (3)의 (i)에 의해 나머지 두 노름으로도 가분이다.

**(6).** 바나흐 공간이라는 것은 유계 함수의 공간의 (3)이다. $s$가 $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$의 수열이라 하자. $s(n)$은 유계 함수 $\mathbb{N} \to \mathbb{K}$이고, $n$에서의 그 값을 $s(n)(n)$으로 쓴다. $|s(n)(n)| \le 1/2$이면 $x(n) = 1$, 그렇지 않으면 $x(n) = 0$으로 정하면 $x \in \operatorname{Bd}(\mathbb{N}, \mathbb{K})$이다. 앞의 경우 $|x(n) - s(n)(n)| \ge 1 - 1/2$이고 뒤의 경우 $|x(n) - s(n)(n)| = |s(n)(n)| > 1/2$이다. 따라서 모든 자연수 $n$에서 $\lVert x - s(n) \rVert_\infty \ge 1/2$이고, $s$는 조밀한 수열이 아니다.
:::

## 예시와 반례

:::example[구간 [0, 1] 위의 거듭제곱 함수의 세 크기]
자연수 $n$에 대하여 $g(t) = t^n$이라 하고 $C([0, 1], \mathbb{R})$에서 재면 $\lVert g \rVert_\infty = 1$, $\lVert g \rVert_{L^1} = 1/(n + 1)$, $\lVert g \rVert = 1/\sqrt{2n + 1}$입니다. $n = 4$이면 차례로 $1$, $1/5$, $1/3$입니다. (1)의 (iii)대로 $1/5 \le 1/3 \le 1$입니다.
:::

:::example[평행사변형 법칙이 성립하는 두 벡터와 고른 노름]
고른 노름에서도 특정한 두 벡터는 평행사변형 법칙을 만족할 수 있습니다. $y$가 $x$의 스칼라배이면 $\lVert x + y \rVert_\infty^2 + \lVert x - y \rVert_\infty^2 = (|1 + \alpha|^2 + |1 - \alpha|^2) \lVert x \rVert_\infty^2$이고($y = \alpha x$), $|1 + \alpha|^2 + |1 - \alpha|^2 = 2 + 2|\alpha|^2$이므로 등식이 성립합니다. 한 쌍에서 법칙이 성립하는 것을 보고 노름이 내적에서 왔다고 할 수는 없습니다.
:::

## 확인 질문

:::check[(2)의 함수 $f_n$들은 고른 노름으로 코시 수열인가?]
아닙니다. $1/n \le b - c$인 $n$에서 $t = c + 1/(2n)$으로 두면 $f_n(t) = 1/2$이고 $f_{2n}(t) = 1$이므로 $\lVert f_{2n} - f_n \rVert_\infty \ge 1/2$입니다. 번호를 아무리 크게 잡아도 이만큼 떨어진 두 항이 있습니다. $C([a, b], \mathbb{K})$는 고른 노름으로 완비이므로, 만일 코시 수열이었다면 연속함수로 수렴해야 했을 것입니다.
:::

:::check[$S$가 원소 하나인 집합이면 $\operatorname{Bd}(S, \mathbb{K})$의 고른 노름은 내적에서 오는가?]
그렇습니다. $S = \{p\}$이면 $\langle f, g \rangle = f(p) \overline{g(p)}$가 내적이고 그것이 정하는 노름은 $|f(p)| = \lVert f \rVert_\infty$입니다. $S = \emptyset$이면 영공간이고 값이 $0$인 내적에서 옵니다. 그래서 (4)의 (i)에는 서로 다른 두 원소가 있다는 가정이 있습니다.
:::
