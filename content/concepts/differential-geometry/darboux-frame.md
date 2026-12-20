---
title: 다르부 틀
title_en: Darboux Frame
aliases: [다르부 틀, Darboux frame, 곡면 위 곡선의 다르부 틀]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 위의 정칙 곡선의 각 점에서 곡선의 단위 접벡터, 곡면의 단위 법벡터와 단위 접벡터의 외적, 곡면의 단위 법벡터를 차례로 늘어놓은 세 벡터를 다르부 틀이라 한다. 다르부 틀은 양의 방향 정규직교 기저이고 앞의 두 벡터는 접평면의 정규직교 기저이다. 둘째 벡터는 접평면에서 단위 접벡터를 직각으로 돌린 것이다. 곡선을 거꾸로 돌거나, 곡면의 매개변수를 바꾸거나, 강체 운동으로 옮기면 틀의 벡터가 어떻게 바뀌는지도 적는다."
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, inner-product-space, orthonormal-basis, determinant, interval, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, cross-product, positively-oriented-orthonormal-basis, rigid-motion-of-rn, frenet-frame, orthogonal-complement, cosine-and-sine, derivatives-of-cosine-and-sine, k-times-continuously-differentiable, jacobian-matrix, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, curve-on-a-parametrized-surface, change-of-parameters-of-a-surface]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Figure 4.3 과 그 앞뒤 문단, p.70; 3.3 Surface Theory with Differential Forms, p.103"
    checked: original
    note: "출처는 호의 길이로 매개화된 곡선 α 에 대하여 'the Darboux frame for α, which takes into account the fact that α lies on the surface M' 를 두고, 'the right-handed orthonormal basis {T, n × T, n}; note that the first two vectors give a basis for T_P M' 이라고 적는다. 이 항목의 정의와 (1), (2)의 첫 문장이 이것이다. 출처의 n 은 곡면의 단위 법벡터, T 는 곡선의 단위 접벡터이고, Figure 4.3 'The Frenet and Darboux frames' 가 두 틀을 함께 그린다. 이 항목은 곡선이 호의 길이로 매개화되었다고 가정하지 않는다. 출처는 매개화를 C³ 이고 단사로 가정한다(2.1 Definition, p.35). 3.3절(p.103)은 다르부 틀을 'a moving frame for the surface adapted so that e₁ is tangent to the curve' 로 다시 쓴다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, A Darboux frame, p.98, surfaces-curvature.tex:449–475"
    checked: original
    note: "출처는 매끄러운 곡면 Σ 위의 단위 속력 곡선 γ 에 대하여 tan(s), Norm(s) 가 수직이므로 'there is a unique unit vector μ(s) such that tan(s), μ(s), Norm(s) is an oriented orthonormal basis; it is called the Darboux frame of γ in Σ' 라고 정의하고, μ(s) 가 접평면에 있으며 'a counterclockwise rotation of tan(s) by the angle π/2 in the tangent plane' 이고 μ(s) = Norm(s) × tan(s) 로도 정의할 수 있다고 적는다. (3)이 이 '직각 돌리기'를 접평면의 모든 벡터에 대해 진술한 것이다. 이 항목은 둘째 벡터에 기호를 두지 않고 늘 ν_𝐱(c(t)) × 𝐭_γ(t) 로 쓴다. 출처는 'Without loss of generality, we may assume that γ is unit-speed' 라고 하고 단위 속력 곡선에서만 말한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], $\mathbf{x}$ 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 것이다. 구간은 [[interval]], 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 가역 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 것이다. 외적 $\times$와 행렬 $[u \; v \; w]$는 [[cross-product|외적]], 양의 방향 정규직교 기저는 [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]], 정규직교 기저는 [[orthonormal-basis|정규직교 기저]], 강체 운동과 그 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]], 매개변수 바꾸기와 야코비 행렬 $[D\varphi(q)]$는 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $J$는 구간이다. 접평면 $T_p\mathbf{x}$는 [[inner-product-space|내적공간]]의 (4)에 의해 $\mathbb{R}^3$의 표준내적을 제한한 내적으로 내적공간이다.

