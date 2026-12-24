---
title: 상반평면의 쌍곡 거리
title_en: Hyperbolic Distance on the Upper Half-Plane
aliases: [쌍곡 거리, 푸앵카레 거리, hyperbolic distance, hyperbolic metric on the upper half-plane, Poincaré distance]
kind: definition
field: geometry
msc: ["51M10", "30F45"]
level: undergrad
summary: "상반평면의 두 점의 쌍곡 거리를, 유클리드 거리의 제곱을 두 허수부의 곱의 두 배로 나누고 1 을 더한 수의 역쌍곡코사인으로 정의한다. 같은 수를 쌍곡사인, 쌍곡탄젠트, 자연로그로 적은 꼴을 얻고, 케일리 변환으로 옮긴 유사쌍곡거리와의 관계에서 거리의 조건을 증명한다. 같은 세로선 위의 두 점의 거리는 허수부의 비의 로그이다."
requires: [complex-number, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, metric-space, upper-half-plane, cayley-transform, schwarz-pick-theorem]
sources:
  - ref: mathlib4-upper-half-plane
    loc: "dist, dist_eq, sinh_half_dist, cosh_half_dist, tanh_half_dist, exp_half_dist, cosh_dist, dist_triangle, cosh_dist', dist_of_re_eq, dist_log_im_le, im_div_exp_dist_le, dist_coe_le, le_dist_coe, Mathlib/Analysis/Complex/UpperHalfPlane/Metric.lean:38–124, 202–247"
    checked: original
    note: "출처는 거리를 2 arsinh(|z − w|/(2√(Im z Im w))) 로 정의하고 (2)의 세 반각 꼴과 (1)의 두 꼴을 증명한다. 이 항목은 (1)의 첫째 꼴을 정의로 삼는다. (2)에 의해 두 정의는 같은 수를 준다. (4)의 삼각부등식을 출처는 반각의 덧셈 공식과 평면의 네 점의 부등식으로 증명하고, 이 항목은 슈바르츠–픽 정리의 부등식으로 증명한다. (5)는 출처의 dist_of_re_eq 와 dist_log_im_le 이고, (7)은 dist_coe_le 와 le_dist_coe 이다. exp_half_dist 는 exp(d/2) 를 |z − w| + |z − w̄| 를 2√(Im z Im w) 로 나눈 것으로 적고, (2)의 로그 꼴과 통한다. im_div_exp_dist_le 는 Im z·exp(−d) ≤ Im w 이고, 마지막 확인 질문의 답에서 쓰는 아래 한계이다."
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, A The conformal disc model, Hyperbolic distance, 12.4 Exercise, p.93; D Axioms, 12.12 Claim, 12.13 Claim, p.97, 12.14 Claim, p.98; E Hyperbolic trigonometry, 12.25 Advanced exercise, p.102"
    checked: original
    note: "출처는 원판에서 두 점의 거리를 이상점과의 교차비의 로그로 정의하고 'h-distance' 라 부르며, 0 이상이고 같은 점에서만 0 이라는 것, 대칭, 삼각부등식을 세 Claim 으로 증명한다. (4)와 같은 내용이고, 정의와 증명은 다르다. 12.25 는 원판의 두 점에서 거리의 반의 ch, sh, th 와 거리의 ch 를 단위원에 대한 역점까지의 유클리드 거리로 적는 연습문제이고, (2)의 세 식과 (1)의 원판 쪽 진술이다. 12.4 는 원판의 중심에서 시작하여 유클리드 거리가 같은 두 토막의 쌍곡 거리가 다르다는 연습문제이고, 예시 '같은 유클리드 거리와 다른 쌍곡 거리'와 같은 발상이다."
  - ref: martelli-geometric-topology
    loc: "2.1.5 Lines, Proposition 2.1.15, p.49; 2.2.1 Points at infinity, Proposition 2.2.2 의 증명, p.59"
    checked: original
    note: "출처는 쌍곡면 모형의 두 점 p, q 에서 cosh(d(p, q)) = −⟨p, q⟩ 임을 보인다. 거리의 쌍곡코사인이 좌표의 유리식이라는 점이 (1)과 같다. 출처의 거리는 리만 계량에서 나온다. 2.2.2 의 증명은 반공간 모형에서 한 세로선 위의 두 점의 거리가 높이의 비의 로그의 절댓값이라는 것을 쓴다. 차원이 2 이면 (5)의 마지막 식이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Example 1, p.92–93; Exercises 3.2 의 1, 12(d), p.97, 99"
    checked: original
    note: "출처의 Example 1 은 세로선 위의 두 점의 거리를 선분을 따른 적분으로 구해 ln(b/a) 를 얻고, 반원 위의 두 점에서는 네 유클리드 거리의 비의 로그를 얻는다. (5)의 값이 앞의 것과 같다. 연습문제 1 은 좌표로 준 두 점의 거리를 구하는 문제이고, 12(d)는 네 점의 교차비의 로그로 거리를 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]]의 것이고, $p \in \mathfrak{H}$에 대한 $\operatorname{Cay}_p(z) = (z - p)/(z - \overline{p})$는 [[cayley-transform|케일리 변환]]의 것이다. 단위 원판 $\mathbb{D}$ 위의 유사쌍곡거리 $\rho_{\mathbb{D}}$는 [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 것이다. $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이다. $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\tanh$, $\operatorname{arsinh}$, $\operatorname{arcosh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이고, $\exp$와 $\ln$은 [[exponential-function]]와 [[natural-logarithm]]의 것이다. 거리의 조건은 [[metric-space]]의 것이다.

