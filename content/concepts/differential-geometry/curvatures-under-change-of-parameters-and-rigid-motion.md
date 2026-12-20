---
title: 매개변수 바꾸기·강체 운동과 곡률
title_en: Curvatures under a Change of Parameters and Rigid Motions
aliases: [매개변수 바꾸기와 곡률, 곡률의 불변성, 주곡률의 변환, 가우스 곡률은 방향에 따르지 않는다, 평균 곡률의 부호, curvature under reparametrization, invariance of Gaussian curvature, sign of mean curvature]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면의 매개변수를 야코비 행렬식의 부호가 ε 인 φ 로 바꾸면, ε = 1 이면 주곡률이 그대로이고 ε = −1 이면 k₁ 이 −k₂ 로, k₂ 가 −k₁ 로 바뀐다. 가우스 곡률은 그대로이고 평균 곡률은 ε 배이며, 주방향의 집합과 배꼽점·평면점은 그대로이다. 직교행렬 부분이 Q 인 강체 운동으로 옮기면 det Q 가 같은 구실을 하고 주방향은 Q 로 옮겨진다. 0 이 아닌 실수 a 를 곱하면 가우스 곡률은 a⁻² 배, 평균 곡률은 a⁻¹ 배이다."
requires: [order-properties-of-reals, real-number-arithmetic, standard-inner-product, norm-in-inner-product-space, linear-map, matrix-vector-product, eigenvalue-and-eigenvector, orthogonal-matrix, rigid-motion-of-rn, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, change-of-parameters-of-a-surface, shape-operator, shape-operator-is-self-adjoint, second-fundamental-form-under-change-of-parameters, examples-of-shape-operator, tangent-normal-coordinates, principal-curvatures, gauss-and-mean-curvature]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, p.49; 2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Theorem 3.8 의 증명, p.63"
    checked: original
    note: "출처는 p.49 에서 가우스 곡률과 평균 곡률을 정의한 바로 뒤에 단위 법벡터 n 의 방향을 뒤집으면 주곡률의 부호가 바뀌고, 가우스 곡률은 둘의 곱이므로 단위 법벡터의 선택에 따르지 않으며, 평균 곡률의 부호는 그 선택에 따른다고 적는다. (1)이 이것을 매개변수 바꾸기의 ε 로 진술한 것이다. 이 문장이 주곡률에 대해 말하는 것은 부호이다(출처는 주곡률에 순서를 정의에서 두지 않는다). 번호가 맞바뀌는 것은 (1)의 (i)이 이 사이트의 순서 k_{𝐱,1} ≤ k_{𝐱,2} 로 진술한 것이다. Theorem 3.8(곡면론의 기본정리)의 증명(p.63)은 x* = Ψ∘x 이고 Ψ(x) = Ax + b 가 강체 운동이면 I* = I 이고, det A > 0 이면 n* = An, det A < 0 이면 n* = −An 이어서 II* = ±II 라고 계산한다. (4)가 이 계산을 모양 연산자와 곡률로 옮긴 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, B Principal curvatures, p.93, surfaces-curvature.tex:114; C More curvatures, p.93–94, surfaces-curvature.tex:148, 170, 10.3 Exercise, surfaces-curvature.tex:176–183; Hints, 10.3, p.195, sol-new.tex:1337"
    checked: original
    note: "출처는 곡면 Σ 의 방향을 뒤집으면 주곡률이 부호와 번호를 바꿔 k₁ 이 −k₂ 로, k₂ 가 −k₁ 로 된다고 적고(:114), 방향을 뒤집어도 가우스 곡률은 바뀌지 않으며(:148) 평균 곡률은 부호가 바뀐다고 적는다(:170). (1)의 (i)과 (iii)이 이것을 매개변수 바꾸기의 ε 로 진술한 것이다. 10.3 Exercise 는 Σ 를 양수 λ 배로 늘인 Σ_λ 에서 K(λ·p) = K(p)/λ², H(λ·p) = H(p)/λ 임을 보이라고 하고, 풀이 힌트(p.195)는 함수 λ·f(x/λ, y/λ) 의 테일러 전개를 계산하라고 한다. (5)가 같은 사실을 a ≠ 0 인 실수 a 와 평행이동 b 로 진술한 것이고, a < 0 인 경우는 (5)가 함께 진술한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$, 주방향, 배꼽점, 평면점은 [[principal-curvatures|주곡률과 주방향]], 가우스 곡률 $K_{\mathbf{x}}$와 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다. 매개변수를 바꾼 매개 곡면 $\mathbf{x} \circ \varphi$와 미분동형, 연결 열린집합은 [[change-of-parameters-of-a-surface|매개변수 바꾸기]], 강체 운동과 그 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]], 사상 $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 것이다.

