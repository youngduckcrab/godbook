---
title: 공간 곡선의 기본정리
title_en: Fundamental Theorem of Space Curves
aliases: [곡선론의 기본정리, 곡률과 열률로 정해지는 공간 곡선, fundamental theorem of space curves, fundamental theorem of the local theory of curves]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "구간 위의 연속미분가능하고 늘 양수인 함수 κ 와 연속함수 τ, 한 점과 양의 방향 정규직교 기저를 주면, 곡률이 κ, 열률이 τ 이고 그 시각에 그 점을 지나며 프레네 틀이 그 기저인 3번 연속미분가능한 단위 속력 곡선이 정확히 하나 있다. 속력, 곡률, 열률이 같은 두 곡선은 고유 강체 운동 꼭 하나로 겹쳐지고, 열률이 0 이 아닌 점이 있으면 강체 운동 전체 가운데서도 하나뿐이다."
requires: [interval, real-valued-function, continuous-function, rules-for-higher-derivatives-of-real-functions, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, matrix, matrix-product, transpose, determinant, orthogonal-matrix, matrix-valued-functions, cosine-and-sine, derivatives-of-cosine-and-sine, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, integral-of-vector-valued-function, regular-curve, arc-length-parametrization-of-regular-curve, curvature-of-a-curve, rigid-motion-of-rn, cross-product, positively-oriented-orthonormal-basis, frenet-frame, torsion-of-a-curve, frenet-serret-formulas, skew-symmetric-linear-system]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, F Fundamental theorem of space curves, Theorem 5.14, p.51, torsion-new.tex:294–301; 증명 pp.52–53, torsion-new.tex:303–408; A Frenet frame, p.47, torsion-new.tex:24–29; 6 Signed curvature, D Osculating circle, Proposition 6.8, p.60, plane-curves.tex:362–388"
    checked: original
    note: "출처 Theorem 5.14(p.51)는 구간 위의 smooth 함수 κ, τ 가 κ > 0 이면 곡률이 κ, 열률이 τ 인 smooth 단위 속력 곡선이 있고, 그 곡선은 orientation-preserving isometry 를 빼고 하나로 정해진다고 진술한다. 이 항목은 κ 가 연속미분가능하고 τ 가 연속인 것만 가정하고, (1)에서 한 시각의 점과 프레네 틀을 정해 곡선을 하나로 정하며, (2)에서 단위 속력이 아닌 곡선도 속력이 같으면 겹쳐진다는 것과 그 강체 운동의 행렬을 적는다. 출처의 증명(pp.52–53)은 γ′ = t, t′ = κn, n′ = −κt + τb, b′ = −τn 의 열두 개의 스칼라 방정식을 Theorem A.29 로 가장 큰 부분 구간 J 위에서 풀고, t, n, b 가 단위벡터로 남고 γ 가 유한한 거리만 가므로 J 가 구간 전체라고 논한다(torsion-new.tex:396–403). 이 항목은 프레네 틀을 오른쪽에서 곱하는 반대칭 계수의 행렬 방정식 Y′ = YL 의 해로 얻으므로(skew-symmetric-linear-system 의 (5)), 해가 처음부터 구간 전체에서 있고 가장 큰 구간의 논법이 필요 없다. 출처는 t, n, b 가 정규직교로 남는다는 것을 여섯 개의 내적의 방정식으로 보이는데, 그 앞의 식 (torsion-new.tex:327–339)에는 ⟨t, n⟩ = 0 이 두 번 적히고 ⟨n, b⟩ = 0 이 빠져 있다. 출처의 증명은 해의 t, n, b 가 그 곡선의 프레네 틀이라는 것(n = t′/|t′| 이고 b = t × n)을 따로 적지 않으며, 이 항목의 (1)의 (iv)가 그것이다. 출처의 유일성 부분(torsion-new.tex:405–408)은 'Applying an isometry of the space' 로 두 곡선의 점과 프레네 틀이 한 시각에서 같다고 가정하고, 그 isometry 가 방향을 지킨다는 것은 그 문단에 적지 않는다. 이 항목의 (2)의 (ii)는 그 강체 운동을 Q = F_{γ₂}(s₀)F_{γ₁}(s₀)ᵀ 로 적고 det Q = 1 을 보인다. 예시 '원을 기본정리의 방정식으로 다시 짓기'의 곡선 (sin s, 1 − cos s, 0) 은 출처 Proposition 6.8(p.60)의 증명이 부호 있는 곡률이 상수 k 인 평면 곡선으로 얻는 σ(s) = ((1/k)·sin(ks), (1/k)·(1 − cos(ks))) 에서 k = 1 인 것과 같은 곡선이다(plane-curves.tex:386). 반례 '처음 틀이 양의 방향이 아니면 그런 곡선이 없다'가 쓰는 사실(프레네 틀은 양의 방향)은 출처 5A(p.47)의 'the triple t(s), n(s), b(s) is an oriented orthonormal basis'(torsion-new.tex:28)와 같고, 출처의 증명도 처음 틀을 oriented orthonormal frame 으로 잡는다(torsion-new.tex:306)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 존재와 유일성 증명을 통독했다"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 실함수의 연속은 [[continuous-function|연속함수]], 실함수의 연속미분가능과 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 곡선의 적분 $\int_{s_0}^{s}$는 [[integral-of-vector-valued-function|ℝⁿ 값 함수의 적분]]의 것이다. 정칙 곡선, 속력과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이다. 주법벡터 $\mathbf{n}_\gamma$, 종법벡터 $\mathbf{b}_\gamma$, 프레네 틀 $F_\gamma$는 [[frenet-frame|프레네 틀]], 열률 $\tau_\gamma$는 [[torsion-of-a-curve|열률]], $K_\gamma$는 [[frenet-serret-formulas|프레네–세레 공식]]의 것이다. 행렬, 전치행렬, 행렬식, 직교행렬은 [[matrix|행렬]], [[transpose|전치행렬]], [[determinant|행렬식]], [[orthogonal-matrix|직교행렬]]의 것이고, 행렬값 함수와 그 열 함수는 [[matrix-valued-functions|행렬값 함수]], 반대칭행렬과 "$Y' = YL$을 만족한다"는 [[skew-symmetric-linear-system|반대칭 계수의 선형계]]의 것이다. 외적과 행렬 $[u \; v \; w]$는 [[cross-product|외적]], 양의 방향 정규직교 기저는 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]], 강체 운동과 고유 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다.

