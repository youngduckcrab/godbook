---
title: 체비쇼프 함수의 이상적분
title_en: The Improper Integral of the Chebyshev Function
aliases: [(ψ(x) − x)/x² 의 이상적분의 수렴, ψ(exp(t))exp(−t) − 1 의 이상적분, convergence of the integral of (ψ(x) − x)/x²]
kind: theorem
field: number-theory
msc: ["11N05", "40E05"]
level: undergrad
summary: "ψ(exp(t))exp(−t) − 1 의 0 부터 ∞ 까지의 이상적분이 수렴하고 그 값은 −1 에서 오일러–마스케로니 상수를 뺀 수임을 뉴먼의 타우버 정리로 증명한다. T 까지의 적분은 exp(T) 이하인 n 에 걸친 Λ(n)/n 의 합에서 ψ(exp(T))exp(−T) 와 T 를 뺀 것과 같고, 변수를 x 로 쓰면 (ψ(x) − x)/x² 의 1 부터 ∞ 까지의 이상적분이다."
requires: [chebyshev-psi, von-mangoldt-function, floor-function, harmonic-sum-and-euler-constant, exponential-function, natural-logarithm, finite-sum-of-reals, unbounded-interval-notation, improper-integral, laplace-transform-of-chebyshev-psi, newman-theorem-examples, regularized-log-derivative, newman-tauberian-theorem, complex-field, complex-power-of-a-positive-real, complex-exponential-function, complex-finite-sum, integral-of-complex-valued-function, linearity-of-the-integral, monotone-implies-integrable, continuous-implies-integrable, product-is-integrable, oriented-integral, changing-finitely-many-values, real-power, antiderivative-and-integral-of-power, limit-at-infinity]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "11절 An Improper Integral, Lemma 11.1 과 그 증명 (pp. 21–22), Remark 11.3 (p. 22)"
    checked: original
    note: "출처의 Lemma 11.1 은 ϑ 에 대한 것으로, 1 부터 ∞ 까지의 (ϑ(x) − x)/x² 의 적분이 수렴한다고 진술한다. 증명은 f(t) = ϑ(e^t)e^{−t} − 1 에 뉴먼의 정리(Theorem 10.1)를 쓰는 것이고, 체비쇼프의 어림, Φ(s) − (s − 1)^{−1} 의 연장, Φ 의 라플라스 표현, 뉴먼의 정리를 차례로 부른다. 이 항목은 ϑ, Φ 를 ψ, −ζ′/ζ 로 바꾸어 같은 순서로 증명한다. 출처는 마지막에 x = e^t 로 바꾸어 x 의 적분으로 적는다. 이 항목은 t 의 적분을 (1)로, x 의 적분을 (3)으로 진술하고, (3)은 치환 대신 두 적분이 같은 유한 합이라는 것으로 증명한다. Remark 11.3 은 적분의 값이 g(0) 이고 그것이 증명에 필요하지 않다고 적으며 그 수를 계산하지 않는다. (1)은 ψ 에 대한 그 값을 적는다."
  - ref: hol-light-prime-number-theorem
    loc: "MERTENS_LIMIT, pnt.ml:3428–3457"
    checked: original
    note: "출처는 소수 정리로 가는 길에서 n 이하인 소수 p 에 걸친 (log p)/p 의 합에서 log n 을 뺀 수열이 수렴한다는 것을 증명한다. 진술 (2)는 폰 망골트 함수로 쓴 같은 꼴의 합 Σ Λ(n)/n 에서 T 를 뺀 것을 적분과 잇는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