1. (매개변수 바꾸기) $U$, $V$, $\mathbf{x}$, $\varphi$, $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$, $q$, $p = \varphi(q)$, $\varepsilon$은 [[second-fundamental-form-under-change-of-parameters|매개변수 바꾸기와 제2 기본 형식]]의 (1)–(4)의 것이라 하자. 곧 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이고, $\varphi : V \to \mathbb{R}^2$는 $2$번 연속미분가능하고 모든 점에서 값이 $U$에 있으며 야코비 행렬식이 $0$이 아니고, $\varepsilon$은 $\det\,[D\varphi(q)]$의 부호($1$이나 $-1$)이다.
   - (i) $\varepsilon = 1$이면 $k_{\tilde{\mathbf{x}},1}(q) = k_{\mathbf{x},1}(p)$, $k_{\tilde{\mathbf{x}},2}(q) = k_{\mathbf{x},2}(p)$이다. $\varepsilon = -1$이면
     $$
     \begin{aligned}
     k_{\tilde{\mathbf{x}},1}(q) &= -k_{\mathbf{x},2}(p), \\
     k_{\tilde{\mathbf{x}},2}(q) &= -k_{\mathbf{x},1}(p)
     \end{aligned}
     $$
     이다.
   - (ii) $T_q\tilde{\mathbf{x}} = T_p\mathbf{x}$이고, 실수 $\lambda$와 $v \in T_p\mathbf{x}$에 대하여 $v$가 $\lambda$에 속하는 $\mathbf{x}$의 $p$에서의 주방향인 것은 정확히 $v$가 $\varepsilon\lambda$에 속하는 $\tilde{\mathbf{x}}$의 $q$에서의 주방향일 때이다. 특히 두 곡면의 주방향 전체의 집합은 같다. $q$가 $\tilde{\mathbf{x}}$의 배꼽점인 것은 정확히 $p$가 $\mathbf{x}$의 배꼽점일 때이고, 평면점도 그렇다.
   - (iii) $K_{\tilde{\mathbf{x}}}(q) = K_{\mathbf{x}}(p)$이고 $H_{\tilde{\mathbf{x}}}(q) = \varepsilon H_{\mathbf{x}}(p)$이다.
2. (연결 열린집합 위의 미분동형) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고, $\varphi : V \to U$가 $2$번 연속미분가능한 미분동형이며 $V$가 연결이라 하자. 그러면 모든 $q \in V$에서 $\det\,[D\varphi(q)] > 0$이거나 모든 $q \in V$에서 $\det\,[D\varphi(q)] < 0$이고, 앞의 경우 $\varepsilon = 1$, 뒤의 경우 $\varepsilon = -1$로 두면 함수로서
   $$
   \begin{aligned}
   K_{\mathbf{x} \circ \varphi} &= K_{\mathbf{x}} \circ \varphi, \\
   H_{\mathbf{x} \circ \varphi} &= \varepsilon\,(H_{\mathbf{x}} \circ \varphi)
   \end{aligned}
   $$
   이다.
