---
title: 수직인 두 방향의 법곡률의 합
title_en: Sum of Normal Curvatures in Orthogonal Directions
aliases: [법곡률의 합과 평균 곡률, sum of normal curvatures, normal curvatures and mean curvature]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "한 점에서 서로 수직인 두 단위 접벡터의 법곡률을 더하면 두 방향을 어떻게 골라도 평균 곡률의 두 배, 곧 두 주곡률의 합이다. 그래서 평균 곡률이 0 인 점에서는 수직인 두 방향의 법곡률이 늘 부호만 다르고, 평면점이 아니면 서로 수직인 두 점근 방향이 있다."
requires: [standard-inner-product, norm-in-inner-product-space, orthonormal-basis, matrix-in-bases, trace, determinant-and-trace-of-linear-map, square-root-exists, cosine-and-sine, inverse-cosine, trigonometric-values-and-pi-estimates, angle-and-orthogonal-parametrization, interval, regular-curve, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, first-fundamental-form, second-fundamental-form, shape-operator, examples-of-shape-operator, principal-curvatures, gauss-and-mean-curvature, curve-on-a-parametrized-surface, normal-and-geodesic-curvature, normal-curvature-and-shape-operator, euler-formula-for-normal-curvature, lines-of-curvature-and-asymptotic-directions]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, 2.2 Exercises, 연습문제 9, p.54; 연습문제 8, p.54; Definition (Gaussian curvature, mean curvature), p.49; Example 6, p.49–50"
    checked: original
    note: "출처의 연습문제 9 는 첫째 주방향과 θ 의 각을 이루는 방향의 법곡률을 κ_n(θ) 로 두고 '(a) Show that H = (1/2π)∫₀^{2π} κ_n(θ)dθ. (b) Show that H = ½(κ_n(θ) + κ_n(θ + π/2)) for any θ' 와, (c) 에서 m ≥ 3 개의 고른 방향의 평균을 묻는다. (1)의 마지막 식이 (b)이고, (1)의 첫 식은 주방향에서 각을 재지 않고 아무 정규직교 쌍으로 진술한 것이다. 출처의 H 는 ½(k₁ + k₂) 로 이 사이트와 같다(p.49). 연습문제 8 은 '(a) Prove that the principal directions bisect the asymptotic directions at a hyperbolic point. (b) Prove that if the asymptotic directions of M are orthogonal, then M is minimal. Prove the converse assuming M has no planar points' 이고, (3)의 (ii)와 (iii)이 (b)를 점마다 진술한 것이다. 반례 '수직이 아닌 두 점근 방향의 법곡률의 합은 2H 가 아닐 수 있다' 는 Example 6 의 안장 (u, v, uv) 에서 출처가 'the u- and v-curves are asymptotic curves' 라 한 두 좌표 방향을 쓴다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, B Euler's formula, 11.3 Exercise, 11.4 Exercise, p.100, surfaces-curvature.tex:549–557; 10 Curvatures, C More curvatures, p.93, surfaces-curvature.tex:126–183; 해답 11.3, 11.4, 11.9, sol-new.tex:1444–1452, 1467–1470"
    checked: original
    note: "출처의 11.3 Exercise 는 'Show that the sum of the normal curvatures for any pair of orthogonal tangent directions, at p is H(p) — the mean curvature at p' 이고 해답은 'Apply 11.2 and the definition of mean curvature' 이다. 출처는 10장에서 평균 곡률을 H = k₁ + k₂ 로 정의하고 각주에 'Some authors define it as ½·(k₁(p) + k₂(p))' 라 적으므로, 11.3 의 답 H(p) 는 그 약속의 H 이다. 이 사이트의 H_𝐱 는 ½(k₁ + k₂) 이므로 (1)의 값은 2H_𝐱(p) 로 적힌다. 11.4 Exercise 는 법곡률의 제곱의 평균이 (3/8)H(p)² − ½K(p) 임을 보이게 하고(해답이 'H = k₁ + k₂' 를 다시 적는다), 이 항목은 적분 평균을 다루지 않는다. 11.9 Exercise 의 해답은 나선면의 두 좌표 곡선 족이 점근 곡선이고 서로 수직이라는 것에 11.3 을 써서 평균 곡률이 0 임을 보이라고 한다. (3)의 (ii)가 그 논법이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^3$의 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$와 평면점은 [[principal-curvatures|주곡률과 주방향]], 가우스 곡률 $K_{\mathbf{x}}$와 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]], 점근 방향은 [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 것이다. 대각합 $\operatorname{tr}$은 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 것이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며, $p \in U$이다. $S = \operatorname{Shape}_{\mathbf{x}}(p)$, $k_1 = k_{\mathbf{x},1}(p)$, $k_2 = k_{\mathbf{x},2}(p)$로 줄여 쓴다.

