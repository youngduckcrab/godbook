---
title: 평면의 흐름 함수
title_en: Stream Functions in the Plane
aliases: [흐름 함수, 유선 함수, 스토크스의 흐름 함수, stream function, Stokes stream function]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "35Q30", "35J40"]
level: grad
summary: "평면에서 발산이 없는 벡터장은 함수 하나의 기울기를 직각으로 돌린 것이다. 그 함수의 등고선이 유선이고 두 값의 차가 유량이다. 나비에–스토크스 방정식을 이 함수 하나의 사계 방정식으로 바꾸고, 축대칭인 흐름의 식도 적는다."
requires: [solenoidal-spaces, incompressible-navier-stokes-equations, vorticity-equation, parallel-flow-method, poincare-lemma, star-shaped-open-set-in-rn, vector-fields-and-forms, curve-on-a-closed-interval, sobolev-space-h1-zero, square-integrable-functions-on-an-open-set, poincare-friedrichs-inequality, open-set-in-metric-space]
proof: full
sources:
  - ref: veysey-goldenfeld-simple-viscous-flows
    loc: "I.B절, 식 (8), (9), (10c) (p.11), 식 (11), (14c) (p.12)"
    checked: original
    note: "출처는 극좌표의 흐름 함수 (8), 그것이 만족하는 정상 흐름의 방정식 (9), 구면좌표의 스토크스의 흐름 함수 (11)을 적는다. 출처의 세 식이 이 항목의 (5)와 정상인 경우의 (3)이다. 멀리서의 조건 (10c), (14c)에 적힌 흐름 함수는 예시 '고른 흐름의 세 가지 표시'의 둘이다. 증명과 (1), (2), (4)는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
