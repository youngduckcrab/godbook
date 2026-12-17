---
title: 가우스 적분으로 구하는 적분
title_en: Integrals Computed from the Gaussian Integral
aliases: [제곱 완성과 가우스 적분, 옮기고 늘인 표준정규 밀도함수, "∫ exp(−x² + 2bx) dx = √π exp(b²)", Gaussian integral examples, completing the square]
kind: proposition
field: real-analysis
msc: ["26A42", "33B20"]
level: undergrad
summary: "가우스 적분과 이상적분의 일차 치환으로 몇 적분을 구한다. λ > 0 이면 ∫ exp(−λ(x − a)²) dx = √(π/λ) 이고, 제곱을 완성해 ∫ exp(−x² + 2bx) dx = √π exp(b²) 이다. c > 0 이면 c⁻¹φ((x − a)/c) 의 실수 전체 위의 적분은 1 이고, x 를 곱한 적분은 a, (x − a)² 을 곱한 적분은 c² 이다. 또 ∫₀^∞ t^(−1/2) exp(−st) dt = √(π/s) 이다."
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, real-power, square-root-exists, exponential-function, laws-of-exponential-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, power-function-is-continuous, oriented-integral, improper-integral, improper-integral-on-open-interval, improper-integral-of-nonnegative-function, monotonicity-of-the-integral, properties-of-improper-integrals, change-of-variables-in-improper-integrals, gamma-function, gamma-and-exponential-integrals-examples, gaussian-integral, gamma-of-one-half, standard-normal-density, gaussian-moments]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.2 Important Densities, Normal Density p.212–214 (prob.txt 10721–10731줄, 10776–10800줄); 6.3 Continuous Random Variables, Example 6.27 의 끝 p.274 (13866–13878줄); 7.2 Sums of Continuous Random Variables, Example 7.7 p.295–296 (14969–14997줄)"
    checked: original
    note: "출처는 매개변수 μ, σ 인 정규 밀도를 e^{−(x−μ)²/(2σ²)}/(√(2π)σ) 로 두고 μ 를 밀도의 가운데, σ 를 퍼진 정도라 부른다(p.212). 이 항목의 (3)의 함수 c⁻¹φ((x − a)/c) 는 μ = a, σ = c 인 그 밀도와 같은 식이다. Example 6.27 의 끝은 이 밀도를 가진 확률변수의 평균이 μ, 분산이 σ² 라는 것을 표준정규의 경우에서 옮겨 얻는다(p.274). 이 항목의 (3)의 둘째, 셋째 등식은 그 두 값에 해당하는 적분을 일차 치환으로 계산한 것이다. 5.2절(p.213–214)은 표준정규 확률변수 Z 에 대하여 X = σZ + µ 의 밀도가 (1/σ)f_Z((x − µ)/σ) 라는 것을 계산한다. 이 항목의 (3)의 g 와 같은 함수이다. Example 7.7(p.295–296)은 표준정규 확률변수 X 의 제곱의 밀도를 r > 0 에서 e^{−r/2}/√(2πr) 로 얻고 감마 밀도라 부른다. 이 함수는 (4)의 피적분함수를 s = 1/2 에 쓰고 1/√(2π) 를 곱한 것이고, (4)는 그 넓이가 1 이라는 것을 준다."
  - ref: teo-mathematical-analysis-2
    loc: "6.7 Some Important Integrals and Their Applications, Proposition 6.78 p.509 (2312.17402.txt 19878–19882줄), 그 뒤 문단 p.510–511 (19949–19968줄), Theorem 6.79 p.511–512 (19988–20021줄); 7.5 Fourier Transforms, 식 (7.8) 과 그 뒤 p.591–592 (23552–23580줄)"
    checked: original
    note: "출처 Proposition 6.78 은 양수 a 에서 ∫_{−∞}^{∞} e^{−ax²} dx = √(π/a) 를 진술한다. 이 항목의 (1)은 그것을 가로로 옮긴 꼴이다. 그 뒤 문단(p.510–511)과 7.5절의 식 (7.8) 뒤(p.592)는 평균 µ, 표준편차 σ 인 정규 밀도를 (1/(√(2π)σ))exp(−(x − µ)²/(2σ²)) 로 적는다. 이 항목의 (3)의 g 와 같은 함수이다. Theorem 6.79(p.511–512)는 Γ(1/2) = ∫_0^∞ t^{−1/2}e^{−t} dt = √π 이고, 확인 질문 '(4)의 첫째 등식을 s = 1 에 쓰면 어떤 값과 같은가?' 의 값과 같다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 반정수 감마값, 적률, 꼬리 어림을 수치로 재계산"
---