**쌍곡 거리.** $z$, $w \in \mathfrak{H}$이면 $0 < \operatorname{Im} z \operatorname{Im} w$이므로 실수
$$
\begin{aligned}
&d_{\mathfrak{H}}(z, w) \\
&\quad = \operatorname{arcosh}\Bigl(1 + \frac{|z - w|^2}{2\operatorname{Im} z\operatorname{Im} w}\Bigr)
\end{aligned}
$$
가 정해진다. 이것을 $z$와 $w$ 사이의 **쌍곡 거리**(hyperbolic distance)라 한다. $\mathbb{C}$의 거리 $|z - w|$는 이와 구별해 유클리드 거리라 부른다.

다음이 성립한다. 아래에서 $z$, $w$, $p$는 $\mathfrak{H}$의 점이고 $d = d_{\mathfrak{H}}(z, w)$이다.

1. (쌍곡코사인으로) $0 \le d$이고
   $$
   \begin{aligned}
   &\cosh d = 1 + \frac{|z - w|^2}{2\operatorname{Im} z\operatorname{Im} w} \\
   &\ = \frac{|z|^2 + |w|^2 - 2\operatorname{Re} z\operatorname{Re} w}{2\operatorname{Im} z\operatorname{Im} w}
   \end{aligned}
   $$
   이다. 특히 양의 실수 $a$에 대하여
   $$
   \cosh d_{\mathfrak{H}}(z, ia) = \frac{|z|^2 + a^2}{2a\operatorname{Im} z}
   $$
   이다.
2. (반으로 나눈 거리로) $|z - \overline{w}|^2 = |z - w|^2 + 4\operatorname{Im} z\operatorname{Im} w$이고
   $$
   \begin{aligned}
   \sinh\frac{d}{2} &= \frac{|z - w|}{2\sqrt{\operatorname{Im} z\operatorname{Im} w}}, \\
   \cosh\frac{d}{2} &= \frac{|z - \overline{w}|}{2\sqrt{\operatorname{Im} z\operatorname{Im} w}}, \\
   \tanh\frac{d}{2} &= \frac{|z - w|}{|z - \overline{w}|} \\
   &= |\operatorname{Cay}_w(z)|
   \end{aligned}
   $$
   이다. 따라서
   $$
   d = \ln\frac{|z - \overline{w}| + |z - w|}{|z - \overline{w}| - |z - w|}
   $$
   이다.
3. (원판으로 옮기기) $\rho_{\mathbb{D}}\bigl(\operatorname{Cay}_p(z), \operatorname{Cay}_p(w)\bigr) = \tanh\dfrac{d}{2}$이다. 이 값은 $p$와 무관하다.
4. (**거리이다**) $d_{\mathfrak{H}}$는 $\mathfrak{H}$ 위의 거리이다.
5. (허수부의 비)
   $$
   \Bigl|\ln\frac{\operatorname{Im} w}{\operatorname{Im} z}\Bigr| \le d_{\mathfrak{H}}(z, w)
   $$
   이고, 등호가 성립하는 것은 정확히 $\operatorname{Re} z = \operatorname{Re} w$일 때이다. 따라서 $x$가 실수이고 $a$, $b$가 양의 실수이면
   $$
   d_{\mathfrak{H}}(x + ia, x + ib) = \Bigl|\ln\frac{b}{a}\Bigr|
   $$
   이다.
