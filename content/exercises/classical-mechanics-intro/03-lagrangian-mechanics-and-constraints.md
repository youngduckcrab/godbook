---
written_by: Claude
status: reviewed
sources:
  - ref: brauner-analytical-mechanics
    loc: "Section 1.1.2, 식 (1.7)과 그 앞뒤 (p.25) — 문제 '같은 해를 주는 두 라그랑지언과 순환 좌표'의 1과 같은 사실(시간에 대한 전미분을 더해도 라그랑주 방정식이 같다). 문헌은 작용의 관계로 설명한다. 2의 순환 좌표에 관한 물음은 따로 더한 것이다"
added: 2026-12-30
---

:::exercise[기울어진 평면에 매인 질점]
$n \in \mathbb{R}^3$이 단위벡터이고 $m_0$, $\gamma$가 양수라 하자. 질량이 $m_0$인 질점이 힘 $-m_0\gamma e_3$을 받으며 평면 $M = \{x \in \mathbb{R}^3 : \langle n, x \rangle = 0\}$에 매여 움직인다. $n_3 = \langle n, e_3 \rangle$으로 쓴다.

1. 구속 승수와 구속력을 구하고, 매인 운동의 식을 처음 상태 $a \frown b$로 나타내어라.
2. $\lvert n_3 \rvert < 1$이고 $H$가 양수라 하자. 정지 상태에서 놓은 질점의 높이 $y_3$이 $H$만큼 낮아지는 데 걸리는 시간과 그때의 속력을 구하라. 둘 가운데 평면의 기울기에 따라 달라지지 않는 것은 무엇인가?
:::

:::solution
**1.** $g(x) = \langle n, x \rangle$로 두면 $Dg(x)$는 $n$을 행으로 쓴 $1 \times 3$ 행렬이고 전사이다. $g$의 이계 편도함수는 모두 $0$이다. [[constraint-force-and-existence|구속력과 매인 운동의 존재]]의 기호로 $\mathsf{S} = \frac{1}{m_0}\langle n, n \rangle = \frac{1}{m_0}$이므로
$$
\begin{aligned}
\lambda &= -m_0\Bigl(0 + \frac{1}{m_0}\langle n, -m_0\gamma e_3 \rangle\Bigr) \\
&= m_0\gamma n_3
\end{aligned}
$$
이다. 그 항목의 (2)에 의해 구속력은 $m_0\gamma n_3n$이고, 매인 운동은
$$
y'' = -\gamma(e_3 - n_3n)
$$
을 만족한다. 두 번 적분하면
$$
y(t) = a + tb - \tfrac{1}{2}\gamma t^2(e_3 - n_3n)
$$
이다($0$에서의 처음 상태가 $a \frown b$, $a \in M$, $\langle n, b \rangle = 0$). $\langle n, e_3 - n_3n \rangle = 0$이므로 이 곡선은 실제로 $M$에 있다.

**2.** $b = 0$이면 $y_3(t) = a_3 - \frac{1}{2}\gamma t^2(1 - n_3^2)$이다. 이것이 $a_3 - H$가 되는 시각은
$$
t = \sqrt{\frac{2H}{\gamma(1 - n_3^2)}}
$$
이고, 평면의 기울기에 따라 달라진다. 평면이 수평에 가까워 $\lvert n_3 \rvert$가 $1$에 가까우면 오래 걸린다.

속력은 [[constrained-motion|매인 운동]]의 (2)의 (i)에서 에너지 $\frac{1}{2}m_0\lVert y' \rVert^2 + m_0\gamma y_3$이 상수이므로 $\frac{1}{2}\lVert y' \rVert^2 = \gamma H$, 곧 $\lVert y' \rVert = \sqrt{2\gamma H}$이다. 이것은 기울기에 무관하다. 위의 식으로 확인하면 $\lVert e_3 - n_3n \rVert^2 = 1 - n_3^2$이므로
$$
\gamma t\sqrt{1 - n_3^2} = \sqrt{2\gamma H}
$$
로 같다.
:::