3. (제한) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $V \subseteq U$가 열린집합이며 $q \in V$이면, $\mathbf{x}|_V$의 $q$에서의 주곡률, 주방향, 가우스 곡률, 평균 곡률은 $\mathbf{x}$의 $q$에서의 것과 같다.
4. (강체 운동) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$이며, $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + c$이며 $\delta = \det Q$라 하자($\delta$는 $1$이거나 $-1$이다).
   - (i) $\delta = 1$이면 $k_{f \circ \mathbf{x},1}(p) = k_{\mathbf{x},1}(p)$, $k_{f \circ \mathbf{x},2}(p) = k_{\mathbf{x},2}(p)$이다. $\delta = -1$이면
     $$
     \begin{aligned}
     k_{f \circ \mathbf{x},1}(p) &= -k_{\mathbf{x},2}(p), \\
     k_{f \circ \mathbf{x},2}(p) &= -k_{\mathbf{x},1}(p)
     \end{aligned}
     $$
     이다.
   - (ii) $T_p(f \circ \mathbf{x}) = \{Qv : v \in T_p\mathbf{x}\}$이고, 실수 $\lambda$와 $v \in T_p\mathbf{x}$에 대하여 $v$가 $\lambda$에 속하는 $\mathbf{x}$의 $p$에서의 주방향인 것은 정확히 $Qv$가 $\delta\lambda$에 속하는 $f \circ \mathbf{x}$의 $p$에서의 주방향일 때이다. $p$가 $f \circ \mathbf{x}$의 배꼽점인 것은 정확히 $p$가 $\mathbf{x}$의 배꼽점일 때이고, 평면점도 그렇다.
   - (iii) $K_{f \circ \mathbf{x}}(p) = K_{\mathbf{x}}(p)$이고 $H_{f \circ \mathbf{x}}(p) = \delta H_{\mathbf{x}}(p)$이다.
5. (수배와 평행이동) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$이며, $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이라 하자.
   - (i) $0 < a$이면 $k_{a\mathbf{x} + b,1}(p) = a^{-1}k_{\mathbf{x},1}(p)$, $k_{a\mathbf{x} + b,2}(p) = a^{-1}k_{\mathbf{x},2}(p)$이다. $a < 0$이면
     $$
     \begin{aligned}
     k_{a\mathbf{x} + b,1}(p) &= a^{-1}k_{\mathbf{x},2}(p), \\
     k_{a\mathbf{x} + b,2}(p) &= a^{-1}k_{\mathbf{x},1}(p)
     \end{aligned}
     $$
     이다.
   - (ii) $T_p(a\mathbf{x} + b) = T_p\mathbf{x}$이고, 실수 $\lambda$와 $v \in T_p\mathbf{x}$에 대하여 $v$가 $\lambda$에 속하는 $\mathbf{x}$의 $p$에서의 주방향인 것은 정확히 $v$가 $a^{-1}\lambda$에 속하는 $a\mathbf{x} + b$의 $p$에서의 주방향일 때이다. 배꼽점과 평면점은 그대로이다.
   - (iii) $K_{a\mathbf{x} + b}(p) = a^{-2}K_{\mathbf{x}}(p)$이고 $H_{a\mathbf{x} + b}(p) = a^{-1}H_{\mathbf{x}}(p)$이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $2$ times continuously differentiable regular parametrized surface.

1. (Change of parameters) With $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$, $p = \varphi(q)$ and $\varepsilon = \pm 1$ the sign of $\det[D\varphi(q)]$: if $\varepsilon = 1$ the principal curvatures are unchanged; if $\varepsilon = -1$ then $k_{\tilde{\mathbf{x}},1}(q) = -k_{\mathbf{x},2}(p)$ and $k_{\tilde{\mathbf{x}},2}(q) = -k_{\mathbf{x},1}(p)$. A unit vector $v$ is a principal direction for $\lambda$ of $\mathbf{x}$ iff it is one for $\varepsilon\lambda$ of $\tilde{\mathbf{x}}$; umbilic and planar points correspond. $K_{\tilde{\mathbf{x}}}(q) = K_{\mathbf{x}}(p)$ and $H_{\tilde{\mathbf{x}}}(q) = \varepsilon H_{\mathbf{x}}(p)$.
2. (Connected domains) If $\varphi : V \to U$ is a $2$ times continuously differentiable diffeomorphism and $V$ is connected, then $\varepsilon$ is constant, $K_{\mathbf{x} \circ \varphi} = K_{\mathbf{x}} \circ \varphi$ and $H_{\mathbf{x} \circ \varphi} = \varepsilon (H_{\mathbf{x}} \circ \varphi)$.
3. (Restriction) Restricting $\mathbf{x}$ to an open subset changes none of these quantities.
4. (Rigid motions) For a rigid motion $f(y) = Qy + c$ with $\delta = \det Q$: the same statements hold with $\varepsilon$ replaced by $\delta$, except that principal directions are moved by $Q$; in particular $K_{f \circ \mathbf{x}} = K_{\mathbf{x}}$ and $H_{f \circ \mathbf{x}} = \delta H_{\mathbf{x}}$.
5. (Scaling) For real $a \ne 0$ and $b \in \mathbb{R}^3$: the principal curvatures of $a\mathbf{x} + b$ are $a^{-1}$ times those of $\mathbf{x}$ (with indices swapped if $a < 0$), $K_{a\mathbf{x} + b} = a^{-2}K_{\mathbf{x}}$ and $H_{a\mathbf{x} + b} = a^{-1}H_{\mathbf{x}}$.
:::

