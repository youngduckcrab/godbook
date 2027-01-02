---
written_by: Claude
status: reviewed
sources:
  - ref: dionne-partial-differential-equations
    loc: "Solution Generated as Envelope 절, characteristics.tex:2099–2183 (넷째 문제: 아이코날 방정식의 일차함수 족에서 포락면 만들기)"
added: 2027-01-02
---

:::exercise[한 방정식의 자료를 두 축에 주기]
$\mathbb{R}^2$에서 방정식
$$
\partial_1u + 2x_1\,\partial_2u = 2x_1u
$$
를 생각한다. $f, g : \mathbb{R} \to \mathbb{R}$는 연속미분가능하다.

1. $x_2$축 위의 자료 $u(0, s) = f(s)$를 만족하는 $\mathbb{R}^2$ 전체에서의 해를 구하고 하나뿐임을 보여라.
2. 이제 $x_1$축 위의 자료 $u(s, 0) = g(s)$를 준다. $s_0 = 0$에서의 국소 해가 있으면 $|s|$가 작은 모든 $s$에서 $g(s) = g(-s)$임을 보여라.
3. $g(s) = s$와 $g(s) = s^3$에서 $s_0 = 0$에서의 국소 해가 있는가? [[quasilinear-cauchy-problem|준선형 초깃값 문제의 국소 존재와 유일성]]의 (5)만으로 답할 수 있는 것은 어느 쪽인가?
4. $g(s) = s^2$이면 $s_0 = 0$에서의 국소 해가 한없이 많음을 보여라.
:::

:::solution
**1.** [[method-of-characteristics-for-quasilinear-equations|준선형 방정식의 특성곡선 방법]]의 절차를 따른다. $\gamma(s) = (0, s)$이고 $a = (1, 2x_1)$은 그 위에서 $(1, 0)$이므로 비특성 조건의 행렬식은 $1 \cdot 1 - 0 \cdot 0 = 1$이다. 특성계 $X_1' = 1$, $X_2' = 2X_1$, $Z' = 2X_1Z$의 해는
$$
\begin{aligned}
X(s, r) &= (r,\ s + r^2), \\
Z(s, r) &= f(s)e^{r^2}
\end{aligned}
$$
이다. $X$는 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 전단사이고 ($r = x_1$, $s = x_2 - x_1^2$) $J = 0 \cdot 2r - 1 \cdot 1 = -1$이다. 그 방법의 (가)에 의해
$$
u(x) = e^{x_1^2}f(x_2 - x_1^2)
$$
은 $\mathbb{R}^2$에서의 해이고 $u(0, s) = f(s)$이다. $v$도 그런 해이면 (다)에 의해 모든 $(s, r)$에서 $v(X(s, r)) = Z(s, r)$이므로 $v = u$이다.

**2.** $u : W \to \mathbb{R}$가 국소 해라 하자. $s > 0$이 작으면 $|x_1| \le s$, $|x_2| \le s^2$인 점이 모두 $W$에 들고, $(-s, 0)$과 $(s, 0)$에서 $u$는 자료와 같다. $(-s, 0)$에서 출발하는 특성곡선은
$$
X(r) = \bigl(r - s,\ (r - s)^2 - s^2\bigr)
$$
이고 $0 \le r \le 2s$에서 $W$를 벗어나지 않는다. 그 위에서 $Z(0) = g(-s)$로 출발하면
$$
Z(r) = g(-s)\,e^{(r - s)^2 - s^2}
$$
이다. $r = 2s$에서 $X = (s, 0)$이고 $Z = g(-s)$이다. (다)에 의해 $g(s) = u(s, 0) = g(-s)$이다.

**3.** 둘 다 없다. 홀함수이고 $s \ne 0$에서 $0$이 아니므로 2에 어긋난다. $s_0 = 0$에서 $a = (1, 0) = \gamma'(0)$이므로 비특성 조건이 깨지고, 인용한 (5)의 첫 식에서 $c_1 = 1$이다. 둘째 식은 $2 \cdot 0 \cdot g(0) = g'(0)$, 곧 $g'(0) = 0$이다. $g(s) = s$는 이것을 어기므로 (5)만으로 답이 나온다. $g(s) = s^3$은 이것을 만족하므로 (5)는 아무 말도 하지 않고, 특성곡선이 자료를 두 번 만난다는 2의 논법이 필요하다.

