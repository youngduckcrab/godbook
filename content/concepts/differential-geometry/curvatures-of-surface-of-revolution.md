---
title: 회전면의 곡률
title_en: Curvatures of a Surface of Revolution
aliases: [회전면의 주곡률, 회전면의 가우스 곡률, 회전면의 제2 기본 형식, 원환면의 곡률, principal curvatures of a surface of revolution, Gaussian curvature of a surface of revolution, curvature of the torus]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "생성 곡선 α 를 z축 둘레로 돌린 회전면에서 E = ‖α′‖², F = 0, G = α₁², M = 0 이고, 경선 방향 ∂₁𝐱 와 위선 방향 ∂₂𝐱 는 모양 연산자의 고유벡터이다. 그 고윳값은 생성 곡선의 부호 곡률 k_α 와 λ_α = α₂′/(α₁‖α′‖) 이고, 주곡률은 둘 가운데 작은 것과 큰 것이며 K = k_αλ_α, H = ½(k_α + λ_α) 이다. 생성 곡선의 속력이 1 이면 K = −α₁″/α₁ 이다. 회전 원환면에서 주곡률은 cos p₁/(R + r cos p₁) 와 1/r 이고 배꼽점이 없으며, 가우스 곡률은 바깥쪽에서 양수, 안쪽에서 음수, 위아래 원에서 0 이다."
requires: [real-number-arithmetic, order-properties-of-reals, standard-inner-product, norm-in-inner-product-space, derivative-rules, derivatives-of-cosine-and-sine, cosine-and-sine, partial-derivative, k-times-continuously-differentiable-curve, regular-curve, signed-curvature, circle-curve, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, unit-normal-of-parametrized-surface, first-fundamental-form, second-fundamental-form, shape-operator, matrix-of-shape-operator, principal-curvatures, gauss-and-mean-curvature, umbilic-points, intermediate-value-theorem]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Example 7, p.50–51; Example 8, p.51–52; Example 9, p.52–53; 2.2 Exercises, 연습문제 1 과 3(b), p.53"
    checked: original
    note: "출처 Example 9(p.52–53)는 x(u, v) = (f(u) cos v, f(u) sin v, g(u)), f′(u)² + g′(u)² = 1 인 회전면에서 x_u, x_v, n = (−g′ cos v, −g′ sin v, f′), x_uu, x_uv, x_vv 를 적고 E = 1, F = 0, G = f², ℓ = f′g″ − f″g′, m = 0, n = fg′ 를 얻은 뒤, 연습문제 2.2.1 에 의해 k₁ = f′g″ − f″g′, k₂ = g′/f 이고 f′f″ + g′g″ = 0 에서 K = −f″/f 라 한다. 출처의 k₁, k₂ 는 크기순이 아니라 경선과 위선의 순서이다. 이 항목의 (1)–(4)는 속력이 1 이라는 가정 없이 같은 계산을 하고 크기순의 주곡률을 둘 가운데 작은 것과 큰 것으로 정하며, (4)가 출처의 경우이다. 연습문제 1(p.53)은 F = m = 0 이면 매개변수 곡선이 곡률선이라는 것을 보이라 하고, 출처는 Example 9 끝에서 모든 회전면의 경선과 위선이 곡률선이라고 적는다. (2)의 고유벡터가 그 내용이다. Example 7(p.50–51)은 원환면의 바깥쪽이 elliptic, 위의 원이 parabolic(주곡률 0), 안쪽이 hyperbolic 이라고 그림으로 설명하고, 연습문제 3(b)(p.53)는 원환면 x(u, v) = ((a + b cos u) cos v, (a + b cos u) sin v, b sin u)(0 < b < a)의 H 와 K 를 구하라 한다. (5)가 그 계산이다. Example 8(p.51–52)은 x축 둘레의 유사구를 메니에 공식으로 다루고, 위선 원의 곡률이 κ = 1/sech u = cosh u 이지만 'this is not the normal curvature' 라 한 뒤 메니에 공식으로 위선 방향의 주곡률 sinh u 를 얻는다. 반례 '위선 방향의 주곡률은 위선 원의 곡률이 아니다'는 같은 구별이다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, B Euler's formula, 11.7 Exercise, p.100, surfaces-curvature.tex:591–615; 11.10 Exercise 와 11.11 Exercise, p.101, surfaces-curvature.tex:651–661"
    checked: original
    note: "출처 11.7 Exercise 는 x축 둘레로 돌린, 위쪽 반평면의 속력 1 인 단순 곡선 γ(s) = (x(s), y(s)) (x′ ≠ 0)의 회전면에서 (a) 위선과 경선이 곡률선이고 (b) |x′(s)|/y(s) 와 −y″(s)/|x′(s)| 가 각각 위선 방향과 경선 방향의 주곡률이며 (c) 가우스 곡률이 늘 −1 인 것은 정확히 y″ = y 일 때임을 보이라 한다. 출처의 y 가 이 항목의 α₁ 에, x 가 α₂ 에 해당하고, x′ ≠ 0 이어서 x′ 의 부호를 절댓값으로 맞춘 꼴이다. 이 항목의 (2)와 (4)가 같은 내용을 z축 둘레의 회전과 부호 있는 꼴로 진술한 것이다. 11.10 Exercise 는 y = a sin x(0 < x < π)를 x축 둘레로 돌린 곡면의 가우스 곡률이 1 을 넘지 않음을, 11.11 Exercise 는 그래프 y = f(x) 를 x축 둘레로 돌린 곡면의 가우스 곡률이 0 이면 f 가 일차함수임을 보이라 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 회전면 $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$, 생성 곡선, 경선, 위선은 [[surface-of-revolution|회전면]]의 것이다. 부호 곡률 $k_\alpha$는 [[signed-curvature|부호 곡률]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$, 주방향, 배꼽점은 [[principal-curvatures|주곡률과 주방향]], $K_{\mathbf{x}}$, $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 것이다.

