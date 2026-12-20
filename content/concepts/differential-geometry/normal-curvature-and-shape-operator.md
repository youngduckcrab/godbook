---
title: 법곡률은 방향에만 의존한다
title_en: Normal Curvature Depends Only on the Direction
aliases: [법곡률과 모양 연산자, 법곡률과 제2 기본 형식, normal curvature and the shape operator, normal curvature depends only on the tangent direction]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 위의 곡선의 법곡률은 그 점의 모양 연산자를 곡선의 단위 접벡터에 쓴 값과 단위 접벡터의 내적이고, 매개변수 평면에서는 제2 기본 형식의 이차식을 제1 기본 형식의 이차식으로 나눈 것이다. 따라서 법곡률은 곡선이 지나는 점과 접선의 방향만으로 정해지고, 거꾸로 접평면의 단위벡터마다 그 방향으로 지나는 곡선이 있다. 측지 곡률은 그렇지 않다."
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, interval, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, linear-map, cross-product, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, curve-on-a-parametrized-surface, second-fundamental-form, shape-operator, examples-of-shape-operator, angle-and-orthogonal-parametrization, darboux-frame, normal-and-geodesic-curvature]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.5 앞 문단, p.51; Example 6, p.49; 2.2 Exercises, 연습문제 3, p.53; 1.1 Examples, Arclength Parametrization, p.3"
    checked: original
    note: "출처는 호의 길이로 매개화된 곡선 α 가 α(0) = P, α′(0) = V 일 때 p.45 의 계산이 II_P(V, V) = κN·n 을 준다고 하고, 이것을 법곡률 κ_n 이라 부른 뒤 'What is remarkable about this formula is that it shows that the normal curvature depends only on the direction of α at P and otherwise not on the curve' 라고 적는다. (1)과 (2)가 이것을 일반 속력으로 진술한 것이다. 출처의 II_P(V, V) 는 S_P(V)·V 이고(p.46), S_P 는 이 사이트의 모양 연산자와 같은 부호의 선형사상이다. 'κ_n can be computed just from the second fundamental form II of M' 이라는 문장이 (1)의 셋째 식에 해당한다. 예시 '안장 위에서 같은 방향으로 지나는 두 곡선'의 안장은 출처 p.49 의 Example 6 'the saddle surface x(u, v) = (u, v, uv)' 와 같은 곡면이고, 출처는 거기서 모양 연산자를 계산한다. 확인 질문 '반지름 r 인 원기둥 위의 곡선의 법곡률이 1/(2r) 이 되는 접선의 방향은?' 의 원기둥은 출처 2.2 Exercises 연습문제 3 a (p.53)의 'the cylinder: x(u, v) = (a cos u, a sin u, v)' 와 같은 곡면(좌표의 순서만 다르다)이고, 그 확인 질문의 나선은 출처 p.3 의 원기둥 위의 나선과 같은 곡선이다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, A Darboux frame, 11.1 Proposition 과 그 앞뒤 문단, p.99, surfaces-curvature.tex:493–517"
    checked: original
    note: "출처는 0 = ⟨tan(s), Norm(s)⟩′ = ⟨tan′(s), Norm(s)⟩ + ⟨tan(s), Norm′(s)⟩ 을 써서 11.1 Proposition 'k_n(s₀) = ⟨Shape_p(v), v⟩' 를 단위 속력 곡선에 대해 얻고, 'the normal curvature of a smooth curve in Σ is completely determined by the velocity vector v' 이므로 법곡률을 k_v 로도 쓴다고 적는다. (1)의 증명이 같은 길이다. 출처는 이 식으로 'for any unit vector v in T_p' 에 k_v 를 정한다. 이 항목은 k_v 라는 기호를 두지 않고 ⟨Shape_𝐱(p)(v), v⟩ 로 쓰며, (3)은 v 마다 c_v(s) = p + s(a, b) 가 그 방향으로 지나는 곡선이라는 것을 진술에 두어 이 값이 곡선의 법곡률임을 보인다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$와 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 것이다. 구간은 [[interval]], 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이다.

다음이 성립한다.

