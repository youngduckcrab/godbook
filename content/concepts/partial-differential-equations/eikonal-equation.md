---
title: 아이코날 방정식과 광선
title_en: The Eikonal Equation and Its Rays
aliases: [아이코날 방정식, 광선, 부호 있는 거리, 평행곡선, 초점, eikonal equation, light rays, signed distance, parallel curves, focal points]
kind: proposition
field: partial-differential-equations
msc: ["35F20", "35F25", "78A05"]
level: grad
summary: 기울기의 크기가 1 인 함수를 구하는 방정식의 특성띠는 초곡면에서 수직으로 나가는 직선이고, 그 위에서 값은 움직인 거리만큼 변한다. 초곡면에서 0 인 해는 가까이에서 부호만 다른 둘이고 크기는 초곡면까지의 거리이다. 광선은 구면의 안쪽에서는 중심에서 모두 만나고, 타원의 안쪽에서는 가장 작은 곡률반지름의 거리까지 겹치지 않다가 그것을 넘으면 만나기 시작한다. 경계에서 0 인 미분가능한 해는 영역 전체에서는 없다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, characteristic-system-of-a-nonlinear-equation, second-partial-derivatives, distance-to-a-set, open-set-in-metric-space, linear-independence, continuously-differentiable-map, interior-and-closure, total-derivative, determinant-and-invertibility, local-solution-by-characteristics, open-ball, mean-value-inequality, cauchy-schwarz-inequality, inverse-function-theorem, intermediate-value-theorem, heine-borel-in-rn, local-extremum-and-partial-derivatives]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "General First Order Partial Differential Equations 절의 예와 비고, characteristics.tex:1345–1585; Solution Generated as Envelope 절의 예, characteristics.tex:2099–2183"
    checked: original
    note: "출처는 변수가 둘이고 굴절률 n 이 상수인 (∂φ/∂x)² + (∂φ/∂y)² = n² 을 특성띠로 푼다. 직선 (s, 2s) 위에서 값이 1 인 자료의 두 해(1399–1456행), 자료의 기울기가 커서 해가 없는 경우의 부등식(1458–1496행), 단위원에서 0 인 두 해 ±n(√(x²+y²) − 1) 과 안쪽으로 가는 파면이 원점에 닿는 시각(1500–1566행)이 있다. (3)은 단위원의 예를 반지름 ρ 의 구면과 n 변수로 적은 것이다. 2099–2183행은 단위원의 문제를 일차함수인 해의 족의 포락면으로 다시 푼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 실숫값 함수 $w$의 편도함수를 모은 벡터를 $Dw(x) = (\partial_1w(x), \dots, \partial_nw(x))$로 쓴다. 방정식
$$
\lVert Dw(x) \rVert = 1
$$
을 **아이코날 방정식**(eikonal equation)이라 한다. $\Phi(x, z, p) = (\lVert p \rVert^2 - 1)/2$로 두면 이것은 [[characteristic-system-of-a-nonlinear-equation|완전 비선형 방정식의 특성띠]]의 방정식 $\Phi(x, w(x), Dw(x)) = 0$이고, 해, 특성띠, 초기띠는 그 항목의 것이다. 이 방정식의 특성곡선을 **광선**이라 한다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], 점과 집합 사이의 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다.

(1), (2)에서는 $n \ge 2$이고, $V$가 $\mathbb{R}^{n-1}$의 [[open-set-in-metric-space|열린집합]]이며, $\gamma : V \to \mathbb{R}^n$은 두 번 연속미분가능하고 모든 $s \in V$에서 $\partial_1\gamma(s), \dots, \partial_{n-1}\gamma(s)$가 [[linear-independence|일차독립]]이라 하자. $\nu : V \to \mathbb{R}^n$은 [[continuously-differentiable-map|연속미분가능]]하고 모든 $s$와 $i$에서 $\lVert \nu(s) \rVert = 1$, $\langle \nu(s), \partial_i\gamma(s) \rangle = 0$이다. $s_0 \in V$라 하자.

