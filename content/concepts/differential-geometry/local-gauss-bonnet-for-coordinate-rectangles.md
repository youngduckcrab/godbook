---
title: 좌표 직사각형의 가우스–보네 공식
title_en: Gauss–Bonnet Formula for Coordinate Rectangles
aliases: [국소 가우스–보네 정리(좌표 직사각형), 좌표 직사각형의 가우스–보네 정리, local Gauss-Bonnet theorem for coordinate rectangles, Gauss-Bonnet formula for a coordinate rectangle]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "세 번 연속미분가능한 직교 매개화 𝐱 의 좌표 직사각형 T 에서, 가우스 곡률에 넓이 요소 √(EG) 를 곱한 것의 T 위의 적분과, T 의 네 변을 시계 반대 방향으로 도는 네 좌표 곡선의 전체 측지 곡률의 합은 더해서 0 이다. 네 꼭짓점의 꺾인 각은 모두 π/2 이므로 이것은 ∫K dA + Σ(전체 측지 곡률) + Σ(꺾인 각) = 2π 의 꼴로도 쓸 수 있다. 증명은 직교 매개화의 가우스 곡률 공식, 두 순서의 반복 적분, 미적분의 기본정리이고 그린 정리를 쓰지 않는다."
requires: [real-function-space, interval, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, oriented-integral, fundamental-theorem-of-calculus-first-form, change-of-variables, partial-derivative, continuously-differentiable-map, k-times-continuously-differentiable, composition-of-continuous-functions, closed-box-in-rn, rn-identifications-and-concatenation, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, compact-space, extreme-value-theorem-for-compact-spaces, iterated-integrals-on-a-box, fubini-theorem-on-a-box, curves-and-mean-value-inequality, regular-curve, regular-reparametrization, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, first-fundamental-form, angle-and-orthogonal-parametrization, area-of-a-parametrized-surface, gauss-and-mean-curvature, gauss-curvature-of-orthogonal-parametrization, normal-and-geodesic-curvature, examples-of-curves-on-surfaces, geodesic-curvature-in-orthogonal-parametrization, total-geodesic-curvature]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, (†), p.82; Corollary 1.4, p.82; Example 2, pp.82–83; Theorem 1.6 (Local Gauss-Bonnet), p.83; Example 3, p.84; Exercises 3.1, 12, p.90; Exercises 3.2, 4(a), p.97"
    checked: original
    note: "출처의 Theorem 1.6 은 'R is a simply connected region with piecewise smooth boundary and lying in an orthogonal parametrization' 이고 C = ∂R 의 바깥각이 ε_j 이면 ∫_{∂R} κ_g ds + ∬_R K dA + Σε_j = 2π 라 한다. 출처의 증명은 경계가 매끄러울 때 단위 접벡터가 e₁ 에 대하여 도는 각 Δθ 가 2π 라는 것을 'it is not too surprising' 이라며 호프의 회전 정리로 설명하고, 꺾인 경우는 'the correction of the Hopf Umlaufsatz' 를 연습문제 1.3.13 에 맡긴다. 이 항목은 R 을 좌표 직사각형으로, 경계를 네 좌표 곡선으로 좁혔다. 그러면 네 변 위에서 단위 접벡터가 틀에 대하여 돌지 않고 바깥각이 모두 π/2 이므로 회전각을 셀 필요가 없다. 출처 p.82 의 식 (†)는 경계를 따라 φ₁₂ 를 적분해 그린 정리로 ∬(…)du dv 로 바꾸고 p.60 의 가우스 곡률 공식으로 ∬K dA 를 얻는다(부호는 출처 쪽의 약속으로 ∫φ₁₂ = −∬K dA). 이 항목의 (2)의 증명은 같은 계산을 그린 정리 대신 두 순서의 반복 적분과 미적분의 기본정리로 한다. 출처의 Corollary 1.4 는 이 계산으로 홀로노미가 ∬K dA 와 같다고 한다. 출처의 연습문제 3.2.4(a)는 상반평면 모형(E = G = 1/v², F = 0)에서 u = A, u = B, v = a, v = b 로 둘러싸인 영역, 곧 좌표 직사각형에서 Theorem 1.6 을 확인하게 하고, 연습문제 3.1.12 는 서로 직교하는 두 직선족으로 이중으로 선직된 곡면(연습문제 2.3.14)에서 그 직선 넷이 이루는 작은 사각형 둘레의 홀로노미를 보게 하고, 늘 직각으로 만나는 두 측지선족에서도 같은지 묻는다. 예 '구면의 좌표 직사각형'은 출처 p.84 의 Example 3(구면 좌표의 극모자에서 ∬K dA 를 경계의 측지 곡률로 구하고 넓이와 맞춰 보는 것)과 같은 계산을 좌표 직사각형에서 한다. 반례 '구면 좌표에서 북쪽 변을 북극으로 보내면'은 출처 pp.82–83 의 Example 2(위반구를 구면 좌표로 잡으면 Corollary 1.5 와 어긋나 보이고, 그 까닭이 구면 좌표가 북극에서 x_v = 0 이 되어 매개화가 아니라는 것)와 같은 발상이다."
  - ref: petrunin-curves-and-surfaces
    loc: "17 Gauss–Bonnet formula, A Formulation, 17.1 Theorem, p.140, gauss-bonnet.tex:11–17; 18 Semigeodesic charts, D Rotation of a vector field, 18.9 Lemma와 그 증명, p.156, polar-chart.tex:505–547; E Gauss–Bonnet formula: a formal proof, p.157, polar-chart.tex:550–604"
    checked: original
    note: "출처의 17.1 Theorem 은 매끄러운 곡면 위의 위상 원판 Δ 가 조각마다 매끄러운 곡선 ∂Δ 로 둘러싸이고 Δ 가 왼쪽에 있도록 방향을 주면 'Ψ(∂Δ) + ∬_Δ K = 2·π' 라 한다. 출처의 Ψ(∂Δ)(전체 측지 곡률)는 바깥각을 포함하므로, 이 항목의 (3)의 왼쪽에서 앞의 두 항을 뺀 나머지 Σ∠ 이 그 바깥각의 몫이다. 출처의 형식적 증명(18 E)은 반측지 차트에서 회전 rot 과 ∬K 의 관계(18.9 Lemma)를 그린 공식으로 보이는 길이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], $E_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 직교 매개화와 각 $\angle$은 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 좌표 직사각형과 넓이 $\operatorname{Area}$는 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (5)와 정의, 가우스 곡률 $K_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]], 전체 측지 곡률 $\operatorname{tgc}^{\mathbf{x}}[c]$는 [[total-geodesic-curvature|전체 측지 곡률]]의 것이다. "$S$ 위에서 리만 적분가능"과 $\int_S h(p)\,dp$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], 구간 위의 적분 $\int_a^b$는 [[riemann-integral|리만 적분]], 실함수의 편도함수와 함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합, $\mathbf{x} : U \to \mathbb{R}^3$은 $3$번 연속미분가능한 직교 매개화이다. $a_1 < b_1$, $a_2 < b_2$인 실수에 대하여