**다르부 틀.** $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고, $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $1$번 연속미분가능한 정칙 곡선이라 하자. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (2)의 (iii)에 의해 $\gamma = \mathbf{x} \circ c$는 $1$번 연속미분가능한 정칙 곡선이다. $t \in J$에서 길이 $3$인 벡터의 열
$$
\begin{gathered}
\mathbf{t}_\gamma(t), \\
\nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t), \\
\nu_{\mathbf{x}}(c(t))
\end{gathered}
$$
을 $c$가 주는 $\mathbf{x}$ 위의 곡선의 $t$에서의 **다르부 틀**(Darboux frame)이라 한다. 다르부 틀은 $\gamma$만으로 정해지지 않고 $\mathbf{x}$와 $c$에 따라 정해진다. 둘째 벡터에는 따로 기호를 두지 않는다.

다음이 성립한다. (1)–(6)에서 $\mathbf{x}$, $c$, $\gamma$는 위와 같다.

1. (양의 방향 정규직교 기저) $t \in J$이고 $u = \mathbf{t}_\gamma(t)$, $w = \nu_{\mathbf{x}}(c(t))$로 두자(글자 $u$, $w$는 (1)과 (2)에서만 쓴다). 다르부 틀 $u$, $w \times u$, $w$는 $\mathbb{R}^3$의 양의 방향 정규직교 기저이다. 곧 $\det [u \;\; w \times u \;\; w] = 1$이다. 또
   $$
   \begin{gathered}
   u \times (w \times u) = w, \\
   (w \times u) \times w = u
   \end{gathered}
   $$
   이고, 모든 $x \in \mathbb{R}^3$에서
   $$
   \begin{aligned}
   x ={}& \langle x, u \rangle\,u \\
   &+ \langle x, w \times u \rangle\,(w \times u) \\
   &+ \langle x, w \rangle\,w
   \end{aligned}
   $$
   이다.
2. (접평면의 정규직교 기저) (1)의 $t$, $u$, $w$에 대하여 $u$, $w \times u$는 내적공간 $T_{c(t)}\mathbf{x}$의 정규직교 기저이다. 따라서 모든 $v \in T_{c(t)}\mathbf{x}$에서 $v = \langle v, u \rangle\,u + \langle v, w \times u \rangle\,(w \times u)$이다. 또 $v \in T_{c(t)}\mathbf{x}$가 $\lVert v \rVert = 1$이고 $\langle v, u \rangle = 0$인 것은 정확히 $v = w \times u$이거나 $v = -(w \times u)$일 때이다.
3. (접평면에서 직각 돌리기) $p \in U$이고 $v \in T_p\mathbf{x}$라 하자.
   - (i) $\nu_{\mathbf{x}}(p) \times v \in T_p\mathbf{x}$이고, $\lVert \nu_{\mathbf{x}}(p) \times v \rVert = \lVert v \rVert$, $\langle \nu_{\mathbf{x}}(p) \times v, v \rangle = 0$이며 $\nu_{\mathbf{x}}(p) \times (\nu_{\mathbf{x}}(p) \times v) = -v$이다.
   - (ii) $a$, $b$가 내적공간 $T_p\mathbf{x}$의 정규직교 기저이고 $\det [a \;\; b \;\; \nu_{\mathbf{x}}(p)] = 1$이면 $\nu_{\mathbf{x}}(p) \times a = b$이고 $\nu_{\mathbf{x}}(p) \times b = -a$이다.
   다르부 틀의 둘째 벡터는 첫째 벡터 $\mathbf{t}_\gamma(t) \in T_{c(t)}\mathbf{x}$를 (i)처럼 돌린 것이다.
