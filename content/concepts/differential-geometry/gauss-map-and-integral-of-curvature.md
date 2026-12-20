---
title: 가우스 사상과 곡률의 넓이 배율
title_en: The Gauss Map and Gaussian Curvature as an Area Factor
aliases: [가우스 사상, 구면 사상, 가우스 사상의 넓이, 곡률의 적분, Gauss map, spherical map, area of the Gauss map, integral of Gaussian curvature]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 단위 법벡터 ν 를 단위 구면으로 가는 사상으로 보아 가우스 사상이라 한다. ∂₁ν × ∂₂ν = K(∂₁𝐱 × ∂₂𝐱) 이므로 가우스 곡률이 0 이 아닌 점의 집합 U₀ 위에서 ν 는 정칙 매개 곡면이고, 그 단위 법벡터는 K 의 부호에 따라 ν 나 −ν 이다. U₀ 안의 콤팩트하고 조르당 가측인 S 에서 가우스 사상의 넓이는 ∫_S |K|√(EG − F²) 이고, S 위에서 m ≤ |K| ≤ M 이면 가우스 사상의 넓이는 𝐱 의 넓이의 m 배와 M 배 사이에 있다. 원기둥에서는 가우스 사상이 어디서도 정칙이 아니다."
requires: [real-number-arithmetic, order-properties-of-reals, standard-inner-product, norm-in-inner-product-space, linear-independence, partial-derivative, jacobian-matrix, k-times-continuously-differentiable, cross-product, determinant-and-trace-of-linear-map, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, compact-space, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, area-of-a-parametrized-surface, derivatives-of-unit-normal, shape-operator, matrix-of-shape-operator, examples-of-shape-operator, gauss-and-mean-curvature]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, 첫 문단과 Example 1, p.44; Example 2, p.46; Example 7 뒤의 Remark, p.51"
    checked: original
    note: "출처는 곡면 M 의 각 점 P 에 단위 법벡터 n(P) 를 대응시키는 함수 n : M → Σ(단위 구면)를 Gauss map 이라 부르고(p.44), Example 1 에서 (a) 평면에서는 Gauss map 이 상수, (b) 원기둥에서는 곡면 전체를 구면의 적도로 보낸다, (c) 원점 중심 구면에서는 (정규화한) 위치벡터, (d) 안장에서는 Gauss map 이 '“reverse orientation”' 하는 것처럼 보인다고 적는다. 이 항목은 출처의 n 을 매개변수 영역 위의 사상 ν_𝐱 로 두고, (b)와 (d)를 반례 '원기둥의 가우스 사상은 어디서도 정칙 매개 곡면이 아니다' 와 예 '안장의 원점에서 가우스 사상의 방향' 에서 계산한다. 예시 '반구의 가우스 사상은 넓이를 r⁻² 배한다'의 ν = r⁻¹𝐱 는 (c)와, 반지름 a 인 원점 중심 구면에서 n = (1/a)x 라 적는 Example 2(p.46)와 같은 계산이다. p.51 의 Remark 는 주방향을 변으로 하는 작은 곡선 직사각형이 가우스 사상으로 변이 k₁h₁, k₂h₂ 인 직사각형에 가까운 것으로 옮겨지므로 'K = k₁k₂ is the factor by which n distorts signed area as it maps M to Σ' 라는 가우스의 원래 해석을 적고, 원기둥에서는 직사각형이 선분으로 납작해지고 안장에서는 방향이 뒤집혀 가우스 곡률이 음수라고 적는다. 이 항목의 (1)–(4)는 그 해석을 넓이의 적분과 단위 법벡터의 부호로 진술하고 증명한 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, F Normal vector and orientation, p.88, first-order.tex:321–330; 10 Curvatures, D Shape operator, 10.7 Corollary 와 그 증명, p.96, surfaces-curvature.tex:330–362"
    checked: original
    note: "출처는 p ↦ ν(p) 로 정한 사상 ν : Σ → 𝕊² 를 spherical map 또는 Gauss map 이라 부르고, 곡면에서 이 사상이 곡선의 접선 지시 곡선과 거의 같은 역할을 한다고 적는다(p.88). 10.7 Corollary(p.96)는 가우스 곡률이 어디서도 0 이 아니고 spherical map 이 단사인 곡면에서 ∬_Σ |K| = area(ν(Σ)) 라 하고, 증명에서 주방향으로 된 정규직교 기저에서 Shape_p = −d_pν 로부터 jac_p ν = |K(p)| ≠ 0 을 얻어 ν 가 정칙이고 Σ → ν(Σ) 의 미분동형이라 한 뒤 넓이 공식(9.8)을 쓴다. 이 항목의 (1), (2), (3)이 매개 곡면판의 같은 계산이다. 이 항목의 넓이는 매개변수 영역의 집합 위의 적분이어서 같은 점을 여러 번 셀 수 있으므로, 출처의 단사 가정 없이 (3)이 성립한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 그 편도함수 $\partial_j \nu_{\mathbf{x}}(p)$는 [[derivatives-of-unit-normal|단위 법벡터의 편도함수]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 가우스 곡률 $K_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다. 외적 $\times$는 [[cross-product|외적]], 콤팩트 부분집합은 [[compact-space]], 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]], "$S$ 위에서 리만 적분가능"과 $\int_S h(p)\,dp$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], 넓이 $\operatorname{Area}(\mathbf{x}; S)$는 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며, $\nu = \nu_{\mathbf{x}}$, $K = K_{\mathbf{x}}$로 줄여 쓴다.