:::statement
지수함수 $\exp$는 [[exponential-function]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이며, 양수의 실수 거듭제곱 $t^r$은 [[real-power]]의 것이다. 표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고, 감마함수 $\Gamma$는 [[gamma-function|감마함수]]의 것이다. 양 끝이 이상인 적분 $\int_{-\infty}^{\infty}$와 $(0, \infty)$ 위의 $\int_0^\infty$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 아래의 피적분함수는 모두 그 정의역 위의 연속함수이다.

1. (가로로 옮기기) 양의 실수 $\lambda$와 실수 $a$에 대하여 $\exp\bigl(-\lambda(x - a)^2\bigr)$의 $\mathbb{R}$ 위의 이상적분은 수렴하고
   $$
   \int_{-\infty}^{\infty} \exp\bigl(-\lambda(x - a)^2\bigr)\,dx = \sqrt{\frac{\pi}{\lambda}}
   $$
   이다.
2. (제곱 완성) 실수 $b$에 대하여 $\exp(-x^2 + 2bx)$의 $\mathbb{R}$ 위의 이상적분은 수렴하고
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} \exp(-x^2 + 2bx)\,dx \\
   &\quad = \sqrt{\pi}\,\exp(b^2)
   \end{aligned}
   $$
   이다.
3. (옮기고 늘인 표준정규 밀도함수) 실수 $a$와 양의 실수 $c$에 대하여 $g(x) = c^{-1}\varphi\bigl((x - a)/c\bigr)$로 정한 $g : \mathbb{R} \to \mathbb{R}$를 생각한다. $g(x)$, $x\,g(x)$, $(x - a)^2 g(x)$의 $\mathbb{R}$ 위의 이상적분은 모두 수렴하고
   $$
   \begin{gathered}
   \int_{-\infty}^{\infty} g(x)\,dx = 1, \\
   \int_{-\infty}^{\infty} x\,g(x)\,dx = a, \\
   \int_{-\infty}^{\infty} (x - a)^2 g(x)\,dx = c^2
   \end{gathered}
   $$
   이다.
4. (감마함수의 꼴) 양의 실수 $s$에 대하여 $t^{-1/2}\exp(-st)$의 $(0, \infty)$ 위의 이상적분은 수렴하고
   $$
   \int_0^\infty t^{-1/2}\exp(-st)\,dt = \sqrt{\frac{\pi}{s}}
   $$
   이다. 또 $t^{1/2}\exp(-t)$의 $(0, \infty)$ 위의 이상적분은 수렴하고 그 값은 $\Gamma(3/2) = \sqrt{\pi}/2$이다.
:::

:::english
The exponential function $\exp$ is that of the entry on the exponential function, the square root $\sqrt{a}$ is that of the entry on the existence of square roots, and the real power $t^r$ of a positive number is that of the entry on real powers. The standard normal density $\varphi(x)$ is that of the entry on the standard normal density function, and the gamma function $\Gamma$ is that of the entry on the gamma function. The integrals $\int_{-\infty}^{\infty}$ and $\int_0^\infty$ over $(0, \infty)$ with both ends improper are those of the entry on integrals improper at both ends. All integrands below are continuous on their domains.

1. (Horizontal shift) For a positive real number $\lambda$ and a real number $a$, the improper integral of $\exp\bigl(-\lambda(x - a)^2\bigr)$ over $\mathbb{R}$ converges and
   $$
   \int_{-\infty}^{\infty} \exp\bigl(-\lambda(x - a)^2\bigr)\,dx = \sqrt{\frac{\pi}{\lambda}}.
   $$
2. (Completing the square) For a real number $b$, the improper integral of $\exp(-x^2 + 2bx)$ over $\mathbb{R}$ converges and
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} \exp(-x^2 + 2bx)\,dx \\
   &\quad = \sqrt{\pi}\,\exp(b^2).
   \end{aligned}
   $$
3. (Shifted and stretched standard normal density) For a real number $a$ and a positive real number $c$, consider $g : \mathbb{R} \to \mathbb{R}$ defined by $g(x) = c^{-1}\varphi\bigl((x - a)/c\bigr)$. The improper integrals of $g(x)$, $x\,g(x)$ and $(x - a)^2 g(x)$ over $\mathbb{R}$ all converge, and
   $$
   \begin{gathered}
   \int_{-\infty}^{\infty} g(x)\,dx = 1, \\
   \int_{-\infty}^{\infty} x\,g(x)\,dx = a, \\
   \int_{-\infty}^{\infty} (x - a)^2 g(x)\,dx = c^2.
   \end{gathered}
   $$