평면의 [[open-set-in-metric-space|열린집합]] $U \subseteq \mathbb{R}^2$와 연속미분가능한 $\psi : U \to \mathbb{R}$에 대하여
$$
\nabla^\perp\psi = (\partial_2\psi, -\partial_1\psi)
$$
로 쓴다. 벡터장 $u : U \to \mathbb{R}^2$가 $u = \nabla^\perp\psi$이면 $\psi$를 $u$의 **흐름 함수**(stream function)라 한다. [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (3)에서 쓴 것과 부호까지 같다. $u$가 연속미분가능하면 그 [[vorticity-equation|소용돌이도]] $\partial_1u_2 - \partial_2u_1$을 $\omega$로 쓴다. $\operatorname{div}$, $\operatorname{curl}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 점에 대해 별 모양은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 것이다. 다음이 성립한다.

1. (존재와 유일성) $U$가 별 모양 열린집합이고 $u : U \to \mathbb{R}^2$가 연속미분가능하다고 하자. $u$의 흐름 함수가 있는 것은 정확히 $\operatorname{div} u = 0$일 때이다. 그때 흐름 함수는 두 번 연속미분가능하고, 상수를 더하는 것을 빼면 하나뿐이며, $\operatorname{lap}\psi = -\omega$이다.
2. (유량과 유선) $U$가 별 모양이 아니어도 된다. $\psi$가 연속인 $u$의 흐름 함수이고 $\gamma : [a, b] \to U$가 연속미분가능한 [[curve-on-a-closed-interval|곡선]]이면
   $$
   \begin{aligned}
   &\int_a^b\bigl(u_1(\gamma(t))\gamma_2'(t) \\
   &\qquad - u_2(\gamma(t))\gamma_1'(t)\bigr)\,dt \\
   &\ = \psi(\gamma(b)) - \psi(\gamma(a))
   \end{aligned}
   $$
   이다. 왼쪽은 $\gamma$를 따라갈 때 왼쪽에서 오른쪽으로 지나가는 유량이다. 모든 $t$에서 $\gamma'(t) = u(\gamma(t))$이면 $\psi(\gamma(t))$는 상수이다.
3. (나비에–스토크스 방정식) $U$가 별 모양 열린집합, $I \subseteq \mathbb{R}$가 열린구간, $\nu > 0$이고 $\psi : U \times I \to \mathbb{R}$가 매끄럽다고 하자. 시각 $t$마다 $u(\cdot, t) = \nabla^\perp\psi(\cdot, t)$로 두면 $\operatorname{div} u = 0$이다. $(u, p)$가 힘이 $0$인 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]
   $$
   \begin{aligned}
   &\partial_tu + (u \cdot \nabla)u \\
   &\quad = \nu\operatorname{lap} u - \operatorname{grad} p
   \end{aligned}
   $$
   의 $U \times I$에서의 고전적 해가 되는 $p : U \times I \to \mathbb{R}$가 있는 것은 정확히 $U \times I$에서
   $$
   \begin{aligned}
   &\partial_t\operatorname{lap}\psi + \partial_2\psi\,\partial_1\operatorname{lap}\psi \\
   &\quad - \partial_1\psi\,\partial_2\operatorname{lap}\psi = \nu\operatorname{lap}\operatorname{lap}\psi
   \end{aligned}
   $$
   일 때이다. $\operatorname{lap}$과 $\operatorname{grad}$는 $x$에 대한 것이다.
4. (경계에서 멈추는 흐름) $\Omega \subset \mathbb{R}^2$가 한 점에 대해 별 모양인 유계 열린집합이라 하자. $H(\Omega)$, $V(\Omega)$, $\mathcal{V}(\Omega)$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]], $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이고, $\psi \in \mathbf{H}^1_0(\Omega)$에 대하여 $\mathsf{D}^\perp\psi = (\mathsf{D}_2\psi, -\mathsf{D}_1\psi)$로 쓴다.
   - (i) $\mathcal{V}(\Omega) = \{\nabla^\perp\psi : \psi \in C_c^\infty(\Omega)\}$이다.
   - (ii) $\psi$에 $\mathsf{D}^\perp\psi$를 대응시키는 사상은 $\mathbf{H}^1_0(\Omega)$에서 $H(\Omega)$로의 선형 전단사이다. $\lVert \mathsf{D}^\perp\psi \rVert$와 $\lVert \mathsf{D}\psi \rVert$는 같다.
   - (iii) $\mathsf{D}^\perp\psi \in V(\Omega)$이면 $\mathsf{D}_1\psi, \mathsf{D}_2\psi \in \mathbf{H}^1_0(\Omega)$이고
     $$
     \begin{aligned}
     &\lVert \mathsf{D}\mathsf{D}^\perp\psi \rVert^2 \\
     &\ = \lVert \mathsf{D}_1\mathsf{D}_1\psi + \mathsf{D}_2\mathsf{D}_2\psi \rVert^2
     \end{aligned}
     $$
     이다.
5. (극좌표와 축대칭)
   - (i) $U \subseteq \mathbb{R}^2 - \{0\}$이고 $u = \nabla^\perp\psi$라 하자. $x = r(\cos\theta, \sin\theta) \in U$에서 $\Psi(r, \theta) = \psi(x)$로 쓰면, $u$의 반지름 방향 성분 $u_r = \langle u, (\cos\theta, \sin\theta) \rangle$와 각 방향 성분 $u_\theta = \langle u, (-\sin\theta, \cos\theta) \rangle$는
     $$
     u_r = \frac{1}{r}\,\partial_\theta\Psi, \quad u_\theta = -\partial_r\Psi
     $$
     이다.
   - (ii) (스토크스의 흐름 함수) $D$가 $\{(\varrho, z) : \varrho > 0\}$의 열린 부분집합이고 $g : D \to \mathbb{R}$가 매끄럽다고 하자. $x \in \mathbb{R}^3$에 대하여 $\varrho = \sqrt{x_1^2 + x_2^2}$으로 쓰고 $(\varrho, x_3) \in D$인 $x$ 전체의 열린집합에서
     $$
     \begin{aligned}
     a(x) &= \frac{g(\varrho, x_3)}{\varrho^2}, \\
     u &= \operatorname{curl}(-x_2a, x_1a, 0)
     \end{aligned}
     $$
     로 두면 $\operatorname{div} u = 0$이다. $x_1 = r\sin\theta\cos\phi$, $x_2 = r\sin\theta\sin\phi$, $x_3 = r\cos\theta$, $r > 0$, $0 < \theta < \pi$에서 $G(r, \theta) = g(r\sin\theta, r\cos\theta)$로 쓰면 $r$, $\theta$, $\phi$가 커지는 방향의 단위벡터에 대한 $u$의 성분은
     $$
     \begin{gathered}
     u_r = \frac{\partial_\theta G}{r^2\sin\theta}, \\
     u_\theta = -\frac{\partial_rG}{r\sin\theta}, \quad u_\phi = 0
     \end{gathered}
     $$
     이다.
