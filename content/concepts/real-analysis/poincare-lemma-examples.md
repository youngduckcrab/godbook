---
title: 푸앵카레 보조정리의 예
title_en: Examples for the Poincaré Lemma
aliases: [푸앵카레 보조정리의 예, 선분 적분으로 퍼텐셜 구하기, examples for the Poincaré lemma]
kind: proposition
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "푸앵카레 보조정리의 공식으로 퍼텐셜을 구하는 예. ℝ² 의 (3x²y + y², x³ + 2xy) 는 퍼텐셜 x³y + xy² 를 갖는다. 일차 벡터장 (ax + by, b′x + cy) 는 b = b′ 일 때 정확히 회전이 없고 그때 퍼텐셜이 ½(ax² + 2bxy + cy²) 이며, b ≠ b′ 이면 어느 열린 공에서도 퍼텐셜이 없다. 원점을 뺀 평면 위의 지름 방향 벡터장 (x, y)/(x² + y²) 는 두 잘린 평면의 퍼텐셜의 차가 교집합의 두 반평면에서 모두 0 이라 붙고, 원점을 뺀 평면 전체에서 퍼텐셜을 갖는다."
requires: [real-number-arithmetic, real-function-space, standard-basis, standard-inner-product, open-ball, riemann-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, oriented-integral, change-of-variables, continuity-of-sum-and-product, continuity-of-maps-into-rn, partial-derivative, continuously-differentiable-map, vector-field-and-line-integral, properties-of-line-integrals, potential-of-a-vector-field, vortex-vector-field, curl-free-vector-field, gluing-potentials, star-shaped-open-set-in-rn, poincare-lemma, vortex-field-on-slit-planes]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Theorem 9.3.6 과 그 증명 (p.87), Example 9.3.7 (p.88); 9.3.3소절 Exercises, Exercise 9.3.1, Exercise 9.3.2 (p.89)"
    checked: original
    note: "(1)과 (2)의 계산은 출처 Theorem 9.3.6 의 증명이 쓰는 공식 f(x) = ∫₀¹ Σ ω_k((1 − t)p + tx)(x_k − p_k) dt 를 p = 0 에 쓴 것이다. 출처 Exercise 9.3.1 은 ℝ² 위에서 df = x e^{x² + y²} dx + y e^{x² + y²} dy 인 f 를 찾게 하고, Exercise 9.3.2 는 df = e^{xy} dx + ω₂ dy 가 되게 하는 ω₂ 를 찾게 한다. 두 연습문제는 주어진 일차 미분형식의 퍼텐셜을 구하는 문제로 (1)과 같은 종류이다. Exercise 9.3.1 의 형식은 x dx + y dy 에 x² + y² 의 함수를 곱한 꼴이고, (3)의 지름 방향 벡터장도 (x, y) 에 x² + y² 의 함수를 곱한 꼴이다. (3)과 맞세운 회오리 벡터장은 출처 Example 9.3.7 의 ω 이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 g_H(0, ±1) = ±κ 와 차 4κ, 예의 퍼텐셜과 출처 위치(Exercise 9.3.5, 9.3.10)를 표본 확인했다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(x_1, x_2)$, 벡터장, 선적분 $\int_\gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 연속미분가능한 벡터장과 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이며, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이다. 회오리 벡터장의 $P$, $Q$와 $U_0$은 [[vortex-vector-field|회오리 벡터장]]의 것이고, 잘린 평면 $H$, $H'$은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 것이며, 반평면 $A_+$, $A_-$는 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 (3)의 것이다.

1. (**다항식 벡터장**) $x \in \mathbb{R}^2$에서 $F(x) = (3x_1^2 x_2 + x_2^2,\ x_1^3 + 2x_1 x_2)$인 $F$는 $\mathbb{R}^2$ 위의 회전이 없는 벡터장이고, [[poincare-lemma|푸앵카레 보조정리]]의 (1)의 공식을 $p = (0, 0)$에 쓰면
   $$
   g(x) = x_1^3 x_2 + x_1 x_2^2
   $$
   이다. $F$의 퍼텐셜은 정확히 이 $g$에 상수를 더한 함수이다.