:::exercise[같은 해를 주는 두 라그랑지언과 순환 좌표]
$\mathcal{L}$이 $\mathbb{R}^{1+2n}$의 열린집합 $\mathcal{D}$ 위의 라그랑지언이고 $f : \mathbb{R}^n \to \mathbb{R}$가 세 번 연속미분가능하다고 하자. $\mathcal{D}$에서
$$
\begin{aligned}
\hat{\mathcal{L}}(t, q, v) &= \mathcal{L}(t, q, v) \\
&\quad + \langle \operatorname{grad} f(q), v \rangle
\end{aligned}
$$
로 정한다.

1. $\hat{\mathcal{L}}$은 라그랑지언이고, $\mathcal{L}$과 $\hat{\mathcal{L}}$의 라그랑주 방정식의 해가 같음을 보여라.
2. $n = 1$, $\mathcal{D} = \mathbb{R}^3$, $\mathcal{L}(t, q, v) = \frac{1}{2}v^2$, $f(q) = \frac{1}{2}q^2$이라 하자. $q$는 $\mathcal{L}$의 순환 좌표이지만 $\hat{\mathcal{L}}$의 순환 좌표가 아님을 보여라. $\hat{\mathcal{L}}_v$는 해를 따라 상수인가?
:::

:::solution
**1.** 더한 항 $\langle \operatorname{grad} f(q), v \rangle = \sum_j \partial_jf(q)v_j$는 두 번 연속미분가능하므로 $\hat{\mathcal{L}}$과 $\hat{\mathcal{L}}_v$는 연속미분가능하다. 곧 $\hat{\mathcal{L}}$은 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 뜻의 라그랑지언이다.