:::

:::english
For an open set $U \subseteq \mathbb{R}^2$ and a continuously differentiable $\psi : U \to \mathbb{R}$ write $\nabla^\perp\psi = (\partial_2\psi, -\partial_1\psi)$. If $u = \nabla^\perp\psi$, then $\psi$ is called a stream function of $u$. The vorticity of $u$ is $\omega = \partial_1u_2 - \partial_2u_1$.

1. (Existence and uniqueness) Let $U$ be a star-shaped open set and $u : U \to \mathbb{R}^2$ continuously differentiable. Then $u$ has a stream function exactly when $\operatorname{div} u = 0$. In that case $\psi$ is twice continuously differentiable, unique up to an additive constant, and $\operatorname{lap}\psi = -\omega$.
2. (Flux and streamlines) $U$ need not be star-shaped. If $\psi$ is a stream function of a continuous $u$ and $\gamma : [a, b] \to U$ is a continuously differentiable curve, then $\int_a^b(u_1(\gamma)\gamma_2' - u_2(\gamma)\gamma_1')\,dt = \psi(\gamma(b)) - \psi(\gamma(a))$. The left side is the flux crossing $\gamma$ from left to right. If $\gamma' = u(\gamma)$, then $\psi(\gamma(t))$ is constant.
3. (Navier–Stokes equations) Let $U$ be star-shaped, $I$ an open interval, $\nu > 0$, $\psi : U \times I \to \mathbb{R}$ smooth, and $u(\cdot, t) = \nabla^\perp\psi(\cdot, t)$. Then $\operatorname{div} u = 0$, and there is $p$ such that $(u, p)$ is a classical solution of $\partial_tu + (u \cdot \nabla)u = \nu\operatorname{lap} u - \operatorname{grad} p$, $\operatorname{div} u = 0$ exactly when
   $$
   \begin{aligned}
   &\partial_t\operatorname{lap}\psi + \partial_2\psi\,\partial_1\operatorname{lap}\psi \\
   &\quad - \partial_1\psi\,\partial_2\operatorname{lap}\psi = \nu\operatorname{lap}\operatorname{lap}\psi.
   \end{aligned}
   $$
4. (Flows at rest on the boundary) Let $\Omega \subset \mathbb{R}^2$ be a bounded open set that is star-shaped with respect to a point, and write $\mathsf{D}^\perp\psi = (\mathsf{D}_2\psi, -\mathsf{D}_1\psi)$ for $\psi \in \mathbf{H}^1_0(\Omega)$.
   - (i) $\mathcal{V}(\Omega) = \{\nabla^\perp\psi : \psi \in C_c^\infty(\Omega)\}$.
   - (ii) The map sending $\psi$ to $\mathsf{D}^\perp\psi$ is a linear bijection of $\mathbf{H}^1_0(\Omega)$ onto $H(\Omega)$, and $\lVert \mathsf{D}^\perp\psi \rVert = \lVert \mathsf{D}\psi \rVert$.
   - (iii) If $\mathsf{D}^\perp\psi \in V(\Omega)$, then $\mathsf{D}_1\psi, \mathsf{D}_2\psi \in \mathbf{H}^1_0(\Omega)$ and $\lVert \mathsf{D}\mathsf{D}^\perp\psi \rVert^2 = \lVert \mathsf{D}_1\mathsf{D}_1\psi + \mathsf{D}_2\mathsf{D}_2\psi \rVert^2$.
