---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.3소절 Exercises, 연습문제 9.3.5 (p.89)"
    note: "문제 'L 자 모양의 열린집합'에서 별 모양임을 보이고 기준점이 되는 점과 되지 않는 점을 가리는 것은, 출처 연습문제 9.3.5(음의 실수축을 뺀 평면이 star-shaped domain 임을 보이고 기준점이 되는 점을 모두 찾으라)와 같은 종류의 문제이다. 출처의 집합은 잘린 평면이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, Example 9.3.7 (p.88)"
    note: "문제 '회오리 벡터장과 마름모 꺾은선'에서 원점을 도는 닫힌 꺾은선의 적분이 0 이 아니어서 퍼텐셜이 없다고 결론 내리는 것은, 출처 Example 9.3.7(같은 일차 형식을 단위원을 따라 적분한 값 2π 가 0 이 아니므로 ℝ² ∖ {(0, 0)} 위의 f 가 없다)과 같은 발상이다. 출처는 단위원을 cos, sin 으로 매개화한다."
added: 2026-12-03
---

:::exercise[ℝ³ 에서 공식으로 구한 퍼텐셜]
$\mathbb{R}^3$ 위의 $F(x) = (x_2^2,\ 2x_1 x_2 + x_3,\ x_2 + 3x_3^2)$을 생각한다.

1. $F$가 $\mathbb{R}^3$ 위의 회전이 없는 벡터장임을 보여라.
2. [[poincare-lemma|푸앵카레 보조정리]]의 (1)의 공식을 기준점 $p = (0, 0, 0)$으로 써서 $F$의 퍼텐셜 $g$를 구하라.
3. $F$의 퍼텐셜 가운데 $(1, 1, 1)$에서의 값이 $0$인 것을 구하고, $\int_{\sigma_{(1,1,1),(2,0,1)}} F$를 구하라. 이 값을 정의대로 계산한 값과 맞춰 보라.
:::

:::solution
**1.** [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 모든 $x$에서
$$
\begin{gathered}
\partial_2 F_1 = 2x_2 = \partial_1 F_2, \\
\partial_3 F_1 = 0 = \partial_1 F_3, \\
\partial_3 F_2 = 1 = \partial_2 F_3
\end{gathered}
$$
이고, 아홉 편도함수 $\partial_1 F_1 = 0$, $\partial_2 F_2 = 2x_1$, $\partial_3 F_3 = 6x_3$ 등은 모두 좌표 함수의 상수배이거나 상수함수여서 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)의 (i)). [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)과 (2)의 (iv)에 의해 $F$는 회전이 없는 벡터장이다.

**2.** [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)에 의해 $\mathbb{R}^3$은 $p$에 대해 별 모양이다. $(1 - t)p + tx = tx$이므로
$$
\begin{aligned}
\langle F(tx), x \rangle
&= t^2 x_2^2\,x_1 \\
&\quad + (2t^2 x_1 x_2 + t x_3)\,x_2 \\
&\quad + (t x_2 + 3t^2 x_3^2)\,x_3 \\
&= 3t^2\,x_1 x_2^2 + 2t\,x_2 x_3 \\
&\quad + 3t^2\,x_3^3
\end{aligned}
$$
이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_0^1 3t^2\,dt = 1$, $\int_0^1 2t\,dt = 1$이므로
$$
g(x) = x_1 x_2^2 + x_2 x_3 + x_3^3
$$
이다. 실제로 $\partial_1 g(x) = x_2^2$, $\partial_2 g(x) = 2x_1 x_2 + x_3$, $\partial_3 g(x) = x_2 + 3x_3^2$이고 $g(p) = 0$이다.

