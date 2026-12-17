---
title: 감마함수의 1/2 에서의 값
title_en: Value of the Gamma Function at One Half
aliases: [Γ(1/2) = √π, 반정수에서의 감마함수, "Γ(n + 1/2)", gamma function at one half, "∫ xᵐ exp(−x²) dx"]
kind: theorem
field: real-analysis
msc: ["33B15", "26A42"]
level: undergrad
summary: "0 이상인 정수 m 에서 ∫₀^∞ xᵐ exp(−x²) dx 는 수렴하고 Γ((m + 1)/2)/2 와 같다(치환 t = x²). m = 0 에 가우스 적분을 쓰면 Γ(1/2) = √π 이고, 점화식으로 0 이상인 정수 n 에서 Γ(n + 1/2) = (2n)!√π/(4ⁿ n!) 이다. 따라서 ∫₀^∞ x²ᵏ exp(−x²) dx = (2k)!√π/(2·4ᵏ k!), ∫₀^∞ x²ᵏ⁺¹ exp(−x²) dx = k!/2 이다."
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, real-power, square-root-exists, exponential-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, power-function-is-continuous, derivative-of-power, continuously-differentiable, continuous-implies-integrable, factorial-from-zero, improper-integral, improper-integral-on-open-interval, improper-and-riemann-integral, properties-of-improper-integrals, change-of-variables-in-improper-integrals, gamma-function, gamma-functional-equation, gamma-and-exponential-integrals-examples, gaussian-integral]
proof: full
sources:
  - ref: teo-mathematical-analysis-2
    loc: "6.7 Some Important Integrals and Their Applications, 식 (6.20) 앞뒤 p.511 (2312.17402.txt 19969–19987줄), Theorem 6.79 와 그 증명 p.511–512 (19988–20021줄)"
    checked: original
    note: "출처는 감마함수를 Γ(s) = ∫_0^∞ t^{s−1}e^{−t} dt 로 두고 Γ(s + 1) = sΓ(s), Γ(n + 1) = n! 을 적은 뒤(p.511), Theorem 6.79 에서 Γ(1/2) = √π 를 진술한다. 증명은 Proposition 6.78 의 √π = 2∫_0^∞ e^{−x²} dx 를 a → 0⁺, L → ∞ 의 두 극한으로 쓰고 [a, L] 위에서 t = x² 로 치환해 2∫_a^L e^{−x²} dx = ∫_{a²}^{L²} t^{−1/2}e^{−t} dt 를 얻는다(p.512). 이 항목의 (1)은 같은 진술이고, (3)은 같은 치환을 xᵐ 이 곱해진 피적분함수에 이상적분의 치환 정리로 한 번에 쓴 것이다. 출처의 √π 는 극좌표로 얻은 값이고, 이 항목은 이 사이트의 가우스 적분 항목의 (4)를 쓴다."
  - ref: schatz-wallis-probability-integral
    loc: "2. Connecting Two Famous Formulas, Theorem 2.1 과 그 증명 p.2–3 (2209.12670.txt 58–150줄)"
    checked: original
    note: "출처 Theorem 2.1 은 0 이상인 정수 n 에서 E_n = ∫_0^∞ xⁿe^{−x²} dx 로 두고 (a) 수렴, (b) E_{n+2} = ((n + 1)/2)E_n, (c) n ≥ 1 에서 E_{2n} = (1·3·5·…·(2n − 1)/2ⁿ)E_0, (d) E_{2n+1} = n!/2 를 진술한다. 증명은 E_1 = 1/2 를 원시함수로 계산하고 E_0 의 수렴을 비교 판정법으로 보인 뒤, 부분적분으로 (b)를 얻고 (c), (d)는 귀납으로 얻는다고 적는다. 이 항목의 (3)의 적분은 출처의 E_m 이고, (4)는 출처의 (c)에 E_0 = √π/2 를 넣은 것과 (d)이다. 이 항목은 부분적분 대신 감마함수의 점화식을 거친다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 반정수 감마값, 적률, 꼬리 어림을 수치로 재계산"