5. (Polar coordinates and axial symmetry)
   - (i) Let $U \subseteq \mathbb{R}^2 - \{0\}$, $u = \nabla^\perp\psi$ and $\Psi(r, \theta) = \psi(r\cos\theta, r\sin\theta)$. The radial and angular components of $u$ are $u_r = \frac{1}{r}\partial_\theta\Psi$ and $u_\theta = -\partial_r\Psi$.
   - (ii) (Stokes stream function) Let $D$ be an open subset of $\{(\varrho, z) : \varrho > 0\}$ and $g : D \to \mathbb{R}$ smooth. With $\varrho = \sqrt{x_1^2 + x_2^2}$ put $u = \operatorname{curl}\bigl(\varrho^{-2}g(\varrho, x_3)(-x_2, x_1, 0)\bigr)$. Then $\operatorname{div} u = 0$, and with $G(r, \theta) = g(r\sin\theta, r\cos\theta)$ the components of $u$ in spherical coordinates are $u_r = \frac{\partial_\theta G}{r^2\sin\theta}$, $u_\theta = -\frac{\partial_rG}{r\sin\theta}$, $u_\phi = 0$.
:::

## 직관

평면에서 부피가 지켜지는 흐름을 그려 봅시다. 기준점에서 어떤 점까지 줄을 긋고 그 줄을 지나가는 유량을 잽니다. 줄을 다르게 그어도 유량은 같습니다. 두 줄 사이에서 유체가 생기거나 사라지지 않기 때문입니다. 그래서 유량은 끝점만의 함수이고, 그것이 흐름 함수입니다. (2)는 이 설명을 식으로 적은 것입니다.

유체 입자가 지나가는 길을 가로지르는 유량은 없으므로 유선 위에서 $\psi$는 일정합니다. $\psi$의 등고선을 그리면 흐름의 그림이 되고, 등고선이 촘촘한 곳에서 흐름이 빠릅니다.

모르는 것이 속도의 두 성분과 압력까지 셋이던 문제가 함수 하나의 문제로 바뀝니다. 값은 치러야 합니다. (3)의 방정식은 네 번 미분한 것이 나오는 사계 방정식이고, 벽에서 멈춘다는 조건은 $\psi$와 그 법선 방향의 도함수 두 가지의 조건이 됩니다. 공간의 일반적인 흐름에는 함수 하나로 된 이런 표시가 없지만, 축을 둘레로 대칭이면 (5)의 (ii)처럼 됩니다.

## 증명

:::idea
$\operatorname{div} u = 0$은 벡터장 $(-u_2, u_1)$의 회전이 $0$이라는 말과 같다. 그래서 푸앵카레 보조정리가 $\psi$를 준다. (3)은 소용돌이도의 방정식에 $\omega = -\operatorname{lap}\psi$를 넣은 것이다.
:::

:::hint
(4)의 (i)에서 $\varphi \in \mathcal{V}(\Omega)$의 흐름 함수는 $\varphi$가 $0$인 곳에서 기울기가 $0$입니다. 별 모양의 중심에서 바깥으로 나가는 반직선을 따라 $\psi$가 어떻게 되는지 보세요.
:::