## 직관

주곡률은 바늘(단위 법벡터)이 가리키는 쪽을 기준으로 잰 휨입니다. 매개변수를 바꿔 바늘이 반대쪽을 가리키게 되면, 바늘 쪽으로 휘던 것은 바늘의 반대쪽으로 휘는 것이 되므로 휨이 모두 $-1$배가 됩니다. 그러면 크기 순서도 뒤집혀, 원래 더 작던 $k_{\mathbf{x},1}$의 $-1$배가 이제 더 큰 쪽 $k_{\tilde{\mathbf{x}},2}$가 됩니다. 두 휨의 곱인 가우스 곡률은 $(-1)^2 = 1$배라 바늘의 방향을 모르고, 평균인 평균 곡률은 $-1$배가 됩니다.

강체 운동은 곡면을 휘게 하지 않고 통째로 옮기므로 휨의 크기는 그대로입니다. 다만 거울에 비추는 강체 운동($\det Q = -1$)은 바늘을 거울상의 반대쪽으로 꽂게 만들어, 매개변수를 뒤집었을 때와 같은 부호 바뀜이 일어납니다. 곡면을 $a$배로 키우면 같은 휨이 $|a|$배 긴 거리에 걸쳐 일어나므로 휨의 크기는 $|a|^{-1}$배가 되고, 휨 두 개를 곱한 가우스 곡률은 $a^{-2}$배가 됩니다. $a < 0$이면 곡면이 원점에 대해 뒤집히지만 바늘은 그대로여서($a\mathbf{x}$의 두 편도함수의 외적은 $a^2$배), 휘는 쪽이 바늘에 대해 바뀌고 주곡률의 부호와 순서도 바뀝니다.

## 증명

:::idea
세 경우 모두 모양 연산자가 앞 항목들에서 "어떤 수 $c$배, 필요하면 $Q$로 옮긴 것"으로 바뀐다는 것이 이미 진술되어 있다. 고윳값이 정확히 $k_{\mathbf{x},1}$, $k_{\mathbf{x},2}$ 둘이므로 바뀐 사상의 고윳값은 $ck_{\mathbf{x},1}$, $ck_{\mathbf{x},2}$이고, $c$가 음수이면 크기 순서가 뒤집힌다. 가우스 곡률과 평균 곡률은 주곡률의 곱과 평균이므로 그 뒤의 계산이다.
:::

:::proof
먼저 세 경우에 함께 쓰는 보조 사실을 증명한다. 이 증명 안에서만 쓰는 보조 사실이다.

**보조 사실.** $W$, $W'$이 $\mathbb{R}^3$의 부분공간이고 $S : W \to W$, $S' : W' \to W'$이 선형사상이며, $R : W \to W'$이 전사인 선형사상으로서 모든 $v \in W$에서 $\lVert Rv \rVert = \lVert v \rVert$이고, $c$가 $0$이 아닌 실수로서 모든 $v \in W$에서 $S'(Rv) = c\,R(Sv)$라 하자. 또 $S$의 고윳값은 정확히 두 실수 $k_1 \le k_2$이고, $S'$의 고윳값 가운데 다른 모든 고윳값 이하인 것을 $k_1'$, 다른 모든 고윳값 이상인 것을 $k_2'$이라 하자. 그러면

