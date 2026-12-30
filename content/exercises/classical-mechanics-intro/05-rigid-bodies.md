---
written_by: Claude
status: reviewed
sources:
  - ref: brauner-analytical-mechanics
    loc: "Problem 7.4 (p.139) — 문제 '같은 주기로 흔들리는 두 매단 점'의 1과 같은 물음(고정된 수평축에 매단 물체의 작은 진동과 단진자의 비교). 2와 3은 매단 점을 옮겨 견주는 것으로 더 나아간다"
  - ref: brauner-analytical-mechanics
    loc: "Problem 7.5 (p.139) — 문제 '자유 대칭 팽이의 세 벡터의 순서'와 같은 상황(자유 대칭 팽이에서 각속도와 각운동량이 대칭축과 이루는 두 각의 비교). 문헌은 두 각의 탄젠트의 관계를 묻고, 이 문제는 세 벡터의 일차 관계와 순서를 묻는다"
added: 2026-12-30
---

:::exercise[세 좌표축 위의 세 질점]
질량이 모두 $1$인 세 질점이 $3e_1$, $3e_2$, $3e_3$에 있다.

1. 원점에 관한 관성행렬과 질량중심 $c$에 관한 관성행렬을 구하라.
2. $c$를 지나는 주축과 주관성모멘트를 구하라.
3. 원점에 관한 관성행렬에서는 모든 방향이 주축이다. $c$에 관한 관성행렬에서는 그렇지 않은 까닭을 [[inertia-matrix|관성행렬]]의 (3)의 부등식으로 설명하라.
:::

:::solution
**1.** 관성행렬의 (1)에 의해 $\mathsf{I}_0v = \sum_i (9v - 9\langle e_i, v \rangle e_i) = 27v - 9v = 18v$이므로 원점에 관한 관성행렬은 $18I_3$이다. 여기서 $I_3$은 단위행렬이다.

질량중심은 $c = (1, 1, 1)$이고 총질량은 $3$, $\lVert c \rVert^2 = 3$이다. [[parallel-axis-and-principal-axes|평행축 정리와 주축]]의 (1)을 $b = 0$, $d = c$에 쓰면
$$
\begin{aligned}
\mathsf{I}_cv &= 18v - 3\bigl(3v - \langle c, v \rangle c\bigr) \\
&= 9v + 3\langle c, v \rangle c
\end{aligned}
$$
이다. 행렬로는
$$
\mathsf{I}_c = \begin{pmatrix} 12 & 3 & 3 \\ 3 & 12 & 3 \\ 3 & 3 & 12 \end{pmatrix}
$$
이다.

**2.** 1의 식에서 $\mathsf{I}_cc = 9c + 9c = 18c$이고, $\langle c, v \rangle = 0$이면 $\mathsf{I}_cv = 9v$이다. 따라서 주축은 $c$ 방향과, $c$와 직교하는 모든 방향이고, 주관성모멘트는 차례로 $18$, $9$, $9$이다.

**3.** 세 질점은 모두 평면 $x_1 + x_2 + x_3 = 3$에 있고 이 평면은 $c$를 지난다. $c$를 기준으로 한 자리 $3e_i - c$는 모두 $c$와 직교하므로, 관성행렬의 (3)에 의해 $c$ 방향의 주관성모멘트는 나머지 둘의 합과 같아야 한다. 실제로 $9 + 9 = 18$이다. 세 주관성모멘트가 모두 같은 수 $\kappa$이면 $\kappa + \kappa = \kappa$에서 $\kappa = 0$이 되는데, 관성행렬의 (2)에 의해 이것은 세 질점이 한 직선 위에 있는 경우뿐이고 여기서는 그렇지 않다.

원점은 이 평면 위에 있지 않으므로 원점을 기준으로 하면 이런 제약이 없다.
:::

:::exercise[미끄러지지 않고 구르는 공]
반지름이 $\rho > 0$인 공이 평면 $x_3 = 0$ 위에 놓여 있다. 공의 중심을 $b : I \to \mathbb{R}^3$, 공의 방향을 미분가능한 회전 $R : I \to M_{3 \times 3}$, 그 각속도를 $w$라 하고 $b_3 = \rho$라 하자. 공의 가장 낮은 점의 속도가 언제나 $0$일 때, 곧
$$
b' + w \times (-\rho e_3) = 0
$$
일 때 공이 미끄러지지 않고 구른다고 하자.

