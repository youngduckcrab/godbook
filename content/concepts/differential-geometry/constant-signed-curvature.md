---
title: 부호 곡률이 상수인 곡선
title_en: Curves of Constant Signed Curvature
aliases: [부호 곡률이 일정한 곡선, 곡률이 일정한 평면 곡선, curves of constant signed curvature, plane curves of constant curvature]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "ℝ² 의 2번 연속미분가능한 정칙 곡선의 부호 곡률이 늘 상수 c 이면, c = 0 일 때 곡선은 한 직선 위에 있고, c 가 0 이 아닐 때 곡선은 반지름 1/|c| 인 한 원 위에 있다. 단위 속력 곡선이면 시작점과 처음 방향으로 곡선을 식으로 적을 수 있고, 실수 전체에서 정의되면 그 곡선은 원 곡선을 옮긴 단순 주기 곡선이다."
requires: [interval, real-number-arithmetic, absolute-value, real-function-space, standard-inner-product, norm-in-inner-product-space, cosine-and-sine, derivatives-of-cosine-and-sine, chain-rule, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, arc-length-parametrization-of-regular-curve, periodic-curve, circle-curve, curvature-of-a-curve, zero-curvature-iff-line, plane-and-complex-plane, signed-curvature, fundamental-theorem-of-plane-curves]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, D Osculating circle, Proposition 6.8 과 그 증명, p.60, plane-curves.tex:362–388"
    checked: original
    note: "출처 Proposition 6.8 은 점 p, 단위벡터 t, 실수 k 가 주어지면 p 에서 t 방향으로 출발하고 부호 곡률이 k 인 매끄러운 단위 속력 곡선 σ : ℝ → ℝ² 가 하나뿐이고, k = 0 이면 직선 σ(s) = p + s·t 이며, k ≠ 0 이면 σ 는 중심이 p + (1/k)·n 이고 반지름이 1/|k| 인 원을 따라 돈다고 진술한다(t, n 은 방향을 맞춘 정규직교 틀). 출처의 증명은 p 를 원점, t 를 가로축 방향으로 두는 좌표를 잡고 Corollary 6.3 의 continuous argument θ(s) = ks 에서 σ′(s) = (cos ks, sin ks) 를 적분해 σ(s) = (sin(ks)/k, (1 − cos(ks))/k) 를 얻는다. (2)의 식은 이 σ 를 좌표를 잡지 않고 p, 𝐭₀, J𝐭₀ 으로 적은 것이고, 이 항목은 그 곡선의 부호 곡률을 직접 계산한 뒤 평면 곡선의 기본정리의 (2)의 (i)로 '하나뿐임'을 얻는다. (1)의 (ii)는 기본정리를 쓰지 않고 중심 q = γ + c⁻¹J𝐭_γ 의 도함수가 0 이라는 것으로 단위 속력이 아닌 곡선에서도 보이며, q 는 출처의 중심 p + (1/k)·n 과 같은 꼴이다. (3)의 (ii)는 출처의 'runs around a circle' 을 이 강의의 단순 주기 곡선이라는 말로 적은 것이다. 반례 '부호 곡률의 절댓값만 상수이면 원이 아닐 수 있다'의 앞 조각 (sin s, 1 − cos s) 는 출처 증명의 σ 에서 k = 1 인 곡선과 같다(plane-curves.tex:386)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(각 함수의 미분가능성 증명 통독). 출처 번호 하나를 원문과 대조해 고치고 경계 경우 설명 문장을 보완"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$, 노름 $\lVert \cdot \rVert$, 직각 회전 $J$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, 구간은 [[interval]]의 것이다. 곡선과 $k$번 연속미분가능한 곡선은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]과 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이고, 정칙 곡선, 속력과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 호의 길이 함수 $s_{\gamma, t_0}$는 [[zero-curvature-iff-line|곡률이 늘 0 인 곡선은 직선 위에 있다]]에서 쓰는 것이다. 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]]의 것이고, 원 곡선 $\tilde{c}_{q,r}$는 [[circle-curve|원 곡선]], 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이다.

아래에서 $I$는 구간이고 $c$는 실수이다.