1. (모양 연산자로 쓴 법곡률) $J$가 구간이고 $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이며, $\gamma = \mathbf{x} \circ c$, $t \in J$, $p = c(t)$라 하자. 그러면
   $$
   \begin{aligned}
   &\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) \\
   &\quad = \lVert \gamma'(t) \rVert^{-2} \\
   &\qquad \cdot \bigl\langle \operatorname{Shape}_{\mathbf{x}}(p)\bigl(\gamma'(t)\bigr),\ \gamma'(t) \bigr\rangle \\
   &\quad = \bigl\langle \operatorname{Shape}_{\mathbf{x}}(p)\bigl(\mathbf{t}_\gamma(t)\bigr),\ \mathbf{t}_\gamma(t) \bigr\rangle
   \end{aligned}
   $$
   이다. $c_1$, $c_2$가 $c$의 성분 함수이고 그 도함수를 $t$에서의 값으로, $E$, $F$, $G$, $L$, $M$, $N$을 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값으로 쓰면
   $$
   \begin{aligned}
   &\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) \\
   &= \frac{L(c_1')^2 + 2Mc_1'c_2' + N(c_2')^2}{E(c_1')^2 + 2Fc_1'c_2' + G(c_2')^2}
   \end{aligned}
   $$
   이다. 또 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert = -\bigl\langle (\nu_{\mathbf{x}} \circ c)'(t),\ \mathbf{t}_\gamma(t) \bigr\rangle$이다.
2. (방향에만 의존한다) (1)의 $c$, $t$, $p$에 대하여, $J'$이 구간이고 $d : J' \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이며, $s \in J'$에서 $d(s) = p$이고 $0$이 아닌 실수 $\lambda$에 대해 $(\mathbf{x} \circ d)'(s) = \lambda\,(\mathbf{x} \circ c)'(t)$라 하자. 그러면
   $$
   \kappa_{\mathrm{n}}^{\mathbf{x}}[d](s) = \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)
   $$
   이다. 조건 $(\mathbf{x} \circ d)'(s) = \lambda\,(\mathbf{x} \circ c)'(t)$는 $d'(s) = \lambda\,c'(t)$와 같다. 곧 법곡률은 곡선이 지나는 매개변수 영역의 점과, 그 점에서의 속도가 생성하는 직선만으로 정해진다.
3. (단위 접벡터마다 곡선이 있다) $p \in U$이고 $v \in T_p\mathbf{x}$, $\lVert v \rVert = 1$이라 하자. 접평면의 (1)에 의해 $v = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$인 실수 $a$, $b$가 있고, $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 양수 $\rho$가 있다. $r = \rho(\lVert (a, b) \rVert + 1)^{-1}$로 두고 $c_v : (-r, r) \to \mathbb{R}^2$를 $c_v(s) = p + s(a, b)$로 정하자(글자 $c_v$는 이 번호 안에서만 쓴다). 그러면 $c_v$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고, $c_v(0) = p$, $(\mathbf{x} \circ c_v)'(0) = v$이며
   $$
   \kappa_{\mathrm{n}}^{\mathbf{x}}[c_v](0) = \bigl\langle \operatorname{Shape}_{\mathbf{x}}(p)(v),\ v \bigr\rangle
   $$
   이다. 따라서 $p \in U$에서, $c(t) = p$인 (1)의 곡선 $c$와 $t$ 전체에 걸친 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$ 전체의 집합은
   $$
   \begin{aligned}
   \bigl\{ &\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle : \\
   &v \in T_p\mathbf{x},\ \lVert v \rVert = 1 \bigr\}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\mathbf{x}$ be a $C^2$ regular parametrized surface.
