---
written_by: Claude
status: reviewed
sources:
  - ref: brauner-analytical-mechanics
    loc: "Problem 6.6 (p.122) — 문제 '자기장이 든 2-형식과 다르부 좌표'와 같은 상황(자기장 속의 질점에서 속도로 정한 운동량을 쓰면 짝지은 좌표의 꼴이 바뀐다). 문헌은 3차원에서 푸아송 괄호와 운동방정식을 계산하고, 이 문제는 평면에서 2-형식의 표준꼴과 다르부 좌표를 구한다"
  - ref: dunajski-integrable-systems
    loc: "5.1절 Example sheet 1, 문제 2의 셋째 물음 (p.76) — 문제 '두 평면을 따로 돌리기'와 비슷한 물음(회전이 정준변환인지 판정하기). 문헌은 짝지은 한 쌍 (q, p)의 평면을 돌리고, 이 문제는 짝짓지 않은 두 변수의 평면을 돌린다"
added: 2026-12-30
---

:::exercise[두 평면을 따로 돌리기]
$n = 2$이고 $\alpha$, $\beta$는 실수이다. $(q_1, p_2)$ 평면을 $\alpha$만큼, $(q_2, p_1)$ 평면을 $\beta$만큼 돌리는 선형사상 $\Psi : \mathbb{R}^4 \to \mathbb{R}^4$를
$$
\begin{aligned}
Q_1 &= q_1\cos\alpha + p_2\sin\alpha, \\
Q_2 &= q_2\cos\beta + p_1\sin\beta, \\
P_1 &= -q_2\sin\beta + p_1\cos\beta, \\
P_2 &= -q_1\sin\alpha + p_2\cos\alpha
\end{aligned}
$$
로 정한다.

1. $\alpha$, $\beta$가 무엇이든 $\Psi$는 노름을 보존하고 $|\det\,[D\Psi]| = 1$임을 보여라.
2. $\Psi$가 정준변환인 것은 정확히 $\alpha - \beta$가 $2\pi$의 정수배일 때임을 보여라.
3. $\alpha = \beta = t$인 $\Psi$를 $\Psi_t$라 하자. $\Psi_t$가 시각 $t$의 흐름이 되는 해밀토니안을 구하라.
:::

:::solution
**1.** $Q_1^2 + P_2^2 = q_1^2 + p_2^2$이고 $Q_2^2 + P_1^2 = q_2^2 + p_1^2$이므로 $\lVert \Psi(x) \rVert = \lVert x \rVert$이다. 따라서 $\Psi$의 행렬 $S$는 직교행렬이고 $S^TS = I_4$에서 $(\det S)^2 = 1$이다.

**2.** 역행렬이 있으므로 $\Psi$는 전단사이다. [[canonical-transformation|정준변환]]의 (1)의 (다)를 확인한다. $\{q_i, p_i\} = 1$이고 좌표 함수의 나머지 괄호는 $0$이므로
$$
\begin{aligned}
&\{Q_1, Q_2\} \\
&\quad = \cos\alpha\sin\beta - \sin\alpha\cos\beta \\
&\quad = -\sin(\alpha - \beta), \\
&\{P_1, P_2\} \\
&\quad = -\sin\beta\cos\alpha + \cos\beta\sin\alpha \\
&\quad = \sin(\alpha - \beta), \\
&\{Q_1, P_1\} \\
&\quad = \cos\alpha\cos\beta + \sin\alpha\sin\beta \\
&\quad = \cos(\alpha - \beta), \\
&\{Q_2, P_2\} \\
&\quad = \cos\beta\cos\alpha + \sin\beta\sin\alpha \\
&\quad = \cos(\alpha - \beta)
\end{aligned}
$$
이다. $Q_1$과 $P_2$는 $q_1$과 $p_2$만의 함수이고 $\{q_1, p_2\} = 0$이므로 $\{Q_1, P_2\} = 0$이다. $Q_2$와 $P_1$은 $q_2$와 $p_1$만의 함수이고 $\{q_2, p_1\} = 0$이므로 $\{Q_2, P_1\} = 0$이다.

따라서 정준변환인 것은 정확히 $\cos(\alpha - \beta) = 1$이고 $\sin(\alpha - \beta) = 0$일 때이다. 앞의 식에서 뒤의 식이 나오고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 앞의 식은 $\alpha - \beta \in 2\pi\mathbb{Z}$와 같다. 예를 들어 $\alpha = \pi$, $\beta = 0$이면 $\Psi$는 부피를 보존하지만 정준변환이 아니다.

**3.** $\Psi_t(x)$를 $t$로 미분하면
$$
\begin{aligned}
Q_1' &= P_2, & P_1' &= -Q_2, \\
Q_2' &= P_1, & P_2' &= -Q_1
\end{aligned}
$$
이다. $H = p_1p_2 + q_1q_2$이면 $H_{p_1} = p_2$, $H_{p_2} = p_1$, $H_{q_1} = q_2$, $H_{q_2} = q_1$이므로 이것은 $H$의 해밀턴 방정식이다. $\Psi_0$은 항등사상이므로 $t$에서의 값이 $\Psi_t(x)$인 곡선은 $x$에서 출발한 해이고, $\Psi_t$는 $H$의 시각 $t$의 흐름이다. [[hamiltonian-flow-is-canonical|해밀턴 흐름은 정준변환]]의 (2)로도 $\Psi_t$가 정준변환임을 안다.
:::