**가우스 사상.** 단위 법벡터 $\nu : U \to \mathbb{R}^3$은 모든 값의 노름이 $1$이므로 단위 구면 $\{y \in \mathbb{R}^3 : \lVert y \rVert = 1\}$으로 가는 사상으로 볼 수 있다. 이렇게 본 $\nu$를 $\mathbf{x}$의 **가우스 사상**(Gauss map)이라 한다. 가우스 사상은 단위 법벡터와 같은 사상이고, 이름은 그 값이 놓이는 단위 구면을 염두에 둘 때 쓴다.

1. (편도함수의 외적) $p \in U$에서
   $$
   \begin{aligned}
   &\partial_1 \nu(p) \times \partial_2 \nu(p) \\
   &\quad = K(p)\,\bigl(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)\bigr)
   \end{aligned}
   $$
   이고, 따라서
   $$
   \begin{aligned}
   &\lVert \partial_1 \nu(p) \times \partial_2 \nu(p) \rVert \\
   &\quad = |K(p)| \\
   &\qquad \cdot \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}
   \end{aligned}
   $$
   이다.
2. (가우스 곡률이 0 이 아닌 곳에서 정칙) $U_0 = \{p \in U : K(p) \ne 0\}$은 $\mathbb{R}^2$의 열린집합이고, $\nu$를 $U_0$으로 제한한 $\nu|_{U_0}$은 $U_0$ 위의 정칙 매개 곡면이다. $k \ge 2$인 정수 $k$에서 $\mathbf{x}$가 $k$번 연속미분가능하면 $\nu|_{U_0}$은 $k - 1$번 연속미분가능한 정칙 매개 곡면이다. $p \in U_0$이면 $j = 1, 2$에서 $\partial_j(\nu|_{U_0})(p) = \partial_j \nu(p)$이고, $T_p(\nu|_{U_0}) = T_p\mathbf{x}$이며
   $$
   \nu_{\nu|_{U_0}}(p) = \frac{K(p)}{|K(p)|}\,\nu(p)
   $$
   이다. 곧 $K(p) > 0$이면 $\nu|_{U_0}$의 단위 법벡터는 $\nu(p)$이고, $K(p) < 0$이면 $-\nu(p)$이다. 거꾸로 $K(p) = 0$이면 $\partial_1 \nu(p)$, $\partial_2 \nu(p)$는 일차독립이 아니다.
3. (가우스 사상의 넓이) $S \subseteq U_0$이 $\mathbb{R}^2$의 콤팩트 부분집합이고 조르당 가측이면, $p$에서의 값이 $|K(p)|\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$인 함수는 $S$ 위에서 리만 적분가능하고
   $$
   \begin{aligned}
   &\operatorname{Area}(\nu|_{U_0}; S) \\
   &\quad = \int_S |K(p)| \\
   &\quad\ \cdot \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}\,dp
   \end{aligned}
   $$
   이다.
4. (넓이의 배율) (3)의 $S$와 실수 $m$, $M$이 $S$의 모든 점 $p$에서 $m \le |K(p)| \le M$을 만족하면
   $$
   \begin{aligned}
   m \operatorname{Area}(\mathbf{x}; S) &\le \operatorname{Area}(\nu|_{U_0}; S) \\
   &\le M \operatorname{Area}(\mathbf{x}; S)
   \end{aligned}
   $$
   이다. 특히 $S$ 위에서 $|K|$가 상수 $c$이면 $\operatorname{Area}(\nu|_{U_0}; S) = c\operatorname{Area}(\mathbf{x}; S)$이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a twice continuously differentiable regular parametrized surface with unit normal $\nu$ and Gaussian curvature $K$. Viewed as a map to the unit sphere, $\nu$ is called the Gauss map of $\mathbf{x}$.

