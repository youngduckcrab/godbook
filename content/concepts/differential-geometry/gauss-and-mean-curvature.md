---
title: 가우스 곡률과 평균 곡률
title_en: Gaussian Curvature and Mean Curvature
aliases: [가우스 곡률, 평균 곡률, 가우스곡률, 평균곡률, Gaussian curvature, Gauss curvature, mean curvature]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서 모양 연산자의 행렬식을 가우스 곡률 K_𝐱(p), 대각합의 절반을 평균 곡률 H_𝐱(p) 라 한다. 둘은 주곡률의 곱과 평균이고, 제1·제2 기본 형식으로 K = (LN − M²)/(EG − F²), H = (EN − 2FM + GL)/(2(EG − F²)) 이다. H² ≥ K 이고 등호는 배꼽점에서 성립하며, 주곡률은 H ∓ √(H² − K) 이다. K 의 부호로 두 주곡률의 부호를 가르고, 𝐱 가 k번 연속미분가능하면 K 와 H 는 k − 2번 연속미분가능하다. 평면, 구면, 원기둥, 안장, 나선면의 값을 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, determinant-and-trace-of-linear-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, first-fundamental-form, second-fundamental-form, shape-operator, matrix-of-shape-operator, examples-of-shape-operator, principal-curvatures]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Definition (Gaussian curvature, mean curvature), Example 5, Example 6, p.49–50; Definition (umbilic, planar, parabolic, elliptic, hyperbolic point), p.50; 2.2 Exercises, 연습문제 2, 3, p.53"
    checked: original
    note: "출처의 Definition(p.49)은 주곡률의 곱 K = det S_P = k₁k₂ 를 가우스 곡률, 주곡률의 평균 H = ½ tr S_P = ½(k₁ + k₂) 를 평균 곡률이라 하고, H = 0 이면 극소 곡면, K = 0 이면 flat 이라 부른다. 이 항목의 정의와 (1)이 이것이다. 출처는 바로 뒤에서 단위 법벡터를 뒤집으면 주곡률의 부호가 바뀌지만 K 는 그대로이고 H 의 부호는 그 선택에 따른다고 적는다. Example 5(p.49)는 평면과 원기둥이 flat 이라고 적고, Example 6(p.49–50)은 안장 x(u, v) = (u, v, uv) 에서 k₁, k₂ = (−uv ± √((1 + u²)(1 + v²)))/(1 + u² + v²)^{3/2} 와 K = −1/(1 + u² + v²)² 를 계산한다. (6)의 (iv)가 이 계산과 같은 결과이고, 출처는 큰 쪽을 k₁ 이라 부른다. 연습문제 2(b)(p.53)는 K = (ℓn − m²)/(EG − F²) 를 이끌어 내라고 하고, 연습문제 3(p.53)은 원기둥, 나선면 등의 H 와 K 를 구하라고 한다. (2)의 첫 식과 (6)의 (iii), (v)가 그 일부이다. 반례 '평균 곡률이 0 인 나선면의 점은 평면점이 아니다'와 '대각성분 L 과 N 이 0 인 나선면의 가우스 곡률은 음수'의 나선면은 연습문제 3(c)의 나선면 (u cos v, u sin v, bv) 와 같은 대상이다. (2)의 H 의 식은 모양 연산자의 행렬의 대각합에 ½ 을 곱한 것이다. p.50 의 Definition 은 K > 0 인 점을 elliptic, K < 0 인 점을 hyperbolic, K = 0 이고 평면점이 아닌 점을 parabolic 이라 부른다. 이 항목은 이 세 이름을 쓰지 않고 (4)에서 부호로만 가른다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, C More curvatures, p.93–94, surfaces-curvature.tex:126–174"
    checked: original
    note: "출처는 K(p) = k₁(p)·k₂(p) 를 가우스 곡률이라 하고, 행렬식이 고윳값의 곱이므로 접평면–법선 좌표의 헤세 행렬로 K = ℓ·n − m² 라고 적는다. 방향을 뒤집어도 K 는 바뀌지 않는다고 적는다. 출처는 평균 곡률을 합 H(p) = k₁(p) + k₂(p) 로 정의하고, 각주에서 'Some authors define it as ½·(k₁(p) + k₂(p)) — the mean value of the principal curvatures. It suits the name better, but it is not as convenient when it comes to computations.' 라고 적는다. 이 항목의 H 는 각주의 것, 곧 출처의 H 의 절반이다. 출처는 헤세 행렬의 대각합으로 H = ℓ + n 이라 하고, 방향을 뒤집으면 H 의 부호가 바뀐다고 적는다. 평균 곡률이 0 인 곡면을 minimal 이라 부르는 문장(:172)도 이 절에 있다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 가우스 곡률의 정의, p.3–4, Brioschi_Formula_for_Gaussian_Curvature.tex:127–138"
    checked: original
    note: "출처는 가우스 곡률을 바인가르텐 사상 𝒲 의 행렬식으로 정의하고, 기저 {σ_u, σ_v} 에 관한 그 행렬 A 가 ℱ_I⁻¹ℱ_II 라는 것에서 K = det A = det ℱ_II / det ℱ_I = (LN − M²)/(EG − F²) 를 얻는다. 이 항목의 정의와 (2)의 첫 식이 이것이다. 출처는 이 부분에서 평균 곡률과 주곡률을 다루지 않는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^3$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 제1 기본 형식의 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$와 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$와 배꼽점, 평면점은 [[principal-curvatures|주곡률과 주방향]]의 것이다. 선형사상의 행렬식 $\det T$와 대각합 $\operatorname{tr} T$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]], 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이다. 접평면의 (1)에 의해 $T_p\mathbf{x}$의 차원은 $2$이므로 $\operatorname{Shape}_{\mathbf{x}}(p)$의 행렬식과 대각합이 정해진다.