1. (광선은 직선) $\Phi = 0$인 특성띠로서 $r = 0$에서의 값이 $(x_0, z_0, p_0)$인 것은
   $$
   \begin{aligned}
   &X(r) = x_0 + rp_0, \\
   &Z(r) = z_0 + r, \quad P(r) = p_0
   \end{aligned}
   $$
   이고 $\lVert p_0 \rVert = 1$이다. 자료가 $\gamma$와 $f = 0$이면 $s$에서 자료에 맞는 $p$는 정확히 $\nu(s)$와 $-\nu(s)$이고, 둘 다 비특성 조건을 만족한다.
2. (초곡면에서 $0$인 두 해) $\gamma(s_0)$을 품는 열린집합 $W$와 $s_0$을 품는 열린집합 $V_0 \subseteq V$, $W$에서 두 번 연속미분가능한 아이코날 방정식의 해 $w$가 있어 다음이 성립한다.
   - (i) $s \in V_0$이면 $\gamma(s) \in W$, $w(\gamma(s)) = 0$, $Dw(\gamma(s)) = \nu(s)$이다. $(s_0, 0)$에 충분히 가까운 $(s, r)$에서 $w(\gamma(s) + r\nu(s)) = r$이다.
   - (ii) $\gamma(s_0)$의 어떤 열린 근방에서 두 번 연속미분가능한 아이코날 방정식의 해이고 $s_0$에 가까운 모든 $s$에서 $\gamma(s)$에서의 값이 $0$인 함수는, $\gamma(s_0)$의 어떤 근방에서 $w$와 같거나 $-w$와 같다.
   - (iii) $\gamma(s_0)$을 품는 어떤 열린집합의 모든 $x$에서 $|w(x)| = \operatorname{dist}(x, \gamma(V_0))$이다.
3. (구면) $\rho > 0$이라 하자. $\mathbb{R}^n - \{0_{\mathbb{R}^n}\}$에서 $w(x) = \lVert x \rVert - \rho$와 $-w$는 두 번 연속미분가능한 아이코날 방정식의 해이고 $\lVert x \rVert = \rho$에서 $0$이다. $\lVert x \rVert = \rho$인 점 $x$에서 안쪽으로 나간 광선 $x - rx/\rho$는 $x$가 무엇이든 $r = \rho$에서 $0_{\mathbb{R}^n}$에 닿는다.
4. (타원의 안쪽) $n = 2$, $A > B > 0$이고
   $$
   \begin{aligned}
   \gamma(\theta) &= (A\cos\theta, B\sin\theta), \\
   \ell(\theta) &= \bigl(A^2\sin^2\theta \\
   &\qquad + B^2\cos^2\theta\bigr)^{1/2}, \\
   \nu(\theta) &= -\ell(\theta)^{-1} \\
   &\qquad (B\cos\theta, A\sin\theta), \\
   X(\theta, r) &= \gamma(\theta) + r\nu(\theta)
   \end{aligned}
   $$
   라 하자. $\Gamma = \{\gamma(\theta) : \theta \in \mathbb{R}\}$는 타원 $x_1^2/A^2 + x_2^2/B^2 = 1$이고 $\nu$는 안쪽을 향하는 단위법선이다.
   - (i) $X$의 야코비 행렬식은 $\ell(\theta)(1 - \kappa(\theta)r)$이다. 여기서 $\kappa(\theta) = AB\,\ell(\theta)^{-3}$이고, $\kappa(\theta) \le A/B^2$이며 등호는 정확히 $\theta$가 $\pi$의 정수배일 때 성립한다. 따라서 이 행렬식이 $0$이 되는 양수 $r$ 가운데 가장 작은 것은 $B^2/A$이다.
   - (ii) $U = \{(\theta, r) : 0 < r < B^2/A\}$의 두 점 $(\theta, r)$, $(\theta', r')$에서 $X$의 값이 같으면 $r = r'$이고 $\theta - \theta'$은 $2\pi$의 정수배이다. $X(U)$는 타원의 안쪽 $x_1^2/A^2 + x_2^2/B^2 < 1$에 포함된 열린집합이고, $w(X(\theta, r)) = r$로 정한 $w : X(U) \to \mathbb{R}$는 두 번 연속미분가능한 아이코날 방정식의 해이며 $w(x) = \operatorname{dist}(x, \Gamma)$이다.
   - (iii) 모든 $\theta$에서 $r = B\ell(\theta)/A$이면 $X(\theta, r) = X(-\theta, r)$이다. $\theta$가 $\pi$의 정수배가 아니면 이 $r$은 $B^2/A$보다 크고, $\theta \to 0$일 때 $B^2/A$로 간다.
