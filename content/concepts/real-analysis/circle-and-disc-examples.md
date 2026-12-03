---
title: 원과 원판의 예
title_en: Examples on Circles and Discs
aliases: [ln‖x‖ 의 원 위의 평균, 로그 함수의 원 위의 평균, examples on circles and discs]
kind: proposition
field: real-analysis
msc: ["31A05", "26B20"]
level: undergrad
summary: "원점을 뺀 평면 위의 함수 g(x) = ln‖x‖ 는 편도함수가 (Q, −P)(P, Q 는 회오리 벡터장의 성분)이고 조화함수이다. 원점을 피하는 원판에서는 평균값 성질에 의해 원 위의 평균이 중심의 값 ln‖p‖ 이지만, 원점이 중심인 원 위의 평균은 ln r 이어서 반지름에 따라 바뀐다. 그 원을 따른 −∂₂g dx + ∂₁g dy 의 적분은 회오리 벡터장의 적분 2π 이고, 원판 위의 그린 정리를 쓸 수 없다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, square-root-exists, real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, subspace-and-continuity, continuity-of-maps-into-rn, derivative, derivative-rules, chain-rule, natural-logarithm, laws-of-logarithm, riemann-integral, partial-derivative, continuously-differentiable-map, second-partial-derivatives, cosine-and-sine, periodicity-of-trigonometric-functions, line-integral-of-a-function, vector-field-and-line-integral, vortex-vector-field, circle-curve, vortex-field-on-circles, mean-value-property-of-harmonic-functions]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6.1소절 Exercises, Exercise 10.6.7 (p.133)"
    checked: original
    note: "출처 Exercise 10.6.7 은 f(x, y) = ln √(x² + y²) 에 대하여 a) f 가 정의된 곳에서 조화함수임을 보이고, b) (x, y) → 0 일 때 f 의 극한이 −∞ 임을 보이며, c) 원점이 중심이고 반지름이 r 인 원 C_r 로 (1/2πr)∫_{C_r} f ds 를 계산하고 r → 0 이면 어떻게 되는지 묻고, d) c) 에서 그린 정리를 쓸 수 없는 까닭을 묻는다. (1)은 a), (3)은 c) 의 계산과 그 값이 반지름에 따라 바뀐다는 것이고, (3)의 끝 문장은 −∞ 로의 극한 대신 '모든 M 에 δ 가 있다' 꼴로 쓴 것이다. (4)와 반례 '반지름에 따라 바뀌는 평균'은 d) 의 물음에 대한 이 항목의 답이다. (2)는 같은 함수에 원점을 피하는 원판에서 평균값 성질(출처 Example 10.6.6)을 쓴 것이다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 Definition and Basic Properties 절, source/sec_defharmonic.ptx:117–127; 6장 연습문제 logharmonic, source/exercises-chap6.ptx:51–73, 74–81, 110–153"
    checked: original
    note: "출처의 연습문제 logharmonic 은 u(x, y) = ln(x² + y²) 이 ℂ ∖ {0} 에서 조화함수임을 보이고, u 가 ℂ ∖ {0} 에서 정칙인 함수의 실수부가 아님을 보이게 한다. 출처 본문은 이 예를, 어떤 영역에서 조화함수이지만 그 영역에서 정칙함수의 실수부가 아닌 함수로 가리킨다. 이 항목의 g 는 그 u 의 2⁻¹ 배이다((1)). 출처의 연습문제 ex_ln_f_harmonic(exercises-chap6.ptx:74–81)은 G 에서 정칙이고 0 이 아닌 f 에 대해 ln|f(x, y)| 가 조화함수임을 보이게 하는데, f(z) = z 이면 이것은 ℂ ∖ {0} 위의 ln|z|, 곧 g 와 같은 함수이다. 출처의 극좌표 연습문제(exercises-chap6.ptx:110–153)는 r 에만 따르는 u(r, φ) 가 언제 조화함수인지 묻는데, g 는 r 에만 따르는 조화함수이다((1))."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Example 10.6.5 대조, ∫ln(5+4cos t) = 4π ln 2 를 mpmath로 재계산). 확인 질문의 직사각형을 항목 예와 겹치지 않게 바꿨다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이다. 회오리 벡터장 $F$, 그 성분 $P$, $Q$, 원점을 뺀 평면 $U_0$은 [[vortex-vector-field|회오리 벡터장]]의 것이고, 원 곡선 $c_{p,r}$와 그 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이다. 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 조화함수와 원 위의 평균 $m_{u,p}$는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 것이다. 자연로그 $\ln$과 $\mathbb{R}_{>0}$은 [[natural-logarithm|자연로그]]의 것이고, 함수의 선적분 $\int_\gamma f\,ds$는 [[line-integral-of-a-function|함수의 선적분]]의 것이며, 벡터장의 선적분과 표기 $\int_\gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다.