**4.** 실수 $c$에 대하여 $y \le 0$이면 $f_c(y) = -ye^{y}$, $y > 0$이면 $f_c(y) = -y + cy^2$으로 둔다. $0$에서 양쪽의 값은 $0$, 미분계수는 $-1$이므로 $f_c$는 연속미분가능하다. 1에 의해 $u_c(x) = e^{x_1^2}f_c(x_2 - x_1^2)$은 해이고
$$
\begin{aligned}
u_c(s, 0) &= e^{s^2}f_c(-s^2) \\
&= e^{s^2} \cdot s^2e^{-s^2} = s^2
\end{aligned}
$$
이다. $y > 0$에서 $u_c(0, y) = -y + cy^2$이므로 $c$가 다르면 원점의 어떤 근방에서도 같지 않다. 자료에서 나온 특성곡선은 $x_2 \le x_1^2$인 곳만 덮고, 그 위쪽은 자료가 정하지 못한다.
:::

:::exercise[모든 특성띠가 한 점에 모이는 시각]
$m$은 실수이다. 방정식
$$
\partial_2u + \frac{(\partial_1u)^2 + x_1^2}{2} = 0
$$
과 자료 $u(x_1, 0) = \frac{1}{2}mx_1^2$을 생각한다.

1. 초기띠와 특성띠를 모두 구하라.
2. $\beta = \arctan m$이라 하고 해를 $x$의 식으로 적어라.
3. 이 식은 $x_2 > 0$에서 언제까지 쓸 수 있는가? $m$을 아무리 크게 잡아도 시각 $\pi$를 넘기지 못함을 확인하라.
:::

:::solution
**1.** $\Phi(x, z, p) = p_2 + \frac{1}{2}(p_1^2 + x_1^2)$이고 $\gamma(s) = (s, 0)$이다. [[characteristic-system-of-a-nonlinear-equation|완전 비선형 방정식의 특성띠]]의 정의에서 맞는 $p$는 $p_1 = ms$, $p_2 = -\frac{1}{2}(m^2 + 1)s^2$ 하나이다. 비특성 조건의 행렬식은 $\Phi_p = (p_1, 1)$과 $(1, 0)$의 것으로 $-1$이다. 특성계는
$$
\begin{aligned}
&X_1' = P_1, \quad P_1' = -X_1, \\
&X_2' = 1, \quad P_2' = 0, \\
&Z' = P_1^2 + P_2
\end{aligned}
$$
이므로
$$
\begin{aligned}
X_1 &= s(\cos r + m\sin r), \\
P_1 &= s(m\cos r - \sin r), \\
X_2 &= r
\end{aligned}
$$
이다. 같은 항목의 (1)에 의해 $\Phi = 0$이 지켜지므로 $P_2 = -\frac{1}{2}(P_1^2 + X_1^2)$이고
$$
\begin{aligned}
Z' &= \tfrac{1}{2}\bigl(P_1^2 - X_1^2\bigr) \\
&= \tfrac{1}{2}(X_1P_1)'
\end{aligned}
$$
이다. $Z(0) = \frac{1}{2}ms^2 = \frac{1}{2}X_1(0)P_1(0)$이므로 $Z = \frac{1}{2}X_1P_1$이다.

**2.** $m = \tan\beta$를 넣으면
$$
\begin{aligned}
X_1 &= \frac{s\cos(r - \beta)}{\cos\beta}, \\
P_1 &= -\frac{s\sin(r - \beta)}{\cos\beta}
\end{aligned}
$$
이다. $|r - \beta| < \frac{\pi}{2}$이면 $s$를 $x_1$로 풀 수 있고 $P_1 = X_1\tan(\beta - r)$이므로
$$
u(x) = \frac{x_1^2}{2}\tan(\beta - x_2)
$$
이다. 대입하면 $\partial_1u = x_1\tan(\beta - x_2)$, $\partial_2u = -\frac{1}{2}x_1^2\bigl(1 + \tan^2(\beta - x_2)\bigr)$이어서 방정식이 맞고, $x_2 = 0$에서 $\frac{1}{2}mx_1^2$이다.