1. $v$가 $e_3$과 직교하는 단위벡터이고 공이 시간 $\frac{1}{2}\pi\rho$ 동안 중심의 속도 $v$, 각속도 $w = \frac{1}{\rho}e_3 \times v$로 움직인다고 하자. 공이 미끄러지지 않고 구름을 확인하고, 그동안 방향이 $R$에서 $\operatorname{Rot}(e_3 \times v, \frac{\pi}{2})R$로 바뀜을 보여라.
2. 처음 방향이 $I_3$인 공을 1과 같이 $e_1$ 쪽으로 굴린 다음 $e_2$ 쪽으로 굴린 것과, $e_2$ 쪽으로 굴린 다음 $e_1$ 쪽으로 굴린 것의 마지막 방향을 구하라. 처음에 맨 위에 있던 점은 어디로 가는가?
:::

:::solution
**1.** [[cross-product|외적]]의 (1)의 (ii)와 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
\rho w \times e_3 &= (e_3 \times v) \times e_3 \\
&= -e_3 \times (e_3 \times v) \\
&= -\langle e_3, v \rangle e_3 + v = v
\end{aligned}
$$
이므로 $b' - \rho w \times e_3 = 0$이다. $e_3 \times v$는 단위벡터이므로 $\lVert w \rVert = 1/\rho$이다. $w$가 상수이므로 [[angular-velocity|각속도]]의 (5)의 (ii)에 의해 시간 $\frac{1}{2}\pi\rho$ 동안 방향은 $\operatorname{Rot}(e_3 \times v, \frac{1}{\rho} \cdot \frac{\pi\rho}{2})$를 왼쪽에서 곱한 것으로 바뀐다.

**2.** $e_3 \times e_1 = e_2$, $e_3 \times e_2 = -e_1$이다. 축과 각으로 정한 회전의 (7)과 (5)의 (ii)에 의해 두 방향으로 굴리는 회전은
$$
\begin{aligned}
A_1 &= \operatorname{Rot}\bigl(e_2, \tfrac{\pi}{2}\bigr) \\
&= \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{pmatrix}, \\
A_2 &= \operatorname{Rot}\bigl(-e_1, \tfrac{\pi}{2}\bigr) \\
&= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & -1 & 0 \end{pmatrix}
\end{aligned}
$$
이다. 나중 회전을 왼쪽에 곱하므로 $e_1$ 쪽을 먼저 굴리면
$$
A_2A_1 = \begin{pmatrix} 0 & 0 & 1 \\ -1 & 0 & 0 \\ 0 & -1 & 0 \end{pmatrix}
$$
이고, $e_2$ 쪽을 먼저 굴리면
$$
A_1A_2 = \begin{pmatrix} 0 & -1 & 0 \\ 0 & 0 & 1 \\ -1 & 0 & 0 \end{pmatrix}
$$
이다. 두 경우 모두 중심은 처음 자리에서 $\frac{1}{2}\pi\rho(e_1 + e_2)$만큼 옮겨 가지만 방향은 다르다. 맨 위에 있던 점은 중심에서 보아 앞의 경우에 $A_2A_1e_3 = e_1$ 쪽, 뒤의 경우에 $A_1A_2e_3 = e_2$ 쪽에 있다.

각속도가 중심의 속도로 정해져도, 마지막 방향은 마지막 자리만으로 정해지지 않고 지나온 길에 따라 달라진다.
:::

:::exercise[같은 주기로 흔들리는 두 매단 점]
질량이 $m$인 물체가 고정된 수평축에 매달려 흔들린다. 축에서 질량중심까지의 거리는 $h > 0$이고, 축과 나란하고 질량중심을 지나는 직선에 관한 관성모멘트는 $I_0 > 0$이다. 질량중심이 축의 바로 아래에서 벗어난 각을 $\theta$라 하고, 물체의 움직임은 운동에너지에서 퍼텐셜 에너지를 뺀 자연 라그랑지언의 해라 하자. 퍼텐셜 에너지는 질량중심의 높이의 $m\gamma$배($\gamma > 0$)이다.

1. $\theta'' = -\dfrac{\gamma}{\ell(h)}\sin\theta$, $\ell(h) = h + \dfrac{I_0}{mh}$임을 보여라.
2. $h \ne h'$이고 $\ell(h) = \ell(h')$이면 $hh' = I_0/m$이고 $\ell(h) = h + h'$임을 보여라.
3. $\theta = 0$ 근처의 작은 진동의 진동수가 가장 큰 $h$를 구하라.
:::