1. (수직인 두 방향) $v$, $w \in T_p\mathbf{x}$가 $\lVert v \rVert = \lVert w \rVert = 1$이고 $\langle v, w \rangle = 0$이면
   $$
   \begin{aligned}
   &\langle S(v), v \rangle + \langle S(w), w \rangle \\
   &\quad = \operatorname{tr} S = k_1 + k_2 = 2H_{\mathbf{x}}(p)
   \end{aligned}
   $$
   이다. 특히 [[euler-formula-for-normal-curvature|법곡률의 오일러 공식]]의 $b_1$, $b_2$와 실수 $\theta$에 대하여 $v = \cos\theta\, b_1 + \sin\theta\, b_2$, $w = -\sin\theta\, b_1 + \cos\theta\, b_2$로 두면 이 둘은 위의 조건을 만족하고, 오일러 공식의 두 값의 합 $(k_1\cos^2\theta + k_2\sin^2\theta) + (k_1\sin^2\theta + k_2\cos^2\theta)$가 $2H_{\mathbf{x}}(p)$이다.
2. (곡선) $J$, $J'$이 구간이고 $c : J \to \mathbb{R}^2$, $d : J' \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이며, $t \in J$, $s \in J'$에서 $c(t) = d(s) = p$이고 $\langle (\mathbf{x} \circ c)'(t), (\mathbf{x} \circ d)'(s) \rangle = 0$이면
   $$
   \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) + \kappa_{\mathrm{n}}^{\mathbf{x}}[d](s) = 2H_{\mathbf{x}}(p)
   $$
   이다.
3. (평균 곡률이 $0$인 점)
   - (i) $H_{\mathbf{x}}(p) = 0$인 것은 정확히 (1)의 조건을 만족하는 모든 $v$, $w$에서 $\langle S(v), v \rangle = -\langle S(w), w \rangle$일 때이다.
   - (ii) $p$에서의 점근 방향 $v$, $w$가 $\langle v, w \rangle = 0$을 만족하면 $H_{\mathbf{x}}(p) = 0$이다.
   - (iii) $H_{\mathbf{x}}(p) = 0$이고 $p$가 평면점이 아니면 $k_1 < 0 < k_2$, $K_{\mathbf{x}}(p) < 0$이고, 길이가 $1$인 점근 방향은 정확히 $2^{-1/2}(\pm b_1 \pm b_2)$의 네 벡터이다(부호는 따로 고르고, $b_1$, $b_2$는 (1)의 것이다). $2^{-1/2}(b_1 + b_2)$와 $2^{-1/2}(b_1 - b_2)$는 서로 수직인 점근 방향이다.
:::