1. $\partial_1 \nu \times \partial_2 \nu = K\,(\partial_1 \mathbf{x} \times \partial_2 \mathbf{x})$, so $\lVert \partial_1 \nu \times \partial_2 \nu \rVert = |K|\sqrt{EG - F^2}$.
2. The set $U_0 = \{K \ne 0\}$ is open and $\nu|_{U_0}$ is a regular parametrized surface (of class $C^{k-1}$ if $\mathbf{x}$ is of class $C^k$, $k \ge 2$), with the same partial derivatives and tangent planes as $\nu$ and $\mathbf{x}$, and with unit normal $(K/|K|)\,\nu$. Where $K = 0$, the partial derivatives of $\nu$ are linearly dependent.
3. For a compact Jordan measurable $S \subseteq U_0$, the area of $\nu|_{U_0}$ over $S$ equals $\int_S |K| \sqrt{EG - F^2}$.
4. If $m \le |K| \le M$ on $S$, then $m \operatorname{Area}(\mathbf{x}; S) \le \operatorname{Area}(\nu|_{U_0}; S) \le M \operatorname{Area}(\mathbf{x}; S)$.
:::

## 직관

곡면 위를 조금 움직이면 바늘 $\nu$의 끝은 단위 구면 위를 조금 움직입니다. 주방향을 따라 길이 $h_1$, $h_2$만큼 움직여 만든 작은 직사각형은 바늘 끝에서 변이 대략 $k_1 h_1$, $k_2 h_2$인 직사각형이 되므로, 넓이는 대략 $|k_1 k_2| = |K|$배가 됩니다. (1)은 이것을 편도함수의 외적으로 정확하게 적은 것이고, (3)과 (4)는 작은 조각들을 모은 결과입니다. 그래서 가우스 곡률은 "바늘 끝이 그리는 넓이를 곡면의 넓이로 나눈 것"으로 읽을 수 있습니다. 구면이 작을수록 같은 넓이를 지날 때 바늘이 더 많이 돌므로 $K = r^{-2}$가 큽니다.

부호도 뜻이 있습니다. $K > 0$이면 두 주곡률의 부호가 같아 작은 직사각형이 같은 방향으로 옮겨지고, $K < 0$이면 한 변만 뒤집혀 방향이 바뀝니다. (2)의 단위 법벡터의 부호 $K/|K|$가 이것을 말합니다. $K = 0$인 점에서는 한 변이 납작해져, 가우스 사상이 그 점에서 정칙이 아닙니다.

## 증명

:::idea
단위 법벡터의 편도함수의 (2)는 $\partial_1 \nu \times \partial_2 \nu$를 계수 $a_1 b_2 - b_1 a_2$와 $\partial_1 \mathbf{x} \times \partial_2 \mathbf{x}$의 곱으로 쓴다. 그 계수가 모양 연산자의 행렬의 행렬식, 곧 $K$라는 것이 (1)이다. 나머지는 정칙 매개 곡면의 (2)의 (ii)와 넓이의 (1), 적분의 단조성이다.
:::

:::proof
$p \in U$를 잡고 $w = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$로 둔다. $\mathbf{x}$가 정칙이므로 $w \ne 0_{\mathbb{R}^3}$이다.