:::proof
**1의 증명.** $F = (-u_2, u_1)$로 두면 $\partial_1F_2 - \partial_2F_1 = \partial_1u_1 + \partial_2u_2 = \operatorname{div} u$이다. $u = \nabla^\perp\psi$라는 것은 $\partial_1\psi = -u_2$, $\partial_2\psi = u_1$, 곧 $\psi$가 $F$의 퍼텐셜이라는 것이다. 그러므로 [[poincare-lemma|푸앵카레 보조정리]]의 (2)에서 존재의 조건이, (1)과 (3)에서 두 번 연속미분가능하다는 것과 유일성이 나온다. $\operatorname{lap}\psi = -\partial_1u_2 + \partial_2u_1 = -\omega$이다.

**2의 증명.** $u_1 = \partial_2\psi$, $u_2 = -\partial_1\psi$를 넣으면 피적분함수는 $\partial_1\psi(\gamma)\gamma_1' + \partial_2\psi(\gamma)\gamma_2' = \frac{d}{dt}\psi(\gamma(t))$이다. $(\gamma_2', -\gamma_1')$은 $\gamma'$을 오른쪽으로 직각 돌린 벡터이므로 부호의 뜻이 나온다. $\gamma' = u(\gamma)$이면 피적분함수가 $u_1u_2 - u_2u_1 = 0$이다.

**3의 증명.** $\operatorname{div} u = \partial_1\partial_2\psi - \partial_2\partial_1\psi = 0$이다. (1)의 계산에서처럼 $u$의 소용돌이도는 $\omega = -\operatorname{lap}\psi$이다. $u \cdot \nabla\omega = \partial_2\psi\,\partial_1\omega - \partial_1\psi\,\partial_2\omega$이므로, 진술의 둘째 방정식에 $-1$을 곱한 것은
$$
\partial_t\omega + u \cdot \nabla\omega = \nu\operatorname{lap}\omega
$$
이다. $(u, p)$가 고전적 해이면 [[vorticity-equation|소용돌이도 방정식]]의 (1)에 의해 이 식이 성립한다. 거꾸로 이 식이 성립하면 $U$가 별 모양이므로 같은 항목의 (4)에 의해 그런 $p$가 있다.

**4의 증명.** $\Omega$가 점 $c$에 대해 별 모양이라 하자.