:::solution
**1.** 축에 관한 관성모멘트는 [[parallel-axis-and-principal-axes|평행축 정리와 주축]]의 (2)에 의해 $I_0 + mh^2$이다. 축 방향의 단위벡터를 $u$라 하고 축 위의 한 점을 원점으로 잡으면, 물체의 각속도는 $\theta'u$이고 $i$번째 질점의 속도는 $\theta'u \times y_i$이다([[angular-velocity|각속도]]의 (5)의 (i)과 (2)의 (i)). [[inertia-matrix|관성행렬]]의 (1)에 의해 운동에너지는 $\frac{1}{2}(I_0 + mh^2)(\theta')^2$이다. 질량중심의 높이는 축에서 재어 $-h\cos\theta$이므로
$$
\begin{aligned}
\mathcal{L}(\theta, v) &= \tfrac{1}{2}(I_0 + mh^2)v^2 \\
&\quad + m\gamma h\cos\theta
\end{aligned}
$$
이고, 라그랑주 방정식은 $(I_0 + mh^2)\theta'' = -m\gamma h\sin\theta$이다. $\frac{I_0 + mh^2}{mh} = \ell(h)$이므로 적힌 식이다. 이것은 길이가 $\ell(h)$인 평면 진자의 방정식과 같다.

**2.** $\ell(h) = \ell(h')$이면
$$
\begin{aligned}
0 &= h - h' + \frac{I_0}{m}\Bigl(\frac{1}{h} - \frac{1}{h'}\Bigr) \\
&= (h - h')\Bigl(1 - \frac{I_0}{mhh'}\Bigr)
\end{aligned}
$$
이다. $h \ne h'$이므로 $hh' = I_0/m$이다. 그러면 $I_0/(mh) = h'$이므로 $\ell(h) = h + h'$이다.

거꾸로 $hh' = I_0/m$이면 $\ell(h) = \ell(h')$이다. 질량중심의 양쪽에서 거리가 $h$와 $h'$인 두 나란한 축에 매달아 주기가 같으면, 두 축 사이의 거리가 곧 같은 주기의 평면 진자의 길이이다. $I_0$을 재지 않아도 된다.

**3.** $\theta = 0$에서 비의 고윳값은
$$
\frac{m\gamma h}{I_0 + mh^2} = \frac{\gamma}{\ell(h)}
$$
이고 정규진동수는 $\sqrt{\gamma/\ell(h)}$이다. $h_0 = \sqrt{I_0/m}$이라 하면
$$
\ell(h) - 2h_0 = \frac{(h - h_0)^2}{h} \ge 0
$$
이고 등호는 정확히 $h = h_0$일 때이다. 따라서 진동수가 가장 큰 것은 $h = \sqrt{I_0/m}$일 때이고, 그 값은 $\sqrt{\gamma/(2h_0)}$이다. $h$가 $0$에 가까워지거나 끝없이 커지면 $\ell(h)$가 끝없이 커져 진동이 느려진다.
:::

:::exercise[각운동량에 비례하는 저항을 받는 물체]
$k$가 양수이고, 두 번 미분가능한 회전 $R : [0, \infty) \to M_{3 \times 3}$의 각운동량이 $\Lambda' = -k\Lambda$를 만족한다. 관성행렬 $\mathsf{I}$는 양의 정부호이다. $\hat{R} : \mathbb{R} \to M_{3 \times 3}$은 $\hat{R}(0) = R(0)$이고 $0$에서의 몸에서 본 각속도가 $R$의 것과 같은 자유 회전이다.
$$
\tau(t) = \frac{1 - \exp(-kt)}{k}
$$
라 하자.

1. $\Lambda(t) = \exp(-kt)\Lambda(0)$임을 보여라.
2. 모든 $t \ge 0$에서 $R(t) = \hat{R}(\tau(t))$임을 보여라.
3. $t$가 $\infty$로 갈 때 $R(t)$의 성분은 어떤 회전의 성분으로 수렴하는가?
:::

:::solution
**1.** $\bigl(\exp(kt)\Lambda\bigr)' = \exp(kt)(k\Lambda + \Lambda') = 0$이므로 $\exp(kt)\Lambda(t)$는 상수 $\Lambda(0)$이다.