:::english
Let $\mathbf{x}$ be a $C^2$ regular parametrized surface, $p \in U$, $S = \operatorname{Shape}_{\mathbf{x}}(p)$ with principal curvatures $k_1 \le k_2$.
1. For orthonormal $v, w \in T_p\mathbf{x}$, $\langle S(v), v \rangle + \langle S(w), w \rangle = \operatorname{tr} S = k_1 + k_2 = 2H_{\mathbf{x}}(p)$. In Euler's form, the values at $\theta$ and at the perpendicular direction add up to $2H_{\mathbf{x}}(p)$.
2. For two curves on $\mathbf{x}$ through $p$ with perpendicular velocities, $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) + \kappa_{\mathrm{n}}^{\mathbf{x}}[d](s) = 2H_{\mathbf{x}}(p)$.
3. $H_{\mathbf{x}}(p) = 0$ iff the normal curvatures of any two perpendicular directions are opposite. Two perpendicular asymptotic directions force $H_{\mathbf{x}}(p) = 0$. Conversely, if $H_{\mathbf{x}}(p) = 0$ and $p$ is not planar, then $k_1 < 0 < k_2$, $K_{\mathbf{x}}(p) < 0$, and the unit asymptotic directions are exactly $2^{-1/2}(\pm b_1 \pm b_2)$, two perpendicular lines.
:::

## 직관

모양 연산자를 정규직교 기저 $v, w$로 쓴 행렬의 대각성분이 바로 두 방향의 법곡률 $\langle S(v), v \rangle$, $\langle S(w), w \rangle$입니다. 대각합은 기저를 바꿔도 변하지 않으므로, 서로 수직인 두 방향을 어떻게 돌려 잡아도 두 법곡률의 합은 주방향에서 잰 합 $k_1 + k_2$와 같습니다. 오일러 공식으로 보면 한 방향의 $\cos^2\theta$ 몫과 수직 방향의 $\sin^2\theta$ 몫이 서로 채워 주는 것입니다.

이 사이트의 평균 곡률은 두 주곡률의 평균이므로 합은 $2H_{\mathbf{x}}(p)$입니다. 평균 곡률을 합 $k_1 + k_2$로 정의하는 책에서는 같은 사실이 "합이 $H$"로 적힙니다. 수직이라는 조건은 빼면 안 됩니다. 수직이 아닌 두 방향이라면 둘 다 점근 방향이어서 합이 $0$인데 평균 곡률은 $0$이 아닐 수 있습니다(아래 반례).

## 증명

:::idea
정규직교 기저 $v, w$에 관한 $S$의 행렬의 대각성분은 $\langle S(v), v \rangle$와 $\langle S(w), w \rangle$이고, 선형사상의 대각합은 기저에 무관하다. 주방향 기저에서 대각합은 $k_1 + k_2$이다. (3)은 (1)에 점근 방향의 값 $0$을 넣고, 거꾸로는 곡률선과 점근 방향의 (2)의 (ii)에 $k_1 = -k_2$를 넣는다.
:::

:::hint[힌트 1]
[[orthonormal-basis|정규직교 기저]]의 (4)는 정규직교 기저에 관한 선형사상의 행렬의 성분을 내적으로 준다.
:::

:::hint[힌트 2]
(3)의 (iii)에서 $k_1 + k_2 = 0$이고 $k_1 \le k_2$이면 $k_1 \le 0 \le k_2$이다. 평면점이 아니라는 것은 둘 다 $0$은 아니라는 것이다.
:::