5. (전역 해의 불가능) $\Omega$가 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이라 하자. [[interior-and-closure|폐포]] $\overline{\Omega}$에서 연속이고 $\overline{\Omega} - \Omega$의 모든 점에서 $0$이며, $\Omega$에서 [[total-derivative|미분가능]]하고 모든 $x \in \Omega$에서 $\lVert Dw(x) \rVert = 1$인 $w : \overline{\Omega} \to \mathbb{R}$는 없다.
:::

:::english
Let $n$ be a natural number. $\mathbb{R}^n$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the Euclidean metric. For a real-valued $w$ we write $Dw(x) = (\partial_1w(x), \dots, \partial_nw(x))$. The equation
$$
\lVert Dw(x) \rVert = 1
$$
is called the **eikonal equation**. With $\Phi(x, z, p) = (\lVert p \rVert^2 - 1)/2$ it is the equation $\Phi(x, w(x), Dw(x)) = 0$ of the entry on the characteristic strips of a fully nonlinear equation, whose notions of solution, characteristic strip and initial strip are used. Its characteristic curves are called **rays**. Twice continuous differentiability and the distance $\operatorname{dist}$ from a point to a set are as in their entries.

In (1) and (2) let $n \ge 2$, let $V \subseteq \mathbb{R}^{n-1}$ be open, and let $\gamma : V \to \mathbb{R}^n$ be twice continuously differentiable with $\partial_1\gamma(s), \dots, \partial_{n-1}\gamma(s)$ linearly independent for every $s \in V$. Let $\nu : V \to \mathbb{R}^n$ be continuously differentiable with $\lVert \nu(s) \rVert = 1$ and $\langle \nu(s), \partial_i\gamma(s) \rangle = 0$ for all $s$ and $i$. Let $s_0 \in V$.

1. (Rays are straight) The characteristic strip with $\Phi = 0$ and value $(x_0, z_0, p_0)$ at $r = 0$ is
   $$
   \begin{aligned}
   &X(r) = x_0 + rp_0, \\
   &Z(r) = z_0 + r, \quad P(r) = p_0,
   \end{aligned}
   $$
   and $\lVert p_0 \rVert = 1$. For the data $\gamma$ and $f = 0$ the vectors $p$ that fit the data at $s$ are exactly $\nu(s)$ and $-\nu(s)$, and both satisfy the noncharacteristic condition.
2. (The two solutions vanishing on a hypersurface) There are an open set $W$ containing $\gamma(s_0)$, an open set $V_0 \subseteq V$ containing $s_0$ and a twice continuously differentiable solution $w$ of the eikonal equation in $W$ such that the following hold.
   - (i) If $s \in V_0$ then $\gamma(s) \in W$, $w(\gamma(s)) = 0$ and $Dw(\gamma(s)) = \nu(s)$. For $(s, r)$ close enough to $(s_0, 0)$ we have $w(\gamma(s) + r\nu(s)) = r$.
   - (ii) A function that is a twice continuously differentiable solution of the eikonal equation in some open neighbourhood of $\gamma(s_0)$ and has value $0$ at $\gamma(s)$ for every $s$ near $s_0$ agrees with $w$ or with $-w$ in some neighbourhood of $\gamma(s_0)$.
   - (iii) $|w(x)| = \operatorname{dist}(x, \gamma(V_0))$ for every $x$ in some open set containing $\gamma(s_0)$.