1. (정칙 곡선) $\gamma : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이고 모든 $t \in I$에서 $k_\gamma(t) = c$라 하자. $t_0 \in I$로 둔다.
   - (i) $c = 0$이면 $\mathbf{t}_\gamma$는 값이 하나인 곡선이고, 모든 $t \in I$에서 $\gamma(t) = \gamma(t_0) + s_{\gamma, t_0}(t)\,\mathbf{t}_\gamma(t_0)$이다. 곧 $\gamma$는 한 직선 위를 움직인다.
   - (ii) $c \ne 0$이면 $q = \gamma(t) + c^{-1} J\mathbf{t}_\gamma(t)$는 $t \in I$에 따라 변하지 않는 $\mathbb{R}^2$의 점이고, 모든 $t \in I$에서 $\lVert \gamma(t) - q \rVert = 1/|c|$이다. 곧 $\gamma$는 중심이 $q$이고 반지름이 $1/|c|$인 원 위를 움직인다.
2. (단위 속력 곡선의 식) $\beta : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 단위 속력 곡선이고 $s_0 \in I$이며 $p = \beta(s_0)$, $\mathbf{t}_0 = \beta'(s_0)$라 하자. 모든 $s \in I$에서 $k_\beta(s) = c$인 것은 정확히 모든 $s \in I$에서 다음이 성립할 때이다.
   - $c = 0$이면 $\beta(s) = p + (s - s_0)\,\mathbf{t}_0$이다.
   - $c \ne 0$이면
     $$
     \begin{aligned}
     &\beta(s) = p \\
     &\quad + \frac{\sin\bigl(c(s - s_0)\bigr)}{c}\,\mathbf{t}_0 \\
     &\quad + \frac{1 - \cos\bigl(c(s - s_0)\bigr)}{c}\,J\mathbf{t}_0
     \end{aligned}
     $$
     이다.
3. (원 곡선 꼴) (2)에서 $c \ne 0$이고 모든 $s \in I$에서 $k_\beta(s) = c$라 하자. $r = 1/|c|$, $q = p + c^{-1}J\mathbf{t}_0$로 두고, 실수 $\varphi_0$을 $-c^{-1}J\mathbf{t}_0 = r(\cos\varphi_0, \sin\varphi_0)$이 되게 잡자([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)).
   - (i) 모든 $s \in I$에서 $\beta(s) = \tilde{c}_{q,r}\bigl(\varphi_0 + c(s - s_0)\bigr)$이다.
   - (ii) $I = \mathbb{R}$이면 $\beta$는 단순 $(2\pi/|c|)$-주기 곡선이다.
:::

:::english
Let $I$ be an interval and $c$ a real number.

1. Let $\gamma : I \to \mathbb{R}^2$ be a twice continuously differentiable regular curve with $k_\gamma \equiv c$, and $t_0 \in I$. (i) If $c = 0$, then $\mathbf{t}_\gamma$ is constant and $\gamma(t) = \gamma(t_0) + s_{\gamma, t_0}(t)\,\mathbf{t}_\gamma(t_0)$. (ii) If $c \ne 0$, then $q = \gamma(t) + c^{-1}J\mathbf{t}_\gamma(t)$ does not depend on $t$ and $\lVert \gamma(t) - q \rVert = 1/|c|$ for all $t$.
2. A twice continuously differentiable unit-speed curve $\beta : I \to \mathbb{R}^2$ with $p = \beta(s_0)$ and $\mathbf{t}_0 = \beta'(s_0)$ has $k_\beta \equiv c$ exactly when $\beta(s) = p + (s - s_0)\mathbf{t}_0$ (if $c = 0$), respectively $\beta(s) = p + c^{-1}\sin(c(s - s_0))\,\mathbf{t}_0 + c^{-1}(1 - \cos(c(s - s_0)))\,J\mathbf{t}_0$ (if $c \ne 0$), for all $s \in I$.
3. In the latter case, with $r = 1/|c|$, $q = p + c^{-1}J\mathbf{t}_0$ and $\varphi_0$ such that $-c^{-1}J\mathbf{t}_0 = r(\cos\varphi_0, \sin\varphi_0)$, we have $\beta(s) = \tilde{c}_{q,r}(\varphi_0 + c(s - s_0))$; if $I = \mathbb{R}$, $\beta$ is a simple $(2\pi/|c|)$-periodic curve.
:::

## 직관

핸들을 한 각도로 고정하고 일정한 속력으로 달리면 차는 원을 그립니다. 핸들이 가운데에 있으면 직선으로 가고, 왼쪽으로 고정하면 시계 반대 방향으로, 오른쪽으로 고정하면 시계 방향으로 돕니다. 많이 꺾을수록 원이 작아지고 반지름은 $1/|c|$입니다.