:::exercise[시각을 뒤집는 사상과 두 번 멈추는 운동]
$\mathcal{D}$는 $\mathbb{R}^{2n}$의 열린집합이고 $H : \mathcal{D} \to \mathbb{R}$는 두 번 연속미분가능하다. $x \in \mathcal{D}$에서 출발한 $H$의 해밀턴 방정식의 최대 해를 $\varphi_x : I_x \to \mathbb{R}^{2n}$이라 한다.

1. $\Psi : \mathcal{D} \to \mathcal{D}$가 두 번 연속미분가능한 정준변환이고 $H \circ \Psi = H$이면, 모든 $x \in \mathcal{D}$에서 $I_{\Psi(x)} = I_x$이고 $t \in I_x$에서 $\varphi_{\Psi(x)}(t) = \Psi(\varphi_x(t))$임을 보여라.
2. $\mathcal{D}$는 공집합이 아니고 $\Theta(q, p) = (q, -p)$이며, $x \in \mathcal{D}$이면 $\Theta(x) \in \mathcal{D}$이고 $H(\Theta(x)) = H(x)$라 하자. $\Theta$는 정준변환이 아니고, $I_{\Theta(x)} = \{-t : t \in I_x\}$이며 이 집합의 $t$에서 $\varphi_{\Theta(x)}(t) = \Theta(\varphi_x(-t))$임을 보여라.
3. 2의 가정에서 $\varphi = \varphi_x$의 운동량이 $t = 0$과 $t = \tau$에서 $0$이라 하자($0 < \tau \in I_x$). $I_x = \mathbb{R}$이고 모든 $t$에서 $\varphi(t + 2\tau) = \varphi(t)$임을 보여라.
:::

:::solution
**1.** [[canonical-transformation|정준변환]]의 (4)의 (ii)에 의해 $x$에서 출발한 $H \circ \Psi$의 최대 해를 $\Psi$로 옮긴 것은 $\Psi(x)$에서 출발한 $H$의 최대 해이고 정의역이 같다. $H \circ \Psi = H$이므로 앞의 최대 해는 $\varphi_x$이다.

**2.** $\Theta$의 성분을 $Q_i = q_i$, $P_i = -p_i$라 하면 $\{Q_1, P_1\} = -1$이므로 정준변환의 (1)에 의해 정준변환이 아니다.

$H(q, -p) = H(q, p)$를 $q$와 $p$로 미분하면
$$
\begin{aligned}
H_q(q, -p) &= H_q(q, p), \\
-H_p(q, -p) &= H_p(q, p)
\end{aligned}
$$
이다. $\varphi_x = (q, p)$라 하고 $-t \in I_x$인 $t$에서 $y(t) = (q(-t), -p(-t))$라 하면
$$
\begin{aligned}
(q(-t))' &= -H_p(q(-t), p(-t)) \\
&= H_p(q(-t), -p(-t)), \\
(-p(-t))' &= -H_q(q(-t), p(-t)) \\
&= -H_q(q(-t), -p(-t))
\end{aligned}
$$
이므로 $y$는 $\Theta(x)$에서 출발한 해이다. 따라서 $\{-t : t \in I_x\} \subseteq I_{\Theta(x)}$이고 이 집합에서 $\varphi_{\Theta(x)} = y$이다. 같은 결과를 $\Theta(x)$에 쓰면 $\Theta(\Theta(x)) = x$이므로 $\{-t : t \in I_{\Theta(x)}\} \subseteq I_x$이고, 두 집합은 같다.

**3.** $\Theta(x) = x$이므로 2에 의해 $t \in I_x$이면 $-t \in I_x$이고
$$
\varphi(-t) = \Theta(\varphi(t)) \qquad (\ast)
$$
이다. $z = \varphi(\tau)$도 $\Theta(z) = z$를 만족한다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)에 의해 $s \in I_z$인 것은 정확히 $\tau + s \in I_x$일 때이고 $\varphi_z(s) = \varphi(\tau + s)$이다. 따라서 $z$에 2를 쓰면, $\tau + s \in I_x$일 때 $\tau - s \in I_x$이고
$$
\varphi(\tau - s) = \Theta(\varphi(\tau + s)) \qquad (\ast\ast)
$$
이다.

$t \in I_x$이면 $-t \in I_x$이고, $s = -t - \tau$로 두면 $\tau + s = -t \in I_x$이므로 $\tau - s = t + 2\tau \in I_x$이다. $0 \in I_x$이므로 모든 자연수 $m$에서 $2m\tau \in I_x$이고 $-2m\tau \in I_x$이다. $I_x$는 구간이므로 $I_x = \mathbb{R}$이다. 같은 $s$를 $(\ast\ast)$에 넣고 $(\ast)$를 쓰면
$$
\begin{aligned}
\varphi(t + 2\tau) &= \Theta(\varphi(-t)) \\
&= \Theta(\Theta(\varphi(t))) = \varphi(t)
\end{aligned}
$$
이다. 자유도가 몇이든, 두 번 멈춘 운동은 두 멈춘 자리 사이를 같은 길로 오간다. $x$가 평형점이면 상수 해이고 결론은 그대로 성립한다.
:::