4. (미분 횟수) $k \ge 2$인 정수 $k$에서 $\mathbf{x}$와 $c$가 $k$번 연속미분가능하면, $t$에서의 값이 각각 $\mathbf{t}_\gamma(t)$, $\nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t)$, $\nu_{\mathbf{x}}(c(t))$인 세 곡선 $J \to \mathbb{R}^3$은 $k - 1$번 연속미분가능하다. 특히 연속미분가능하다.
5. (다시 매기기) $K$가 구간이고 $h : K \to J$가 $1$번 연속미분가능한 가역 다시 매기기이며, $h$가 방향을 지키면 $\varepsilon = 1$, 뒤집으면 $\varepsilon = -1$이라 하자. 그러면 $c \circ h : K \to \mathbb{R}^2$는 값이 모두 $U$에 있는 $1$번 연속미분가능한 정칙 곡선이고 $\mathbf{x} \circ (c \circ h) = \gamma \circ h$이며, 모든 $s \in K$에서 $c \circ h$가 주는 $\mathbf{x}$ 위의 곡선의 $s$에서의 다르부 틀은
   $$
   \begin{gathered}
   \varepsilon\,\mathbf{t}_\gamma(h(s)), \\
   \varepsilon\,\bigl(\nu_{\mathbf{x}}(c(h(s))) \times \mathbf{t}_\gamma(h(s))\bigr), \\
   \nu_{\mathbf{x}}(c(h(s)))
   \end{gathered}
   $$
   이다. 곧 $c$의 $h(s)$에서의 다르부 틀의 앞의 두 벡터에 $\varepsilon$을 곱한 것이다.
6. (매개변수 바꾸기) $V$가 $\mathbb{R}^2$의 열린집합이고, $\varphi : V \to \mathbb{R}^2$가 $1$번 연속미분가능하며 모든 $q \in V$에서 $\varphi(q) \in U$이고 $\det\,[D\varphi(q)] \ne 0$이라 하자. [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (2)의 (i)에 의해 $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi : V \to \mathbb{R}^3$은 정칙 매개 곡면이다. $\tilde{c} : J \to \mathbb{R}^2$가 값이 모두 $V$에 있는 $1$번 연속미분가능한 정칙 곡선이고 $c = \varphi \circ \tilde{c}$라 하자. 그러면 $c$는 값이 모두 $U$에 있는 $1$번 연속미분가능한 정칙 곡선이고 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ c$이다. $t \in J$에서 $\det\,[D\varphi(\tilde{c}(t))] > 0$이면 $\varepsilon = 1$, $< 0$이면 $\varepsilon = -1$로 두면, $\tilde{c}$가 주는 $\tilde{\mathbf{x}}$ 위의 곡선의 $t$에서의 다르부 틀은
   $$
   \begin{gathered}
   \mathbf{t}_\gamma(t), \\
   \varepsilon\,\bigl(\nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t)\bigr), \\
   \varepsilon\,\nu_{\mathbf{x}}(c(t))
   \end{gathered}
   $$
   이다. 여기서 $\gamma = \mathbf{x} \circ c$이다.
7. (제한, 강체 운동, 수배) $\mathbf{x}$, $c$, $\gamma$가 위와 같고 $t \in J$라 하자.
   - (i) $V \subseteq U$가 열린집합이고 $c$의 값이 모두 $V$에 있으면, $c$가 주는 $\mathbf{x}|_V$ 위의 곡선의 $t$에서의 다르부 틀은 $c$가 주는 $\mathbf{x}$ 위의 곡선의 것과 같다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + b$이면, $(f \circ \mathbf{x}) \circ c = f \circ \gamma$이고 $c$가 주는 $f \circ \mathbf{x}$ 위의 곡선의 $t$에서의 다르부 틀은
     $$
     \begin{gathered}
     Q\,\mathbf{t}_\gamma(t), \\
     Q\bigl(\nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t)\bigr), \\
     (\det Q)\,Q\,\nu_{\mathbf{x}}(c(t))
     \end{gathered}
     $$
     이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면, $(a\mathbf{x} + b) \circ c$는 $t$에서의 값이 $a\gamma(t) + b$인 곡선이고, $c$가 주는 $a\mathbf{x} + b$ 위의 곡선의 $t$에서의 다르부 틀은 $c$의 다르부 틀의 앞의 두 벡터에 $a/|a|$를 곱하고 셋째 벡터는 그대로 둔 것이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a regular parametrized surface and let $c : J \to U$ be a $C^1$ regular curve, so that $\gamma = \mathbf{x} \circ c$ is a regular curve. At $t \in J$ the Darboux frame is the triple $\mathbf{t}_\gamma(t)$, $\nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t)$, $\nu_{\mathbf{x}}(c(t))$.