**3.** $|x_2 - \beta| < \frac{\pi}{2}$이므로 $x_2 < \beta + \frac{\pi}{2}$까지이다. 그 시각에 $\cos(r - \beta) = 0$이어서 $s$가 무엇이든 $X_1 = 0$이다. 모든 특성곡선이 점 $(0, \beta + \frac{\pi}{2})$에 모이고, $x_1 \ne 0$을 고정하면 $u(x) \to -\infty$이므로 이 식을 연속으로 더 늘일 수도 없다. $-\frac{\pi}{2} < \beta < \frac{\pi}{2}$이므로 그 시각은 $0$보다 크고 $\pi$보다 작다. 처음에 아무리 세게 벌려 놓아도($m$이 커도) 되당기는 항 $x_1^2$이 시각 $\pi$ 전에 모은다.
:::

:::exercise[공간 전체에서 기울기의 크기가 1인 함수]
$n$은 자연수이고 $w : \mathbb{R}^n \to \mathbb{R}$는 두 번 연속미분가능하며 모든 $x$에서 $\lVert Dw(x) \rVert = 1$이다.

1. 모든 $x \in \mathbb{R}^n$과 실수 $r$에서 $w(x + r\,Dw(x)) = w(x) + r$임을 보여라.
2. $Dw$가 상수임을 보여라. 따라서 $w$는 일차함수에 상수를 더한 것이다.
3. 정의역에서 한 점을 빼면 2가 거짓이 됨을 보여라.
:::

:::solution
**1.** $\Phi(x, z, p) = \frac{1}{2}(\lVert p \rVert^2 - 1)$이면 $w$는 $\Phi(x, w, Dw) = 0$의 해이고 $\Phi_p = p$, $\Phi_x = 0_{\mathbb{R}^n}$, $\Phi_z = 0$이다. $x$를 고정하고 $p = Dw(x)$라 하자. $X' = Dw(X)$, $X(0) = x$의 [[maximal-solution|최대 해]] $X : I \to \mathbb{R}^n$을 잡는다($Dw$는 연속미분가능하므로 있다). [[characteristic-system-of-a-nonlinear-equation|완전 비선형 방정식의 특성띠]]의 (2)에 의해 $(X, w(X), Dw(X))$는 특성띠이므로 $Dw(X)$는 상수 $p$이고 $X(r) = x + rp$이며, $w(X)$의 도함수는 $\lVert p \rVert^2 = 1$이다. 따라서 $r \in I$에서 $w(x + rp) = w(x) + r$이다.

$I = \mathbb{R}$임을 보이자. $I$의 상한 $\beta$가 실수라 하면, $r \in I$에서 $Dw(x + rp) = p$이고 $Dw$가 연속이므로 $Dw(x + \beta p) = p$이다. 그러면 $r$에서의 값이 $x + rp$인 곡선은 $\beta$까지 늘여도 방정식의 해이다. 최대 해의 정의역은 끝점을 품지 않으므로(최대 해의 (3)) 모순이다. 아래쪽도 같다.

**2.** $x, y \in \mathbb{R}^n$이고 $p = Dw(x)$, $q = Dw(y)$라 하자. 두 점을 잇는 선분 위에서 [[mean-value-theorem|평균값 정리]]와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면 $|w(x') - w(y')| \le \lVert x' - y' \rVert$가 모든 $x'$, $y'$에서 성립한다. $r > 0$에 대하여 $x' = x + rp$, $y' = y - rq$로 두면 1에 의해
$$
\begin{aligned}
&w(x) - w(y) + 2r \\
&\quad \le \lVert x - y + r(p + q) \rVert \\
&\quad \le \lVert x - y \rVert + r\lVert p + q \rVert
\end{aligned}
$$
이다. $r$로 나누고 $r \to \infty$로 보내면 $2 \le \lVert p + q \rVert$이다. $\lVert p + q \rVert^2 = 2 + 2\langle p, q \rangle$이므로 $\langle p, q \rangle \ge 1$이고
$$
\lVert p - q \rVert^2 = 2 - 2\langle p, q \rangle \le 0
$$
이다. 곧 $p = q$이다. $Dw = p$가 상수이면 $w(x) - \langle p, x \rangle$의 편도함수가 모두 $0$이므로 $w(x) = \langle p, x \rangle + w(0_{\mathbb{R}^n})$이다.

**3.** $\mathbb{R}^n - \{0_{\mathbb{R}^n}\}$에서 $w(x) = \lVert x \rVert$는 [[eikonal-equation|아이코날 방정식과 광선]]의 (3)에 의해 두 번 연속미분가능하고 $\lVert Dw \rVert = 1$이지만 $Dw(x) = x/\lVert x \rVert$는 상수가 아니다. 안쪽으로 간 광선이 빠진 점에 닿아 1이 모든 $r$에서 성립하지 않는다.
:::