**가우스 곡률과 평균 곡률.** $p \in U$에서
$$
\begin{aligned}
K_{\mathbf{x}}(p) &= \det \operatorname{Shape}_{\mathbf{x}}(p), \\
H_{\mathbf{x}}(p) &= \tfrac{1}{2}\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p)
\end{aligned}
$$
를 $\mathbf{x}$의 $p$에서의 **가우스 곡률**(Gaussian curvature)과 **평균 곡률**(mean curvature)이라 한다. $p$마다 이 값을 주는 함수 $K_{\mathbf{x}}, H_{\mathbf{x}} : U \to \mathbb{R}$도 같은 이름으로 부른다.

아래 (1)–(4)에서 $p \in U$이고, $k_1 = k_{\mathbf{x},1}(p)$, $k_2 = k_{\mathbf{x},2}(p)$, $K = K_{\mathbf{x}}(p)$, $H = H_{\mathbf{x}}(p)$로 줄여 쓰며, $E$, $F$, $G$, $L$, $M$, $N$은 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값이다.

1. (주곡률로) $K = k_1 k_2$이고 $H = \tfrac{1}{2}(k_1 + k_2)$이다.
2. (기본 형식으로) $EG - F^2 > 0$이고
   $$
   \begin{aligned}
   K &= \frac{LN - M^2}{EG - F^2}, \\
   H &= \frac{EN - 2FM + GL}{2(EG - F^2)}
   \end{aligned}
   $$
   이다. 특히 $K$의 부호는 $\det \mathbf{II}_{\mathbf{x}}(p) = LN - M^2$의 부호와 같다.
3. ($H^2 \ge K$) $H^2 - K = \tfrac{1}{4}(k_2 - k_1)^2 \ge 0$이고
   $$
   \begin{aligned}
   k_1 &= H - \sqrt{H^2 - K}, \\
   k_2 &= H + \sqrt{H^2 - K}
   \end{aligned}
   $$
   이다. $H^2 = K$인 것은 정확히 $p$가 $\mathbf{x}$의 배꼽점일 때이고, 이때 $k_1 = k_2 = H$이며 모든 $v \in T_p\mathbf{x}$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(v) = Hv$이다.
4. (부호)
   - (i) $K > 0$인 것은 정확히 $0 < k_1$이거나 $k_2 < 0$일 때이다. 이때 $H \ne 0$이고, $0 < k_1$이면 $H > 0$, $k_2 < 0$이면 $H < 0$이다.
   - (ii) $K < 0$인 것은 정확히 $k_1 < 0 < k_2$일 때이다.
   - (iii) $K = 0$인 것은 정확히 $k_1 = 0$이거나 $k_2 = 0$일 때이다.
   - (iv) $K = 0$이고 $H = 0$인 것은 정확히 $p$가 $\mathbf{x}$의 평면점일 때이다.
