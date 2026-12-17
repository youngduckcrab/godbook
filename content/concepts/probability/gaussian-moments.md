---
title: 표준정규 밀도함수의 적률
title_en: Moments of the Standard Normal Density
aliases: [가우스 함수의 적률, 표준정규 밀도의 적률, "∫ x²ᵏ φ(x) dx = (2k)!/(2ᵏ k!)", moments of the standard normal density, Gaussian moments]
kind: theorem
field: probability
msc: ["60E05", "33B15"]
level: undergrad
summary: "0 이상인 정수 m 에서 xᵐφ(x) 의 실수 전체 위의 이상적분은 수렴한다. 홀수 m 이면 그 값은 0 이고, m = 2k 이면 (2k)!/(2ᵏ k!) 이다(1, 1, 3, 15, …). 한쪽 적분은 ∫₀^∞ x²ᵏφ(x) dx = (2k)!/(2·2ᵏ k!), ∫₀^∞ x²ᵏ⁺¹φ(x) dx = 2ᵏ k!/√(2π) 이고, 점화식 ∫ xᵐ⁺²φ = (m + 1)∫ xᵐφ 가 성립한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, exponential-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, power-function-is-continuous, factorial-from-zero, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, change-of-variables-in-improper-integrals, gaussian-integral, gamma-of-one-half, standard-normal-density]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.3 Generating Functions for Continuous Densities, Example 10.17 p.395–396 (prob.txt 19952–19972줄); 6.3 Continuous Random Variables, Example 6.27 p.273–274 (13827–13865줄)"
    checked: original
    note: "출처 Example 10.17 은 밀도 e^{−x²/2}/√(2π) 의 적률 μ_n = (1/√(2π))∫_{−∞}^{+∞} xⁿe^{−x²/2} dx 가 n = 2m 이면 (2m)!/(2^m m!), n = 2m + 1 이면 0 이라 적고, 괄호 안에서 이 값들은 한 번 부분적분해 μ_n = (n − 1)μ_{n−2} 를 보이고 μ_0 = 1, μ_1 = 0 을 쓰면 계산된다고 적는다(p.395–396). 이 항목의 (3)과 같은 값이고, (4)는 출처의 점화식을 m = n − 2 로 쓴 것이다. 이 항목은 부분적분 대신 감마함수의 1/2 에서의 값 항목의 (4)를 일차 치환으로 옮겨 값을 얻고, 점화식은 그 값에서 얻는다. Example 6.27 은 같은 밀도의 평균이 대칭으로 0 이라 적고, |x| 를 곱한 적분이 2∫_0^∞ x f_Z(x) dx 이고 유한하다는 것은 'one can easily show' 라고 적으며, 분산이 1 이라는 것을 부분적분으로 계산한다(p.273–274). 이 항목의 (5)를 m = 1 에 쓰면 그 적분은 2/√(2π) 이고, (3)의 m = 2 가 분산 계산의 적분 1 이다."
  - ref: schatz-wallis-probability-integral
    loc: "2. Connecting Two Famous Formulas, Theorem 2.1 과 그 증명 p.2–3 (2209.12670.txt 58–150줄)"
    checked: original
    note: "출처 Theorem 2.1 은 E_n = ∫_0^∞ xⁿe^{−x²} dx 에 대하여 점화식 E_{n+2} = ((n + 1)/2)E_n 과 E_{2n} = (1·3·5·…·(2n − 1)/2ⁿ)E_0, E_{2n+1} = n!/2 를 진술한다(p.2). 이 항목의 (2)는 이 값들을 x = √2 t 로 일차 치환하고 1/√(2π) 를 곱한 것과 같은 수이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 반정수 감마값, 적률, 꼬리 어림을 수치로 재계산"
---