3. (Spheres) Let $\rho > 0$. In $\mathbb{R}^n - \{0_{\mathbb{R}^n}\}$ the functions $w(x) = \lVert x \rVert - \rho$ and $-w$ are twice continuously differentiable solutions of the eikonal equation and vanish where $\lVert x \rVert = \rho$. The inward ray $x - rx/\rho$ from a point $x$ with $\lVert x \rVert = \rho$ reaches $0_{\mathbb{R}^n}$ at $r = \rho$, whatever $x$ is.
4. (Inside an ellipse) Let $n = 2$, $A > B > 0$ and
   $$
   \begin{aligned}
   \gamma(\theta) &= (A\cos\theta, B\sin\theta), \\
   \ell(\theta) &= \bigl(A^2\sin^2\theta \\
   &\qquad + B^2\cos^2\theta\bigr)^{1/2}, \\
   \nu(\theta) &= -\ell(\theta)^{-1} \\
   &\qquad (B\cos\theta, A\sin\theta), \\
   X(\theta, r) &= \gamma(\theta) + r\nu(\theta).
   \end{aligned}
   $$
   Then $\Gamma = \{\gamma(\theta) : \theta \in \mathbb{R}\}$ is the ellipse $x_1^2/A^2 + x_2^2/B^2 = 1$ and $\nu$ is its inward unit normal.
   - (i) The Jacobian determinant of $X$ is $\ell(\theta)(1 - \kappa(\theta)r)$, where $\kappa(\theta) = AB\,\ell(\theta)^{-3}$ and $\kappa(\theta) \le A/B^2$ with equality exactly when $\theta$ is an integer multiple of $\pi$. Hence the least positive $r$ at which this determinant vanishes is $B^2/A$.
   - (ii) If $X$ takes the same value at two points $(\theta, r)$, $(\theta', r')$ of $U = \{(\theta, r) : 0 < r < B^2/A\}$, then $r = r'$ and $\theta - \theta'$ is an integer multiple of $2\pi$. The set $X(U)$ is open and contained in the inside $x_1^2/A^2 + x_2^2/B^2 < 1$ of the ellipse, and $w : X(U) \to \mathbb{R}$ given by $w(X(\theta, r)) = r$ is a twice continuously differentiable solution of the eikonal equation with $w(x) = \operatorname{dist}(x, \Gamma)$.
   - (iii) For every $\theta$, if $r = B\ell(\theta)/A$ then $X(\theta, r) = X(-\theta, r)$. If $\theta$ is not an integer multiple of $\pi$, this $r$ is greater than $B^2/A$, and it tends to $B^2/A$ as $\theta \to 0$.
5. (No global solution) Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$. There is no $w : \overline{\Omega} \to \mathbb{R}$ that is continuous on the closure $\overline{\Omega}$, equals $0$ at every point of $\overline{\Omega} - \Omega$, and is differentiable in $\Omega$ with $\lVert Dw(x) \rVert = 1$ for every $x \in \Omega$.
:::

## 직관

들판의 한 줄에서 동시에 불이 붙어 어느 방향으로나 속력 $1$로 번진다고 합시다. 점 $x$에 불이 닿는 시각 $w(x)$는 줄에서 $x$까지의 거리이고, 거리는 줄에서 곧장 멀어지는 방향으로 갈 때 가장 빨리, 꼭 $1$의 비율로 늘어납니다. 그래서 $\lVert Dw \rVert = 1$입니다. 매질이 고르지 않아 속력이 자리에 따라 다르면 오른쪽 변의 $1$이 속력의 역수인 양의 함수로 바뀌고 광선도 휩니다. 여기서는 속력이 $1$인 경우만 다룹니다.