아래에서 $I$는 구간이다. 이 항목에서 아래첨자 없는 $\kappa$, $\tau$는 주어진 실함수 $\kappa$, $\tau : I \to \mathbb{R}$를 가리키고, 곡선의 곡률과 열률은 늘 $\kappa_\gamma$, $\tau_\gamma$처럼 아래첨자를 붙여 쓴다.

1. (있음) $\kappa$가 연속미분가능하고 모든 $s \in I$에서 $0 < \kappa(s)$이며, $\tau$가 연속함수라 하자. $s_0 \in I$, $p \in \mathbb{R}^3$이고 $u, v, w$가 $\mathbb{R}^3$의 양의 방향 정규직교 기저라 하자. $s \in I$에서의 값이
   $$
   \begin{aligned}
   &L(s) \\
   &\quad = \begin{pmatrix} 0 & -\kappa(s) & 0 \\ \kappa(s) & 0 & -\tau(s) \\ 0 & \tau(s) & 0 \end{pmatrix}
   \end{aligned}
   $$
   인 행렬값 함수 $L : I \to M_{3 \times 3}$은 연속이고 그 값은 모두 반대칭행렬이다. $Y' = YL$을 만족하고 $Y(s_0) = [u \; v \; w]$인 행렬값 함수 $Y : I \to M_{3 \times 3}$이 정확히 하나 있다. $Y$의 첫째, 둘째, 셋째 열 함수를 $\mathbf{y}_1$, $\mathbf{y}_2$, $\mathbf{y}_3$이라 하고, 곡선 $\beta : I \to \mathbb{R}^3$을
   $$
   \beta(s) = p + \int_{s_0}^{s} \mathbf{y}_1
   $$
   로 정하자. 그러면 다음이 성립한다.
   - (i) $\beta$는 $3$번 연속미분가능한 단위 속력 곡선이고, 따라서 정칙 곡선이다. 모든 $s \in I$에서 $0 < \kappa_\beta(s)$이다.
   - (ii) $\beta(s_0) = p$이고 $\mathbf{t}_\beta(s_0) = u$, $\mathbf{n}_\beta(s_0) = v$, $\mathbf{b}_\beta(s_0) = w$이다. 곧 $F_\beta(s_0) = [u \; v \; w]$이다.
   - (iii) 모든 $s \in I$에서 $\kappa_\beta(s) = \kappa(s)$이고 $\tau_\beta(s) = \tau(s)$이다.
   - (iv) $\beta' = \mathbf{t}_\beta = \mathbf{y}_1$, $\mathbf{n}_\beta = \mathbf{y}_2$, $\mathbf{b}_\beta = \mathbf{y}_3$이다. 곧 $F_\beta = Y$이고 $K_\beta = L$이다.
2. (유일성) $\gamma_1$, $\gamma_2 : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이고, 모든 $s \in I$에서 $0 < \kappa_{\gamma_1}(s)$, $0 < \kappa_{\gamma_2}(s)$이며
   $$
   \begin{aligned}
   \lVert \gamma_1'(s) \rVert &= \lVert \gamma_2'(s) \rVert, \\
   \kappa_{\gamma_1}(s) &= \kappa_{\gamma_2}(s), \\
   \tau_{\gamma_1}(s) &= \tau_{\gamma_2}(s)
   \end{aligned}
   $$
   이라 하자.
   - (i) 어떤 $s_0 \in I$에서 $\gamma_1(s_0) = \gamma_2(s_0)$, $\mathbf{t}_{\gamma_1}(s_0) = \mathbf{t}_{\gamma_2}(s_0)$, $\mathbf{n}_{\gamma_1}(s_0) = \mathbf{n}_{\gamma_2}(s_0)$이면 $\gamma_1 = \gamma_2$이다.
   - (ii) 고유 강체 운동 $f$로서 $\gamma_2 = f \circ \gamma_1$인 것이 정확히 하나 있다. $s_0 \in I$이고 $Q = F_{\gamma_2}(s_0)\,F_{\gamma_1}(s_0)^T$이면, 그 $f$는 모든 $x \in \mathbb{R}^3$에서
     $$
     \begin{aligned}
     f(x) &= Qx + \gamma_2(s_0) \\
     &\quad - Q\gamma_1(s_0)
     \end{aligned}
     $$
     이고, 모든 $s \in I$에서 $F_{\gamma_2}(s) = Q\,F_{\gamma_1}(s)$이다.
   - (iii) 어떤 $s_1 \in I$에서 $\tau_{\gamma_1}(s_1) \ne 0$이면, 강체 운동 $g$로서 $\gamma_2 = g \circ \gamma_1$인 것은 (ii)의 $f$뿐이다.
