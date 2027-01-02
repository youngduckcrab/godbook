---
title: 비선형항이 사라지는 흐름 찾기
title_en: Finding Flows Whose Nonlinear Term Disappears
aliases: [평행류의 방법, 정확해의 방법, 한 방향 흐름, 원형 흐름, 흐름 함수의 고유함수, 일반화된 벨트라미 흐름, parallel flow method, unidirectional flow, exact solutions of the Navier–Stokes equations, circular flow, generalized Beltrami flow]
kind: method
field: partial-differential-equations
msc: ["35Q30", "35C05", "76D05"]
level: grad
summary: 대류항이 0 이거나 기울기가 되는 모양의 흐름을 골라 나비에–스토크스 방정식을 열방정식이나 푸아송 방정식으로 바꾸는 방법이다. 관과 나란한 판, 원을 그리며 도는 흐름, 흐름 함수가 라플라시안의 고유함수인 흐름에 쓴다. 얻은 해의 유일성과 안정성은 이 방법이 말해 주지 않는다.
requires: [incompressible-navier-stokes-equations, symmetry-of-mixed-partial-derivatives, zero-derivative-on-connected-open-set, connected-space, fundamental-theorem-of-calculus-second-form, cosine-and-sine, exponential-function, standard-basis, interval, classical-uniqueness-for-navier-stokes]
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§11, 두 평면 사이의 흐름 (pp.46–47)과 갑자기 움직이는 평면 (pp.47–48)"
    checked: original
    note: "출처는 평면 사이의 흐름과 움직이는 평면 위의 흐름에서 속도가 한 방향이고 수직인 좌표에만 따른다고 두어 방정식을 줄인다. 이 항목의 (1)의 특별한 경우이다. 일반의 단면, 원형 흐름, 고유함수의 경우와 증명은 이 사이트에서 썼다."
  - ref: bazant-unidirectional-flows
    loc: "I절, 식 (1) (p.1); II.A절 (p.3), V.F절 (p.13)"
    checked: original
    note: "출처는 관을 지나는 정상 흐름을 단면 위의 푸아송 방정식으로 적고, 벽이 움직이는 경우는 경계값으로 넣는다. 이 항목의 (1)에서 시각에 따르지 않는 경우이다. 마찰이 없는 겉면에서는 법선 방향의 미분이 0 이라는 조건을 강과 빙하의 모형으로 들고, V.F절에서 홈을 따라 흘러내리는 흐름에 쓴다. 예시 '비탈을 따라 흐르는 얇은 물의 층'의 겉면의 조건과 같다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "3.2절, (i), (ii) (pp.19–20)"
    checked: original
    note: "출처는 원판에서 속도가 V(t)e_φ 꼴이고 V 가 방사대칭인 흐름과, 곧은 통로의 평행한 흐름을 대칭인 흐름의 보기로 든다. 앞의 것에서는 방정식이 열방정식으로 줄어든다고 계산 없이 적는다. 이 항목의 (2)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
나비에–스토크스 방정식과 고전적 해, $\nu > 0$, $(u \cdot \nabla)u$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]], $I$는 점을 둘 이상 가진 [[interval|구간]]이다. 이 항목에서 힘은 $0$이다. 힘이 기울기이면 그 항목의 (6)으로 압력에 넣는다.

**쓸 수 있는 때.** 대류항 $(u \cdot \nabla)u$가 $0$이거나 기울기가 되는 모양의 흐름을 기대할 수 있을 때이다.

- 영역이 한 방향으로 곧고 단면이 변하지 않는다. 관, 나란한 두 판 사이, 평평한 벽 위가 그렇다.
- 영역과 자료가 한 점 둘레의 회전으로 변하지 않는다. 도는 두 원통 사이, 평면의 소용돌이가 그렇다.
- 2차원 흐름이 라플라시안의 고유함수 하나로 적힌다.

**절차.**

- (단계 1) 대칭을 보고 속도의 방향과, 속도가 따르는 변수를 짐작하여 모르는 함수 하나를 둔다.
- (단계 2) $\operatorname{div} u = 0$을 확인한다.
- (단계 3) $(u \cdot \nabla)u$를 계산하여 $0$인지 기울기인지 본다.
- (단계 4) 기울기인 부분을 압력에 넣고, 압력이 영역 전체에서 한 값을 갖는지 본다.
- (단계 5) 남은 선형 방정식을 푼다. 시각에 따르면 열방정식, 정상이면 푸아송 방정식의 방법을 쓴다.
- (단계 6) 벽의 조건을 확인하고, 유량이나 에너지가 문제의 뜻에 맞는지 본다.