(i) $\psi \in C_c^\infty(\Omega)$이면 $\nabla^\perp\psi \in \mathcal{V}(\Omega)$이다. $\varphi \in \mathcal{V}(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하고 $0$으로 늘인다. (1)을 $U = \mathbb{R}^2$에 쓰면 $\varphi = \nabla^\perp\psi$인 매끄러운 $\psi$가 있다.
$$
\begin{aligned}
K^* = \{&c + s(k - c) : \\
&k \in K \cup \{c\},\ 0 \le s \le 1\}
\end{aligned}
$$
는 콤팩트이고 $K \subseteq K^* \subseteq \Omega$이다. $x \notin K^*$이면 $s \ge 1$일 때 $x_s = c + s(x - c) \notin K^*$이다. $x_s = c + s'(k - c)$이고 $0 \le s' \le 1$이면 $x = c + (s'/s)(k - c) \in K^*$이기 때문이다. 그러므로 반직선 $\{x_s : s \ge 1\}$ 위에서 $\operatorname{grad}\psi = 0$이고 $\psi$는 상수이다. $K^* \subseteq B(c, L)$이 되게 $L$을 잡으면 $\{y : |y - c| \ge L\}$의 두 점은 그 안의 원호와 반지름 방향의 선분으로 이어지고 거기서 $\operatorname{grad}\psi = 0$이므로 $\psi$는 이 집합에서 한 상수 $A$이다. 반직선은 이 집합에 이르므로 $K^*$ 밖에서 $\psi = A$이다. $\psi - A$를 $\Omega$로 제한한 것은 $C_c^\infty(\Omega)$의 원소이고 흐름 함수이다.

(ii) $\lVert \mathsf{D}^\perp\psi \rVert^2 = \lVert \mathsf{D}_2\psi \rVert^2 + \lVert \mathsf{D}_1\psi \rVert^2$이다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\mathbf{H}^1_0(\Omega)$는 노름 $\lVert \mathsf{D}\psi \rVert$로도 힐베르트 공간이므로 이 사상은 단사이고 상은 $\mathbf{L}^2(\Omega)^2$의 닫힌 부분공간이다. (i)에 의해 상은 $\mathcal{V}(\Omega)$가 주는 원소를 모두 포함하므로 $H(\Omega)$를 포함한다. 거꾸로 $C_c^\infty(\Omega)$의 원소가 주는 원소는 $\mathbf{H}^1_0(\Omega)$에서 조밀하고 $H(\Omega)$로 가므로 상은 $H(\Omega)$에 포함된다.

(iii) $u = \mathsf{D}^\perp\psi \in V(\Omega) \subseteq \mathbf{H}^1_0(\Omega)^2$이면 $\mathsf{D}_2\psi = u_1$, $\mathsf{D}_1\psi = -u_2$이다. 발산이 없는 벡터장의 공간 항목의 (5)에 의해 $\lVert \mathsf{D}u \rVert = \lVert \mathsf{D}_1u_2 - \mathsf{D}_2u_1 \rVert$이고, 오른쪽은 $\lVert \mathsf{D}_1\mathsf{D}_1\psi + \mathsf{D}_2\mathsf{D}_2\psi \rVert$이다.

**5의 증명.** (i) 연쇄법칙에서
$$
\begin{aligned}
\partial_\theta\Psi &= r(-\sin\theta\,\partial_1\psi + \cos\theta\,\partial_2\psi) \\
&= r(\sin\theta\,u_2 + \cos\theta\,u_1) = ru_r, \\
\partial_r\Psi &= \cos\theta\,\partial_1\psi + \sin\theta\,\partial_2\psi \\
&= -\cos\theta\,u_2 + \sin\theta\,u_1 = -u_\theta
\end{aligned}
$$
이다.

(ii) $\varrho > 0$에서 $a$는 매끄러우므로 컬의 발산은 $0$이다. $a$를 $(\varrho, z)$의 함수 $g/\varrho^2$으로도 보고, $\partial_\varrho$, $\partial_z$를 $(\varrho, z)$에 대한 편미분이라 하면 $\partial_i\varrho = x_i/\varrho$($i = 1, 2$)이므로
$$
\begin{aligned}
u_1 &= -x_1\,\partial_za, \qquad u_2 = -x_2\,\partial_za, \\
u_3 &= 2a + \varrho\,\partial_\varrho a = \frac{\partial_\varrho g}{\varrho}
\end{aligned}
$$
이다. 그러므로 $(\cos\phi, \sin\phi, 0)$ 방향의 성분은 $u_\varrho = -\varrho^{-1}\partial_zg$이고 $(-\sin\phi, \cos\phi, 0)$ 방향의 성분 $u_\phi$는 $0$이다. $\varrho = r\sin\theta$이고
$$
\begin{aligned}
\partial_rG &= \sin\theta\,\partial_\varrho g + \cos\theta\,\partial_zg, \\
\partial_\theta G &= r(\cos\theta\,\partial_\varrho g - \sin\theta\,\partial_zg)
\end{aligned}
$$
이므로
$$
\begin{aligned}
u_r &= \sin\theta\,u_\varrho + \cos\theta\,u_3 \\
&= \frac{\cos\theta\,\partial_\varrho g - \sin\theta\,\partial_zg}{\varrho} \\
&= \frac{\partial_\theta G}{r^2\sin\theta}, \\
u_\theta &= \cos\theta\,u_\varrho - \sin\theta\,u_3 \\
&= -\frac{\cos\theta\,\partial_zg + \sin\theta\,\partial_\varrho g}{\varrho} \\
&= -\frac{\partial_rG}{r\sin\theta}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[벽에 부딪혀 갈라지는 흐름]
$\psi = x_1x_2$이면 $u = (x_1, -x_2)$입니다. 유선은 쌍곡선 $x_1x_2 = c$이고, 위에서 내려온 흐름이 $x_2 = 0$에서 양쪽으로 갈라집니다. $\operatorname{lap}\psi = 0$이므로 (3)의 방정식을 만족하고, 압력은 $p = -\frac12|x|^2$에 상수를 더한 것입니다. 벽 $x_2 = 0$을 뚫지는 않지만 벽에서 미끄러집니다.
:::

:::example[고른 흐름의 세 가지 표시]
평면에서 오른쪽으로 속력 $1$인 흐름 $(1, 0)$의 흐름 함수는 $x_2 = r\sin\theta$입니다. (5)의 (i)에서 $u_r = \cos\theta$, $u_\theta = -\sin\theta$가 나옵니다. 공간에서 셋째 축 방향으로 속력 $1$인 흐름의 스토크스의 흐름 함수는 $g = \frac12\varrho^2$, 곧 $G = \frac12r^2\sin^2\theta$이고 (5)의 (ii)에서 역시 $u_r = \cos\theta$, $u_\theta = -\sin\theta$입니다. 두 흐름 함수의 꼴은 다르지만 모두 멀리서 고르게 흐르는 유체를 적을 때 씁니다.
:::

:::counterexample[가운데에서 솟아나는 흐름에는 흐름 함수가 없다]
$U = \mathbb{R}^2 - \{0\}$에서 $u(x) = x/|x|^2$은 $\operatorname{div} u = 0$입니다. 단위원을 한 바퀴 도는 곡선에서 (2)의 왼쪽은 $2\pi$인데, 흐름 함수가 있다면 시작점과 끝점이 같으므로 $0$이어야 합니다. 그래서 흐름 함수가 없습니다. $U$는 별 모양이 아니고, 구멍에서 유체가 나오고 있습니다. $U$에서 반직선 하나를 빼면 별 모양이 되고, 각 $\theta$가 그곳의 흐름 함수입니다.
:::

:::counterexample[압력이 있는 방정식과 회전을 취한 방정식은 구멍이 있으면 같지 않다]
$U = \mathbb{R}^2 - \{0\}$, $I = \mathbb{R}$이고 $u(x, t) = t\,|x|^{-2}(-x_2, x_1)$이라 합니다. 흐름 함수는 $\psi = -t\ln|x|$이고 $\operatorname{lap}\psi = 0$이므로 (3)의 둘째 방정식이 성립합니다. 그러나 $(u \cdot \nabla)u$는 기울기이고 $\operatorname{lap} u = 0$이므로 첫째 방정식이 성립하려면 $\partial_tu = |x|^{-2}(-x_2, x_1)$이 어떤 함수의 기울기여야 합니다. 이 벡터장을 단위원을 따라 적분하면 $2\pi$이므로 그럴 수 없습니다. (3)에서 별 모양이라는 가정이 필요한 까닭입니다.
:::

## 확인 질문

:::check[벽에서 멈춘 흐름의 흐름 함수는 벽에서 어떤 조건을 만족하는가?]
벽에서 $u = 0$이면 $\psi$의 두 편도함수가 모두 $0$입니다. 벽을 따라 $\psi$가 상수이고, 벽에 수직인 방향의 도함수도 $0$입니다. 벽을 뚫지 않는다는 조건만 있으면 앞의 것만 남습니다. 그래서 (4)에서 $H(\Omega)$는 $\psi$가 벽에서 $0$이라는 것만, $V(\Omega)$는 $\mathsf{D}_1\psi$, $\mathsf{D}_2\psi$도 벽에서 $0$이라는 것까지 요구합니다.
:::

:::check[ψ 에 시각만의 함수를 더하면 (3)의 방정식은 어떻게 되는가?]
바뀌지 않습니다. 방정식에는 $\psi$의 $x$에 대한 도함수만 나오고, $u$도 그대로입니다. 흐름 함수의 상수는 시각마다 마음대로 정할 수 있습니다.
:::