1. It is a positively oriented orthonormal basis of $\mathbb{R}^3$, with the corresponding cross product relations and expansion.
2. Its first two vectors form an orthonormal basis of $T_{c(t)}\mathbf{x}$; the unit tangent vectors orthogonal to $\mathbf{t}_\gamma(t)$ are exactly $\pm \nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t)$.
3. For $v \in T_p\mathbf{x}$, $\nu_{\mathbf{x}}(p) \times v$ is the tangent vector obtained by rotating $v$ through a right angle: it has the same length, is orthogonal to $v$, and $\nu_{\mathbf{x}}(p) \times (\nu_{\mathbf{x}}(p) \times v) = -v$. If $a, b$ is an orthonormal basis of $T_p\mathbf{x}$ with $\det[a \; b \; \nu_{\mathbf{x}}(p)] = 1$, then $\nu_{\mathbf{x}}(p) \times a = b$ and $\nu_{\mathbf{x}}(p) \times b = -a$.
4. If $\mathbf{x}$ and $c$ are $C^k$ with $k \ge 2$, the three frame vectors are $C^{k-1}$ curves.
5. Reparametrizing $c$ by $h$ multiplies the first two vectors by the sign of $h'$.
6. Changing the parameters of the surface by $\varphi$ multiplies the last two vectors by the sign of $\det[D\varphi]$.
7. Restriction leaves the frame unchanged; a rigid motion $y \mapsto Qy + b$ sends it to $Q\mathbf{t}_\gamma$, $Q(\nu_{\mathbf{x}} \times \mathbf{t}_\gamma)$, $(\det Q)Q\nu_{\mathbf{x}}$; for $a\mathbf{x} + b$ the first two vectors are multiplied by $a/|a|$.
:::

## 직관

곡선 강의의 [[frenet-frame|프레네 틀]]은 곡선 하나만 보고 만든 틀입니다. 곡선이 곡면 위에 있으면 곡면이 주는 방향이 하나 더 생깁니다. 곡면의 바늘 $\nu_{\mathbf{x}}$입니다. 곡선의 진행 방향 $\mathbf{t}_\gamma$는 접평면에 있으므로 바늘과 수직이고, 남은 한 방향은 두 벡터에 모두 수직인 $\nu_{\mathbf{x}} \times \mathbf{t}_\gamma$로 채웁니다. 이것은 접평면 안에서 진행 방향을 직각으로 돌린 것, 곧 곡선이 접평면 안에서 "왼쪽"으로 꺾이는 쪽입니다. 어느 쪽이 왼쪽인지는 바늘이 정합니다. 바늘을 뒤집으면 왼쪽과 오른쪽이 바뀝니다((6)).

프레네 틀과 달리 다르부 틀은 곡률이 $0$인 점에서도 정의되고, 곡선이 한 번만 연속미분가능해도 정의됩니다. 이 틀에 곡선의 가속도를 나누어 적으면, 곡면에 수직인 성분과 접평면 안에서 옆으로 꺾이는 성분이 따로 보입니다. 다음 항목 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]이 이 두 성분입니다.

## 증명

:::idea
$\mathbf{t}_\gamma(t)$는 접평면에 있고 $\nu_{\mathbf{x}}(c(t))$는 접평면에 수직인 단위벡터이므로 두 벡터는 정규직교 열이다. 양의 방향 정규직교 기저의 (3)으로 셋째 벡터를 외적으로 채우고, (5)로 순서를 돌린다. (5)–(7)은 단위 접벡터와 단위 법벡터가 각각 어떻게 바뀌는지를 이미 있는 항목에서 읽어 외적에 넣는다.
:::

:::proof
**(1)** 접평면의 (2)의 (i)에 의해 $\gamma'(t) \in T_{c(t)}\mathbf{x}$이고, $u = \lVert \gamma'(t) \rVert^{-1}\gamma'(t)$이므로 $u \in T_{c(t)}\mathbf{x}$이며 [[regular-curve|정칙 곡선]]의 (1)의 (i)에 의해 $\lVert u \rVert = 1$이다. 단위 법벡터의 (1)에 의해 $\lVert w \rVert = 1$이고 $w$는 $T_{c(t)}\mathbf{x}$의 모든 원소와 수직이므로 $\langle w, u \rangle = 0$이다. 따라서 길이 $2$인 열 $w, u$는 정규직교 열이고, [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (3)에 의해 $w$, $u$, $w \times u$는 양의 방향 정규직교 기저이다. 같은 항목의 (5)에서 이 열의 순서를 돌린 $u$, $w \times u$, $w$도 양의 방향 정규직교 기저이다. 그러면 같은 항목의 (4)를 이 기저에 쓰면 $u \times (w \times u) = w$, $(w \times u) \times w = u$이고, [[orthonormal-basis|정규직교 기저]]의 (2)가 $x$의 전개이다.