$$
\begin{aligned}
T = \{&p \in \mathbb{R}^2 : a_1 \le p_1 \le b_1, \\
&a_2 \le p_2 \le b_2\}
\end{aligned}
$$
가 $U$에 포함된다고 하자. 곧 $T$는 $\mathbf{x}$의 좌표 직사각형이다. $T$의 **네 변**을 다음 네 곡선이라 한다. $\beta_1$, $\beta_3$의 정의역은 $[a_1, b_1]$이고 $\beta_2$, $\beta_4$의 정의역은 $[a_2, b_2]$이다.
$$
\begin{aligned}
\beta_1(t) &= (t,\ a_2), \\
\beta_2(t) &= (b_1,\ t), \\
\beta_3(t) &= (a_1 + b_1 - t,\ b_2), \\
\beta_4(t) &= (a_1,\ a_2 + b_2 - t)
\end{aligned}
$$
네 곡선은 값이 모두 $T$에 있고, $\beta_1$, $\beta_2$, $\beta_3$, $\beta_4$의 순서로 $T$의 경계를 시계 반대 방향으로 한 바퀴 돈다. $p$에서의 값이 각각 $\partial_2 E_{\mathbf{x}}(p)/(2\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)})$, $\partial_1 G_{\mathbf{x}}(p)/(2\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)})$인 함수를 $P$, $Q : U \to \mathbb{R}$라 한다(두 글자는 이 항목 안에서만 쓴다).