:::exercise[각운동량을 뺀 진동자의 심플렉틱 고윳값]
$n = 2$, $\nu > 0$이고 $c$는 실수이다. $\mathbb{R}^4$에서
$$
\begin{aligned}
H &= \tfrac{1}{2}\bigl(\lVert p \rVert^2 + \nu^2\lVert q \rVert^2\bigr) \\
&\quad - c(q_1p_2 - q_2p_1)
\end{aligned}
$$
라 하고, $\langle Vx, x \rangle = 2H(x)$인 대칭행렬을 $V$라 하자. 또
$$
\begin{aligned}
Q_1 &= \tfrac{1}{\sqrt{2}}\bigl(\sqrt{\nu}\,q_1 + \tfrac{1}{\sqrt{\nu}}p_2\bigr), \\
Q_2 &= \tfrac{1}{\sqrt{2}}\bigl(\sqrt{\nu}\,q_1 - \tfrac{1}{\sqrt{\nu}}p_2\bigr), \\
P_1 &= \tfrac{1}{\sqrt{2}}\bigl(\tfrac{1}{\sqrt{\nu}}p_1 - \sqrt{\nu}\,q_2\bigr), \\
P_2 &= \tfrac{1}{\sqrt{2}}\bigl(\tfrac{1}{\sqrt{\nu}}p_1 + \sqrt{\nu}\,q_2\bigr)
\end{aligned}
$$
라 하자.

1. $(q, p)$를 $(Q, P)$로 보내는 선형사상이 정준변환임을 보이고, $H$를 $Q$, $P$로 적어라.
2. $V$가 양의 정부호인 것은 정확히 $|c| < \nu$일 때임을 보이고, 이때 $V$의 심플렉틱 고윳값을 구하라.
3. $c$가 무엇이든 해밀턴 방정식의 모든 해가 유계임을 보여라. $|c| > \nu$일 때 에너지의 보존만으로 이 결론을 얻을 수 있는가?
:::

:::solution
**1.** $\{q_i, p_i\} = 1$이고 좌표 함수의 나머지 괄호는 $0$이다. $Q_1$, $Q_2$에는 $q_1$과 $p_2$만, $P_1$, $P_2$에는 $p_1$과 $q_2$만 나타나므로 $\{Q_1, Q_2\} = 0$, $\{P_1, P_2\} = 0$이다. $\{q_1, p_1\} = 1$, $\{p_2, q_2\} = -1$을 쓰면
$$
\begin{aligned}
\{Q_1, P_1\} &= \tfrac{1}{2}(1 + 1) = 1, \\
\{Q_1, P_2\} &= \tfrac{1}{2}(1 - 1) = 0, \\
\{Q_2, P_1\} &= \tfrac{1}{2}(1 - 1) = 0, \\
\{Q_2, P_2\} &= \tfrac{1}{2}(1 + 1) = 1
\end{aligned}
$$
이다. [[canonical-transformation|정준변환]]의 (1)에 의해 이 선형사상의 행렬 $T$는 심플렉틱이고, 그 항목의 (3)에 의해 이 사상은 정준변환이다.

제곱하여 더하면
$$
\begin{aligned}
&Q_1^2 + P_1^2 \\
&\quad = \tfrac{1}{2\nu}\bigl(\lVert p \rVert^2 + \nu^2\lVert q \rVert^2\bigr) \\
&\qquad + (q_1p_2 - q_2p_1), \\
&Q_2^2 + P_2^2 \\
&\quad = \tfrac{1}{2\nu}\bigl(\lVert p \rVert^2 + \nu^2\lVert q \rVert^2\bigr) \\
&\qquad - (q_1p_2 - q_2p_1)
\end{aligned}
$$
이다. 두 식의 합과 차로 $H$의 두 항을 나타내면
$$
\begin{aligned}
H &= \tfrac{1}{2}(\nu - c)(Q_1^2 + P_1^2) \\
&\quad + \tfrac{1}{2}(\nu + c)(Q_2^2 + P_2^2)
\end{aligned}
$$
이다.

**2.** $T$는 전단사이므로 $V$가 양의 정부호인 것은 정확히 $(Q, P) \ne 0$인 모든 점에서 1의 식이 양수일 때이고, 이것은 $\nu - c > 0$이고 $\nu + c > 0$인 것, 곧 $|c| < \nu$와 같다.

$S = T^{-1}$은 [[symplectic-matrix|심플렉틱 행렬]]의 (2)에 의해 심플렉틱이고, $C = \operatorname{diag}(\nu - c, \nu + c)$라 하면 1의 식은 $S^TVS = \begin{pmatrix} C & O \\ O & C \end{pmatrix}$라는 말이다. [[williamson-theorem|윌리엄슨 정리]]의 (2)에 의해 심플렉틱 고윳값은 $\nu - |c|$와 $\nu + |c|$이다.

**3.** 정준변환의 (4)에 의해, $(Q, P)$로 옮긴 해는 1의 식을 해밀토니안으로 하는 방정식의 해이다. 곧
$$
\begin{aligned}
Q_1' &= (\nu - c)P_1, \\
P_1' &= -(\nu - c)Q_1, \\
Q_2' &= (\nu + c)P_2, \\
P_2' &= -(\nu + c)Q_2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&(Q_1^2 + P_1^2)' \\
&\quad = 2(\nu - c)(Q_1P_1 - P_1Q_1) = 0
\end{aligned}
$$
이고 같은 계산으로 $(Q_2^2 + P_2^2)' = 0$이다. 그러므로 $(Q, P)$의 노름은 일정하고, 여기에 $S$를 곱한 $(q, p)$도 유계이다.

