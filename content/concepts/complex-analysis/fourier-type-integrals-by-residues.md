---
title: exp(ikx) 를 곱한 적분
title_en: Integrals with the Factor exp(ikx)
aliases: [코사인과 사인을 곱한 유리함수의 이상적분, 푸리에 꼴 적분과 유수, cos(kx)p(x)/q(x) 의 이상적분, Fourier-type integrals by residues, integral of cos(kx) p(x)/q(x)]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "실수에서 0 이 되지 않는 실계수 다항함수 q 와, 영함수이거나 차수가 q 의 차수보다 2 이상 작은 p 에 대하여, 실수 k 마다 cos(kx)p(x)/q(x) 와 sin(kx)p(x)/q(x) 의 실수 전체 위의 이상적분이 절대수렴한다는 것을 증명한다. k ≥ 0 이면 두 적분은 exp(ikz)P(z)/Q(z) 의 위 반평면의 유수의 합에 2πi 를 곱한 수의 실수부와 허수부이고, k < 0 이면 −k 의 경우로 돌아간다."
requires: [function, order-properties-of-reals, absolute-value, real-valued-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, oriented-integral, exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, absolute-convergence-of-improper-integrals, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, path-in-the-complex-plane, path-integral, length-of-path-and-ml-inequality, complex-derivative, complex-polynomial-function, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, residue, integrals-over-semicircle-contours, segment-integral-of-polynomial-quotient, decay-of-polynomial-quotients, improper-integrals-of-rational-functions]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "5장 연습문제 ex_cos_x___1_x_2_ 와 x520, source/exercises-chap5.ptx:402–456, 457–470; 9장 연습문제, p(x)cos(x)/q(x) 의 일반화와 sin(x)/(1 + x⁴), source/exercises-chap9.ptx:339–350, 351–358"
    checked: original
    note: "출처 연습문제 ex_cos_x___1_x_2_(exercises-chap5.ptx:402–456)는 f(z) = exp(iz)/(z² + 1) 와 R > 1 에 대하여, 실수축의 선분과 위 반평면의 원호로 이루어진 σ_R 위의 적분이 π/e 라는 것, 위 반평면에서 |exp(iz)| ≤ 1 이고 충분히 큰 |z| 에서 |f(z)| ≤ 2/|z|² 라는 것, 원호 위의 적분이 0 으로 간다는 것을 차례로 보이게 하고, 실수부만 보아 ∫_{−∞}^{∞} cos(x)/(x² + 1) dx = π/e 를 결론짓게 한다. 이 항목의 (2)의 증명이 같은 순서이고, 위 반평면에서 |exp(ikz)| ≤ 1 인 것은 (1)의 |exp(ikz)| = exp(−k Im z) 에서 k ≥ 0 일 때 나온다. 출처 연습문제 x520(457–470)은 ∫_{−∞}^{∞} cos(x)/(x⁴ + 1) dx 를 계산하게 한다. 출처 9장의 연습문제(exercises-chap9.ptx:339–350)는 ex_cos_x___1_x_2_ 를 일반화해 다항식 p, q 에 대하여 ∫_{−∞}^{∞} p(x)cos(x)/q(x) dx 를 계산할 수 있는 조건과 ex_improperintrationalfct 를 따른 공식을 얻게 한다. 이것은 (2)에서 k = 1 인 경우이다. 그다음 연습문제(351–358)는 ∫_{−∞}^{∞} sin(x)/(1 + x⁴) dx 를 계산하게 한다. 확인 질문 'sin x 를 x² + 9 로 나눈 함수의 이상적분은?'은 그 연습문제와 같은 꼴(짝함수인 유리함수에 사인을 곱한 함수의 이상적분)을 묻는다."
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 연습문제, Exercise 5.3.5 (p.135)"
    checked: original
    note: "출처 Exercise 5.3.5(p.135)의 (b)는 cos(3x) = Re e^{i3x} 라는 힌트와 함께 ∫_{−∞}^{∞} cos(3x)/(x⁴ + 1) dx 를 유수 정리로 계산하게 한다. 이것은 (2)에서 k = 3 이고 실수부를 보는 경우이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