1. (네 변의 전체 측지 곡률) 네 변은 $2$번 연속미분가능한 정칙 곡선이고 전체 측지 곡률이 정해지며
   $$
   \begin{aligned}
   \operatorname{tgc}^{\mathbf{x}}[\beta_1] &= -\int_{a_1}^{b_1} P((s, a_2))\,ds, \\
   \operatorname{tgc}^{\mathbf{x}}[\beta_2] &= \int_{a_2}^{b_2} Q((b_1, t))\,dt, \\
   \operatorname{tgc}^{\mathbf{x}}[\beta_3] &= \int_{a_1}^{b_1} P((s, b_2))\,ds, \\
   \operatorname{tgc}^{\mathbf{x}}[\beta_4] &= -\int_{a_2}^{b_2} Q((a_1, t))\,dt
   \end{aligned}
   $$
   이다. 이 번호에는 $\mathbf{x}$가 $2$번 연속미분가능한 직교 매개화이면 충분하다.
2. (가우스–보네 공식) $p$에서의 값이 $K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}$인 함수는 $T$ 위에서 연속이고 리만 적분가능하며
   $$
   \begin{aligned}
   &\int_T K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}\,dp \\
   &\quad + \sum_{m=1}^{4} \operatorname{tgc}^{\mathbf{x}}[\beta_m] = 0
   \end{aligned}
   $$
   이다. 직교 매개화이므로 $\sqrt{E_{\mathbf{x}}G_{\mathbf{x}}} = \sqrt{E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2}$이고, 첫 항은 가우스 곡률을 넓이 $\operatorname{Area}(\mathbf{x}; T)$를 정하는 넓이 요소로 적분한 것이다.
3. (꺾인 각을 넣은 꼴) $m \in \{1, 2, 3, 4\}$에 대하여 $\beta_m$의 끝점은 $\beta_{m+1}$의 시작점이다($\beta_5 = \beta_1$로 둔다). 그 점에서 $\mathbf{x} \circ \beta_m$의 끝 속도와 $\mathbf{x} \circ \beta_{m+1}$의 시작 속도가 이루는 각을 $\angle_m$이라 하면 $\angle_m = \pi/2$이고, 따라서
   $$
   \begin{aligned}
   &\int_T K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}\,dp \\
   &\quad + \sum_{m=1}^{4} \operatorname{tgc}^{\mathbf{x}}[\beta_m] \\
   &\quad + \sum_{m=1}^{4} \angle_m = 2\pi
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^3$ orthogonal parametrization and $T = [a_1, b_1] \times [a_2, b_2] \subseteq U$ a coordinate rectangle, whose boundary is traversed counterclockwise by the four coordinate curves $\beta_1(t) = (t, a_2)$, $\beta_2(t) = (b_1, t)$, $\beta_3(t) = (a_1 + b_1 - t, b_2)$, $\beta_4(t) = (a_1, a_2 + b_2 - t)$. Put $P = \partial_2 E/(2\sqrt{EG})$ and $Q = \partial_1 G/(2\sqrt{EG})$.

1. $\operatorname{tgc}[\beta_1] = -\int P(s, a_2)\,ds$, $\operatorname{tgc}[\beta_2] = \int Q(b_1, t)\,dt$, $\operatorname{tgc}[\beta_3] = \int P(s, b_2)\,ds$, $\operatorname{tgc}[\beta_4] = -\int Q(a_1, t)\,dt$ (this needs only $C^2$).
2. (Gauss–Bonnet) $\int_T K\sqrt{EG}\,dp + \sum_{m=1}^4 \operatorname{tgc}^{\mathbf{x}}[\beta_m] = 0$.
3. The four corner angles are all $\pi/2$, so $\int_T K\,dA + \sum \operatorname{tgc}[\beta_m] + \sum \angle_m = 2\pi$.
:::

## 직관