$x \in U_0$에서의 값이 $g(x) = \ln \lVert x \rVert$인 함수 $g : U_0 \to \mathbb{R}$를 생각한다($x \in U_0$이면 $\lVert x \rVert > 0$이다). 글자 $g$는 이 항목 안에서만 쓴다.

1. ($\ln \lVert x \rVert$는 조화함수) $U_0$의 모든 점 $x$에서 $g(x) = 2^{-1} \ln(x_1^2 + x_2^2)$이고,
   $$
   \begin{aligned}
   \partial_1 g(x) &= x_1\,(x_1^2 + x_2^2)^{-1} \\
   &= Q(x), \\
   \partial_2 g(x) &= x_2\,(x_1^2 + x_2^2)^{-1} \\
   &= -P(x)
   \end{aligned}
   $$
   이다. $g$는 $U_0$ 위의 조화함수이다.
2. (원점을 피하는 원판) $p \in \mathbb{R}^2$이고 $R$가 $0 < R < \lVert p \rVert$인 실수이면 $C(p, R) \subseteq U_0$이고, $0 \le r \le R$인 모든 실수 $r$에서
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_0^{2\pi} \ln \bigl\lVert (p_1 + r\cos t, \\
   &\qquad\quad p_2 + r\sin t) \bigr\rVert\,dt = \ln \lVert p \rVert
   \end{aligned}
   $$
   이다. 곧 $m_{g,p}(r) = g(p)$이다.
3. (원점이 중심인 원) $r$가 양수이면 중심이 $0_{\mathbb{R}^2}$이고 반지름이 $r$인 원은 $U_0$의 부분집합이고, $g$는 그 원 위에서 값이 $\ln r$인 상수이며
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_0^{2\pi} g(r\cos t, r\sin t)\,dt \\
   &\quad = \ln r, \\
   &\frac{1}{2\pi r} \int_{c_{0,r}} g\,ds = \ln r
   \end{aligned}
   $$
   이다. 따라서 $0 < r < r'$이면 반지름 $r$인 원 위의 평균은 반지름 $r'$인 원 위의 평균보다 작다. 또 모든 실수 $M$에 대하여 양수 $\delta$가 있어, $0 < r < \delta$이면 반지름 $r$인 원 위의 평균은 $M$보다 작다.
4. (원을 따른 $-\partial_2 g\,dx + \partial_1 g\,dy$) $U_0$ 위에서 $-\partial_2 g = P$, $\partial_1 g = Q$이므로, $p \in \mathbb{R}^2$이고 $r$가 양수일 때 중심이 $p$이고 반지름이 $r$인 원이 $U_0$의 부분집합이면
   $$
   \int_{c_{p,r}} -\partial_2 g\,dx + \partial_1 g\,dy = \int_{c_{p,r}} F
   $$
   이다. 이 값은 $r < \lVert p \rVert$이면 $0$이고, $\lVert p \rVert < r$이면 $2\pi$이다. 특히 원점이 중심인 원에서는 $2\pi$이다.
:::