**안 되는 때.** 단면이 흐름의 방향으로 변하면 (1)의 모양은 대개 $\operatorname{div} u = 0$이나 벽의 조건과 어긋난다. 처음 속도가 이 모양이 아니면 쓸 수 없다. 이 방법은 해를 하나 찾아 줄 뿐이다. 그것이 하나뿐인지는 유일성 정리로 따로 따지고, 실제로 나타날 만큼 안정한지는 이 방법으로 알 수 없다.

다음이 성립한다.

1. (**한 방향 흐름**) $n \ge 2$이고 $k \in \{1, \dots, n\}$이라 하자. $x \in \mathbb{R}^n$에서 $x_k$를 뺀 나머지 좌표를 차례로 적은 것을 $x' \in \mathbb{R}^{n-1}$이라 한다. $D \subseteq \mathbb{R}^{n-1}$은 공집합이 아닌 연결 열린집합이고 $\Omega = \{x \in \mathbb{R}^n : x' \in D\}$이다. $w : D \times I \to \mathbb{R}$는 연속이고 $x'$에 대한 이계까지의 편도함수와 $\partial_tw$가 있고 연속이라 하자. $u(x, t) = w(x', t)e_k$이면 $\operatorname{div} u = 0$이고 $(u \cdot \nabla)u = 0$이다. $(u, p)$가 $\Omega \times I$에서 고전적 해인 것은 정확히 연속함수 $G : I \to \mathbb{R}$와 함수 $c : I \to \mathbb{R}$가 있어
   $$
   \begin{aligned}
   \partial_tw &= G(t) + \nu\operatorname{lap} w, \\
   p(x, t) &= -G(t)x_k + c(t)
   \end{aligned}
   $$
   일 때이다. $\operatorname{lap} w$는 $x'$에 대한 라플라시안이다.
2. (**원형 흐름**) $0 \le r_1 < r_2 \le \infty$이고 $\Omega = \{x \in \mathbb{R}^2 : r_1 < |x| < r_2\}$라 하자. $r = |x|$로 쓴다. $v : (r_1, r_2) \times I \to \mathbb{R}$는 연속이고 $\partial_rv$, $\partial_r\partial_rv$, $\partial_tv$가 있고 연속이라 하자. $u(x, t) = v(r, t)\,(-x_2, x_1)/r$이면 $\operatorname{div} u = 0$이고
   $$
   (u \cdot \nabla)u = -\frac{v^2}{r}\cdot\frac{x}{r}
   $$
   이다. $(u, p)$가 $\Omega \times I$에서 고전적 해인 것은 정확히
   $$
   \partial_tv = \nu\Bigl(\partial_r\partial_rv + \frac{1}{r}\partial_rv - \frac{v}{r^2}\Bigr)
   $$
   이고, $r_0 \in (r_1, r_2)$를 하나 정할 때 함수 $c : I \to \mathbb{R}$가 있어
   $$
   p(x, t) = \int_{r_0}^{r} \frac{v(s, t)^2}{s}\,ds + c(t)
   $$
   일 때이다.
3. (**흐름 함수**) $\Omega \subseteq \mathbb{R}^2$이 열린집합이고 $\psi : \Omega \to \mathbb{R}$가 세 번 연속미분가능하다고 하자. $u = (\partial_2\psi, -\partial_1\psi)$이면 $\operatorname{div} u = 0$이고 $\partial_1u_2 - \partial_2u_1 = -\operatorname{lap} \psi$이다. $\psi$를 $u$의 흐름 함수(stream function)라 한다.
   - (i) $\psi$의 값을 모두 포함하는 열린구간에서 연속인 $F$와 $\Phi' = F$인 $\Phi$가 있어 $\operatorname{lap} \psi = F(\psi)$이면
     $$
     \begin{aligned}
     &(u \cdot \nabla)u \\
     &\ = \operatorname{grad}\bigl(\tfrac12|u|^2 - \Phi(\psi)\bigr)
     \end{aligned}
     $$
     이다. 따라서 $p = \Phi(\psi) - \tfrac12|u|^2$이면 $(u, p)$는 오일러 방정식의 정상해이다.
   - (ii) 실수 $\kappa$가 있어 $\operatorname{lap} \psi = -\kappa\psi$이면
     $$
     \begin{aligned}
     &U(x, t) = e^{-\nu\kappa t}u(x), \\
     &P(x, t) \\
     &\ = -\tfrac12e^{-2\nu\kappa t} \\
     &\qquad \cdot \bigl(|u(x)|^2 + \kappa\psi(x)^2\bigr)
     \end{aligned}
     $$
     는 $\Omega \times \mathbb{R}$에서 나비에–스토크스 방정식의 고전적 해이다.