가우스 곡률에 넓이 요소를 곱한 $K\sqrt{EG}$는 [[gauss-curvature-of-orthogonal-parametrization|직교 매개화의 가우스 곡률]]의 (2)에 의해 두 함수의 편도함수의 합 $-\partial_2 P - \partial_1 Q$입니다. 미분의 합을 직사각형 위에서 적분하면, 한 변수씩 적분할 때 미적분의 기본정리로 경계의 값만 남습니다. 남은 경계의 값 $P$, $Q$에 변마다 부호를 붙인 것이 바로 네 좌표 곡선을 따라 접평면의 틀이 도는 빠르기, 곧 네 변의 측지 곡률에 속력을 곱한 것입니다. 그래서 안쪽에서 휜 양과 경계에서 휜 양이 서로 지웁니다.

$2\pi$는 경계를 한 바퀴 도는 동안 단위 접벡터가 돈 전체 각입니다. 일반적인 영역에서는 이 각이 $2\pi$라는 것이 회전 지수 정리 같은 깊은 사실이지만, 좌표 직사각형의 네 변 위에서는 단위 접벡터가 틀의 축을 따라가 틀에 대하여 돌지 않고, 네 꼭짓점에서 직각씩 꺾일 뿐이므로 $4 \cdot \pi/2 = 2\pi$가 그대로 보입니다.

## 증명