1. For a $C^2$ regular curve $c$ in $U$ with $\gamma = \mathbf{x} \circ c$ and $p = c(t)$, the normal curvature $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$ equals $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\gamma'(t)), \gamma'(t) \rangle / \lVert \gamma'(t) \rVert^2$ and also $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\mathbf{t}_\gamma(t)), \mathbf{t}_\gamma(t) \rangle$, which in coordinates is $(L(c_1')^2 + 2Mc_1'c_2' + N(c_2')^2)/(E(c_1')^2 + 2Fc_1'c_2' + G(c_2')^2)$. Also $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)\lVert \gamma'(t) \rVert = -\langle (\nu_{\mathbf{x}} \circ c)'(t), \mathbf{t}_\gamma(t) \rangle$.
2. If another such curve $d$ passes through the same point $p$ at $s$ with velocity $\lambda$ times that of $\gamma$ ($\lambda \ne 0$), equivalently $d'(s) = \lambda c'(t)$, then the two normal curvatures agree. Thus the normal curvature depends only on the point and the tangent line.
3. For every unit vector $v \in T_p\mathbf{x}$ the straight curve $s \mapsto p + s(a, b)$, where $v = a\partial_1\mathbf{x}(p) + b\partial_2\mathbf{x}(p)$, has velocity $v$ at $0$ and normal curvature $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle$ there. Hence the set of normal curvatures of curves through $p$ is $\{\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle : v \in T_p\mathbf{x}, \lVert v \rVert = 1\}$.
:::

## 직관

법곡률은 곡선의 가속도에서 바늘 쪽 성분을 잰 것인데, 가속도는 곡선을 두 번 미분한 것이라 곡선마다 제멋대로일 것 같습니다. 그런데 곡선이 곡면을 떠나지 않으므로 속도는 늘 바늘과 수직이고, 이 수직 관계를 미분하면 "가속도의 바늘 쪽 성분"이 "속도 방향으로 갈 때 바늘이 기우는 정도"로 바뀝니다. 바늘이 기우는 정도는 3단원의 모양 연산자가 이미 점마다 정해 둔 것이고, 곡선에서 필요한 것은 속도뿐입니다. 그래서 같은 점을 같은 방향으로 지나는 곡선은 모양이 아무리 달라도 법곡률이 같습니다.

속도의 크기나 부호는 상관이 없습니다. 속도를 $\lambda$배 하면 분자 $\langle \operatorname{Shape}(\gamma'), \gamma' \rangle$와 분모 $\lVert \gamma' \rVert^2$이 모두 $\lambda^2$배가 되기 때문입니다. 남는 것은 접선의 방향 하나이고, 방향은 접평면의 단위벡터 $v$로 나타낼 수 있으므로 법곡률을 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle$라는 $v$의 함수로 보게 됩니다. 이 함수의 최솟값과 최댓값이 4단원의 주곡률이었습니다.

측지 곡률에는 이런 일이 없습니다. 접평면 안에서 옆으로 꺾이는 정도는 운전자가 정하는 것이라 곡면이 미리 정해 두지 않습니다(아래 반례).

## 증명

:::idea
곡선의 속도는 늘 접평면에 있으므로 $\langle \gamma'(s), \nu_{\mathbf{x}}(c(s)) \rangle = 0$이다. 이것을 $s = t$에서 미분하고, 바늘을 곡선을 따라 미분한 것이 모양 연산자의 값에 $-1$을 곱한 것이라는 사실(모양 연산자의 (2))을 넣는다. 좌표 꼴은 모양 연산자의 (3)과 제1 기본 형식의 계산이다.
:::

:::hint[힌트 1]
$\langle \gamma', \nu_{\mathbf{x}} \circ c \rangle$은 어떤 함수인가?
:::

:::hint[힌트 2]
곱의 미분법으로 그 도함수를 쓰면 $\langle \gamma''(t), \nu_{\mathbf{x}}(c(t)) \rangle$와 $\langle \gamma'(t), (\nu_{\mathbf{x}} \circ c)'(t) \rangle$이 나온다. 뒤의 것에 모양 연산자의 (2)를 쓴다.
:::

:::proof
**(1)** [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 정의 문단에 의해 $\gamma$는 $2$번 연속미분가능한 정칙 곡선이다. 모든 $s \in J$에서 접평면의 (2)의 (i)에 의해 $\gamma'(s) \in T_{c(s)}\mathbf{x}$이고, [[unit-normal-of-parametrized-surface|단위 법벡터]]의 (1)에 의해 $\nu_{\mathbf{x}}(c(s))$는 $T_{c(s)}\mathbf{x}$의 모든 원소와 수직이므로, 실함수 $\langle \gamma', \nu_{\mathbf{x}} \circ c \rangle : J \to \mathbb{R}$는 값이 늘 $0$이다. $\gamma'$은 $t$에서 미분가능하고, [[shape-operator|모양 연산자]]의 (2)에 의해 $\nu_{\mathbf{x}} \circ c$도 $t$에서 미분가능하며 $(\nu_{\mathbf{x}} \circ c)'(t) = -\operatorname{Shape}_{\mathbf{x}}(p)(\gamma'(t))$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)의 내적의 미분 규칙과, 값이 늘 $0$인 함수의 도함수가 $0$이라는 것에서
$$
\begin{aligned}
0 &= \langle \gamma''(t), \nu_{\mathbf{x}}(p) \rangle \\
&\quad + \bigl\langle \gamma'(t), (\nu_{\mathbf{x}} \circ c)'(t) \bigr\rangle \\
&= \langle \gamma''(t), \nu_{\mathbf{x}}(p) \rangle \\
&\quad - \bigl\langle \gamma'(t), \operatorname{Shape}_{\mathbf{x}}(p)(\gamma'(t)) \bigr\rangle
\end{aligned}
$$
이다. 따라서 $\langle \gamma''(t), \nu_{\mathbf{x}}(p) \rangle = \langle \operatorname{Shape}_{\mathbf{x}}(p)(\gamma'(t)), \gamma'(t) \rangle$이고, 양쪽을 $\lVert \gamma'(t) \rVert^2$으로 나누면 첫 등식이다. $\gamma'(t) = \lVert \gamma'(t) \rVert\,\mathbf{t}_\gamma(t)$이고([[regular-curve|정칙 곡선]]의 (1)의 (i)) $\operatorname{Shape}_{\mathbf{x}}(p)$는 선형사상이므로 분자는 $\lVert \gamma'(t) \rVert^2 \langle \operatorname{Shape}_{\mathbf{x}}(p)(\mathbf{t}_\gamma(t)), \mathbf{t}_\gamma(t) \rangle$이고, 둘째 등식이 나온다.

좌표 꼴: [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 $\gamma'(t) = c_1'\,\partial_1 \mathbf{x}(p) + c_2'\,\partial_2 \mathbf{x}(p)$이므로, 모양 연산자의 (3)을 $h = k = c'(t)$에 쓰면 분자는 $L(c_1')^2 + 2Mc_1'c_2' + N(c_2')^2$이다. 같은 항목의 (2)의 (i)에 의해 분모 $\lVert \gamma'(t) \rVert^2$은 $E(c_1')^2 + 2Fc_1'c_2' + G(c_2')^2$이다.

마지막 식: $(\nu_{\mathbf{x}} \circ c)'(t) = -\operatorname{Shape}_{\mathbf{x}}(p)(\gamma'(t)) = -\lVert \gamma'(t) \rVert\,\operatorname{Shape}_{\mathbf{x}}(p)(\mathbf{t}_\gamma(t))$이므로 $-\langle (\nu_{\mathbf{x}} \circ c)'(t), \mathbf{t}_\gamma(t) \rangle = \lVert \gamma'(t) \rVert\,\langle \operatorname{Shape}_{\mathbf{x}}(p)(\mathbf{t}_\gamma(t)), \mathbf{t}_\gamma(t) \rangle$이고, 둘째 등식에 의해 이것은 $\lVert \gamma'(t) \rVert\,\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$이다.

(좌표 꼴은 법곡률과 측지 곡률의 (5)로도 얻는다. 그 식의 $\gamma''(t)$와 $\nu_{\mathbf{x}}(p)$의 내적을 잡으면 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$의 항은 단위 법벡터의 (1)에 의해 사라지고, 남는 세 항의 계수가 [[second-fundamental-form|제2 기본 형식]]의 정의와 (2)에 의해 $L$, $M$, $N$이다.)

**(2)** 조건의 동치부터 보자. 매개 곡면 위의 곡선의 (1)에 의해 $(\mathbf{x} \circ d)'(s) = d_1'(s)\,\partial_1 \mathbf{x}(p) + d_2'(s)\,\partial_2 \mathbf{x}(p)$이고 $\lambda\,(\mathbf{x} \circ c)'(t) = \lambda c_1'(t)\,\partial_1 \mathbf{x}(p) + \lambda c_2'(t)\,\partial_2 \mathbf{x}(p)$이다. 접평면의 (1)에 의해 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$에 관한 계수는 하나뿐이므로, 두 벡터가 같은 것은 정확히 $d'(s) = \lambda c'(t)$일 때이다. 이제 (1)을 $d$, $s$에 쓰면 $\operatorname{Shape}_{\mathbf{x}}(p)$가 선형사상이므로
$$
\begin{aligned}
&\kappa_{\mathrm{n}}^{\mathbf{x}}[d](s) \\
&\quad = \frac{\lambda^2 \langle \operatorname{Shape}_{\mathbf{x}}(p)(\gamma'(t)), \gamma'(t) \rangle}{\lambda^2 \lVert \gamma'(t) \rVert^2} \\
&\quad = \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)
\end{aligned}
$$
이다. $\lambda \ne 0$이므로 약분할 수 있다.

**(3)** $v \ne 0_{\mathbb{R}^3}$이므로 $(a, b) \ne 0_{\mathbb{R}^2}$이다. [[open-set-in-metric-space|거리공간의 열린집합]]의 정의에 의해 $\rho$가 있고, 접평면의 (2)의 (ii)에 의해 $r > 0$이며 $c_v$의 값은 모두 $U$에 있고 $c_v(0) = p$, $(\mathbf{x} \circ c_v)'(0) = v$이다. 정칙 곡선의 (4)의 (i)에 의해 $c_v$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, 특히 $2$번 연속미분가능한 정칙 곡선이다. (1)을 $c_v$와 $t = 0$에 쓰면 $\lVert v \rVert = 1$이므로 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c_v](0) = \langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle$이다. 집합의 등식: $c(t) = p$이면 (1)의 둘째 등식에 의해 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$는 $v = \mathbf{t}_\gamma(t)$에서의 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle$이고, 이 $v$는 $T_p\mathbf{x}$의 단위벡터이다. 거꾸로 $T_p\mathbf{x}$의 단위벡터 $v$마다 $c_v$가 그 값을 법곡률로 갖는다.
:::

## 예시와 반례

:::example[안장 위에서 같은 방향으로 지나는 두 곡선]
[[examples-of-shape-operator|모양 연산자의 예]]의 (3)의 안장 $\mathbf{x}(p) = (p_1, p_2, p_1p_2)$를 보자. 원점에서 $\partial_1 \mathbf{x}(0) = e_1$, $\partial_2 \mathbf{x}(0) = e_2$, $\nu_{\mathbf{x}}(0) = e_3$이고 $E = G = 1$, $F = 0$, $L = N = 0$, $M = 1$이다($\partial_2 \partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_1 \partial_1 \mathbf{x}(p) = \partial_2 \partial_2 \mathbf{x}(p) = 0_{\mathbb{R}^3}$). 두 곡선 $c(t) = (t, t)$와 $d(t) = (t, t + t^2)$는 모두 $t = 0$에서 원점을 지나고 $c'(0) = d'(0) = (1, 1)$이다. 위에 놓인 곡선은
$$
\begin{aligned}
(\mathbf{x} \circ c)(t) &= (t,\ t,\ t^2), \\
(\mathbf{x} \circ d)(t) &= (t,\ t + t^2,\ t^2 + t^3)
\end{aligned}
$$
이고, $t = 0$에서 둘 다 속도가 $(1, 1, 0)$이며 가속도는 각각 $(0, 0, 2)$와 $(0, 2, 2)$이다. 법곡률을 정의대로 계산하면 둘 다 가속도와 $e_3$의 내적 $2$를 속력의 제곱 $2$로 나눈 $1$이다. (1)의 좌표 꼴로도 $(2M \cdot 1 \cdot 1)/(E + G) = 1$이다. 모양 연산자의 예의 (3)에 의해 원점에서 $\operatorname{Shape}_{\mathbf{x}}(0)$은 $e_1 + e_2$를 그 자신으로 보내므로, $v = 2^{-1/2}(1, 1, 0)$에서 $\langle \operatorname{Shape}_{\mathbf{x}}(0)(v), v \rangle = 1$이고 (3)과도 맞다.
:::

:::counterexample[안장 위 두 곡선의 측지 곡률]
위 예시의 두 곡선은 같은 점을 같은 방향으로 지나고 법곡률이 같지만, 측지 곡률은 다르다. $t = 0$에서 두 곡선의 단위 접벡터는 모두 $2^{-1/2}(1, 1, 0)$이고 $e_3 \times 2^{-1/2}(1, 1, 0) = 2^{-1/2}(-1, 1, 0)$이므로
$$
\begin{aligned}
\kappa_{\mathrm{g}}^{\mathbf{x}}[c](0) &= \frac{\langle (0, 0, 2),\ (-1, 1, 0) \rangle}{2\sqrt{2}} \\
&= 0, \\
\kappa_{\mathrm{g}}^{\mathbf{x}}[d](0) &= \frac{\langle (0, 2, 2),\ (-1, 1, 0) \rangle}{2\sqrt{2}} \\
&= \frac{\sqrt{2}}{2}
\end{aligned}
$$
이다. 곡률도 다르다: [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (3)에 의해 $\kappa_{\mathbf{x} \circ c}(0)^2 = 0 + 1 = 1$이고 $\kappa_{\mathbf{x} \circ d}(0)^2 = \tfrac{1}{2} + 1 = \tfrac{3}{2}$이다. 곧 (2)의 결론은 측지 곡률과 곡률에서는 성립하지 않는다.
:::

## 확인 질문

:::check[반지름 r 인 원기둥 위의 곡선의 법곡률이 1/(2r) 이 되는 접선의 방향은?]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥에서 모양 연산자의 예의 (2)에 의해 $E = 1$, $F = 0$, $G = r^2$, $L = M = 0$, $N = r$이다. (1)에 의해 $c'(t) = (\alpha, \beta)$인 곡선의 법곡률은
$$
\frac{r\beta^2}{\alpha^2 + r^2\beta^2}
$$
이다. 이것이 $1/(2r)$인 것은 $2r^2\beta^2 = \alpha^2 + r^2\beta^2$, 곧 $\alpha^2 = r^2\beta^2$일 때이다. 이때 속도 $\alpha\,\partial_1 \mathbf{x} + \beta\,\partial_2 \mathbf{x}$에서 두 성분 $\alpha\,\partial_1 \mathbf{x}$와 $\beta\,\partial_2 \mathbf{x}$의 길이 $|\alpha|$와 $r|\beta|$가 같으므로, [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (1)의 (i)로 계산하면 속도와 모선 방향 $\partial_1 \mathbf{x}$ 사이의 각은 $\pi/4$나 $3\pi/4$이다. 예를 들어 $c(t) = (rt, t)$가 주는 나선 $(r\cos t,\ r\sin t,\ rt)$의 법곡률은 모든 $t$에서 $1/(2r)$이다. 법곡률은 모선 방향($\beta = 0$)에서 $0$, 수평 방향($\alpha = 0$)에서 $1/r$이다.
:::

:::check[모양 연산자가 영사상인 점을 지나는 곡선의 법곡률은?]
(1)에 의해 $\operatorname{Shape}_{\mathbf{x}}(p)$가 영사상이면 $c(t) = p$인 모든 곡선에서 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = 0$이다. 예를 들어 평면에서는 [[shape-operator|모양 연산자]]의 (5)의 (i)에 의해 모든 점이 그렇고, [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 예시 '평면 위의 곡선'의 계산과 맞다. 이때도 곡선의 곡률은 $0$이 아닐 수 있다. 평면 위의 원은 곡률이 반지름의 역수이다.
:::