:::

:::english
The Navier–Stokes equations, classical solutions, $\nu > 0$ and $(u \cdot \nabla)u$ are those of the entry on the incompressible Navier–Stokes equations. The standard basis is $e_1, \dots, e_n$, and $I$ is an interval with more than one point. In this entry there is no force. A force that is a gradient is absorbed into the pressure by (6) of that entry.

**When to use it.** When one can expect a flow of a shape for which the convective term $(u \cdot \nabla)u$ is $0$ or a gradient.

- The domain is straight in one direction with an unchanging cross-section, as for pipes, the gap between parallel plates, or the region above a flat wall.
- The domain and the data do not change under rotations about a point, as between rotating cylinders or for a vortex in the plane.
- A two-dimensional flow is given by a single eigenfunction of the Laplacian.

**Procedure.**

- (Step 1) Use the symmetry to guess the direction of the velocity and the variables it depends on, leaving one unknown function.
- (Step 2) Check $\operatorname{div} u = 0$.
- (Step 3) Compute $(u \cdot \nabla)u$ and see whether it is $0$ or a gradient.
- (Step 4) Put the gradient part into the pressure, and check that the pressure is single-valued on the whole domain.
- (Step 5) Solve the remaining linear equation, by the methods for the heat equation if it depends on time and by those for the Poisson equation if it is steady.
- (Step 6) Check the wall conditions, and whether the flow rate or the energy fits the meaning of the problem.

**When it fails.** If the cross-section changes along the flow, the shape in (1) usually conflicts with $\operatorname{div} u = 0$ or with the wall condition. It cannot be used if the initial velocity does not have this shape. The method only finds one solution. Whether it is the only one has to be settled by a uniqueness theorem, and the method does not tell whether the flow is stable enough to be seen.

The following hold.

1. (Flow in one direction) Let $n \ge 2$ and $k \in \{1, \dots, n\}$. For $x \in \mathbb{R}^n$ let $x' \in \mathbb{R}^{n-1}$ consist of the coordinates other than $x_k$, in order. Let $D \subseteq \mathbb{R}^{n-1}$ be a nonempty connected open set and $\Omega = \{x \in \mathbb{R}^n : x' \in D\}$. Let $w : D \times I \to \mathbb{R}$ be continuous with continuous partial derivatives in $x'$ up to order two and continuous $\partial_tw$. If $u(x, t) = w(x', t)e_k$, then $\operatorname{div} u = 0$ and $(u \cdot \nabla)u = 0$. The pair $(u, p)$ is a classical solution on $\Omega \times I$ exactly when there are a continuous $G : I \to \mathbb{R}$ and a function $c : I \to \mathbb{R}$ with $\partial_tw = G(t) + \nu\operatorname{lap} w$ and $p(x, t) = -G(t)x_k + c(t)$. Here $\operatorname{lap} w$ is the Laplacian in $x'$.
2. (Circular flow) Let $0 \le r_1 < r_2 \le \infty$ and $\Omega = \{x \in \mathbb{R}^2 : r_1 < |x| < r_2\}$, and write $r = |x|$. Let $v : (r_1, r_2) \times I \to \mathbb{R}$ be continuous with continuous $\partial_rv$, $\partial_r\partial_rv$, $\partial_tv$. If $u(x, t) = v(r, t)\,(-x_2, x_1)/r$, then $\operatorname{div} u = 0$ and $(u \cdot \nabla)u = -\frac{v^2}{r}\cdot\frac{x}{r}$. The pair $(u, p)$ is a classical solution on $\Omega \times I$ exactly when $\partial_tv = \nu\bigl(\partial_r\partial_rv + \frac{1}{r}\partial_rv - \frac{v}{r^2}\bigr)$ and, for a fixed $r_0 \in (r_1, r_2)$, there is a function $c : I \to \mathbb{R}$ with $p(x, t) = \int_{r_0}^{r} \frac{v(s, t)^2}{s}\,ds + c(t)$.
3. (Stream functions) Let $\Omega \subseteq \mathbb{R}^2$ be open and let $\psi : \Omega \to \mathbb{R}$ be three times continuously differentiable. If $u = (\partial_2\psi, -\partial_1\psi)$, then $\operatorname{div} u = 0$ and $\partial_1u_2 - \partial_2u_1 = -\operatorname{lap} \psi$. We call $\psi$ a stream function of $u$.
   - (i) If there are a continuous $F$ on an open interval containing all values of $\psi$ and a $\Phi$ with $\Phi' = F$ such that $\operatorname{lap} \psi = F(\psi)$, then $(u \cdot \nabla)u = \operatorname{grad}\bigl(\tfrac12|u|^2 - \Phi(\psi)\bigr)$. Hence $(u, p)$ with $p = \Phi(\psi) - \tfrac12|u|^2$ is a steady solution of the Euler equations.
   - (ii) If there is a real number $\kappa$ with $\operatorname{lap} \psi = -\kappa\psi$, then $U(x, t) = e^{-\nu\kappa t}u(x)$ and $P(x, t) = -\tfrac12e^{-2\nu\kappa t}\bigl(|u(x)|^2 + \kappa\psi(x)^2\bigr)$ form a classical solution of the Navier–Stokes equations on $\Omega \times \mathbb{R}$.