이 항목은 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 약속을 그대로 쓴다. 곧 $p$, $q$는 실계수 다항함수이고 모든 실수 $x$에서 $q(x) \ne 0$이며, $P$, $Q$는 $p$, $q$의 계수로 만든 복소 다항함수이고, $Z$는 $Q$의 근 전체의 집합, $Z_+$는 그 가운데 허수부가 양수인 것의 집합, $U = \mathbb{C} - Z$이며, 정함수 $g$에 대하여 $gP/Q : U \to \mathbb{C}$는 $z$에서의 값이 $g(z)P(z)/Q(z)$인 함수이다. 여기에 더해 $p$가 영함수이거나 $\deg q \ge \deg p + 2$이고, $z_1, \dots, z_n$은 $Z_+$의 원소를 서로 다르게 늘어놓은 열이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 실수의 지수함수 $\exp$는 [[exponential-function]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 정함수는 [[complex-derivative|복소 미분]], 유수 $\operatorname{Res}$는 [[residue|유수]]의 것이고, 실수 전체 위의 이상적분과 절대수렴은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]과 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소수의 유한 합은 [[complex-finite-sum]]의 것이다.

실수 $k$마다 $x$에서의 값이 각각
$$
\begin{aligned}
u_k(x) &= \cos(kx)\,\frac{p(x)}{q(x)}, \\
v_k(x) &= \sin(kx)\,\frac{p(x)}{q(x)}
\end{aligned}
$$
인 함수 $u_k, v_k : \mathbb{R} \to \mathbb{R}$를 둔다. $u_k$, $v_k$는 이 항목 안의 이름이다. $\exp(ikz)P/Q$는 유리함수의 이상적분의 $gP/Q$에서 $g$를 $z$에서의 값이 $\exp(ikz)$인 함수 $\mathbb{C} \to \mathbb{C}$로 둔 것이다.

1. (**절대수렴**) 모든 실수 $k$에서 $u_k$와 $v_k$는 연속함수이고, 모든 실수 $x$에서 $|u_k(x)| \le |p(x)/q(x)|$, $|v_k(x)| \le |p(x)/q(x)|$이며, $u_k$와 $v_k$의 $\mathbb{R}$ 위의 이상적분은 절대수렴한다. $z$에서의 값이 $\exp(ikz)$인 함수 $\mathbb{C} \to \mathbb{C}$는 정함수이고, 모든 복소수 $z$에서 $|\exp(ikz)| = \exp(-k \operatorname{Im} z)$이다.
2. (**$k \ge 0$인 경우**) $k \ge 0$이면
   $$
   \begin{aligned}
   &\iota\Bigl(\int_{-\infty}^{\infty} u_k\Bigr) \\
   &\quad + \iota\Bigl(\int_{-\infty}^{\infty} v_k\Bigr)\,i \\
   &\quad = 2\pi i \sum_{j=1}^{n} \rho_j
   \end{aligned}
   $$
   이다. 여기서 $\rho_j = \operatorname{Res}\bigl(\exp(ikz)P/Q,\ z_j\bigr)$이다. 따라서 $\int_{-\infty}^{\infty} u_k$는 오른쪽의 실수부이고 $\int_{-\infty}^{\infty} v_k$는 오른쪽의 허수부이다.
3. (**$k < 0$인 경우**) 모든 실수 $k$에서 $u_k = u_{-k}$이고 모든 실수 $x$에서 $v_k(x) = -v_{-k}(x)$이므로
   $$
   \begin{aligned}
   \int_{-\infty}^{\infty} u_k &= \int_{-\infty}^{\infty} u_{-k}, \\
   \int_{-\infty}^{\infty} v_k &= -\int_{-\infty}^{\infty} v_{-k}
   \end{aligned}
   $$
   이다. $k < 0$이면 $-k > 0$이므로 오른쪽은 (2)를 $-k$에 써서 얻는다.