아래에서 $I$는 구간이면서 $\mathbb{R}$의 열린집합이고, $\alpha : I \to \mathbb{R}^2$는 $2$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $\alpha_1(t) > 0$이다. 회전면의 (1)에 의해 $\mathbf{x} = \mathbf{x}_\alpha$는 $2$번 연속미분가능한 정칙 매개 곡면이다. $t \in I$에서의 값이
$$
\lambda_\alpha(t) = \frac{\alpha_2'(t)}{\alpha_1(t)\,\lVert \alpha'(t) \rVert}
$$
인 함수 $\lambda_\alpha : I \to \mathbb{R}$를 둔다. $p \in U_I$이고, 오른쪽의 $\alpha_1$, $\alpha_2$, $\alpha'$, $\alpha_1'$, $\alpha_2'$, $\alpha_1''$, $\alpha_2''$, $k_\alpha$, $\lambda_\alpha$는 모두 $p_1$에서의 값이다.

1. (기본 형식)
   $$
   \begin{gathered}
   E_{\mathbf{x}}(p) = \lVert \alpha' \rVert^2, \quad F_{\mathbf{x}}(p) = 0, \\
   G_{\mathbf{x}}(p) = \alpha_1^2, \quad M_{\mathbf{x}}(p) = 0
   \end{gathered}
   $$
   이고
   $$
   \begin{aligned}
   L_{\mathbf{x}}(p) &= \frac{\alpha_1'\alpha_2'' - \alpha_1''\alpha_2'}{\lVert \alpha' \rVert} \\
   &= \lVert \alpha' \rVert^2 k_\alpha, \\
   N_{\mathbf{x}}(p) &= \frac{\alpha_1 \alpha_2'}{\lVert \alpha' \rVert} = \alpha_1^2 \lambda_\alpha
   \end{aligned}
   $$
   이다.
2. (경선과 위선이 주방향) $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p)) = k_\alpha\,\partial_1 \mathbf{x}(p)$이고 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)) = \lambda_\alpha\,\partial_2 \mathbf{x}(p)$이다. 따라서
   - (i) $k_\alpha \le \lambda_\alpha$이면 $k_{\mathbf{x},1}(p) = k_\alpha$, $k_{\mathbf{x},2}(p) = \lambda_\alpha$이고, $\lambda_\alpha \le k_\alpha$이면 $k_{\mathbf{x},1}(p) = \lambda_\alpha$, $k_{\mathbf{x},2}(p) = k_\alpha$이다.
   - (ii) $p$가 배꼽점인 것은 정확히 $k_\alpha = \lambda_\alpha$일 때이다.
   - (iii) 경선 방향의 단위벡터 $\lVert \alpha' \rVert^{-1}\partial_1 \mathbf{x}(p)$는 $k_\alpha$에 속하는 주방향이고, 위선 방향의 단위벡터 $\alpha_1^{-1}\partial_2 \mathbf{x}(p)$는 $\lambda_\alpha$에 속하는 주방향이다.