**(2)** 외적의 (3)에 의해 $\langle w \times u, w \rangle = 0$이므로, 단위 법벡터의 (1)의 $T_{c(t)}\mathbf{x} = \{w\}^\perp$에 의해 $w \times u \in T_{c(t)}\mathbf{x}$이다. (1)에 의해 $u$, $w \times u$는 정규직교 열이다. 접평면의 (1)에 의해 $\dim T_{c(t)}\mathbf{x} = 2$이므로 정규직교 기저의 (1)에 의해 이 열은 $T_{c(t)}\mathbf{x}$의 정규직교 기저이고, 정규직교 기저의 (2)가 $v$의 전개이다. 이제 $v \in T_{c(t)}\mathbf{x}$라 하자. 전개에서 $\alpha = \langle v, u \rangle$, $\beta = \langle v, w \times u \rangle$로 두면 정규직교 기저의 (3)에 의해 $\lVert v \rVert^2 = \alpha^2 + \beta^2$이다. $\lVert v \rVert = 1$이고 $\alpha = 0$이면 $\beta^2 = 1$이므로 $\beta = 1$이거나 $\beta = -1$이고 $v = \beta(w \times u)$이다. 거꾸로 $v = \pm(w \times u)$이면 (1)에 의해 $\lVert v \rVert = 1$이고 $\langle v, u \rangle = 0$이다.

**(3)** $n = \nu_{\mathbf{x}}(p)$로 쓴다. (i) 외적의 (3)에 의해 $\langle n \times v, n \rangle = 0$이고 $\langle n \times v, v \rangle = 0$이므로 $n \times v \in \{n\}^\perp = T_p\mathbf{x}$이다. $\langle n, v \rangle = 0$이고 $\lVert n \rVert = 1$이므로 외적의 (4)에 의해 $\lVert n \times v \rVert^2 = \lVert v \rVert^2$이다. $v = 0_{\mathbb{R}^3}$이면 외적의 (1)의 (iii)에 의해 마지막 등식의 양쪽이 $0_{\mathbb{R}^3}$이다. $v \ne 0_{\mathbb{R}^3}$이면 $e = \lVert v \rVert^{-1}v$로 두자. $n, e$는 정규직교 열이므로 양의 방향 정규직교 기저의 (3)에 의해 $n$, $e$, $n \times e$는 양의 방향 정규직교 기저이고, 그 (4)의 "$u \times w = -v$"에 의해 $n \times (n \times e) = -e$이다. 외적의 (1)의 (i)로 양쪽에 $\lVert v \rVert$를 곱하면 $n \times (n \times v) = -v$이다.

(ii) $a$, $b$는 정규직교 열이고 $n$은 $T_p\mathbf{x}$의 모든 원소와 수직인 단위벡터이므로 $a$, $b$, $n$은 $\mathbb{R}^3$의 정규직교 열이고, 길이 $3$인 정규직교 열이므로 $\mathbb{R}^3$의 정규직교 기저이다(정규직교 기저의 (1)). 가정에 의해 양의 방향이므로 양의 방향 정규직교 기저의 (4)에서 $u$, $v$, $w$를 $a$, $b$, $n$으로 두면 $w \times u = v$, 곧 $n \times a = b$이고, $v \times w = u$, 곧 $b \times n = a$이다. 외적의 (1)의 (ii)에 의해 $n \times b = -(b \times n) = -a$이다.