$|c| > \nu$이면 에너지의 보존만으로는 얻을 수 없다. $\nu - c$와 $\nu + c$의 부호가 다르므로, $H$의 값을 그대로 둔 채 $(Q_1, P_1)$과 $(Q_2, P_2)$가 함께 얼마든지 커질 수 있기 때문이다. 유계라는 결론은 $Q_1^2 + P_1^2$과 $Q_2^2 + P_2^2$이 따로 보존되는 데서 나온다. 윌리엄슨 정리의 양의 정부호 가정이 깨져도 모든 해가 유계인 일이 있다. $|c| = \nu$이면 두 쌍의 좌표 가운데 하나는 움직이지 않는다.
:::

:::exercise[거리마다 다르게 돌리기와 늘이기]
$n$은 자연수이고, $\mathbb{J} = \mathbb{J}_n$이다.

1. $\alpha : \mathbb{R} \to \mathbb{R}$가 연속미분가능하다고 하자. $r = \lVert x \rVert^2$이라 쓸 때
   $$
   \begin{aligned}
   \Psi(x) &= \cos(\alpha(r))\,x \\
   &\quad + \sin(\alpha(r))\,\mathbb{J}x
   \end{aligned}
   $$
   로 정한 $\Psi : \mathbb{R}^{2n} \to \mathbb{R}^{2n}$이 정준변환임을, $\Psi$가 시각 $1$의 흐름이 되는 해밀토니안을 찾아 보여라.
2. $\beta : (0, \infty) \to (0, \infty)$가 연속미분가능하고, 원점을 뺀 $\mathbb{R}^{2n}$에서 $\Phi(x) = \beta(\lVert x \rVert^2)x$라 하자. $\Phi$가 심플렉틱 조건을 만족하는 $\beta$를 $n = 1$일 때와 $n \ge 2$일 때 각각 모두 구하라.
:::

:::solution
**1.** $H(x) = \tfrac{1}{2}\int_0^{\lVert x \rVert^2} \alpha$로 둔다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 연쇄 법칙에 의해 $\operatorname{grad} H(x) = \alpha(\lVert x \rVert^2)x$이고, 이것이 연속미분가능하므로 $H$는 두 번 연속미분가능하다. 해밀턴 방정식은
$$
x' = \alpha(\lVert x \rVert^2)\,\mathbb{J}x
$$
이다. $x \in \mathbb{R}^{2n}$을 고정하고 $\mu = \alpha(\lVert x \rVert^2)$,
$$
y(t) = \cos(\mu t)\,x + \sin(\mu t)\,\mathbb{J}x
$$
라 하자. $\langle x, \mathbb{J}x \rangle = 0$이고 $\lVert \mathbb{J}x \rVert = \lVert x \rVert$이므로 $\lVert y(t) \rVert = \lVert x \rVert$이다. $\mathbb{J}\mathbb{J} = -I_{2n}$이므로
$$
\begin{aligned}
y'(t) &= \mu\bigl(-\sin(\mu t)\,x + \cos(\mu t)\,\mathbb{J}x\bigr) \\
&= \mu\,\mathbb{J}y(t) \\
&= \alpha(\lVert y(t) \rVert^2)\,\mathbb{J}y(t)
\end{aligned}
$$
이고 $y(0) = x$이다. 따라서 $y$는 $x$에서 출발한 해이고 모든 실수에서 정의된다. $\Psi(x) = y(1)$이므로 $\Psi$는 시각 $1$의 흐름이고, [[hamiltonian-flow-is-canonical|해밀턴 흐름은 정준변환]]의 (2)에 의해 $\mathbb{R}^{2n}$에서 $\mathbb{R}^{2n}$으로의 정준변환이다.