원의 중심은 지금 위치에서 왼쪽(진행 방향을 시계 반대 방향으로 직각만큼 돌린 쪽)으로 $1/c$만큼 간 곳입니다. $c < 0$이면 $1/c$가 음수이므로 실제로는 오른쪽으로 $1/|c|$만큼 간 곳입니다. 차가 움직이면 위치와 방향이 함께 바뀌지만, 그 둘이 맞물려 이 점은 움직이지 않습니다((1)의 (ii)). 이 계산은 기본정리 없이 미분 한 번으로 끝나므로 속력이 일정하지 않아도 됩니다.

## 증명

:::idea
$c \ne 0$이면 $\gamma + c^{-1}J\mathbf{t}_\gamma$를 미분하면 [[signed-curvature|부호 곡률]]의 (2)의 (iii)에 의해 $0$이다. 단위 속력 곡선의 식은 그 식으로 정한 곡선의 부호 곡률이 $c$임을 계산하고, 거꾸로는 평면 곡선의 기본정리의 유일성으로 얻는다.
:::

:::proof
"부호 곡률 (n)"은 [[signed-curvature|부호 곡률]], "곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], "평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 번호이다.

**(1)의 (i).** 부호 곡률 (1)에 의해 모든 점에서 $\kappa_\gamma = |k_\gamma| = 0$이므로 [[zero-curvature-iff-line|곡률이 늘 0 인 곡선은 직선 위에 있다]]의 (1)에 의해 (가)에서 (나)와 (다)가 따른다.

**(1)의 (ii).** 부호 곡률 (2)의 (iii)에 의해 $J \circ \mathbf{t}_\gamma$는 연속미분가능하고 $(J \circ \mathbf{t}_\gamma)' = -\lVert \gamma' \rVert\, c\, \mathbf{t}_\gamma$이다. 곡선 (2)의 (i), (iv)에 의해 곡선 $\gamma + c^{-1}(J \circ \mathbf{t}_\gamma)$는 연속미분가능하고 그 도함수는
$$
\begin{aligned}
&\gamma' + c^{-1}\bigl(-\lVert \gamma' \rVert\, c\,\mathbf{t}_\gamma\bigr) \\
&\quad = \gamma' - \lVert \gamma' \rVert\,\mathbf{t}_\gamma = 0_{\mathbb{R}^2}
\end{aligned}
$$
이다. 마지막 등호는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)이다. 곡선 (4)의 (i)에 의해 이 곡선은 값이 하나이고, 그 값을 $q$라 하면 $\gamma(t) - q = -c^{-1}J\mathbf{t}_\gamma(t)$이다. 평면 (5)의 (iv)에 의해 $\lVert J\mathbf{t}_\gamma(t) \rVert = \lVert \mathbf{t}_\gamma(t) \rVert = 1$이므로 $\lVert \gamma(t) - q \rVert = |c^{-1}| = 1/|c|$이다.

**(2).** 오른쪽의 식으로 정한 곡선을 $\sigma : I \to \mathbb{R}^2$라 하고, $x(s) = c(s - s_0)$로 쓴다. 평면 (6)의 (i)에 의해 $\mathbf{t}_0$, $J\mathbf{t}_0$은 정규직교 기저이다.

$c = 0$이면 곡선 (2)의 (i), (iv)에 의해 $\sigma$는 모든 $k$에서 $k$번 연속미분가능하고 $\sigma' = \mathbf{t}_0$(상수), $\sigma'' = 0_{\mathbb{R}^2}$이다. $c \ne 0$이면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 [[chain-rule|연쇄법칙]], 곡선 (2)에 의해 $\sigma$는 모든 $k$에서 $k$번 연속미분가능하고
$$
\begin{aligned}
\sigma'(s) &= \cos x(s)\,\mathbf{t}_0 + \sin x(s)\,J\mathbf{t}_0, \\
\sigma''(s) &= c\bigl(-\sin x(s)\,\mathbf{t}_0 \\
&\qquad + \cos x(s)\,J\mathbf{t}_0\bigr)
\end{aligned}
$$
이다. 평면 (5)의 (iii)에 의해 $J(J\mathbf{t}_0) = -\mathbf{t}_0$이므로 $J\sigma'(s) = \cos x(s)\,J\mathbf{t}_0 - \sin x(s)\,\mathbf{t}_0$이고, 따라서 $\sigma'' = cJ\sigma'$이다. 이 식은 $c = 0$에서도 성립한다. 평면 (6)의 (ii)와 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert \sigma'(s) \rVert^2 = \cos^2 x(s) + \sin^2 x(s) = 1$이므로 $\sigma$는 단위 속력 곡선이고, 부호 곡률 (2)의 (v), (i)에 의해
$$
\begin{aligned}
k_\sigma(s) &= \langle J\sigma'(s), \sigma''(s) \rangle \\
&= c\,\lVert J\sigma'(s) \rVert^2 = c
\end{aligned}
$$
이다(평면 (5)의 (iv)). 또 $\sigma(s_0) = p$이고 $\sigma'(s_0) = \mathbf{t}_0$이다.