:::idea
(1)은 네 변이 좌표 곡선이므로 [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (1)의 (ii), (iii)에서 측지 곡률에 속력을 곱한 것이 $\mp P$, $\pm Q$이고, $\beta_3$, $\beta_4$는 일차 치환으로 적분 구간을 바로 놓는다. (2)는 $K\sqrt{EG} = -\partial_2 P - \partial_1 Q$를 $T$ 위에서 적분한다. $\partial_2 P$는 둘째 좌표를 안쪽으로, $\partial_1 Q$는 첫째 좌표를 안쪽으로 하는 반복 적분으로 바꾸고 안쪽 적분에 미적분의 기본정리를 쓰면 (1)의 네 적분의 합의 음수가 된다. (3)은 꼭짓점에서의 속도가 $\pm\partial_1 \mathbf{x}$, $\pm\partial_2 \mathbf{x}$의 꼴이고 직교 매개화라는 것이다.
:::

:::hint[힌트 1]
$\beta_3(t) = (\sigma t + \tau, v_0)$에서 $\sigma = -1$, $\tau = a_1 + b_1$, $v_0 = b_2$이다.
:::

:::hint[힌트 2]
$s$를 고정하면 $t$에서의 값이 $P((s, t))$인 함수 $[a_2, b_2] \to \mathbb{R}$의 도함수는 $t$에서의 값이 $\partial_2 P((s, t))$인 함수이다.
:::

:::proof
아래에서 $\mathbf{x}$를 고정하고 $E_{\mathbf{x}}$, $G_{\mathbf{x}}$, $K_{\mathbf{x}}$의 아래첨자를 뺀다. $I_1 = [a_1, b_1]$, $I_2 = [a_2, b_2]$로 쓴다.

**(1)** $\beta_1$, $\beta_3$은 [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (1)의 (ii)의 꼴, 곧 $t$에서의 값이 $(\sigma t + \tau, v_0)$인 곡선에서 각각 $(\sigma, \tau, v_0) = (1, 0, a_2)$, $(-1, a_1 + b_1, b_2)$이고 $J = I_1$인 것이다. $\beta_2$, $\beta_4$는 그 (1)의 (iii)의 꼴, 곧 $t$에서의 값이 $(u_0, \sigma t + \tau)$인 곡선에서 각각 $(\sigma, \tau, u_0) = (1, 0, b_1)$, $(-1, a_2 + b_2, a_1)$이고 $J = I_2$인 것이다. $t \in I_1$이면 $a_1 \le a_1 + b_1 - t \le b_1$이고 $t \in I_2$이면 $a_2 \le a_2 + b_2 - t \le b_2$이므로 네 곡선의 값은 $T \subseteq U$에 있다. 따라서 그 항목에 의해 네 곡선은 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고, [[total-geodesic-curvature|전체 측지 곡률]]이 정해진다. $\gamma_m = \mathbf{x} \circ \beta_m$으로 두고 $t$에서의 값이 $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_m](t)\,\lVert \gamma_m'(t) \rVert$인 함수를 $g_m$이라 하면, 그 항목의 마지막 식에 의해
$$
\begin{aligned}
g_1(t) &= -P((t, a_2)), \\
g_2(t) &= Q((b_1, t)), \\
g_3(t) &= P((a_1 + b_1 - t, b_2)), \\
g_4(t) &= -Q((a_1, a_2 + b_2 - t))
\end{aligned}
$$
이다. 이것을 정의대로 적분하면 처음 두 식이다. [[first-fundamental-form|제1 기본 형식]]의 (5)에 의해 $E$, $G$는 연속미분가능하고 양수이므로 $P$, $Q$는 연속이다. 따라서 $s$에서의 값이 $P((s, b_2))$인 함수 $I_1 \to \mathbb{R}$는 연속이고([[composition-of-continuous-functions|연속함수의 합성]]), [[change-of-variables|치환 적분]]의 (3)을 $m = -1$, $k = a_1 + b_1$에 쓰면
$$
\begin{aligned}
&-\int_{a_1}^{b_1} P((a_1 + b_1 - t, b_2))\,dt \\
&\quad = \int_{b_1}^{a_1} P((s, b_2))\,ds
\end{aligned}
$$
이다. [[oriented-integral|방향 있는 적분]]의 정의에 의해 오른쪽은 $-\int_{a_1}^{b_1} P((s, b_2))\,ds$이므로 셋째 식이 나온다. 넷째 식도 같다. 이 증명에는 $\mathbf{x}$가 $2$번 연속미분가능한 직교 매개화라는 것만 썼다.

**(2)** *(가) 피적분함수.* [[gauss-curvature-of-orthogonal-parametrization|직교 매개화의 가우스 곡률]]의 (2)에 의해 $P$, $Q$는 연속미분가능하고 모든 $p \in U$에서
$$
\begin{aligned}
K(p)\sqrt{E(p)G(p)} &= -\partial_2 P(p) \\
&\quad - \partial_1 Q(p)
\end{aligned}
$$
이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 함수 $\partial_2 P$, $\partial_1 Q : U \to \mathbb{R}$는 연속이므로 $p$에서의 값이 $K(p)\sqrt{E(p)G(p)}$인 함수는 연속이다. [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (5)에 의해 $T$는 $(a_1, a_2)$와 $(b_1, b_2)$가 정하는 비퇴화 닫힌 상자이고 콤팩트하며 조르당 가측이다. [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (5)에 의해 $T$ 위의 유계인 연속함수는 $T$ 위에서 리만 적분가능하다. $\partial_2 P$, $\partial_1 Q$와 $K\sqrt{EG}$를 $T$로 제한한 것은 콤팩트 집합 위의 연속함수이므로 유계이고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]), 따라서 $T$ 위에서 리만 적분가능하다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)에 의해
$$
\int_T K\sqrt{EG} = -\int_T \partial_2 P - \int_T \partial_1 Q
$$
이다(적분 변수 $p$와 $T$로의 제한은 적지 않는다).