:::english
$\mathbb{R}^2$ and its elements $(x_1, x_2)$ are those of the space of real-valued functions; $\mathbb{R}^2$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the Euclidean metric. $B(p, r)$ and $C(p, r)$ are the open and closed balls. The vortex vector field $F$, its components $P$, $Q$ and the punctured plane $U_0$ are as in the entry on the vortex vector field, and the circle curve $c_{p,r}$ and its extension $\tilde{c}_{p,r}$ are as in the entry on the circle curve. Partial derivatives $\partial_j g$ are as in their entry, and harmonic functions and the mean over circles $m_{u,p}$ are as in the entry on the mean value property of harmonic functions. The natural logarithm $\ln$ and $\mathbb{R}_{>0}$ are as in the entry on the natural logarithm, and line integrals of functions and of vector fields are as in their entries.

Consider the function $g : U_0 \to \mathbb{R}$ with value $g(x) = \ln \lVert x \rVert$ at $x \in U_0$ (if $x \in U_0$, then $\lVert x \rVert > 0$). The letter $g$ is used only in this entry.

1. ($\ln \lVert x \rVert$ is harmonic) At every point $x$ of $U_0$, $g(x) = 2^{-1} \ln(x_1^2 + x_2^2)$ and
   $$
   \begin{aligned}
   \partial_1 g(x) &= x_1\,(x_1^2 + x_2^2)^{-1} \\
   &= Q(x), \\
   \partial_2 g(x) &= x_2\,(x_1^2 + x_2^2)^{-1} \\
   &= -P(x).
   \end{aligned}
   $$
   The function $g$ is harmonic on $U_0$.
2. (Discs avoiding the origin) If $p \in \mathbb{R}^2$ and $0 < R < \lVert p \rVert$, then $C(p, R) \subseteq U_0$, and for every real $r$ with $0 \le r \le R$
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_0^{2\pi} \ln \bigl\lVert (p_1 + r\cos t, \\
   &\qquad\quad p_2 + r\sin t) \bigr\rVert\,dt = \ln \lVert p \rVert;
   \end{aligned}
   $$
   that is, $m_{g,p}(r) = g(p)$.
3. (Circles centered at the origin) If $r > 0$, the circle with center $0_{\mathbb{R}^2}$ and radius $r$ is a subset of $U_0$, $g$ is constant with value $\ln r$ on that circle, and
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_0^{2\pi} g(r\cos t, r\sin t)\,dt \\
   &\quad = \ln r, \\
   &\frac{1}{2\pi r} \int_{c_{0,r}} g\,ds = \ln r.
   \end{aligned}
   $$
   Hence if $0 < r < r'$, the mean over the circle of radius $r$ is smaller than the mean over the circle of radius $r'$. Moreover, for every real $M$ there is $\delta > 0$ such that the mean over the circle of radius $r$ is smaller than $M$ whenever $0 < r < \delta$.
4. (The integral of $-\partial_2 g\,dx + \partial_1 g\,dy$ along circles) Since $-\partial_2 g = P$ and $\partial_1 g = Q$ on $U_0$, if $p \in \mathbb{R}^2$, $r > 0$ and the circle with center $p$ and radius $r$ is a subset of $U_0$, then
   $$
   \int_{c_{p,r}} -\partial_2 g\,dx + \partial_1 g\,dy = \int_{c_{p,r}} F.
   $$
   This value is $0$ if $r < \lVert p \rVert$ and $2\pi$ if $\lVert p \rVert < r$. In particular it is $2\pi$ for circles centered at the origin.
:::

## 직관

$\ln \lVert x \rVert$는 원점에서의 거리에만 따르는 함수이고, 원점에서 멀어질수록 천천히 커집니다. 그 편도함수 $(x_1, x_2)/\lVert x \rVert^2$는 원점에서 바깥을 향하고 크기가 $1/\lVert x \rVert$이며, 이것을 시계 반대 방향으로 직각만큼 돌리면 회오리 벡터장입니다((1)). 그래서 원을 따라 바깥으로 흘러 나가는 양 $-\partial_2 g\,dx + \partial_1 g\,dy$의 적분은 회오리 벡터장의 적분과 같습니다((4)).