:::

:::english
This entry keeps the conventions of the entry on improper integrals of rational functions: $p$, $q$ are real polynomial functions with $q(x) \ne 0$ for all real $x$, $P$, $Q$ the complex polynomial functions made from their coefficients, $Z$ the set of roots of $Q$, $Z_+$ those with positive imaginary part, $U = \mathbb{C} - Z$, and $gP/Q : U \to \mathbb{C}$ has value $g(z)P(z)/Q(z)$ for entire $g$. Moreover $p$ is the zero function or $\deg q \ge \deg p + 2$, and $z_1, \dots, z_n$ lists $Z_+$ without repetition. For real $k$ let $u_k(x) = \cos(kx)\,p(x)/q(x)$ and $v_k(x) = \sin(kx)\,p(x)/q(x)$ on $\mathbb{R}$, and let $\exp(ikz)P/Q$ be $gP/Q$ with $g(z) = \exp(ikz)$.

1. (Absolute convergence) For every real $k$, $u_k$ and $v_k$ are continuous, $|u_k(x)| \le |p(x)/q(x)|$ and $|v_k(x)| \le |p(x)/q(x)|$ for all real $x$, and the improper integrals of $u_k$ and $v_k$ over $\mathbb{R}$ converge absolutely. The function $\mathbb{C} \to \mathbb{C}$ with value $\exp(ikz)$ is entire and $|\exp(ikz)| = \exp(-k \operatorname{Im} z)$ for every complex $z$.
2. (The case $k \ge 0$) If $k \ge 0$, then
   $$
   \begin{aligned}
   &\iota\Bigl(\int_{-\infty}^{\infty} u_k\Bigr) \\
   &\quad + \iota\Bigl(\int_{-\infty}^{\infty} v_k\Bigr)\,i \\
   &\quad = 2\pi i \sum_{j=1}^{n} \rho_j,
   \end{aligned}
   $$
   where $\rho_j = \operatorname{Res}\bigl(\exp(ikz)P/Q,\ z_j\bigr)$.
   Hence $\int_{-\infty}^{\infty} u_k$ and $\int_{-\infty}^{\infty} v_k$ are the real and imaginary parts of the right side.
3. (The case $k < 0$) For every real $k$, $u_k = u_{-k}$ and $v_k(x) = -v_{-k}(x)$ for all real $x$, so
   $$
   \begin{aligned}
   \int_{-\infty}^{\infty} u_k &= \int_{-\infty}^{\infty} u_{-k}, \\
   \int_{-\infty}^{\infty} v_k &= -\int_{-\infty}^{\infty} v_{-k}.
   \end{aligned}
   $$
   If $k < 0$, then $-k > 0$ and the right sides come from (2) applied to $-k$.
:::

## 직관