**(1)** $A = [\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p}$의 $(i, j)$ 성분을 $a_{i,j}$라 하자. [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (3)에 의해 $\partial_j \nu(p) = -a_{1,j}\,\partial_1 \mathbf{x}(p) - a_{2,j}\,\partial_2 \mathbf{x}(p)$이므로, [[derivatives-of-unit-normal|단위 법벡터의 편도함수]]의 (2)의 네 실수는 그 유일성에 의해 $a_1 = -a_{1,1}$, $b_1 = -a_{2,1}$, $a_2 = -a_{1,2}$, $b_2 = -a_{2,2}$이다. 따라서
$$
\begin{aligned}
a_1 b_2 - b_1 a_2 &= a_{1,1}a_{2,2} - a_{2,1}a_{1,2} \\
&= \det A
\end{aligned}
$$
이고, [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 정의에 의해 $\det A = \det \operatorname{Shape}_{\mathbf{x}}(p) = K(p)$이다. 단위 법벡터의 편도함수의 (2)의 식에 넣으면 첫 식이 나온다. [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해 $\lVert K(p)\,w \rVert = |K(p)|\,\lVert w \rVert$이고, [[first-fundamental-form|제1 기본 형식]]의 (5)에 의해 $\lVert w \rVert = \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$이다.

**(2)** [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (3)의 (i)에 의해 $\nu$는 연속미분가능하고, $\mathbf{x}$가 $k$번 연속미분가능하면 $k - 1$번 연속미분가능하다. (1)에 의해 $\partial_1 \nu(p) \times \partial_2 \nu(p) = K(p)w$이고 $w \ne 0_{\mathbb{R}^3}$이므로, 이것이 $0_{\mathbb{R}^3}$이 아닌 것은 정확히 $K(p) \ne 0$일 때이다(어떤 성분 $w_i \ne 0$에서 $K(p)w_i = 0$이면 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $K(p) = 0$이다). 곧 [[regular-parametrized-surface|정칙 매개 곡면]]의 (2)의 (ii)의 집합을 연속미분가능한 사상 $\nu$에 대하여 만들면 그것이 $U_0$이므로, 그 (2)의 (ii)에 의해 $U_0$은 열린집합이고 $\nu|_{U_0}$은 정칙 매개 곡면이며, $\nu$가 $k - 1$번 연속미분가능하면 $\nu|_{U_0}$도 그렇다.

$p \in U_0$이면 [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)을 $\nu$의 세 성분에 쓰고 [[jacobian-matrix|야코비 행렬]]의 (1)로 성분을 모으면 $\partial_j(\nu|_{U_0})(p) = \partial_j \nu(p)$이다. 따라서 $\nu|_{U_0}$의 $p$에서의 단위 법벡터는
$$
\begin{aligned}
\frac{K(p)\,w}{\lVert K(p)\,w \rVert} &= \frac{K(p)}{|K(p)|} \cdot \frac{w}{\lVert w \rVert} \\
&= \frac{K(p)}{|K(p)|}\,\nu(p)
\end{aligned}
$$
이다. 단위 법벡터의 (1)을 $\mathbf{x}$와 $\nu|_{U_0}$에 쓰면 $T_p\mathbf{x} = \{\nu(p)\}^\perp$이고 $T_p(\nu|_{U_0}) = \{\pm\nu(p)\}^\perp$인데, $u$가 $\nu(p)$에 수직인 것은 정확히 $-\nu(p)$에 수직일 때이므로 두 접평면은 같다. 마지막으로 $K(p) = 0$이면 $\partial_1 \nu(p) \times \partial_2 \nu(p) = 0_{\mathbb{R}^3}$이고, [[derivatives-of-unit-normal|단위 법벡터의 편도함수]]의 (3)에 의해 $\nu$는 $p$에서 미분가능하므로 정칙 매개 곡면의 (1)의 (가)와 (나)가 같다는 것에 의해 $\partial_1 \nu(p)$, $\partial_2 \nu(p)$는 일차독립이 아니다.

**(3)** [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (1)을 정칙 매개 곡면 $\nu|_{U_0}$과 $S$에 쓰면, $p$에서의 값이 $\lVert \partial_1(\nu|_{U_0})(p) \times \partial_2(\nu|_{U_0})(p) \rVert$인 함수는 $S$ 위에서 리만 적분가능하고 그 적분이 $\operatorname{Area}(\nu|_{U_0}; S)$이다. (2)와 (1)에 의해 이 함수의 $p \in S$에서의 값은 $|K(p)|\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$이므로 (3)이 나온다.

**(4)** $g(p) = \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$로 두면 $0 \le g(p)$이다. $S$의 모든 점에서 $m \le |K(p)| \le M$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)(곱하는 수 $g(p) \ge 0$)에 의해
$$
m\,g(p) \le |K(p)|\,g(p) \le M\,g(p)
$$
이다. 넓이의 (1)에 의해 $g$는 $S$ 위에서 리만 적분가능하고 $\int_S g = \operatorname{Area}(\mathbf{x}; S)$이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)에 의해 $mg$, $Mg$는 $S$ 위에서 리만 적분가능하고 그 적분은 $m\operatorname{Area}(\mathbf{x}; S)$, $M\operatorname{Area}(\mathbf{x}; S)$이다. 가운데 함수의 적분은 (3)에 의해 $\operatorname{Area}(\nu|_{U_0}; S)$이므로, 같은 항목의 (2)의 단조성에 의해 부등식이 나온다. $|K|$가 상수 $c$이면 $m = M = c$로 두면 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[반구의 가우스 사상은 넓이를 r⁻² 배한다]
반지름 $r$인 위반구 $\mathbf{x}$에서는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (iii)에 의해 $\nu = r^{-1}\mathbf{x}$이고, [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (ii)에 의해 모든 점에서 $K = r^{-2} \ne 0$이므로 $U_0 = W$입니다. (4)의 마지막 문장에 의해 $W$ 안의 콤팩트하고 조르당 가측인 모든 $S$에서
$$
\operatorname{Area}(\nu; S) = r^{-2}\operatorname{Area}(\mathbf{x}; S)
$$
입니다. 가우스 사상이 $r^{-1}\mathbf{x}$, 곧 $\mathbf{x}$에 $a = r^{-1}$, $b = 0_{\mathbb{R}^3}$을 쓴 $a\mathbf{x} + b$라는 것에서도 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (4)의 (iii)에 의해 같은 값 $a^2 = r^{-2}$배가 나옵니다. $K > 0$이므로 (2)에 의해 $\nu$의 단위 법벡터는 $\nu$ 자신입니다.
:::

:::example[안장의 원점에서 가우스 사상의 방향]
안장 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1p_2)$의 원점에서 $\partial_1 \mathbf{x} = e_1$, $\partial_2 \mathbf{x} = e_2$, $\nu = e_3$이고, [[examples-of-shape-operator|모양 연산자의 예]]의 (3)에 의해 모양 연산자의 행렬은 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$입니다. 모양 연산자의 정의에서 $\partial_1 \nu = -\operatorname{Shape}(e_1) = -e_2$, $\partial_2 \nu = -\operatorname{Shape}(e_2) = -e_1$이므로
$$
\begin{aligned}
\partial_1 \nu \times \partial_2 \nu &= (-e_2) \times (-e_1) \\
&= e_2 \times e_1 = -e_3
\end{aligned}
$$
입니다. $K = -1$이고 $\partial_1 \mathbf{x} \times \partial_2 \mathbf{x} = e_3$이므로 (1)과 맞고, 가우스 사상의 단위 법벡터는 $-e_3 = -\nu$여서 (2)의 $K < 0$인 경우와 같습니다. 원점에서 $e_1$ 방향으로 움직이면 바늘 끝은 $-e_2$ 방향으로, $e_2$ 방향으로 움직이면 $-e_1$ 방향으로 움직여, 두 방향의 순서가 뒤집힙니다.
:::

:::counterexample[원기둥의 가우스 사상은 어디서도 정칙 매개 곡면이 아니다]
반지름 $r$인 원기둥에서는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (v)에 의해 $\nu(p) = (-\cos p_2,\ -\sin p_2,\ 0)$이고, [[derivatives-of-unit-normal|단위 법벡터의 편도함수]]의 (6)의 (iv)에 의해 모든 점에서 $\partial_1 \nu = 0_{\mathbb{R}^3}$입니다. 따라서 $\partial_1 \nu \times \partial_2 \nu = 0_{\mathbb{R}^3}$이고, 모든 점에서 $K = 0$이므로 $U_0 = \emptyset$입니다. 가우스 사상의 값은 모두 수평 단위원 $\{y : y_1^2 + y_2^2 = 1,\ y_3 = 0\}$ 위에 있어, 곡면의 넓이가 아무리 커도 바늘 끝은 곡선 하나만 지납니다.
:::

## 확인 질문

:::check[구면 좌표의 띠에서 가우스 사상의 넓이는 반지름에 기대는가?]
기대지 않습니다. 반지름 $r$인 구면 좌표를 띠로 제한한 것은 모든 점에서 $K = r^{-2}$이므로 $U_0$이 띠 전체이고, $-\pi/2 < a < b < \pi/2$, $c < d$인 좌표 직사각형 $T$에서 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (7)의 (ii)와 (4)에 의해
$$
\begin{aligned}
&\operatorname{Area}(\nu; T) \\
&\quad = r^{-2} \cdot r^2 (d - c)(\sin b - \sin a) \\
&\quad = (d - c)(\sin b - \sin a)
\end{aligned}
$$
입니다. 바늘 끝은 반지름 $1$인 구면 위의 같은 띠를 지나기 때문입니다.
:::

:::check[(3)의 적분에 |K| 대신 K 를 쓰면 무엇이 되는가?]
$K < 0$인 집합 위에서는 넓이에 $-1$을 곱한 값이 됩니다. 넓이는 $0$ 이상이지만 $\int_S K\sqrt{EG - F^2}$는 $K$의 부호를 따릅니다. 가우스 곡률을 "부호 있는 넓이"의 배율로 읽는 해석은 이처럼 (2)의 단위 법벡터의 부호 $K/|K|$를 넓이에 곱한 것입니다. 예를 들어 안장에서는 모든 점에서 $K < 0$이므로 $\int_S K\sqrt{EG - F^2} = -\operatorname{Area}(\nu; S)$입니다.
:::