6. (가로로 옮기기) $b$가 실수이면
   $$
   d_{\mathfrak{H}}(z, z + b) = 2\operatorname{arsinh}\frac{|b|}{2\operatorname{Im} z}
   $$
   이다.
7. (유클리드 거리의 어림)
   $$
   \begin{aligned}
   &\operatorname{Im} z\,(1 - \exp(-d)) \\
   &\quad \le |z - w| \\
   &\quad \le \operatorname{Im} z\,(\exp(d) - 1)
   \end{aligned}
   $$
   이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ and, for $p \in \mathfrak{H}$, the function $\operatorname{Cay}_p(z) = (z - p)/(z - \overline{p})$ are those of the entries on the upper half-plane and the Cayley transform. The pseudohyperbolic distance $\rho_{\mathbb{D}}$ on the unit disc $\mathbb{D}$ is that of the entry on the Schwarz–Pick theorem. Real and imaginary parts, conjugates, moduli, $\cosh$, $\sinh$, $\tanh$, $\operatorname{arsinh}$, $\operatorname{arcosh}$, $\exp$, $\ln$, and the conditions for a metric are those of their entries.

**Hyperbolic distance.** If $z$, $w \in \mathfrak{H}$, then $0 < \operatorname{Im} z \operatorname{Im} w$, so the real number
$$
\begin{aligned}
&d_{\mathfrak{H}}(z, w) \\
&\quad = \operatorname{arcosh}\Bigl(1 + \frac{|z - w|^2}{2\operatorname{Im} z\operatorname{Im} w}\Bigr)
\end{aligned}
$$
is defined. It is called the **hyperbolic distance** between $z$ and $w$. The distance $|z - w|$ of $\mathbb{C}$ is called the Euclidean distance to distinguish it.

The following hold. Below, $z$, $w$, $p$ are points of $\mathfrak{H}$ and $d = d_{\mathfrak{H}}(z, w)$.

1. (By the hyperbolic cosine) $0 \le d$ and
   $$
   \begin{aligned}
   &\cosh d = 1 + \frac{|z - w|^2}{2\operatorname{Im} z\operatorname{Im} w} \\
   &\ = \frac{|z|^2 + |w|^2 - 2\operatorname{Re} z\operatorname{Re} w}{2\operatorname{Im} z\operatorname{Im} w}.
   \end{aligned}
   $$
   In particular, for a positive real number $a$,
   $$
   \cosh d_{\mathfrak{H}}(z, ia) = \frac{|z|^2 + a^2}{2a\operatorname{Im} z}.
   $$
2. (By half the distance) $|z - \overline{w}|^2 = |z - w|^2 + 4\operatorname{Im} z\operatorname{Im} w$ and
   $$
   \begin{aligned}
   \sinh\frac{d}{2} &= \frac{|z - w|}{2\sqrt{\operatorname{Im} z\operatorname{Im} w}}, \\
   \cosh\frac{d}{2} &= \frac{|z - \overline{w}|}{2\sqrt{\operatorname{Im} z\operatorname{Im} w}}, \\
   \tanh\frac{d}{2} &= \frac{|z - w|}{|z - \overline{w}|} \\
   &= |\operatorname{Cay}_w(z)|.
   \end{aligned}
   $$
   Hence
   $$
   d = \ln\frac{|z - \overline{w}| + |z - w|}{|z - \overline{w}| - |z - w|}.
   $$
3. (Passing to the disc) $\rho_{\mathbb{D}}\bigl(\operatorname{Cay}_p(z), \operatorname{Cay}_p(w)\bigr) = \tanh\dfrac{d}{2}$. This value does not depend on $p$.
4. (**It is a metric**) $d_{\mathfrak{H}}$ is a metric on $\mathfrak{H}$.
5. (Ratio of imaginary parts)
   $$
   \Bigl|\ln\frac{\operatorname{Im} w}{\operatorname{Im} z}\Bigr| \le d_{\mathfrak{H}}(z, w),
   $$
   with equality if and only if $\operatorname{Re} z = \operatorname{Re} w$. Hence, if $x$ is a real number and $a$, $b$ are positive real numbers,
   $$
   d_{\mathfrak{H}}(x + ia, x + ib) = \Bigl|\ln\frac{b}{a}\Bigr|.
   $$