3. (가우스 곡률과 평균 곡률)
   $$
   \begin{aligned}
   K_{\mathbf{x}}(p) &= k_\alpha \lambda_\alpha, \\
   H_{\mathbf{x}}(p) &= \tfrac{1}{2}(k_\alpha + \lambda_\alpha)
   \end{aligned}
   $$
   이다. 특히 주곡률, $K_{\mathbf{x}}(p)$, $H_{\mathbf{x}}(p)$는 $p_1$에만 기대고 $p_2$에 기대지 않는다.
4. (속력이 $1$인 생성 곡선) 모든 $t \in I$에서 $\lVert \alpha'(t) \rVert = 1$이면 $k_\alpha = \alpha_1'\alpha_2'' - \alpha_1''\alpha_2'$, $\lambda_\alpha = \alpha_2'/\alpha_1$이고
   $$
   K_{\mathbf{x}}(p) = -\frac{\alpha_1''}{\alpha_1}
   $$
   이다.
5. (회전 원환면) $0 < r < R$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (8)의 회전 원환면, 곧 회전면의 (5)의 (iv)에 의해 $\alpha(t) = (R + r\cos t,\ r\sin t)$의 회전면이라 하자. 모든 $p \in \mathbb{R}^2$에서 $c = \cos p_1$로 두면
   $$
   \begin{aligned}
   k_{\mathbf{x},1}(p) &= \frac{c}{R + rc}, \\
   k_{\mathbf{x},2}(p) &= \frac{1}{r}, \\
   K_{\mathbf{x}}(p) &= \frac{c}{r(R + rc)}, \\
   H_{\mathbf{x}}(p) &= \frac{R + 2rc}{2r(R + rc)}
   \end{aligned}
   $$
   이고 $k_{\mathbf{x},1}(p) < k_{\mathbf{x},2}(p)$이어서 배꼽점이 없다. $K_{\mathbf{x}}(p)$는 $\cos p_1 > 0$이면 양수, $\cos p_1 < 0$이면 음수, $\cos p_1 = 0$이면 $0$이다.
:::

:::english
Let $\alpha : I \to \mathbb{R}^2$ be a twice continuously differentiable regular curve with $\alpha_1 > 0$, and $\mathbf{x} = \mathbf{x}_\alpha$ its surface of revolution about the $z$-axis. Put $\lambda_\alpha = \alpha_2'/(\alpha_1\lVert \alpha' \rVert)$; all functions of $\alpha$ are evaluated at $p_1$.