- (가) 실수 $\lambda$와 $v \in W$에 대하여 $v$가 $\lambda$에 속하는 $S$의 고유벡터인 것은 정확히 $Rv$가 $c\lambda$에 속하는 $S'$의 고유벡터일 때이다.
- (나) $S'$의 고윳값은 정확히 $ck_1$과 $ck_2$이다.
- (다) $0 < c$이면 $k_1' = ck_1$, $k_2' = ck_2$이고, $c < 0$이면 $k_1' = ck_2$, $k_2' = ck_1$이다.

*증명.* $R$은 단사이다. $Rv = Rw$이면 $R$의 선형성에 의해 $\lVert v - w \rVert = \lVert R(v - w) \rVert = \lVert 0_{\mathbb{R}^3} \rVert = 0$이어서 [[norm-in-inner-product-space|내적공간의 노름]]의 (1)에 의해 $v = w$이다. 특히 $v \ne 0_{\mathbb{R}^3}$인 것은 정확히 $Rv \ne 0_{\mathbb{R}^3}$일 때이다.

(가) $Sv = \lambda v$이면 $S'(Rv) = cR(\lambda v) = (c\lambda)Rv$이다. 거꾸로 $S'(Rv) = (c\lambda)Rv$이면 $cR(Sv) = R((c\lambda)v)$이고, 양변에 $c^{-1}$을 곱하면([[real-number-arithmetic|실수의 계산 법칙]]의 (K9)) $R(Sv) = R(\lambda v)$이므로 $R$의 단사성에 의해 $Sv = \lambda v$이다. 앞 문단에 의해 $v \ne 0_{\mathbb{R}^3}$인 조건도 서로 맞으므로 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 정의에 의해 (가)가 성립한다.

(나) $\mu$가 $S'$의 고윳값이면 $\mu$에 속하는 고유벡터 $v'$이 있고, $R$이 전사이므로 $v' = Rv$인 $v \in W$가 있다. (가)를 $\lambda = c^{-1}\mu$에 쓰면 $v$는 $c^{-1}\mu$에 속하는 $S$의 고유벡터이므로 $c^{-1}\mu$는 $k_1$이나 $k_2$이고, $\mu$는 $ck_1$이나 $ck_2$이다. 거꾸로 $k_j$에 속하는 $S$의 고유벡터 $v$가 있으므로 (가)에 의해 $ck_j$는 $S'$의 고윳값이다.

(다) $0 < c$이면 $k_1 \le k_2$와 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)에 의해 $ck_1 \le ck_2$이다. (나)에 의해 $S'$의 고윳값은 $ck_1$이나 $ck_2$이므로 $ck_1$은 다른 모든 고윳값 이하인 고윳값이고, $ck_2$는 다른 모든 고윳값 이상인 고윳값이다. [[principal-curvatures|주곡률과 주방향]]의 정의 문단에서처럼 그런 고윳값은 각각 하나뿐이므로 $k_1' = ck_1$, $k_2' = ck_2$이다. $c < 0$이면 같은 (4)의 (iii)의 둘째 문장에 의해 $ck_2 \le ck_1$이고, 같은 논법으로 $k_1' = ck_2$, $k_2' = ck_1$이다. $\square$

이제 $\mathbf{x}$가 $2$번 연속미분가능한 정칙 매개 곡면이고 $p$가 정의역의 점이면, [[shape-operator-is-self-adjoint|모양 연산자는 자기수반이다]]와 주곡률과 주방향의 (1)에 의해 $S = \operatorname{Shape}_{\mathbf{x}}(p)$의 고윳값은 정확히 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$이다. 아래의 바뀐 곡면도 $2$번 연속미분가능한 정칙 매개 곡면이므로 그 주곡률이 정의되어 있고, 보조 사실의 $k_1'$, $k_2'$은 그 주곡률이다. 주방향은 길이가 $1$인 고유벡터이므로 보조 사실의 (가)와 $\lVert Rv \rVert = \lVert v \rVert$에 의해 "$v$가 $\lambda$에 속하는 주방향"과 "$Rv$가 $c\lambda$에 속하는 주방향"이 같다. $R$이 전사이므로 바뀐 곡면의 주방향은 모두 $Rv$ 꼴이다. 또 보조 사실의 (다)에서 $k_1'$, $k_2'$은 $ck_1$, $ck_2$를 차례만 바꿔 늘어놓은 것이므로, $k_1' = k_2'$인 것은 정확히 $ck_1 = ck_2$일 때이고 $c \ne 0$이므로 $c^{-1}$을 곱하면 정확히 $k_1 = k_2$일 때이다. 같은 까닭으로 $k_1' = k_2' = 0$인 것은 정확히 $k_1 = k_2 = 0$일 때이다($ck_j = 0$이고 $c \ne 0$이면 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $k_j = 0$이다). 따라서 배꼽점과 평면점은 보존된다. 마지막으로 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (1)에 의해, (다)의 두 경우 모두
$$
\begin{aligned}
K' &= k_1'k_2' = c^2 k_1k_2 = c^2 K, \\
H' &= \tfrac{1}{2}(k_1' + k_2') \\
&= \tfrac{1}{2}c(k_1 + k_2) = cH
\end{aligned}
$$
이다. 여기서 $K$, $H$는 원래 곡면의, $K'$, $H'$은 바뀐 곡면의 $p$(또는 $q$)에서의 값이다. $c^2 = 1$이면 $K' = K$이다.