체비쇼프 함수 $\psi$는 [[chebyshev-psi|체비쇼프 함수 ψ]], 폰 망골트 함수 $\Lambda$는 [[von-mangoldt-function|폰 망골트 함수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], 상수 $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이다. $\exp$는 [[exponential-function|지수함수]], $\ln$은 [[natural-logarithm|자연로그]], 유한 합 $\sum_{n=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $[0, \infty)$와 $[1, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 국소 적분가능과 이상적분은 [[improper-integral|이상적분]]의 것이다.

$f$는 [[laplace-transform-of-chebyshev-psi|체비쇼프 함수 ψ 의 라플라스 변환]]의 함수, 곧 $f(t) = \psi(\exp(t))\exp(-t) - 1$로 정한 $f : [0, \infty) \to \mathbb{R}$이다. 다음이 성립한다.

1. (**이상적분의 수렴**) 이상적분 $\int_0^\infty f$는 수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty \bigl(\psi(\exp(t))\exp(-t) - 1\bigr)\,dt \\
   &\quad = -1 - \gamma_E
   \end{aligned}
   $$
   이다.
2. ($T$까지의 적분) 모든 양의 실수 $T$에서
   $$
   \begin{aligned}
   &\int_0^T f \\
   &\quad = \sum_{n=1}^{\lfloor \exp(T) \rfloor} \frac{\Lambda(n)}{n} \\
   &\qquad - \psi(\exp(T))\exp(-T) - T
   \end{aligned}
   $$
   이다.
3. ($x$로 쓴 꼴) $x$에서의 값이 $(\psi(x) - x)/x^2$인 함수 $[1, \infty) \to \mathbb{R}$는 국소 적분가능하고, $1 < c$인 모든 실수 $c$에서
   $$
   \int_1^c \frac{\psi(x) - x}{x^2}\,dx = \int_0^{\ln c} f
   $$
   이다. 이상적분 $\int_1^\infty \dfrac{\psi(x) - x}{x^2}\,dx$는 수렴하고 그 값도 $-1 - \gamma_E$이다.
:::

:::english
The Chebyshev function $\psi$, the von Mangoldt function $\Lambda$, the floor $\lfloor x \rfloor$ and the Euler–Mascheroni constant $\gamma_E$ are those of their own entries. $\exp$ is the exponential function, $\ln$ is the natural logarithm, and the finite sum $\sum_{n=1}^{N}$ is that of the entry on finite sums of real numbers. $[0, \infty)$ and $[1, \infty)$ are as in the entry on notation for unbounded intervals; local integrability and improper integrals are as in the entry on improper integrals.

Let $f$ be the function of the entry on the Laplace transform of $\psi$, that is, $f : [0, \infty) \to \mathbb{R}$ with $f(t) = \psi(\exp(t))\exp(-t) - 1$. The following hold.

1. (**Convergence of the improper integral**) The improper integral $\int_0^\infty f$ converges and
   $$
   \begin{aligned}
   &\int_0^\infty \bigl(\psi(\exp(t))\exp(-t) - 1\bigr)\,dt \\
   &\quad = -1 - \gamma_E.
   \end{aligned}
   $$
2. (The integral up to $T$) For every positive real number $T$,
   $$
   \begin{aligned}
   &\int_0^T f \\
   &\quad = \sum_{n=1}^{\lfloor \exp(T) \rfloor} \frac{\Lambda(n)}{n} \\
   &\qquad - \psi(\exp(T))\exp(-T) - T.
   \end{aligned}
   $$
3. (In terms of $x$) The function $[1, \infty) \to \mathbb{R}$ whose value at $x$ is $(\psi(x) - x)/x^2$ is locally integrable, and for every real number $c$ with $1 < c$
   $$
   \int_1^c \frac{\psi(x) - x}{x^2}\,dx = \int_0^{\ln c} f.
   $$
   The improper integral $\int_1^\infty \dfrac{\psi(x) - x}{x^2}\,dx$ converges, and its value is also $-1 - \gamma_E$.
:::

## 직관

$f(t)$는 $x = \exp(t)$에서 $\psi(x)/x$가 $1$에서 벗어난 정도입니다. 이 정리는 벗어난 정도를 $t$로 잰 시간에 걸쳐 모두 더하면 유한한 수가 된다고 말합니다. 넘친 것과 모자란 것이 서로 지워지는 것까지 합친 말이고, $|f|$를 더한 것에 대한 말은 아닙니다. 또 $f(t)$가 $0$으로 간다는 말도 아직 아닙니다. 그것은 $\psi$가 단조증가라는 것을 한 번 더 써야 나옵니다.

새로 계산하는 것은 거의 없습니다. 앞에서 준비한 조각이 뉴먼의 타우버 정리의 빈칸에 하나씩 들어갑니다. 유계라는 가정은 체비쇼프의 어림이, 잘린 변환이 다가가는 함수는 $\psi$의 라플라스 변환이, 그 함수가 직선 $\operatorname{Re} z = 0$ 너머까지 정칙이라는 것은 로그 도함수의 연장이 채웁니다. 마지막 것 뒤에는 제타 함수가 직선 $\operatorname{Re} s = 1$ 위에서 $0$이 되지 않는다는 정리가 있습니다. 직선 위에 영점이 있었다면 채울 수 없는 칸입니다. 직선 위의 두 점 때문에 결론이 깨지는 함수는 [[newman-theorem-examples|뉴먼 정리의 예]]의 (2)에 있습니다.

## 증명

아래에서 "변환 (n)"은 [[laplace-transform-of-chebyshev-psi|체비쇼프 함수 ψ 의 라플라스 변환]]의, "연장 (n)"은 [[regularized-log-derivative|로그 도함수의 연장]]의 번호입니다.

:::idea
(1)은 뉴먼의 타우버 정리에 $f$, $B = 1 + \ln 4$와 로그 도함수의 연장의 $U$, $G$를 넣는 것이다. (2)는 변환 (2)에 $s = 1$을 넣은 것이고, (3)은 $x$의 적분을 같은 방법으로 계산해 (2)와 견준다.
:::

:::hint
뉴먼의 타우버 정리의 가정을 적어 놓고, 각각을 어느 항목의 어느 번호가 주는지 표를 만들어 보세요.
:::

:::hint
(3)에서 $1 \le x \le c$이면 $\psi(x)$는 $n \le x$인 $n$의 $\Lambda(n)$을 더한 것입니다. $n$의 몫은 $\Lambda(n)\int_n^c x^{-2}\,dx$입니다.
:::

:::proof
**1의 증명.** [[newman-tauberian-theorem|뉴먼의 타우버 정리]]의 가정을 하나씩 확인한다.

- 변환 (1)에 의해 $f$는 $[0, \infty)$에서 국소 적분가능한 실함수이고, $B = 1 + \ln 4$로 두면 모든 $t$에서 $|f(t)| \le B$이다.
- $U$와 $G$를 연장 (3)의 것으로 둔다. $U$는 $\operatorname{Re} z \ge 0$인 모든 복소수 $z$를 원소로 갖는 열린집합이고 $G : U \to \mathbb{C}$는 정칙함수이다.
- $\operatorname{Re} z > 0$이면 연장 (4)에 의해
  $$
  \begin{aligned}
  G(z) &= \frac{1}{1 + z}\sum_{n=1}^{\infty} \Lambda(n)\,n^{-(1 + z)} \\
  &\quad - \frac{1}{z}
  \end{aligned}
  $$
  이다. 따라서 변환 (4)는 "$\operatorname{Re} z > 0$인 모든 복소수 $z$와 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어, $0 < T$이고 $K < T$인 모든 실수 $T$에서 $|g_T(z) - G(z)| < \varepsilon$이다"라는 말이고, 이것이 그 정리의 가정 (가)이다.

그 정리의 (2)에 의해 $\int_0^\infty f$는 수렴하고 $\iota\bigl(\int_0^\infty f\bigr) = G(0)$이다. 연장 (5)에 의해 $G(0) = -1 - \gamma_E$, 곧 $\iota(-1 - \gamma_E)$이고, [[complex-field]]의 (2)에 의해 $\iota$는 단사이므로 $\int_0^\infty f = -1 - \gamma_E$이다.

**2의 증명.** 변환 (2)를 $s = 1$, 곧 $\iota(1)$로 쓴다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (1)에 의해 $n^{-\iota(1)} = \iota(n^{-1})$이고, [[complex-exponential-function|복소 지수함수]]의 (2), [[complex-finite-sum|복소수의 유한 합]]의 (6), [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)에 의해 양쪽은 각각 실수를 $\iota$로 옮긴 것이다. $\iota$가 단사이므로
$$
\begin{aligned}
&\int_0^T \psi(\exp(t))\exp(-t)\,dt \\
&\quad = \sum_{n=1}^{\lfloor \exp(T) \rfloor} \frac{\Lambda(n)}{n} \\
&\qquad - \psi(\exp(T))\exp(-T)
\end{aligned}
$$
이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 여기서 $\int_0^T 1\,dt = T$를 빼면 (2)이다.

**3의 증명.** $c$를 $1 < c$인 실수, $N = \lfloor c \rfloor$라 하자. $N$은 자연수이다. $\psi$는 [[chebyshev-psi|체비쇼프 함수 ψ]]의 (2)에 의해 단조증가이고 $x^{-2}$, $x^{-1}$은 $[1, c]$에서 연속이므로, [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4), [[continuous-implies-integrable|연속함수의 적분가능성]]의 (2), [[product-is-integrable|곱의 적분가능성]]의 (1)과 적분의 선형성의 (4)에 의해 $\psi(x)x^{-2} - x^{-1}$, 곧 $(\psi(x) - x)/x^2$은 $[1, c]$에서 적분가능하다. $1$은 $[1, \infty)$의 최솟값이므로 [[improper-integral|이상적분]]의 (1)의 (iv)에 의해 이 함수는 국소 적분가능하다.

$1 \le n \le N$인 정수 $n$마다 $h_n : [1, c] \to \mathbb{R}$를 $n \le x$이면 $h_n(x) = 1$, $x < n$이면 $h_n(x) = 0$으로 정한다. $1 \le x \le c$이면 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $n \le \lfloor x \rfloor$인 것은 정확히 $n \le x$일 때이므로 $\psi(x) = \sum_{n=1}^{N} \Lambda(n)\,h_n(x)$이다. $h_n$은 단조증가이므로 $h_n(x)x^{-2}$은 $[1, c]$에서 적분가능하다. $[1, n]$에서 이 함수는 많아야 한 점 $n$에서만 $0$이 아니므로, [[oriented-integral|방향 있는 적분]]의 (2), (5)와 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)에 의해($n = 1$이면 $1$부터 $n$까지의 적분은 정의에 의해 $0$이다)
$$
\begin{aligned}
\int_1^c h_n(x)\,x^{-2}\,dx &= \int_n^c x^{-2}\,dx \\
&= \frac{1}{n} - \frac{1}{c}
\end{aligned}
$$
이다. 둘째 등식은 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 $-x^{-1}$의 도함수가 $x^{-2}$이라는 것과 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에서 나온다. $\Lambda(n)$을 곱해 더하고, [[natural-logarithm|자연로그]]의 (5)에 의한 $\int_1^c x^{-1}\,dx = \ln c$를 빼면
$$
\begin{aligned}
&\int_1^c \frac{\psi(x) - x}{x^2}\,dx \\
&\quad = \sum_{n=1}^{N} \frac{\Lambda(n)}{n} - \frac{1}{c}\sum_{n=1}^{N} \Lambda(n) - \ln c \\
&\quad = \sum_{n=1}^{N} \frac{\Lambda(n)}{n} - \frac{\psi(c)}{c} - \ln c
\end{aligned}
$$
이다. $0 < \ln c$이고 $\exp(\ln c) = c$이므로 (2)를 $T = \ln c$로 쓴 오른쪽과 같다.

$\varepsilon$을 양의 실수라 하자. (1)과 이상적분의 (4), [[limit-at-infinity|무한대에서의 극한]]에 의해 실수 $K$가 있어, $0 \le T$이고 $K < T$인 모든 $T$에서 $\bigl|\int_0^T f - (-1 - \gamma_E)\bigr| < \varepsilon$이다. $1$과 $\exp(K)$ 가운데 작지 않은 쪽보다 $c$가 크면 $1 < c$이고 $K < \ln c$이므로 $\bigl|\int_1^c (\psi(x) - x)/x^2\,dx - (-1 - \gamma_E)\bigr| < \varepsilon$이다. 다시 이상적분의 (4)에 의해 $\int_1^\infty (\psi(x) - x)/x^2\,dx$는 수렴하고 그 값은 $-1 - \gamma_E$이다.
:::

## 예시와 반례

:::example[적분의 값이 다가가는 모습]
(2)와 (3)으로 $1$부터 $c$까지의 적분을 계산해 소수점 아래 넷째 자리까지 어림하면 다음과 같습니다.

| $c$ | $1$부터 $c$까지의 적분 |
|---|---|
| $10$ | $-1.3911$ |
| $100$ | $-1.5600$ |
| $1000$ | $-1.5757$ |
| $10^6$ | $-1.5772$ |

$-1 - \gamma_E$는 어림하면 $-1.5772$입니다. 적분의 상당 부분은 처음에 쌓입니다. $1 \le x < 2$에서 $\psi(x) = 0$이므로 $1$부터 $2$까지의 적분만으로 $-\ln 2 \approx -0.6931$입니다.
:::

:::counterexample[빼는 수 1 을 다른 수로 바꾸면]
$c$를 $1$이 아닌 실수라 하고 $f_c(t) = \psi(\exp(t))\exp(-t) - c$로 둡니다. $f_c$도 국소 적분가능하고 유계입니다. 그런데 $f_c(t) = f(t) + (1 - c)$이므로
$$
\int_0^T f_c = \int_0^T f + (1 - c)T
$$
이고, $T$가 커질 때 첫째 항은 $-1 - \gamma_E$로 수렴하지만 둘째 항의 절댓값 $|1 - c|\,T$는 끝없이 커집니다. 그래서 $f_c$의 이상적분은 수렴하지 않습니다. 깨지는 것은 $G$에 관한 가정입니다. $\operatorname{Re} z > 0$에서 $f_c$의 잘린 라플라스 변환이 다가가는 수는 $G(z) + (1 - c)/z$이고, 둘째 항이 $z = 0$ 근처에서 유계가 아니므로 $0$을 품는 열린집합까지 정칙함수로 이을 수 없습니다. $1$은 $\zeta$가 $1$ 근처에서 $\frac{1}{s - 1}$처럼 커지는 것을 지우는 수입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 체비쇼프의 어림 $\psi(x) \le (2 + \ln 4)x$는 어디에 쓰이는가?]
변환 (1)과 (4)를 거쳐 두 번 쓰입니다. 하나는 $f$가 유계라는 가정이고, 다른 하나는 $T$를 키울 때 $\psi(\exp(T))\exp(-(1 + z)T)$가 $0$으로 가서 가정 (가)가 성립한다는 것입니다.
:::

:::check[(1)만으로 $\psi(x)/x$가 $1$로 수렴한다고 할 수 있는가?]
이상적분의 수렴만으로는 안 됩니다. 어떤 함수의 이상적분이 수렴해도 그 함수는 드문드문 튈 수 있습니다. 예를 들어 $t$가 자연수이면 $1$, 아니면 $0$인 함수는 모든 $T > 0$에서 $\int_0^T$가 $0$이지만 $0$으로 수렴하지 않습니다. $\psi$가 단조증가라는 것을 함께 써야 합니다.
:::