1. $E = \lVert \alpha' \rVert^2$, $F = 0$, $G = \alpha_1^2$, $M = 0$, $L = \lVert \alpha' \rVert^2 k_\alpha$, $N = \alpha_1^2\lambda_\alpha$, where $k_\alpha$ is the signed curvature of $\alpha$.
2. $\partial_1 \mathbf{x}$ and $\partial_2 \mathbf{x}$ are eigenvectors of the shape operator for $k_\alpha$ and $\lambda_\alpha$; the principal curvatures are the smaller and the larger of the two, and $p$ is umbilic exactly when they are equal.
3. $K = k_\alpha\lambda_\alpha$ and $H = \tfrac{1}{2}(k_\alpha + \lambda_\alpha)$; they depend only on $p_1$.
4. If $\alpha$ has unit speed, $K = -\alpha_1''/\alpha_1$.
5. For the torus of revolution with radii $0 < r < R$, the principal curvatures are $\cos p_1/(R + r\cos p_1) < 1/r$, so there are no umbilic points; $K = \cos p_1/(r(R + r\cos p_1))$ and $H = (R + 2r\cos p_1)/(2r(R + r\cos p_1))$.
:::

## 직관

회전면은 경선을 지나는 평면에 대해 거울처럼 대칭이므로, 바늘 $\nu$는 경선을 따라가면 그 평면 안에서만 기울고 위선을 따라가면 위선 쪽으로만 기웁니다. 그래서 경선 방향과 위선 방향이 그대로 주방향이 됩니다((2)).

경선 방향의 주곡률은 생성 곡선 자신의 부호 곡률 $k_\alpha$입니다. 위선 방향은 조금 다릅니다. 위선은 반지름 $\alpha_1$인 원이어서 곡률이 $1/\alpha_1$이지만, 곡면의 바늘은 그 원의 중심(회전축) 쪽을 곧바로 가리키지 않고 생성 곡선이 기운 만큼 비스듬합니다. $\lambda_\alpha$에 들어 있는 $\alpha_2'/\lVert \alpha' \rVert$는 바늘의 수평 성분을 회전축 쪽으로 잰 값이고, 위선 원의 곡률 $1/\alpha_1$에 이 비율을 곱한 것이 위선 방향의 주곡률입니다. 생성 곡선이 수직이면($\alpha_1' = 0$, 원기둥처럼) 바늘이 수평이어서 $\lambda_\alpha = \pm 1/\alpha_1$이고, 수평이면($\alpha_2' = 0$, 원환면의 맨 위처럼) 바늘이 수직이어서 $\lambda_\alpha = 0$입니다.

## 증명

:::idea
편도함수를 한 번 더 구해 단위 법벡터와 내적하면 (1)이 나온다. $F = M = 0$이므로 모양 연산자의 행렬은 대각행렬이고 그 대각성분이 $L/E = k_\alpha$와 $N/G = \lambda_\alpha$이다. 나머지는 이 두 고윳값의 곱과 평균, 그리고 $\alpha_1'^2 + \alpha_2'^2 = 1$의 미분이다.
:::

:::proof
$v = \lVert \alpha' \rVert$로 두면 $\alpha$가 정칙이므로 $v > 0$이다.