**(1)** 매개변수 바꾸기와 제2 기본 형식의 (3)에 의해 $T_q\tilde{\mathbf{x}} = T_p\mathbf{x}$이고 이 평면 위에서 $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q) = \varepsilon\operatorname{Shape}_{\mathbf{x}}(p)$이다. $\tilde{\mathbf{x}}$는 그 항목의 설정에서 $2$번 연속미분가능한 정칙 매개 곡면이다. 보조 사실을 $W = W' = T_p\mathbf{x}$, $R$은 항등사상, $c = \varepsilon$, $S' = \operatorname{Shape}_{\tilde{\mathbf{x}}}(q)$로 쓰면 앞 문단에 의해 (i), (ii), (iii)이 나온다($\varepsilon = 1$이면 (다)의 앞 경우, $\varepsilon = -1$이면 뒤 경우이다).

**(2)** 첫 문장은 매개변수 바꾸기와 제2 기본 형식의 (5)이다. 그 (5)에 의해 각 $q \in V$에서 $\varphi$는 그 항목의 (1)–(4)의 설정을 만족하고 $q$에서의 부호는 이 $\varepsilon$이다. 따라서 (1)의 (iii)에 의해 모든 $q \in V$에서 $K_{\mathbf{x} \circ \varphi}(q) = K_{\mathbf{x}}(\varphi(q))$, $H_{\mathbf{x} \circ \varphi}(q) = \varepsilon H_{\mathbf{x}}(\varphi(q))$이다.

**(3)** 정칙 매개 곡면의 (3)의 (i)에 의해 $\mathbf{x}|_V$는 $2$번 연속미분가능한 정칙 매개 곡면이고, 모양 연산자의 (4)의 (i)에 의해 $T_q(\mathbf{x}|_V) = T_q\mathbf{x}$이고 $\operatorname{Shape}_{\mathbf{x}|_V}(q) = \operatorname{Shape}_{\mathbf{x}}(q)$이다. 같은 사상의 고윳값과 길이가 $1$인 고유벡터는 같으므로 주곡률과 주방향이 같고, 가우스 곡률과 평균 곡률의 정의에 의해 $K$와 $H$도 같다.