$\cos(kx)$와 $\sin(kx)$는 $\exp(ikx)$의 실수부와 허수부이므로, 둘을 함께 계산하려면 복소수값 함수 $\exp(ikx)\,p(x)/q(x)$를 적분하면 됩니다. 실수축 위에서 이것은 $\exp(ikz)P(z)/Q(z)$의 값이고, [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (2)에 의해 위 반원 경로열 $\Gamma_R$ 위의 그 적분은 $R$이 크면 위 반평면의 유수의 합에 $2\pi i$를 곱한 것입니다. 남은 일은 원호 위의 적분이 작아진다는 것입니다.

$z = x + yi$이면 $|\exp(ikz)| = \exp(-ky)$입니다. 위 반평면에서는 $y \ge 0$이므로, $k \ge 0$이면 이 값은 $1$ 이하이고 원호 위에서 $|\exp(ikz)P/Q| \le C/R^2$가 그대로 남습니다. 그래서 유리함수의 경우와 같은 논법이 됩니다. $k < 0$이면 위 반평면에서 $\exp(-ky)$가 $y$와 함께 커지므로 이 어림이 깨지고, 위 반평면의 유수로 계산한 값은 틀린 답이 될 수 있습니다(아래 반례). 그때는 코사인이 짝함수이고 사인이 홀함수라는 것으로 $-k > 0$의 경우로 돌아갑니다. $k = 0$이면 $u_0 = p/q$이고 $v_0$는 영함수라 (2)는 유리함수의 이상적분의 (3)과 같습니다.

수렴 자체는 $k$의 부호와 상관없습니다. $|\cos(kx)| \le 1$이므로 $|u_k| \le |p/q|$이고, $p/q$의 이상적분이 절대수렴하므로 $u_k$의 것도 절대수렴합니다.

## 증명

:::idea
(1)은 $|u_k| \le |p/q|$와 절대수렴의 비교이다. (2)는 유리함수의 이상적분의 (3)의 증명과 같다. 양 끝이 이상인 적분의 (3)으로 $u_k$, $v_k$의 적분을 대칭인 구간으로 어림하고, 유리함수의 이상적분의 (2)를 $z$에서의 값이 $\exp(ikz)$인 정함수로 쓰며, 원호 위에서는 $|\exp(ikz)| \le 1$과 $|P/Q| \le C/R^2$로 ML 부등식을 쓴다. 실수축 위에서 $\exp(ikz)P/Q$의 값이 $\iota(u_k) + \iota(v_k)i$인 것은 오일러 공식이다. (3)은 코사인과 사인의 짝·홀과 이상적분의 선형성이다.
:::

:::hint
$k \ge 0$이고 $\operatorname{Im} z \ge 0$이면 $-k \operatorname{Im} z \le 0$이고, 실수의 지수함수가 증가하므로 $\exp(-k \operatorname{Im} z) \le \exp(0) = 1$이다.
:::

:::proof
아래에서 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]을 "유리함수 항목", [[decay-of-polynomial-quotients|다항함수의 몫의 어림]]을 "어림", [[segment-integral-of-polynomial-quotient|실수 선분 위의 경로 적분]]을 "선분 적분", [[integrals-over-semicircle-contours|반원 경로열 위의 적분]]을 "반원 항목", [[order-properties-of-reals|실수의 순서 성질]]을 "순서 성질"로 줄여 쓴다. $\iota$가 단사인 환 준동형이라는 것은 [[complex-field]]의 (2)이다.