:::statement
표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고, $0$ 이상인 정수 $k$의 계승 $k!$은 [[factorial-from-zero|0부터의 계승]]의 것이며, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. $x^m$($m$은 $0$ 이상인 정수)은 [[power-of-a-real-number]]의 거듭제곱이고(특히 $0^0 = 1$), 절댓값은 [[absolute-value]]의 것이다. 한 끝이 이상인 이상적분 $\int_0^\infty$, $\int_{-\infty}^0$은 [[improper-integral|이상적분]]의 것이고, 양 끝이 이상인 적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다.

$0$ 이상인 정수 $m$에 대하여 $x$에서의 값이 $x^m\varphi(x)$인 함수와 $|x|^m\varphi(x)$인 함수 $\mathbb{R} \to \mathbb{R}$는 연속함수이다. 다음이 성립한다. 아래에서 $m$과 $k$는 $0$ 이상인 정수이다.

1. (수렴) $\int_0^\infty x^m\varphi(x)\,dx$와 $\int_{-\infty}^0 x^m\varphi(x)\,dx$는 수렴하고, $x^m\varphi(x)$의 $\mathbb{R}$ 위의 이상적분은 양 끝이 이상인 적분의 뜻으로 수렴하며
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} x^m\varphi(x)\,dx \\
   &\quad = \int_{-\infty}^{0} x^m\varphi(x)\,dx \\
   &\qquad + \int_0^\infty x^m\varphi(x)\,dx
   \end{aligned}
   $$
   이다.
2. (한쪽 적분)
   $$
   \begin{aligned}
   \int_0^\infty x^{2k}\varphi(x)\,dx &= \frac{(2k)!}{2 \cdot 2^k\,k!}, \\
   \int_0^\infty x^{2k+1}\varphi(x)\,dx &= \frac{2^k\,k!}{\sqrt{2\pi}}
   \end{aligned}
   $$
   이고, $\int_{-\infty}^0 x^m\varphi(x)\,dx = (-1)^m\int_0^\infty x^m\varphi(x)\,dx$이다.
3. (적률)
   $$
   \begin{aligned}
   \int_{-\infty}^{\infty} x^{2k+1}\varphi(x)\,dx &= 0, \\
   \int_{-\infty}^{\infty} x^{2k}\varphi(x)\,dx &= \frac{(2k)!}{2^k\,k!}
   \end{aligned}
   $$
   이다. 특히 $m = 0, 1, 2, 3, 4, 6$이면 $\int_{-\infty}^{\infty} x^m\varphi(x)\,dx$는 차례로 $1$, $0$, $1$, $0$, $3$, $15$이다.
4. (점화식)
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} x^{m+2}\varphi(x)\,dx \\
   &\quad = (m + 1)\int_{-\infty}^{\infty} x^m\varphi(x)\,dx
   \end{aligned}
   $$
   이다.
5. (절댓값의 거듭제곱) $|x|^m\varphi(x)$의 $\mathbb{R}$ 위의 이상적분은 양 끝이 이상인 적분의 뜻으로 수렴하고
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} |x|^m\varphi(x)\,dx \\
   &\quad = 2\int_0^\infty x^m\varphi(x)\,dx
   \end{aligned}
   $$
   이다. 특히 $\int_{-\infty}^{\infty} |x|\,\varphi(x)\,dx = 2/\sqrt{2\pi}$이다.
:::

:::english
The standard normal density $\varphi(x)$ is that of the entry on the standard normal density function, the factorial $k!$ of an integer $k \ge 0$ is that of the entry on factorials from zero, and the square root $\sqrt{a}$ is that of the entry on the existence of square roots. $x^m$ ($m$ an integer $\ge 0$) is the power of a real number (in particular $0^0 = 1$), and the absolute value is that of the entry on absolute values. The improper integrals $\int_0^\infty$, $\int_{-\infty}^0$ with one improper end are those of the entry on improper integrals, and the integral $\int_{-\infty}^{\infty}$ with both ends improper is that of the entry on integrals improper at both ends.

For an integer $m \ge 0$, the functions $\mathbb{R} \to \mathbb{R}$ whose values at $x$ are $x^m\varphi(x)$ and $|x|^m\varphi(x)$ are continuous. The following hold, where $m$ and $k$ are integers $\ge 0$.

