---
title: 가우스 곡률의 부호와 접평면 근처의 모양
title_en: The Sign of the Gaussian Curvature and the Local Shape near the Tangent Plane
aliases: [가우스 곡률과 국소 모양, 가우스 곡률의 부호, 접평면의 한쪽에 놓인다, 타원점과 쌍곡점의 모양, Gaussian curvature and local shape, sign of Gaussian curvature, surface lies on one side of tangent plane]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서의 높이 함수 g(q) = ⟨𝐱(q) − 𝐱(p), ν_𝐱(p)⟩ 로, 가우스 곡률이 양수이면 p 의 가까운 곳에서 p 가 아닌 점의 g 의 부호가 평균 곡률의 부호와 같아 곡면이 아핀 접평면의 한쪽에 놓이고, 가우스 곡률이 음수이면 p 의 아무리 가까운 곳에도 g 가 양수인 점과 음수인 점이 있다. 주방향을 좌표축으로 잡으면 높이는 ½(k₁w₁² + k₂w₂²) 로 이차 근사된다. 가우스 곡률이 0 이면 이 부호로는 아무 결론도 없다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, standard-inner-product, norm-in-inner-product-space, standard-basis, open-ball, open-set-in-metric-space, matrix-vector-product, quadratic-form, k-times-continuously-differentiable, second-partial-derivatives, hessian-matrix, local-extremum-and-partial-derivatives, second-order-taylor-theorem-in-rn, second-derivative-test-in-rn, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, change-of-parameters-of-a-surface, first-fundamental-form, second-fundamental-form, shape-operator, tangent-normal-coordinates, examples-of-shape-operator, principal-curvatures, gauss-and-mean-curvature, curvatures-under-change-of-parameters-and-rigid-motion]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, B Principal curvatures, p.92, surfaces-curvature.tex:105–107; 12 Supporting surfaces, B Convex surfaces, 12.9 Lemma, p.106, saddle.tex:169–188; 13 Saddle surfaces, A Definitions, p.110, saddle.tex:381–395; 13.5 Advanced exercise, p.111, saddle.tex:427–433"
    checked: original
    note: "출처는 접평면–법선 좌표에서 곡면을 z = f(x, y) 로 나타내고 주방향을 축으로 잡으면 f(x, y) = ½(k₁x² + k₂y²) + o(x² + y²) 라고 적는다(:106–107). (5)가 이 식의 o(x² + y²) 를 '모든 η 에 δ 가 있다' 꼴로 적은 것이다. 12.9 Lemma 는 두 주곡률이 모두 양수이면 f 가 원점 근처에서 순볼록이고 원점에서 극소이며, 접평면이 곡면을 바깥에서 국소적으로 받친다고 진술하고, 증명은 단위 접벡터 w 에서 D²_w f(0, 0) = ⟨Shape_p(w), w⟩ ≥ k₁(p) > 0 이라는 것과 연속성, 볼록 함수의 판정으로 한다. (2)가 이 진술의 극소 부분을 엄격한 극소로 진술한 것이고, 두 주곡률이 모두 음수인 경우도 함께 진술한다. 이 항목의 증명은 볼록성을 거치지 않고 다변수 이계 판정법으로 한다. 13 A 절은 가우스 곡률이 모든 점에서 음수인 곡면을 strictly saddle 이라 부르고, 이때 접평면은 곡면을 국소적으로도 받칠 수 없으며 주방향을 따라 움직이면 접평면의 위와 아래로 간다고 적는다(:392–394). (3)이 이 문장을 한 점의 가우스 곡률로 진술한 것이다. 13.5 Advanced exercise 는 K(p) < 0 이면 p 의 근방과 접평면의 교집합이 p 에서 가로지르는 두 매끄러운 곡선의 합집합임을 보이라고 한다."
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Definition(elliptic, hyperbolic, parabolic), p.50; 2.2 Exercises, 연습문제 21, p.56"
    checked: original
    note: "출처는 K > 0 인 점을 elliptic, K < 0 인 점을 hyperbolic, K = 0 이고 평면점이 아닌 점을 parabolic 이라 부른다(p.50). 이 항목은 이 이름들을 쓰지 않는다. 연습문제 21(p.56)은 P 를 원점, T_PM 을 xy 평면, 주방향을 축으로 잡으면 (a) M 이 국소적으로 z = ½(k₁x² + k₂y²) + ε(x, y), ε(x, y)/(x² + y²) → 0 인 그래프임을 테일러 정리로 보이고, (b) elliptic 점이면 P 의 근방에서 M ∩ T_PM 이 원점뿐임을 보이며 parabolic 점에서는 어떤지 묻고, (c) hyperbolic 점이면 그 교집합이 P 에서 자기 자신과 만나는 곡선임을 보이라고 한다. (5)가 (a)의 매개 곡면판이고, (2)의 마지막 문장이 (b)의 앞부분을 높이 함수로 진술한 것이다. 예시 '원기둥에서 높이 함수는 0 이상이지만 엄격한 극소가 아니다'와 '원점이 평면점인 두 그래프'가 (b)의 물음과 같은 발상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$와 아핀 접평면은 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 높이 함수, 접평면–법선 좌표의 $V$, $W$, $h$, $\varphi$는 [[tangent-normal-coordinates|접평면–법선 좌표]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$와 주방향은 [[principal-curvatures|주곡률과 주방향]], 가우스 곡률 $K_{\mathbf{x}}$와 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다. 헤세 행렬 $\operatorname{Hess} h(w)$는 [[hessian-matrix|헤세 행렬]], 열린 공 $B(w, \delta)$는 [[open-ball]]의 것이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며, $p \in U$이고 $\nu = \nu_{\mathbf{x}}(p)$이다. $g : U \to \mathbb{R}$는 $\mathbf{x}$의 $p$에서의 높이 함수, 곧 $g(q) = \langle \mathbf{x}(q) - \mathbf{x}(p), \nu \rangle$이다. $k_1 = k_{\mathbf{x},1}(p)$, $k_2 = k_{\mathbf{x},2}(p)$, $K = K_{\mathbf{x}}(p)$, $H = H_{\mathbf{x}}(p)$로 줄여 쓴다.