3. (역방향) $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이고 모든 $s \in I$에서 $0 < \kappa_\gamma(s)$이며 $f$가 고유 강체 운동이면, $f \circ \gamma$는 $3$번 연속미분가능한 정칙 곡선이고 모든 $s \in I$에서 $0 < \kappa_{f \circ \gamma}(s)$이며, 모든 점에서 속력, 곡률, 열률이 $\gamma$의 것과 같다.
4. (단위 속력 곡선) 특히 (1)의 가정에서 (1)의 $\beta$는 곡률이 $\kappa$, 열률이 $\tau$이고 $s_0$에서 점 $p$를 지나며 $F_\beta(s_0) = [u \; v \; w]$인 하나뿐인 $3$번 연속미분가능한 단위 속력 곡선 $I \to \mathbb{R}^3$이다. 또 $3$번 연속미분가능한 두 단위 속력 곡선 $I \to \mathbb{R}^3$의 곡률이 같고 늘 양수이며 열률이 같으면, 두 곡선은 고유 강체 운동 꼭 하나로 겹쳐진다.
:::

:::english
Let $I$ be an interval. In this entry, $\kappa$ and $\tau$ without subscripts denote given real functions $I \to \mathbb{R}$; curvature and torsion of a curve always carry the subscript.

1. (Existence) Let $\kappa$ be continuously differentiable with $\kappa(s) > 0$ for all $s \in I$, let $\tau$ be continuous, let $s_0 \in I$, $p \in \mathbb{R}^3$, and let $u, v, w$ be a positively oriented orthonormal basis of $\mathbb{R}^3$. The matrix-valued function
   $$
   \begin{aligned}
   &L(s) \\
   &\quad = \begin{pmatrix} 0 & -\kappa(s) & 0 \\ \kappa(s) & 0 & -\tau(s) \\ 0 & \tau(s) & 0 \end{pmatrix}
   \end{aligned}
   $$
   is continuous with skew-symmetric values, and there is exactly one $Y : I \to M_{3 \times 3}$ with $Y' = YL$ and $Y(s_0) = [u \; v \; w]$. Let $\mathbf{y}_1, \mathbf{y}_2, \mathbf{y}_3$ be its column functions and $\beta(s) = p + \int_{s_0}^{s} \mathbf{y}_1$. Then:
   - (i) $\beta$ is a 3 times continuously differentiable unit-speed curve, hence regular, and $\kappa_\beta(s) > 0$ for all $s$.
   - (ii) $\beta(s_0) = p$ and $F_\beta(s_0) = [u \; v \; w]$.
   - (iii) $\kappa_\beta = \kappa$ and $\tau_\beta = \tau$.
   - (iv) $\beta' = \mathbf{t}_\beta = \mathbf{y}_1$, $\mathbf{n}_\beta = \mathbf{y}_2$, $\mathbf{b}_\beta = \mathbf{y}_3$; that is, $F_\beta = Y$ and $K_\beta = L$.
2. (Uniqueness) Let $\gamma_1, \gamma_2 : I \to \mathbb{R}^3$ be 3 times continuously differentiable regular curves with positive curvature, and suppose they have the same speed, the same curvature and the same torsion at every $s \in I$.
   - (i) If $\gamma_1(s_0) = \gamma_2(s_0)$, $\mathbf{t}_{\gamma_1}(s_0) = \mathbf{t}_{\gamma_2}(s_0)$ and $\mathbf{n}_{\gamma_1}(s_0) = \mathbf{n}_{\gamma_2}(s_0)$ for some $s_0 \in I$, then $\gamma_1 = \gamma_2$.
   - (ii) There is exactly one proper rigid motion $f$ with $\gamma_2 = f \circ \gamma_1$. For $s_0 \in I$ and $Q = F_{\gamma_2}(s_0) F_{\gamma_1}(s_0)^T$ it is $f(x) = Qx + \gamma_2(s_0) - Q\gamma_1(s_0)$, and $F_{\gamma_2}(s) = Q F_{\gamma_1}(s)$ for all $s$.
   - (iii) If $\tau_{\gamma_1}(s_1) \ne 0$ for some $s_1 \in I$, then $f$ is the only rigid motion $g$ with $\gamma_2 = g \circ \gamma_1$.
3. (Converse) If $\gamma : I \to \mathbb{R}^3$ is a 3 times continuously differentiable regular curve with positive curvature and $f$ is a proper rigid motion, then $f \circ \gamma$ is such a curve with the same speed, curvature and torsion at every point.
4. (Unit-speed curves) In particular, under the hypotheses of (1), $\beta$ is the only 3 times continuously differentiable unit-speed curve $I \to \mathbb{R}^3$ with curvature $\kappa$, torsion $\tau$, $\beta(s_0) = p$ and $F_\beta(s_0) = [u \; v \; w]$; and two 3 times continuously differentiable unit-speed curves $I \to \mathbb{R}^3$ with the same positive curvature and the same torsion differ by exactly one proper rigid motion.
:::