**(4)** [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (3)의 (i)에 의해 $\nu_{\mathbf{x}}$는 $k - 1$번 연속미분가능하다. $c$는 $k$번 연속미분가능하므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (iii)에 의해 $k - 1$번 연속미분가능하고, 매개 곡면 위의 곡선의 (1)을 $\mathbf{y} = \nu_{\mathbf{x}}$, $m = 3$, 차수 $k - 1$로 쓰면 $\nu_{\mathbf{x}} \circ c$는 $k - 1$번 연속미분가능하다. 매개 곡면 위의 곡선의 (2)의 (iii)에 의해 $\gamma$는 $k$번 연속미분가능한 정칙 곡선이므로 정칙 곡선의 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $k - 1$번 연속미분가능하다. $k - 1 \ge 1$이므로 [[cross-product|외적]]의 (7)의 (v)를 $k - 1$에 쓰면 $(\nu_{\mathbf{x}} \circ c) \times \mathbf{t}_\gamma$의 모든 성분 함수는 $k - 1$번 미분가능하고 그 $k - 1$계 도함수는 연속함수이므로, 이 곡선은 $k - 1$번 연속미분가능하다. 마지막 문장은 $k - 1 \ge 1$과 k번 연속미분가능한 곡선의 (1)의 (i), (iii)이다.

**(5)** [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)을 $\mathbb{R}^2$의 곡선 $c$에 쓰면 $c \circ h$는 $1$번 연속미분가능한 정칙 곡선이고, 그 값 $c(h(s))$는 $c$의 값이므로 $U$에 있다. 합성의 정의에서 $\mathbf{x} \circ (c \circ h) = (\mathbf{x} \circ c) \circ h = \gamma \circ h$이다. 다시 매기기의 (2)의 (ii)를 $\gamma$에 쓰면 $\mathbf{t}_{\gamma \circ h}(s) = \varepsilon\,\mathbf{t}_\gamma(h(s))$이고, 단위 법벡터는 매개변수 영역의 점 $(c \circ h)(s) = c(h(s))$에서의 값이므로 셋째 벡터는 $\nu_{\mathbf{x}}(c(h(s)))$이다. 외적의 (1)의 (i)로 둘째 벡터가 $\varepsilon(\nu_{\mathbf{x}}(c(h(s))) \times \mathbf{t}_\gamma(h(s)))$이다.

**(6)** 매개 곡면 위의 곡선의 (1)을 $\mathbf{y} = \varphi$, $m = 2$, 차수 $1$로 쓰면 $c = \varphi \circ \tilde{c}$는 $1$번 연속미분가능하고, 그 값 $\varphi(\tilde{c}(t))$는 가정에 의해 $U$에 있다. 합성의 정의에서 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ (\varphi \circ \tilde{c}) = \mathbf{x} \circ c$이다. $\tilde{\mathbf{x}}$는 정칙 매개 곡면이고 $\tilde{c}$는 $1$번 연속미분가능한 정칙 곡선이므로 매개 곡면 위의 곡선의 (2)의 (iii)에 의해 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ c$는 정칙 곡선이고, 그러면 같은 항목의 (2)의 (ii)를 $\mathbf{x}$와 $c$에 모든 $t$에서 쓰면 $c'(t) \ne 0_{\mathbb{R}^2}$이다. 곧 $c$는 정칙 곡선이다. 두 곡선이 같으므로 단위 접벡터도 $\mathbf{t}_\gamma(t)$로 같다. 매개변수 바꾸기의 (4)를 $q = \tilde{c}(t)$에 쓰면 $\nu_{\tilde{\mathbf{x}}}(\tilde{c}(t)) = \varepsilon\,\nu_{\mathbf{x}}(\varphi(\tilde{c}(t))) = \varepsilon\,\nu_{\mathbf{x}}(c(t))$이고, 외적의 (1)의 (i)로 둘째 벡터가 나온다.

**(7)** (i) [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)의 (i)에 의해 $\mathbf{x}|_V$는 정칙 매개 곡면이고, 모든 $t$에서 $(\mathbf{x}|_V)(c(t)) = \mathbf{x}(c(t))$이므로 두 곡선은 같다. 단위 법벡터의 (4)의 (i)에 의해 $\nu_{\mathbf{x}|_V}(c(t)) = \nu_{\mathbf{x}}(c(t))$이다.

(ii) 정칙 매개 곡면의 (3)의 (ii)에 의해 $f \circ \mathbf{x}$는 정칙 매개 곡면이고, 합성의 정의에서 $(f \circ \mathbf{x}) \circ c = f \circ \gamma$이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (ii)에 의해 $\mathbf{t}_{f \circ \gamma}(t) = Q\,\mathbf{t}_\gamma(t)$이고, 단위 법벡터의 (4)의 (ii)에 의해 $\nu_{f \circ \mathbf{x}}(c(t)) = (\det Q)\,Q\,\nu_{\mathbf{x}}(c(t))$이다. 외적의 (1)의 (i)과 (6)에 의해 둘째 벡터는
$$
\begin{aligned}
&(\det Q)\bigl(Q\,\nu_{\mathbf{x}}(c(t)) \times Q\,\mathbf{t}_\gamma(t)\bigr) \\
&= (\det Q)^2\,Q\bigl(\nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t)\bigr)
\end{aligned}
$$
이고, 직교행렬 $Q$에서 $\det Q$는 $1$이거나 $-1$이므로(강체 운동의 정의 문단) $(\det Q)^2 = 1$이다.