2. (**일차 벡터장**) $a$, $b$, $b'$, $c$가 실수이고 $x \in \mathbb{R}^2$에서 $F(x) = (ax_1 + bx_2,\ b'x_1 + cx_2)$라 하자.
   - (i) $F$는 $\mathbb{R}^2$ 위의 연속미분가능한 벡터장이고, $F$가 회전이 없는 것은 정확히 $b = b'$일 때이다.
   - (ii) $b = b'$이면 푸앵카레 보조정리의 (1)의 공식을 $p = (0, 0)$에 쓴 함수는
     $$
     \begin{aligned}
     g(x) = \tfrac12 (&ax_1^2 + 2bx_1x_2 \\
     &+ cx_2^2)
     \end{aligned}
     $$
     이고 $F$의 퍼텐셜이다.
   - (iii) $b \ne b'$이면 $\mathbb{R}^2$의 공집합이 아닌 어느 열린집합 $V$에서도 $F|_V$에는 퍼텐셜이 없다.
3. (**지름 방향 벡터장**) $z \in U_0$에서 $R(z) = (Q(z), -P(z))$, 곧 $R(x_1, x_2) = (x_1 (x_1^2 + x_2^2)^{-1},\ x_2 (x_1^2 + x_2^2)^{-1})$인 $R : U_0 \to \mathbb{R}^2$를 생각하자.
   - (i) $R$는 $U_0$ 위의 회전이 없는 벡터장이다.
   - (ii) $x \in H$에서 $g_H(x) = \int_{\sigma_{(1,0),x}} R$, $x \in H'$에서 $g_{H'}(x) = \int_{\sigma_{(-1,0),x}} R$로 두면 $g_H$와 $g_{H'}$은 각각 $R|_H$와 $R|_{H'}$의 퍼텐셜이고, $g_H(0, 1) = g_H(0, -1) = g_{H'}(0, 1) = g_{H'}(0, -1) = 0$이다.
   - (iii) 모든 $z \in H \cap H'$에서 $g_H(z) = g_{H'}(z)$이다. 따라서 [[gluing-potentials|퍼텐셜 붙이기]]의 (1)을 $c = 0$으로 쓴 함수는 $R$의 퍼텐셜이고, $R$는 $U_0$에서 퍼텐셜을 갖는다.
:::

:::english
Elements of $\mathbb{R}^2$, vector fields, line integrals, curl-free fields and potentials are those of the cited entries; $P$, $Q$, $U_0$ are those of the vortex field entry, the slit planes $H$, $H'$ those of the entry on star-shaped open sets, and the half-planes $A_\pm$ those of the entry on the vortex field on slit planes.

1. (**A polynomial field**) $F(x) = (3x_1^2x_2 + x_2^2,\ x_1^3 + 2x_1x_2)$ is curl-free on $\mathbb{R}^2$, the formula of the Poincaré lemma with $p = (0, 0)$ gives $g(x) = x_1^3x_2 + x_1x_2^2$, and the potentials of $F$ are exactly $g$ plus constants.
2. (**Linear fields**) For reals $a, b, b', c$ let $F(x) = (ax_1 + bx_2,\ b'x_1 + cx_2)$. (i) $F$ is continuously differentiable, and it is curl-free exactly when $b = b'$. (ii) If $b = b'$, the formula with $p = (0, 0)$ gives the potential $g(x) = \tfrac12(ax_1^2 + 2bx_1x_2 + cx_2^2)$. (iii) If $b \ne b'$, then $F|_V$ has no potential for any nonempty open $V \subseteq \mathbb{R}^2$.
3. (**The radial field**) Let $R(z) = (Q(z), -P(z)) = (x_1/(x_1^2 + x_2^2),\ x_2/(x_1^2 + x_2^2))$ on $U_0$. (i) $R$ is curl-free. (ii) With $g_H(x) = \int_{\sigma_{(1,0),x}} R$ on $H$ and $g_{H'}(x) = \int_{\sigma_{(-1,0),x}} R$ on $H'$, these are potentials of $R|_H$ and $R|_{H'}$, and all four values at $(0, \pm 1)$ are $0$. (iii) $g_H = g_{H'}$ on $H \cap H'$; hence gluing with $c = 0$ gives a potential of $R$ on $U_0$.
:::

## 직관

(1)과 (2)는 [[poincare-lemma|푸앵카레 보조정리]]의 공식을 그대로 계산하는 예입니다. 원점에서 $x$로 가는 선분을 따라 적분하면 $F(tx)$가 $t$의 다항식이 되어 적분이 바로 끝납니다. (2)의 일차 벡터장은 회전이 없다는 조건이 "계수의 표가 대각선에 대해 대칭"이라는 식 하나가 됩니다.

(3)은 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]과 같은 두 잘린 평면을 쓰지만 결과가 다릅니다. 회오리 벡터장에서는 두 퍼텐셜의 차가 위쪽과 아래쪽 반평면에서 서로 다른 상수였는데, 지름 방향 벡터장에서는 두 곳 모두 $0$입니다. 그래서 교집합이 연결이 아니어도 붙습니다. [[gluing-potentials|퍼텐셜 붙이기]]의 (2)의 "교집합이 연결 열린집합" 가정은 붙기 위한 충분조건이고, 필요조건은 아닙니다.