## 직관

프레네–세레 공식은 곡선이 한 걸음 나아갈 때 틀 $\mathbf{t}_\gamma, \mathbf{n}_\gamma, \mathbf{b}_\gamma$가 어떻게 도는지를 곡률과 열률로 말합니다. $\mathbf{t}_\gamma$는 $\mathbf{n}_\gamma$ 쪽으로 곡률만큼 기울고, $\mathbf{b}_\gamma$는 $\mathbf{n}_\gamma$ 쪽으로 열률만큼 기웁니다. 그러니 출발점과 처음 틀을 정하고 곡률과 열률을 매 순간 알려 주면, 틀이 도는 방법이 정해지고, 곡선은 단위 접벡터를 따라 걸으면 되므로 곡선도 정해집니다. (1)은 이 걷기를 반대칭 계수의 행렬 방정식 $Y' = YL$로 적은 것입니다. 반대칭이어서 틀은 늘 정규직교로 남고 행렬식도 $1$로 남으므로, 걸어서 얻은 틀이 정말로 그 곡선의 프레네 틀이 됩니다.

곡률과 열률은 고유 강체 운동, 곧 돌리고 미는 것에서 그대로이므로 (3), 곡률과 열률만 보고는 공간에서의 자리와 방향을 알 수 없습니다. (2)는 거꾸로 알 수 없는 것이 그것뿐이라는 것입니다. 두 곡선의 한 시각의 점과 틀을 겹치는 고유 강체 운동을 하면, 그 뒤로는 같은 규칙으로 걸으므로 끝까지 겹칩니다. 틀은 양의 방향이므로 두 틀을 겹치는 행렬은 행렬식이 $1$이고, 거울에 비추는 운동은 필요 없습니다. 거울에 비추면 열률의 부호가 바뀌므로, 열률이 $0$이 아닌 점이 하나라도 있으면 거울을 섞은 강체 운동으로는 겹칠 수 없습니다((2)의 (iii)).

곡률에 연속미분가능을 묻는 까닭은, $3$번 연속미분가능한 곡선의 곡률이 늘 양수이면 곡률이 연속미분가능하기 때문입니다([[curvature-of-a-curve|곡선의 곡률]]의 (5)의 (iii)). 증명에서는 $\beta'' = \kappa\mathbf{y}_2$를 한 번 더 미분할 때 이 가정을 씁니다.

## 증명

:::idea
(1)은 [[skew-symmetric-linear-system|반대칭 계수의 선형계]]의 (5)로 $Y$를 얻고, $Y$의 값이 행렬식이 $1$인 직교행렬로 남는다는 것에서 세 열이 늘 양의 방향 정규직교 기저임을 읽은 뒤, 열의 미분 공식 $\mathbf{y}_1' = \kappa\mathbf{y}_2$, $\mathbf{y}_2' = -\kappa\mathbf{y}_1 + \tau\mathbf{y}_3$, $\mathbf{y}_3' = -\tau\mathbf{y}_2$로 $\beta$의 프레네 틀이 $Y$임을 확인한다. (2)는 두 곡선의 프레네 틀이 같은 방정식 $F' = FK$([[frenet-serret-formulas|프레네–세레 공식]]의 (2))를 만족하므로, 반대칭 계수의 선형계의 (5)의 (iii)에 의해 한 시각에서 같으면 늘 같다는 것에서 시작하고, 한 시각의 틀을 겹치는 행렬을 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 (7)로 만든다.
:::

:::hint
(1)의 (iii)에서 $\tau_\beta$는 단위 속력 곡선의 공식 $\tau_\beta = \langle \mathbf{n}_\beta', \mathbf{b}_\beta \rangle$에 $\mathbf{n}_\beta = \mathbf{y}_2$, $\mathbf{b}_\beta = \mathbf{y}_3$을 넣으면 나옵니다. (2)의 (i)에서 $\mathbf{b}$는 따로 맞출 필요가 없습니다. $\mathbf{b}_\gamma = \mathbf{t}_\gamma \times \mathbf{n}_\gamma$이기 때문입니다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호, "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호, "호 (n)"은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 번호, "곡률 (n)"은 [[curvature-of-a-curve|곡선의 곡률]]의 번호, "틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호, "열률 (n)"은 [[torsion-of-a-curve|열률]]의 번호, "공식 (n)"은 [[frenet-serret-formulas|프레네–세레 공식]]의 번호, "반대칭 (n)"은 [[skew-symmetric-linear-system|반대칭 계수의 선형계]]의 번호, "기저 (n)"은 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 번호, "행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호, "강체 (n)"은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 번호이다.