1. (Convergence) $\int_0^\infty x^m\varphi(x)\,dx$ and $\int_{-\infty}^0 x^m\varphi(x)\,dx$ converge, the improper integral of $x^m\varphi(x)$ over $\mathbb{R}$ converges in the sense of integrals improper at both ends, and
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} x^m\varphi(x)\,dx \\
   &\quad = \int_{-\infty}^{0} x^m\varphi(x)\,dx \\
   &\qquad + \int_0^\infty x^m\varphi(x)\,dx.
   \end{aligned}
   $$
2. (One-sided integrals)
   $$
   \begin{aligned}
   \int_0^\infty x^{2k}\varphi(x)\,dx &= \frac{(2k)!}{2 \cdot 2^k\,k!}, \\
   \int_0^\infty x^{2k+1}\varphi(x)\,dx &= \frac{2^k\,k!}{\sqrt{2\pi}},
   \end{aligned}
   $$
   and $\int_{-\infty}^0 x^m\varphi(x)\,dx = (-1)^m\int_0^\infty x^m\varphi(x)\,dx$.
3. (Moments)
   $$
   \begin{aligned}
   \int_{-\infty}^{\infty} x^{2k+1}\varphi(x)\,dx &= 0, \\
   \int_{-\infty}^{\infty} x^{2k}\varphi(x)\,dx &= \frac{(2k)!}{2^k\,k!}.
   \end{aligned}
   $$
   In particular, for $m = 0, 1, 2, 3, 4, 6$ the integral $\int_{-\infty}^{\infty} x^m\varphi(x)\,dx$ is $1$, $0$, $1$, $0$, $3$, $15$ respectively.
4. (Recursion)
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} x^{m+2}\varphi(x)\,dx \\
   &\quad = (m + 1)\int_{-\infty}^{\infty} x^m\varphi(x)\,dx.
   \end{aligned}
   $$
5. (Powers of the absolute value) The improper integral of $|x|^m\varphi(x)$ over $\mathbb{R}$ converges in the sense of integrals improper at both ends, and
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} |x|^m\varphi(x)\,dx \\
   &\quad = 2\int_0^\infty x^m\varphi(x)\,dx.
   \end{aligned}
   $$
   In particular $\int_{-\infty}^{\infty} |x|\,\varphi(x)\,dx = 2/\sqrt{2\pi}$.
:::

## 직관

$\varphi(x)$는 짝함수이므로 $x^m\varphi(x)$는 $m$이 짝수이면 짝함수, 홀수이면 홀함수입니다. 홀함수의 왼쪽 절반과 오른쪽 절반의 넓이는 부호만 다르고 크기가 같으므로 더하면 $0$이 되고, 짝함수는 오른쪽 절반의 두 배가 됩니다((2), (3)). 그래서 계산할 것은 $[0, \infty)$ 위의 적분뿐입니다.

$[0, \infty)$ 위의 적분은 $x = \sqrt{2}\,t$로 늘이면 $\exp(-x^2/2)$가 $\exp(-t^2)$가 되어, [[gamma-of-one-half|감마함수의 1/2 에서의 값]]에서 계산한 $\int_0^\infty t^m\exp(-t^2)\,dt$로 바뀝니다. 짝수 적률 $1, 1, 3, 15, \dots$는 $1$, $1$, $1 \cdot 3$, $1 \cdot 3 \cdot 5$처럼 홀수를 차례로 곱한 수이고, 이것이 점화식 (4)입니다.

## 증명

:::idea
$[0, \infty)$ 위의 적분은 일차 치환 $x = \sqrt{2}\,t$로 감마함수의 1/2 에서의 값 항목의 (4)로 옮기고, $(-\infty, 0]$ 위의 적분은 기울기 $-1$인 치환으로 $[0, \infty)$ 위의 적분으로 옮긴다. 두 조각을 나누는 점 $0$에서 더하면 양 끝이 이상인 적분이 된다. (4)는 (3)의 값에서 바로 나온다.
:::