광선은 줄에 수직으로 나가는 직선입니다. 줄이 굽은 안쪽에서는 직선끼리 만날 수 있고, 만난 뒤에는 어느 광선의 값을 읽어야 할지 정해지지 않습니다. 원에서는 모든 광선이 중심 한 점에서 한꺼번에 만납니다. 타원에서는 가장 많이 굽은 두 끝점 가까이의 광선이 먼저 만납니다. 가장 작은 곡률반지름 $B^2/A$보다 가까이에서는 겹치지 않고, 그 거리를 넘으면 만나기 시작합니다.

(5)는 이 일을 피할 길이 없다고 말합니다. 경계에서 $0$인 함수는 안쪽 어딘가에서 가장 크거나 가장 작고, 거기서 기울기가 $0$이기 때문입니다. 거리함수는 경계에서 출발한 불이 마주치는 자리에서 꺾이는데, 꺾인 함수를 어떤 뜻으로 해라고 부를지는 미분계수만으로는 정할 수 없습니다.

## 증명

:::idea
(1)–(3)은 특성띠를 적고 국소 해의 정리를 쓴다. (4)의 단사성은 타원 위의 점 $\gamma(\theta)$가 $X(\theta, r)$에서 가장 가까운 하나뿐인 점이라는 것을 직접 계산해서 얻는다. (5)는 최댓값과 최솟값을 갖는 점을 본다.
:::

:::hint
(2)의 (iii)에서 $w$의 값은 볼록한 공 안에서 두 점의 거리보다 많이 변할 수 없다.
:::

:::hint
(4)의 (ii)에서 $\lVert \gamma(\varphi) - X(\theta, r) \rVert^2 - r^2$을 전개하고 $\langle \nu(\theta), \gamma(\varphi) - \gamma(\theta) \rangle$를 계산하라.
:::

:::proof
**(1).** $\Phi_p = p$, $\Phi_x = 0_{\mathbb{R}^n}$, $\Phi_z = 0$이므로 특성계는 $X' = P$, $Z' = \lVert P \rVert^2$, $P' = 0_{\mathbb{R}^n}$이다. $\Phi = 0$이면 $\lVert P \rVert = 1$이고 해는 진술의 것이다.