*(나) 두 순서의 반복 적분.* $f : T \to \mathbb{R}$가 연속이라 하자. $R_1 = \{se_1 : a_1 \le s \le b_1\}$, $R_2 = \{te_1 : a_2 \le t \le b_2\}$로 두면 매개 곡면의 넓이의 (5)의 증명에서처럼 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i), (8)과 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)에 의해 $R_1 \frown R_2 = T$이고 $(se_1) \frown (te_1) = (s, t)$이다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (1), (2)에 의해 두 반복 적분이 정의되고 $\int_T f$와 같다. [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (6)의 (i), (iii)을 $F(s, t) = f((s, t))$에 쓰면, 조르당 가측 집합 위의 적분의 (2)와 함께
$$
\begin{aligned}
&\int_T f(p)\,dp \\
&\quad = \int_{a_1}^{b_1} \Bigl( \int_{a_2}^{b_2} f((s, t))\,dt \Bigr)ds \\
&\quad = \int_{a_2}^{b_2} \Bigl( \int_{a_1}^{b_1} f((s, t))\,ds \Bigr)dt
\end{aligned}
$$
이고, 안쪽 적분은 모두 정의되며 바깥쪽 적분의 피적분함수는 리만 적분가능하다.

*(다) 안쪽 적분.* $s \in I_1$을 고정하고 $\varphi_s(t) = P((s, t))$로 정한 $\varphi_s : I_2 \to \mathbb{R}$를 보자. 모든 $t \in I_2$에서 $(s, 0) + te_2 = (s, t) \in U$이고 $\partial_2 P((s, t))$가 있으므로, [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $\varphi_s$는 미분가능하고 $\varphi_s'(t) = \partial_2 P((s, t))$이다. $\varphi_s'$은 연속함수 $\partial_2 P$와 $t$에서의 값이 $(s, t)$인 연속함수의 합성이므로 연속이고, [[continuous-implies-integrable|연속함수는 적분가능하다]]에 의해 리만 적분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
\int_{a_2}^{b_2} \partial_2 P((s, t))\,dt &= P((s, b_2)) \\
&\quad - P((s, a_2))
\end{aligned}
$$
이다. 같은 길로 $t \in I_2$를 고정하면
$$
\begin{aligned}
\int_{a_1}^{b_1} \partial_1 Q((s, t))\,ds &= Q((b_1, t)) \\
&\quad - Q((a_1, t))
\end{aligned}
$$
이다.

*(라) 더하기.* (나)를 $f = \partial_2 P|_T$에는 첫째 순서로, $f = \partial_1 Q|_T$에는 둘째 순서로 쓰고 (다)를 넣으면
$$
\begin{aligned}
\int_T \partial_2 P &= \int_{a_1}^{b_1} \bigl(P((s, b_2)) \\
&\qquad - P((s, a_2))\bigr)\,ds, \\
\int_T \partial_1 Q &= \int_{a_2}^{b_2} \bigl(Q((b_1, t)) \\
&\qquad - Q((a_1, t))\bigr)\,dt
\end{aligned}
$$
이다. 오른쪽의 피적분함수의 각 항은 연속이므로 [[linearity-of-the-integral|적분의 선형성]]으로 나눌 수 있고, (1)에 의해 두 식의 합은 $\sum_{m=1}^{4} \operatorname{tgc}^{\mathbf{x}}[\beta_m]$이다. (가)의 식과 합치면 $\int_T K\sqrt{EG} = -\sum_{m=1}^{4} \operatorname{tgc}^{\mathbf{x}}[\beta_m]$이다. 직교 매개화에서 $F = 0$이므로 $\sqrt{EG} = \sqrt{EG - F^2}$이다.

**(3)** 꼭짓점은 $\beta_1(b_1) = \beta_2(a_2) = (b_1, a_2)$, $\beta_2(b_2) = \beta_3(a_1) = (b_1, b_2)$, $\beta_3(b_1) = \beta_4(a_2) = (a_1, b_2)$, $\beta_4(b_2) = \beta_1(a_1) = (a_1, a_2)$이다. [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (5)에 의해 $\gamma_m'(t)$는 $\beta_1$, $\beta_3$에서 $\partial_1 \mathbf{x}(\beta_m(t))$, $-\partial_1 \mathbf{x}(\beta_m(t))$이고 $\beta_2$, $\beta_4$에서 $\partial_2 \mathbf{x}(\beta_m(t))$, $-\partial_2 \mathbf{x}(\beta_m(t))$이다. 따라서 각 꼭짓점 $q$에서 두 속도는 하나가 $\pm\partial_1 \mathbf{x}(q)$이고 다른 하나가 $\pm\partial_2 \mathbf{x}(q)$이며, 직교 매개화이므로 내적이 $0$이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (1)의 (ii)에 의해 $\angle_m = \pi/2$이다. (2)에 $\sum \angle_m = 2\pi$를 더하면 (3)의 식이다.
:::

## 예시와 반례

:::example[구면의 좌표 직사각형]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표를 띠 $\{p : |p_1| < \pi/2\}$로 제한한 것이라 하자. [[surface-of-revolution|회전면]]의 (5)의 (i)에 의해 이것은 $\alpha(t) = (r\cos t,\ r\sin t)$의 회전면이므로, 각과 직교 매개화의 (5)의 (i)에 의해 직교 매개화이고 $E = \lVert \alpha'(p_1) \rVert^2 = r^2$, $G = \alpha_1(p_1)^2 = r^2\cos^2 p_1$이며, 가우스 곡률은 $r^{-2}$이다(가우스 곡률과 평균 곡률의 (6)의 (ii)). $-\pi/2 < a_1 < b_1 < \pi/2$이면 $\sqrt{EG} = r^2\cos p_1$이고
$$
\begin{aligned}
&\int_T K\sqrt{EG} \\
&\quad = \int_{a_1}^{b_1}\!\!\int_{a_2}^{b_2} \cos s\,dt\,ds \\
&\quad = (b_2 - a_2)(\sin b_1 - \sin a_1)
\end{aligned}
$$
이다. 한편 $P = 0$이고 $Q(p) = 2r^2\cos p_1(-\sin p_1)/(2r^2\cos p_1) = -\sin p_1$이므로 (1)에 의해 $\operatorname{tgc}[\beta_1] = \operatorname{tgc}[\beta_3] = 0$, $\operatorname{tgc}[\beta_2] = -(b_2 - a_2)\sin b_1$, $\operatorname{tgc}[\beta_4] = (b_2 - a_2)\sin a_1$이다. 합은 $-(b_2 - a_2)(\sin b_1 - \sin a_1)$이어서 (2)가 확인된다. 경선 $\beta_1$, $\beta_3$은 측지 곡률이 $0$이고, 북쪽 변 $\beta_2$의 측지 곡률은 $b_1 > 0$이면 음수이다.
:::

:::counterexample[구면 좌표에서 북쪽 변을 북극으로 보내면]
(1)–(3)은 $T$ 전체가 직교 매개화의 정의역 $U$에 들 때만 말한다. 위의 예에서 $a_1 = 0$, $a_2 = 0$, $b_2 = 2\pi$로 두자. $0 < b_1 < \pi/2$이면 $\beta_1$과 $\beta_3$은 같은 경선을 반대 방향으로 지나므로 두 전체 측지 곡률이 서로 지우고, 남쪽 변 $\beta_4$는 적도여서 $0$이며, 북쪽 변은 $-2\pi\sin b_1$, 첫 항은 $2\pi\sin b_1$이다. $b_1$이 $\pi/2$로 가면 $\mathbf{x}(T)$는 북반구로 커지고 북쪽 변의 상은 북극 한 점으로 줄어들지만, 북쪽 변의 전체 측지 곡률은 $0$이 아니라 $-2\pi$로 간다. 그래서 $b_1 = \pi/2$인 $T$에서 북쪽 변을 한 점으로 보고 빼면 첫 항 $2\pi$와 나머지 세 변의 합 $0$이 더해 $0$이 되지 않는다. $b_1 = \pi/2$이면 $T$는 띠 밖으로 나가고, [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 사상은 $p_1 = \pi/2$에서 $\partial_2 \mathbf{x} = 0$이어서 정칙 매개 곡면도 아니므로, 이 정리를 쓸 수 없다.
:::

## 확인 질문

:::check[E 와 G 가 상수인 직교 매개화에서 좌표 직사각형의 네 변의 전체 측지 곡률의 합은?]
$0$이다. $\partial_2 E = \partial_1 G = 0$이므로 $P = Q = 0$이고, (1)에 의해 네 값이 모두 $0$이다. 이것은 (2)에서 $K = 0$인 것과 맞는다([[gauss-curvature-of-orthogonal-parametrization|직교 매개화의 가우스 곡률]]의 (1)의 오른쪽이 $0$이다).
:::

:::check[네 변을 거꾸로 돌면 (2)의 식은 어떻게 되는가?]
네 변을 각각 방향을 뒤집는 다시 매기기로 거꾸로 돌면 [[total-geodesic-curvature|전체 측지 곡률]]의 (2)에 의해 네 값의 부호가 모두 바뀐다. 따라서 $\int_T K\sqrt{EG} - \sum \operatorname{tgc}^{\mathbf{x}}[\cdot] = 0$, 곧 첫 항과 전체 측지 곡률의 합이 같아진다. 식 (2)의 꼴은 경계를 시계 반대 방향으로 도는 것을 전제로 한다.
:::