4. (Gamma form) For a positive real number $s$, the improper integral of $t^{-1/2}\exp(-st)$ over $(0, \infty)$ converges and
   $$
   \int_0^\infty t^{-1/2}\exp(-st)\,dt = \sqrt{\frac{\pi}{s}}.
   $$
   Also the improper integral of $t^{1/2}\exp(-t)$ over $(0, \infty)$ converges and its value is $\Gamma(3/2) = \sqrt{\pi}/2$.
:::

## 직관

$\exp(-\lambda x^2)$의 그래프를 가로로 $a$만큼 옮겨도 그래프 아래의 넓이는 그대로입니다((1)). 지수에 $x$의 일차항이 섞인 $-x^2 + 2bx$는 제곱을 완성하면 $-(x - b)^2 + b^2$이 되어, 옮긴 가우스 함수에 상수 $\exp(b^2)$을 곱한 것이 됩니다((2)).

표준정규 밀도함수를 가로로 $c$배 늘이면 넓이도 $c$배가 되므로, 높이를 $1/c$배로 줄여 넓이를 $1$로 되돌린 것이 $c^{-1}\varphi(x/c)$입니다. 이것을 $a$만큼 옮긴 것이 (3)의 $g$입니다. $g$의 그래프는 $x = a$를 가운데 두고 좌우가 같으므로 $x$를 곱한 적분은 $a$이고, $(x - a)^2$을 곱한 적분은 늘인 정도의 제곱 $c^2$입니다. 모두 $x = ct + a$로 치환해 [[gaussian-moments|표준정규 밀도함수의 적률]]으로 돌아가는 계산입니다.

## 증명

:::idea
모두 이상적분의 일차 치환을 실수 전체에서 쓰는 판(기울기가 양수)으로 가우스 적분, 표준정규 밀도함수의 넓이와 적률로 돌아간다. (4)는 감마함수로 구하는 적분의 일차 치환 공식에 $\Gamma(1/2) = \sqrt{\pi}$를 넣는다.
:::

:::hint
(3)에서 $x = ct + a$로 치환하면 $g(ct + a) = c^{-1}\varphi(t)$입니다.
:::