5. (미분 횟수) $k \ge 2$인 정수 $k$에서 $\mathbf{x}$가 $k$번 연속미분가능한 정칙 매개 곡면이면 $K_{\mathbf{x}}$와 $H_{\mathbf{x}}$는 $k - 2$번 연속미분가능하다. 특히 연속이다.
6. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]와 [[examples-of-shape-operator|모양 연산자의 예]]의 사상들에 대하여($r$, $b$는 그 항목들의 것이다) 모든 $p$에서 다음이 성립한다.
   - (i) 평면에서 $K_{\mathbf{x}}(p) = H_{\mathbf{x}}(p) = 0$이다.
   - (ii) $r > 0$이고 모든 $q \in U$에서 $\lVert \mathbf{x}(q) \rVert = r$이면, 모양 연산자의 예의 (1)의 $\sigma$에 대하여 $K_{\mathbf{x}}(p) = r^{-2}$, $H_{\mathbf{x}}(p) = -\sigma r^{-1}$이다.
   - (iii) 원기둥에서 $K_{\mathbf{x}}(p) = 0$, $H_{\mathbf{x}}(p) = (2r)^{-1}$이다.
   - (iv) 안장 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$에서 $w = \sqrt{1 + p_1^2 + p_2^2}$로 두면
     $$
     \begin{aligned}
     K_{\mathbf{x}}(p) &= -w^{-4}, \\
     H_{\mathbf{x}}(p) &= -p_1 p_2 w^{-3}
     \end{aligned}
     $$
     이고, $s = \sqrt{(1 + p_1^2)(1 + p_2^2)}$로 두면 $k_{\mathbf{x},1}(p) = (-p_1p_2 - s)w^{-3}$, $k_{\mathbf{x},2}(p) = (-p_1p_2 + s)w^{-3}$이다.
   - (v) 나선면에서 $w = \sqrt{b^2 + p_1^2}$로 두면 $K_{\mathbf{x}}(p) = -b^2 w^{-4}$, $H_{\mathbf{x}}(p) = 0$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface. The **Gaussian curvature** and the **mean curvature** at $p$ are $K_{\mathbf{x}}(p) = \det \operatorname{Shape}_{\mathbf{x}}(p)$ and $H_{\mathbf{x}}(p) = \tfrac12 \operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p)$.

1. $K = k_1 k_2$ and $H = \tfrac12(k_1 + k_2)$.
2. $K = (LN - M^2)/(EG - F^2)$ and $H = (EN - 2FM + GL)/(2(EG - F^2))$; the sign of $K$ is that of $LN - M^2$.
3. $H^2 - K = \tfrac14(k_2 - k_1)^2 \ge 0$ and $k_{1,2} = H \mp \sqrt{H^2 - K}$; equality $H^2 = K$ holds exactly at umbilic points, where the shape operator is $H$ times the identity.
4. $K > 0$ iff both principal curvatures are positive or both negative, and then $H$ has their sign; $K < 0$ iff $k_1 < 0 < k_2$; $K = 0$ iff one of them is $0$; $K = H = 0$ iff $p$ is a planar point.
5. If $\mathbf{x}$ is $k$ times continuously differentiable ($k \ge 2$), then $K_{\mathbf{x}}$ and $H_{\mathbf{x}}$ are $k - 2$ times continuously differentiable.
6. Plane: $K = H = 0$. Sphere of radius $r$: $K = r^{-2}$, $H = -\sigma/r$. Cylinder: $K = 0$, $H = 1/(2r)$. Saddle $(p_1, p_2, p_1p_2)$: $K = -w^{-4}$, $H = -p_1p_2w^{-3}$. Helicoid: $K = -b^2w^{-4}$, $H = 0$.
:::

## 직관