:::exercise[원에 감긴 실을 푸는 해]
$\theta \in \mathbb{R}$에 대하여 $e(\theta) = (\cos\theta, \sin\theta)$, $e'(\theta) = (-\sin\theta, \cos\theta)$라 하고, $\mathbb{R}^2$에서
$$
u(x; \theta) = \langle e(\theta), x \rangle - \theta
$$
를 생각한다. $\theta$마다 아이코날 방정식 $\lVert Du \rVert = 1$의 해이다.

1. 이 족의 포락면을 만들 수 있는 점 $x$는 정확히 $\lVert x \rVert > 1$인 점임을 보여라.
2. $s > 0$이고 $x = e'(\theta) + s\,e(\theta)$인 곳에서 얻는 해 $v$는 $v(x) = s - \theta$임을 보이고, 광선이 어떤 반직선인지 말하라. $x$의 극좌표가 $\rho > 1$, $\varphi$일 때 $v$를 $\rho$, $\varphi$로 적어라.
3. 단위원 밖 $\{x : \lVert x \rVert > 1\}$ 전체에서 연속미분가능하고, $s > 0$인 모든 점 $x = e'(\theta) + s\,e(\theta)$에서 $DV(x) = e(\theta)$인 함수 $V$는 없음을 보여라.
:::

:::solution
**1.** $\theta$에 대한 두 편도함수는
$$
\begin{aligned}
D_\theta u &= \langle e'(\theta), x \rangle - 1, \\
D_\theta^2u &= -\langle e(\theta), x \rangle
\end{aligned}
$$
이다. $e(\theta)$, $e'(\theta)$는 정규직교이므로 $D_\theta u = 0$이면 $\langle e(\theta), x \rangle^2 = \lVert x \rVert^2 - 1$이다. 따라서 $D_\theta u = 0$이고 $D_\theta^2u \ne 0$인 $\theta$가 있으면 $\lVert x \rVert > 1$이다. 거꾸로 $\lVert x \rVert > 1$이면 $\langle e'(\theta), x \rangle = 1$인 $\theta$가 있다. 왼쪽은 $\theta$의 연속함수이고 $\lVert x \rVert$와 $-\lVert x \rVert$를 값으로 가지기 때문이다. [[envelope-of-solutions|해의 족의 포락면으로 푸는 방법]]의 (나)와 (가)에 의해 그런 $x$의 둘레에서 $\theta$를 $x$의 연속미분가능한 함수로 풀어 해를 얻는다.

**2.** $x = e'(\theta) + s\,e(\theta)$이면 $\langle e'(\theta), x \rangle = 1$이고 $\langle e(\theta), x \rangle = s$이므로 $v(x) = s - \theta$이다. (가)에 의해 $Dv(x) = e(\theta)$이다. $\theta$를 고정하고 $s$를 늘리면 $Dv$의 방향으로 움직이므로, 광선은 단위원의 점 $e'(\theta)$에서 접선을 따라 나가는 반직선이다. $v$가 일정한 곡선은 $s = \theta + c$인 점의 자취, 곧 원에 감긴 실을 팽팽히 풀 때 실 끝이 그리는 곡선이다.

$\rho^2 = 1 + s^2$이므로 $s = \sqrt{\rho^2 - 1}$이다. $x$는 $e(\theta)$에서 양의 방향으로 $\arctan\frac{1}{s}$만큼 돌아간 방향에 있으므로 $\varphi = \theta + \arctan\frac{1}{s}$로 잡을 수 있고
$$
\begin{aligned}
v &= \sqrt{\rho^2 - 1} - \varphi \\
&\quad + \arctan\frac{1}{\sqrt{\rho^2 - 1}}
\end{aligned}
$$
이다. $\varphi$를 $2\pi$만큼 다르게 잡으면 $v$가 그만큼 달라진다.