## 증명

:::idea
모두 정의와 공식을 대입한 계산입니다. 회전이 없다는 것은 편도함수 둘을 비교하면 되고, 퍼텐셜은 푸앵카레 보조정리의 공식을 적분합니다. (3)은 선분 네 개의 적분이 모두 홀함수의 적분이 되어 $0$입니다.
:::

:::proof
"회전 ($n$)", "퍼텐셜 ($n$)", "편도 ($n$)", "푸앵카레 ($n$)"은 차례로 [[curl-free-vector-field|회전이 없는 벡터장]], [[potential-of-a-vector-field|퍼텐셜]], [[partial-derivative|편도함수와 방향 미분계수]], [[poincare-lemma|푸앵카레 보조정리]]의 번호이다.

**1의 증명.** 편도 (5), (6)의 (i), (ii)에 의해 $F_1$, $F_2$의 편도함수는 모든 점에서 있고
$$
\begin{aligned}
\partial_1 F_1(x) &= 6x_1x_2, \\
\partial_2 F_1(x) &= 3x_1^2 + 2x_2, \\
\partial_1 F_2(x) &= 3x_1^2 + 2x_2, \\
\partial_2 F_2(x) &= 2x_1
\end{aligned}
$$
이다. 좌표 함수는 [[continuity-of-maps-into-rn]]의 (4)의 (i)에 의해 연속이므로, 좌표 함수와 상수의 합과 곱인 이 함수들은 그 (2)에 의해 연속이고, 회전 (1)에 의해 $F$는 연속미분가능한 벡터장이다. $\partial_2 F_1 = \partial_1 F_2$이므로 회전 (2)의 (iii)에 의해 $F$는 회전이 없다. [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)에 의해 $\mathbb{R}^2$는 $(0, 0)$에 대해 별 모양이다. $p = (0, 0)$이면 $(1 - t)p + tx = tx$이고 $x - p = x$이므로, [[standard-inner-product|표준내적]]의 정의에 의해
$$
\begin{aligned}
\langle F(tx), x \rangle &= (3t^3x_1^2x_2 + t^2x_2^2)x_1 \\
&\quad + (t^3x_1^3 + 2t^2x_1x_2)x_2 \\
&= 4t^3 x_1^3x_2 + 3t^2 x_1x_2^2
\end{aligned}
$$
이다. [[linearity-of-the-integral|적분의 선형성]]과 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_0^1 4t^3\,dt = 1$, $\int_0^1 3t^2\,dt = 1$이므로 푸앵카레 (1)의 $g$는 $g(x) = x_1^3x_2 + x_1x_2^2$이다. 마지막 문장은 푸앵카레 (3)이다.

**2의 증명.** (i) 편도 (5), (6)에 의해 $\partial_1 F_1 = a$, $\partial_2 F_1 = b$, $\partial_1 F_2 = b'$, $\partial_2 F_2 = c$인 상수함수이다. 상수함수는 연속이므로 회전 (1)에 의해 $F$는 연속미분가능한 벡터장이고, 회전 (2)의 (iii)에 의해 $F$가 회전이 없는 것은 정확히 모든 점에서 $b = b'$, 곧 $b = b'$일 때이다.