두 주곡률은 서로 수직인 두 주방향으로 곡면이 휘는 정도입니다. 그 곱인 가우스 곡률은 두 방향이 같은 쪽으로 휘는지(곱이 양수) 반대쪽으로 휘는지(곱이 음수), 한 방향으로는 전혀 휘지 않는지(곱이 $0$)를 알려 줍니다. 구면은 어느 방향으로나 같은 쪽으로 휘므로 $K > 0$이고, 안장은 한 방향으로는 위로, 수직인 방향으로는 아래로 휘므로 $K < 0$이며, 원기둥은 곧은 선 방향으로 휘지 않으므로 $K = 0$입니다. 평균 곡률은 두 휨의 평균이어서, 같은 쪽으로 휘는 양과 반대쪽으로 휘는 양이 맞먹으면 $0$이 됩니다. 나선면이 그렇습니다.

곱과 합은 행렬식과 대각합이므로, 주곡률을 구하지 않고도 매개화가 주는 기저에 관한 행렬로 바로 계산할 수 있습니다((2)). 거꾸로 $K$와 $H$를 알면 주곡률은 이차방정식 $\lambda^2 - 2H\lambda + K = 0$의 두 근이므로 (3)으로 되찾습니다.

단위 법벡터를 뒤집으면 모양 연산자가 $-1$배가 됩니다. 행렬식은 $(-1)^2 = 1$배여서 $K$는 그대로이지만 대각합은 $-1$배여서 $H$의 부호가 바뀝니다. (6)의 (ii)에서 같은 구면의 $H$가 바늘의 방향 $\sigma$에 따라 $-r^{-1}$이나 $r^{-1}$인 것이 그 예입니다.

## 증명

:::idea
(1)은 주곡률과 주방향의 (2)를, (2)는 모양 연산자의 행렬의 (4)를 다시 쓴 것이다. 나머지는 $k_1 \le k_2$와 곱의 부호로 하는 계산이다.
:::

:::proof
$S = \operatorname{Shape}_{\mathbf{x}}(p)$로 줄여 쓴다.

**(1)** [[principal-curvatures|주곡률과 주방향]]의 (2)에 의해 $\det S = k_1 k_2$, $\operatorname{tr} S = k_1 + k_2$이므로 정의에서 바로 나온다.