**2.** $S(t) = \hat{R}(\tau(t))$라 하자. $\tau(0) = 0$이고 $\tau'(t) = \exp(-kt)$이다. $\hat{R}$의 몸에서 본 각속도를 $\hat{\Omega}$라 하면 연쇄 법칙과 [[angular-velocity|각속도]]의 (1)에 의해
$$
\begin{aligned}
S'(t) &= \tau'(t)\hat{R}(\tau(t))K_{\hat{\Omega}(\tau(t))} \\
&= S(t)K_{\tau'(t)\hat{\Omega}(\tau(t))}
\end{aligned}
$$
이므로 $S$의 몸에서 본 각속도는 $\exp(-kt)\hat{\Omega}(\tau(t))$이다. 자유 회전의 각운동량은 상수이고 그 값은 $\hat{R}(0)\mathsf{I}\,\hat{\Omega}(0) = \Lambda(0)$이므로, $S$의 각운동량은
$$
\begin{aligned}
&S(t)\,\mathsf{I}\,\exp(-kt)\hat{\Omega}(\tau(t)) \\
&\quad = \exp(-kt)\Lambda(0)
\end{aligned}
$$
이고, 이것을 미분하면 $-k$배가 된다. 따라서 $R$와 $S$는 모두 $N = -k\Lambda$인 각운동량의 방정식을 만족한다. [[euler-rigid-body-equations|강체의 오일러 방정식]]의 (1)의 (i)에서 $R^TN = -kR^T\Lambda = -k\mathsf{I}\,\Omega$이므로, 두 회전의 몸에서 본 각속도는 모두 자율 연립 방정식
$$
x' = \mathsf{I}^{-1}(\mathsf{I}x \times x) - kx
$$
의 해이고 $t = 0$에서의 값이 같다. 오른쪽의 성분은 $x$의 성분의 다항식이므로 연속미분가능하고, [[equilibrium-and-stability|평형점과 점근 안정]]의 (1)에 의해 처음 값이 같은 두 해는 같다. 두 회전은 $t = 0$에서의 값과 몸에서 본 각속도가 같으므로 각속도의 (4)에 의해 $R = S$이다.

**3.** $t$가 $\infty$로 갈 때 $\tau(t)$는 $\frac{1}{k}$로 수렴하고 $\hat{R}$는 연속이므로 $R(t)$의 성분은 $\hat{R}(\frac{1}{k})$의 성분으로 수렴한다. 저항을 받는 물체는 자유 회전이 시각 $\frac{1}{k}$까지 지나는 방향들을 같은 순서로 지나지만, 갈수록 느려져서 $\hat{R}(\frac{1}{k})$에는 유한한 시각에 닿는다고 말할 수 없고 그쪽으로 다가갈 뿐이다.
:::

:::exercise[자유 대칭 팽이의 세 벡터의 순서]
$\mathsf{I} = \operatorname{diag}(I_1, I_1, I_3)$인 대칭 팽이의 자유 회전에서 $\Lambda$, $w$, $A$는 [[free-symmetric-top|자유로운 대칭 팽이]]의 각운동량, 각속도, 대칭축의 방향이다. $\Omega_3 > 0$이고 $\Lambda$와 $A$가 일차독립이라 하자. 일차독립인 두 벡터 $x$, $z$에 대하여 $\alpha x + \beta z$($\alpha$, $\beta > 0$) 꼴의 벡터는 $x$와 $z$ **사이에** 있다고 하자.

1. $\Lambda = I_1w + (I_3 - I_1)\Omega_3A$임을 보여라.
2. $I_3 > I_1$이면 $\Lambda$가 $w$와 $A$ 사이에 있고, $I_3 < I_1$이면 $w$가 $\Lambda$와 $A$ 사이에 있음을 보여라. $I_3 = I_1$이면 어떤가?
3. 모든 $t$에서 $w(t) = \exp\bigl(\frac{t}{I_1}K_\Lambda\bigr)w(0)$임을 보여라.
:::

:::solution
**1.** 자유로운 대칭 팽이의 (3)에 의해 $w = \frac{1}{I_1}\Lambda - \nu A$이고, (1)에 의해 $\nu = \frac{I_3 - I_1}{I_1}\Omega_3$이다. $I_1$을 곱해 옮기면 적힌 식이다.

**2.** $w = \frac{1}{I_1}\Lambda - \nu A$에서 $\Lambda$의 계수가 $0$이 아니고 $\Lambda$와 $A$가 일차독립이므로 $w$와 $A$도 일차독립이다.

$I_3 > I_1$이면 1의 식의 두 계수 $I_1$과 $(I_3 - I_1)\Omega_3$이 모두 양수이므로 $\Lambda$는 $w$와 $A$ 사이에 있다. $I_3 < I_1$이면 $-\nu > 0$이므로
$$
w = \frac{1}{I_1}\Lambda + (-\nu)A
$$
의 두 계수가 모두 양수이고, $w$는 $\Lambda$와 $A$ 사이에 있다. $I_3 = I_1$이면 $w = \Lambda/I_1$이어서 $w$와 $\Lambda$의 방향이 같다.

**3.** $B(t) = \exp\bigl(\frac{t}{I_1}K_\Lambda\bigr)$라 하자. $\Lambda \ne 0$이므로 자유로운 대칭 팽이의 (2)에 의해 $B(t)$는 $\Lambda$ 방향의 단위벡터를 축으로 하는 회전이고, [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해 $B(t)\Lambda = \Lambda$이다. 자유로운 대칭 팽이의 (3)에 의해 $A(t) = B(t)A(0)$이므로
$$
\begin{aligned}
w(t) &= \frac{1}{I_1}\Lambda - \nu A(t) \\
&= B(t)\Bigl(\frac{1}{I_1}\Lambda - \nu A(0)\Bigr) \\
&= B(t)w(0)
\end{aligned}
$$
이다.

세 벡터는 언제나 한 평면에 있고, 그 평면이 $\Lambda$를 축으로 한결같이 돈다. 납작한 물체($I_3 > I_1$)와 길쭉한 물체($I_3 < I_1$)의 차이는 그 평면 안에서 $\Lambda$와 $w$ 가운데 무엇이 가운데에 놓이는가이다.
:::

:::exercise[주축에서 벗어나는 정도의 어림]
$\mathsf{I} = \operatorname{diag}(I_1, I_2, I_3)$이고 $I_1$, $I_2$, $I_3$은 양수이다. $\mathcal{T}$와 $\mathcal{S}$는 [[euler-rigid-body-equations|강체의 오일러 방정식]]의 제일적분이고, $\Omega : \mathbb{R} \to \mathbb{R}^3$은 오일러 방정식의 해이다.

1. 모든 $x \in \mathbb{R}^3$에서
   $$
   \begin{aligned}
   &2I_3\mathcal{T}(x) - \mathcal{S}(x) \\
   &\quad = I_1(I_3 - I_1)x_1^2 \\
   &\qquad + I_2(I_3 - I_2)x_2^2
   \end{aligned}
   $$
   임을 보여라.
2. $(I_1, I_2, I_3) = (4, 6, 9)$일 때, 모든 $t$에서
   $$
   \begin{aligned}
   &\Omega_1(t)^2 + \Omega_2(t)^2 \\
   &\quad \le \tfrac{10}{9}\bigl(\Omega_1(0)^2 + \Omega_2(0)^2\bigr)
   \end{aligned}
   $$
   임을 보여라. 이 어림에 $\Omega_3$이 나타나지 않는다는 것은 무엇을 뜻하는가?
3. $(I_1, I_2, I_3) = (4, 9, 6)$이면 1의 식에서 2와 같은 어림을 얻을 수 없는 까닭을 말하라.
:::

:::solution
**1.** $2I_3\mathcal{T}(x) = I_3(I_1x_1^2 + I_2x_2^2 + I_3x_3^2)$이고 $\mathcal{S}(x) = I_1^2x_1^2 + I_2^2x_2^2 + I_3^2x_3^2$이다. 빼면 $x_3^2$의 항이 없어지고 적힌 식이 남는다.

**2.** 강체의 오일러 방정식의 (2)에 의해 $\mathcal{T}$와 $\mathcal{S}$는 해를 따라 상수이므로 1의 식의 값도 상수이다. 이 경우 그 값은 $20x_1^2 + 18x_2^2$이다. 따라서
$$
\begin{aligned}
&18\bigl(\Omega_1(t)^2 + \Omega_2(t)^2\bigr) \\
&\le 20\Omega_1(t)^2 + 18\Omega_2(t)^2 \\
&= 20\Omega_1(0)^2 + 18\Omega_2(0)^2 \\
&\le 20\bigl(\Omega_1(0)^2 + \Omega_2(0)^2\bigr)
\end{aligned}
$$
이고, $18$로 나누면 된다.

$e_3$을 축으로 도는 빠르기가 얼마이든 축에서 벗어난 정도는 처음의 $\sqrt{10/9}$배를 넘지 않는다. [[stability-of-principal-rotations|주축 회전의 안정]]의 (1)이 말하는 양수 $\delta$를 이 두 성분에 대해서는 빠르기와 관계없이 잡을 수 있다는 뜻이다.

**3.** 이때 1의 식의 값은
$$
4 \cdot 2x_1^2 + 9 \cdot (-3)x_2^2 = 8x_1^2 - 27x_2^2
$$
이다. 두 계수의 부호가 달라서 $8x_1^2 - 27x_2^2$이 상수라는 것만으로는 $x_1^2 + x_2^2$이 묶이지 않는다. 예컨대 이 값이 $0$이어도 $x_1$은 얼마든지 클 수 있다. $I_1 < I_3 < I_2$이므로 주축 회전의 안정의 (2)에 의해 $e_3$을 축으로 하는 회전은 실제로 불안정하고, 2와 같은 어림은 어떤 상수로도 성립하지 않는다. 성립한다면 $\mathcal{T}$가 상수라는 것에서 $\Omega_3^2$의 변화도 묶여 회전이 안정하게 되기 때문이다.
:::

:::exercise[두 가지 빠르기의 정상 세차]
무거운 대칭 팽이에서 $I_1 = \kappa = 1$이라 하고, [[heavy-symmetric-top|무거운 대칭 팽이]]의 (6)의 정상 세차를 생각한다. $u_0$은 기울기의 코사인, $a_0$은 $M_3$의 값, $\Pi$는 세차의 빠르기이다.

1. $u_0 = \frac{1}{2}$, $a_0 = \frac{3}{2}$일 때 가능한 $\Pi$를 모두 구하라. $u_0 = \frac{1}{2}$에서 정상 세차가 있으려면 $\lvert a_0 \rvert$가 얼마 이상이어야 하는가?
2. $0 < u_0 < 1$, $a_0 > 2\sqrt{u_0}$이라 하고 두 빠르기를 $\Pi_- < \Pi_+$라 하자. $a_0$이 $\infty$로 갈 때 $a_0\Pi_-$와 $\Pi_+/a_0$의 극한을 구하라.
3. $-1 < u_0 < 0$이면 모든 실수 $a_0$에서 정상 세차가 있고, 두 빠르기의 부호가 서로 다름을 보여라. $a_0 = 0$이면 어떤 움직임인가?
:::

:::solution
무거운 대칭 팽이의 (6)에 의해 $\Pi$가 가능한 것은 정확히
$$
u_0\Pi^2 - a_0\Pi + 1 = 0
$$
일 때이다.

**1.** $\frac{1}{2}\Pi^2 - \frac{3}{2}\Pi + 1 = 0$은 $(\Pi - 1)(\Pi - 2) = 0$과 같으므로 $\Pi$는 $1$과 $2$이다. $u_0 = \frac{1}{2}$에서 정상 세차가 있는 것은 정확히 $a_0^2 \ge 4u_0 = 2$일 때이므로 $\lvert a_0 \rvert \ge \sqrt{2}$이어야 한다.

**2.** 근의 공식에서
$$
\Pi_{\pm} = \frac{a_0 \pm \sqrt{a_0^2 - 4u_0}}{2u_0}
$$
이고 $\Pi_-\Pi_+ = 1/u_0$이다.
$$
\frac{\Pi_+}{a_0} = \frac{1 + \sqrt{1 - 4u_0/a_0^2}}{2u_0}
$$
이므로 $a_0$이 $\infty$로 갈 때 $\Pi_+/a_0$은 $1/u_0$으로 수렴한다. 또
$$
a_0\Pi_- = \frac{a_0}{u_0\Pi_+}
$$
이므로 $a_0\Pi_-$는 $\frac{1}{u_0} \cdot u_0 = 1$로 수렴한다.

빨리 도는 팽이의 느린 세차는 빠르기가 거의 $1/a_0$이고 기울기 $u_0$에 거의 무관하다. 빠른 세차의 빠르기는 $a_0$에 비례해 커진다.

**3.** $u_0 < 0$이면 $a_0^2 \ge 0 > 4u_0$이므로 정상 세차가 있다. 이차방정식의 판별식 $a_0^2 - 4u_0$이 양수이므로 근은 둘이고, 그 곱이 $1/u_0 < 0$이므로 부호가 다르다.

$a_0 = 0$이면 $\Pi^2 = -1/u_0$이므로 $\Pi = \pm 1/\sqrt{-u_0}$이다. $g > 0$이면 $\kappa > 0$에서 $l > 0$이고, $u_0 < 0$이므로 질량중심은 고정점보다 아래에 있다. 대칭축 둘레의 각운동량이 없는 물체의 질량중심이 수직선 둘레의 원을 어느 쪽으로든 같은 빠르기로 돈다.
:::