**1의 증명.** $k$를 실수라 하고, 이 증명에서 $g$는 $z$에서의 값이 $\exp(ikz)$인 함수 $\mathbb{C} \to \mathbb{C}$이다. $x$에서의 값이 $kx$인 함수는 연속이고([[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (1)), [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos$와 $\sin$은 연속함수이므로, [[composition-of-continuous-functions]]의 (2)에 의해 $x$에서의 값이 $\cos(kx)$, $\sin(kx)$인 함수는 연속이다. 유리함수 항목의 (3)에 의해 $p/q$는 연속함수이므로 continuity-of-sum-and-product 의 (3)에 의해 $u_k$와 $v_k$는 연속함수이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $|\cos(kx)| \le 1$이므로 [[absolute-value]]의 (4)와 순서 성질의 (4)의 (iii)에 의해 $|u_k(x)| = |\cos(kx)|\,|p(x)/q(x)| \le |p(x)/q(x)|$이고, $v_k$도 같다.

$u_k$는 연속이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $\mathbb{R}$에서 국소 적분가능하다. 유리함수 항목의 (3)에 의해 $p/q$의 이상적분은 절대수렴하므로 $|p/q|$의 $\mathbb{R}$ 위의 이상적분은 수렴한다. [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴]]의 (4)를 $J = \mathbb{R}$, $f = u_k$, $g = |p/q|$로 쓰면 $u_k$의 이상적분은 절대수렴한다. $v_k$도 같다.

[[derivative-of-complex-exponential|복소 지수함수의 미분]]의 (3)을 $c = ik$, $b = 0$으로 쓰면 $g$는 정함수이다. 복소수 $z$에서 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|g(z)| = \exp(\operatorname{Re}(ikz))$이고, complex-field 의 (2)의 (ii)와 [[complex-number]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{Re}(ikz) &= \operatorname{Re}\bigl(\iota(k)(zi)\bigr) \\
&= k \operatorname{Re}(zi) = -k \operatorname{Im} z
\end{aligned}
$$
이다.

**2의 증명.** $k \ge 0$이라 하자. (1)에 의해 $u_k$와 $v_k$의 이상적분은 수렴하므로, 그 값을 $A_u$, $A_v$라 하고 $S = \sum_{j=1}^{n} \operatorname{Res}(gP/Q, z_j)$로 두자. 여기서 $g$는 (1)의 증명의 것이다. 유리함수 항목의 (3)의 증명처럼 어림의 (4)를 $m = 2$로 써서, 실수 $R_0 \ge 1$과 $C \ge 0$을 $|z| \ge R_0$인 모든 복소수 $z$에서 $Q(z) \ne 0$이고 $|P(z)/Q(z)| \le C/|z|^2$이도록 잡는다.

$\varepsilon$을 양의 실수라 하자. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (3)을 $u_k$와 $v_k$에 쓰면 실수 $r_1 < s_1$과 $r_2 < s_2$가 있어, $c \le r_1$이고 $s_1 \le d$이면 $\bigl|\int_c^d u_k - A_u\bigr| < \varepsilon$이고, $c \le r_2$이고 $s_2 \le d$이면 $\bigl|\int_c^d v_k - A_v\bigr| < \varepsilon$이다. 이제
$$
\begin{aligned}
R = R_0 &+ |r_1| + |s_1| + |r_2| + |s_2| \\
&+ \frac{\pi C}{\varepsilon}
\end{aligned}
$$
로 두면, 유리함수 항목의 (3)의 증명과 같이 $R \ge R_0 \ge 1$이고 $-R \le r_1$, $-R \le r_2$, $s_1 \le R$, $s_2 \le R$이며 $\pi C/R \le \varepsilon$이다. $Z$의 모든 점 $w$는 $Q(w) = 0$이므로 $|w| < R_0 \le R$이고, 유리함수 항목의 (2)를 이 $g$로 쓰면
$$
\int_{\Gamma_R} \frac{gP}{Q} = 2\pi i\,S
$$
이다. 경로열의 경로 적분의 정의에 의해 왼쪽은 $\int_{\sigma_{-R,R}} gP/Q + A$이고, $A$는 원호 $\gamma_{0,R}^{[0,\pi]}$ 위의 적분이다.

*선분.* 실수 $x$에서 $\iota$가 환 준동형이므로 $ik\,\iota(x) = i\,\iota(kx)$이고, 코사인과 사인의 (1)과 선분 적분의 (4)에 의해
$$
\begin{aligned}
&g\bigl(\iota(x)\bigr)\,\frac{P}{Q}\bigl(\iota(x)\bigr) \\
&\quad = \bigl(\iota(\cos(kx)) + \iota(\sin(kx))\,i\bigr) \\
&\qquad \cdot \iota\Bigl(\frac{p(x)}{q(x)}\Bigr) \\
&\quad = \iota\bigl(u_k(x)\bigr) + \iota\bigl(v_k(x)\bigr)\,i
\end{aligned}
$$
이다. $gP/Q$는 정칙함수이므로([[complex-derivative|복소 미분]]의 (3)과 유리함수 항목의 (1)) 선분의 상 위에서 연속이고, 선분 적분의 (2)를 $c = -R$, $d = R$과 $u_k$, $v_k$의 $[-R, R]$로의 제한으로 쓰면
$$
\begin{aligned}
\int_{\sigma_{-R,R}} \frac{gP}{Q} &= \iota\Bigl(\int_{-R}^{R} u_k\Bigr) \\
&\quad + \iota\Bigl(\int_{-R}^{R} v_k\Bigr)\,i
\end{aligned}
$$
이다. $-R < R$이므로 이 적분들은 방향 있는 적분과 같고([[oriented-integral]]), $R$을 잡은 방식에 의해 $\bigl|\int_{-R}^{R} u_k - A_u\bigr| < \varepsilon$이고 $\bigl|\int_{-R}^{R} v_k - A_v\bigr| < \varepsilon$이다.

*원호.* 반원 항목의 (1)에 의해 원호의 점 $z$는 $|z| = R$이고 $\operatorname{Im} z \ge 0$이다. $k \ge 0$이므로 순서 성질의 (4)의 (iv)에 의해 $-k \operatorname{Im} z \le 0$이고, [[exponential-function]]의 (2)와 (1)에 의해 $\exp(-k \operatorname{Im} z) \le \exp(0) = 1$이다. (1)에 의해 $|g(z)| \le 1$이고 $|z| = R \ge R_0$이므로
$$
\Bigl|g(z)\,\frac{P(z)}{Q(z)}\Bigr| \le \frac{C}{R^2}
$$
이다. [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (2)의 (i)과 반원 항목의 (4)에 의해 $|A| \le (C/R^2)\,\pi R = \pi C/R \le \varepsilon$이다.

*합치기.* [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[modulus-of-complex-number]]의 (5)($|\iota(y)| = |y|$, $|i| = 1$)에 의해
$$
\begin{aligned}
&\bigl|\iota(A_u) + \iota(A_v)\,i - 2\pi i\,S\bigr| \\
&\quad \le \Bigl|A_u - \int_{-R}^{R} u_k\Bigr| \\
&\qquad + \Bigl|A_v - \int_{-R}^{R} v_k\Bigr| + |A| \\
&\quad < 3\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수였으므로, 유리함수 항목의 (3)의 증명의 마지막 문단과 같이 순서 성질의 (9)와 modulus-of-complex-number 의 (1)에 의해 $\iota(A_u) + \iota(A_v)\,i = 2\pi i\,S$이다. complex-field 의 (4)에 의해 $A_u = \operatorname{Re}(2\pi i\,S)$이고 $A_v = \operatorname{Im}(2\pi i\,S)$이다.

**3의 증명.** 실수 $x$에서 코사인과 사인의 (3)에 의해 $\cos(kx) = \cos(-(kx)) = \cos((-k)x)$이고 $\sin(kx) = -\sin((-k)x)$이므로, $u_k(x) = u_{-k}(x)$이고 $v_k(x) = -v_{-k}(x)$이다. 따라서 [[function]]의 함수의 같음에 의해 $u_k = u_{-k}$이고 $v_k = (-1)v_{-k}$이다. (1)에 의해 $v_{-k}$의 이상적분은 수렴하므로 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)에 의해 $\int_{-\infty}^{\infty} v_k = -\int_{-\infty}^{\infty} v_{-k}$이다. $k < 0$이면 순서 성질의 (3)의 (ii)에 의해 $-k > 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[cos x 와 sin x 를 x² + 2x + 2 로 나눈 함수]
$p(x) = 1$, $q(x) = x^2 + 2x + 2 = (x + 1)^2 + 1$이면 모든 실수에서 $q(x) \ge 1$이고 차수의 차는 $2$입니다. $Z_+ = \{-1 + i\}$이고 $Q'(-1 + i) = 2(-1 + i) + 2 = 2i$이므로, [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (4)에 의해
$$
\begin{aligned}
&\operatorname{Res}\bigl(\exp(iz)P/Q,\ -1 + i\bigr) \\
&\quad = \frac{\exp(i(-1 + i))}{2i} \\
&\quad = \frac{\exp(-1 - i)}{2i}
\end{aligned}
$$
입니다. (2)를 $k = 1$로 쓰면 $2\pi i$를 곱한 값은 $\pi\exp(-1 - i) = \pi e^{-1}(\cos 1 - i\sin 1)$이므로(실수 $e^{-1}$은 $\exp(-1)$)
$$
\begin{aligned}
\int_{-\infty}^{\infty} \frac{\cos x}{x^2 + 2x + 2}\,dx &= \pi e^{-1}\cos 1, \\
\int_{-\infty}^{\infty} \frac{\sin x}{x^2 + 2x + 2}\,dx &= -\pi e^{-1}\sin 1
\end{aligned}
$$
입니다. 값은 각각 약 $0.62444$와 $-0.97251$입니다. 이 예에서는 분모가 짝함수가 아니고, 사인 쪽의 적분도 $0$이 아닙니다.
:::

:::counterexample[k = −1 에서 위 반평면의 유수를 그대로 쓰면]
$p(x) = 1$, $q(x) = x^2 + 9$, $k = -1$이라 합시다. (2)의 식을 $k = -1$에 그대로 쓰면, $Z_+ = \{3i\}$이고 $\exp(-i \cdot 3i)/(2 \cdot 3i) = e^{3}/(6i)$이므로(실수 $e^{3}$은 $\exp(3)$) $2\pi i \cdot e^3/(6i) = \pi e^3/3$, 약 $21.03$이 나옵니다. 그런데 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴]]의 (2)에 의해 $\bigl|\int_{-\infty}^{\infty} u_{-1}\bigr| \le \int_{-\infty}^{\infty} |u_{-1}|$이고, (1)의 $|u_{-1}(x)| \le 1/(x^2 + 9)$와 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i), 그리고 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (3)에 의해
$$
\Bigl|\int_{-\infty}^{\infty} u_{-1}\Bigr| \le \int_{-\infty}^{\infty} \frac{1}{x^2 + 9}\,dx = \frac{\pi}{3}
$$
이므로 이 값일 수 없습니다. 오른쪽 값은 유리함수의 이상적분의 (4)의 $\operatorname{Res}(P/Q, 3i) = 1/(6i)$에 $2\pi i$를 곱한 것입니다. 원호 위에서 $|\exp(-iz)| = \exp(\operatorname{Im} z)$가 $e^R$까지 커져 원호 위의 적분이 작아지지 않는 것이 까닭입니다. (3)에 의해 바른 값은 $k = 1$의 것, 곧 $2\pi i \cdot e^{-3}/(6i) = \pi e^{-3}/3$(약 $0.05214$)입니다.
:::

## 확인 질문

:::check[sin x 를 x² + 9 로 나눈 함수의 이상적분은?]
반례에서처럼 $k = 1$의 $2\pi i \operatorname{Res}(\exp(iz)P/Q, 3i) = \pi e^{-3}/3$은 실수인 복소수이므로, (2)에 의해 허수부인 $\int_{-\infty}^{\infty} \sin x/(x^2 + 9)\,dx$는 $0$입니다.
:::

:::check[k = 0 이면 (2)는 무엇을 말하는가?]
$\cos 0 = 1$, $\sin 0 = 0$이므로 $u_0 = p/q$이고 $v_0$는 값이 $0$인 함수이며, $z$에서의 값이 $\exp(i \cdot 0 \cdot z)$인 함수는 값이 $1$인 상수함수입니다. (2)는 $\iota\bigl(\int_{-\infty}^{\infty} p/q\bigr) = 2\pi i\sum \operatorname{Res}(P/Q, z_j)$가 되어 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (3)과 같습니다.
:::