거꾸로 $\beta = \sigma$이면 위에서 $k_\beta = c$이다. 이제 모든 $s$에서 $k_\beta(s) = c$라 하자. $\beta$와 $\sigma$는 $2$번 연속미분가능한 단위 속력 곡선으로서 정칙 곡선이고([[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (3)의 (i), 그래서 $\mathbf{t}_\beta = \beta'$, $\mathbf{t}_\sigma = \sigma'$), 속력이 모두 $1$이며 부호 곡률이 모두 $c$이고, $s_0$에서 위치와 단위 접벡터가 같다. [[fundamental-theorem-of-plane-curves|평면 곡선의 기본정리]]의 (2)의 (i)에 의해 $\beta = \sigma$이다.

**(3)의 (i).** $\lVert -c^{-1}J\mathbf{t}_0 \rVert = r$이므로 $w_0 = (\cos\varphi_0, \sin\varphi_0)$는 $-c^{-1}J\mathbf{t}_0 = r w_0$을 만족하는 단위벡터이다. $c$의 부호를 $\epsilon$($c > 0$이면 $1$, $c < 0$이면 $-1$)으로 쓰면 $r\epsilon = 1/c$이고 $w_0 = -\epsilon J\mathbf{t}_0$이며, 평면 (5)의 (iii)에 의해 $Jw_0 = \epsilon\,\mathbf{t}_0$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 평면 (7)에 의해 실수 $x$에서
$$
\begin{aligned}
&(\cos(\varphi_0 + x),\ \sin(\varphi_0 + x)) \\
&\quad = \cos x\,(\cos\varphi_0, \sin\varphi_0) \\
&\qquad + \sin x\,(-\sin\varphi_0, \cos\varphi_0) \\
&\quad = \cos x\, w_0 + \sin x\, Jw_0
\end{aligned}
$$
이다. [[circle-curve|원 곡선]]의 정의에 의해 $\tilde{c}_{q,r}(\varphi_0 + x) = q + r\cos x\, w_0 + r\sin x\, Jw_0$이고, 여기에 $x = c(s - s_0)$, $rw_0 = -c^{-1}J\mathbf{t}_0$, $rJw_0 = r\epsilon\,\mathbf{t}_0 = c^{-1}\mathbf{t}_0$, $q = p + c^{-1}J\mathbf{t}_0$을 넣으면
$$
\begin{aligned}
&\tilde{c}_{q,r}(\varphi_0 + x) \\
&\quad = p + c^{-1}J\mathbf{t}_0 - c^{-1}\cos x\,J\mathbf{t}_0 \\
&\qquad + c^{-1}\sin x\,\mathbf{t}_0
\end{aligned}
$$
이고, (2)에 의해 이것은 $\beta(s)$이다.

**(3)의 (ii).** $L = 2\pi/|c|$로 두면 실수 $s$, $s'$에서 $c(s - s') \in 2\pi\mathbb{Z}$인 것은 정확히 $s - s' \in L\mathbb{Z}$일 때이다. [[periodic-curve|주기 곡선]]의 (7)에 의해 $\tilde{c}_{q,r}$는 단순 $2\pi$-주기 곡선이므로, 같은 항목의 (6)의 (i)과 (3)의 (i)에 의해 $\beta(s) = \beta(s')$인 것은 정확히 $c(s - s') \in 2\pi\mathbb{Z}$일 때, 곧 정확히 $s - s' \in L\mathbb{Z}$일 때이다. 특히 모든 $s$에서 $\beta(s + L) = \beta(s)$이므로 $\beta$는 $L$-주기 곡선이고, 다시 같은 항목의 (6)의 (i)에 의해 단순 $L$-주기 곡선이다. $\blacksquare$
:::

## 예시와 반례

:::example[반지름 2 인 원을 시계 방향으로]
단위 속력 곡선 $\beta(s) = (2\cos(s/2), -2\sin(s/2))$는 반지름 $2$인 원을 시계 방향으로 돕니다. $\beta'(s) = (-\sin(s/2), -\cos(s/2))$, $\beta''(s) = (-\tfrac{1}{2}\cos(s/2), \tfrac{1}{2}\sin(s/2))$이므로 [[signed-curvature|부호 곡률]]의 정의의 식에 넣으면
$$
\begin{aligned}
k_\beta(s) &= (-\sin\tfrac{s}{2})(\tfrac{1}{2}\sin\tfrac{s}{2}) \\
&\quad - (-\cos\tfrac{s}{2})(-\tfrac{1}{2}\cos\tfrac{s}{2}) \\
&= -\tfrac{1}{2}
\end{aligned}
$$
입니다. $s_0 = 0$에서 $p = (2, 0)$, $\mathbf{t}_0 = (0, -1)$, $J\mathbf{t}_0 = (1, 0)$이므로 (1)의 (ii)의 중심은 $q = p + (-2)(1, 0) = (0, 0)$이고, (2)의 식은 $(2, 0) - 2\sin(-s/2)(0, -1) - 2(1 - \cos(-s/2))(1, 0) = (2\cos(s/2), -2\sin(s/2))$로 맞습니다. 중심은 진행 방향의 오른쪽에 있습니다.
:::

:::counterexample[부호 곡률의 절댓값만 상수이면 원이 아닐 수 있다]
곡률 $\kappa$가 상수 $1$이어도 곡선이 한 원 위에 있지 않을 수 있습니다. 반지름 $1$인 원을 따라 왼쪽으로 반 바퀴 돈 뒤, 접선이 맞닿는 점에서 같은 크기의 원을 따라 오른쪽으로 반 바퀴 도는 S자 곡선을 생각합니다. 예를 들어 단위 속력 곡선으로 $0 \le s \le \pi$에서 $(\sin s, 1 - \cos s)$, $\pi \le s \le 2\pi$에서 $(\sin s, 3 + \cos s)$로 정하면 $s = \pi$에서 위치 $(0, 2)$와 속도 $(-1, 0)$가 맞고 곡률은 늘 $1$이지만, 부호 곡률은 앞 조각에서 $1$, 뒤 조각에서 $-1$입니다. 가속도가 $s = \pi$에서 $(0, -1)$에서 $(0, 1)$로 뛰므로 이 곡선은 $2$번 연속미분가능하지 않습니다. (1)은 부호 곡률이 하나의 상수일 것을 요구하고, 부호 곡률은 $2$번 연속미분가능한 곡선에서 연속이므로([[signed-curvature|부호 곡률]]의 (3)) 구간 위에서 $1$과 $-1$ 사이를 뛸 수 없습니다.
:::

## 확인 질문

:::check[$k_\gamma$가 늘 $c \ne 0$인 정칙 곡선이 구간 전체에서 정의되어 있으면, 그 곡선은 원을 몇 바퀴 도는가?]
정해져 있지 않습니다. (1)의 (ii)는 곡선이 한 원 위에 있다는 것만 말하고, 몇 바퀴 도는지는 정의역과 속력에 달려 있습니다. 예를 들어 단위 속력이면 (3)의 (i)에 의해 길이 $\ell$인 닫힌구간 위에서 각이 $|c|\ell$만큼 돌므로, $|c|\ell < 2\pi$이면 원의 일부만 그리고 $|c|\ell$이 $2\pi$보다 크면 같은 점을 다시 지납니다.
:::

:::check[(1)의 (ii)의 $q$를 $c < 0$인 곡선에서 $q = \gamma(t) + |c|^{-1}J\mathbf{t}_\gamma(t)$로 바꿔 적으면 맞는가?]
맞지 않습니다. $c < 0$이면 $c^{-1} = -|c|^{-1}$이므로 중심은 $\gamma(t) - |c|^{-1}J\mathbf{t}_\gamma(t)$, 곧 진행 방향의 오른쪽에 있습니다. 바꿔 적은 점은 중심을 지금 위치에 대해 맞은편으로 옮긴 점이고, 그 점과 $\gamma(t)$의 거리는 $1/|c|$이지만 $t$에 따라 움직입니다. 예시 '반지름 2 인 원을 시계 방향으로'에서 $s = 0$이면 그 점은 $(4, 0)$이고 $s = 2\pi$이면 $(-4, 0)$입니다.
:::
