---
title: 프란틀의 경계층 방정식
title_en: Prandtl's Boundary-Layer Equations
aliases: [경계층, 경계층 방정식, 경계층 근사, 프란틀 방정식, 카르만의 운동량 등식, boundary layer, boundary-layer equations, boundary-layer approximation, Prandtl equations, Karman momentum balance]
kind: method
field: partial-differential-equations
msc: ["76D10", "35Q30", "35Q35"]
level: grad
summary: 점성이 작을 때 벽에 붙은 얇은 층의 속도를 어림하는 방법이다. 벽에 수직인 길이를 점성의 제곱근으로 늘여 재고, 점성이 곱해진 항을 버려 더 간단한 방정식을 얻는다. 버리는 일은 형식 계산이며, 점성이 0 으로 갈 때 실제 해가 이 방정식의 해에 가까워진다는 정리는 증명하지 않는다.
requires: [incompressible-navier-stokes-equations, reynolds-number-and-scaling, open-set-in-metric-space, interval, chain-rule-for-total-derivative, iterated-integrals-on-a-box, fundamental-theorem-of-calculus-second-form, error-function-and-step-data]
sources:
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "§3.4, 식 (3.18)–(3.21) (pp.23–24), §3.2 의 첫 문단 (p.16), §3.3 (pp.22–23)"
    checked: original
    note: "출처는 시각에 따르는 반평면의 흐름에서 벽에 수직인 좌표와 속도를 점성의 제곱근으로 늘여 형식적으로 대입하고, 압력이 바깥 흐름의 압력과 같다는 것과 베르누이 법칙을 적는다. 벽의 점착 조건과 멀리서 바깥 속도로 가는 조건, 처음 속도도 식 (3.20)에 함께 적는다. 진술의 단계 1부터 단계 4까지가 이것이다. §3.2 는 흐름을 거스르는 압력의 기울기가 층 안의 흐름을 멈추고 뒤집어 층이 벽에서 떨어진다고 설명한다. 반례 '바깥 흐름이 느려지는 곳'이 같은 현상이다. §3.3 은 빨아들이는 벽의 경계층을 다루며, 예 '빨아들이는 벽'과 같은 상황이다. (1)의 버린 항까지 적은 등식과 (2)의 나머지, (3), (4)의 (i), (5)의 증명은 이 사이트에서 썼다."
  - ref: fazio-non-iterative-transformation
    loc: "§2, 식 (1)–(3) (pp.3–4), §2.1, 식 (4), (5) (p.4)"
    checked: original
    note: "출처는 평평한 판 위의 정상 경계층 방정식을 적고 흐름 함수와 닮음 변수로 상미분방정식 하나로 줄인다. (4)의 (ii)가 이것이다. 출처의 좌표 (y, z)와 속도 (v, w)를 이 항목에서는 (x, y)와 (u, v)로 쓴다."
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 끝 (pp.51–52)"
    checked: original
    note: "출처는 판 위의 유체가 일정한 속도로 움직이는 흐름을 오차함수로 적고, 속도가 크게 달라지는 곳의 두께가 √(νt) 에 비례한다고 설명한다. 예 '갑자기 멈춘 벽'이 이것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
평면의 점을 $(x, y)$, 속도를 $(u, v)$로 쓰고 유체는 평평한 벽 $y = 0$의 위쪽 $y > 0$에 있다. $\nu > 0$, 압력 $p$, 고전적 해는 $n = 2$일 때의 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고 힘은 $0$이다. $\partial_y^2u = \partial_y\partial_yu$로 쓰고 $\partial_x^2$도 같다.

**쓸 수 있는 때.** 다음이 모두 그럴듯할 때이다.

- [[reynolds-number-and-scaling|레이놀즈 수]]가 크고 벽에서 점착 조건 $u = v = 0$을 준다.
- 벽에서 떨어진 곳의 흐름을 점성이 없는 오일러 방정식으로 이미 구했다. 벽에서 그 흐름의 속도를 $(U(x, t), 0)$, 압력을 $P(x, t)$라 하자.
- 벽을 따라 잰 길이에 견주어 속도가 크게 변하는 층이 얇다.