6. (Moving horizontally) If $b$ is a real number, then
   $$
   d_{\mathfrak{H}}(z, z + b) = 2\operatorname{arsinh}\frac{|b|}{2\operatorname{Im} z}.
   $$
7. (Estimate of the Euclidean distance)
   $$
   \begin{aligned}
   &\operatorname{Im} z\,(1 - \exp(-d)) \\
   &\quad \le |z - w| \\
   &\quad \le \operatorname{Im} z\,(\exp(d) - 1).
   \end{aligned}
   $$
:::

## 직관

식의 분자는 보통의 거리의 제곱이고 분모는 두 점의 높이의 곱의 두 배입니다. 두 점의 유클리드 거리가 같아도 실수축에 가까우면 분모가 작아져 쌍곡 거리가 커집니다. 두 점과 실수축을 함께 두 배로 늘린 그림에서는 분자와 분모가 똑같이 네 배가 되어 거리가 그대로입니다. 이 거리는 크기가 아니라 비율을 봅니다.

세로 방향에서 그것이 가장 잘 보입니다. (5)에 의해 높이 $1$에서 $2$로 가는 거리와 $2$에서 $4$로 가는 거리는 모두 $\ln 2$입니다. 높이를 반으로 줄이는 일을 아무리 되풀이해도 매번 $\ln 2$만큼 가야 하므로 실수축에는 닿지 못합니다. (5)의 부등식은 옆으로 움직이는 일이 거리를 줄여 주지 않는다고 말합니다.

거리의 식을 $\cosh$로 적으면 계산하기 좋고, (2)처럼 반으로 나눈 거리의 $\tanh$로 적으면 뜻이 보입니다. $w$를 원판의 중심으로 보내는 케일리 변환을 쓰면 $z$는 중심에서 $\tanh(d/2)$만큼 떨어진 점으로 갑니다. 삼각부등식은 원판의 유사쌍곡거리가 만족하는 부등식을 이 $\tanh$의 덧셈 공식으로 읽은 것입니다.

왜 하필 이 식인가에는 길이로 답할 수 있습니다. 높이가 $y$인 곳에서 보통 길이를 $y$로 나누어 재면, 두 점을 잇는 곡선의 길이 가운데 가장 작은 것이 바로 이 수입니다.

## 성질의 증명

:::proof
$y = \operatorname{Im} z$, $y' = \operatorname{Im} w$로 두면 $0 < y$, $0 < y'$이다. "역쌍곡 (6)"처럼 쓴 것은 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 번호이다. 실수의 계산과 순서는 [[order-properties-of-reals|실수의 순서 성질]]과 [[power-of-a-real-number]]에 의한다.

**1의 증명.** 역쌍곡 (2)에 의해 $0 \le d$이고 $\cosh d$는 정의의 괄호 안의 수이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
|z - w|^2 &= |z|^2 + |w|^2 \\
&\quad - 2\operatorname{Re} z\operatorname{Re} w - 2yy'
\end{aligned}
$$
이므로, 이것에 $2yy'$을 더하고 $2yy'$으로 나누면 둘째 꼴이다. $w = ia$이면 $\operatorname{Re} w = 0$, $|w| = a = \operatorname{Im} w$이므로 마지막 식이 나온다.