:::

## 직관

나비에–스토크스 방정식을 풀기 어려운 까닭은 대류항이고, 손으로 풀 수 있는 해의 대부분은 대류항이 일을 하지 않는 해입니다. 일을 하지 않는 방식은 둘입니다. 하나는 아예 $0$인 것입니다. 관 속의 흐름에서는 속도가 흐르는 방향으로 변하지 않으므로, 입자는 평생 같은 속도로 움직입니다. 다른 하나는 기울기인 것입니다. 원을 도는 입자에는 구심 가속도가 있지만, 그것은 바깥쪽이 높은 압력이 만들어 줍니다.

어느 쪽이든 남는 것은 선형 방정식입니다. 그래서 이 방법의 마지막 단계는 이미 배운 열방정식과 푸아송 방정식의 문제입니다. 비선형 방정식의 해를 찾으면서도 비선형 방정식을 푸는 방법은 쓰지 않는 셈입니다.

단계 4의 "한 값"에 주의해야 합니다. 구멍이 있는 영역에서 편도함수만 맞추면, 한 바퀴 돌았을 때 값이 달라지는 압력이 나올 수 있습니다. 그런 것은 압력이 아닙니다. (2)에서 시간 미분의 식에 상수를 더할 수 없는 까닭이 이것입니다.

이 방법으로 찾은 흐름이 언제나 눈에 보이는 것은 아닙니다. 수도꼭지를 세게 틀면 관 속의 물은 어지럽게 흐릅니다. 나란한 흐름도 여전히 방정식의 해이지만, 작은 흔들림이 자라나 그 흐름에서 벗어납니다.

## 왜 올바른가

**(1) 한 방향 흐름.** $w$는 $x_k$에 따르지 않으므로 $\operatorname{div} u = \partial_kw = 0$이고 $(u \cdot \nabla)u = w\,\partial_ku = 0$입니다. $\operatorname{lap} u = (\operatorname{lap} w)e_k$입니다. 그러므로 운동 방정식은 $j \ne k$에서 $\partial_jp = 0$이고
$$
\partial_kp = \nu\operatorname{lap} w - \partial_tw
$$
라는 것과 같습니다. $(u, p)$가 해라고 합시다. $t$와 $x_k$를 고정하면 $p$는 $x' \in D$의 함수로서 편도함수가 모두 $0$이고 $D$는 [[connected-space|연결]]이므로, [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $p$는 $x_k$와 $t$만의 함수입니다. 그래서 $\partial_kp$도 $x'$에 따르지 않습니다. 그런데 위 식의 오른쪽은 $x_k$에 따르지 않으므로, $\partial_kp$는 $t$만의 함수이고 이것을 $-G(t)$로 씁니다. $G$는 연속입니다. $x_k$에 대하여 적분하면 $p = -G(t)x_k + c(t)$입니다. 거꾸로 두 식이 성립하면 운동 방정식이 모두 성립합니다.