(ii) (1)의 증명과 같이 $p = (0, 0)$에서
$$
\begin{aligned}
\langle F(tx), x \rangle &= t(ax_1 + bx_2)x_1 \\
&\quad + t(bx_1 + cx_2)x_2 \\
&= t(ax_1^2 + 2bx_1x_2 + cx_2^2)
\end{aligned}
$$
이고 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_0^1 t\,dt = \tfrac12$이므로 푸앵카레 (1)의 $g$는 $\tfrac12 (ax_1^2 + 2bx_1x_2 + cx_2^2)$이며 $F$의 퍼텐셜이다.

(iii) $V$가 공집합이 아니면 $V$의 점 $x$에서 $\partial_2 F_1(x) = b \ne b' = \partial_1 F_2(x)$이므로 회전 (5)에 의해 $F|_V$에는 퍼텐셜이 없다.

**3의 증명.** (i) $R_1 = Q$이고 $R_2$는 $-P$이다. [[vortex-vector-field|회오리 벡터장]]의 (1)에 의해 $Q$와 $P$는 $U_0$에서 연속미분가능하고 그 편도함수는 그 (1)의 식이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 끝 문장에 의해 $\partial_k P$, $\partial_k Q$는 $U_0$에서 연속이다. 편도 (5)에 의해 $\partial_k(-P) = -\partial_k P$이고, 이것은 [[continuity-of-maps-into-rn]]의 (2)에 의해 연속이다. 그래서 회전 (1)에 의해 $R$는 $U_0$ 위의 연속미분가능한 벡터장이다. $r = x_1^2 + x_2^2$로 두면 회오리 벡터장의 (1)에 의해
$$
\begin{aligned}
\partial_2 R_1(x) &= \partial_2 Q(x) \\
&= -2x_1x_2\,(r^2)^{-1}, \\
\partial_1 R_2(x) &= -\partial_1 P(x) \\
&= -2x_1x_2\,(r^2)^{-1}
\end{aligned}
$$
이므로 회전 (2)의 (iii)에 의해 $R$는 회전이 없다.

(ii) 별 모양 열린집합의 (3)의 (ii), (iv)에 의해 $H$는 $(1, 0)$에 대해 별 모양인 열린집합이고, 그 (5)의 (i)에 의해 $H \subseteq U_0$이다. 회전 (4)의 (i)에 의해 $R|_H$는 $H$ 위의 회전이 없는 벡터장이므로, 푸앵카레 (1)에 의해 $x \in H$이면 $\sigma_{(1,0),x}$는 $H$ 안의 곡선이고 $x$에서의 값이 $\int_{\sigma_{(1,0),x}} R|_H$인 함수는 $R|_H$의 퍼텐셜이다. [[properties-of-line-integrals|선적분의 성질]]의 (2)의 (ii)에 의해 이 선적분은 $\int_{\sigma_{(1,0),x}} R$와 같으므로 그 함수는 $g_H$이다. $H'$과 $(-1, 0)$에 대해서도 같다.

네 값을 계산한다. $u$에서의 값이 $u(1 + u^2)^{-1}$인 함수 $\varphi : \mathbb{R} \to \mathbb{R}$는 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속이고 $\varphi(-u) = -\varphi(u)$이다. [[change-of-variables|치환적분]]의 (3)을 $m = -1$, $k = 0$, $[a, b] = [-1, 1]$로 쓰고 [[oriented-integral]]의 (1)을 쓰면
$$
\begin{aligned}
\int_{-1}^{1} \varphi &= \int_{-1}^{1} -\varphi(-u)\,du \\
&= \int_{1}^{-1} \varphi = -\int_{-1}^{1} \varphi
\end{aligned}
$$
이므로 $\int_{-1}^{1} \varphi = 0$이다.