**(2)** [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 $EG - F^2 > 0$이다. [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (4)에 의해 $\det S = (LN - M^2)/(EG - F^2)$, $\operatorname{tr} S = (EN - 2FM + GL)/(EG - F^2)$이므로 두 식이 나온다. 분모가 양수이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (i)과 (4)의 (i), (ii)에 의해 $K$와 $LN - M^2$의 부호가 같다. $LN - M^2$이 $\mathbf{II}_{\mathbf{x}}(p)$의 행렬식이라는 것은 모양 연산자의 행렬의 (4)의 마지막 문장과 같다.

**(3)** (1)에 의해
$$
\begin{aligned}
H^2 - K &= \tfrac{1}{4}(k_1 + k_2)^2 - k_1 k_2 \\
&= \tfrac{1}{4}(k_2 - k_1)^2
\end{aligned}
$$
이고 실수의 순서의 성질의 (5)의 (iii)에 의해 $0$ 이상이다. $0 \le \tfrac{1}{2}(k_2 - k_1)$이므로 [[square-root-exists|제곱근의 존재]]의 (2)의 $\sqrt{aa} = a$에 의해 $\sqrt{H^2 - K} = \tfrac{1}{2}(k_2 - k_1)$이고, $H \mp \tfrac{1}{2}(k_2 - k_1)$은 각각 $k_1$, $k_2$이다. 실수의 순서의 성질의 (5)의 (i)에 의해 $\tfrac{1}{4}(k_2 - k_1)^2 = 0$인 것은 정확히 $k_1 = k_2$일 때, 곧 $p$가 배꼽점일 때이다. 이때 $H = \tfrac{1}{2}(k_1 + k_1) = k_1$이고, 주곡률과 주방향의 (4)의 (나)에 의해 모든 $v$에서 $S(v) = k_1 v = Hv$이다.

**(4)** (i) $0 < k_1$이면 $0 < k_1 \le k_2$이고, $k_2 < 0$이면 $k_1 \le k_2 < 0$이다. 앞의 경우 실수의 순서의 성질의 (4)의 (i)(곱하는 수 $k_2$, 부등식 $0 < k_1$)에 의해 $0 = 0 \cdot k_2 < k_1 k_2$이고, 뒤의 경우 같은 성질의 (4)의 (iv)에 의해 $0 < k_1 k_2$이다. 어느 경우에나 $0 < k_1 k_2 = K$이다. 거꾸로 $0 < K = k_1 k_2$이면 그 항목의 (6)의 (iii)에 의해 "$0 < k_1$이고 $0 < k_2$"이거나 "$k_1 < 0$이고 $k_2 < 0$"이다. 앞의 경우 $k_1 + k_2 > 0$이므로 $H > 0$이고, 뒤의 경우 $k_1 + k_2 < 0$이므로 $H < 0$이다(같은 항목의 (2)).

(ii) $k_1 < 0 < k_2$이면 실수의 순서의 성질의 (4)의 (iv)에 의해 $K = k_1 k_2 < 0$이다. 거꾸로 $K < 0$이라 하자. $0 \le k_1$이면 $0 \le k_1 \le k_2$이므로 같은 곳에 의해 $0 \le K$이어서 어긋나므로 $k_1 < 0$이다. $k_2 \le 0$이면 $k_1 \le k_2 \le 0$이므로 $0 \le -k_1$, $0 \le -k_2$이고, 같은 곳의 첫 문장과 [[real-number-arithmetic|실수의 계산 법칙]]의 (K9)에 의해 $0 \le (-k_1)(-k_2) = k_1k_2 = K$이어서 어긋나므로 $0 < k_2$이다.

(iii) $k_1 = 0$이거나 $k_2 = 0$이면 실수의 계산 법칙의 (K9)에 의해 $K = 0$이다. 거꾸로 $K = k_1 k_2 = 0$이면 (K10)에 의해 $k_1 = 0$이거나 $k_2 = 0$이다.

(iv) $K = H = 0$이면 $H^2 = 0 = K$이므로 (3)에 의해 $p$는 배꼽점이고 $k_1 = k_2 = H = 0$, 곧 평면점이다. 거꾸로 평면점이면 $k_1 = k_2 = 0$이므로 (1)에 의해 $K = H = 0$이다.

**(5)** 모양 연산자의 행렬의 (7)에 의해 $p$에서의 값이 $\det S$와 $\operatorname{tr} S$인 두 함수는 $k - 2$번 연속미분가능하다. 앞의 것이 $K_{\mathbf{x}}$이고, $H_{\mathbf{x}}$는 뒤의 것의 $\tfrac{1}{2}$배이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 $k - 2$번 연속미분가능하다. 마지막 문장은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)이다.

**(6)** (i) [[shape-operator|모양 연산자]]의 (5)의 (i)에 의해 $S$는 영사상이고, [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (5)에 의해 영사상의 행렬식과 대각합은 $0$이다.

(ii), (iii), (v) [[examples-of-shape-operator|모양 연산자의 예]]의 (1)의 (ii), (2), (4)의 행렬식과 대각합에서 바로 나온다. (iii)에서 $H = \tfrac{1}{2}r^{-1}$이고, (v)에서 $\operatorname{tr} S = 0$이다.

(iv) 모양 연산자의 예의 (3)에 의해 $\det S = -w^{-4}$, $\operatorname{tr} S = -2p_1p_2 w^{-3}$이므로 $K$와 $H$의 식이 나온다. 그러면
$$
\begin{aligned}
H^2 - K &= p_1^2p_2^2 w^{-6} + w^{-4} \\
&= (p_1^2p_2^2 + w^2)\, w^{-6} \\
&= (1 + p_1^2)(1 + p_2^2)\, w^{-6}
\end{aligned}
$$
이다(마지막 줄은 $w^2 = 1 + p_1^2 + p_2^2$를 넣어 펼친 것이다). 제곱근의 존재의 (2)의 $\sqrt{ab} = \sqrt{a}\sqrt{b}$와 $\sqrt{aa} = a$에 의해 $\sqrt{w^{-6}} = w^{-3}$이므로 $\sqrt{H^2 - K} = s\,w^{-3}$이고, (3)에 의해 주곡률의 식이 나온다.
:::

## 예시와 반례

:::example[같은 구면의 두 매개화에서 평균 곡률의 부호]
반지름 $r$인 위반구에서는 바늘이 바깥을 가리켜 $\sigma = 1$이고, 구면 좌표를 띠로 제한한 것에서는 바늘이 안쪽을 가리켜 $\sigma = -1$입니다([[examples-of-shape-operator|모양 연산자의 예]]의 (1)의 (iii)). (6)의 (ii)에 의해 두 매개화의 가우스 곡률은 모두 $r^{-2}$이지만, 평균 곡률은 위반구에서 $-r^{-1}$, 구면 좌표에서 $r^{-1}$입니다. $r = 2$이면 $K = 1/4$이고 $H = \mp 1/2$이며, $H^2 = 1/4 = K$이므로 (3)에 의해 모든 점이 배꼽점입니다.
:::

:::example[안장의 한 점 (1, 1) 에서의 값]
안장 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1p_2)$의 점 $p = (1, 1)$에서 $w^2 = 3$, $s = \sqrt{2 \cdot 2} = 2$입니다. (6)의 (iv)에 의해
$$
\begin{aligned}
K &= -\tfrac{1}{9}, \\
H &= -3^{-3/2}
\end{aligned}
$$
이고, 주곡률은 $(-1 \mp 2) \cdot 3^{-3/2}$, 곧 $k_{\mathbf{x},1}(p) = -3^{-1/2}$, $k_{\mathbf{x},2}(p) = 3^{-3/2}$입니다. 검산하면 곱은 $-3^{-2} = -\tfrac19$이고 합의 절반은 $\tfrac12(-3 + 1)3^{-3/2} = -3^{-3/2}$입니다. 두 주곡률의 부호가 반대이므로 $K < 0$이라는 것이 (4)의 (ii)와 맞습니다.
:::

:::counterexample[평균 곡률이 0 인 나선면의 점은 평면점이 아니다]
나선면에서는 모든 점에서 $H_{\mathbf{x}}(p) = 0$이지만 $K_{\mathbf{x}}(p) = -b^2w^{-4} < 0$입니다((6)의 (v)). 따라서 두 주곡률은 $\mp |b|/w^2$로 $0$이 아니고, 평면점이 아닙니다. (4)의 (iv)에서 평면점을 판정하려면 $H = 0$만으로는 모자라고 $K = 0$이 함께 있어야 합니다. 반대로 원기둥은 $K = 0$이지만 $H = (2r)^{-1} \ne 0$이어서 역시 평면점이 아닙니다.
:::

:::counterexample[대각성분 L 과 N 이 0 인 나선면의 가우스 곡률은 음수]
나선면에서는 [[examples-of-shape-operator|모양 연산자의 예]]의 (4)에 의해 $L = N = 0$이어서 제2 기본 형식의 대각성분만 보면 "휘지 않는" 것처럼 보이지만, $M = -b/w \ne 0$이므로 $LN - M^2 = -b^2/w^2 < 0$이고 (2)에 의해 $K < 0$입니다. 가우스 곡률의 부호를 정하는 것은 대각성분이 아니라 행렬식 $LN - M^2$입니다.
:::

## 확인 질문

:::check[가우스 곡률이 0 이고 평균 곡률이 H ≠ 0 인 점에서 두 주곡률은 무엇인가?]
(4)의 (iii)에 의해 한 주곡률이 $0$이고, (1)에 의해 합이 $2H$이므로 다른 하나는 $2H$입니다. $H > 0$이면 $k_{\mathbf{x},1}(p) = 0$, $k_{\mathbf{x},2}(p) = 2H$이고, $H < 0$이면 $k_{\mathbf{x},1}(p) = 2H$, $k_{\mathbf{x},2}(p) = 0$입니다. (3)으로 계산해도 $\sqrt{H^2 - 0} = |H|$이므로 $H \mp |H|$가 같은 값입니다. 원기둥에서는 $H = (2r)^{-1}$이므로 $0$과 $r^{-1}$입니다.
:::

:::check[가우스 곡률이 양수인 점에서 평균 곡률이 0 일 수 있는가?]
없습니다. (4)의 (i)에 의해 $K > 0$이면 두 주곡률이 모두 양수이거나 모두 음수이므로 그 평균은 $0$이 아닙니다. (3)으로 보아도 $H = 0$이면 $0 \le H^2 - K = -K$이므로 $K \le 0$입니다.
:::