**(2) 원형 흐름.** $\theta(x) = (-x_2, x_1)/r$로 쓰면 $u = v\,\theta$입니다. $v$는 $r$만의 함수이고 $\langle \operatorname{grad} r, \theta \rangle = 0$이며 $\operatorname{div} \theta = 0$이므로 $\operatorname{div} u = 0$입니다. $(\theta \cdot \nabla)\theta = -x/r^2$을 계산으로 확인할 수 있습니다. $\theta$의 방향으로는 $v$가 변하지 않으므로 $(u \cdot \nabla)u = v^2(\theta \cdot \nabla)\theta = -v^2x/r^2$입니다. 또 $\operatorname{lap} \theta = -\theta/r^2$이고 $\operatorname{grad} v = \partial_rv\,x/r$의 방향으로 $\theta$는 변하지 않으므로
$$
\begin{aligned}
&\operatorname{lap} u \\
&\ = \Bigl(\partial_r\partial_rv + \frac{1}{r}\partial_rv - \frac{v}{r^2}\Bigr)\theta
\end{aligned}
$$
입니다. $h(r, t) = \nu(\partial_r\partial_rv + \partial_rv/r - v/r^2) - \partial_tv$로 쓰면 운동 방정식은
$$
\operatorname{grad} p = \frac{v^2}{r}\cdot\frac{x}{r} + h\,\theta
$$
입니다. $(u, p)$가 해라고 합시다. $r$을 고정하고 $\vartheta$에서의 값이 $p(r\cos\vartheta, r\sin\vartheta, t)$인 함수를 생각하면 그 미분계수는 $r\langle \operatorname{grad} p, \theta \rangle = r\,h(r, t)$이고, $\vartheta$에 따르지 않습니다. 이 함수는 주기가 $2\pi$이므로 $2\pi r\,h(r, t) = 0$, 곧 $h = 0$입니다. 이것이 $v$의 방정식입니다. 따라서 $p$는 원 위에서 상수이고, 반지름의 방향으로 미분한 것이 $v^2/r$이므로 적힌 식이 됩니다. 거꾸로 두 식이 성립하면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\operatorname{grad} p = (v^2/r)\,x/r$이고 운동 방정식이 성립합니다.