자료가 $f = 0$이면 $p$가 $s$에서 맞는다는 것은 모든 $i$에서 $\langle p, \partial_i\gamma(s) \rangle = 0$이고 $\lVert p \rVert = 1$이라는 것이다. $\pm\nu(s)$는 그런 $p$이다. 벡터의 열 $\nu(s), \partial_1\gamma(s), \dots, \partial_{n-1}\gamma(s)$는 일차독립이다. 실제로 일차결합이 영벡터이면 $\nu(s)$와 내적하여 $\nu(s)$의 계수가 $0$이고, 나머지 계수도 가정에 의해 $0$이다. 그래서 $\Phi_p = \pm\nu(s)$는 비특성 조건을 만족한다([[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (a)). 거꾸로 $p$가 맞으면 $p = c\nu(s) + v$로 쓸 수 있고, 여기서 $v$는 $\partial_i\gamma(s)$들의 일차결합이다. $v = p - c\nu(s)$는 모든 $\partial_i\gamma(s)$와 직교하므로 $\langle v, v \rangle = 0$이고 $p = c\nu(s)$이다. $\lVert p \rVert = 1$이므로 $c = \pm 1$이다.

**(2).** $\Phi$와 $f = 0$, $\gamma$는 두 번 연속미분가능하고 $p_0 = \nu(s_0)$은 비특성 조건을 만족하므로 [[local-solution-by-characteristics|완전 비선형 초깃값 문제의 국소 해]]의 (1)에 의해 $(s_0, \nu(s_0))$에서의 국소 해 $w : W \to \mathbb{R}$가 있다.

(i) 그 정리의 (3)의 초기띠를 $q$라 하자. $s$가 $s_0$에 가까우면 $\nu(s)$는 $s$에서 자료에 맞고 $\nu(s_0) = p_0$에 가까우므로 특성띠 항목의 (4)에 의해 $q(s) = \nu(s)$이다. (1)에 의해 $X(s, r) = \gamma(s) + r\nu(s)$, $Z = r$, $P = \nu(s)$이고, 그 정리의 (3)에서 $(s_0, 0)$ 가까이에서 $w(X(s, r)) = r$, $Dw(X(s, r)) = \nu(s)$이다. $s_0$을 품는 열린집합 $V_0$을 이것이 $r = 0$에서 성립하도록 작게 잡는다.

(ii) $v$가 그런 함수이면 $Dv(\gamma(s_0))$은 $s_0$에서 자료에 맞으므로 (1)에 의해 $\nu(s_0)$이거나 $-\nu(s_0)$이다. $-w$는 $(s_0, -\nu(s_0))$에서의 국소 해이므로, 그 정리의 (2)에 의해 $v$는 $w$나 $-w$와 $\gamma(s_0)$의 근방에서 같다.

(iii) $\gamma(s_0)$을 중심으로 하는 [[open-ball|열린 공]] $B \subseteq W$를 잡고, $V_0$을 줄여 $\gamma(V_0) \subseteq B$이게 한다. $x \in B$이고 $s \in V_0$이면 두 점을 잇는 선분이 $B$에 들므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
|w(x)| &= |w(x) - w(\gamma(s))| \\
&\le \lVert x - \gamma(s) \rVert
\end{aligned}
$$
이다. 따라서 $|w(x)| \le \operatorname{dist}(x, \gamma(V_0))$이다. $x$가 $\gamma(s_0)$에 충분히 가까우면 $x = \gamma(s) + r\nu(s)$이고 $s \in V_0$, $w(x) = r$인 $(s, r)$가 있으므로 $|w(x)| = |r| = \lVert x - \gamma(s) \rVert \ge \operatorname{dist}(x, \gamma(V_0))$이다.

**(3).** $x \ne 0_{\mathbb{R}^n}$이면 $\partial_i\lVert x \rVert = x_i/\lVert x \rVert$이고 이것은 연속미분가능하다. 벡터 $x/\lVert x \rVert$의 노름은 $1$이다. $r = \rho$에서 $x - rx/\rho = 0_{\mathbb{R}^n}$이다.

**(4).** $\gamma'(\theta) = (-A\sin\theta, B\cos\theta)$이므로 $\lVert \gamma'(\theta) \rVert = \ell(\theta)$, $\langle \nu, \gamma' \rangle = 0$, $\lVert \nu \rVert = 1$이다. $\ell(\theta)^2 = B^2 + (A^2 - B^2)\sin^2\theta$이므로 $B \le \ell(\theta) \le A$이고, $\ell(\theta) = B$인 것은 정확히 $\sin\theta = 0$일 때이다.

(i) $\nu$를 미분하면 $\nu' = -\kappa\gamma'$이다. 첫 성분을 계산해 보이면
$$
\begin{aligned}
&-\bigl(B\ell^{-1}\cos\theta\bigr)' \\
&= B\ell^{-3}\bigl(\ell^2\sin\theta \\
&\qquad + (A^2 - B^2)\sin\theta\cos^2\theta\bigr) \\
&= A^2B\,\ell^{-3}\sin\theta \\
&= -\kappa \cdot (-A\sin\theta)
\end{aligned}
$$
이고, 둘째 성분도
$$
\begin{aligned}
&-\bigl(A\ell^{-1}\sin\theta\bigr)' \\
&= -A\ell^{-3}\bigl(\ell^2\cos\theta \\
&\qquad - (A^2 - B^2)\sin^2\theta\cos\theta\bigr) \\
&= -AB^2\,\ell^{-3}\cos\theta = -\kappa \cdot B\cos\theta
\end{aligned}
$$
이다. 따라서 $X$의 첫째 변수에 대한 편도함수는 $(1 - \kappa r)\gamma'$, 둘째는 $\nu$이고, 행렬식은 $(1 - \kappa r)\det(\gamma' \mid \nu)$이다. $\det(\gamma' \mid \nu) = \ell^{-1}(A^2\sin^2\theta + B^2\cos^2\theta) = \ell$이다. $\ell \ge B$이므로 $\kappa \le AB/B^3 = A/B^2$이고 등호는 $\ell(\theta) = B$일 때이다. 행렬식이 $0$인 것은 $r = 1/\kappa(\theta)$일 때이고, 그 최솟값이 $B^2/A$이다.

(ii) $x = X(\theta, r)$, $0 < r < B^2/A$라 하자. 실수 $\varphi$에 대하여
$$
\begin{aligned}
&\lVert \gamma(\varphi) - x \rVert^2 - r^2 \\
&= \lVert \gamma(\varphi) - \gamma(\theta) \rVert^2 \\
&\quad - 2r\langle \nu(\theta), \gamma(\varphi) - \gamma(\theta) \rangle
\end{aligned}
$$
이다. $c = 1 - \cos(\varphi - \theta)$로 두면
$$
\begin{aligned}
&\langle \nu(\theta), \gamma(\varphi) - \gamma(\theta) \rangle \\
&\quad = AB\,c/\ell(\theta) \le Ac, \\
&\lVert \gamma(\varphi) - \gamma(\theta) \rVert^2 \\
&\quad \ge B^2\bigl((\cos\varphi - \cos\theta)^2 \\
&\qquad\quad + (\sin\varphi - \sin\theta)^2\bigr) = 2B^2c
\end{aligned}
$$
이므로 위의 차는 $2(B^2 - rA)c$ 이상이다. $B^2 - rA > 0$이고 $c \ge 0$이며 $c = 0$인 것은 $\varphi - \theta$가 $2\pi$의 정수배일 때뿐이다. 곧 $\operatorname{dist}(x, \Gamma) = r$이고, $\Gamma$에서 $x$까지의 거리가 $r$인 점은 $\gamma(\theta)$ 하나이다. 이제 $X(\theta, r) = X(\theta', r')$이면 $r = \operatorname{dist}(x, \Gamma) = r'$이고 $\gamma(\theta) = \gamma(\theta')$이므로 $\theta - \theta'$은 $2\pi$의 정수배이다.

(i)에 의해 $U$의 모든 점에서 행렬식이 $0$이 아니므로 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 $X(U)$는 열린집합이고, $w$는 점마다 그 가까이에서 연속미분가능한 국소 역함수의 둘째 성분이다. $w(X(\theta, r)) = r$을 두 변수로 편미분하면 $(1 - \kappa r)\langle Dw(x), \gamma'(\theta) \rangle = 0$, $\langle Dw(x), \nu(\theta) \rangle = 1$이고, $1 - \kappa r \ne 0$이므로 $Dw(x) = \nu(\theta)$이다. 이것도 국소 역함수와 합성한 연속미분가능한 함수이므로 $w$는 두 번 연속미분가능하고 $\lVert Dw \rVert = 1$이다.

안쪽에 드는 것을 보인다. $h(x) = x_1^2/A^2 + x_2^2/B^2$이라 하자. $h(X(\theta, r))$은 $r = 0$에서 $1$이고 그 미분계수는 $-2\ell(\theta)^{-1}(B\cos^2\theta/A + A\sin^2\theta/B) < 0$이므로 작은 양수 $r$에서 $1$보다 작다. $0 < r < B^2/A$이면 $\operatorname{dist}(X(\theta, r), \Gamma) = r > 0$이라 $h(X(\theta, r)) \ne 1$이므로, [[intermediate-value-theorem|중간값 정리]]에 의해 이 구간 전체에서 $1$보다 작다.

(iii) $X(\theta, r)$의 둘째 성분은 $\sin\theta\,(B - rA/\ell(\theta))$이고 $r = B\ell(\theta)/A$에서 $0$이다. 첫째 성분 $\cos\theta\,(A - rB/\ell(\theta))$는 $\theta$의 부호를 바꾸어도 같다. 나머지는 $\ell(\theta) \ge B$의 등호 조건과 $\ell$의 연속에서 나온다.

**(5).** 그런 $w$가 있다고 하자. $\overline{\Omega}$는 닫혀 있고 유계이므로 콤팩트이고, $w$가 최댓값을 갖는 점 $c$와 최솟값을 갖는 점 $c'$이 있다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), (4)). $c \in \Omega$이거나 $c' \in \Omega$이면 그 점에서 $Dw = 0_{\mathbb{R}^n}$이므로([[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (1), (3)) 노름이 $1$이라는 것에 어긋난다. 둘 다 $\overline{\Omega} - \Omega$에 들면 최댓값과 최솟값이 모두 $0$이므로 $w = 0$이고, $\Omega$의 점에서 $Dw = 0_{\mathbb{R}^n}$이 되어 다시 어긋난다.
:::

## 예시와 반례

:::example[장축과 단축이 2 와 1 인 타원]
$A = 2$, $B = 1$이면 $B^2/A = 1/2$이고, 광선은 거리 $1/2$보다 가까이에서 겹치지 않습니다. $\theta = 0$의 점 $(2, 0)$에서 안쪽으로 $1/2$을 가면 $(3/2, 0)$이고, 여기서 야코비 행렬식이 처음 $0$이 됩니다. $\theta = \pi/2$의 점 $(0, 1)$에서 나간 광선은 $\kappa = AB/A^3 = 1/4$이므로 행렬식만 보면 거리 $4$까지 문제가 없습니다. 그러나 (iii)에 의해 거리 $B\ell/A = 1$에서 맞은편 $(0, -1)$의 광선과 원점에서 만납니다. 행렬식이 $0$이 되기 전에도 먼 광선끼리 만날 수 있습니다.
:::

:::example[구간과 공의 거리함수]
$\Omega$가 반지름 $\rho$인 열린 공이면 $w(x) = \rho - \lVert x \rVert$는 $\overline{\Omega}$에서 연속이고 경계에서 $0$이며, 중심을 뺀 모든 점에서 $\lVert Dw \rVert = 1$입니다. (5)가 막는 것은 중심 한 점뿐이지만, 그 한 점을 없앨 수는 없습니다. $n = 1$이면 $\Omega = (-\rho, \rho)$이고 $w(x) = \rho - |x|$입니다.
:::

:::counterexample[유계라는 가정을 빼면]
반공간 $\Omega = \{x \in \mathbb{R}^n : x_n > 0\}$에서 $w(x) = x_n$은 $\overline{\Omega}$에서 연속이고 경계에서 $0$이며 모든 점에서 $\lVert Dw \rVert = 1$입니다. 최댓값을 갖는 점이 없으므로 (5)의 증명이 서지 않고, 결론도 거짓입니다.
:::

## 확인 질문

:::check[구면의 바깥쪽에서는 광선이 언제 만납니까?]
만나지 않습니다. 바깥쪽 광선 $x + rx/\rho$는 중심에서 멀어지는 반직선이고, 서로 다른 점에서 나간 반직선은 겹치지 않습니다. 해 $\lVert x \rVert - \rho$는 $\lVert x \rVert > \rho$ 전체에서 두 번 연속미분가능합니다.
:::

:::check[타원에서 $A = B$이면 (4)는 어떻게 바뀝니까?]
원이고 $\ell = A$, $\kappa = 1/A$가 일정합니다. 모든 광선이 거리 $B^2/A = A$에서 중심에 모이므로 (3)과 맞습니다. 등호가 $\pi$의 정수배에서만 성립한다는 말과, 그 밖의 $\theta$에서 만나는 거리가 $B^2/A$보다 크다는 말만 거짓이 됩니다.
:::