**(4)** 정칙 매개 곡면의 (3)의 (ii)에 의해 $f \circ \mathbf{x}$는 $2$번 연속미분가능한 정칙 매개 곡면이다. [[orthogonal-matrix|직교행렬]]의 (5)에 의해 $\delta$는 $1$이거나 $-1$이다. [[tangent-plane-of-parametrized-surface|접평면]]의 (4)의 (ii)에 의해 $T_p(f \circ \mathbf{x}) = \{Qv : v \in T_p\mathbf{x}\}$이므로, $v$에서의 값이 $Qv$인 사상 $R : T_p\mathbf{x} \to T_p(f \circ \mathbf{x})$는 전사이고 [[matrix-vector-product|행렬과 벡터의 곱]]의 선형성에 의해 선형이며, [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $\lVert Qv \rVert = \lVert v \rVert$이다. [[shape-operator|모양 연산자]]의 (4)의 (ii)에 의해 모든 $v \in T_p\mathbf{x}$에서 $\operatorname{Shape}_{f \circ \mathbf{x}}(p)(Qv) = \delta\,Q\operatorname{Shape}_{\mathbf{x}}(p)(v)$이다. 보조 사실을 $c = \delta$로 쓰면 앞의 문단에 의해 (i), (ii), (iii)이 나온다.

**(5)** 정칙 매개 곡면의 (3)의 (iii)에 의해 $a\mathbf{x} + b$는 $2$번 연속미분가능한 정칙 매개 곡면이고, 모양 연산자의 (4)의 (iii)에 의해 $T_p(a\mathbf{x} + b) = T_p\mathbf{x}$이고 그 위에서 $\operatorname{Shape}_{a\mathbf{x} + b}(p) = a^{-1}\operatorname{Shape}_{\mathbf{x}}(p)$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (i)에 의해 $0 < a$이면 $0 < a^{-1}$이고 $a < 0$이면 $a^{-1} < 0$이다. 보조 사실을 $R$은 항등사상, $c = a^{-1}$로 쓰면 (i)과 (ii)가 나오고, 앞 문단의 식에서 $K' = (a^{-1})^2K = a^{-2}K$, $H' = a^{-1}H$이므로 (iii)이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[두 좌표를 맞바꾼 원기둥]
$r > 0$이고 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$이 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 원기둥이라 하자. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (iii)과 주곡률과 주방향의 (6)의 (iii)에 의해 모든 $p$에서 $k_{\mathbf{x},1}(p) = 0$, $k_{\mathbf{x},2}(p) = r^{-1}$, $K_{\mathbf{x}}(p) = 0$, $H_{\mathbf{x}}(p) = (2r)^{-1}$이다.

$\varphi(q) = (q_2, q_1)$로 두면 $\tilde{\mathbf{x}}(q) = \mathbf{x}(\varphi(q)) = (r\cos q_1,\ r\sin q_1,\ q_2)$이고, $[D\varphi(q)]$는 대각성분이 $0$, 나머지 성분이 $1$인 행렬이라 행렬식이 $-1$이다. 곧 $\varepsilon = -1$이다. (1)에 의해
$$
\begin{aligned}
k_{\tilde{\mathbf{x}},1}(q) &= -r^{-1}, \\
k_{\tilde{\mathbf{x}},2}(q) &= 0, \\
H_{\tilde{\mathbf{x}}}(q) &= -(2r)^{-1}
\end{aligned}
$$
이고 $K_{\tilde{\mathbf{x}}}(q) = 0$이다. 원래 $r^{-1}$에 속하던 둘레 방향 $r^{-1}\partial_2\mathbf{x}(\varphi(q))$는 이제 $-r^{-1}$에 속하는 주방향이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (v)에서 $\mathbf{x}$의 바늘은 축을 향하는 $(-\cos p_2, -\sin p_2, 0)$이고, 매개변수 바꾸기의 (4)에 의해 $\tilde{\mathbf{x}}$의 바늘은 그 $-1$배, 곧 축에서 멀어지는 쪽을 가리킨다. 바깥을 향한 바늘에서 보면 원기둥은 바늘의 반대쪽으로 휜다.
:::

:::example[위반구를 거울에 비춘 아래반구]
$r > 0$이고 $W = B(0_{\mathbb{R}^2}, r)$에서 $\mathbf{x}^+$를 위반구, $\mathbf{x}^-$를 [[examples-of-shape-operator|모양 연산자의 예]]의 (1)의 (iii)의 아래반구라 하자. $Q$를 대각성분이 $1, 1, -1$인 대각행렬로 두면 $Q$는 직교행렬이고 $\det Q = -1$이며, $f(y) = Qy$로 정한 강체 운동에서 $f \circ \mathbf{x}^+ = \mathbf{x}^-$이다(셋째 성분의 부호만 바뀐다). (4)의 (iii)에 의해
$$
\begin{aligned}
H_{\mathbf{x}^-}(p) &= -H_{\mathbf{x}^+}(p) \\
&= -(-r^{-1}) = r^{-1}
\end{aligned}
$$
이고 $K_{\mathbf{x}^-}(p) = K_{\mathbf{x}^+}(p) = r^{-2}$이다. 이것은 가우스 곡률과 평균 곡률의 (6)의 (ii)에 아래반구의 $\sigma = -1$을 넣은 값 $H = -\sigma r^{-1} = r^{-1}$과 맞는다. 모양 연산자의 예의 (1)에 의해 위반구의 바늘은 원점에서 멀어지는 쪽을($\sigma = 1$), 아래반구의 바늘은 원점 쪽을($\sigma = -1$) 가리킨다. 거울에 비추면 바깥을 향하던 바늘이 거울상에서는 안쪽을 향하는 바늘로 바뀌어, 평균 곡률의 부호가 바뀐다.
:::

:::counterexample[세로로 두 배 늘인 포물면의 가우스 곡률]
강체 운동이나 수배가 아닌 사상으로 옮기면 곡률은 이 항목의 규칙대로 바뀌지 않는다. $h(p) = p_1^2 + p_2^2$, $\mathbf{y}(p) = (p_1,\ p_2,\ h(p))$와 $\mathbf{z}(p) = (p_1,\ p_2,\ 2h(p))$를 $\mathbb{R}^2$ 위의 그래프 매개화라 하자. $\mathbf{z}$는 $\mathbf{y}$에 $g(y) = (y_1, y_2, 2y_3)$을 합성한 것인데, $g$는 $\lVert g(e_3) - g(0_{\mathbb{R}^3}) \rVert = 2 \ne 1$이므로 강체 운동이 아니고 어떤 수배와 평행이동도 아니다.

원점에서 $\partial_1 h = \partial_2 h = 0$이고 $h$의 헤세 행렬은 대각성분이 $2, 2$인 대각행렬, $2h$의 것은 대각성분이 $4, 4$인 대각행렬이다. [[tangent-normal-coordinates|접평면–법선 좌표]]의 (2)에 의해 기저 $e_1, e_2$에 관한 두 모양 연산자의 행렬이 이 헤세 행렬이므로
$$
\begin{aligned}
K_{\mathbf{y}}(0_{\mathbb{R}^2}) &= 4, \quad H_{\mathbf{y}}(0_{\mathbb{R}^2}) = 2, \\
K_{\mathbf{z}}(0_{\mathbb{R}^2}) &= 16, \quad H_{\mathbf{z}}(0_{\mathbb{R}^2}) = 4
\end{aligned}
$$
이다. 가우스 곡률은 $4$배가 된다. 세 좌표를 모두 두 배로 늘인 $2\mathbf{y}$였다면 (5)에 의해 가우스 곡률은 $4^{-1}$배인 $1$이다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$에서 $f(y) = -y$로 옮긴 곡면의 평균 곡률을 (4)와 (5)로 각각 구하면 같은가?]
같다. $f(y) = (-I_3)y$이고 ℝⁿ 의 강체 운동의 (5)의 (ii)에 의해 $\det(-I_3) = (-1)^3 = -1$이므로 (4)의 (iii)에서 $H_{f \circ \mathbf{x}}(p) = -H_{\mathbf{x}}(p)$이다. 한편 $f \circ \mathbf{x} = (-1)\mathbf{x} + 0_{\mathbb{R}^3}$이므로 (5)의 (iii)에서 $H = (-1)^{-1}H_{\mathbf{x}}(p) = -H_{\mathbf{x}}(p)$이다. 주곡률도 두 진술 모두 $k_{\mathbf{x},1}$이 $-k_{\mathbf{x},2}$로, $k_{\mathbf{x},2}$가 $-k_{\mathbf{x},1}$로 바뀐다고 말한다.
:::

:::check[(1)에서 $\varepsilon = -1$일 때 $p$가 배꼽점이 아니면, $k_{\mathbf{x},1}(p)$에 속하던 주방향은 $\tilde{\mathbf{x}}$의 어느 주곡률에 속하는가?]
(1)의 (ii)에 의해 그 주방향은 $-k_{\mathbf{x},1}(p)$에 속하고, (1)의 (i)에 의해 $-k_{\mathbf{x},1}(p) = k_{\tilde{\mathbf{x}},2}(q)$이다. 곧 더 큰 주곡률에 속한다. 주방향의 집합은 같지만 번호가 맞바뀐다.
:::