**절차.**

- (단계 1) 바깥 흐름에서 $U$와 $P$를 구한다. 벽에서 오일러 방정식은 $\partial_tU + U\partial_xU = -\partial_xP$이다.
- (단계 2) $y = \sqrt{\nu}\,Y$, $v = \sqrt{\nu}\,V$로 바꾼다.
- (단계 3) 바꾼 방정식에서 $\nu$나 $\nu^2$이 곱해진 항을 버린다. 처음의 변수로 적으면
  $$
  \begin{aligned}
  &\partial_tu + u\,\partial_xu + v\,\partial_yu \\
  &\quad = -\partial_xP + \nu\,\partial_y^2u, \\
  &\partial_xu + \partial_yv = 0
  \end{aligned}
  $$
  이다. 이것을 **프란틀의 경계층 방정식**(Prandtl's boundary-layer equations)이라 한다. 압력은 모르는 함수가 아니라 바깥에서 주어진 $P$이다.
- (단계 4) $y = 0$에서 $u = v = 0$, $y \to \infty$일 때 $u \to U$라는 조건을 붙여 푼다. 처음 시각이나 왼쪽 끝의 속도도 준다.
- (단계 5) 벽의 마찰력 $\mu\,\partial_yu(x, 0)$을 계산하고, 버린 항 $\nu\,\partial_x^2u$가 남긴 항보다 정말 작은지 얻은 해로 다시 본다. $\mu$는 점성계수이다.

**안 되는 때.** 판의 앞쪽 끝 가까이에서는 벽을 따르는 길이 자체가 짧다. 벽 가까이에서 흐름이 거꾸로 돌거나 층이 벽에서 떨어져 나가면 얇은 층이라는 가정이 깨진다.

단계 3은 **형식 계산**이다. $\nu \to 0$일 때 나비에–스토크스 방정식의 해가 이 방정식의 해에 가까워진다는 것을 이 항목은 주장하지 않고, 이 방정식에 해가 있다는 것도 주장하지 않는다. 증명되는 것은 다음이다.

1. (**바꾼 방정식**) $G \subseteq \mathbb{R} \times (0, \infty)$가 공집합이 아닌 [[open-set-in-metric-space|열린집합]], $I$가 점을 둘 이상 가진 [[interval|구간]]이고 $G_\nu = \{(x, \sqrt{\nu}\,Y) : (x, Y) \in G\}$라 하자. $G_\nu \times I$ 위의 $(u, v)$, $p$에 대하여
   $$
   \begin{gathered}
   \widetilde{u}(x, Y, t) = u(x, \sqrt{\nu}\,Y, t), \\
   V(x, Y, t) = \nu^{-1/2}v(x, \sqrt{\nu}\,Y, t), \\
   \widetilde{p}(x, Y, t) = p(x, \sqrt{\nu}\,Y, t)
   \end{gathered}
   $$
   로 두자. $((u, v), p)$가 고전적 해인 것은 정확히 $\widetilde{u}$, $V$, $\widetilde{p}$가 고전적 해에서 요구하는 편도함수를 연속으로 갖고 $G \times I$에서
   $$
   \begin{aligned}
   &\partial_t\widetilde{u} + \widetilde{u}\,\partial_x\widetilde{u} + V\partial_Y\widetilde{u} \\
   &\ = -\partial_x\widetilde{p} + \partial_Y^2\widetilde{u} + \nu\,\partial_x^2\widetilde{u}, \\
   &\nu(\partial_tV + \widetilde{u}\,\partial_xV + V\partial_YV) \\
   &\ = -\partial_Y\widetilde{p} + \nu\,\partial_Y^2V + \nu^2\partial_x^2V, \\
   &\partial_x\widetilde{u} + \partial_YV = 0
   \end{aligned}
   $$
   일 때이다.
2. (**나머지**) $G_\nu \times I$에서 $u$, $v$가 (1)의 편도함수를 연속으로 갖고 $(u, v)$와 $P = P(x, t)$가 프란틀의 경계층 방정식을 만족한다고 하자. $p = P$로 두고 나비에–스토크스 방정식의 왼쪽에서 오른쪽을 뺀 것은, 첫째 성분에서 $-\nu\,\partial_x^2u$이고 둘째 성분에서
   $$
   \begin{aligned}
   &\sqrt{\nu}\,(\partial_tV + \widetilde{u}\,\partial_xV \\
   &\qquad + V\partial_YV - \partial_Y^2V) \\
   &\quad - \nu^{3/2}\partial_x^2V
   \end{aligned}
   $$
   이다.
3. (**벽에서의 식**) $(u, v)$가 프란틀의 경계층 방정식을 만족하고, $x$가 어떤 열린구간에 있을 때 이 식과 그 안의 편도함수가 $y = 0$까지 연속으로 늘어나며 $y = 0$에서 $u = v = 0$이면, 벽에서
   $$
   \nu\,\partial_y^2u = \partial_xP = -(\partial_tU + U\partial_xU)
   $$
   이다.
4. (**평평한 판**) $U > 0$과 $P$가 상수이고 흐름이 시각에 따르지 않는다고 하자. $D = \{(x, y) : x > 0,\ y > 0\}$이다.
   - (i) $(u, v)$가 $D$에서 프란틀의 경계층 방정식을 만족하고 $\lambda > 0$이면, $(x, y)$에서의 값이 $u(\lambda^2x, \lambda y)$, $\lambda v(\lambda^2x, \lambda y)$인 두 함수도 그렇다.
   - (ii) $f : [0, \infty) \to \mathbb{R}$가 세 번 연속미분가능하고 $\eta = y\sqrt{U/(\nu x)}$일 때
     $$
     \begin{aligned}
     u &= Uf'(\eta), \\
     v &= \tfrac12\sqrt{\nu U/x} \\
     &\quad \cdot \bigl(\eta f'(\eta) - f(\eta)\bigr)
     \end{aligned}
     $$
     로 두면 $\partial_xu + \partial_yv = 0$이다. $(u, v)$가 $D$에서 프란틀의 경계층 방정식을 만족하는 것은 정확히 $\eta > 0$에서
     $$
     f''' + \frac{1}{2}ff'' = 0
     $$
     일 때이다. $x > 0$마다 $y \to 0^+$일 때 $u$, $v$가 $0$으로 가고 $y \to \infty$일 때 $u$가 $U$로 가는 것은 정확히 $f(0) = f'(0) = 0$이고 $\eta \to \infty$일 때 $f'(\eta) \to 1$일 때이다.
5. (**카르만의 운동량 등식**) (4)의 첫 줄을 가정하자. $a < b$, $h > 0$이고 $u$, $v$와 $\partial_xu$, $\partial_yu$, $\partial_y^2u$, $\partial_yv$가 $[a, b] \times [0, h]$에서 연속이며 그곳에서 프란틀의 경계층 방정식이 성립하고 $y = 0$에서 $u = v = 0$이라 하자. $\Theta(x) = \int_0^h u(U - u)\,dy$로 쓰면
   $$
   \begin{aligned}
   &\Theta(b) - \Theta(a) \\
   &\ + \int_a^b v(x, h)\bigl(U - u(x, h)\bigr)dx \\
   &\ = \nu\int_a^b\bigl(\partial_yu(x, 0) \\
   &\qquad\qquad - \partial_yu(x, h)\bigr)dx
   \end{aligned}
   $$
   이다.
:::

:::english
Write points of the plane as $(x, y)$ and the velocity as $(u, v)$. The fluid fills $y > 0$ above the flat wall $y = 0$. The number $\nu > 0$, the pressure $p$ and classical solutions are those of the entry on the incompressible Navier–Stokes equations with $n = 2$, and there is no force. We write $\partial_y^2u = \partial_y\partial_yu$, and likewise $\partial_x^2$.

**When to use it.** When all of the following are plausible.

- The Reynolds number is large, and the no-slip condition $u = v = 0$ is imposed at the wall.
- The flow away from the wall has already been found from the Euler equations, without viscosity. At the wall let its velocity be $(U(x, t), 0)$ and its pressure $P(x, t)$.
- The layer in which the velocity changes strongly is thin compared with lengths along the wall.

**Procedure.**

- (Step 1) Find $U$ and $P$ from the outer flow. At the wall the Euler equations read $\partial_tU + U\partial_xU = -\partial_xP$.
- (Step 2) Substitute $y = \sqrt{\nu}\,Y$ and $v = \sqrt{\nu}\,V$.
- (Step 3) In the new equations drop the terms multiplied by $\nu$ or $\nu^2$. In the original variables this gives $\partial_tu + u\,\partial_xu + v\,\partial_yu = -\partial_xP + \nu\,\partial_y^2u$ and $\partial_xu + \partial_yv = 0$. These are Prandtl's boundary-layer equations. The pressure is not an unknown but the given outer $P$.
- (Step 4) Solve them with $u = v = 0$ at $y = 0$ and $u \to U$ as $y \to \infty$. The velocity at the initial time or at the left end is also given.
- (Step 5) Compute the wall friction $\mu\,\partial_yu(x, 0)$, and use the solution found to check again that the dropped term $\nu\,\partial_x^2u$ really is smaller than the terms kept. Here $\mu$ is the viscosity.

**When it fails.** Near the front edge of a plate the length along the wall is itself short. If the flow near the wall turns back, or the layer leaves the wall, the picture of a thin layer breaks down.

Step 3 is a formal calculation. This entry does not claim that solutions of the Navier–Stokes equations approach solutions of these equations as $\nu \to 0$, nor that these equations have solutions. What is proved is the following.

1. (The rescaled equations) Let $G \subseteq \mathbb{R} \times (0, \infty)$ be a nonempty open set, $I$ an interval with more than one point, and $G_\nu = \{(x, \sqrt{\nu}\,Y) : (x, Y) \in G\}$. For $(u, v)$ and $p$ on $G_\nu \times I$ put $\widetilde{u}(x, Y, t) = u(x, \sqrt{\nu}\,Y, t)$, $V(x, Y, t) = \nu^{-1/2}v(x, \sqrt{\nu}\,Y, t)$, $\widetilde{p}(x, Y, t) = p(x, \sqrt{\nu}\,Y, t)$. Then $((u, v), p)$ is a classical solution exactly when $\widetilde{u}$, $V$, $\widetilde{p}$ have, continuously, the partial derivatives required of a classical solution and on $G \times I$ satisfy $\partial_t\widetilde{u} + \widetilde{u}\,\partial_x\widetilde{u} + V\partial_Y\widetilde{u} = -\partial_x\widetilde{p} + \partial_Y^2\widetilde{u} + \nu\,\partial_x^2\widetilde{u}$, $\nu(\partial_tV + \widetilde{u}\,\partial_xV + V\partial_YV) = -\partial_Y\widetilde{p} + \nu\,\partial_Y^2V + \nu^2\partial_x^2V$ and $\partial_x\widetilde{u} + \partial_YV = 0$.
2. (The remainder) Suppose that on $G_\nu \times I$ the functions $u$, $v$ have the partial derivatives of (1) continuously, and that $(u, v)$ and $P = P(x, t)$ satisfy Prandtl's equations. With $p = P$, the left side minus the right side of the Navier–Stokes equations is $-\nu\,\partial_x^2u$ in the first component and $\sqrt{\nu}\,(\partial_tV + \widetilde{u}\,\partial_xV + V\partial_YV - \partial_Y^2V) - \nu^{3/2}\partial_x^2V$ in the second.
3. (At the wall) Suppose $(u, v)$ satisfies Prandtl's equations and, for $x$ in some open interval, the equation and the partial derivatives in it extend continuously to $y = 0$, where $u = v = 0$. Then $\nu\,\partial_y^2u = \partial_xP = -(\partial_tU + U\partial_xU)$ at the wall.
4. (The flat plate) Let $U > 0$ and $P$ be constant and the flow independent of time. Put $D = \{(x, y) : x > 0,\ y > 0\}$.
   - (i) If $(u, v)$ satisfies Prandtl's equations on $D$ and $\lambda > 0$, then so do the two functions whose values at $(x, y)$ are $u(\lambda^2x, \lambda y)$ and $\lambda v(\lambda^2x, \lambda y)$.
   - (ii) Let $f : [0, \infty) \to \mathbb{R}$ be three times continuously differentiable and $\eta = y\sqrt{U/(\nu x)}$. If $u = Uf'(\eta)$ and $v = \frac{1}{2}\sqrt{\nu U/x}\,(\eta f'(\eta) - f(\eta))$, then $\partial_xu + \partial_yv = 0$. The pair $(u, v)$ satisfies Prandtl's equations on $D$ exactly when $f''' + \frac{1}{2}ff'' = 0$ for $\eta > 0$. For each $x > 0$, we have $u, v \to 0$ as $y \to 0^+$ and $u \to U$ as $y \to \infty$ exactly when $f(0) = f'(0) = 0$ and $f'(\eta) \to 1$ as $\eta \to \infty$.
5. (Kármán's momentum balance) Assume the first line of (4). Let $a < b$, $h > 0$, let $u$, $v$ and $\partial_xu$, $\partial_yu$, $\partial_y^2u$, $\partial_yv$ be continuous on $[a, b] \times [0, h]$, let Prandtl's equations hold there, and let $u = v = 0$ at $y = 0$. With $\Theta(x) = \int_0^h u(U - u)\,dy$ we have $\Theta(b) - \Theta(a) + \int_a^b v(x, h)(U - u(x, h))\,dx = \nu\int_a^b(\partial_yu(x, 0) - \partial_yu(x, h))\,dx$.
:::

## 직관

물이나 공기의 점성은 아주 작습니다. 그러면 점성을 $0$으로 두어도 될 것 같지만, 벽에서 탈이 납니다. 점성이 없는 유체는 벽을 따라 미끄러질 수 있고, 점성이 있는 유체는 아무리 점성이 작아도 벽에 달라붙습니다. 바깥의 속도 $U$와 벽의 속도 $0$ 사이를 누군가는 이어야 합니다. 그 일을 벽에 붙은 얇은 층이 합니다.

층의 두께는 마찰이 퍼지는 빠르기가 정합니다. 마찰은 열처럼 퍼져서, 시간 $s$ 동안 $\sqrt{\nu s}$쯤의 거리까지 갑니다. 유체가 판을 따라 $x$만큼 흐르는 데는 $x/U$의 시간이 걸리므로 두께는 $\sqrt{\nu x/U}$쯤입니다. 단계 2에서 $y$를 $\sqrt{\nu}$로 나누어 재는 까닭이 이것입니다. 층이 얇으면 수직 방향의 속도도 그만큼 작으므로 $v$도 $\sqrt{\nu}$로 나눕니다.

단계 3의 이득은 큽니다. 압력이 모르는 것에서 빠지고, $x$로 두 번 미분한 항이 없어집니다. 남은 방정식은 $x$를 시각처럼 읽는 열방정식과 닮았습니다. 층은 앞쪽의 모양만 알면 되고 뒤쪽의 일은 모릅니다. 그러나 이것은 $u > 0$일 때의 이야기입니다. 거꾸로 흐르는 곳에서는 시각이 거꾸로 가는 열방정식처럼 됩니다.

(2)는 버린 항이 얼마나 작은지를 말해 줍니다. 하지만 식에 넣었을 때 조금 어긋난다는 것과 두 해가 가깝다는 것은 다른 말입니다. 뒤의 것을 얻으려면 작은 어긋남이 자라지 않는다는 어림이 따로 있어야 합니다. 경계층에서는 이 부분이 어렵고, 여기서는 증명하지 않습니다.

## 왜 올바른가

:::idea
모두 연쇄법칙과 대입이다. 바꾼 식에서 항마다 $\nu$의 거듭제곱을 세고, 평평한 판에서는 $\eta$의 편미분을 구해 넣는다.
:::

:::hint
$v\,\partial_yu = \sqrt{\nu}\,V \cdot \nu^{-1/2}\partial_Y\widetilde{u}$처럼 항마다 적어 본다. 둘째 식에는 $\sqrt{\nu}$를 곱한다.
:::

:::hint
(5)에서는 연속의 식에 $U$를 곱한 것에서 운동 방정식을 빼, 벽과 멀리서 모두 $0$이 되는 $U - u$가 나타나게 한다.
:::

:::proof
**1의 증명.** $y = \sqrt{\nu}\,Y$이므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]에 의해 $\partial_yu = \nu^{-1/2}\partial_Y\widetilde{u}$, $\partial_y^2u = \nu^{-1}\partial_Y^2\widetilde{u}$이고 $x$와 $t$에 대한 편미분은 그대로이다. 첫째 식에서 $v\,\partial_yu = V\partial_Y\widetilde{u}$, $\nu\,\partial_y^2u = \partial_Y^2\widetilde{u}$이다. 둘째 식의 항은
$$
\begin{aligned}
\partial_tv &= \sqrt{\nu}\,\partial_tV, \\
u\,\partial_xv &= \sqrt{\nu}\,\widetilde{u}\,\partial_xV, \\
v\,\partial_yv &= \sqrt{\nu}\,V\partial_YV, \\
\partial_yp &= \nu^{-1/2}\partial_Y\widetilde{p}, \\
\nu\,\partial_y^2v &= \sqrt{\nu}\,\partial_Y^2V, \\
\nu\,\partial_x^2v &= \nu^{3/2}\partial_x^2V
\end{aligned}
$$
이다. $\sqrt{\nu}$를 곱하면 적힌 식이 된다. $\partial_yv = \partial_YV$이므로 연속의 식도 그렇다. 곱한 수는 $0$이 아니므로 거꾸로도 성립한다.

**2의 증명.** 첫째 성분의 왼쪽에서 오른쪽을 뺀 것은
$$
\begin{aligned}
&\partial_tu + u\,\partial_xu + v\,\partial_yu + \partial_xP \\
&\quad - \nu\,\partial_y^2u - \nu\,\partial_x^2u
\end{aligned}
$$
이고, 프란틀의 경계층 방정식에 의해 마지막 항만 남는다. $P$는 $y$에 따르지 않으므로 둘째 성분은 $\partial_tv + u\,\partial_xv + v\,\partial_yv - \nu\,\partial_y^2v - \nu\,\partial_x^2v$이고, 위의 표를 넣으면 적힌 것이 된다.

**3의 증명.** 벽에서 $u = 0$이므로 $x$와 $t$에 대한 편도함수의 벽에서의 값은 $0$이다. $v = 0$이므로 왼쪽의 세 항이 모두 $0$이고 $0 = -\partial_xP + \nu\,\partial_y^2u$가 남는다. 둘째 등호는 단계 1의 식이다.

**4의 증명.** (i) 새 함수를 $u^\lambda$, $v^\lambda$라 하면 $\partial_xu^\lambda = \lambda^2\partial_xu$, $\partial_yv^\lambda = \lambda^2\partial_yv$, $v^\lambda\partial_yu^\lambda = \lambda^2v\,\partial_yu$, $\partial_y^2u^\lambda = \lambda^2\partial_y^2u$이다. 오른쪽의 값은 $(\lambda^2x, \lambda y)$에서의 것이다. 두 식의 모든 항에 $\lambda^2$이 곱해진다.

(ii) $\partial_x\eta = -\eta/(2x)$, $\partial_y\eta = \sqrt{U/(\nu x)}$이다. 그러므로 $\partial_xu = -U\eta f''/(2x)$이고
$$
\begin{aligned}
\partial_yv &= \frac{1}{2}\sqrt{\frac{\nu U}{x}}\sqrt{\frac{U}{\nu x}}\,(f' + \eta f'' - f') \\
&= \frac{U}{2x}\,\eta f''
\end{aligned}
$$
이므로 합은 $0$이다. 또
$$
\begin{aligned}
&u\,\partial_xu + v\,\partial_yu - \nu\,\partial_y^2u \\
&\ = -\frac{U^2}{2x}\eta f'f'' \\
&\quad + \frac{U^2}{2x}(\eta f' - f)f'' - \frac{U^2}{x}f''' \\
&\ = -\frac{U^2}{x}\Bigl(f''' + \frac{1}{2}ff''\Bigr)
\end{aligned}
$$
이다. $(x, y)$가 $D$를 움직이면 $\eta$는 모든 양수를 지나므로 첫째 동치가 나온다. $y \to 0^+$이면 $\eta \to 0^+$이고 $u \to Uf'(0)$, $v \to -\frac{1}{2}\sqrt{\nu U/x}\,f(0)$이다. $y \to \infty$이면 $\eta \to \infty$이다. 둘째 동치가 나온다.

**5의 증명.** 연속의 식을 쓰면 $u\,\partial_xu + v\,\partial_yu = \partial_x(u^2) + \partial_y(uv)$이고 $0 = \partial_x(Uu) + \partial_y(Uv)$이다. 뒤의 것에서 운동 방정식을 빼면
$$
\begin{aligned}
&\partial_x\bigl(u(U - u)\bigr) + \partial_y\bigl(v(U - u)\bigr) \\
&\quad = -\nu\,\partial_y^2u
\end{aligned}
$$
이다. 모든 항이 직사각형에서 연속이므로 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]으로 적분한다. 첫 항은 $x$로, 나머지는 $y$로 먼저 적분하고 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1), (4)를 쓰면, 벽에서 $v = 0$이므로 적힌 식이 된다.
:::

## 예시와 반례

:::example[갑자기 멈춘 벽]
유체 전체가 속도 $(U, 0)$으로 움직이고 시각 $0$부터 벽이 멈춰 있다고 합시다. $v = 0$, $P$는 상수, $u$는 $y$와 $t$만의 함수로 두면 방정식은 $\partial_tu = \nu\,\partial_y^2u$이고, [[error-function-and-step-data|오차함수]]로 적은
$$
u(y, t) = U\operatorname{erf}\Bigl(\frac{y}{2\sqrt{\nu t}}\Bigr)
$$
가 $t > 0$에서 그 해입니다. 벽에서 $0$이고 멀리서 $U$입니다. $\partial_x^2u = 0$이므로 (2)의 첫째 나머지가 $0$이고 둘째도 $0$입니다. 곧 이 흐름은 나비에–스토크스 방정식도 정확히 만족합니다. 벽에서 $2\sqrt{\nu t}$만큼 떨어진 곳의 속도는 $U\operatorname{erf}1 \approx 0.84U$입니다.
:::

:::example[빨아들이는 벽]
벽에 작은 구멍이 많아 유체를 속도 $W > 0$으로 빨아들인다고 합시다. 벽의 조건이 $u = 0$, $v = -W$로 바뀝니다. $v = -W$를 어디서나 두고 $u$가 $y$만의 함수이면 방정식은 $-Wu' = \nu u''$이고
$$
u(y) = U\bigl(1 - e^{-Wy/\nu}\bigr)
$$
입니다. 이것도 나비에–스토크스 방정식의 정확한 해입니다. 층의 두께는 $\nu/W$이고 $x$를 따라 두꺼워지지 않습니다. 이 층의 두께는 $\sqrt{\nu}$가 아니라 $\nu$에 비례합니다. $v$의 크기가 $\sqrt{\nu}$에 비례하여 작아진다는 단계 2의 짐작이 여기서는 맞지 않기 때문입니다.
:::

:::example[운동량 등식으로 마찰을 어림하기]
평평한 판에서 속도의 모양을 두께 $\delta(x)$인 삼차식으로 짐작해 봅시다. $0 \le y \le \delta$에서 $s = y/\delta$로 쓰고 $u = U(\tfrac32s - \tfrac12s^3)$, 그 위에서는 $u = U$라 합니다. $s = 0$에서 $u = \partial_y^2u = 0$이므로 (3)과 맞습니다.

$h > \delta$에서 (5)를 쓰면 $v(U - u)$의 적분과 $\partial_yu(x, h)$가 사라집니다. $\Theta = \frac{39}{280}U^2\delta$이고 벽에서 $\nu\,\partial_yu = \frac{3\nu U}{2\delta}$이므로 $\delta\delta' = \frac{140}{13}\frac{\nu}{U}$, 곧 $\delta(0) = 0$일 때 $\delta = \sqrt{280/13}\,\sqrt{\nu x/U} \approx 4.64\sqrt{\nu x/U}$입니다. 벽의 마찰은 $0.323\,\mu U\sqrt{U/(\nu x)}$입니다. 닮음 해를 수치로 계산한 계수는 $0.332$입니다. 모양을 짐작만 했는데도 $3$퍼센트쯤 어긋납니다.
:::

:::counterexample[판의 앞쪽 끝]
(4)의 (ii)의 $u$에서 버린 항과 남긴 항의 비를 계산하면
$$
\frac{\nu\,\partial_x^2u}{\nu\,\partial_y^2u} = \frac{\nu}{Ux} \cdot \frac{3\eta f'' + \eta^2f'''}{4f'''}
$$
입니다($f'''(\eta) \ne 0$인 곳에서). $\eta$를 고정하고 $x$를 $\nu/U$만큼 작게 하면 앞의 인수가 $1$이 됩니다. 점성이 아무리 작아도 앞쪽 끝에서 $\nu/U$쯤의 거리 안에서는 버린 항이 작다고 할 수 없습니다. $x$가 $\nu/U$보다 훨씬 큰 곳에서만 쓰는 어림입니다.
:::

:::counterexample[바깥 흐름이 느려지는 곳]
바깥 속도가 $x$를 따라 줄어 $\partial_xU < 0$이고 정상 흐름이면, $U > 0$일 때 $\partial_xP = -U\partial_xU > 0$입니다. 압력이 흐름을 막습니다. (3)에 의해 벽에서 $\partial_y^2u > 0$이므로 벽 가까이에서 $\partial_yu$는 벽에서 멀어질수록 커집니다. 바깥 속도가 일정한 판에서 $\partial_y^2u$가 벽에서 $0$인 것과 다릅니다. 벽 가까이의 느린 유체는 압력을 이길 운동량이 없어서 거꾸로 밀리기 쉽습니다. 그때부터는 얇은 층이라는 가정을 믿을 수 없습니다.
:::

## 확인 질문

:::check[$\nu$를 $4$분의 $1$로 줄이면, 평평한 판의 같은 자리에서 (4)의 (ii)의 층의 두께와 벽의 마찰력 $\mu\,\partial_yu$는 몇 배가 되는가? 밀도는 그대로 둔다.]
$u = Uf'(\eta)$이고 $\eta = y\sqrt{U/(\nu x)}$이므로 같은 $\eta$에 해당하는 $y$는 $\sqrt{\nu}$에 비례합니다. 두께는 $\frac12$배입니다. 밀도를 $\rho$라 하면 $\mu = \rho\nu$이고 $\mu\,\partial_yu(x, 0) = \rho\nu\,Uf''(0)\sqrt{U/(\nu x)}$도 $\sqrt{\nu}$에 비례하므로 $\frac12$배입니다.
:::

:::check[(2)에서 나머지의 첫째 성분이 $-\nu\,\partial_x^2u$라는 것만으로 "점성이 작으면 프란틀의 경계층 방정식의 해는 나비에–스토크스 방정식의 해에 가깝다"고 해도 되는가?]
안 됩니다. 나머지가 작다는 것은 식에 넣었을 때의 어긋남이 작다는 말입니다. 두 해의 차이는 그 어긋남이 시각이 지나며 얼마나 자라는지에 달려 있고, (2)는 그것을 말하지 않습니다. $\partial_x^2u$가 $\nu$와 관계없이 눌린다는 것도 따로 보여야 합니다.
:::