**(1).** *$L$과 $Y$.* $\kappa$는 연속미분가능, 곧 $1$번 연속미분가능하므로([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (i)) 같은 항목의 (1)의 (iii)에 의해 연속이다. $-\kappa$, $-\tau$와 상수함수 $0$도 연속이다. 행렬값 함수의 연속은 성분 함수마다의 연속이므로 $L$은 연속이다. $L(s)^T$는 $(j, k)$ 성분이 $L(s)$의 $(k, j)$ 성분인 행렬이므로, 아홉 성분을 비교하면 $L(s)^T = -L(s)$이다. 따라서 $L$은 반대칭 (5)의 가정을 만족하고, 반대칭 (5)의 (iii)에 의해 $Y' = YL$을 만족하고 $Y(s_0) = [u \; v \; w]$인 $Y$가 정확히 하나 있다.

*열은 늘 양의 방향 정규직교 기저이다.* 기저 (1)에 의해 $[u \; v \; w]$는 직교행렬이고, 양의 방향의 정의에 의해 $\det [u \; v \; w] = 1$이다. 반대칭 (5)의 (ii)에 의해 모든 $s \in I$에서 $Y(s)$는 직교행렬이고 $\det Y(s) = \det Y(s_0) = 1$이다. $Y(s) = [\mathbf{y}_1(s) \; \mathbf{y}_2(s) \; \mathbf{y}_3(s)]$이므로 기저 (1)의 마지막 문장에 의해 $\mathbf{y}_1(s), \mathbf{y}_2(s), \mathbf{y}_3(s)$는 정규직교 기저이고, 행렬식이 $1$이므로 양의 방향이다. 기저 (4)에 의해
$$
\mathbf{y}_1(s) \times \mathbf{y}_2(s) = \mathbf{y}_3(s)
$$
이다. 또 $\lVert \mathbf{y}_k(s) \rVert = 1$이고 $j \ne k$이면 $\langle \mathbf{y}_j(s), \mathbf{y}_k(s) \rangle = 0$이다.

*열의 미분.* $L$의 $(2, 1)$ 성분 함수는 $\kappa$, $(1, 2)$ 성분 함수는 $-\kappa$, $(3, 2)$ 성분 함수는 $\tau$, $(2, 3)$ 성분 함수는 $-\tau$이고 나머지 다섯은 $0$이다. 반대칭 (5)의 (iv)에 의해 세 열 함수는 미분가능하고
$$
\begin{aligned}
\mathbf{y}_1' &= \kappa\,\mathbf{y}_2, \\
\mathbf{y}_2' &= -\kappa\,\mathbf{y}_1 + \tau\,\mathbf{y}_3, \\
\mathbf{y}_3' &= -\tau\,\mathbf{y}_2
\end{aligned}
$$
이다(세 식은 $I$의 각 점에서의 값의 등식이다).

*차수.* $Y$는 미분가능하므로 행렬값 (3)의 마지막 문장에 의해 연속이고, 행렬값 (1)의 (i)에 의해 세 열 함수 $\mathbf{y}_k$는 연속인 곡선, 곧 곡선 (1)의 (i)에 의해 $0$번 연속미분가능한 곡선이다. $\kappa$와 $\tau$도 $0$번 연속미분가능한 실함수이므로([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (i)) 곡선 (2)의 (i)에 의해 위의 세 식의 오른쪽은 연속인 곡선이다. 따라서 세 $\mathbf{y}_k$는 도함수가 연속인 미분가능한 곡선, 곧 연속미분가능한 곡선이고, 곡선 (1)의 (i)에 의해 $1$번 연속미분가능하다. 이제 $\kappa$가 $1$번 연속미분가능하고(가정) $\mathbf{y}_2$가 $1$번 연속미분가능하므로 곡선 (2)의 (i)에 의해 $\mathbf{y}_1' = \kappa\mathbf{y}_2$는 $1$번 연속미분가능하고, 곡선 (1)의 (ii)에 의해 $\mathbf{y}_1$은 $2$번 연속미분가능하다. 곡선 (4)의 (ii)를 $\mathbf{y}_1$($k = 2$, 그 번호의 기준점을 $s_0$, 상수 벡터를 $p$로)에 쓰면 $\beta$는 $3$번 연속미분가능하고 $\beta' = \mathbf{y}_1$, $\beta(s_0) = p$이다. 곡률에 대한 가정 가운데 연속미분가능은 이 문단에서만 쓴다.

*(i)과 곡률.* 모든 $s$에서 $\lVert \beta'(s) \rVert = \lVert \mathbf{y}_1(s) \rVert = 1$이고 $\beta$는 $1$번 연속미분가능하므로(곡선 (1)의 (iii)) $\beta$는 단위 속력 곡선이다. 호 (3)의 (i)에 의해 $\beta$는 정칙 곡선이고 $\mathbf{t}_\beta = \beta' = \mathbf{y}_1$이다. 곡선 (1)의 (ii)에 의해 $\beta'' = (\beta')' = \mathbf{y}_1' = \kappa\mathbf{y}_2$이고, 곡률 (2)와 [[norm-in-inner-product-space|노름]]의 (3)에 의해
$$
\begin{aligned}
\kappa_\beta(s) &= \lVert \kappa(s)\,\mathbf{y}_2(s) \rVert \\
&= |\kappa(s)| \cdot 1 = \kappa(s) > 0
\end{aligned}
$$
이다. 이것으로 (i)과 (iii)의 앞의 식이 나온다.

*(iv).* 위에서 $\mathbf{t}_\beta' = \mathbf{y}_1' = \kappa\mathbf{y}_2$이고 $\lVert \mathbf{t}_\beta'(s) \rVert = \kappa(s)$이므로, 주법벡터의 정의에 의해 $\mathbf{n}_\beta(s) = \kappa(s)^{-1}\kappa(s)\,\mathbf{y}_2(s) = \mathbf{y}_2(s)$이다. 종법벡터의 정의와 위의 외적의 식에 의해 $\mathbf{b}_\beta(s) = \mathbf{y}_1(s) \times \mathbf{y}_2(s) = \mathbf{y}_3(s)$이다. $F_\beta(s)$와 $Y(s)$는 열이 차례로 같으므로 [[matrix|행렬]]의 (3)에 의해 $F_\beta(s) = Y(s)$이다.

*(ii).* $F_\beta(s_0) = Y(s_0) = [u \; v \; w]$이고 그 첫째, 둘째, 셋째 열이 $\mathbf{t}_\beta(s_0)$, $\mathbf{n}_\beta(s_0)$, $\mathbf{b}_\beta(s_0)$이므로 이것들은 차례로 $u$, $v$, $w$이다. $\beta(s_0) = p$는 위에서 보았다.

*(iii)의 열률.* 열률 (1)과 위의 식들, 정규직교 관계에 의해
$$
\begin{aligned}
\tau_\beta(s) &= \langle \mathbf{n}_\beta'(s), \mathbf{b}_\beta(s) \rangle \\
&= \langle -\kappa(s)\mathbf{y}_1(s) + \tau(s)\mathbf{y}_3(s), \\
&\qquad \mathbf{y}_3(s) \rangle \\
&= -\kappa(s) \cdot 0 + \tau(s) \cdot 1 = \tau(s)
\end{aligned}
$$
이다.

*$K_\beta = L$.* $\beta$의 속력은 $1$이고 곡률은 $\kappa$, 열률은 $\tau$이므로 $K_\beta(s)$와 $L(s)$는 성분이 모두 같고, [[matrix|행렬]]의 (2)에 의해 $K_\beta(s) = L(s)$이다. 이것으로 (iv)가 끝난다.

**(2)의 (i).** 모든 $s$에서 $\gamma_1$과 $\gamma_2$의 속력, 곡률, 열률이 같으므로 $K_{\gamma_1}(s)$와 $K_{\gamma_2}(s)$는 성분이 모두 같고, [[matrix|행렬]]의 (2)에 의해 $K_{\gamma_1} = K_{\gamma_2}$이다. 이것을 $K$라 하자. 공식 (2)에 의해 $K$는 연속이고 그 값은 모두 반대칭행렬이며, 틀 (3)에 의해 미분가능한 두 행렬값 함수 $F_{\gamma_1}$, $F_{\gamma_2}$는 모두 $F_{\gamma_j}' = F_{\gamma_j}K$를 만족한다. 종법벡터의 정의에 의해 $\mathbf{b}_{\gamma_1}(s_0) = \mathbf{t}_{\gamma_1}(s_0) \times \mathbf{n}_{\gamma_1}(s_0) = \mathbf{t}_{\gamma_2}(s_0) \times \mathbf{n}_{\gamma_2}(s_0) = \mathbf{b}_{\gamma_2}(s_0)$이므로 $F_{\gamma_1}(s_0) = F_{\gamma_2}(s_0)$이다([[matrix|행렬]]의 (3)). 반대칭 (5)의 (iii)을 $L = K$에 쓰면 $F_{\gamma_1} = F_{\gamma_2}$이고, 첫째 열을 비교하면 $\mathbf{t}_{\gamma_1} = \mathbf{t}_{\gamma_2}$이다. 정칙 (1)의 (i)과 속력이 같다는 가정에 의해 모든 $s$에서
$$
\begin{aligned}
\gamma_1'(s) &= \lVert \gamma_1'(s) \rVert\,\mathbf{t}_{\gamma_1}(s) \\
&= \lVert \gamma_2'(s) \rVert\,\mathbf{t}_{\gamma_2}(s) = \gamma_2'(s)
\end{aligned}
$$
이다. 곡선 (2)의 (i)에 의해 $\gamma_1 - \gamma_2 = \gamma_1 + (-1)\gamma_2$는 $1$번 연속미분가능하고, 곡선 (2)의 (iv)에 의해 그 도함수는 $\gamma_1' - \gamma_2'$, 곧 늘 $0_{\mathbb{R}^3}$이다. 곡선 (4)의 (i)에 의해 $\gamma_1 - \gamma_2$는 값이 하나인 곡선이고 그 값은 $\gamma_1(s_0) - \gamma_2(s_0) = 0_{\mathbb{R}^3}$이다. 따라서 $\gamma_1 = \gamma_2$이다.

**(2)의 (ii).** *있음.* $s_0 \in I$를 잡고, $j = 1, 2$에 대하여 $\mathbf{t}_j = \mathbf{t}_{\gamma_j}(s_0)$, $\mathbf{n}_j = \mathbf{n}_{\gamma_j}(s_0)$, $\mathbf{b}_j = \mathbf{b}_{\gamma_j}(s_0)$로 줄여 쓴다(이 문단에서만 쓰는 글자이다). 틀 (1)에 의해 $\mathbf{t}_j, \mathbf{n}_j, \mathbf{b}_j$는 양의 방향 정규직교 기저이고 $F_{\gamma_j}(s_0) = [\mathbf{t}_j \; \mathbf{n}_j \; \mathbf{b}_j]$이다. 기저 (7)에 의해 $Q = F_{\gamma_2}(s_0)F_{\gamma_1}(s_0)^T$는 행렬식이 $1$인 직교행렬이고
$$
Q\mathbf{t}_1 = \mathbf{t}_2, \quad Q\mathbf{n}_1 = \mathbf{n}_2, \quad Q\mathbf{b}_1 = \mathbf{b}_2
$$
이다. $c = \gamma_2(s_0) - Q\gamma_1(s_0)$로 두고 $f(x) = Qx + c$라 하면 $f$는 고유 강체 운동이다. 곡선 $\tilde{\gamma} = f \circ \gamma_1$을 생각하자(글자 $\tilde{\gamma}$는 이 증명 안에서만 쓴다). 틀 (6)에 의해 $\tilde{\gamma}$는 $3$번 연속미분가능한 정칙 곡선이고 곡률이 $\kappa_{\gamma_1}$과 같아 늘 양수이며, $\mathbf{t}_{\tilde{\gamma}} = Q\mathbf{t}_{\gamma_1}$, $\mathbf{n}_{\tilde{\gamma}} = Q\mathbf{n}_{\gamma_1}$, $F_{\tilde{\gamma}} = QF_{\gamma_1}$이다. 강체 (6)의 (ii)에 의해 $\tilde{\gamma}$의 속력은 $\gamma_1$의 것과 같고, 열률 (6)에 의해 $\tau_{\tilde{\gamma}} = (\det Q)\tau_{\gamma_1} = \tau_{\gamma_1}$이다. 따라서 $\tilde{\gamma}$와 $\gamma_2$는 모든 점에서 속력, 곡률, 열률이 같다. 또 $\tilde{\gamma}(s_0) = Q\gamma_1(s_0) + c = \gamma_2(s_0)$이고 $\mathbf{t}_{\tilde{\gamma}}(s_0) = Q\mathbf{t}_1 = \mathbf{t}_2$, $\mathbf{n}_{\tilde{\gamma}}(s_0) = Q\mathbf{n}_1 = \mathbf{n}_2$이다. (i)을 $\tilde{\gamma}$와 $\gamma_2$에 쓰면 $\gamma_2 = \tilde{\gamma} = f \circ \gamma_1$이고, 따라서 $F_{\gamma_2} = F_{\tilde{\gamma}} = QF_{\gamma_1}$이다.

*하나뿐임.* $g$가 고유 강체 운동이고 $\gamma_2 = g \circ \gamma_1$이라 하자. 강체 운동의 정의에 의해 $\det Q' = 1$인 직교행렬 $Q'$과 $c' \in \mathbb{R}^3$이 있어 모든 $x$에서 $g(x) = Q'x + c'$이다. 틀 (6)에 의해 $\mathbf{t}_2 = \mathbf{t}_{g \circ \gamma_1}(s_0) = Q'\mathbf{t}_1$, $\mathbf{n}_2 = Q'\mathbf{n}_1$, $\mathbf{b}_2 = (\det Q')Q'\mathbf{b}_1 = Q'\mathbf{b}_1$이다. 기저 (7)의 "정확히 하나"에 의해 $Q' = Q$이다. 또 $\gamma_2(s_0) = Q'\gamma_1(s_0) + c'$이므로 $c' = \gamma_2(s_0) - Q\gamma_1(s_0) = c$이다. 따라서 모든 $x$에서 $g(x) = f(x)$, 곧 $g = f$이다. 하나뿐이므로 어느 $s_0$으로 만들어도 같은 $f$이다.

**(2)의 (iii).** $g$가 강체 운동이고 $\gamma_2 = g \circ \gamma_1$이며 $g(x) = Q'x + c'$($Q'$은 직교행렬)이라 하자. [[orthogonal-matrix|직교행렬]]의 (5)에 의해 $\det Q'$은 $1$이거나 $-1$이다. $\det Q' = -1$이면 열률 (6)에 의해 $\tau_{\gamma_2}(s_1) = -\tau_{\gamma_1}(s_1)$이고, 가정 $\tau_{\gamma_2}(s_1) = \tau_{\gamma_1}(s_1)$과 합치면 $2\tau_{\gamma_1}(s_1) = 0$, 곧 $\tau_{\gamma_1}(s_1) = 0$이 되어 가정과 어긋난다. 따라서 $\det Q' = 1$이고 $g$는 고유 강체 운동이므로 (ii)에 의해 $g = f$이다.

**(3).** 틀 (6)에 의해 $f \circ \gamma$는 $3$번 연속미분가능한 정칙 곡선이고 곡률이 $\gamma$의 것과 같아 늘 양수이다. 강체 (6)의 (ii)에 의해 속력이 같고, 열률 (6)에 의해 $f$의 직교행렬 부분의 행렬식이 $1$이므로 열률이 같다.

**(4).** (1)의 $\beta$는 (1)에 의해 그런 곡선이다. $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 단위 속력 곡선이고 곡률이 $\kappa$, 열률이 $\tau$이며 $\gamma(s_0) = p$, $F_\gamma(s_0) = [u \; v \; w]$라 하자. 호 (3)의 (i)에 의해 $\gamma$는 정칙 곡선이고, $\gamma$와 $\beta$는 속력이 늘 $1$이고 곡률과 열률이 같으며, $s_0$에서 점이 같고 $\mathbf{t}$와 $\mathbf{n}$이 각각 $u$, $v$로 같다. (2)의 (i)에 의해 $\gamma = \beta$이다. 둘째 문장은 두 곡선의 속력이 늘 $1$로 같으므로 (2)의 (ii)이다. $\blacksquare$
:::

## 예시와 반례

:::example[원을 기본정리의 방정식으로 다시 짓기]
$I = \mathbb{R}$에서 $\kappa$를 늘 $1$, $\tau$를 늘 $0$인 상수함수로 두고 $s_0 = 0$, $p = 0_{\mathbb{R}^3}$, $u, v, w$를 표준기저 $e_1, e_2, e_3$으로 잡습니다([[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 (2)). 열이
$$
\begin{aligned}
\mathbf{y}_1(s) &= (\cos s,\ \sin s,\ 0), \\
\mathbf{y}_2(s) &= (-\sin s,\ \cos s,\ 0), \\
\mathbf{y}_3(s) &= (0,\ 0,\ 1)
\end{aligned}
$$
인 $Y$를 봅시다. $Y(0) = I_3 = [e_1 \; e_2 \; e_3]$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해 $\mathbf{y}_1' = \mathbf{y}_2$, $\mathbf{y}_2' = -\mathbf{y}_1$, $\mathbf{y}_3' = 0_{\mathbb{R}^3}$입니다. 한편 행렬의 곱을 계산하면 $Y(s)L(s)$의 열은 차례로 $\mathbf{y}_2(s)$, $-\mathbf{y}_1(s)$, $0_{\mathbb{R}^3}$이고, [[matrix-valued-functions|행렬값 함수]]의 (4)의 (i)에 의해 이것은 $Y'(s)$의 열과 같으므로 $Y' = YL$입니다. (1)의 "정확히 하나"에 의해 이것이 그 $Y$입니다. 그러면 $\beta(s) = \int_0^s \mathbf{y}_1 = (\sin s,\ 1 - \cos s,\ 0)$이고(도함수가 $\mathbf{y}_1$인 곡선 $(\sin s, -\cos s, 0)$에 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (4)의 (i)을 씁니다), 이것은 중심이 $(0, 1, 0)$이고 반지름이 $1$인 원을 $e_3$에 수직인 평면에서 도는 곡선입니다. 곡률이 $1$이고 열률이 $0$인 곡선은 (2)에 의해 이 곡선을 고유 강체 운동으로 옮긴 것뿐입니다.
:::

:::counterexample[처음 틀이 양의 방향이 아니면 그런 곡선이 없다]
$e_1, e_2, -e_3$은 정규직교 기저이지만 $\det [e_1 \; e_2 \; -e_3] = -1$이어서 양의 방향이 아닙니다. 곡률이 늘 양수인 $3$번 연속미분가능한 정칙 곡선 $\gamma$의 프레네 틀은 [[frenet-frame|프레네 틀]]의 (1)에 의해 모든 시각에서 행렬식이 $1$이므로, 어떤 $\kappa$, $\tau$에서도 $F_\gamma(s_0) = [e_1 \; e_2 \; -e_3]$인 곡선은 없습니다. (1)에서 $u, v, w$가 양의 방향이어야 하는 까닭이 이것입니다. 증명에서는 이 가정이 $\mathbf{y}_1 \times \mathbf{y}_2 = \mathbf{y}_3$, 곧 $\mathbf{b}_\beta = \mathbf{y}_3$을 줍니다. 양의 방향이 아닌 기저에서 출발해 같은 방정식을 풀면 $\mathbf{y}_1 \times \mathbf{y}_2 = -\mathbf{y}_3$이 되어 $\beta$의 열률은 $-\tau$입니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $\gamma_2 = \gamma_1 + q$ ($q \in \mathbb{R}^3$)이면 $Q$와 $f$는?]
$x$에서의 값이 $x + q$인 평행이동은 고유 강체 운동이므로 [[frenet-frame|프레네 틀]]의 (6)에 의해 $F_{\gamma_2} = I_3 F_{\gamma_1} = F_{\gamma_1}$입니다. $F_{\gamma_1}(s_0)$는 직교행렬이므로 $Q = F_{\gamma_1}(s_0)F_{\gamma_1}(s_0)^T = I_3$이고, $f(x) = x + \gamma_2(s_0) - \gamma_1(s_0) = x + q$입니다. 예상대로 평행이동 그 자체입니다.
:::

:::check[(2)의 (iii)에서 열률이 늘 $0$이면 왜 결론이 깨질 수 있는가?]
열률이 늘 $0$이면 거울에 비춘 곡선도 열률이 $-0 = 0$으로 같으므로, 증명의 $\det Q' = -1$인 경우를 배제할 수 없습니다. 실제로 $\gamma(s) = (\cos s,\ \sin s,\ 0)$이고 $D$가 대각성분이 $1, 1, -1$인 대각행렬이면 모든 $s$에서 $D\gamma(s) = \gamma(s)$이므로, $\gamma_1 = \gamma_2 = \gamma$에 대해 $\gamma_2 = g \circ \gamma_1$인 강체 운동 $g$로 항등함수 말고도 $x$에서의 값이 $Dx$인 함수가 있습니다. 고유 강체 운동만 보면 (ii)대로 항등함수 하나입니다.
:::