**3.** [[poincare-lemma|푸앵카레 보조정리]]의 (3)에 의해 $F$의 퍼텐셜은 $g + c$ 꼴뿐이고, $g(1, 1, 1) = 3$이므로 $(1, 1, 1)$에서 $0$인 것은 $g(x) - 3$이다. [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (1)에 의해
$$
\begin{aligned}
\int_{\sigma_{(1,1,1),(2,0,1)}} F &= g(2, 0, 1) - g(1, 1, 1) \\
&= 1 - 3 = -2
\end{aligned}
$$
이다.

정의대로 계산하면 선분 위의 점은 $(1 + t,\ 1 - t,\ 1)$이고 $q - p = (1, -1, 0)$이므로, 피적분함수의 $t$에서의 값은
$$
\begin{aligned}
&(1 - t)^2 - \bigl(2(1 + t)(1 - t) + 1\bigr) \\
&\quad = 3t^2 - 2t - 2
\end{aligned}
$$
이다([[vector-field-and-line-integral|벡터장의 선적분]]의 (2)). 그 적분은 $1 - 1 - 2 = -2$이어서 같다.
:::

:::exercise[L 자 모양의 열린집합]
$\mathbb{R}^2$의 두 부분집합 $R_1 = \{x : 0 < x_1 < 3,\ 0 < x_2 < 1\}$, $R_2 = \{x : 0 < x_1 < 1,\ 0 < x_2 < 3\}$과 $L = R_1 \cup R_2$를 생각한다.

1. $R_1$, $R_2$, $L$이 $\mathbb{R}^2$의 열린집합이고 $R_1$, $R_2$가 볼록임을 보여라.
2. $q \in R_1 \cap R_2$이면 $L$이 $q$에 대해 별 모양임을 보여라.
3. $(2, \tfrac{1}{2}) \in L$은 $L$의 기준점이 아니고, $L$은 볼록이 아님을 보여라.
4. $L$ 위의 연속미분가능한 벡터장 $F$에 퍼텐셜이 있을 조건을 말하라.
:::

:::solution
**1.** $x \in R_1$이면 $r$을 네 양수 $x_1$, $3 - x_1$, $x_2$, $1 - x_2$ 가운데 가장 작은 것이라 하자. $y \in B(x, r)$이면 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $|y_k - x_k| < r$이므로 $0 < y_1 < 3$, $0 < y_2 < 1$이다. 그래서 $B(x, r) \subseteq R_1$이고, [[open-set-in-metric-space]]의 정의에 의해 $R_1$은 열린집합이다. $R_2$도 같다. $L$의 점은 $R_1$이나 $R_2$의 점이어서 그 안에 든 공이 $L$에도 들므로 $L$도 열린집합이다.

$x$, $y \in R_1$이고 $0 \le t \le 1$이면, $0 < x_1 < 3$과 $0 < y_1 < 3$에 $1 - t \ge 0$, $t \ge 0$을 곱해 더하면 $0 \le (1 - t)x_1 + ty_1 \le 3$이고, $1 - t$와 $t$ 가운데 하나는 양수이므로 두 부등식은 등호 없이 성립한다. 둘째 좌표도 같다. 그래서 $R_1$은 [[convex-set|볼록집합]]이고 $R_2$도 같다.

**2.** $x \in L$이라 하자. $x \in R_1$이면 $q$, $x \in R_1$이고 $R_1$이 볼록이므로 $0 \le t \le 1$에서 $(1 - t)q + tx \in R_1 \subseteq L$이다. $x \in R_2$여도 같다. [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 정의에 의해 $L$은 $q$에 대해 별 모양이다. 예컨대 $q = (\tfrac{1}{2}, \tfrac{1}{2})$이다.

**3.** $x = (\tfrac{1}{2}, \tfrac{5}{2}) \in R_2 \subseteq L$이라 하자. $t = \tfrac{1}{4}$에서
$$
\tfrac{3}{4}\bigl(2, \tfrac{1}{2}\bigr) + \tfrac{1}{4}\bigl(\tfrac{1}{2}, \tfrac{5}{2}\bigr) = \bigl(\tfrac{13}{8}, 1\bigr)
$$
이고, 이 점은 둘째 좌표가 $1$이어서 $R_1$에 들지 않고 첫째 좌표가 $\tfrac{13}{8} \ge 1$이어서 $R_2$에 들지 않는다. 따라서 $(2, \tfrac{1}{2})$은 $L$의 기준점이 아니고, $L$의 두 점 $(2, \tfrac{1}{2})$, $x$를 잇는 선분이 $L$에 들지 않으므로 $L$은 볼록이 아니다.

**4.** 2에 의해 $L$은 별 모양 열린집합이다. [[poincare-lemma|푸앵카레 보조정리]]의 (2)에 의해 $F$에 퍼텐셜이 있는 것은 정확히 $F$가 회전이 없을 때, 곧 [[curl-free-vector-field|회전이 없는 벡터장]]의 (2)의 (iii)에 의해 $L$의 모든 점에서 $\partial_2 F_1 = \partial_1 F_2$일 때이다. $L$이 볼록이 아니어도 이 판정을 쓸 수 있다.
:::

:::exercise[기준점 전체의 집합]
$U$가 $\mathbb{R}^n$의 별 모양 열린집합이고 $B$가 $U$의 기준점 전체의 집합이라 하자.

1. $B$가 [[convex-set|볼록집합]]임을 보여라.
2. 잘린 평면 $H$의 기준점 전체의 집합으로 1을 확인하라.
:::

:::solution
**1.** $p$, $q \in B$이고 $0 \le s \le 1$이며 $w = (1 - s)p + sq$라 하자. $w \in B$, 곧 모든 $x \in U$와 $0 \le t \le 1$에서 $(1 - t)w + tx \in U$임을 보이면 된다.

$\lambda = (1 - t)s + t$로 두면 $0 \le t \le \lambda \le 1$이다($(1 - t)s \ge 0$이고 $(1 - t)s \le 1 - t$). 그리고
$$
\begin{aligned}
(1 - t)w + tx &= (1 - t)(1 - s)p \\
&\quad + (1 - t)s\,q + t\,x
\end{aligned}
$$
이고 $(1 - t)(1 - s) = 1 - \lambda$이다.

$\lambda = 0$이면 $t = 0$이고 $s = 0$이어서 이 점은 $p$이며, 별 모양의 정의에서 $p \in U$이다.

$\lambda > 0$이면 $\mu = t\lambda^{-1}$로 두자. $0 \le \mu \le 1$이고 $(1 - \mu)\lambda = (1 - t)s$이므로 $z = (1 - \mu)q + \mu x$에 대하여
$$
(1 - t)w + tx = (1 - \lambda)p + \lambda z
$$
이다. $q$가 기준점이고 $x \in U$이므로 $z \in U$이다. $p$가 기준점이고 $z \in U$이므로 $(1 - \lambda)p + \lambda z \in U$이다.

따라서 $w \in B$이고 $B$는 볼록이다.

**2.** [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 (iii)에 의해 $H$의 기준점 전체의 집합은 $\{(a, 0) : a > 0\}$이다. $a$, $b > 0$이고 $0 \le s \le 1$이면 $(1 - s)(a, 0) + s(b, 0) = ((1 - s)a + sb,\ 0)$이고 $(1 - s)a + sb > 0$이므로, 이 집합은 1이 말하는 대로 볼록이다.
:::

:::exercise[회오리 벡터장과 마름모 꺾은선]
$F$를 $U_0$ 위의 [[vortex-vector-field|회오리 벡터장]], $\kappa$, $g_H$, $g_{H'}$을 [[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 것이라 하자. $(0, 1)$, $(2, 0)$, $(0, -1)$을 차례로 잇는 꺾은선을 $\Lambda_1$, $(0, -1)$, $(-2, 0)$, $(0, 1)$을 차례로 잇는 꺾은선을 $\Lambda_2$라 한다.

1. $\Lambda_1$이 $H$ 안의 꺾은선임을 보이고 $\int_{\Lambda_1} F$를 구하라.
2. $\Lambda_2$가 $H'$ 안의 꺾은선임을 보이고 $\int_{\Lambda_2} F$를 구하라.
3. $\Lambda_1$과 $\Lambda_2$를 이은 닫힌 꺾은선 $\Lambda$를 따른 $\int_\Lambda F$를 구하고, $\Lambda$의 상을 포함하는 모든 열린집합 $V \subseteq U_0$에서 $F|_V$에 퍼텐셜이 없음을 보여라.
:::

:::solution
**1.** 첫 선분 위의 점은 $(1 - t)(0, 1) + t(2, 0) = (2t,\ 1 - t)$이다. $t < 1$이면 둘째 좌표가 $0$이 아니고, $t = 1$이면 점 $(2, 0)$의 첫째 좌표가 양수이다. 둘째 선분 위의 점은 $(2 - 2t,\ -t)$이고, $t > 0$이면 둘째 좌표가 $0$이 아니며 $t = 0$이면 점은 $(2, 0)$이다. [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 (i)에 의해 두 선분은 $H$ 안에 있고, $\Lambda_1$은 $(0, 1)$에서 $(0, -1)$로 가는 $H$ 안의 꺾은선이다.

[[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 (2)에 의해 $g_H$는 $F|_H$의 퍼텐셜이므로, [[properties-of-line-integrals|선적분의 성질]]의 (2)의 (iii)과 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)에 의해
$$
\begin{aligned}
\int_{\Lambda_1} F &= g_H(0, -1) - g_H(0, 1) \\
&= -\kappa - \kappa = -2\kappa
\end{aligned}
$$
이다.

**2.** 첫 선분 위의 점은 $(-2t,\ -1 + t)$, 둘째 선분 위의 점은 $(-2 + 2t,\ t)$이고, 1과 같이 둘째 좌표가 $0$인 점은 $(-2, 0)$뿐이며 그 첫째 좌표는 음수이다. 같은 (3)의 (i)을 $\varepsilon = -1$로 쓰면 $\Lambda_2$는 $(0, -1)$에서 $(0, 1)$로 가는 $H'$ 안의 꺾은선이다. 같은 논법으로
$$
\begin{aligned}
\int_{\Lambda_2} F &= g_{H'}(0, 1) - g_{H'}(0, -1) \\
&= -\kappa - \kappa = -2\kappa
\end{aligned}
$$
이다.

**3.** [[chain-of-curves|곡선열]]의 (5)의 (iii)에 의해 $\Lambda$는 $(0, 1)$, $(2, 0)$, $(0, -1)$, $(-2, 0)$, $(0, 1)$을 차례로 잇는 꺾은선이고, 시작점과 끝점이 같으므로 닫힌 꺾은선이다. 그 상은 두 상의 합집합이어서 $H \cup H' = U_0$의 부분집합이다([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (5)의 (i)). [[properties-of-line-integrals|선적분의 성질]]의 (4)의 (ii)에 의해
$$
\int_\Lambda F = -2\kappa + (-2\kappa) = -4\kappa
$$
이고, $1 \le \kappa$이므로 $0$이 아니다. $V \subseteq U_0$이 $\Lambda$의 상을 포함하는 열린집합이면 $\Lambda$는 $V$ 안의 닫힌 곡선열이므로 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (ii)에 의해 $F|_V$에는 퍼텐셜이 없다. $\Lambda$는 원점을 $\Sigma_a$와 반대 방향으로 돌고, 값의 부호도 $\int_{\Sigma_a} F = 4\kappa$와 반대이다.
:::

:::exercise[원점을 뺀 평면 위의 회전이 없는 벡터장]
$G$가 $U_0$ 위의 회전이 없는 벡터장이라 하자. [[vortex-vector-field|회오리 벡터장]]을 이 문제에서는 $W$로 쓰고, $\Sigma_1$은 그 항목의 (3)의 것, $H$, $H'$, $A_+$, $A_-$, $\kappa$는 [[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 것이라 하자.

1. $G$에 퍼텐셜이 있는 것은 정확히 $\int_{\Sigma_1} G = 0$일 때임을 보여라.
2. $c = \int_{\Sigma_1} G$로 두면, $x$에서의 값이 $G(x) - \tfrac{c}{4\kappa}W(x)$인 벡터장에 퍼텐셜이 있음을 보여라.
:::

:::solution
**1.** $G$에 퍼텐셜이 있으면 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (4)에 의해 $U_0$ 안의 닫힌 곡선열 $\Sigma_1$을 따른 선적분은 $0$이다.

거꾸로 $\int_{\Sigma_1} G = 0$이라 하자. [[curl-free-vector-field|회전이 없는 벡터장]]의 (4)의 (i)에 의해 $G|_H$, $G|_{H'}$은 회전이 없고, [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 (iv)에 의해 $H$, $H'$은 별 모양 열린집합이므로, [[poincare-lemma|푸앵카레 보조정리]]의 (2)에 의해 $G|_H$의 퍼텐셜 $h$와 $G|_{H'}$의 퍼텐셜 $h'$이 있다.

*두 상수.* [[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 (3)에 의해 $A_+$는 연결 열린집합이고 $H \cap H' = A_+ \cup A_-$이다. [[potential-of-a-vector-field|퍼텐셜]]의 (3)의 (ii)에 의해 $h|_{A_+}$와 $h'|_{A_+}$은 둘 다 $G|_{A_+}$의 퍼텐셜이므로, 같은 항목의 (2)의 (ii)에 의해 모든 $z \in A_+$에서 $h(z) = h'(z) + c_+$인 실수 $c_+$가 있다. 같은 논법으로 모든 $z \in A_-$에서 $h(z) = h'(z) + c_-$인 실수 $c_-$가 있다.

*$\Sigma_1$을 둘로 나누기.* [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (5)에 의해 $\Sigma_1$의 첫째 선분을 $(0, -1)$에서, 셋째 선분을 $(0, 1)$에서 나누면
$$
\int_{\Sigma_1} G = \int_{\Delta} G + \int_{\Delta'} G
$$
이다. 여기서 $\Delta$는 $(0, -1)$, $(1, -1)$, $(1, 1)$, $(0, 1)$을 차례로 잇는 꺾은선이고 $\Delta'$은 $(0, 1)$, $(-1, 1)$, $(-1, -1)$, $(0, -1)$을 차례로 잇는 꺾은선이며, 등식은 여섯 선분의 선적분을 순서를 바꿔 더한 것이다([[properties-of-line-integrals|선적분의 성질]]의 (4)). $\Delta$의 점은 둘째 좌표가 $0$이 아니거나 첫째 좌표가 $1$이므로 $H$ 안에 있고, $\Delta'$의 점은 둘째 좌표가 $0$이 아니거나 첫째 좌표가 $-1$이므로 $H'$ 안에 있다([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 (i)). $h$와 $h'$을 퍼텐셜로 갖는 $G|_H$, $G|_{H'}$에 [[properties-of-line-integrals|선적분의 성질]]의 (2)의 (iii)과 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)를 쓰면
$$
\begin{aligned}
\int_{\Sigma_1} G &= \bigl(h(0, 1) - h(0, -1)\bigr) \\
&\quad + \bigl(h'(0, -1) - h'(0, 1)\bigr) \\
&= c_+ - c_-
\end{aligned}
$$
이다. $(0, 1) \in A_+$, $(0, -1) \in A_-$이기 때문이다.

*붙이기.* 가정에 의해 $c_+ = c_-$이고, 이 수를 $c_0$이라 하면 $H \cap H'$의 모든 점에서 $h = h' + c_0$이다. $H \cup H' = U_0$이므로([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (5)의 (i)) [[gluing-potentials|퍼텐셜 붙이기]]의 (1)에 의해 $G$에 퍼텐셜이 있다.

**2.** [[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 (1)에 의해 $W$는 $U_0$ 위의 회전이 없는 벡터장이고, $1 \le \kappa$이므로 $\lambda = \tfrac{c}{4\kappa}$가 정해진다. [[curl-free-vector-field|회전이 없는 벡터장]]의 (6)에 의해 $G - \lambda W$는 회전이 없는 벡터장이다. 잘린 평면 위의 회오리 벡터장 항목의 첫 문단에 의해 $\int_{\Sigma_1} W = 4\kappa$이므로 [[properties-of-line-integrals|선적분의 성질]]의 (1)에 의해
$$
\int_{\Sigma_1} (G - \lambda W) = c - \lambda \cdot 4\kappa = 0
$$
이다. 1에 의해 $G - \lambda W$에 퍼텐셜이 있다. 곧 $U_0$ 위의 회전이 없는 벡터장은 회오리 벡터장의 상수배와 퍼텐셜이 있는 벡터장의 합이다.
:::

:::exercise[기준점이 아닌 점에서 쓴 공식]
$W$를 [[vortex-vector-field|회오리 벡터장]], $H$, $A_+$, $\kappa$, $g_H$를 [[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 것이라 하고, $p = (0, 1)$로 둔다.

1. $x = (-1, -1) \in H$에 대하여 $\sigma_{p,x}$가 $H$ 안의 곡선이 아님을 보여라. 따라서 [[poincare-lemma|푸앵카레 보조정리]]의 (1)의 식으로 $U = H$와 이 $p$에서 함수를 정할 수 없다.
2. $x \in A_+$에서 $g_+(x) = \int_{\sigma_{p,x}} W$로 정한 함수 $g_+$가 $W|_{A_+}$의 퍼텐셜이고, 모든 $x \in A_+$에서 $g_+(x) = g_H(x) - \kappa$임을 보여라.
:::

:::solution
**1.** $t = \tfrac{1}{2}$에서 $\sigma_{p,x}(\tfrac{1}{2}) = (-\tfrac{1}{2}, 0)$이고, 둘째 좌표가 $0$이며 첫째 좌표가 $0$ 이하이므로 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 (i)에 의해 이 점은 $H$에 들지 않는다. $x$는 둘째 좌표가 $0$이 아니므로 $H$에 든다. 그래서 $\sigma_{p,x}$는 $H$ 안의 곡선이 아니고, $\int_{\sigma_{p,x}} W|_H$는 정의되지 않는다. 같은 항목의 (3)의 (iii)이 말하는 대로 $p$는 $H$의 기준점이 아니다.

**2.** [[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 (3)에 의해 $A_+$는 볼록인 열린집합이므로 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)에 의해 $p \in A_+$에 대해 별 모양이다. 둘째 좌표가 양수인 점은 $H$에 들므로 $A_+ \subseteq H \subseteq U_0$이다. [[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 (1)과 [[curl-free-vector-field|회전이 없는 벡터장]]의 (4)의 (i)에 의해 $W|_{A_+}$는 회전이 없는 벡터장이다. [[poincare-lemma|푸앵카레 보조정리]]의 (1)에 의해 $g_+$는 $W|_{A_+}$의 퍼텐셜이고 $g_+(p) = 0$이다. 여기서 $\sigma_{p,x}$를 따른 $W|_{A_+}$의 선적분과 $W$의 선적분은 [[properties-of-line-integrals|선적분의 성질]]의 (2)의 (ii)에 의해 같다.

[[vortex-field-on-slit-planes|잘린 평면 위의 회오리 벡터장]]의 (2)와 [[potential-of-a-vector-field|퍼텐셜]]의 (3)의 (ii)에 의해 $g_H|_{A_+}$도 $W|_{A_+}$의 퍼텐셜이다. $A_+$는 연결 열린집합이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (2)의 (ii)에 의해 모든 $x \in A_+$에서 $g_+(x) = g_H(x) + c$인 실수 $c$가 있다. $x = p$를 넣으면 $0 = \kappa + c$이므로 $c = -\kappa$이다.

기준점이 아닌 $p$로는 1처럼 공식이 $H$ 전체에서 정해지지 않지만, $p$가 기준점이 되는 더 작은 별 모양 열린집합 $A_+$ 위에서는 퍼텐셜을 준다.
:::