**(3) 흐름 함수.** [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\operatorname{div} u = \partial_1\partial_2\psi - \partial_2\partial_1\psi = 0$이고, $\omega = \partial_1u_2 - \partial_2u_1 = -\operatorname{lap} \psi$입니다. 나비에–스토크스 방정식 항목의 (3)의 (ii)에 의해
$$
\begin{aligned}
&(u \cdot \nabla)u \\
&\ = \operatorname{grad}\tfrac12|u|^2 + \omega\,(-u_2, u_1) \\
&\ = \operatorname{grad}\tfrac12|u|^2 - \operatorname{lap} \psi\,\operatorname{grad} \psi
\end{aligned}
$$
입니다. $\operatorname{lap} \psi = F(\psi)$이면 마지막 항은 $F(\psi)\operatorname{grad} \psi = \operatorname{grad} \Phi(\psi)$입니다. 이것이 (i)입니다.

(ii)에서는 $F(s) = -\kappa s$, $\Phi(s) = -\tfrac12\kappa s^2$이므로 $(u \cdot \nabla)u = \operatorname{grad}\tfrac12(|u|^2 + \kappa\psi^2)$입니다. 혼합 편도함수의 대칭으로 $\operatorname{lap} \partial_j\psi = \partial_j\operatorname{lap} \psi = -\kappa\,\partial_j\psi$이므로 $\operatorname{lap} u = -\kappa u$입니다. 그러면 $\partial_tU = -\nu\kappa U = \nu\operatorname{lap} U$이고 $(U \cdot \nabla)U = e^{-2\nu\kappa t}(u \cdot \nabla)u = -\operatorname{grad} P$입니다.

## 예시와 반례

:::example[비탈을 따라 흐르는 얇은 물의 층]
기울기가 $\alpha$인 평평한 비탈 위에 두께 $h$인 물의 층이 고르게 흘러내립니다. 비탈을 따라 내려가는 방향을 $x_1$, 비탈에서 수직으로 멀어지는 방향을 $x_2$로 잡습니다. 바닥 $x_2 = 0$에서는 점착 조건이고, 공기와 만나는 겉면 $x_2 = h$에서는 마찰이 없다고 둡니다.

(단계 1) $u = (w(x_2), 0)$으로 둡니다. (단계 2, 3) (1)에 의해 발산도 대류항도 $0$입니다. (단계 4) 중력은 $g_0(\sin\alpha, -\cos\alpha)$이고 이것은 $\Phi = g_0(x_1\sin\alpha - x_2\cos\alpha)$의 기울기입니다. 압력이 겉면에서 공기의 압력 $p_0$과 같으려면 $p = p_0 + g_0(h - x_2)\cos\alpha$입니다. 힘을 뺀 압력 $p - \Phi$는 $-g_0x_1\sin\alpha$에 상수를 더한 것이므로 $G = g_0\sin\alpha$입니다. (단계 5) $\nu w'' = -G$, $w(0) = 0$, $w'(h) = 0$을 풀면
$$
w(x_2) = \frac{g_0\sin\alpha}{\nu}\Bigl(hx_2 - \frac{x_2^2}{2}\Bigr)
$$
입니다. (단계 6) 폭 $1$마다 흐르는 양은 $\int_0^h w = g_0h^3\sin\alpha/(3\nu)$입니다. 두께가 두 배면 여덟 배가 흐릅니다.

물의 층이 두꺼우면 이 답은 실제와 맞지 않습니다. 겉면에 물결이 생기기 때문입니다. 겉면이 평평하다는 것이 단계 1의 짐작이었습니다.
:::

:::example[바둑판 모양의 소용돌이]
$\psi(x) = \cos x_1 + \cos x_2$는 $\operatorname{lap} \psi = -\psi$이므로 (3)의 (ii)에서 $\kappa = 1$입니다. $u = (-\sin x_2, \sin x_1)$이고
$$
\begin{aligned}
&|u|^2 + \psi^2 \\
&\ = 2 + 2\cos x_1\cos x_2
\end{aligned}
$$
이므로 $U = e^{-\nu t}(-\sin x_2, \sin x_1)$, $P = -e^{-2\nu t}(1 + \cos x_1\cos x_2)$가 해입니다. 압력에서 시각만의 함수는 빼도 됩니다. 평면 전체의 해이고 모든 좌표에 대하여 주기가 $2\pi$이므로, [[classical-uniqueness-for-navier-stokes|고전적 해의 유일성]]의 (4)에 의해 같은 처음 속도의 주기해는 이것뿐입니다.
:::

:::counterexample[고윳값이 다른 두 고유함수의 합]
$\psi(x) = \sin x_1 + \sin 2x_2$는 고윳값이 $1$인 것과 $4$인 것의 합입니다. 대류항에서 기울기가 아닌 부분은 $\omega\operatorname{grad} \psi$이고 $\omega = \sin x_1 + 4\sin 2x_2$입니다. 그 회전은
$$
\begin{aligned}
&\partial_1\omega\,\partial_2\psi - \partial_2\omega\,\partial_1\psi \\
&\ = 2\cos x_1\cos 2x_2 \\
&\quad - 8\cos x_1\cos 2x_2
\end{aligned}
$$
곧 $-6\cos x_1\cos 2x_2$이고 $0$이 아닙니다. 그래서 대류항은 기울기가 아니고, 두 고유함수가 따로따로 줄어드는 $e^{-\nu t}$배와 $e^{-4\nu t}$배의 합은 나비에–스토크스 방정식의 해가 아닙니다. 선형 방정식에서 쓰던 겹치기를 여기서는 쓸 수 없습니다.
:::

:::counterexample[벌어지는 관]
두 벽 $x_2 = 0$과 $x_2 = 1 + x_1$ 사이($x_1 > 0$)에서 $u = (w(x), 0)$의 꼴을 찾아봅시다. $\operatorname{div} u = \partial_1w = 0$이므로 $w$는 $x_2$만의 함수입니다. $x_2 = b > 1$인 직선은 위쪽 벽을 지나므로 점착 조건에서 $w(b) = 0$이고, $0 < b \le 1$에서도 $w$를 정해야 합니다. $w$가 $(0, 1]$의 어디에서 $0$이 아니어도 모순은 없지만, 정상 흐름이면 $\nu w'' = -G$에서 $w$는 이차식이고 $b > 1$에서 $0$이므로 모든 곳에서 $0$입니다. 벌어지는 관의 정상 흐름에는 벽을 향하는 속도 성분이 있어야 합니다.
:::

## 확인 질문

:::check[관 속의 한 방향 흐름에서 압력이 단면의 자리에 따라 달라질 수 있는가?]
힘이 없으면 없습니다. (1)에서 $p$는 흐르는 방향의 좌표와 시각만의 함수입니다. 중력이 있으면 중력의 퍼텐셜만큼 달라집니다.
:::

:::check[원형 흐름의 식에서 압력의 기울기가 회전 방향의 성분을 가질 수 없는 까닭은 무엇인가?]
그 성분이 원 위에서 상수 $h$이면 한 바퀴 돌 때 압력이 $2\pi rh$만큼 달라집니다. 같은 점의 압력은 하나이므로 $h = 0$입니다.
:::