**2.** $r = \lVert x \rVert^2$이라 하면
$$
\begin{aligned}
&D\Phi(x)w \\
&\quad = \beta(r)w + 2\beta'(r)\langle x, w \rangle x
\end{aligned}
$$
이다. $\langle x, \mathbb{J}x \rangle = 0$이므로 $D\Phi(x)x = (\beta + 2r\beta')x$, $D\Phi(x)\mathbb{J}x = \beta\,\mathbb{J}x$이고
$$
\begin{aligned}
&\omega_0(D\Phi(x)x, D\Phi(x)\mathbb{J}x) \\
&\quad = \beta(\beta + 2r\beta')\,\omega_0(x, \mathbb{J}x)
\end{aligned}
$$
이다. $\omega_0(x, \mathbb{J}x) = \langle x, \mathbb{J}\mathbb{J}x \rangle = -r \ne 0$이므로, 심플렉틱 조건이 성립하면 [[symplectic-matrix|심플렉틱 행렬]]의 (1)에 의해
$$
\begin{aligned}
1 &= \beta(r)^2 + 2r\beta(r)\beta'(r) \\
&= (r\beta(r)^2)'
\end{aligned}
$$
이다. $r$은 모든 양수가 될 수 있으므로 $(0, \infty)$에서 $r\beta(r)^2 = r + C$인 실수 $C$가 있다.

**$n = 1$일 때.** $x$, $\mathbb{J}x$는 $\mathbb{R}^2$의 기저이고 $\omega_0$은 교대형식이므로 위의 등식은 심플렉틱 조건과 같은 말이다. $\beta$의 값이 양수이려면 모든 $r > 0$에서 $r + C > 0$, 곧 $C \ge 0$이어야 한다. 따라서 답은
$$
\beta(r) = \sqrt{1 + \frac{C}{r}} \qquad (C \ge 0)
$$
이다. 이때 $\lVert \Phi(x) \rVert^2 = \lVert x \rVert^2 + C$이고 방향은 그대로이므로 $\Phi$는 단사이며, 원점을 뺀 평면을 $\{y : \lVert y \rVert^2 > C\}$로 옮기는 정준변환이다. 구멍의 크기를 바꾸면서도 넓이를 지킨다.

**$n \ge 2$일 때.** $x$와 $\mathbb{J}x$의 생성의 직교 여공간은 $2n - 2 \ge 2$차원이므로 [[orthogonal-complement|직교 여공간]]의 (4)에 의해 둘과 직교하는 $v \ne 0$이 있다. $w = \mathbb{J}v$라 하면 $\langle x, w \rangle = -\langle \mathbb{J}x, v \rangle = 0$이다. 따라서 $D\Phi(x)v = \beta v$, $D\Phi(x)w = \beta w$이고
$$
\begin{aligned}
&\omega_0(D\Phi(x)v, D\Phi(x)w) \\
&\quad = \beta(r)^2\omega_0(v, w)
\end{aligned}
$$
이다. $\omega_0(v, \mathbb{J}v) = -\lVert v \rVert^2 \ne 0$이므로 심플렉틱 조건에서 $\beta(r)^2 = 1$, 곧 $\beta = 1$이다. $\beta = 1$이면 $\Phi$는 항등사상이고 조건을 만족한다. 답은 상수함수 $1$뿐이다.

$n \ge 2$에서도 부피만 보존하는 것은 더 있다. $D\Phi(x)$는 $x$를 $\beta + 2r\beta'$배, $x$와 직교하는 벡터를 $\beta$배 하므로 행렬식은 $\beta^{2n-1}(\beta + 2r\beta')$이고, $\beta(r) = (1 + r^{-n})^{1/(2n)}$이면 $r^n\beta^{2n} = r^n + 1$을 미분해 이 값이 $1$임을 안다.
:::

:::exercise[한 걸음씩 가는 두 가지 계산법]
$W : \mathbb{R}^n \to \mathbb{R}$는 두 번 연속미분가능하고 $h > 0$이다. $H = \tfrac{1}{2}\lVert p \rVert^2 + W(q)$의 해밀턴 방정식을 시간 $h$만큼 어림해 따라가는 사상 둘을 생각한다. $P = p - h\operatorname{grad} W(q)$라 할 때
$$
\begin{aligned}
\Phi(q, p) &= (q + hp,\ P), \\
\Psi(q, p) &= (q + hP,\ P)
\end{aligned}
$$
이다. $\Phi$는 처음의 운동량으로 자리를 옮기고 $\Psi$는 새 운동량으로 자리를 옮긴다.

1. $\Psi$의 생성함수를 찾아 $\Psi$가 $\mathbb{R}^{2n}$에서 $\mathbb{R}^{2n}$으로의 정준변환임을 보여라.
2. $\Phi$가 심플렉틱 조건을 만족하는 $W$를 모두 구하라.
3. $n = 1$, $W(q) = \tfrac{1}{2}q^2$, $0 < h < 2$라 하자. $G(q, p) = q^2 - hqp + p^2$이 $G \circ \Psi = G$를 만족함을 보이고, $x \ne 0$일 때 자연수 $m$이 커짐에 따라 $\Psi^m(x)$와 $\Phi^m(x)$의 노름이 어떻게 되는지 견주어라.
:::

:::solution
**1.** $\mathbb{R}^{2n}$에서
$$
\begin{aligned}
&S(q, P) = \langle q, P \rangle \\
&\quad + h\bigl(\tfrac{1}{2}\lVert P \rVert^2 + W(q)\bigr)
\end{aligned}
$$
라 하자. $S$는 두 번 연속미분가능하고 $S_{qP} = I_n$이다. [[generating-function-of-a-canonical-transformation|점변환과 생성함수]]의 (2)의 두 사상은
$$
\begin{aligned}
A(q, P) &= (q,\ P + h\operatorname{grad} W(q)), \\
B(q, P) &= (q + hP,\ P)
\end{aligned}
$$
이고, 둘 다 $\mathbb{R}^{2n}$에서 $\mathbb{R}^{2n}$으로의 전단사이다. 역은 $(q, p)$를 $(q, p - h\operatorname{grad} W(q))$로, $(Q, P)$를 $(Q - hP, P)$로 보낸다. 따라서 (2)를 $k = 1$로 쓰면 $x$를 $B(A^{-1}(x))$로 보내는 사상은 정준변환이다. $A^{-1}(q, p) = (q, P)$이고 $P = p - h\operatorname{grad} W(q)$이므로 이 사상은 $\Psi$이다.

**2.** $K = \operatorname{Hess} W(q)$라 하면
$$
[D\Phi(q, p)] = \begin{pmatrix} I_n & hI_n \\ -hK & I_n \end{pmatrix}
$$
이다. [[symplectic-matrix|심플렉틱 행렬]]의 (3)의 조건에서 $A^TC = -hK$와 $B^TD = hI_n$은 대칭이고
$$
A^TD - C^TB = I_n + h^2K
$$
이므로, 심플렉틱인 것은 정확히 $K = O$일 때이다. 모든 점에서 $\operatorname{Hess} W = O$이면 $\operatorname{grad} W$의 편도함수가 모두 $0$이므로 [[zero-derivative-on-connected-open-set]]에 의해 $\operatorname{grad} W$는 어떤 상수 $a$이다. 그러면 $W(q) - \langle a, q \rangle$의 그래디언트가 $0$이므로, 다시 같은 정리에 의해 $W(q) = \langle a, q \rangle + b$인 실수 $b$가 있다. 거꾸로 이런 $W$에서는 $\operatorname{Hess} W = O$이다. 답은 이 꼴의 함수뿐이고, 힘이 일정한 경우이다.

**3.** $\Psi(q, p) = (Q, P)$이면 $P = p - hq$, $Q = q + hP$이므로
$$
\begin{aligned}
G(Q, P) &= Q(Q - hP) + P^2 \\
&= Qq + P^2 \\
&= q^2 + P(hq + P) \\
&= q^2 + Pp \\
&= q^2 - hqp + p^2
\end{aligned}
$$
이다. $2|qp| \le q^2 + p^2$이므로
$$
\begin{aligned}
&\bigl(1 - \tfrac{h}{2}\bigr)(q^2 + p^2) \le G(q, p) \\
&\qquad \le \bigl(1 + \tfrac{h}{2}\bigr)(q^2 + p^2)
\end{aligned}
$$
이다. $0 < h < 2$이므로 왼쪽의 계수는 양수이고, $G(\Psi^m(x)) = G(x)$에서 모든 $m$에 대하여
$$
\begin{aligned}
\frac{2 - h}{2 + h}\lVert x \rVert^2 &\le \lVert \Psi^m(x) \rVert^2 \\
&\le \frac{2 + h}{2 - h}\lVert x \rVert^2
\end{aligned}
$$
이다. 노름은 두 양수 사이에 머문다.

한편
$$
\begin{aligned}
\lVert \Phi(q, p) \rVert^2 &= (q + hp)^2 + (p - hq)^2 \\
&= (1 + h^2)(q^2 + p^2)
\end{aligned}
$$
이므로 $\lVert \Phi^m(x) \rVert^2 = (1 + h^2)^m\lVert x \rVert^2$이고, 이것은 끝없이 커진다. 원래 방정식의 해는 노름이 일정하다. 한 걸음만 보면 두 사상의 자리의 차이는 $h^2q$뿐이지만, 정준변환인 쪽은 걸음을 되풀이해도 멀어지지 않는다.
:::

:::exercise[두 자리의 합으로 나눈 운동에너지]
$\mathcal{D} = \{(q, p) \in \mathbb{R}^4 : q_1 + q_2 > 0\}$에서
$$
H(q, p) = \frac{p_1^2 + p_2^2}{2(q_1 + q_2)}
$$
이라 하자.

1. $\alpha = (E, a)$라 하고 $E > 0$, $Eq_1 + a > 0$, $Eq_2 - a > 0$인 $(q, \alpha)$ 전체의 집합 $\mathcal{N}_1$에서
   $$
   \begin{aligned}
   \mathscr{S} &= \frac{1}{3E}\bigl(2Eq_1 + 2a\bigr)^{3/2} \\
   &\quad + \frac{1}{3E}\bigl(2Eq_2 - 2a\bigr)^{3/2}
   \end{aligned}
   $$
   이라 하자. $\mathscr{S}$가 [[complete-integral-in-several-variables|완전적분으로 풀기]]의 (5)의 조건을 $h(\alpha) = E$로 만족함을 보여라.
2. $F = \tfrac{1}{2}p_1^2 - q_1H$가 $x' = X_H(x)$의 제일적분임을 보여라.
3. $(q, p) : I \to \mathcal{D}$가 구간 $I$ 위의 해이고 언제나 $p_1 > 0$, $p_2 > 0$이라 하자. $\mathscr{S}$를 써서 $p_1 - p_2$가 일정함을 보이고, 자리 $q$가 직선이나 포물선 위를 움직임을 보여라.
:::

:::solution
**1.** $u = (2Eq_1 + 2a)^{1/2}$, $w = (2Eq_2 - 2a)^{1/2}$이라 하면 $\mathcal{N}_1$에서 $u$, $w$는 양수이고 $\mathscr{S} = (u^3 + w^3)/(3E)$은 두 번 연속미분가능하다. $u^2$은 $q_1$로, $w^2$은 $q_2$로 미분하면 $2E$이므로
$$
\mathscr{S}_{q_1} = u, \quad \mathscr{S}_{q_2} = w
$$
이다. $u^2 + w^2 = 2E(q_1 + q_2) > 0$이므로 $(q, \mathscr{S}_q) \in \mathcal{D}$이고
$$
H(q, \mathscr{S}_q) = \frac{u^2 + w^2}{2(q_1 + q_2)} = E
$$
이다. 또 $u_E = q_1/u$, $u_a = 1/u$, $w_E = q_2/w$, $w_a = -1/w$이므로
$$
\begin{aligned}
\det \mathscr{S}_{q\alpha} &= \frac{q_1}{u}\cdot\Bigl(-\frac{1}{w}\Bigr) - \frac{1}{u}\cdot\frac{q_2}{w} \\
&= -\frac{q_1 + q_2}{uw} \ne 0
\end{aligned}
$$
이다.

**2.** $H_{p_1} = p_1/(q_1 + q_2)$이고 $H_{q_1} = H_{q_2} = -H/(q_1 + q_2)$이므로 $\{q_1, H\} = p_1/(q_1 + q_2)$, $\{p_1, H\} = H/(q_1 + q_2)$이다. [[poisson-bracket|푸아송 괄호]]의 (2)에 의해
$$
\begin{aligned}
\{F, H\} &= p_1\{p_1, H\} - H\{q_1, H\} \\
&= \frac{p_1H - Hp_1}{q_1 + q_2} = 0
\end{aligned}
$$
이다. [[first-integrals-and-hamiltonian-symmetry|제일적분과 해밀토니안의 대칭]]의 (1)에 의해 $F$는 제일적분이다.

**3.** 해를 따라 $H$와 $F$는 일정하다. 그 값을 $E$, $a$라 하자. $p_1 > 0$이므로 $E > 0$이다. $F = a$에서 $Eq_1 + a = \tfrac{1}{2}p_1^2 > 0$이고
$$
\begin{aligned}
Eq_2 - a &= E(q_1 + q_2) - (Eq_1 + a) \\
&= \tfrac{1}{2}(p_1^2 + p_2^2) - \tfrac{1}{2}p_1^2 \\
&= \tfrac{1}{2}p_2^2 > 0
\end{aligned}
$$
이다. 따라서 $\alpha = (E, a)$로 두면 모든 $t \in I$에서 $(q(t), \alpha) \in \mathcal{N}_1$이고, $p_1$, $p_2$가 양수이므로 $p(t) = \mathscr{S}_q(q(t), \alpha)$이다. 완전적분으로 풀기의 (5)의 (i)에 의해 $\mathscr{S} - tE$는 완전적분이고, 그 (3)에 의해 $\mathscr{S}_a(q(t), \alpha)$는 일정하다. 그런데
$$
\mathscr{S}_a = \frac{1}{E}(u - w) = \frac{p_1 - p_2}{E}
$$
이므로 $\kappa = p_1 - p_2$는 일정하다.

$X = q_1 + q_2$, $Y = q_1 - q_2$라 하자. $p_1^2 = 2Eq_1 + 2a$, $p_2^2 = 2Eq_2 - 2a$를 빼고 더하면
$$
\begin{aligned}
\kappa(p_1 + p_2) &= 2EY + 4a, \\
\kappa^2 + (p_1 + p_2)^2 &= 2(p_1^2 + p_2^2) \\
&= 4EX
\end{aligned}
$$
이다.

$\kappa = 0$이면 첫 식에서 $Y = -2a/E$이므로 $q$는 직선 $q_1 - q_2 = -2a/E$ 위를 움직인다. $\kappa \ne 0$이면 첫 식의 $p_1 + p_2$를 둘째 식에 넣어
$$
X = \frac{\kappa^2}{4E} + \frac{E}{\kappa^2}\Bigl(Y + \frac{2a}{E}\Bigr)^2
$$
을 얻는다. $(X, Y)$는 $q$를 직교변환하고 $\sqrt{2}$배 한 것이므로 이것은 축이 직선 $q_1 = q_2$와 평행한 포물선이다.

$H_{q_1} = H_{q_2}$에서 $p_1' = p_2'$임을 알아채면 $\kappa$가 일정한 것은 바로 나온다. 완전적분은 그런 것을 알아채지 않아도 이 양을 내놓는다.
:::

:::exercise[자기장이 든 2-형식과 다르부 좌표]
$B : \mathbb{R}^2 \to \mathbb{R}$는 매끄러운 함수이고 $b = B_{q_2}$이다. $\mathbb{R}^4$에서 $b$와 $B$를 $(q, p)$의 함수로 보고
$$
\begin{aligned}
\omega &= dq_1 \wedge dp_1 + dq_2 \wedge dp_2 \\
&\quad + b(q)\,dq_1 \wedge dq_2
\end{aligned}
$$
라 하자.

1. $\omega$가 $\mathbb{R}^4$ 위의 심플렉틱 형식임을 보여라. 점 $x$에서 $\omega(x)(v, w) = \langle v, A(x)w \rangle$인 반대칭행렬을 $A(x)$라 할 때, $A(x)$에 대한 [[skew-symmetric-normal-form|반대칭행렬의 표준꼴]]의 두 수 $d_1 \le d_2$를 구하라.
2. $Q = q$, $P_1 = p_1 + B(q)$, $P_2 = p_2$가 $\mathbb{R}^4$ 전체에서 $\omega$의 다르부 좌표임을 보여라.
3. $(Q, P)$를 짝지은 좌표로 보고 해밀토니안을 $K(Q, P) = \tfrac{1}{2}\bigl((P_1 - B(Q))^2 + P_2^2\bigr)$이라 하자. 이 $K$는 $\tfrac{1}{2}\lVert p \rVert^2$을 새 좌표로 적은 것이다. $K$의 해밀턴 방정식의 해를 따라 $q$가 만족하는 2계 방정식을 구하라.
:::

:::solution
**1.** 상수 형식의 외미분은 $0$이고 $d(b\,dq_1 \wedge dq_2) = db \wedge dq_1 \wedge dq_2$이다([[exterior-derivative|외미분]]의 (6)). $b$는 $q$만의 함수이므로 $db = b_{q_1}dq_1 + b_{q_2}dq_2$이고, 같은 $1$-형식이 두 번 나오는 쐐기곱은 $0$이므로 $d\omega = 0$이다. $\omega$는 매끄러운 닫힌 형식이다.

$dq_1 \wedge dq_2$의 $(v, w)$에서의 값은 $v_1w_2 - v_2w_1$이므로, $\mathbb{J}_1 = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$로 쓰면
$$
A = \begin{pmatrix} b\mathbb{J}_1 & I_2 \\ -I_2 & O \end{pmatrix}
$$
이다. $w$의 앞의 두 값을 $w_q$, 뒤의 두 값을 $w_p$라 하면 $Aw = 0$에서 아래 블록으로 $w_q = 0$, 이어서 위 블록으로 $w_p = 0$이다. 따라서 $A$는 가역이다. 모든 $w$에서 $\omega(x)(v, w) = 0$이면 $v$는 $A$의 상 $\mathbb{R}^4$ 전체와 직교하므로 $v = 0$이다. 그러므로 $\omega$는 모든 점에서 비퇴화이고 심플렉틱 형식이다.

$s$가 실수이고 $Y = b\mathbb{J}_1 - sI_2$라 하자. 오른쪽에서 두 행렬을 차례로 곱하면
$$
\begin{aligned}
&\begin{pmatrix} Y & I_2 \\ -I_2 & -sI_2 \end{pmatrix}\begin{pmatrix} I_2 & O \\ -Y & I_2 \end{pmatrix} \\
&\quad = \begin{pmatrix} O & I_2 \\ sY - I_2 & -sI_2 \end{pmatrix}, \\
&\begin{pmatrix} O & I_2 \\ sY - I_2 & -sI_2 \end{pmatrix}\begin{pmatrix} O & -I_2 \\ I_2 & O \end{pmatrix} \\
&\quad = \begin{pmatrix} I_2 & O \\ -sI_2 & I_2 - sY \end{pmatrix}
\end{aligned}
$$
이다. 첫째로 곱한 행렬의 행렬식은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (3)에 의해 $1$이다. 둘째로 곱한 행렬은 $\mathbb{J}_2^T$이고 [[symplectic-matrix|심플렉틱 행렬]]의 (2), (5)에 의해 행렬식이 $1$이다. 따라서 다시 블록 삼각행렬의 행렬식의 (3)에 의해
$$
\begin{aligned}
&\det(A - sI_4) = \det(I_2 - sY) \\
&\quad = \det\begin{pmatrix} 1 + s^2 & -sb \\ sb & 1 + s^2 \end{pmatrix} \\
&\quad = s^4 + (b^2 + 2)s^2 + 1
\end{aligned}
$$
이다. 반대칭행렬의 표준꼴의 (3), (4)에 의해 이것은 $(s^2 + d_1^2)(s^2 + d_2^2)$이므로
$$
d_1d_2 = 1, \quad d_1^2 + d_2^2 = b^2 + 2
$$
이다. 따라서 $(d_2 - d_1)^2 = b^2$, $(d_2 + d_1)^2 = b^2 + 4$이고
$$
\begin{aligned}
d_1 &= \tfrac{1}{2}\bigl(\sqrt{b^2 + 4} - |b|\bigr), \\
d_2 &= \tfrac{1}{2}\bigl(\sqrt{b^2 + 4} + |b|\bigr)
\end{aligned}
$$
이다. $b = 0$이면 둘 다 $1$이다.

**2.** $(q, p)$를 $(Q, P)$로 보내는 사상은 매끄럽고, 역은 $(Q, P)$를 $(Q, P_1 - B(Q), P_2)$로 보내는 매끄러운 사상이다. 따라서 $\mathbb{R}^4$에서 $\mathbb{R}^4$로의 매끄러운 미분동형이다. $dP_1 = dp_1 + B_{q_1}dq_1 + b\,dq_2$이므로
$$
\begin{aligned}
&dQ_1 \wedge dP_1 + dQ_2 \wedge dP_2 \\
&\quad = dq_1 \wedge dp_1 + b\,dq_1 \wedge dq_2 \\
&\qquad + dq_2 \wedge dp_2 \\
&\quad = \omega
\end{aligned}
$$
이다. [[darboux-theorem|다르부 정리]]의 (2)의 뜻으로 $Q_1$, $Q_2$, $P_1$, $P_2$는 다르부 좌표이다. 1의 $d_1$, $d_2$는 점마다 다를 수 있지만 다르부 좌표에서는 보이지 않는다. 그 수는 내적까지 함께 볼 때의 것이다.

**3.** $p_1 = P_1 - B(Q)$, $p_2 = P_2$라 쓰면 해밀턴 방정식은
$$
\begin{aligned}
Q_1' &= p_1, & P_1' &= p_1B_{q_1}(Q), \\
Q_2' &= p_2, & P_2' &= p_1b(Q)
\end{aligned}
$$
이다. $q = Q$이므로 $q' = p$이고
$$
\begin{aligned}
p_1' &= P_1' - B_{q_1}q_1' - b\,q_2' \\
&= -b\,p_2, \\
p_2' &= b\,p_1
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
q_1'' &= -b(q)\,q_2', \\
q_2'' &= b(q)\,q_1'
\end{aligned}
$$
이다. 힘은 언제나 속도와 직교하고 세기는 $|b|$와 속력의 곱이다. 방정식에는 $b$만 남고 $B$는 나타나지 않는다.
:::