:::proof
"치환 (7)"처럼 쓴 것은 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 번호이고, "성질 (6)"은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호, "가우스 (5)"는 [[gaussian-integral|가우스 적분]]의 번호, "밀도 (2)"는 [[standard-normal-density|표준정규 밀도함수]]의 번호, "적률 (3)"은 [[gaussian-moments|표준정규 밀도함수의 적률]]의 번호이다. 치환 (7)은 아래에서 늘 $\mathbb{R}$ 위의 연속함수에 쓰고, 그때 치환한 쪽의 구간도 $\mathbb{R}$이다. 피적분함수의 연속은 [[continuous-function]]의 (4), [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3), [[exponential-function|지수함수]]의 (2), [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에서 나온다.

**1의 증명.** $f(x) = \exp(-\lambda x^2)$으로 정한 $f : \mathbb{R} \to \mathbb{R}$에 치환 (7)을 기울기 $1$, 더하는 수 $-a$로 쓰면, $\int_{-\infty}^{\infty} f$가 수렴하는 것은 정확히 $\int_{-\infty}^{\infty} f(t - a)\,dt$가 수렴할 때이고 두 값은 같다. 가우스 (5)에 의해 앞의 것은 $\sqrt{\pi/\lambda}$로 수렴한다. $f(t - a) = \exp\bigl(-\lambda(t - a)^2\bigr)$이므로 (1)을 얻는다.

**2의 증명.** 실수의 계산으로 $-x^2 + 2bx = -(x - b)^2 + b^2$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $\exp(-x^2 + 2bx) = \exp(b^2)\exp\bigl(-(x - b)^2\bigr)$이다. (1)을 $\lambda = 1$, $a = b$에 쓰면 뒤의 인수의 적분은 $\sqrt{\pi}$로 수렴하고, 성질 (6)의 (i)을 상수 $\exp(b^2)$에 쓰면 (2)를 얻는다.

**3의 증명.** 치환 (7)을 기울기 $c$, 더하는 수 $a$로 쓴다. 실수 $t$에서 $\bigl((ct + a) - a\bigr)/c = t$이므로
$$
\begin{aligned}
g(ct + a) &= c^{-1}\varphi(t), \\
(ct + a)\,g(ct + a) &= c^{-1}(ct + a) \\
&\quad \cdot \varphi(t), \\
(ct)^2 g(ct + a) &= c\,t^2\varphi(t)
\end{aligned}
$$
이다. 밀도 (2)와 적률 (3)의 $m = 1$, $m = 2$에 의해 $\varphi(t)$, $t\varphi(t)$, $t^2\varphi(t)$의 $\mathbb{R}$ 위의 이상적분은 차례로 $1$, $0$, $1$로 수렴한다. 성질 (6)의 (i)에 의해 위 세 오른쪽 변의 적분은 차례로 $c^{-1}$, $c^{-1}(c \cdot 0 + a \cdot 1) = c^{-1}a$, $c$로 수렴한다. 치환 (7)에 의해 $g(x)$, $x\,g(x)$, $(x - a)^2g(x)$의 적분도 수렴하고, 값은 각각 그것에 $c$를 곱한 $1$, $a$, $c^2$이다(셋째 함수에서는 $x = ct + a$일 때 $(x - a)^2 = (ct)^2$이다).

**4의 증명.** [[gamma-and-exponential-integrals-examples|감마함수로 구하는 적분]]의 (2)를 $x = 1/2$와 $s$에 쓰면 $t^{-1/2}\exp(-st)$의 $(0, \infty)$ 위의 이상적분은 수렴하고 값은 $\Gamma(1/2)\,s^{-1/2}$이다. [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)에 의해 $\Gamma(1/2) = \sqrt{\pi}$이고, [[real-power]]의 (3)과 (4)의 (ii)에 의해 $s^{-1/2} = (\sqrt{s})^{-1}$이며, 제곱근의 존재의 (2)에 의해 $\sqrt{\pi}\,(\sqrt{s})^{-1} = \sqrt{\pi/s}$이다($\sqrt{\pi/s}\,\sqrt{s} = \sqrt{\pi}$이므로). 둘째 문장은 감마함수의 정의에서 $t^{1/2}\exp(-t) = g_{3/2}(t)$이므로 그 적분이 $\Gamma(3/2)$로 수렴한다는 것이고, 감마함수의 1/2 에서의 값의 (2)에 의해 $\Gamma(3/2) = \sqrt{\pi}/2$이다.
:::

## 예시와 반례

:::example[b = 1 의 제곱 완성과 c = 2 인 늘이기]
(2)를 $b = 1$에 쓰면 $\int_{-\infty}^{\infty}\exp(-x^2 + 2x)\,dx = \sqrt{\pi}\,e \approx 4.81803$입니다. 피적분함수는 $x = 1$에서 가장 큰 값 $e$를 갖고, 그 점을 가운데 두고 좌우가 같습니다. (3)을 $a = 1$, $c = 2$에 쓰면 $g(x) = \frac{1}{2}\varphi\bigl((x - 1)/2\bigr)$의 높이는 $x = 1$에서 $\varphi(0)/2 \approx 0.19947$로 표준정규 밀도함수의 절반이고, 넓이는 $1$, $x$를 곱한 적분은 $1$, $(x - 1)^2$을 곱한 적분은 $4$입니다.
:::

:::counterexample[exp(x²) 의 적분은 ∞ 로 발산한다]
(1)과 (2)에서 $x^2$의 계수는 음수입니다. 계수가 양수인 $\exp(x^2)$은 [[exponential-function|지수함수]]의 (2)에 의해 모든 $x$에서 $\exp(0) = 1$ 이상이므로, $0 < x$이면 $\int_0^x \exp(t^2)\,dt \ge \int_0^x 1\,dt = x$입니다([[oriented-integral]]의 (4)와 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)). 이 값들은 위로 유계가 아니므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $\int_0^\infty \exp(x^2)\,dx$는 $\infty$로 발산하고, 실수 전체 위의 적분도 수렴하지 않습니다.
:::

## 역사와 맥락

Grinstead 와 Snell 의 확률 교과서는 매개변수 두 개를 갖는 종 모양 밀도를 두고, 그 가운데와 퍼진 정도를 나타내는 두 매개변수가 각각 평균과 표준편차가 된다는 것을 표준정규 밀도의 경우에서 옮겨 얻습니다. (3)은 그 두 적분을 이상적분의 일차 치환으로 계산한 것입니다. 이 강의는 확률밀도함수를 갖는 확률변수를 다루지 않으므로, 여기서는 적분의 값으로만 적습니다.

## 확인 질문

:::check[(1)을 λ = 1/2, a = 3 에 쓰면 얼마인가?]
$\sqrt{\pi/(1/2)} = \sqrt{2\pi}$입니다. 표준정규 밀도함수를 $3$만큼 옮긴 $\varphi(x - 3)$의 적분이 $\sqrt{2\pi}\cdot(1/\sqrt{2\pi}) = 1$이라는 것과 같은 말입니다.
:::

:::check[(4)의 첫째 등식을 s = 1 에 쓰면 어떤 값과 같은가?]
$\int_0^\infty t^{-1/2}\exp(-t)\,dt = \sqrt{\pi}$이고, 이것은 감마함수의 정의에 의해 $\Gamma(1/2)$입니다. [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)과 같은 등식입니다.
:::