$\varepsilon$, $\delta$가 각각 $1$이거나 $-1$이라 하고 $p = (\varepsilon, 0)$, $q = (0, \delta)$로 두자. $0 \le t \le 1$에서 점 $(1 - t)p + tq = (\varepsilon(1 - t), \delta t)$는 $H_\varepsilon \subseteq U_0$의 점이고, 그 점에서 $r = (1 - t)^2 + t^2 = \tfrac12 (1 + (2t - 1)^2)$이다. $q - p = (-\varepsilon, \delta)$이므로 표준내적의 정의와 $\varepsilon^2 = \delta^2 = 1$에 의해
$$
\begin{aligned}
&\langle R((1 - t)p + tq),\, q - p \rangle \\
&\quad = (-(1 - t) + t)\,r^{-1} \\
&\quad = (2t - 1)\,r^{-1} = 2\varphi(2t - 1)
\end{aligned}
$$
이다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (2)와 치환적분의 (3)($m = 2$, $k = -1$, $[a, b] = [0, 1]$)에 의해
$$
\begin{aligned}
\int_{\sigma_{p,q}} R &= \int_0^1 2\varphi(2t - 1)\,dt \\
&= \int_{-1}^{1} \varphi = 0
\end{aligned}
$$
이다. $\varepsilon = 1$이면 이것은 $g_H(q)$이고 $\varepsilon = -1$이면 $g_{H'}(q)$이다.

(iii) 회오리 벡터장과 잘린 평면의 (3)에 의해 $H \cap H' = A_+ \cup A_-$이고 $A_+$, $A_-$는 연결 열린집합이다. 퍼텐셜 (3)의 (ii)에 의해 $g_H|_{A_+}$와 $g_{H'}|_{A_+}$는 모두 $R|_{A_+}$의 퍼텐셜이므로, 퍼텐셜 (2)의 (ii)에 의해 모든 $z \in A_+$에서 $g_H(z) = g_{H'}(z) + c_+$인 실수 $c_+$가 있다. $z = (0, 1)$을 넣으면 (ii)에 의해 $c_+ = 0$이다. 같은 방법으로 $A_-$에서도 $z = (0, -1)$을 넣으면 상수가 $0$이다. 그래서 $H \cap H'$의 모든 점에서 $g_H = g_{H'}$이다. 별 모양 열린집합의 (5)의 (i)에 의해 $H \cup H' = U_0$이므로, 퍼텐셜 붙이기의 (1)을 $U_1 = H$, $U_2 = H'$, $g_1 = g_H$, $g_2 = g_{H'}$, $c = 0$에 쓰면 그 $G$가 $R$의 퍼텐셜이다. $\blacksquare$
:::

## 예시와 반례

:::counterexample[회오리 벡터장과 지름 방향 벡터장의 차이]
회오리 벡터장 $F = (P, Q)$와 (3)의 $R = (Q, -P)$는 성분을 바꾸고 부호 하나를 바꾼 것뿐이고, 둘 다 $U_0$ 위에서 회전이 없습니다. 그러나 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 (4)에 의해 $F$는 $H$와 $H'$의 퍼텐셜을 붙일 수 없고 [[vortex-vector-field|회오리 벡터장]]의 (4)에 의해 $U_0$에서 퍼텐셜이 없는데, $R$는 (3)에 의해 $U_0$에서 퍼텐셜을 갖습니다. 그래서 $U_0$에서 퍼텐셜이 있는지는 회전이 없다는 조건만으로 정해지지 않고, 벡터장마다 따져야 합니다.
:::

## 확인 질문

:::check[(2)에서 $a = 1$, $b = b' = 0$, $c = -1$이면 퍼텐셜은 무엇인가?]
$F(x) = (x_1, -x_2)$이고 $b = b'$이므로 (2)의 (ii)에 의해 $g(x) = \tfrac12 (x_1^2 - x_2^2)$가 퍼텐셜입니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 $\partial_1 g(x) = x_1$, $\partial_2 g(x) = -x_2$를 직접 확인할 수도 있습니다.
:::

:::check[(1)의 $F$의 퍼텐셜 가운데 $(1, 1)$에서 $0$인 것은 무엇인가?]
(1)의 $g$에 대해 $g(1, 1) = 1 + 1 = 2$이므로, [[poincare-lemma|푸앵카레 보조정리]]의 (3)에 의해 퍼텐셜은 $g + k$ 꼴이고 $k = -2$로 두면 됩니다. 곧 $x_1^3x_2 + x_1x_2^2 - 2$입니다.
:::