**(1)** [[surface-of-revolution|회전면]]의 (1)에 의해 $\langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle = 0$, $\lVert \partial_1 \mathbf{x}(p) \rVert = v$, $\lVert \partial_2 \mathbf{x}(p) \rVert = \alpha_1$이므로 $E = v^2$, $F = 0$, $G = \alpha_1^2$이다. 회전면의 (1)의 편도함수를 성분마다 한 번 더 편미분하면([[partial-derivative|편도함수와 방향 미분계수]]의 (2), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1), [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]])
$$
\begin{aligned}
&\partial_1 \partial_1 \mathbf{x}(p) \\
&\quad = (\alpha_1'' \cos p_2,\ \alpha_1'' \sin p_2,\ \alpha_2''), \\
&\partial_2 \partial_1 \mathbf{x}(p) \\
&\quad = (-\alpha_1' \sin p_2,\ \alpha_1' \cos p_2,\ 0), \\
&\partial_2 \partial_2 \mathbf{x}(p) \\
&\quad = (-\alpha_1 \cos p_2,\ -\alpha_1 \sin p_2,\ 0)
\end{aligned}
$$
이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (vi)에 의해 $\nu_{\mathbf{x}}(p) = v^{-1}(-\alpha_2' \cos p_2,\ -\alpha_2' \sin p_2,\ \alpha_1')$이다. 제2 기본 형식의 정의와 $\cos^2 p_2 + \sin^2 p_2 = 1$([[cosine-and-sine|코사인과 사인]])에 의해
$$
\begin{aligned}
L &= -v^{-1}\alpha_1''\alpha_2' \\
&\qquad \cdot (\cos^2 p_2 + \sin^2 p_2) \\
&\qquad + v^{-1}\alpha_2''\alpha_1' \\
&= v^{-1}(\alpha_1'\alpha_2'' - \alpha_1''\alpha_2'), \\
M &= v^{-1}(\alpha_1'\alpha_2' \sin p_2 \cos p_2 \\
&\qquad - \alpha_1'\alpha_2' \cos p_2 \sin p_2) = 0, \\
N &= v^{-1}\alpha_1\alpha_2'(\cos^2 p_2 + \sin^2 p_2) \\
&= v^{-1}\alpha_1\alpha_2'
\end{aligned}
$$
이다. 부호 곡률의 정의 $k_\alpha = (\alpha_1'\alpha_2'' - \alpha_2'\alpha_1'')/v^3$에 의해 $L = v^2 k_\alpha$이고, $\lambda_\alpha$의 정의에 의해 $N = \alpha_1^2\lambda_\alpha$이다.

**(2)** $F = M = 0$이므로 [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (6)의 (iii)에 의해 $\partial_1 \mathbf{x}(p)$는 $L/E = k_\alpha$에, $\partial_2 \mathbf{x}(p)$는 $N/G = \lambda_\alpha$에 속하는 고유벡터이다. (iii)은 이 고유벡터를 노름 $v$, $\alpha_1$로 나눈 것이다.

(i) $k_\alpha < \lambda_\alpha$이면 [[principal-curvatures|주곡률과 주방향]]의 (1)의 마지막 문장에 의해 $k_{\mathbf{x},1}(p) = k_\alpha$, $k_{\mathbf{x},2}(p) = \lambda_\alpha$이고, $\lambda_\alpha < k_\alpha$이면 같은 문장에 의해 반대이다. $k_\alpha = \lambda_\alpha$이면 $j = 1, 2$에서 $\partial_j \nu_{\mathbf{x}}(p) = -\operatorname{Shape}_{\mathbf{x}}(p)(\partial_j \mathbf{x}(p)) = -k_\alpha\,\partial_j \mathbf{x}(p)$이므로 [[umbilic-points|모든 점이 배꼽점인 곡면]]의 (1)에 의해 $k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p) = k_\alpha$이다. 어느 경우에나 (i)이 성립한다.

(ii) (i)에 의해 $k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p)$인 것은 정확히 $k_\alpha = \lambda_\alpha$일 때이다.

**(3)** (i)에 의해 $\{k_{\mathbf{x},1}(p), k_{\mathbf{x},2}(p)\}$는 $k_\alpha$, $\lambda_\alpha$를 순서만 바꿔 놓은 것이므로 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (1)에 의해 $K = k_\alpha\lambda_\alpha$, $H = \tfrac12(k_\alpha + \lambda_\alpha)$이다. 오른쪽은 $p_1$에서의 값만으로 정해진다.

