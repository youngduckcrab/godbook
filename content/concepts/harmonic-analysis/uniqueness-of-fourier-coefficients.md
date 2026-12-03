---
title: 푸리에 계수의 유일성
title_en: Uniqueness of Fourier Coefficients
aliases: [푸리에 계수가 함수를 정한다, 계수가 모두 0 인 연속함수, 푸리에 급수의 유일성, uniqueness of Fourier coefficients, Fourier coefficients determine a continuous function, uniqueness theorem for Fourier series]
kind: theorem
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
proof: full
summary: "두 연속인 2π-주기함수의 푸리에 계수가 모두 같으면 두 함수는 같다. 더 일반적으로 계수가 모두 같은 두 적분가능한 2π-주기함수는 둘 다 연속인 점에서 값이 같고, 계수가 모두 0 이면 연속인 점에서 값이 0 이며, 점프에서는 두 한쪽 값의 합이 같다. 증명은 두 함수의 페예르 평균이 같다는 것과 페예르 정리이다. 연속 가정은 한쪽에서만 빼도 결론이 깨진다(2π 의 정수배에서만 1 인 함수)."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, continuous-map, continuity-in-metric-spaces, convergence-of-complex-sequences, periodic-function, fourier-coefficients, fourier-coefficients-examples, fourier-coefficients-of-basic-functions, trigonometric-polynomial, fejer-mean, fejer-theorem, density-of-trigonometric-polynomials]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.1소절 Trigonometric polynomials, Proposition 11.8.2 (p.193); 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤의 문단 (pp.194–195)"
    checked: original
    note: "출처는 p.193 에서 삼각다항식 f(x) = Σ_{n=−N}^{N} c_n e^{inx} 의 계수를 c_m = (1/2π)∫ f(x)e^{−imx}dx 로 계산하고, Proposition 11.8.2(p.193)는 [−π, π] 의 모든 x 에서 Σ_{n=−N}^{N} c_n e^{inx} = 0 이면 모든 c_n = 0 이라고 진술하며 증명은 이 적분 공식에서 곧바로 나온다고 적는다. 삼각다항식에 대한 이 명제는 함수가 0 이면 계수가 0 이라는 방향이고, 이 항목의 (1)은 연속인 주기함수의 계수가 모두 0 이면 함수가 0 이라는 방향이다. 예 '계수만 알려 준 연속함수' 는 이 적분 공식으로 삼각다항식의 계수를 읽는다(이 사이트에서는 푸리에 계수 항목의 (6)). 출처는 p.195 에서 계수는 적분으로 계산되므로 'integration does not notice if the value of a function changes at a single point' 라고 적고, 함수가 연속인 점에서도 푸리에 급수가 그 값으로 수렴한다는 보장은 없다고 적는다. 반례 '계단함수와 점프에서 값을 바꾼 함수' 의 h 는 Example 11.8.3(p.194)의 계단함수와 π 의 홀수배에서만 다르다. (2)와 (3)은 계수가 같은 두 함수의 값이 연속인 점에서는 같지만 연속 가정을 빼면 다를 수 있다는 것이다. 연속인 주기함수의 계수가 그 함수를 정한다는 정리는 출처에 없다(이 책과 Lebl, Basic Analysis I, Notes on Diffy Qs 에서 'uniquely determined', 'uniqueness', 'same Fourier', 'Fourier coefficients are', 'all zero', 'determines', 'identically zero' 로 찾았고, 이 책의 'uniquely determined' 는 p.156 의 멱급수에 대한 것, Notes on Diffy Qs 의 'uniqueness' 는 미분방정식의 해와 라플라스 변환(Theorem 6.1.3, p.297)에 대한 것이다. 이 책의 11.8.7소절 Exercises 를 처음부터 끝까지 읽었다). 페예르라는 이름은 출처에 없다(이 책과 Lebl, Basic Analysis I, Notes on Diffy Qs 에서 'Fej', 'Ces[aà]ro' 로 찾았다)."
  - ref: lebl-diffyqs
    loc: "4.2절 The trigonometric series, 4.2.3소절 The trigonometric series, Example 4.2.4 와 그 뒤의 문단 (pp.203–205)"
    checked: original
    note: "Example 4.2.4 의 사각파(−π < t ≤ 0 에서 0, 0 < t ≤ π 에서 π)에 대하여 출처는 급수가 불연속점에서는 함수값과 같지 않고 π 의 정수배에서 π/2 라고 적은 뒤, 함수값을 유한 개의 점에서 바꾸는 것은 신경 쓰지 않겠다고 한다(p.205). 반례 '계단함수와 점프에서 값을 바꾼 함수' 는 같은 발상으로 점프에서 값을 바꾼 두 함수의 계수가 같다는 것을 보인다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유일성의 '출처에 없다'를 Lebl II 11.8절과 연습문제에서 다시 찾고 페예르 평균의 수치 넷을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수와 함수 $\iota$는 [[complex-number]]와 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 주고, 연속과 "$x$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $2\pi$-주기는 [[periodic-function|주기함수]], 적분가능한 $2\pi$-주기함수와 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]]의 것이다. 연속인 $2\pi$-주기함수는 적분가능한 $2\pi$-주기함수이다([[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (1)).

1. (연속함수) $f$, $g$가 연속인 $2\pi$-주기함수이고 모든 정수 $n$에서 $\hat{f}(n) = \hat{g}(n)$이면 $f = g$이다. 특히 연속인 $2\pi$-주기함수 $f$의 푸리에 계수가 모두 $0$이면 $f$는 영함수이다.
2. (한 점에서) $f$, $g$가 적분가능한 $2\pi$-주기함수이고 모든 정수 $n$에서 $\hat{f}(n) = \hat{g}(n)$이라 하자. $x$를 실수라 하자.
   - (i) $f$와 $g$가 둘 다 $x$에서 연속이면 $f(x) = g(x)$이다.
   - (ii) 특히 $f$의 푸리에 계수가 모두 $0$이고 $f$가 $x$에서 연속이면 $f(x) = 0$이다.
   - (iii) (점프) 복소수 $L_+$, $L_-$와 $M_+$, $M_-$가 다음을 만족한다고 하자: 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\eta$가 있어 $0 < t < \eta$인 모든 실수 $t$에서
     $$
     \begin{aligned}
     |f(x + t) - L_+| &< \varepsilon, \\
     |f(x - t) - L_-| &< \varepsilon, \\
     |g(x + t) - M_+| &< \varepsilon, \\
     |g(x - t) - M_-| &< \varepsilon
     \end{aligned}
     $$
     이다. 그러면 $L_+ + L_- = M_+ + M_-$이다.
3. (연속 가정은 뺄 수 없다) [[fourier-coefficients-examples|푸리에 계수의 예]]의 (4)의 함수 $z$($x \in 2\pi\mathbb{Z}$이면 $z(x) = 1$, 그렇지 않으면 $z(x) = 0$)와 영함수 $O : \mathbb{R} \to \mathbb{C}$는 적분가능한 $2\pi$-주기함수이고 모든 정수 $n$에서 $\hat{z}(n) = \hat{O}(n) = 0$이며, $O$는 연속이지만 $z(0) = 1 \ne 0 = O(0)$이다. 따라서 (1)과 (2)의 (i)에서 한 함수의 연속 가정만 빼도 결론이 성립하지 않고, $z$는 $0$에서 연속이 아니다.
:::

:::english
Complex numbers and the function $\iota$ are those of the entries on complex numbers and on the complex field, and absolute values are those of the entry on the modulus of a complex number. We give $\mathbb{R}$ the usual metric and $\mathbb{C}$ the metric of the complex plane, and continuity and "continuous at $x$" are those of the entry on continuous maps between topological spaces. $2\pi$-periodicity is that of the entry on periodic functions, and integrable $2\pi$-periodic functions and Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients. A continuous $2\pi$-periodic function is an integrable $2\pi$-periodic function ((1) of the entry on density of trigonometric polynomials).

1. (Continuous functions) If $f$, $g$ are continuous $2\pi$-periodic functions and $\hat{f}(n) = \hat{g}(n)$ for every integer $n$, then $f = g$. In particular, if all Fourier coefficients of a continuous $2\pi$-periodic function $f$ are $0$, then $f$ is the zero function.
2. (At a point) Let $f$, $g$ be integrable $2\pi$-periodic functions with $\hat{f}(n) = \hat{g}(n)$ for every integer $n$, and let $x$ be a real number.
   - (i) If $f$ and $g$ are both continuous at $x$, then $f(x) = g(x)$.
   - (ii) In particular, if all Fourier coefficients of $f$ are $0$ and $f$ is continuous at $x$, then $f(x) = 0$.
   - (iii) (Jumps) Suppose complex numbers $L_+$, $L_-$ and $M_+$, $M_-$ satisfy the following: for every positive real number $\varepsilon$ there is a positive real number $\eta$ such that for every real number $t$ with $0 < t < \eta$,
     $$
     \begin{aligned}
     |f(x + t) - L_+| &< \varepsilon, \\
     |f(x - t) - L_-| &< \varepsilon, \\
     |g(x + t) - M_+| &< \varepsilon, \\
     |g(x - t) - M_-| &< \varepsilon.
     \end{aligned}
     $$
     Then $L_+ + L_- = M_+ + M_-$.
3. (The continuity hypothesis cannot be dropped) The function $z$ of (4) of the entry on examples of Fourier coefficients ($z(x) = 1$ if $x \in 2\pi\mathbb{Z}$ and $z(x) = 0$ otherwise) and the zero function $O : \mathbb{R} \to \mathbb{C}$ are integrable $2\pi$-periodic functions with $\hat{z}(n) = \hat{O}(n) = 0$ for every integer $n$; $O$ is continuous, but $z(0) = 1 \ne 0 = O(0)$. Hence in (1) and in (2)(i) the conclusion fails if the continuity hypothesis on just one of the functions is dropped, and $z$ is not continuous at $0$.
:::

## 직관

푸리에 계수는 함수를 적분해서 얻으므로, 한 점에서 값을 바꾸어도 계수는 그대로입니다. 그래서 "계수가 같으면 함수가 같다"는 모든 적분가능한 함수에 대해서는 틀립니다((3)). 하지만 페예르 평균은 계수만으로 정해지는 수이고, 연속인 점에서는 그 점의 함수값으로 수렴합니다. 계수가 같은 두 함수는 페예르 평균이 같으므로, 둘 다 연속인 점에서는 같은 수로 수렴해야 하고 그 수는 두 함수값입니다((2)의 (i)). 연속인 함수는 모든 점에서 연속이므로 함수 전체가 같습니다((1)).

점프에서는 페예르 평균이 두 한쪽 값의 평균으로 가므로, 값 자체는 몰라도 두 한쪽 값의 합은 계수로 정해집니다((2)의 (iii)).

## 증명

:::idea
계수가 같으면 모든 $N$에서 페예르 평균이 같다. 페예르 정리에 의해 그 수열은 연속인 점에서 함수값으로, 점프에서 두 한쪽 값의 평균으로 수렴하고, 복소수열의 극한은 하나뿐이다.
:::

:::hint
(2)의 (i)에서 $f - g$가 연속이라는 것은 쓰지 않아도 됩니다. 페예르 평균의 (2)의 마지막 문장이 $\sigma_N(f; x) = \sigma_N(g; x)$를 바로 줍니다.
:::

:::proof
**2의 증명.** 모든 정수 $n$에서 $\hat{f}(n) = \hat{g}(n)$이므로 [[fejer-mean|페예르 평균]]의 (2)의 마지막 문장에 의해 모든 자연수 $N$에서 $\sigma_N(f; x) = \sigma_N(g; x)$이다. 곧 $N$번째 항이 $\sigma_N(f; x)$인 복소수열과 $\sigma_N(g; x)$인 복소수열은 같은 수열이다.

(i) [[fejer-theorem|페예르 정리]]의 (2)에 의해 이 수열은 $f(x)$로 수렴하고, 같은 (2)를 $g$에 쓰면 $g(x)$로도 수렴한다. [[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)에 의해 $f(x) = g(x)$이다.

(ii) 영함수 $O$는 값이 $0$인 상수함수이므로 [[continuous-map]]의 (2)에 의해 연속이고, [[periodic-function|주기함수]]의 (3)에 의해 $2\pi$-주기이며, [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 적분가능한 $2\pi$-주기함수이고 모든 정수 $n$에서 $\hat{O}(n) = 0 = \hat{f}(n)$이다. (i)을 $g = O$에 쓰면 $f(x) = O(x) = 0$이다.

(iii) 가정은 $f$에 대하여 $L_+$, $L_-$가, $g$에 대하여 $M_+$, $M_-$가 [[fejer-theorem|페예르 정리]]의 (3)의 가정을 만족한다는 것이다. 페예르 정리의 (3)에 의해 같은 수열이 $(L_+ + L_-)/2$와 $(M_+ + M_-)/2$로 수렴하므로, 복소수열의 수렴의 (2)에 의해 두 수는 같고, $2$를 곱하면 $L_+ + L_- = M_+ + M_-$이다.

**1의 증명.** $f$, $g$는 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 모든 실수 $x$에서 그 (1)의 (c)가 성립하고, 그 (1)에 의해 $f$와 $g$는 모든 실수 $x$에서 연속이다. 연속인 $2\pi$-주기함수는 적분가능한 $2\pi$-주기함수이므로([[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (1)) (2)의 (i)에 의해 모든 실수 $x$에서 $f(x) = g(x)$이고, 두 함수 $\mathbb{R} \to \mathbb{C}$는 같다. 둘째 문장은 $g = O$로 두면 나온다((2)의 (ii)의 증명에서 $O$가 연속이고 계수가 모두 $0$임을 보았다).

**3의 증명.** [[fourier-coefficients-examples|푸리에 계수의 예]]의 (4)에 의해 $z$는 적분가능한 $2\pi$-주기함수이고 모든 계수가 $0$이며 $z(0) = 1$이다. (2)의 (ii)의 증명에서처럼 $O$는 연속이고 계수가 모두 $0$이다. $1 \ne 0$이므로 $z \ne O$이고 $z(0) \ne O(0)$이다. 만일 $z$가 $0$에서 연속이면 (2)의 (i)에 의해 $z(0) = O(0)$이어야 하므로, $z$는 $0$에서 연속이 아니다.
:::

## 예시와 반례

:::example[계수만 알려 준 연속함수]
연속인 $2\pi$-주기함수 $f$에 대하여 $\hat{f}(0) = 1/2$, $\hat{f}(2) = \hat{f}(-2) = 1/4$이고 나머지 계수가 모두 $0$이라고만 알려졌다고 합시다. $p(x) = \frac{1}{2} + \frac{1}{4}\exp(2ix) + \frac{1}{4}\exp(-2ix)$로 둔 $p$는 차수가 $2$ 이하인 삼각다항식이고, [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $\hat{p}(n)$은 $p$의 $n$번째 계수이므로 $f$의 계수와 모두 같습니다. 삼각다항식은 연속인 $2\pi$-주기함수이므로([[trigonometric-polynomial|삼각다항식]]의 (5)) (1)에 의해 $f = p$입니다. 계수를 아는 것만으로 연속함수가 정해집니다.
:::

:::counterexample[계단함수와 점프에서 값을 바꾼 함수]
[[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (2)의 계단함수 $h$는 $-\pi \le x < 0$에서 $-1$, $0 \le x < \pi$에서 $1$인 함수를 늘인 것입니다. $-\pi < x < 0$에서 $-1$, $0 < x < \pi$에서 $1$, $x = -\pi$와 $x = 0$에서 $0$인 함수 $[-\pi, \pi) \to \mathbb{C}$의 $2\pi$-주기적 연장을 $\tilde{h}$라 하면, $[-\pi, \pi]$에서 $h$와 $\tilde{h}$가 다른 점은 $-\pi$, $0$, $\pi$뿐입니다. [[fourier-coefficients|푸리에 계수]]의 (7)의 (ii)에 의해 $\tilde{h}$는 적분가능한 $2\pi$-주기함수이고 계수가 $h$와 모두 같습니다. 그런데 $h(0) = 1 \ne 0 = \tilde{h}(0)$입니다.

이것은 (2)의 (i)과 어긋나지 않습니다. $0 < t < \pi$이면 $h(t) = \tilde{h}(t) = 1$이고 $h(-t) = \tilde{h}(-t) = -1$이어서, $|h(-t) - h(0)| = 2$이고 $|\tilde{h}(-t) - \tilde{h}(0)| = 1$입니다. 그래서 $\varepsilon = 1/2$에 맞는 양수 $\eta$가 어느 쪽에도 없고, 두 함수 모두 $0$에서 연속이 아닙니다. 대신 $L_+ = M_+ = 1$, $L_- = M_- = -1$이 (2)의 (iii)의 가정을 만족하고($\eta = \pi$), 결론 $1 + (-1) = 1 + (-1)$이 맞습니다.
:::

## 확인 질문

:::check[계수가 모두 같은 두 적분가능한 $2\pi$-주기함수가 한 점에서 값이 다르면, 그 점에 대하여 무엇을 알 수 있는가?]
(2)의 (i)의 대우에 의해, 그 점에서 두 함수 가운데 적어도 하나는 연속이 아닙니다. 둘 중 어느 쪽이 연속이 아닌지는 계수만으로 알 수 없습니다. (3)에서는 영함수가 연속이고 $z$가 연속이 아닙니다.
:::

:::check[(1)에서 "모든 정수 $n$"을 "$|n| \le 10$인 정수 $n$"으로 바꾸어도 되는가?]
되지 않습니다. 영함수와 $x$에서의 값이 $\exp(11ix)$인 함수는 [[trigonometric-polynomial|삼각다항식]]의 (2)의 (i)과 (5)에 의해 둘 다 연속인 $2\pi$-주기함수이고, [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $|n| \le 10$에서 계수가 모두 $0$으로 같지만, 두 함수는 같지 않습니다($\exp(0) = 1 \ne 0$). 증명에서도 페예르 평균 $\sigma_N$이 같다는 것은 $|n| \le N - 1$의 계수가 같을 때만 나오므로, 모든 $N$에서 같으려면 모든 계수가 같아야 합니다.
:::