$\mathcal{D}$ 안에 있는 두 번 연속미분가능한 곡선 $q$를 잡자. $\hat{\mathcal{L}}_{v_i} = \mathcal{L}_{v_i} + \partial_if(q)$이므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]에 의해
$$
\begin{aligned}
&\bigl(\hat{\mathcal{L}}_{v_i}(t, q, q')\bigr)' \\
&\quad = \bigl(\mathcal{L}_{v_i}(t, q, q')\bigr)' \\
&\qquad + \sum_{j=1}^{n} \partial_j\partial_if(q)\,q_j'
\end{aligned}
$$
이고
$$
\begin{aligned}
&\hat{\mathcal{L}}_{q_i}(t, q, q') \\
&\quad = \mathcal{L}_{q_i}(t, q, q') \\
&\qquad + \sum_{j=1}^{n} \partial_i\partial_jf(q)\,q_j'
\end{aligned}
$$
이다. 이계 편도함수는 순서를 바꾸어도 같으므로 두 합은 같다. 따라서
$$
\begin{aligned}
&\bigl(\hat{\mathcal{L}}_v\bigr)' - \hat{\mathcal{L}}_q \\
&\quad = \bigl(\mathcal{L}_v\bigr)' - \mathcal{L}_q
\end{aligned}
$$
가 곡선마다 성립하고, 두 방정식의 해는 같다.

**2.** $\mathcal{L}_q = 0$이므로 $q$는 $\mathcal{L}$의 순환 좌표이다. $\hat{\mathcal{L}}(t, q, v) = \frac{1}{2}v^2 + qv$이고 $\hat{\mathcal{L}}_q = v$는 $v \ne 0$인 점에서 $0$이 아니므로 $q$는 $\hat{\mathcal{L}}$의 순환 좌표가 아니다.

$\hat{\mathcal{L}}_v = v + q$이다. 두 방정식의 해는 $q'' = 0$의 해이고, 예컨대 $q(t) = t$를 따라 $\hat{\mathcal{L}}_v$의 값은 $1 + t$이다. 상수가 아니다.

순환 좌표인지는 해의 집합이 아니라 라그랑지언의 식에 달린 성질이다. 해가 같으므로 $\mathcal{L}$로 찾은 보존량 $q'$은 $\hat{\mathcal{L}}$의 해에서도 상수이지만, $\hat{\mathcal{L}}$의 식에서는 [[cyclic-coordinates-and-reduction|순환 좌표와 줄이기]]의 (1)로 찾을 수 없다.
:::

:::exercise[지수함수로 좌표를 바꾸어 푸는 방정식]
$(0, \infty)$에서 자연 라그랑지언
$$
\mathcal{L}(q, v) = \frac{v^2}{2q^2} - \tfrac{1}{2}(\ln q)^2
$$
을 생각한다.

1. 라그랑주 방정식이 $qq'' = (q')^2 - q^2\ln q$와 같음을 보여라.
2. $q = \exp(u)$로 좌표를 바꾸어, $q(0) = q_0 > 0$, $q'(0) = v_0$인 최대 해를 구하라.
3. 상수가 아닌 최대 해마다 가장 작은 값과 가장 큰 값의 곱이 $1$임을 보여라.
:::

:::solution
**1.** $\mathcal{L}_v = v/q^2$이고 $\mathcal{L}_q = -v^2/q^3 - (\ln q)/q$이다. 해를 따라
$$
\begin{aligned}
\Bigl(\frac{q'}{q^2}\Bigr)' &= \frac{q''}{q^2} - \frac{2(q')^2}{q^3} \\
&= -\frac{(q')^2}{q^3} - \frac{\ln q}{q}
\end{aligned}
$$
이고, 양변에 $q^3$을 곱해 정리하면 적힌 식이다. 거꾸로 적힌 식을 $q^3$으로 나누면 라그랑주 방정식이 된다.

**2.** $\psi(u) = \exp(u)$는 $\mathbb{R}$에서 $(0, \infty)$로의 전단사이고, 몇 번이든 연속미분가능하며 역함수 $\ln$도 그렇다. [[coordinate-invariance-of-lagrange-equations|라그랑주 방정식의 좌표 불변성]]의 (5)에 의해 바꾼 라그랑지언은 질량 행렬이 $\exp(u)^2 \cdot \exp(u)^{-2} = 1$, 퍼텐셜 에너지가 $\frac{1}{2}u^2$인 자연 라그랑지언
$$
\tilde{\mathcal{L}}(u, w) = \tfrac{1}{2}w^2 - \tfrac{1}{2}u^2
$$
이다. [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 (7)에 의해 그 해는 $u'' = -u$의 해이다. $0$에서의 처음 상태가 $(\alpha, \beta)$인 해는
$$
u(t) = \alpha\cos t + \beta\sin t
$$
이고 $\mathbb{R}$에서 정의된다.

라그랑주 방정식의 좌표 불변성의 (4)에 의해 $q = \exp \circ u$는 $\mathcal{L}$의 해이고, $q(0) = \exp(\alpha)$, $q'(0) = \exp(\alpha)\beta$이다. $\alpha = \ln q_0$, $\beta = v_0/q_0$으로 잡으면
$$
\begin{aligned}
q(t) = \exp\Bigl(&(\ln q_0)\cos t \\
&+ \frac{v_0}{q_0}\sin t\Bigr)
\end{aligned}
$$
가 $\mathbb{R}$에서 정의된 해이고, 자연 라그랑지언과 라그랑주 방정식의 (5)의 (i)에 의해 이것이 최대 해이다.

**3.** 2의 $u$는 $u(t + \pi) = -u(t)$를 만족한다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)). 주기함수인 연속함수 $u$는 최댓값 $\rho$를 갖고, $u(t + \pi) = -u(t)$이므로 최솟값은 $-\rho$이다. $\exp$는 순증가이므로 $q$의 가장 큰 값은 $\exp(\rho)$, 가장 작은 값은 $\exp(-\rho)$이고 그 곱은 $1$이다.
:::

:::exercise[막대로 이은 두 질점]
질량이 $m_1$, $m_2$이고 힘을 받지 않는 두 질점이 길이가 $\ell > 0$인 막대로 이어져 있다고 하자. 곧 $\mathbb{R}^6$에서 질량 행렬이 질점계의 것이고 힘이 $0$이며
$$
M = \{a_1 \frown a_2 : \lVert a_1 - a_2 \rVert = \ell\}
$$
에 매인 운동을 생각한다. $c$는 질량중심, $x = y_1 - y_2$이고 $\mu = m_1m_2/(m_1 + m_2)$이다.

1. $c'' = 0$이고 $\lVert x' \rVert$가 상수임을 보여라.
2. 첫째 질점이 받는 구속력의 크기가 $\mu\lVert x' \rVert^2/\ell$임을 보여라.
3. $\omega = \lVert x' \rVert/\ell$이라 하자. $x$의 식을 $x(0)$, $x'(0)$, $\omega$로 나타내어라.
:::

:::solution
**1.** $g(a_1 \frown a_2) = \frac{1}{2}(\lVert a_1 - a_2 \rVert^2 - \ell^2)$으로 두면
$$
\begin{aligned}
&Dg(a_1 \frown a_2)(h_1 \frown h_2) \\
&\quad = \langle a_1 - a_2,\ h_1 - h_2 \rangle
\end{aligned}
$$
이고, $M$에서는 $a_1 \ne a_2$이므로 전사이다. [[constraint-force-and-existence|구속력과 매인 운동의 존재]]의 (2)에 의해 매인 운동에는 함수 $\lambda$가 있어
$$
m_1y_1'' = \lambda x, \qquad m_2y_2'' = -\lambda x
$$
이다. 더하면 $(m_1 + m_2)c'' = 0$이고, 각각을 $m_1$, $m_2$로 나누어 빼면
$$
x'' = \frac{\lambda}{\mu}\,x
$$
이다. $\lVert x \rVert^2 = \ell^2$을 미분하면 $\langle x, x' \rangle = 0$이므로
$$
\bigl(\lVert x' \rVert^2\bigr)' = 2\langle x', x'' \rangle = \frac{2\lambda}{\mu}\langle x', x \rangle = 0
$$
이고 $\lVert x' \rVert$는 상수이다.

**2.** $\langle x, x' \rangle = 0$을 다시 미분하면 $\lVert x' \rVert^2 + \langle x, x'' \rangle = 0$이다. $\langle x, x'' \rangle = \lambda\ell^2/\mu$이므로
$$
\lambda = -\frac{\mu\lVert x' \rVert^2}{\ell^2}
$$
이다. 첫째 질점이 받는 구속력은 $\lambda x$이고 그 크기는 $\lvert \lambda \rvert\ell = \mu\lVert x' \rVert^2/\ell$이다. $\lambda \le 0$이므로 막대는 질점을 서로의 쪽으로 당긴다.

**3.** 1과 2에 의해 $x'' = -\omega^2x$이고 $\omega$는 상수이다. $\omega > 0$이면
$$
\begin{aligned}
x(t) &= \cos(\omega t)\,x(0) \\
&\quad + \frac{\sin(\omega t)}{\omega}\,x'(0)
\end{aligned}
$$
이다. 오른쪽은 같은 방정식과 같은 처음 조건을 만족하고, 이런 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (2)에 의해 하나뿐이기 때문이다. $\omega = 0$이면 $x' = 0$이므로 $x(t) = x(0)$이다. $\omega > 0$이면 두 질점은 질량중심의 둘레를 $2\pi/\omega$마다 한 바퀴 돈다.
:::

:::exercise[구면의 꼭대기에서 미끄러지는 질점]
$\rho$, $\gamma$가 양수이고, 질량이 $1$인 질점이 힘 $-\gamma e_3$을 받으며 반지름이 $\rho$인 구면 $M = \{x \in \mathbb{R}^3 : \lVert x \rVert = \rho\}$에 매여 움직인다. $0$에서의 처음 자리는 꼭대기 $\rho e_3$이고 처음 속력은 $v \ge 0$이다. 구속력을 $\lambda(t)y(t)$로 쓰면 $\lambda(t) > 0$일 때 구면이 질점을 바깥쪽으로 밀고, $\lambda(t) < 0$일 때 안쪽으로 당긴다.

1. $\rho^2\lambda = 3\gamma y_3 - v^2 - 2\gamma\rho$임을 보여라.
2. 구면이 바깥쪽으로 밀 수만 있고 당길 수는 없다고 하자. 이 매인 운동이 그런 구면 위의 운동으로 통할 수 있는 높이 $y_3$의 범위를 구하라. $v^2 \ge \gamma\rho$이면 어떻게 되는가?
:::

:::solution
**1.** $g(x) = \frac{1}{2}(\lVert x \rVert^2 - \rho^2)$으로 두면 $Dg(x)^T = x$이고 $M$에서 $x \ne 0$이므로, [[constraint-force-and-existence|구속력과 매인 운동의 존재]]의 (2)에 의해
$$
y'' = -\gamma e_3 + \lambda y
$$
이다. $\lVert y \rVert^2 = \rho^2$을 두 번 미분하면 $\langle y, y'' \rangle = -\lVert y' \rVert^2$이다. 위 식과 $y$의 내적을 잡으면
$$
\rho^2\lambda = \gamma y_3 - \lVert y' \rVert^2
$$
이다. [[constrained-motion|매인 운동]]의 (2)의 (i)에 의해 에너지 $\frac{1}{2}\lVert y' \rVert^2 + \gamma y_3$은 상수이고 처음 값은 $\frac{1}{2}v^2 + \gamma\rho$이므로 $\lVert y' \rVert^2 = v^2 + 2\gamma\rho - 2\gamma y_3$이다. 넣으면
$$
\rho^2\lambda = 3\gamma y_3 - v^2 - 2\gamma\rho
$$
이다.

**2.** $\lambda(t) \ge 0$인 것은 1에 의해 정확히
$$
y_3(t) \ge \frac{v^2 + 2\gamma\rho}{3\gamma}
$$
일 때이다. 이 높이보다 아래에서는 $M$에 머무르려면 안쪽으로 당기는 힘이 있어야 한다. 그러므로 밀기만 하는 구면 위의 운동으로 통하는 것은 오른쪽 높이까지이다.

$v = 0$이면 값이 $\rho e_3$인 상수 곡선이 매인 운동이고 질점은 꼭대기에 머문다. $v$가 아주 작은 양수이면 한계 높이는 $\frac{2}{3}\rho$에 가깝다. $v^2 = \gamma\rho$이면 한계 높이가 꼭 $\rho$이고, $v^2 > \gamma\rho$이면 한계 높이가 $\rho$보다 커서 처음부터 $\lambda(0) < 0$이다. $M$에서 $y_3 \le \rho$이므로 $v^2 \ge \gamma\rho$이면 꼭대기가 아닌 자리에서는 언제나 당기는 힘이 있어야 한다.
:::

:::exercise[나사처럼 돌며 옮겨 가도 변하지 않는 퍼텐셜]
질량이 $1$인 질점 하나가 $\mathbb{R}^3$에서 퍼텐셜 에너지
$$
W(x) = x_1\cos x_3 + x_2\sin x_3
$$
를 갖는다. 실수 $s$에 대하여 $T_s(x) = \operatorname{Rot}(e_3, s)x + se_3$이라 하자. $P = y'$, $L = y \times y'$이다.

1. 모든 $s$와 $x$에서 $W(T_s(x)) = W(x)$임을 보여라.
2. 운동마다 $L_3 + P_3$이 상수임을 보여라.
3. $L_3$과 $P_3$은 저마다 모든 운동에서 상수인가?
:::

:::solution
**1.** [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (7)에 의해 $T_s(x)$의 성분은
$$
\begin{aligned}
&x_1\cos s - x_2\sin s, \\
&x_1\sin s + x_2\cos s, \\
&x_3 + s
\end{aligned}
$$
이다. $W(T_s(x))$에서 $x_1$의 계수와 $x_2$의 계수를 모으면
$$
\begin{aligned}
&\cos s\cos(x_3 + s) + \sin s\sin(x_3 + s) \\
&\quad = \cos x_3, \\
&-\sin s\cos(x_3 + s) \\
&\qquad + \cos s\sin(x_3 + s) \\
&\quad = \sin x_3
\end{aligned}
$$
이다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)). 따라서 $W(T_s(x)) = W(x)$이다.

**2.** $\mathbb{R}^3$은 $\mathbb{R}^3$의 열린집합이므로 $3$차원 다양체이고, [[constrained-motion|매인 운동]]의 (3)에 의해 여기에 매인 운동은 뉴턴 방정식의 해이다. [[symmetry-of-constrained-motion|매인 운동의 대칭과 보존량]]의 조건을 $R(s) = \operatorname{Rot}(e_3, s)$, $d(s) = se_3$으로 확인한다. (가)는 분명하고, (나)는 1이며, (다)는 $\operatorname{Rot}(e_3, s)$가 직교행렬이라는 것이다. $R'(0) = K_{e_3}$이고 $d'(0) = e_3$이므로 그 항목의 (2)에 의해
$$
\begin{aligned}
&\langle y',\ e_3 \times y + e_3 \rangle \\
&\quad = \langle e_3,\ y \times y' \rangle + y_3' \\
&\quad = L_3 + P_3
\end{aligned}
$$
이 상수이다. 첫 등호는 [[cross-product|외적]]의 (2)이다.

**3.** 아니다. $y(0) = (0, 1, 0)$인 운동을 보자. $W$의 그래디언트는
$$
\begin{aligned}
(&\cos x_3,\ \sin x_3, \\
&-x_1\sin x_3 + x_2\cos x_3)
\end{aligned}
$$
이므로 $y(0)$에서의 힘은 $(-1, 0, -1)$이다. 따라서 $P_3'(0) = -1$이고
$$
\begin{aligned}
L_3'(0) &= y_1(0)y_2''(0) - y_2(0)y_1''(0) \\
&= 0 \cdot 0 - 1 \cdot (-1) = 1
\end{aligned}
$$
이다. 둘 다 이 운동에서 상수가 아니고, 합의 도함수만 $0$이다. $W$는 $e_3$을 축으로 하는 회전만으로도, $e_3$ 방향의 평행이동만으로도 불변이 아니다.
:::

:::exercise[원뿔면을 도는 질점]
$0 < \alpha < \pi/2$이고 $\gamma > 0$이라 하자. $(r, \varphi) \in (0, \infty) \times \mathbb{R}$에 대하여
$$
\begin{aligned}
\psi(r, \varphi) = r(&\sin\alpha\cos\varphi, \\
&\sin\alpha\sin\varphi,\ \cos\alpha)
\end{aligned}
$$
로 정한다. $\psi$의 값은 꼭짓점을 뺀 원뿔면 위에 있다.

1. $\mathbb{R}^3$의 라그랑지언 $\frac{1}{2}\lVert v \rVert^2 - \gamma x_3$을 $\psi$로 바꾼 라그랑지언 $\mathcal{L}$을 구하고, $\varphi$가 순환 좌표임을 보여라.
2. $\varphi$의 운동량 $c$가 $0$이 아닌 최대 해는 $\mathbb{R}$에서 정의되고, 그 해에서 $r$는 어떤 $[r_1, r_2] \subseteq (0, \infty)$를 벗어나지 않음을 보여라.
3. $c \ne 0$이고 $r$가 상수 $r_0$인 해가 정확히 어떤 $r_0$에서 있는지 구하고, 이때 질점의 속력이 $\sqrt{\gamma H}$임을 보여라. $H = r_0\cos\alpha$는 꼭짓점에서 잰 높이이다.
:::

:::solution
**1.** $\psi$의 두 편도함수는
$$
\begin{aligned}
\partial_1\psi &= (\sin\alpha\cos\varphi, \\
&\qquad \sin\alpha\sin\varphi,\ \cos\alpha), \\
\partial_2\psi &= r\sin\alpha\,(-\sin\varphi,\ \cos\varphi,\ 0)
\end{aligned}
$$
이고 길이가 $1$과 $r\sin\alpha$이며 서로 직교한다. 둘 다 $0$이 아니므로 $D\psi$는 단사이고, [[coordinate-invariance-of-lagrange-equations|라그랑주 방정식의 좌표 불변성]]의 (5)에 의해 $\mathcal{L}$은 자연 라그랑지언
$$
\begin{aligned}
\mathcal{L} &= \tfrac{1}{2}\bigl(v_1^2 + (r\sin\alpha)^2v_2^2\bigr) \\
&\quad - \gamma r\cos\alpha
\end{aligned}
$$
이다. 식에 $\varphi$가 나타나지 않으므로 $\varphi$는 순환 좌표이다.

**2.** [[cyclic-coordinates-and-reduction|순환 좌표와 줄이기]]의 기호로 $\mathbf{h} = 0$, $\beta(r) = (r\sin\alpha)^2$이다. 그 항목의 (3)에 의해 운동량의 값 $c$로 줄인 라그랑지언은 질량이 $1$이고 퍼텐셜 에너지가
$$
W_c(r) = \gamma r\cos\alpha + \frac{c^2}{2r^2(\sin\alpha)^2}
$$
인 $(0, \infty)$ 위의 자연 라그랑지언이다. $(r, \varphi)$가 운동량이 $c$인 $J$ 위의 최대 해이면, (4)에 의해 $r$는 $r'' = -W_c'(r)$의 해이다.

이 방정식의 에너지를 $C$라 하자. $C \ge W_c(r) > 0$이다. $W_c(r) \le C$이면 두 항이 모두 $C$ 이하이므로
$$
\frac{\lvert c \rvert}{\sqrt{2C}\sin\alpha} \le r \le \frac{C}{\gamma\cos\alpha}
$$
이다. 왼쪽 끝을 $r_1$, 오른쪽 끝을 $r_2$라 하자. $\{r : W_c(r) \le C\}$는 $[r_1, r_2]$에 포함되고 $W_c$가 연속이므로 닫힌집합이어서 콤팩트이다([[heine-borel-in-rn|ℝⁿ의 하이네–보렐 정리]]의 (3)). [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]]의 (4)에 의해 $r$를 늘린 최대 해 $\hat{r}$는 $\mathbb{R}$에서 정의되고 값이 $[r_1, r_2]$에 있다. 순환 좌표와 줄이기의 (5)에 의해 $\hat{r}$에서 되찾은 $(\hat{r}, \hat{\varphi})$는 $\mathbb{R}$ 위의 $\mathcal{L}$의 해이고, $J$의 한 점에서 $\hat{\varphi}$의 값을 $\varphi$의 값과 맞추면 그 점에서 처음 상태가 $(r, \varphi)$와 같다. $(r, \varphi)$가 최대 해이므로 $J = \mathbb{R}$이고 두 해는 같다.

**3.** $r = r_0$이 상수인 해가 있는 것은 정확히 $W_c'(r_0) = 0$, 곧
$$
\gamma\cos\alpha = \frac{c^2}{r_0^3(\sin\alpha)^2}
$$
일 때이다. 이런 양수 $r_0$은
$$
r_0 = \Bigl(\frac{c^2}{\gamma\cos\alpha\,(\sin\alpha)^2}\Bigr)^{1/3}
$$
하나이다. 이때 $\varphi' = c/(r_0\sin\alpha)^2$이고 질점의 속력은 $r_0\sin\alpha\,\lvert \varphi' \rvert$이므로 그 제곱은
$$
\frac{c^2}{r_0^2(\sin\alpha)^2} = \gamma r_0\cos\alpha = \gamma H
$$
이다. 속력은 높이로만 정해지고 원뿔의 벌어진 각 $\alpha$에는 따로 의존하지 않는다.
:::