**2의 증명.** 켤레 $\overline{w}$의 실수부는 $\operatorname{Re} w$, 허수부는 $-y'$이므로([[complex-conjugate]]의 (1)) [[modulus-of-complex-number]]의 (1)에 의해
$$
\begin{aligned}
&|z - \overline{w}|^2 - |z - w|^2 \\
&\quad = (y + y')^2 - (y - y')^2 = 4yy'
\end{aligned}
$$
이다. 역쌍곡 (6)과 (1)에 의해
$$
\begin{aligned}
\Bigl(\sinh\frac{d}{2}\Bigr)^2 &= \frac{\cosh d - 1}{2} \\
&= \frac{|z - w|^2}{4yy'}, \\
\Bigl(\cosh\frac{d}{2}\Bigr)^2 &= \frac{\cosh d + 1}{2} \\
&= \frac{|z - w|^2 + 4yy'}{4yy'} \\
&= \frac{|z - \overline{w}|^2}{4yy'}
\end{aligned}
$$
이다. $0 \le d$이므로 $0 \le \sinh(d/2)$이고 $0 < \cosh(d/2)$이다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)). 제곱근을 취하면 앞의 두 식이고([[square-root-exists]]의 (1)), 나누면 셋째 식이다. 셋째 식의 값을 $t$라 하면 $|t| < 1$이고 역쌍곡 (4)에 의해 $d = 2\operatorname{artanh} t = \ln\bigl((1 + t)/(1 - t)\bigr)$이다. 분자와 분모에 $|z - \overline{w}| > 0$을 곱하면 마지막 식이다.

**3의 증명.** $u = \operatorname{Cay}_p(z)$, $v = \operatorname{Cay}_p(w)$는 $\mathbb{D}$의 점이다([[cayley-transform|케일리 변환]]의 (1)). 통분해서 전개하면
$$
\begin{aligned}
u - v &= \frac{(p - \overline{p})(z - w)}{(z - \overline{p})(w - \overline{p})}, \\
1 - \overline{v}u &= -\frac{(p - \overline{p})(z - \overline{w})}{(z - \overline{p})(\overline{w} - p)}
\end{aligned}
$$
이다. $|\overline{w} - p| = |w - \overline{p}|$이므로 두 분모의 절댓값은 같다. 따라서
$$
\rho_{\mathbb{D}}(u, v) = \frac{|u - v|}{|1 - \overline{v}u|} = \frac{|z - w|}{|z - \overline{w}|}
$$
이고, (2)에 의해 이것은 $\tanh(d/2)$이다.