조화함수의 평균값 성질은 닫힌 원판 전체가 정의역 안에 있을 것을 요구합니다. 원점을 피하는 원판에서는 이 가정이 성립해 원 위의 평균이 중심의 값입니다((2)). 원점이 중심인 원에서는 원판 안에 $g$가 정의되지 않은 점이 있어서 평균값 성질을 쓸 수 없고, 실제로 원 위의 평균 $\ln r$는 반지름이 작아질수록 한없이 작아집니다((3)). 평균값 성질의 증명에서 평균의 도함수의 $2\pi r$배를 원판 위의 적분으로 바꾸던 그린 정리도 여기서는 쓸 수 없습니다. 원판 위의 피적분함수 $\partial_1 \partial_1 g + \partial_2 \partial_2 g$는 원점 밖에서 $0$이지만, 원을 따른 적분은 $2\pi$입니다((4)).

## 증명

:::idea
(1)은 한 변수 함수의 연쇄법칙으로 편도함수를 계산하고, 이계 편도함수와 라플라스 방정식은 회오리 벡터장의 (1), (2)에서 읽습니다. (2)는 평균값 성질을, (3)은 원 위에서 $g$가 상수라는 것을, (4)는 원을 도는 회오리 벡터장의 (5)를 씁니다.
:::

:::hint
$x \in U_0$와 $j = 1$을 고정하면 $t$에서의 값이 $2^{-1}\ln\bigl((x_1 + t)^2 + x_2^2\bigr)$인 함수의 $0$에서의 미분계수가 $\partial_1 g(x)$입니다.
:::

:::proof
**1의 증명.** $x \in U_0$이면 [[norm-in-inner-product-space|노름]]의 정의에 의해 $\lVert x \rVert = \sqrt{x_1^2 + x_2^2}$이고 $x \ne 0_{\mathbb{R}^2}$이므로 $x_1^2 + x_2^2 > 0$이다([[vortex-vector-field|회오리 벡터장]]의 (1)). [[laws-of-logarithm|로그의 법칙]]의 (4)에 의해 $g(x) = \ln \sqrt{x_1^2 + x_2^2} = 2^{-1}\ln(x_1^2 + x_2^2)$이다.

$x \in U_0$를 고정한다. 회오리 벡터장의 (1)에 의해 $U_0$은 열린집합이므로 $B(x, \rho) \subseteq U_0$인 양수 $\rho$가 있고, [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (i)에 의해 $-\rho < t < \rho$이면 $x + te_1 \in U_0$이다. 구간 $I = (-\rho, \rho)$([[interval]]) 위에서 $q(t) = (x_1 + t)^2 + x_2^2$로 정하면 $x + te_1 = (x_1 + t, x_2)$이므로 $q(t) > 0$이고, $t$에서의 $g(x + te_1)$은 $2^{-1}\ln(q(t))$이다. [[derivative|미분계수와 도함수]]의 (1)에 의해 $t$에서의 값이 $x_1 + t$인 함수는 미분가능하고 도함수가 $1$이며, 상수함수의 도함수는 $0$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4), (2)에 의해 $q$는 미분가능하고 $q'(0) = x_1 \cdot 1 + 1 \cdot x_1 + 0 = 2x_1$이다. [[natural-logarithm|자연로그]]의 (2)에 의해 $\ln$은 $\mathbb{R}_{>0}$에서 미분가능하고 $\ln'(y) = y^{-1}$이므로, [[chain-rule|연쇄법칙]]의 (1), (3)과 미분의 선형성과 곱·몫의 법칙의 (1)에 의해 $t$에서의 값이 $2^{-1}\ln(q(t))$인 함수는 $0$에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&2^{-1} \cdot q(0)^{-1} \cdot 2x_1 \\
&= x_1\,(x_1^2 + x_2^2)^{-1}
\end{aligned}
$$
이다. 편도함수의 정의에 의해 이것이 $\partial_1 g(x)$이고, 회오리 벡터장의 정의에 의해 $Q(x)$와 같다. $e_2$ 방향으로 같은 계산을 하면 $\partial_2 g(x) = x_2\,(x_1^2 + x_2^2)^{-1}$이고, 이것은 $-P(x) = x_2\,(x_1^2 + x_2^2)^{-1}$와 같다.