1. (높이 함수와 아핀 접평면) $q \in U$에서 $\mathbf{x}(q)$가 $\mathbf{x}$의 $p$에서의 아핀 접평면에 속하는 것은 정확히 $g(q) = 0$일 때이다.
2. (가우스 곡률이 양수인 점) $0 < K$이면 $H \ne 0$이고, 양수 $\delta$가 있어 $q \ne p$이고 $\lVert q - p \rVert < \delta$인 모든 $q \in U$에서
   - $0 < H$이면 $0 < g(q)$이고,
   - $H < 0$이면 $g(q) < 0$이다.

   곧 $g$는 $0 < H$이면 $p$에서 엄격한 극소이고 $H < 0$이면 $p$에서 엄격한 극대이다. 특히 그런 $q$에서 $\mathbf{x}(q)$는 아핀 접평면에 속하지 않는다.
3. (가우스 곡률이 음수인 점) $K < 0$이면, 모든 양수 $\delta$에 대하여 $\lVert q - p \rVert < \delta$, $\lVert q' - p \rVert < \delta$이고
   $$
   g(q') < 0 < g(q)
   $$
   인 $q, q' \in U$가 있다. 곧 $g$는 $p$에서 극대도 극소도 아니다.
4. (높이 함수가 한쪽 부호이면) 양수 $\delta$가 있어 $\lVert q - p \rVert < \delta$인 모든 $q \in U$에서 $0 \le g(q)$이면 $0 \le K$이고, 이때 $0 < K$이면 $0 < H$이다. 같은 꼴로 모든 그런 $q$에서 $g(q) \le 0$이면 $0 \le K$이고, 이때 $0 < K$이면 $H < 0$이다.
5. (주방향 좌표의 이차 근사) $T_p\mathbf{x}$의 정규직교 기저 $u_1, u_2$로서, $j = 1, 2$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(u_j) = k_j u_j$이고, 첫째 행이 $u_1$, 둘째 행이 $u_2$, 셋째 행이 $\nu$인 $3 \times 3$ 행렬의 행렬식이 $1$인 것이 있다. 이런 $u_1, u_2$로 접평면–법선 좌표의 (3)을 쓰고 그 (3)의 (iii)의 $V$, $W$, $h$, $\varphi$를 잡으면 다음이 성립한다.
   - (i) 모든 $q \in V$에서 $\varphi(q) = \bigl(\langle \mathbf{x}(q) - \mathbf{x}(p), u_1 \rangle,\ \langle \mathbf{x}(q) - \mathbf{x}(p), u_2 \rangle\bigr)$이고 $g(q) = h(\varphi(q))$이다.
   - (ii) $h(0_{\mathbb{R}^2}) = 0$, $\partial_1 h(0_{\mathbb{R}^2}) = \partial_2 h(0_{\mathbb{R}^2}) = 0$이고, $\operatorname{Hess} h(0_{\mathbb{R}^2})$는 대각성분이 $k_1$, $k_2$인 대각행렬이다.
   - (iii) 모든 양수 $\eta$에 대하여 $B(0_{\mathbb{R}^2}, \delta) \subseteq W$인 양수 $\delta$가 있어, $\lVert w \rVert < \delta$인 모든 $w \in \mathbb{R}^2$에서
     $$
     \begin{aligned}
     &\bigl| h(w) - \tfrac{1}{2}(k_1 w_1^2 + k_2 w_2^2) \bigr| \\
     &\quad \le \eta \lVert w \rVert^2
     \end{aligned}
     $$
     이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $2$ times continuously differentiable regular parametrized surface, $p \in U$, $\nu = \nu_{\mathbf{x}}(p)$, and $g(q) = \langle \mathbf{x}(q) - \mathbf{x}(p), \nu \rangle$ the height function.

1. $\mathbf{x}(q)$ lies on the affine tangent plane at $p$ iff $g(q) = 0$.
2. If $K_{\mathbf{x}}(p) > 0$, then $H_{\mathbf{x}}(p) \ne 0$ and for some $\delta > 0$, every $q \in U$ with $0 < \lVert q - p \rVert < \delta$ has $g(q)$ of the same sign as $H_{\mathbf{x}}(p)$: $g$ has a strict local minimum or maximum at $p$, and near $p$ the surface touches its affine tangent plane only at $\mathbf{x}(p)$.
3. If $K_{\mathbf{x}}(p) < 0$, then arbitrarily close to $p$ there are points where $g > 0$ and points where $g < 0$.
4. If $g \ge 0$ (or $g \le 0$) near $p$, then $K_{\mathbf{x}}(p) \ge 0$, and if moreover $K_{\mathbf{x}}(p) > 0$ then $H_{\mathbf{x}}(p) > 0$ (resp. $< 0$).
5. With an orthonormal basis $u_1, u_2$ of principal directions (oriented so that $u_1, u_2, \nu$ has determinant $1$) and the tangent-normal coordinates, the height is $g(q) = h(\varphi(q))$ where $\varphi(q)$ records the coordinates along $u_1, u_2$, $\operatorname{Hess} h(0) = \operatorname{diag}(k_1, k_2)$, and $h(w) = \tfrac12(k_1 w_1^2 + k_2 w_2^2) + $ an error at most $\eta \lVert w \rVert^2$ for small $w$.
:::

## 직관

높이 함수 $g(q)$는 곡면의 점 $\mathbf{x}(q)$가 $p$에서의 아핀 접평면에서 바늘 $\nu$ 쪽으로 얼마나 떠 있는지입니다. 주방향을 좌표축으로 잡으면 그 높이는 거의 $\tfrac{1}{2}(k_1 w_1^2 + k_2 w_2^2)$입니다((5)). 두 주곡률이 모두 양수이면 이 식은 원점에서만 $0$이고 나머지에서는 양수라, 곡면은 사발처럼 접평면 위에 얹힙니다. 둘 다 음수이면 뒤집힌 사발입니다. 이 두 경우가 정확히 $K > 0$인 경우이고, 어느 쪽인지는 $H$의 부호가 알려 줍니다. 두 주곡률의 부호가 다르면($K < 0$) 한 주방향으로는 올라가고 다른 주방향으로는 내려가는 말안장 모양이라, 곡면은 접평면을 뚫고 지나갑니다.

$K = 0$이면 이차 근사의 한 축 또는 두 축의 계수가 $0$이어서, 그 방향의 높이는 오차항 $\eta \lVert w \rVert^2$가 정합니다. 그래서 $K = 0$인 점에서는 곡면이 접평면의 한쪽에 머물 수도 있고(원기둥, 사차 그래프), 양쪽으로 갈 수도 있습니다(원숭이 안장). 아래 반례들이 세 경우를 보입니다.

(2)와 (3)은 $p$의 가까운 곳에서만의 진술입니다. 멀리 떨어진 곳에서 곡면이 다시 접평면을 지나가는 것은 막지 못합니다(아래 확인 질문).

:::figure{name="gauss-curvature-and-local-shape" alt="점 x(p)에서 주황 접평면을 뚫고 지나가는 말안장 모양의 곡면. w₁ 방향으로는 접평면 아래로 내려가고 w₂ 방향으로는 위로 올라간다. 접평면에 수직인 초록 화살이 ν이다."}
(5)의 이차식의 그래프와 그 접평면(주황)입니다. 두 주방향의 주곡률을 바꾸며 부호가 같을 때와 다를 때를 견주어 보십시오. 작은 쪽이 $k_1$, 큰 쪽이 $k_2$이고, 주황 점선은 접평면과 만나는 직선입니다. 주곡률을 $0$으로 놓은 그림은 $K = 0$인 본보기 하나일 뿐이고, 일반의 곡면에서는 아래 반례들처럼 여러 경우가 있습니다.
:::

## 증명

:::idea
높이 함수의 $p$에서의 편도함수는 $0$이고 헤세 행렬은 제2 기본 형식이다. 그 행렬식은 가우스 곡률과 부호가 같고, $(1, 1)$ 성분 $L$은 주곡률이 둘 다 양수이면 양수, 둘 다 음수이면 음수이므로, 다변수 이계 판정법의 두 변수판이 (2)와 (3)을 준다. (5)는 주방향으로 접평면–법선 좌표를 잡으면 그 그래프 함수의 헤세 행렬이 대각행렬이 된다는 것과 이계 테일러 정리이다.
:::

:::proof
$E$, $F$, $G$, $L$, $M$, $N$은 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값이다([[first-fundamental-form|제1 기본 형식]], [[second-fundamental-form|제2 기본 형식]]).

**(1)** 아핀 접평면의 정의에 의해 $\mathbf{x}(q)$가 그것에 속하는 것은 정확히 $\mathbf{x}(q) = \mathbf{x}(p) + w$인 $w \in T_p\mathbf{x}$가 있을 때, 곧 $\mathbf{x}(q) - \mathbf{x}(p) \in T_p\mathbf{x}$일 때이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (1)에 의해 $T_p\mathbf{x} = \{\nu\}^\perp$이므로, 이것은 정확히 $\langle \mathbf{x}(q) - \mathbf{x}(p), \nu \rangle = 0$, 곧 $g(q) = 0$일 때이다.

**(2)와 (3)의 준비.** [[tangent-normal-coordinates|접평면–법선 좌표]]의 (1)에 의해 $g$는 $2$번 연속미분가능하고 $g(p) = 0$, $\partial_1 g(p) = \partial_2 g(p) = 0$, $\operatorname{Hess} g(p) = \mathbf{II}_{\mathbf{x}}(p)$이다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (iii)에 의해 $g$는 $U$ 위에서 두 번 연속미분가능하다. [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (5)의 $a$, $b$, $c$는 헤세 행렬의 성분이므로, [[hessian-matrix|헤세 행렬]]의 정의($(\ell, m)$ 성분이 $\partial_m \partial_\ell g(p)$)와 제2 기본 형식의 정의(성분 $L$, $M$, $M$, $N$)에 의해 $a = L$, $b = M$, $c = N$이고 $ac - bb = LN - M^2$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (2)에 의해 $K$의 부호는 $LN - M^2$의 부호와 같다.

**(2)** $0 < K$라 하자. 가우스 곡률과 평균 곡률의 (4)의 (i)에 의해 $0 < k_1$이거나 $k_2 < 0$이고, $H \ne 0$이며, $0 < k_1$이면 $0 < H$, $k_2 < 0$이면 $H < 0$이다. $H$는 양수이거나 음수이고 둘 다일 수는 없으므로([[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (i)), $0 < H$이면 $k_2 < 0$일 수 없어(그러면 $H < 0$이다) $0 < k_1$이고, $H < 0$이면 같은 까닭으로 $k_2 < 0$이다.

[[principal-curvatures|주곡률과 주방향]]의 (3)을 $h = (1, 0)$, 곧 $v = \partial_1 \mathbf{x}(p)$에 쓰면 $k_1 E \le L \le k_2 E$이고, 제1 기본 형식의 (3)에 의해 $0 < E$이다. $0 < H$이면 $0 < k_1$이므로 실수의 순서의 성질의 (4)의 (i)(곱하는 수 $E$, 부등식 $0 < k_1$)에 의해 $0 = 0 \cdot E < k_1 E \le L$이고, 같은 성질의 (1)의 (v)에 의해 $0 < L$이다. 앞 문단에 의해 $0 < LN - M^2$이므로 다변수 이계 판정법의 (5)의 (i)에 의해 $g$는 $p$에서 엄격한 극소이다. 곧 양수 $\delta$가 있어 $q \ne p$이고 $\lVert q - p \rVert < \delta$인 모든 $q \in U$에서 $0 = g(p) < g(q)$이다. $H < 0$이면 $k_2 < 0$이므로 같은 (4)의 (i)에 의해 $L \le k_2 E < 0 \cdot E = 0$이고, 같은 판정법의 (5)의 (ii)에 의해 $g$는 $p$에서 엄격한 극대이며 $g(q) < 0$이다. 마지막 문장은 $g(q) \ne 0$([[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (i))과 (1)이다.

**(3)** $K < 0$이면 준비의 마지막 문장에 의해 $LN - M^2 < 0$이고, 다변수 이계 판정법의 (5)의 (iii)에 의해 $g$는 $p$에서 극대도 극소도 아니다. $\delta$가 양수라 하자. $g$가 $p$에서 극대가 아니므로 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 극대의 정의에 의해 $\lVert q - p \rVert < \delta$이고 $g(q) \le g(p)$가 아닌 $q \in U$가 있고, 실수의 순서의 성질의 (1)의 (iii)에 의해 $0 = g(p) < g(q)$이다. 같은 까닭으로 극소가 아니므로 $\lVert q' - p \rVert < \delta$이고 $g(q') < 0$인 $q' \in U$가 있다.

**(4)** 양수 $\delta$가 있어 $\lVert q - p \rVert < \delta$인 모든 $q \in U$에서 $0 \le g(q)$라 하자. $K < 0$이면 (3)에 의해 $\lVert q' - p \rVert < \delta$이고 $g(q') < 0$인 $q' \in U$가 있어 가정에 어긋나므로([[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (i)) $K < 0$이 아니고, 같은 성질의 (1)의 (iii)에 의해 $0 \le K$이다. 이제 $0 < K$라 하자. (2)에 의해 $H \ne 0$이다. $H < 0$이라 하면 (2)에 의해 양수 $\delta'$이 있어 $q \ne p$이고 $\lVert q - p \rVert < \delta'$인 모든 $q \in U$에서 $g(q) < 0$이다. $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 양수 $\rho$가 있다([[open-set-in-metric-space]]의 정의). $\delta$, $\delta'$, $\rho$ 가운데 가장 작은 것의 절반을 $s$로 두고 $q = p + s e_1$로 두면($e_1$은 $\mathbb{R}^2$의 [[standard-basis|표준기저]]의 첫째 벡터), [[norm-in-inner-product-space|내적공간의 노름]]의 (3)과 (8)에 의해 $\lVert q - p \rVert = s$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (8)에 의해 $0 < s$이며 $s$는 $\delta$, $\delta'$, $\rho$ 각각보다 작다. 따라서 $q \in U$, $q \ne p$이고 $0 \le g(q)$이면서 $g(q) < 0$이어서 모순이다. 그러므로 $H$는 음수가 아니고, $H \ne 0$이므로 $0 < H$이다. $g(q) \le 0$인 경우는 같은 논법에서 부등호를 모두 뒤집으면 된다($0 < H$이면 (2)에 의해 $p$ 근처의 $q \ne p$에서 $0 < g(q)$이다).

**(5)** 주곡률과 주방향의 (1)에 의해 $T_p\mathbf{x}$의 정규직교 기저 $u_1', u_2$로서 $\operatorname{Shape}_{\mathbf{x}}(p)(u_1') = k_1 u_1'$, $\operatorname{Shape}_{\mathbf{x}}(p)(u_2) = k_2 u_2$인 것이 있다. 접평면–법선 좌표의 (3)의 (i)에 의해 $u_1 = u_1'$이나 $u_1 = -u_1'$로 두면 $u_1, u_2$는 정규직교 기저이고 첫째 행이 $u_1$, 둘째 행이 $u_2$, 셋째 행이 $\nu$인 행렬 $Q$가 직교행렬이며 $\det Q = 1$이다. [[shape-operator|모양 연산자]]는 선형사상이므로 $\operatorname{Shape}_{\mathbf{x}}(p)(-u_1') = -k_1 u_1' = k_1(-u_1')$이어서, 어느 쪽이든 $\operatorname{Shape}_{\mathbf{x}}(p)(u_1) = k_1 u_1$이다. 이로써 첫 문장이 성립한다.

이제 $u_1, u_2$가 첫 문장의 조건을 만족한다고 하자. 그러면 그 행렬 $Q$는 접평면–법선 좌표의 (3)의 (i)의 $Q$이고, 그 (3)의 (ii)의 $\mathbf{z}$는 $\mathbf{z}(q) = Q(\mathbf{x}(q) - \mathbf{x}(p))$이다.

(i) [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $Q y$의 $i$번째 성분은 $Q$의 $i$번째 행과 $y$의 [[standard-inner-product|표준내적]]이므로 $\mathbf{z}_i(q) = \langle u_i, \mathbf{x}(q) - \mathbf{x}(p) \rangle$($i = 1, 2$)이다. 접평면–법선 좌표의 (3)의 (iii)에 의해 모든 $q \in V$에서 $\varphi(q) = (\mathbf{z}_1(q), \mathbf{z}_2(q))$이고 $h(\varphi(q)) = g(q)$이다.

(ii) 앞의 두 등식 외의 것은 같은 (3)의 (iii)이다. 같은 (3)의 (iv)에 의해 $\operatorname{Hess} h(0_{\mathbb{R}^2})$의 $(i, j)$ 성분은 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(u_j), u_i \rangle = k_j \langle u_j, u_i \rangle$이고, $u_1, u_2$가 정규직교이므로 $i = j$이면 $k_j$, $i \ne j$이면 $0$이다.

(iii) 같은 (3)의 (iii)에 의해 $h$는 $W$ 위에서 $2$번 연속미분가능하고, k번 연속미분가능한 함수의 (1)의 (iii)에 의해 두 번 연속미분가능하다. [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (2)를 $h$와 점 $0_{\mathbb{R}^2}$, 양수 $\eta$에 쓰면 $B(0_{\mathbb{R}^2}, \delta) \subseteq W$인 양수 $\delta$가 있어 $\lVert w \rVert < \delta$인 모든 $w$에서 $w \in W$이고
$$
\begin{aligned}
&\bigl| h(w) - h(0_{\mathbb{R}^2}) - \langle a, w \rangle \\
&\quad - \tfrac{1}{2}\, q_{\operatorname{Hess} h(0_{\mathbb{R}^2})}(w) \bigr| \le \eta \lVert w \rVert^2
\end{aligned}
$$
이다. 여기서 $a = (\partial_1 h(0_{\mathbb{R}^2}), \partial_2 h(0_{\mathbb{R}^2})) = 0_{\mathbb{R}^2}$이므로 $\langle a, w \rangle = 0$이고 $h(0_{\mathbb{R}^2}) = 0$이다. (ii)와 [[quadratic-form|쌍선형 형식과 이차형식]]의 정의에 의해 $q_{\operatorname{Hess} h(0_{\mathbb{R}^2})}(w) = \langle (k_1 w_1, k_2 w_2), w \rangle = k_1 w_1^2 + k_2 w_2^2$이다. 이것을 넣으면 (iii)이다. $\blacksquare$
:::

## 예시와 반례

:::example[위반구의 꼭대기에서 잰 높이 함수는 꼭대기 밖에서 음수이다]
$r > 0$이고 $\mathbf{x}$가 $W = B(0_{\mathbb{R}^2}, r)$ 위의 위반구, 곧 $h(p) = \sqrt{r^2 - p_1^2 - p_2^2}$의 그래프 매개화라 하자([[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (3)). 꼭대기 $p = 0_{\mathbb{R}^2}$에서 그 (3)에 의해 $\partial_j h(0_{\mathbb{R}^2}) = 0$이므로 접평면–법선 좌표의 (2)에 의해 $\nu_{\mathbf{x}}(0_{\mathbb{R}^2}) = e_3$이고, $\mathbf{x}(0_{\mathbb{R}^2}) = (0, 0, r)$이므로 높이 함수는
$$
\begin{aligned}
g(q) &= h(q) - r \\
&= \sqrt{r^2 - \lVert q \rVert^2} - r
\end{aligned}
$$
이다. $q \ne 0_{\mathbb{R}^2}$이면 $0 \le r^2 - \lVert q \rVert^2 < r^2$이므로 제곱근은 $r$보다 작고 $g(q) < 0$이다. 가우스 곡률과 평균 곡률의 (6)의 (ii)에 위반구의 $\sigma = 1$을 넣으면 $K_{\mathbf{x}}(0_{\mathbb{R}^2}) = r^{-2} > 0$, $H_{\mathbf{x}}(0_{\mathbb{R}^2}) = -r^{-1} < 0$이므로 (2)의 "$H < 0$이면 $g(q) < 0$"과 맞는다. 여기서는 $\delta = r$로, 곧 $W$ 전체에서 성립한다. 바늘 $e_3$은 바깥을 향하고, 반구는 그 반대쪽(아래)에 놓인다.
:::

:::example[안장의 원점에서 높이 함수의 부호]
$\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$라 하자. 원점에서 $h(p) = p_1 p_2$의 편도함수가 $0$이므로 접평면–법선 좌표의 (2)에 의해 $\nu_{\mathbf{x}}(0_{\mathbb{R}^2}) = e_3$이고 $g(q) = q_1 q_2$이다. 가우스 곡률과 평균 곡률의 (6)의 (iv)에서 $w = 1$이므로 $K_{\mathbf{x}}(0_{\mathbb{R}^2}) = -1 < 0$이다. 양수 $\delta$가 주어지면 $t = \delta / 2$로 두어 $q = (t, t)$, $q' = (t, -t)$를 잡는다. $\lVert q \rVert = \lVert q' \rVert = t\sqrt{2} < 2t = \delta$이고 $g(q) = t^2 > 0 > -t^2 = g(q')$이다. 주곡률과 주방향의 (6)의 (iv)에 의해 원점의 주방향은 $-1$에 속하는 $\pm 2^{-1/2}(1, -1, 0)$과 $1$에 속하는 $\pm 2^{-1/2}(1, 1, 0)$이다. $g$가 음수인 $q'$의 방향이 음의 주곡률의 주방향이고, 양수인 $q$의 방향이 양의 주곡률의 주방향이다. (5)의 이차식 $\tfrac{1}{2}(-w_1^2 + w_2^2)$의 부호와 같다.
:::

:::counterexample[원기둥에서 높이 함수는 0 이상이지만 엄격한 극소가 아니다]
$r > 0$이고 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$이 원기둥이라 하자. 매개 곡면의 단위 법벡터의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(0_{\mathbb{R}^2}) = (-1, 0, 0)$이고 $\mathbf{x}(0_{\mathbb{R}^2}) = (r, 0, 0)$이다. $\mathbf{x}(q) - \mathbf{x}(0_{\mathbb{R}^2}) = (r\cos q_2 - r,\ r\sin q_2,\ q_1)$이므로, 이것과 $(-1, 0, 0)$의 내적은 첫 성분에 $-1$을 곱한 것이어서
$$
g(q) = r - r\cos q_2
$$
이다. $\cos q_2 \le 1$이므로 모든 $q$에서 $0 \le g(q)$이지만, $q_2 = 0$인 모든 점 $(q_1, 0)$에서 $g = 0$이므로 $g$는 원점에서 엄격한 극소가 아니다. 가우스 곡률과 평균 곡률의 (6)의 (iii)에 의해 $K_{\mathbf{x}}(0_{\mathbb{R}^2}) = 0$, $H_{\mathbf{x}}(0_{\mathbb{R}^2}) = (2r)^{-1} > 0$이다. (4)는 이 경우 $0 \le K$만 주고, (2)의 결론(접평면과는 $\mathbf{x}(p)$에서만 만난다)은 $K = 0$이면 성립하지 않을 수 있다. 원기둥은 아핀 접평면 $\{(r, y_2, y_3)\}$와 직선 $\{(r, 0, y_3)\}$ 전체에서 만난다.
:::

:::counterexample[원점이 평면점인 두 그래프]
$\mathbb{R}^2$ 위에서 $\alpha(p) = p_1^3 - 3p_1 p_2^2$(원숭이 안장)와 $\beta(p) = p_1^4 + p_2^4$의 그래프 매개화를 $\mathbf{y}$, $\mathbf{y}'$이라 하자. 이계 편도함수는 $\alpha$에서 $\partial_1 \partial_1 = 6p_1$, $\partial_2 \partial_1 = -6p_2$, $\partial_2 \partial_2 = -6p_1$이고, $\beta$에서 $12p_1^2$, $0$, $12p_2^2$이며, 일계 편도함수와 함께 원점에서 모두 $0$이다. 접평면–법선 좌표의 (2)에 의해 두 곡면 모두 원점에서 $\nu = e_3$이고 모양 연산자의 행렬이 영행렬이므로, 주곡률과 주방향의 (5)에 의해 원점은 둘 다의 평면점이고 $K = H = 0$이다. 원점에서의 높이 함수는 각각 $\alpha$, $\beta$ 자신이다.

- $\mathbf{y}$에서는 $g(t, 0) = t^3$이 $t > 0$이면 양수, $t < 0$이면 음수이므로, 원점의 아무리 가까운 곳에도 $g$가 양수인 점과 음수인 점이 있다. $K < 0$일 때의 (3)과 같은 모양이다.
- $\mathbf{y}'$에서는 $q \ne 0_{\mathbb{R}^2}$이면 $q_1$, $q_2$ 가운데 $0$이 아닌 것이 있어 $g(q) = (q_1^2)^2 + (q_2^2)^2 > 0$이다. $K > 0$, $H > 0$일 때의 (2)와 같은 모양이다.

원기둥과 함께 보면, $K = 0$인 점에서는 높이 함수가 엄격한 극소인 경우, 엄격하지 않은 극소인 경우, 극값이 아닌 경우가 모두 일어난다.
:::

## 확인 질문

:::check[(2)에서 "$p$에 가까운 $q$" 라는 조건을 빼고 $U$ 전체에서 $g$의 부호가 $H$의 부호와 같다고 할 수 있는가?]
없다. $\psi(p) = -p_1^2 - p_2^2 + p_1^4$의 그래프 매개화 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$에서 원점의 편도함수는 $0$이고 헤세 행렬은 대각성분이 $-2, -2$인 대각행렬이므로, 접평면–법선 좌표의 (2)에 의해 $\nu = e_3$이고 $K = 4 > 0$, $H = -2 < 0$이다. 높이 함수는 $g = \psi$이고, (2)에 의해 원점 근처의 원점이 아닌 점에서는 $g < 0$이지만, $g(2, 0) = -4 + 16 = 12 > 0$이다. 곡면은 원점에서 멀리 떨어진 곳에서 다시 아핀 접평면 위로 올라간다.
:::

:::check[매개변수를 바꿔 바늘이 뒤집히면 $H$의 부호가 바뀌는데, (2)의 "$g$의 부호는 $H$의 부호와 같다"는 어떻게 되는가?]
높이 함수도 함께 부호가 바뀌므로 그대로 맞는다. $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$이고 $p = \varphi(q)$, $\varepsilon$이 야코비 행렬식의 부호이면, [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (4)에 의해 $\nu_{\tilde{\mathbf{x}}}(q) = \varepsilon\nu$이므로 $\tilde{\mathbf{x}}$의 $q$에서의 높이 함수의 $q'$에서의 값은 $\langle \mathbf{x}(\varphi(q')) - \mathbf{x}(p), \varepsilon\nu \rangle = \varepsilon g(\varphi(q'))$이다. 한편 [[curvatures-under-change-of-parameters-and-rigid-motion|매개변수 바꾸기·강체 운동과 곡률]]의 (1)의 (iii)에 의해 $H_{\tilde{\mathbf{x}}}(q) = \varepsilon H$이고 $K_{\tilde{\mathbf{x}}}(q) = K$이다. 두 쪽이 모두 $\varepsilon$배가 된다.
:::