**3.** 그런 $V$가 있다고 하자. $c(\theta) = e'(\theta) + e(\theta)$는 반지름 $\sqrt{2}$인 원을 한 바퀴 돌고 $c'(\theta) = -e(\theta) + e'(\theta)$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해
$$
\begin{aligned}
&\frac{d}{d\theta}V(c(\theta)) \\
&\quad = \langle e(\theta), -e(\theta) + e'(\theta) \rangle = -1
\end{aligned}
$$
이므로 $V(c(2\pi)) = V(c(0)) - 2\pi$이다. 그러나 $c(2\pi) = c(0)$이므로 모순이다. 어느 점의 둘레에서나 해가 있어도 그것들을 이은 함수가 하나로 정해지지 않을 수 있다.
:::

:::exercise[같은 방정식, 세 자료]
방정식
$$
\begin{aligned}
&x_1\partial_1u + x_2\partial_2u \\
&\quad + \partial_1u\,\partial_2u = u
\end{aligned}
$$
를 $x_1$축 위의 다음 자료로 푼다. 자료마다 어떤 방법을 쓸지 까닭과 함께 정하고, 주어진 점 가까이에서 두 번 연속미분가능한 해를 모두 구하라.

1. 점 $(1, 0)$ 가까이에서 $u(s, 0) = s^2$
2. 점 $(0, 0)$ 가까이에서 $u(s, 0) = 3s + 6$
3. 점 $(0, 0)$ 가까이에서 $u(s, 0) = 0$. 이 경우에는 해가 한없이 많음을 보이기만 하면 된다.
:::

:::solution
**방법을 정한다.** 편도함수의 곱이 있어 준선형 방정식의 방법은 쓸 수 없다. 완전 비선형이므로 특성띠와 포락면이 남는다. $u$의 값과 $\langle x, Du \rangle$가 함께 나오는 꼴이라 일차함수를 넣어 보면, 실수 $\alpha$, $\beta$마다
$$
\alpha x_1 + \beta x_2 + \alpha\beta
$$
가 해이다. 해의 족이 이미 있으므로 포락면이 가장 짧다. 해가 더 있는지는 [[local-solution-by-characteristics|완전 비선형 초깃값 문제의 국소 해]]로 판단한다. $\Phi = x_1p_1 + x_2p_2 + p_1p_2 - z$에서 $\Phi_p = (x_1 + p_2,\ x_2 + p_1)$이므로 $x_1$축 위에서 비특성 조건의 행렬식은 $-p_1$이다.

**1.** 자료에 맞는 $p$는 $p_1 = 2s$, $2s^2 + 2sp_2 = s^2$에서 $p = (2s, -\frac{s}{2})$ 하나이고 $s = 1$에서 $-p_1 = -2 \ne 0$이다. 그러므로 $(1, 0)$ 가까이에서 해는 정확히 하나이다((1)과 (2)). [[envelope-of-solutions|해의 족의 포락면으로 푸는 방법]]의 3단계에서 $c(s) = (2s, -\frac{s}{2})$이고 줄인 족은
$$
2sx_1 - \frac{s}{2}x_2 - s^2
$$
이다. $s$로 미분한 $2x_1 - \frac{1}{2}x_2 - 2s$가 $0$인 $s$는 $x_1 - \frac{1}{4}x_2$이고 이계 편도함수는 $-2 \ne 0$이다. 넣으면
$$
u(x) = \Bigl(x_1 - \frac{x_2}{4}\Bigr)^2
$$
이다. 확인하면 $y = x_1 - \frac{1}{4}x_2$일 때 $x_1 \cdot 2y - x_2 \cdot \frac{y}{2} = 2y^2$, $2y \cdot (-\frac{y}{2}) = -y^2$이므로 합은 $y^2$이다.

**2.** 맞는 $p$는 $p_1 = 3$, $3s + 3p_2 = 3s + 6$에서 $(3, 2)$이고 $s$에 따르지 않는다. 줄인 족이 함수 하나로 줄어들어 $s$에 대한 이계 편도함수가 $0$이므로 포락면의 절차는 쓸 수 없다. 그러나 그 하나 $3x_1 + 2x_2 + 6$이 이미 자료를 만족하는 해이다. $-p_1 = -3 \ne 0$이므로 $(0, 0)$ 가까이에서 이것뿐이다.

**3.** $p_1 = 0$이면 방정식은 $s$에서 $0 = 0$이 되어 어떤 $p_2$나 맞고, 비특성 조건은 깨진다. 실제로 $\beta$마다 $\beta x_2$가 자료를 만족하는 해이고, $\beta$가 다르면 원점의 어떤 근방에서도 같지 않다.