회오리 벡터장의 (1)에 의해 $P$와 $Q$는 $U_0$에서 연속미분가능하다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $P$, $Q$의 편도함수는 $U_0$의 모든 점에서 있고 연속이며, 같은 항목의 (3)에 의해 $P$와 $Q$는 연속이다. 그래서 $g$의 두 편도함수 $Q$, $-P$는 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)), 연속미분가능한 사상의 (1), (3)에 의해 $g$는 연속미분가능하고 연속이다. 편도함수와 방향 미분계수의 (5)에 의해 모든 $m$에서 $\partial_m \partial_1 g = \partial_m Q$, $\partial_m \partial_2 g = -\partial_m P$이고 이 네 함수는 연속이다. 따라서 $g$는 [[second-partial-derivatives|이계 편도함수]]의 뜻으로 두 번 연속미분가능하고, 회오리 벡터장의 (2)에 의해 $U_0$의 모든 점에서
$$
\begin{aligned}
&\partial_1 \partial_1 g + \partial_2 \partial_2 g \\
&= \partial_1 Q - \partial_2 P = 0
\end{aligned}
$$
이다. 곧 $g$는 $U_0$ 위의 조화함수이다.

**2의 증명.** $R < \lVert p \rVert$이므로 [[vortex-field-on-circles|원을 도는 회오리 벡터장]]의 (5)의 (i)에 의해 $C(p, R) \subseteq U_0$이다. (1)과 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (3)을 $U = U_0$, $u = g$에 쓰면 $0 \le r \le R$에서 $m_{g,p}(r) = g(p) = \ln \lVert p \rVert$이고, $m_{g,p}(r)$는 정의에 의해 진술의 왼쪽 적분이다.