**(4)** $v = 1$이면 부호 곡률과 $\lambda_\alpha$의 정의에서 앞의 두 식이 나온다. 함수 $\alpha_1'^2 + \alpha_2'^2$는 $I$ 위에서 상수 $1$이고 $\alpha_1'$, $\alpha_2'$는 미분가능하므로, 미분법의 (2)와 (4)에 의해 $2\alpha_1'\alpha_1'' + 2\alpha_2'\alpha_2'' = 0$, 곧 $\alpha_1'\alpha_1'' = -\alpha_2'\alpha_2''$이다. 따라서
$$
\begin{aligned}
&k_\alpha\lambda_\alpha\,\alpha_1 \\
&\quad = (\alpha_1'\alpha_2'' - \alpha_1''\alpha_2')\,\alpha_2' \\
&\quad = \alpha_1'\,(\alpha_2'\alpha_2'') - \alpha_1''\alpha_2'^2 \\
&\quad = -\alpha_1'^2\alpha_1'' - \alpha_1''\alpha_2'^2 \\
&\quad = -(\alpha_1'^2 + \alpha_2'^2)\,\alpha_1'' = -\alpha_1''
\end{aligned}
$$
이고, $\alpha_1 > 0$으로 나누면 (3)에 의해 $K = -\alpha_1''/\alpha_1$이다.

**(5)** $\alpha$는 [[circle-curve|원 곡선]] $\tilde{c}_{(R,0),r}$이므로 [[signed-curvature|부호 곡률]]의 (6)의 (i)에 의해 $k_\alpha = 1/r$이다. $\alpha'(t) = (-r\sin t,\ r\cos t)$이므로 $\lVert \alpha'(t) \rVert = r$이고, $R + r\cos t \ge R - r > 0$이므로
$$
\begin{aligned}
\lambda_\alpha(t) &= \frac{r\cos t}{(R + r\cos t)\,r} \\
&= \frac{\cos t}{R + r\cos t}
\end{aligned}
$$
이다. $c = \cos p_1$로 두면 $R > 0$이므로 $rc < R + rc$이고, 양수 $r(R + rc)$로 나누면 $c/(R + rc) < 1/r$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)). 따라서 (2)의 (i), (ii)에 의해 두 주곡률이 나오고 배꼽점이 없다. (3)에 의해
$$
\begin{aligned}
K &= \frac{1}{r} \cdot \frac{c}{R + rc} = \frac{c}{r(R + rc)}, \\
H &= \frac{1}{2}\Bigl(\frac{1}{r} + \frac{c}{R + rc}\Bigr) \\
&= \frac{R + 2rc}{2r(R + rc)}
\end{aligned}
$$
이다. 분모 $r(R + rc)$가 양수이므로 $K$의 부호는 $c$의 부호와 같다.
:::

## 예시와 반례

:::example[구면의 띠와 원기둥을 회전면으로 다시 계산하기]
[[surface-of-revolution|회전면]]의 (5)의 (i)에서 구면 좌표의 띠는 $\alpha(t) = (r\cos t,\ r\sin t)$($|t| < \pi/2$)의 회전면입니다. 이 곡선은 원 곡선 $\tilde{c}_{(0,0),r}$을 제한한 것이어서 $k_\alpha = 1/r$이고, $\lVert \alpha' \rVert = r$, $\alpha_2' = r\cos t$이므로 $\lambda_\alpha = r\cos t/(r\cos t \cdot r) = 1/r$입니다. 두 값이 같아 (2)의 (ii)에 의해 모든 점이 배꼽점이고 $K = r^{-2}$, $H = r^{-1}$입니다. 이것은 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (ii)에서 띠의 $\sigma = -1$로 얻은 값과 같습니다.

원기둥은 $\alpha(t) = (r, t)$의 회전면입니다. 생성 곡선이 직선이어서 $k_\alpha = 0$이고([[signed-curvature|부호 곡률]]의 (6)의 (ii)), $\lambda_\alpha = 1/(r \cdot 1) = 1/r$이므로 주곡률은 $0$과 $1/r$, $K = 0$, $H = (2r)^{-1}$입니다. 경선(수직선) 방향이 곡률 $0$에 속합니다.
:::