세 자료는 모두 매끄럽다. 답의 모양을 가르는 것은 자료에 맞는 기울기가 $s$에 따라 변하는가, 하나로 정해지는가이다.
:::

:::exercise[기울기의 제곱이 높이에 비례하는 해]
$\mathbb{R}^2$의 방정식 $\lVert Du(x) \rVert^2 = 4u(x)$를 단위원 위의 자료 $u = 1$로 푼다.

1. 방법을 까닭과 함께 정하고, 단위원의 점마다 그 가까이에서 두 번 연속미분가능한 해를 모두 구하라.
2. 구한 식은 저마다 평면의 어디까지 해인가?
3. $\mathbb{R}^2 - \{0_{\mathbb{R}^2}\}$ 전체에서 연속미분가능하고 단위원 가까이에서 같지만 서로 다른 두 해를 찾아라. 국소 해의 유일성과 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**방법을 정한다.** 특성띠를 풀어도 된다. 그러나 자료 가까이에서 $u > 0$이므로 $w = \sqrt{u}$로 두면 $Du = 2wDw$이고 방정식은 $\lVert Dw \rVert = 1$이 된다. 광선과 거리로 답을 이미 아는 방정식이므로 바꾸는 쪽이 짧다.

**1.** $u$가 단위원의 점 $x_0$ 가까이에서 두 번 연속미분가능한 해이면 $u(x_0) = 1$이므로 더 작은 근방에서 $u > 0$이고, $W = \sqrt{u} - 1$은 두 번 연속미분가능하며 $\lVert DW \rVert = 1$이고 원 위에서 $0$이다. [[eikonal-equation|아이코날 방정식과 광선]]의 (2)의 (ii)에 의해 그런 함수는 $x_0$의 어떤 근방에서 어느 한 함수와 그 부호를 바꾼 것 둘뿐이다. (3)에서 $\lVert x \rVert - 1$과 $1 - \lVert x \rVert$가 그런 함수이므로 이 둘이 전부이다. 따라서
$$
u(x) = \lVert x \rVert^2, \qquad u(x) = (2 - \lVert x \rVert)^2
$$
이다. 거꾸로 둘 다 자료를 만족하는 해임은 대입하면 된다.

**2.** $\lVert x \rVert^2$의 기울기는 $2x$이므로 평면 전체에서 해이다. $w = \lVert x \rVert$는 원점에서 미분가능하지 않지만 제곱은 그렇지 않다. $(2 - \rho)^2$($\rho = \lVert x \rVert$)의 기울기는 $-2(2 - \rho)x/\rho$이므로 원점을 뺀 평면 전체에서 해이고, $\rho = 2$에서 $0$까지 내려갔다가 다시 올라간다. 원점에서는 방향마다 기울기가 달라 미분가능하지 않다.

**3.** $u_1(x) = (2 - \rho)^2$과
$$
u_2(x) = \begin{cases} (2 - \rho)^2 & (0 < \rho < 2) \\ 0 & (\rho \ge 2) \end{cases}
$$
를 잡는다. 영함수도 방정식의 해이고, $\rho = 2$에서 양쪽의 값과 기울기가 모두 $0$이므로 $u_2$는 연속미분가능한 해이다. 둘은 $\rho < 2$에서 같고 $\rho > 2$에서 다르다.

[[local-solution-by-characteristics|완전 비선형 초깃값 문제의 국소 해]]의 (2)는 자료 가까이에서의 유일성만 말한다. 단위원에서 바깥쪽으로 특성띠를 따라가 보자. $\Phi = \lVert p \rVert^2 - 4z$이면 $X' = 2P$, $P' = 4P$이고, 점 $\nu$($\lVert \nu \rVert = 1$)에서 $P = -2\nu$로 출발하면
$$
P = -2e^{4r}\nu, \quad X = (2 - e^{4r})\nu
$$
이다. 바깥쪽은 $r < 0$인 쪽인데 $r \to -\infty$일 때 $X \to 2\nu$일 뿐 $\rho = 2$에는 닿지 않는다. 자료의 정보는 원 $\rho = 2$를 넘지 못하므로 그 바깥의 값은 정해지지 않는다. 그 원 위에서는 $p = 0_{\mathbb{R}^2}$이라 $\Phi_p = 0_{\mathbb{R}^2}$이고 비특성 조건도 깨진다.
:::