**3의 증명.** 원을 도는 회오리 벡터장의 (1)에 의해 원은 $U_0$의 부분집합이다. 원 위의 점 $z$는 $\lVert z \rVert = \lVert z - 0_{\mathbb{R}^2} \rVert = r$이므로 $g(z) = \ln r$이다. $t$가 실수이면 [[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $\tilde{c}_{0,r}(t) = (r\cos t, r\sin t)$는 원 위에 있으므로, 피적분함수는 값이 $\ln r$인 상수함수이고 [[riemann-integral|리만 적분]]의 (5)에 의해 첫째 식의 왼쪽은 $(2\pi)^{-1} \cdot 2\pi \ln r = \ln r$이다. $g$는 (1)의 증명에서 본 대로 연속이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 원 위에서 연속이고, 원 곡선 (3)의 (ii)를 $S = U_0$, $f = g$에 쓰면
$$
\int_{c_{0,r}} g\,ds = \int_0^{2\pi} r \ln r\,dt = 2\pi r \ln r
$$
이다. 양변에 $(2\pi r)^{-1}$을 곱하면 둘째 식이다. [[natural-logarithm|자연로그]]의 (3)에 의해 $0 < r < r'$이면 $\ln r < \ln r'$이고, [[laws-of-logarithm|로그의 법칙]]의 (5)에 의해 모든 실수 $M$에 대하여 양수 $\delta$가 있어 $0 < r < \delta$이면 $\ln r < M$이다.

**4의 증명.** (1)에 의해 $U_0$의 모든 점에서 $-\partial_2 g = P$, $\partial_1 g = Q$이므로, 두 선적분은 같은 두 함수 $P$, $Q$로 정한 것이다. 원이 $U_0$의 부분집합이면 원 곡선의 (1)의 (iii)에 의해 $c_{p,r}$는 $U_0$ 안의 곡선이다. $r < \lVert p \rVert$이면 원을 도는 회오리 벡터장의 (5)의 (i)에 의해 그 값은 $0$이고, $\lVert p \rVert < r$이면 (5)의 (ii)에 의해 $2\pi$이다. 원점이 중심이면 $\lVert p \rVert = 0 < r$이다.
:::

## 예시와 반례

:::example[중심이 (2, 0) 이고 반지름이 1 인 원 위의 평균]
$p = (2, 0)$이면 $\lVert p \rVert = 2$이고, $R = 1$은 $0 < R < \lVert p \rVert$를 만족합니다. (2)를 $r = 1$에 쓰면 $\frac{1}{2\pi}\int_0^{2\pi} \ln \lVert (2 + \cos t, \sin t) \rVert\,dt = \ln 2$입니다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해
$$
\begin{aligned}
&(2 + \cos t)^2 + (\sin t)^2 \\
&= 4 + 4\cos t + 1 = 5 + 4\cos t
\end{aligned}
$$
이고 [[laws-of-logarithm|로그의 법칙]]의 (4)에 의해 $\ln \lVert (2 + \cos t, \sin t) \rVert = 2^{-1}\ln(5 + 4\cos t)$이므로, 양변에 $4\pi$를 곱하면
$$
\int_0^{2\pi} \ln(5 + 4\cos t)\,dt = 4\pi \ln 2
$$
입니다. 피적분함수의 원시함수를 찾지 않고 평균값 성질만으로 얻은 값입니다.
:::

:::counterexample[반지름에 따라 바뀌는 평균]
원점이 중심인 원에서 (3)에 의해 반지름이 $1$이면 평균은 $\ln 1 = 0$([[natural-logarithm|자연로그]]의 (1))이고, 반지름이 $2$이면 평균은 $\ln 2$이며 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln 2 > 0$입니다. 두 평균이 다르므로 원 위의 평균이 반지름에 따르지 않는다는 평균값 성질의 결론이 성립하지 않습니다. $g$는 $U_0$ 위의 조화함수이지만, 원점이 중심인 닫힌 원판은 원점을 원소로 가져 $U_0$의 부분집합이 아니므로 평균값 성질의 가정이 성립하지 않습니다.

그린 정리가 쓰이지 않는다는 것도 볼 수 있습니다. $U_0$에서 $\partial_1 \partial_1 g + \partial_2 \partial_2 g = 0$인데, (4)에 의해 원점이 중심인 원을 따른 $-\partial_2 g\,dx + \partial_1 g\,dy$의 적분은 $2\pi$로 $0$이 아닙니다. 원 위의 평균 $\ln r$의 도함수 $r^{-1}$에 $2\pi r$를 곱한 것도 $2\pi$입니다.
:::

## 확인 질문

:::check[중심이 (0, 3) 이고 반지름이 2 인 원 위에서 u(x) = 5 + x₁ + ln‖x‖ 의 평균은 무엇인가?]
$p = (0, 3)$이면 $\lVert p \rVert = 3$이고 $C(p, 2) \subseteq U_0$입니다(원을 도는 회오리 벡터장의 (5)의 (i)). $x$에서의 값이 $5 + x_1$인 함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (4)의 (ii)에 의해, $g$는 이 항목의 (1)에 의해 $U_0$ 위의 조화함수이므로, 평균값 성질의 (4)의 (i)에 의해 그 합 $u$는 $U_0$ 위의 조화함수이고, 평균값 성질의 (3)에 의해 평균은 $u(0, 3) = 5 + 0 + \ln 3$입니다.
:::

:::check[중심이 (1, 0) 이고 반지름이 1 인 원 위의 g 의 평균에 평균값 성질을 쓸 수 있는가?]
쓸 수 없습니다. $\lVert (1, 0) \rVert = 1$이어서 [[vortex-field-on-circles|원을 도는 회오리 벡터장]]의 (5)의 (iii)에 의해 원점이 그 원 위에 있고, $g$는 원점에서 정의되지 않습니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)의 $\cos\pi = -1$, $\sin\pi = 0$에 의해 $\tilde{c}_{(1,0),1}(\pi) = (0, 0)$이므로 피적분함수가 $t = \pi$에서 정해지지 않습니다.
:::