(iii) 정칙 매개 곡면의 (3)의 (iii)에 의해 $a\mathbf{x} + b$는 정칙 매개 곡면이고, 값을 비교하면 $(a\mathbf{x} + b) \circ c$는 $t$에서의 값이 $a\gamma(t) + b$인 곡선 $\eta$이다. k번 연속미분가능한 곡선의 (2)의 (iv)에서 $T$를 $a$배 사상, $w = b$로 두면 $\eta'(t) = a\gamma'(t)$이므로 $\lVert \eta'(t) \rVert = |a|\,\lVert \gamma'(t) \rVert$이고 $\mathbf{t}_\eta(t) = (a/|a|)\,\mathbf{t}_\gamma(t)$이다. 단위 법벡터의 (4)의 (iii)에 의해 $\nu_{a\mathbf{x} + b}(c(t)) = \nu_{\mathbf{x}}(c(t))$이고, 외적의 (1)의 (i)로 둘째 벡터에 $a/|a|$가 곱해진다.
:::

## 예시와 반례

:::example[평면 위의 원과 원기둥의 수평 원]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면에서 한 점을 $0_{\mathbb{R}^3}$, 두 벡터를 $e_1$, $e_2$로 둔 것 $\mathbf{x}(p) = (p_1, p_2, 0)$을 보자. $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) = e_1 \times e_2 = e_3$이므로 $\nu_{\mathbf{x}}(p) = e_3$이다. $c(t) = (\cos t, \sin t)$이면 $\gamma(t) = (\cos t, \sin t, 0)$, $\gamma'(t) = (-\sin t, \cos t, 0)$이고 속력이 $1$이므로 다르부 틀은
$$
\begin{gathered}
(-\sin t,\ \cos t,\ 0), \\
(-\cos t,\ -\sin t,\ 0), \\
(0,\ 0,\ 1)
\end{gathered}
$$
이다. 둘째 벡터는 외적의 정의로 $e_3 \times (-\sin t, \cos t, 0) = (-\cos t, -\sin t, 0)$이고 원의 중심을 가리킨다. 이 곡선의 프레네 틀도 같은 세 벡터이다: $\mathbf{t}_\gamma'(t) = (-\cos t, -\sin t, 0)$의 길이가 $1$이므로 $\mathbf{n}_\gamma(t)$는 둘째 벡터이고, $\mathbf{b}_\gamma(t) = \mathbf{t}_\gamma(t) \times \mathbf{n}_\gamma(t) = e_3$이다.

같은 매개 곡면의 예의 (5)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$에서 $c(t) = (h_0, t)$이면 $\gamma(t) = (r\cos t,\ r\sin t,\ h_0)$는 높이 $h_0$의 수평 원이다. 단위 법벡터의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(c(t)) = (-\cos t,\ -\sin t,\ 0)$이고, $\mathbf{t}_\gamma(t) = (-\sin t,\ \cos t,\ 0)$이므로 다르부 틀은
$$
\begin{gathered}
(-\sin t,\ \cos t,\ 0), \\
(0,\ 0,\ -1), \\
(-\cos t,\ -\sin t,\ 0)
\end{gathered}
$$
이다. 둘째 벡터는 $(-\cos t)\cos t - (-\sin t)(-\sin t) = -1$을 셋째 성분으로 갖는 외적이다. 이 원의 프레네 틀은 평면의 원과 같은 꼴 $(-\sin t, \cos t, 0)$, $(-\cos t, -\sin t, 0)$, $(0, 0, 1)$이므로, 여기서는 주법벡터가 다르부 틀의 셋째 벡터이고 종법벡터는 둘째 벡터에 $-1$을 곱한 것이다. 두 곡선은 같은 꼴의 원이지만, 평면 위에서는 원이 접평면 안에서 옆으로 꺾이고 원기둥 위에서는 곡면의 바늘 쪽으로 휜다.
:::