---

:::statement
감마함수 $\Gamma : (0, \infty) \to \mathbb{R}$와 $g_x(t) = t^{x-1}\exp(-t)$는 [[gamma-function|감마함수]]의 것이고, $0$ 이상인 정수 $n$의 계승 $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 지수함수 $\exp$는 [[exponential-function]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이며, $x^m$($m$은 $0$ 이상인 정수)은 [[power-of-a-real-number]]의 거듭제곱이다(특히 $0^0 = 1$). 한 끝이 이상인 이상적분 $\int_0^\infty$와 그 수렴은 [[improper-integral|이상적분]]의 것이다.

$0$ 이상인 정수 $m$에 대하여 $x$에서의 값이 $x^m\exp(-x^2)$인 함수 $[0, \infty) \to \mathbb{R}$는 연속함수이다. 다음이 성립한다.

1. ($\Gamma(1/2)$)
   $$
   \Gamma(1/2) = \sqrt{\pi}
   $$
   이다.
2. (반정수) $0$ 이상인 모든 정수 $n$에서
   $$
   \Gamma\Bigl(n + \frac{1}{2}\Bigr) = \frac{(2n)!\,\sqrt{\pi}}{4^n\,n!}
   $$
   이다. 특히 $\Gamma(3/2) = \sqrt{\pi}/2$이고 $\Gamma(5/2) = 3\sqrt{\pi}/4$이다.
3. (제곱 치환) $0$ 이상인 모든 정수 $m$에서 $\int_0^\infty x^m\exp(-x^2)\,dx$는 수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty x^m\exp(-x^2)\,dx \\
   &\quad = \frac{1}{2}\,\Gamma\Bigl(\frac{m + 1}{2}\Bigr)
   \end{aligned}
   $$
   이다.
4. (짝수와 홀수 거듭제곱) $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &\int_0^\infty x^{2k}\exp(-x^2)\,dx \\
   &\quad = \frac{(2k)!\,\sqrt{\pi}}{2 \cdot 4^k\,k!}, \\
   &\int_0^\infty x^{2k+1}\exp(-x^2)\,dx \\
   &\quad = \frac{k!}{2}
   \end{aligned}
   $$
   이다.
:::

:::english
The gamma function $\Gamma : (0, \infty) \to \mathbb{R}$ and $g_x(t) = t^{x-1}\exp(-t)$ are those of the entry on the gamma function, and the factorial $n!$ of an integer $n \ge 0$ is that of the entry on factorials from zero. The exponential function $\exp$ is that of the entry on the exponential function, the square root $\sqrt{a}$ is that of the entry on the existence of square roots, and $x^m$ ($m$ an integer $\ge 0$) is the power of a real number (in particular $0^0 = 1$). The improper integral $\int_0^\infty$ with one improper end and its convergence are those of the entry on improper integrals.

For an integer $m \ge 0$, the function $[0, \infty) \to \mathbb{R}$ whose value at $x$ is $x^m\exp(-x^2)$ is continuous. The following hold.

1. ($\Gamma(1/2)$)
   $$
   \Gamma(1/2) = \sqrt{\pi}.
   $$
2. (Half-integers) For every integer $n \ge 0$,
   $$
   \Gamma\Bigl(n + \frac{1}{2}\Bigr) = \frac{(2n)!\,\sqrt{\pi}}{4^n\,n!}.
   $$
   In particular $\Gamma(3/2) = \sqrt{\pi}/2$ and $\Gamma(5/2) = 3\sqrt{\pi}/4$.
3. (Square substitution) For every integer $m \ge 0$, $\int_0^\infty x^m\exp(-x^2)\,dx$ converges and
   $$
   \begin{aligned}
   &\int_0^\infty x^m\exp(-x^2)\,dx \\
   &\quad = \frac{1}{2}\,\Gamma\Bigl(\frac{m + 1}{2}\Bigr).
   \end{aligned}
   $$
4. (Even and odd powers) For every integer $k \ge 0$,
   $$
   \begin{aligned}
   &\int_0^\infty x^{2k}\exp(-x^2)\,dx \\
   &\quad = \frac{(2k)!\,\sqrt{\pi}}{2 \cdot 4^k\,k!}, \\
   &\int_0^\infty x^{2k+1}\exp(-x^2)\,dx \\
   &\quad = \frac{k!}{2}.
   \end{aligned}
   $$
:::

## 직관

감마함수의 값 $\Gamma(x) = \int_0^\infty t^{x-1}\exp(-t)\,dt$에서 $t = x^2$로 놓으면 $\exp(-t)$가 $\exp(-x^2)$가 되고, $dt$가 $2x\,dx$가 됩니다. 그러면 $t^{x-1}$의 지수가 두 배가 되면서 $2x$와 합쳐져, 감마함수의 적분이 $x$의 거듭제곱을 곱한 $\exp(-x^2)$의 적분으로 바뀝니다((3)). 거듭제곱이 $x^0 = 1$이면 그것은 가우스 적분이고, 그 값 $\sqrt{\pi}/2$에서 $\Gamma(1/2) = \sqrt{\pi}$가 나옵니다((1)).

감마함수는 $\Gamma(x + 1) = x\,\Gamma(x)$를 만족하므로, $1/2$에서의 값을 알면 $3/2$, $5/2$, …에서의 값이 차례로 정해집니다((2)). 정수에서의 값 $\Gamma(n + 1) = n!$과 함께 쓰면, (3)의 적분은 거듭제곱의 지수가 짝수일 때와 홀수일 때 모두 계산됩니다((4)). 지수가 홀수이면 $\pi$가 나오지 않고, 짝수이면 $\sqrt{\pi}$가 나옵니다.

## 증명

:::idea
(3)은 감마함수의 적분에 치환 $t = x^2$를 쓰는 것이다. 이상적분의 치환 정리의 양 끝 판으로 $(0, \infty)$ 위에서 치환하고, $(0, \infty)$ 위의 적분을 $[0, \infty)$ 위의 적분으로 옮긴다. (1)은 (3)을 $m = 0$에 쓰고 가우스 적분의 값과 견주며, (2)는 감마함수의 점화식으로 $n$에 대한 귀납을 한다. (4)는 (3)에 (2)와 $\Gamma(k + 1) = k!$을 넣는다.
:::

:::hint
$x > 0$이면 $(x^2)^{(m-1)/2}\cdot 2x = 2x^m$임을 먼저 확인하세요.
:::

:::proof
"치환 (5)"처럼 쓴 것은 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 번호이고, "실수 지수 (4)"는 [[real-power]]의 번호, "거듭제곱 (6)"은 [[power-of-a-real-number]]의 번호, "양 끝 (1)"은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 번호, "감마 (1)"은 [[gamma-function|감마함수]]의 번호, "점화식 (1)"은 [[gamma-functional-equation|감마함수의 점화식과 계승]]의 번호이다.

**피적분함수.** $0$ 이상인 정수 $m$에 대하여 $h_m(x) = x^m\exp(-x^2)$으로 정한 $h_m : [0, \infty) \to \mathbb{R}$를 생각하자(이 증명 안에서만 쓰는 이름이다). [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1)에 의해 $x^m$과 $x^2$은 $x$의 연속함수이고, [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $-x^2$도 그렇다. [[exponential-function|지수함수]]의 (2)와 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $\exp(-x^2)$는 연속이고, 다시 연속함수의 합·곱·몫의 (3)에 의해 그 곱 $h_m$은 연속함수이다(제한은 [[continuous-function]]의 (5)). 따라서 $h_m$은 어느 구간에서도 국소 적분가능하고([[improper-integral|이상적분]]의 (1)의 (iii)), 닫힌구간 $[0, 1]$에서 리만 적분가능하다([[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)).

**3의 증명.** $m$을 $0$ 이상인 정수라 하고 $r = (m + 1)/2$로 두면 $0 < r$이다. 열린구간 $(0, \infty)$ 위의 함수 $q(x) = x^2$을 치환 (5)의 치환 함수로 쓴다($I = J = (0, \infty)$).

- $q$는 연속미분가능하고 $q'(x) = 2x$이다([[continuously-differentiable]]의 (4)와 (2), [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)).
- $q$는 순증가이다. $0 < x < y$이면 거듭제곱 (6)의 (ii)에 의해 $x^2 < y^2$이다.
- $q$는 $I$의 왼쪽 끝에서 $0$으로 수렴한다. 양의 실수 $\varepsilon$이 주어지면 $\rho = \min\{1, \varepsilon/2\}$로 두자. $0 < x \le \rho$이면 $x \le 1$이므로 $x^2 = x\cdot x \le x \le \varepsilon/2 < \varepsilon$이고, $0 < x^2$이므로 $|q(x) - 0| < \varepsilon$이다.
- $q$는 $I$의 오른쪽 끝에서 $\infty$로 발산한다. 실수 $M$이 주어지면 $\rho = \max\{M, 1\} + 1$로 두자. $\rho \le x$이면 $1 < x$이므로 $x^2 = x\cdot x > x \ge \rho > M$이다.

($\min$, $\max$는 [[absolute-value]]의 것이다.) 감마 (1)에 의해 $g_r$의 $(0, \infty)$ 위의 이상적분은 양 끝이 이상인 적분의 뜻으로 수렴하고 값은 $\Gamma(r)$이며, $g_r$은 연속함수이다. 치환 (5)에 의해 $(0, \infty)$ 위에서 $x$에서의 값이 $g_r(q(x))\,q'(x)$인 함수의 양 끝이 이상인 적분도 수렴하고 값은 $\Gamma(r)$이다.

그 피적분함수를 계산한다. $0 < x$라 하자. 실수 지수 (1)에 의해 $x^2$은 실수 지수의 뜻의 $x^2$과 같고, 실수 지수 (4)의 (iii)에 의해 $(x^2)^{r-1} = x^{2(r-1)} = x^{m-1}$이다($2(r - 1) = m - 1$). 실수 지수 (4)의 (ii)의 $a^y a = a^{y+1}$에 의해 $x^{m-1}\cdot x = x^m$이고, 실수 지수 (1)에 의해 이 $x^m$은 거듭제곱 $x^m$과 같다. 따라서
$$
\begin{aligned}
g_r(q(x))\,q'(x) &= (x^2)^{r-1}\exp(-x^2) \\
&\quad \cdot 2x \\
&= 2\,x^m\exp(-x^2) \\
&= 2\,h_m(x)
\end{aligned}
$$
이다. 곧 $(0, \infty)$ 위의 $2h_m$의 양 끝이 이상인 적분이 수렴하고 값은 $\Gamma(r)$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)을 상수 $1/2$에 쓰면 $(0, \infty)$ 위의 $h_m$의 양 끝이 이상인 적분이 수렴하고 값은 $\Gamma(r)/2$이다.

이것을 $[0, \infty)$ 위의 적분으로 옮긴다. 양 끝 (1)에 의해, 나누는 점을 $1$로 잡아도 $(0, 1]$ 위의 $h_m$의 이상적분과 $\int_1^\infty h_m$이 모두 수렴하고 그 합이 $\Gamma(r)/2$이다. $h_m$은 $[0, 1]$에서 리만 적분가능하므로 [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)의 (ii)에 의해 $(0, 1]$ 위의 이상적분은 리만 적분 $\int_0^1 h_m$과 같다. 이상적분의 (5)를 $J = [0, \infty)$와 $c = 1$에 쓰면 $\int_1^\infty h_m$이 수렴하므로 $\int_0^\infty h_m$이 수렴하고
$$
\begin{aligned}
\int_0^\infty h_m &= \int_0^1 h_m + \int_1^\infty h_m \\
&= \frac{1}{2}\,\Gamma(r)
\end{aligned}
$$
이다. 이것이 (3)이다.

**1의 증명.** (3)을 $m = 0$에 쓰면 $h_0(x) = \exp(-x^2)$이고 $r = 1/2$이므로 $\int_0^\infty \exp(-x^2)\,dx = \Gamma(1/2)/2$이다. [[gaussian-integral|가우스 적분]]의 (4)에 의해 왼쪽은 $\sqrt{\pi}/2$이므로 $\Gamma(1/2) = \sqrt{\pi}$이다.

**2의 증명.** $n$에 대한 귀납법으로 보인다. $n = 0$이면 $0! = 1$, $4^0 = 1$이므로 오른쪽은 $\sqrt{\pi}$이고 (1)과 같다. 어떤 $0$ 이상인 정수 $n$에서 (2)가 성립한다고 하자. $0 < n + 1/2$이므로 점화식 (1)에 의해
$$
\begin{aligned}
\Gamma\Bigl(n + \frac{3}{2}\Bigr) &= \Bigl(n + \frac{1}{2}\Bigr)\Gamma\Bigl(n + \frac{1}{2}\Bigr) \\
&= \frac{2n + 1}{2}\cdot\frac{(2n)!\,\sqrt{\pi}}{4^n\,n!}
\end{aligned}
$$
이다. 분자와 분모에 $2n + 2 = 2(n + 1)$을 곱하면, [[factorial-from-zero|0부터의 계승]]의 정의 $(j + 1)! = (j + 1)\cdot j!$에 의해 $(2n + 2)(2n + 1)(2n)! = (2n + 2)!$이고 $2 \cdot 2(n + 1)\cdot 4^n\,n! = 4^{n+1}(n + 1)!$이므로
$$
\Gamma\Bigl(n + \frac{3}{2}\Bigr) = \frac{(2n + 2)!\,\sqrt{\pi}}{4^{n+1}\,(n + 1)!}
$$
이다. 이것은 $n + 1$에서의 (2)이다. $n = 1$, $n = 2$에서는 $\Gamma(3/2) = 2\sqrt{\pi}/4 = \sqrt{\pi}/2$, $\Gamma(5/2) = 24\sqrt{\pi}/(16 \cdot 2) = 3\sqrt{\pi}/4$이다.

**4의 증명.** $m = 2k$이면 $(m + 1)/2 = k + 1/2$이므로 (3)과 (2)에 의해 값은 $\frac{1}{2}\cdot\frac{(2k)!\,\sqrt{\pi}}{4^k\,k!}$이다. $m = 2k + 1$이면 $(m + 1)/2 = k + 1$이므로 (3)과 점화식 (2)의 $\Gamma(k + 1) = k!$에 의해 값은 $k!/2$이다.
:::

## 예시와 반례

:::example[k = 0, 1, 2 의 값]
(4)에서 짝수 거듭제곱은
$$
\begin{aligned}
\int_0^\infty \exp(-x^2)\,dx &= \frac{\sqrt{\pi}}{2}, \\
\int_0^\infty x^2\exp(-x^2)\,dx &= \frac{2\sqrt{\pi}}{2 \cdot 4} \\
&= \frac{\sqrt{\pi}}{4}, \\
\int_0^\infty x^4\exp(-x^2)\,dx &= \frac{24\sqrt{\pi}}{2 \cdot 16 \cdot 2} \\
&= \frac{3\sqrt{\pi}}{8}
\end{aligned}
$$
이고, 홀수 거듭제곱은 $\int_0^\infty x\exp(-x^2)\,dx = 1/2$, $\int_0^\infty x^3\exp(-x^2)\,dx = 1/2$, $\int_0^\infty x^5\exp(-x^2)\,dx = 1$입니다. 짝수 쪽은 차례로 $\Gamma(1/2)/2$, $\Gamma(3/2)/2$, $\Gamma(5/2)/2$이고, 이웃한 두 값의 비 $1/2$, $3/2$는 점화식의 $x = 1/2$, $3/2$입니다. 홀수 쪽은 [[gamma-and-exponential-integrals-examples|감마함수로 구하는 적분]]의 (3)의 $n!/2$와 같은 수입니다.
:::

:::counterexample[m = −1 이면 (0, ∞) 위의 적분이 발산한다]
(3)은 $m$을 $0$ 이상으로 둡니다. $(0, \infty)$ 위의 함수 $x^{-1}\exp(-x^2)$에 같은 치환 $q(x) = x^2$을 쓰면, $0 < x$에서 $(x^2)^{-1}\cdot 2x = 2x^{-1}$이므로 $g_0(q(x))\,q'(x) = 2x^{-1}\exp(-x^2)$입니다. [[gamma-function|감마함수]]의 (2)에 의해 $g_0(t) = t^{-1}\exp(-t)$의 $(0, \infty)$ 위의 이상적분은 발산하므로, [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (5)와 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)에 의해 $x^{-1}\exp(-x^2)$의 $(0, \infty)$ 위의 양 끝이 이상인 적분도 발산합니다($\Gamma(0)$은 정의되지 않습니다). 크기로 보면 $0 < x \le 1$이면 $\exp(-x^2) \ge \exp(-1)$이므로 $x^{-1}\exp(-x^2) \ge \exp(-1)\,x^{-1}$이고, $0$ 쪽에서 $x^{-1}$처럼 커지는 함수입니다. 증명에서 $m \ge 0$은 $0 < (m + 1)/2$를 주고, $h_m$이 $0$에서도 정의된 연속함수가 되게 합니다.
:::

## 역사와 맥락

Teo 의 해석학 교재는 극좌표로 얻은 $\int_{-\infty}^{\infty}e^{-x^2}\,dx = \sqrt{\pi}$에 같은 치환 $t = x^2$를 써서 $\Gamma(1/2) = \sqrt{\pi}$를 얻습니다. 이 사이트는 그 값 대신 월리스 적분으로 얻은 [[gaussian-integral|가우스 적분]]의 값을 씁니다. Schatz 의 해설은 (3)의 적분 $E_m = \int_0^\infty x^m e^{-x^2}\,dx$를 부분적분으로 서로 잇고, 짝수 $m$에서는 $E_0$의 배수로, 홀수 $m$에서는 $n!/2$로 계산합니다. 이 항목은 같은 값을 감마함수의 점화식으로 얻습니다.

## 확인 질문

:::check[(2)로 Γ(7/2) 를 구하면 얼마인가?]
$n = 3$이므로 $\Gamma(7/2) = 6!\,\sqrt{\pi}/(4^3 \cdot 3!) = 720\sqrt{\pi}/384 = 15\sqrt{\pi}/8$입니다. 점화식으로 확인하면 $\Gamma(7/2) = \frac{5}{2}\Gamma(5/2) = \frac{5}{2}\cdot\frac{3\sqrt{\pi}}{4} = \frac{15\sqrt{\pi}}{8}$로 같습니다.
:::

:::check[증명에서 양 끝이 이상인 적분을 왜 한 끝이 이상인 적분으로 옮기는가?]
치환 함수 $q(x) = x^2$을 쓰는 치환 정리의 판은 감마함수가 정의된 열린구간 $(0, \infty)$ 위의 양 끝이 이상인 적분에 대한 것이므로, 치환으로 얻는 것도 $(0, \infty)$ 위의 양 끝이 이상인 적분입니다. 진술 (3)의 $\int_0^\infty x^m\exp(-x^2)\,dx$는 $0$에서 정의된 함수의 한 끝이 이상인 적분이고, [[gaussian-integral|가우스 적분]]의 (4)도 그 뜻의 적분입니다. 두 뜻의 적분이 같다는 것을 확인해야 (1)에서 두 값을 견줄 수 있습니다.
:::