:::hint
$f(x) = x^m\exp(-x^2/2)$이면 $f(\sqrt{2}\,t) = (\sqrt{2})^m\,t^m\exp(-t^2)$이고 $f(-t) = (-1)^m f(t)$입니다.
:::

:::proof
"치환 (3)"처럼 쓴 것은 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 번호이고, "성질 (1)"은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호, "감마 1/2 (4)"는 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 번호, "거듭제곱 (2)"는 [[power-of-a-real-number]]의 번호, "밀도 (1)"은 [[standard-normal-density|표준정규 밀도함수]]의 번호이다. $\kappa = 1/\sqrt{2\pi}$로 두면(이 증명 안에서만 쓰는 이름이다) $\varphi(x) = \kappa\exp(-x^2/2)$이다.

**연속.** $f_m(x) = x^m\exp(-x^2/2)$로 정한 $f_m : \mathbb{R} \to \mathbb{R}$와 $a_m(x) = |x|^m\exp(-x^2/2)$로 정한 $a_m : \mathbb{R} \to \mathbb{R}$를 생각하자(이 증명 안에서만 쓰는 이름이다). [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)(절댓값 포함), [[exponential-function|지수함수]]의 (2), [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $f_m$, $a_m$은 연속함수이고, 따라서 $\kappa f_m$과 $\kappa a_m$, 곧 $x^m\varphi(x)$와 $|x|^m\varphi(x)$도 연속함수이다. 연속함수는 어느 구간에서도 국소 적분가능하다([[improper-integral|이상적분]]의 (1)의 (iii)).

**오른쪽 절반.** 치환 (3)을 $J = [0, \infty)$, $f = f_m$, 기울기 $\sqrt{2}$, $k = 0$에 쓰면 $c = 0$, $d = \infty$이고, $\int_0^\infty f_m$이 수렴하는 것은 정확히 $\int_0^\infty f_m(\sqrt{2}\,t)\,dt$가 수렴할 때이며 이때 $\int_0^\infty f_m = \sqrt{2}\int_0^\infty f_m(\sqrt{2}\,t)\,dt$이다. [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{2}\,\sqrt{2} = 2$이므로 거듭제곱 (2)의 (iii)에 의해 $(\sqrt{2}\,t)^2/2 = t^2$이고 $(\sqrt{2}\,t)^m = (\sqrt{2})^m t^m$이다. 곧
$$
f_m(\sqrt{2}\,t) = (\sqrt{2})^m\,t^m\exp(-t^2)
$$
이다. 감마 1/2 의 (3)에 의해 $\int_0^\infty t^m\exp(-t^2)\,dt$는 수렴하므로 성질 (1)에 의해 $\int_0^\infty f_m(\sqrt{2}\,t)\,dt$도 수렴하고, 따라서 $\int_0^\infty f_m$이 수렴하며
$$
\begin{aligned}
\int_0^\infty f_m &= (\sqrt{2})^{m+1} \\
&\quad \cdot \int_0^\infty t^m\exp(-t^2)\,dt
\end{aligned}
$$
이다(거듭제곱 (1)의 $a^{n+1} = a\,a^n$). 성질 (1)을 상수 $\kappa$에 쓰면 $\int_0^\infty x^m\varphi(x)\,dx$가 수렴하고 위의 값에 $\kappa$를 곱한 것과 같다.

$m = 2k$이면 거듭제곱 (2)의 (i), (ii)에 의해 $(\sqrt{2})^{2k+1} = 2^k\sqrt{2}$이고, 감마 1/2 (4)에 의해
$$
\begin{aligned}
\int_0^\infty x^{2k}\varphi(x)\,dx
&= \kappa\,2^k\sqrt{2} \\
&\quad \cdot \frac{(2k)!\,\sqrt{\pi}}{2 \cdot 4^k\,k!} \\
&= \frac{(2k)!}{2 \cdot 2^k\,k!}
\end{aligned}
$$
이다. 여기서 $4^k = 2^k\,2^k$(거듭제곱 (2)의 (iii))이고 제곱근의 존재의 (2)에 의해 $\sqrt{2}\,\sqrt{\pi} = \sqrt{2\pi}$이므로 $\kappa\sqrt{2}\sqrt{\pi} = 1$이다. $m = 2k + 1$이면 $(\sqrt{2})^{2k+2} = 2^{k+1}$이고 감마 1/2 (4)의 값 $k!/2$에 의해 $\int_0^\infty x^{2k+1}\varphi(x)\,dx = \kappa\,2^{k+1}\,k!/2 = 2^k\,k!/\sqrt{2\pi}$이다. 이것이 (2)의 두 등식이다.

**왼쪽 절반.** 치환 (6)을 $J = (-\infty, 0]$, $f = f_m$, 기울기 $-1$, $k = 0$에 쓰면 $c = 0$, $d = \infty$이고, $\int_{-\infty}^0 f_m$이 수렴하는 것은 정확히 $\int_0^\infty f_m(-t)\,dt$가 수렴할 때이며 이때 두 값은 같다. 거듭제곱 (2)의 (iii)에 의해 $(-t)^m = (-1)^m t^m$이고 $(-t)^2 = t^2$이므로 $f_m(-t) = (-1)^m f_m(t)$이다. 오른쪽 절반과 성질 (1)에 의해 $\int_0^\infty f_m(-t)\,dt$는 수렴하고 $(-1)^m\int_0^\infty f_m$이다. 따라서 $\int_{-\infty}^0 f_m$은 수렴하고 $(-1)^m\int_0^\infty f_m$과 같으며, 성질 (5)에 의해 $\kappa$를 곱해도 그렇다. 이것이 (2)의 마지막 등식이다.

**1의 증명.** 왼쪽 절반과 오른쪽 절반에 의해, 나누는 점 $0$에서 $\int_{-\infty}^0 x^m\varphi(x)\,dx$와 $\int_0^\infty x^m\varphi(x)\,dx$가 모두 수렴한다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의에 의해 $x^m\varphi(x)$의 $\mathbb{R}$ 위의 이상적분은 수렴하고 값은 두 조각의 합이다.

**3의 증명.** (1)과 (2)에 의해 $\int_{-\infty}^{\infty} x^m\varphi(x)\,dx = \bigl((-1)^m + 1\bigr)\int_0^\infty x^m\varphi(x)\,dx$이다. 거듭제곱 (5)에 의해 $m$이 홀수이면 $(-1)^m + 1 = 0$이고 짝수이면 $2$이다. $m = 2k$이면 (2)에 의해 값은 $2\cdot(2k)!/(2 \cdot 2^k\,k!) = (2k)!/(2^k\,k!)$이다. $k = 0, 1, 2, 3$이면 이 값은 $1/1 = 1$, $2/2 = 1$, $24/8 = 3$, $720/48 = 15$이다.

**4의 증명.** $m$이 홀수이면 $m + 2$도 홀수이므로 (3)에 의해 두 변은 모두 $0$이다. $m = 2k$이면 $m + 2 = 2(k + 1)$이고, (3)과 [[factorial-from-zero|0부터의 계승]]의 정의 $(j + 1)! = (j + 1)\,j!$에 의해
$$
\begin{aligned}
&\frac{(2k + 2)!}{2^{k+1}\,(k + 1)!} \\
&\quad = \frac{(2k + 2)(2k + 1)\,(2k)!}{2(k + 1)\cdot 2^k\,k!} \\
&\quad = (2k + 1)\cdot\frac{(2k)!}{2^k\,k!}
\end{aligned}
$$
이다. $2k + 1 = m + 1$이므로 이것이 (4)이다.

**5의 증명.** $0 \le x$이면 $|x| = x$이므로 $|x|^m\varphi(x) = x^m\varphi(x)$이고, $x \le 0$이면 $|x| = -x$이므로 $|x|^m\varphi(x) = (-1)^m x^m\varphi(x)$이다([[absolute-value]]의 (1), 거듭제곱 (2)의 (iii)). 따라서 $[0, \infty)$로 제한한 $|x|^m\varphi(x)$의 이상적분은 $\int_0^\infty x^m\varphi(x)\,dx$로 수렴하고, $(-\infty, 0]$로 제한한 것은 성질 (5)와 (2)의 마지막 등식에 의해 $(-1)^m(-1)^m\int_0^\infty x^m\varphi(x)\,dx = \int_0^\infty x^m\varphi(x)\,dx$로 수렴한다($(-1)^m(-1)^m = 1^m = 1$). 양 끝이 이상인 적분의 정의를 나누는 점 $0$에 쓰면 (5)의 등식을 얻는다. $m = 1$이면 (2)의 $k = 0$에 의해 값은 $2 \cdot 1/\sqrt{2\pi}$이다.
:::

## 예시와 반례

:::example[짝수 적률과 홀수를 곱한 수]
(3)의 짝수 적률을 $k = 0$부터 $5$까지 쓰면 $1$, $1$, $3$, $15$, $105$, $945$입니다. 이웃한 두 값의 비는 $1$, $3$, $5$, $7$, $9$이고, 이것이 (4)의 $m + 1$입니다($m = 0, 2, 4, 6, 8$). 예를 들어 $k = 5$이면 $10!/(2^5 \cdot 5!) = 3628800/3840 = 945 = 1 \cdot 3 \cdot 5 \cdot 7 \cdot 9$입니다. 한쪽 적분 (2)는 이 수의 절반이고, 홀수 거듭제곱의 한쪽 적분은 $k = 0, 1, 2$에서 $1/\sqrt{2\pi} \approx 0.39894$, $2/\sqrt{2\pi} \approx 0.79788$, $8/\sqrt{2\pi} \approx 3.19154$입니다.
:::

:::counterexample[홀수 거듭제곱의 한쪽 적분은 0 이 아니다]
(3)의 홀수 적률 $0$은 왼쪽과 오른쪽의 넓이가 서로 지워진 결과입니다. 한쪽만 보면 (2)에 의해 $\int_0^\infty x\,\varphi(x)\,dx = 1/\sqrt{2\pi} > 0$이고, $\int_{-\infty}^0 x\,\varphi(x)\,dx = -1/\sqrt{2\pi}$입니다. 그래서 $x$ 대신 $|x|$를 곱하면 지워지지 않고 (5)의 $2/\sqrt{2\pi} \approx 0.79788$이 됩니다.
:::

## 역사와 맥락

Grinstead 와 Snell 의 확률 교과서는 이 적률들을 한 번의 부분적분으로 얻는 점화식과 처음 두 값으로 계산하고, 그 값을 적률생성함수의 계수로 씁니다. Schatz 의 해설은 $\exp(-x^2)$에 거듭제곱을 곱한 적분들의 점화식에서 출발해 월리스 적분과 가우스 적분의 관계를 끌어냅니다. 이 항목은 부분적분 대신 감마함수의 값을 거치고, 점화식은 값에서 얻습니다.

## 확인 질문

:::check[(3)을 m = 8 에 쓰면 얼마인가? (4)로도 확인하라.]
$k = 4$이므로 $8!/(2^4 \cdot 4!) = 40320/384 = 105$입니다. (4)를 $m = 6$에 쓰면 $(6 + 1)\cdot 15 = 105$로 같습니다.
:::

:::check[(2)의 첫째 등식을 k = 1 에 쓰면 어떤 값인가? (3)과 견주어 보라.]
$\int_0^\infty x^2\varphi(x)\,dx = 2!/(2 \cdot 2 \cdot 1) = 1/2$입니다. $x^2\varphi(x)$는 짝함수이므로 왼쪽 절반도 $1/2$이고, 합 $1$이 (3)의 $k = 1$의 값입니다.
:::