**4의 증명.** (1)에 의해 $0 \le d$이다. $d = 0$인 것은 정확히 $\cosh d = 1$일 때이고([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)) 그것은 정확히 $|z - w| = 0$, 곧 $z = w$일 때이다. 정의의 식은 $z$와 $w$를 맞바꾸어도 같으므로 대칭이다. 삼각부등식을 보이자. $q \in \mathfrak{H}$이고 $d_1 = d_{\mathfrak{H}}(z, q)$, $d_2 = d_{\mathfrak{H}}(q, w)$라 하자. (3)을 $p = i$로 써서 세 점을 $\operatorname{Cay}_i$로 옮기고 [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 (4)의 (iii)을 쓰면, $s = \tanh(d_1/2)$, $t = \tanh(d_2/2)$에 대하여
$$
\begin{aligned}
\tanh\frac{d}{2} &\le \frac{s + t}{1 + st} \\
&= \tanh\frac{d_1 + d_2}{2}
\end{aligned}
$$
이다. 등식은 역쌍곡 (7)이다. $\tanh$는 순증가이므로(역쌍곡 (3)) $d \le d_1 + d_2$이다.

**5의 증명.** $k = \ln(y'/y)$로 두자. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(-k) = y/y'$이므로
$$
\cosh k = \frac{1}{2}\Bigl(\frac{y'}{y} + \frac{y}{y'}\Bigr) = \frac{y^2 + y'^2}{2yy'}
$$
이다. $|z - w|^2 = (\operatorname{Re} z - \operatorname{Re} w)^2 + (y - y')^2$을 (1)에 넣으면
$$
\cosh d = \cosh k + \frac{(\operatorname{Re} z - \operatorname{Re} w)^2}{2yy'}
$$
이다. 따라서 $\cosh k \le \cosh d$이고 등호는 정확히 $\operatorname{Re} z = \operatorname{Re} w$일 때 성립한다. $0 \le d$이므로 역쌍곡 (1)에 의해 $|k| \le d$이고 등호의 조건도 같다. $z = x + ia$, $w = x + ib$를 넣으면 마지막 식이다.

**6의 증명.** $\operatorname{Im}(z + b) = y$이고 $|z - (z + b)| = |b|$이므로 (2)에 의해 $\sinh(d/2) = |b|/(2y)$이다. 역쌍곡 (5)에 의해 $d/2 = \operatorname{arsinh}\bigl(|b|/(2y)\bigr)$이다.

**7의 증명.** (1)에 의해 $|z - w|^2 = 2yy'(\cosh d - 1)$이고, 쌍곡코사인의 정의와 $\exp(d)\exp(-d) = 1$에 의해
$$
\begin{aligned}
&2\exp(d)(\cosh d - 1) \\
&\quad = (\exp(d) - 1)^2, \\
&2\exp(-d)(\cosh d - 1) \\
&\quad = (1 - \exp(-d))^2
\end{aligned}
$$
이다. (5)에 의해 $-d \le \ln(y'/y) \le d$이고 $\exp$는 순증가이므로 $y\exp(-d) \le y' \le y\exp(d)$이다. $0 \le \cosh d - 1$이므로
$$
\begin{aligned}
y^2(1 - \exp(-d))^2 &\le |z - w|^2 \\
&\le y^2(\exp(d) - 1)^2
\end{aligned}
$$
이고, 괄호 안은 $0$ 이상이므로 제곱근을 취하면 진술의 부등식이다.
:::

## 예시와 반례

:::example[허수부가 3 인 점과 1 인 점]
$z = 2 + 3i$, $w = i$이면 $|z - w|^2 = 4 + 4 = 8$이고 $2\operatorname{Im} z\operatorname{Im} w = 6$이므로 $\cosh d_{\mathfrak{H}}(z, w) = 1 + \tfrac{8}{6} = \tfrac{7}{3}$입니다. 따라서 거리는 $\operatorname{arcosh}\tfrac{7}{3} = \ln\tfrac{7 + 2\sqrt{10}}{3}$이고 약 $1.4910$입니다. (5)의 아래 어림은 $\ln 3 \approx 1.0986$이고, 실수부가 다르므로 등호가 아닙니다.
:::

:::example[같은 유클리드 거리와 다른 쌍곡 거리]
$i$와 $1 + i$의 유클리드 거리도, $\tfrac{1}{10}i$와 $1 + \tfrac{1}{10}i$의 유클리드 거리도 $1$입니다. (6)에 의해 앞의 쌍곡 거리는 $2\operatorname{arsinh}\tfrac{1}{2} \approx 0.9624$이고 뒤의 것은 $2\operatorname{arsinh} 5 \approx 4.6249$입니다. 높이가 $\tfrac{1}{10}$이 되었는데 거리가 열 배가 되지는 않습니다. 앞의 두 점을 $\tfrac{1}{10}$로 줄인 $\tfrac{1}{10}i$와 $\tfrac{1}{10} + \tfrac{1}{10}i$의 거리는 앞의 것과 같습니다.
:::

:::counterexample[세 점 i, 1 + i, 2 + i 의 거리는 더해지지 않는다]
$d_{\mathfrak{H}}(i, 1 + i) + d_{\mathfrak{H}}(1 + i, 2 + i) = 4\operatorname{arsinh}\tfrac{1}{2} \approx 1.9248$이고 $d_{\mathfrak{H}}(i, 2 + i) = 2\operatorname{arsinh} 1 \approx 1.7627$입니다. 유클리드 평면에서는 세 점이 한 선분 위에 차례로 있어 두 거리의 합이 전체와 같지만, 쌍곡 거리로는 가운데 점을 거치는 것이 더 멉니다. 실수축과 나란한 선분은 이 거리의 지름길이 아닙니다.
:::

## 확인 질문

:::check[$d_{\mathfrak{H}}(3i, 12i)$는 $d_{\mathfrak{H}}(i, 4i)$와 같은가?]
같습니다. (5)에 의해 둘 다 $\ln 4$입니다. 비 $12/3$과 $4/1$이 같기 때문입니다.
:::

:::check[점 $z$를 한 점 $w$에 고정된 쌍곡 거리 이하로 두면 $\operatorname{Im} z$는 얼마나 작아질 수 있는가?]
거리가 $r$ 이하이면 (5)에 의해 $\operatorname{Im} z \ge \operatorname{Im} w\exp(-r)$이고, $z = \operatorname{Re} w + i\operatorname{Im} w\exp(-r)$에서 이 값이 됩니다. 그래서 허수부는 어떤 양수보다 작아지지 않습니다.
:::