:::counterexample[원기둥과 평면에 함께 놓인 직선]
$r > 0$이고 $\mathbf{x}$가 위 예시의 원기둥, $\mathbf{y}$가 매개 곡면의 예의 (2)의 평면에서 한 점을 $(r, 0, 0)$, 두 벡터를 $e_3$, $e_1$로 둔 것 $\mathbf{y}(p) = (r + p_2,\ 0,\ p_1)$이라 하자. $c(t) = (t, 0)$이면 두 곡면 위의 곡선은 모두 $\gamma(t) = (r, 0, t)$이고 $\mathbf{t}_\gamma(t) = e_3$이다. 그러나 $\nu_{\mathbf{x}}(c(t)) = (-1, 0, 0)$이고 $\nu_{\mathbf{y}}(c(t)) = \lVert e_3 \times e_1 \rVert^{-1}(e_3 \times e_1) = e_2$이므로 두 다르부 틀은 각각
$$
\begin{gathered}
e_3,\quad e_2,\quad -e_1, \\
e_3,\quad e_1,\quad e_2
\end{gathered}
$$
이다. 곧 같은 곡선이라도 놓인 곡면에 따라 다르부 틀이 다르다. (1)대로 두 틀은 모두 양의 방향 정규직교 기저이다. 이 직선은 곡률이 $0$이라 프레네 틀이 정의되지 않지만 다르부 틀은 정의된다.
:::

## 확인 질문

:::check[c 를 거꾸로 돌면 다르부 틀은 어떻게 바뀌는가?]
거꾸로 돌기는 방향을 뒤집는 다시 매기기로 다시 매기는 것이다. 예를 들어 $K = \{-t : t \in J\}$ 위의 $h(s) = -s$가 그렇다. $h$가 방향을 뒤집는 $1$번 연속미분가능한 가역 다시 매기기이면 (5)에 의해 앞의 두 벡터에 $-1$이 곱해지고 셋째 벡터 $\nu_{\mathbf{x}}(c(h(s)))$는 그대로이다. 두 열에 $-1$이 곱해졌으므로 행렬식은 $(-1)^2 \cdot 1 = 1$이고, (1)대로 여전히 양의 방향이다. 위 예시의 원기둥의 수평 원을 $c(s) = (h_0, -s)$로 돌면 둘째 벡터는 $(0, 0, 1)$이 된다.
:::

:::check[원기둥의 매개변수의 두 좌표를 맞바꾸면 수평 원의 다르부 틀은 어떻게 바뀌는가?]
$\varphi(q) = (q_2, q_1)$이면 $[D\varphi(q)]$는 대각성분이 $0$이고 나머지 성분이 $1$인 행렬이라 행렬식이 $-1$이다. $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$, 곧 $\tilde{\mathbf{x}}(q) = (r\cos q_1,\ r\sin q_1,\ q_2)$에서 같은 원은 $\tilde{c}(t) = (t, h_0)$가 준다($\varphi(\tilde{c}(t)) = (h_0, t)$). (6)에서 $\varepsilon = -1$이므로 다르부 틀은 $(-\sin t, \cos t, 0)$, $(0, 0, 1)$, $(\cos t, \sin t, 0)$이다. 직접 계산해도 $\partial_1 \tilde{\mathbf{x}}(q) \times \partial_2 \tilde{\mathbf{x}}(q) = (-r\sin q_1, r\cos q_1, 0) \times (0, 0, 1) = (r\cos q_1, r\sin q_1, 0)$이므로 바늘은 바깥을 가리키고, $(\cos t, \sin t, 0) \times (-\sin t, \cos t, 0) = (0, 0, 1)$이다.
:::