:::proof
**(1)** [[tangent-plane-of-parametrized-surface|접평면]]의 (1)에 의해 $T_p\mathbf{x}$의 차원은 $2$이므로 [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 정규직교 열 $v, w$는 $T_p\mathbf{x}$의 정규직교 기저 $\mathcal{D}$이다. 정규직교 기저의 (4)에 의해 [[matrix-in-bases|기저에 관한 선형사상의 행렬]] $[S]_{\mathcal{D}}$의 $(1, 1)$ 성분은 $\langle S(v), v \rangle$, $(2, 2)$ 성분은 $\langle S(w), w \rangle$이고, [[trace|대각합]]의 정의에 의해 그 대각합은 두 값의 합이다. [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 정의에 의해 이것은 $\operatorname{tr} S$이다. [[principal-curvatures|주곡률과 주방향]]의 (2)에 의해 $\operatorname{tr} S = k_1 + k_2$이고, [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (1)에 의해 $k_1 + k_2 = 2H_{\mathbf{x}}(p)$이다.

$v = \cos\theta\, b_1 + \sin\theta\, b_2$, $w = -\sin\theta\, b_1 + \cos\theta\, b_2$이면 정규직교 기저의 (3)에 의해 $\lVert v \rVert^2 = \lVert w \rVert^2 = \cos^2\theta + \sin^2\theta = 1$이고 $\langle v, w \rangle = -\cos\theta\sin\theta + \sin\theta\cos\theta = 0$이다. 오일러 공식의 (1)의 계산을 $w$의 좌표 $(-\sin\theta, \cos\theta)$에 그대로 하면 $\langle S(w), w \rangle = k_1\sin^2\theta + k_2\cos^2\theta$이고, 두 값의 합은 $(k_1 + k_2)(\cos^2\theta + \sin^2\theta) = k_1 + k_2$이다.

**(2)** $\gamma = \mathbf{x} \circ c$, $\eta = \mathbf{x} \circ d$로 두자. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 $\gamma'(t)$, $\eta'(s) \in T_p\mathbf{x}$이고, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)에 의해 $\mathbf{t}_\gamma(t) = \lVert \gamma'(t) \rVert^{-1}\gamma'(t)$와 $\mathbf{t}_\eta(s)$는 길이가 $1$이며, 가정에 의해 서로 수직이다. [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (1)에 의해 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = \langle S(\mathbf{t}_\gamma(t)), \mathbf{t}_\gamma(t) \rangle$이고 $d$도 같으므로, (1)을 $v = \mathbf{t}_\gamma(t)$, $w = \mathbf{t}_\eta(s)$에 쓴다.

**(3)** (i) $H_{\mathbf{x}}(p) = 0$이면 (1)에 의해 합이 $0$이다. 거꾸로 모든 그런 쌍에서 합이 $0$이면, 오일러 공식의 $b_1$, $b_2$에 (1)을 쓰면 $2H_{\mathbf{x}}(p) = 0$이다.

(ii) 점근 방향은 $0_{\mathbb{R}^3}$이 아니므로 $\lVert v \rVert^{-1}v$, $\lVert w \rVert^{-1}w$는 (1)의 조건을 만족하고, [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (1)의 (i)에 의해 둘 다 점근 방향이다. 점근 방향의 정의에 의해 (1)의 왼쪽은 $0 + 0$이므로 $2H_{\mathbf{x}}(p) = 0$이다.

(iii) 가우스 곡률과 평균 곡률의 (1)에 의해 $k_1 + k_2 = 0$, 곧 $k_1 = -k_2$이고 $k_1 \le k_2$이므로 $k_1 \le 0 \le k_2$이다. $k_2 = 0$이면 $k_1 = 0$이어서 평면점이므로 $k_2 > 0$이고 $k_1 = -k_2 < 0$이며, $K_{\mathbf{x}}(p) = k_1k_2 < 0$이다. 곡률선과 점근 방향의 (2)의 (ii)에서 $k_2 - k_1 = 2k_2$이므로 $\alpha = \sqrt{k_2/(2k_2)} = \sqrt{1/2} = 2^{-1/2}$이고 $\beta = \sqrt{-k_1/(2k_2)} = 2^{-1/2}$이다. 따라서 길이가 $1$인 점근 방향은 정확히 $2^{-1/2}(\pm b_1 \pm b_2)$이고, 같은 번호의 식에 의해 $\langle 2^{-1/2}(b_1 + b_2), 2^{-1/2}(b_1 - b_2) \rangle = 2H_{\mathbf{x}}(p)/(k_2 - k_1) = 0$이다.
:::

## 예시와 반례

:::example[원기둥 위에서 수직으로 만나는 두 나선]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$($r > 0$)과 실수 $b$를 보자. [[examples-of-shape-operator|모양 연산자의 예]]의 (2)에 의해 $E = 1$, $F = 0$, $G = r^2$, $L = M = 0$, $N = r$이다. 두 곡선 $c(t) = (bt, t)$와 $d(s) = (r^2 s, -bs)$는 $0$에서 원점 $0_{\mathbb{R}^2}$을 지나고, [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 그 위의 곡선의 속도는 $b\,\partial_1 \mathbf{x} + \partial_2 \mathbf{x}$와 $r^2\,\partial_1 \mathbf{x} - b\,\partial_2 \mathbf{x}$이다($\partial_j \mathbf{x}$는 원점에서의 값). [[first-fundamental-form|제1 기본 형식]]의 (2)에 의해 두 속도의 내적은 $b r^2 E - bG = 0$이다. [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (1)의 식 $(Lc_1'^2 + 2Mc_1'c_2' + Nc_2'^2)/(Ec_1'^2 + 2Fc_1'c_2' + Gc_2'^2)$에 넣으면
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{x}}[c](0) &= \frac{r}{b^2 + r^2}, \\
\kappa_{\mathrm{n}}^{\mathbf{x}}[d](0) &= \frac{rb^2}{r^4 + r^2b^2} = \frac{b^2}{r(r^2 + b^2)}
\end{aligned}
$$
이고, 합은 $(r^2 + b^2)/(r(r^2 + b^2)) = 1/r$이다. 이것은 (2)대로 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (iii)의 $2H_{\mathbf{x}} = 1/r$과 같다. $b = 0$이면 $c$는 수평원, $d$는 생성선을 준다.
:::

:::counterexample[수직이 아닌 두 점근 방향의 법곡률의 합은 2H 가 아닐 수 있다]
[[examples-of-shape-operator|모양 연산자의 예]]의 (3)의 안장 $\mathbf{x}(p) = (p_1, p_2, p_1p_2)$에서 $q = (1, 1)$을 보자. $\partial_1 \mathbf{x}(q) = (1, 0, 1)$, $\partial_2 \mathbf{x}(q) = (0, 1, 1)$이고 $F_{\mathbf{x}}(q) = 1 \ne 0$이어서 두 좌표 방향은 수직이 아니다. 좌표 곡선 위의 곡선 $(t, 1, t)$와 $(1, t, t)$는 직선이므로 [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (5)에 의해 두 방향의 법곡률은 모두 $0$이고 합도 $0$이다. 그런데 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (iv)에 의해 $w = \sqrt{3}$에서 $2H_{\mathbf{x}}(q) = -2 \cdot 1 \cdot 1 \cdot 3^{-3/2} \ne 0$이다. 같은 이유로 (3)의 (ii)에서 수직이라는 가정을 빼면 결론이 틀릴 수 있다.
:::

## 확인 질문

:::check[수직인 두 단위 접벡터의 법곡률이 1 과 3 이면 평균 곡률은?]
(1)에 의해 $2H_{\mathbf{x}}(p) = 1 + 3 = 4$이므로 $H_{\mathbf{x}}(p) = 2$이다. 평균 곡률을 합으로 정의하는 책의 약속으로는 이 값이 $4$이다.
:::

:::check[평균 곡률이 0 이고 평면점이 아닌 점에서 점근 방향과 주방향 사이의 각은?]
(3)의 (iii)에 의해 길이가 $1$인 점근 방향은 $2^{-1/2}(\pm b_1 \pm b_2)$이고, 그 하나와 $b_1$의 내적은 $\pm 2^{-1/2}$이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)에 의해 $\cos(\pi/4) = \sqrt{2}/2 = 2^{-1/2}$이고 $\pi/4 \in [0, \pi]$이므로 [[inverse-cosine|아크코사인]]의 (2)와 (3)에 의해 각은 $\arccos(2^{-1/2}) = \pi/4$이거나 $\arccos(-2^{-1/2}) = \pi - \pi/4 = 3\pi/4$이다. 곧 점근 방향은 두 주방향의 정확히 가운데에 놓인다.
:::