:::example[원환면의 세 부분]
$R = 2$, $r = 1$인 회전 원환면에서 (5)를 씁니다. 바깥쪽 적도 $p_1 = 0$에서는 $c = 1$이어서 $k_{\mathbf{x},1} = 1/3$, $k_{\mathbf{x},2} = 1$, $K = 1/3 > 0$입니다. 맨 위의 원 $p_1 = \pi/2$에서는 $c = 0$이어서 $k_{\mathbf{x},1} = 0$, $K = 0$, $H = 1/2$이고, 위선 방향이 곡률 $0$에 속합니다. 안쪽 적도 $p_1 = \pi$에서는 $c = -1$이어서 $k_{\mathbf{x},1} = -1$, $k_{\mathbf{x},2} = 1$, $K = -1 < 0$, $H = 0$입니다. 안쪽 적도에서는 두 주곡률이 $-1$과 $1$이어서 평균 곡률이 $0$입니다.
:::

:::counterexample[위선 방향의 주곡률은 위선 원의 곡률이 아니다]
원환면의 맨 위의 원 $p_1 = \pi/2$는 반지름 $R$인 수평 원이어서 그 곡률은 $1/R \ne 0$이지만, 위 예에서처럼 그 방향의 주곡률은 $\lambda_\alpha(\pi/2) = 0$입니다. 이 점에서 바늘 $\nu_{\mathbf{x}}$는 수직($\alpha_2' = r\cos(\pi/2) = 0$)이어서 위선 원이 휘는 수평 방향과 수직입니다. 주곡률은 곡선이 휘는 정도 가운데 바늘 방향의 몫만 셉니다. 생성 곡선이 수직인 원기둥에서만 위선 방향의 주곡률이 위선 원의 곡률 $1/\alpha_1$과 크기가 같습니다.
:::

## 확인 질문

:::check[생성 곡선을 거꾸로 달리게 하면 두 고윳값 k_α 와 λ_α 는 어떻게 되는가?]
$\beta(t) = \alpha(-t)$로 두면 $\beta'(t) = -\alpha'(-t)$, $\beta''(t) = \alpha''(-t)$이므로 부호 곡률의 분자 $\beta_1'\beta_2'' - \beta_2'\beta_1''$은 $-1$배가 되고 분모는 그대로여서 $k_\beta(t) = -k_\alpha(-t)$입니다. $\lambda_\beta(t) = -\alpha_2'(-t)/(\alpha_1(-t)\lVert \alpha'(-t) \rVert) = -\lambda_\alpha(-t)$입니다. 두 고윳값이 모두 $-1$배가 되므로 $K$는 그대로이고 $H$는 $-1$배입니다. 이것은 바늘이 뒤집힌 것과 같고, [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (vi)의 식에서도 $\alpha'$이 $-1$배가 되어 바늘이 $-1$배가 됩니다.
:::

:::check[(4)의 식 K = −α₁″/α₁ 에서 가우스 곡률이 0 인 회전면의 생성 곡선은 어떤 모양인가?]
속력이 $1$이고 $K = 0$이면 $\alpha_1'' = 0$이므로 $\alpha_1'$이 상수 $a$이고 $\alpha_1(t) = at + b$입니다. $\alpha_2'^2 = 1 - a^2$이 상수이므로 $|a| \le 1$입니다. $|a| = 1$이면 $\alpha_2' = 0$입니다. $|a| < 1$이면 $\alpha_2'$은 어디서도 $0$이 아니고 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 부호가 바뀌지 않아, $\alpha_2'$은 상수 $\sqrt{1 - a^2}$이거나 상수 $-\sqrt{1 - a^2}$입니다. 곧 생성 곡선은 선분이고, 회전면은 $a = 0$이면 원기둥, $|a| = 1$이면 수평 평면의 고리, 그 사이이면 원뿔의 일부입니다.
:::
