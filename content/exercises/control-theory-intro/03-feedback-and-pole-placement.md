---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[맨 위에만 물을 넣는 세 물통의 이득]
$$
A = \begin{pmatrix} -1 & 0 & 0 \\ 1 & -1 & 0 \\ 0 & 1 & -1 \end{pmatrix}, \quad
b = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}
$$
이고 $\delta$는 $0$ 이상인 실수이다. 되먹임 $u = kx$로 $p_{A+bk} = (X + 1 + \delta)^3$이 되게 하려 한다.

1. [[controller-canonical-form|제어기 표준형과 아커만 공식]]의 (3)의 아커만 공식으로 $k$를 구하여라.
2. $\det(XI_3 - A - bk)$를 직접 계산해 1의 답을 확인하여라.
3. $\delta = 0$일 때와 $\delta = 10$일 때의 이득을 비교하여라.
:::

:::solution
**1.** $N = A + I_3$이라 하면 $Ne_1 = e_2$, $Ne_2 = e_3$, $Ne_3 = 0$이다. 그래서
$$
\mathcal{K}(A, b) = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}
$$
이고 계수가 $3$이므로 $(A, b)$는 제어가능하다. $\begin{pmatrix} 0 & 0 & 1 \end{pmatrix}\mathcal{K}(A, b) = \begin{pmatrix} 0 & 0 & 1 \end{pmatrix}$이므로 $\mathcal{K}(A, b)^{-1}$의 마지막 행은 $\rho = \begin{pmatrix} 0 & 0 & 1 \end{pmatrix}$이다. $g = (X + 1 + \delta)^3$이면 $N^3 = O$이므로
$$
\begin{aligned}
g(A) &= (\delta I_3 + N)^3 \\
&= \delta^3I_3 + 3\delta^2N + 3\delta N^2
\end{aligned}
$$
이다. $N$과 $N^2$의 마지막 행은 차례로 $\begin{pmatrix} 0 & 1 & 0 \end{pmatrix}$과 $\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$이므로 $g(A)$의 마지막 행은 $\begin{pmatrix} 3\delta & 3\delta^2 & \delta^3 \end{pmatrix}$이다. 따라서
$$
k = -\rho\,g(A) = \begin{pmatrix} -3\delta & -3\delta^2 & -\delta^3 \end{pmatrix}
$$
이다.

**2.** $Y = X + 1$로 쓰고 $k = \begin{pmatrix} k_1 & k_2 & k_3 \end{pmatrix}$이라 하면
$$
\begin{aligned}
&XI_3 - A - bk \\
&= \begin{pmatrix} Y - k_1 & -k_2 & -k_3 \\ -1 & Y & 0 \\ 0 & -1 & Y \end{pmatrix}
\end{aligned}
$$
이다. 첫째 행으로 전개하면 행렬식은 $(Y - k_1)Y^2 - k_2Y - k_3$이다. 1의 값을 넣으면 $Y^3 + 3\delta Y^2 + 3\delta^2Y + \delta^3 = (Y + \delta)^3$이고 이것은 $(X + 1 + \delta)^3$이다.

**3.** $\delta = 0$이면 $k = 0$이다. 원하는 다항식이 $p_A$ 자신이므로 되먹임이 필요 없다. $\delta = 10$이면 $k = \begin{pmatrix} -30 & -300 & -1000 \end{pmatrix}$이다. 근을 $-1$에서 $-11$로 옮기는 데 드는 이득은 입력에서 먼 물통의 것일수록 크다. 셋째 물통의 이득은 $\delta$의 세제곱으로 커진다.
:::

:::exercise[한 입력으로 두 상태를 붙잡는 이득]
$a$, $c$가 서로 다른 실수이고 $x_1' = ax_1 + u$, $x_2' = cx_2 + u$라 하자. $g \in \mathbb{R}[X]$는 차수가 $2$인 모닉 다항식이다.

1. $u = k_1x_1 + k_2x_2$를 넣은 폐루프의 특성다항식이 $g$인 것은 정확히 다음일 때임을 보여라. $g(a)$는 $g$에 $a$를 대입한 값이다.
   $$
   \begin{aligned}
   k_1 &= -\frac{g(a)}{a - c}, \\
   k_2 &= \frac{g(c)}{a - c}
   \end{aligned}
   $$
2. $a = 1$, $c = 2$, $g = (X + 1)^2$일 때의 이득을 구하고 확인하여라.
3. $a = 1$, $c = 1 + \varepsilon$($\varepsilon > 0$), $g = (X + 1)^2$이라 하자. $\varepsilon$이 $0$에 가까워지면 이득은 어떻게 되는가? $\varepsilon = 0$이면 어떤 일이 생기는가?
:::

:::solution
**1.** 폐루프의 행렬은 $\begin{pmatrix} a + k_1 & k_2 \\ k_1 & c + k_2 \end{pmatrix}$이고 그 다항식은
$$
\begin{aligned}
p &= (X - a - k_1)(X - c - k_2) \\
&\quad - k_1k_2 \\
&= (X - a)(X - c) \\
&\quad - k_1(X - c) - k_2(X - a)
\end{aligned}
$$
이다. 따라서 $p(a) = -k_1(a - c)$이고 $p(c) = k_2(a - c)$이다.

$p = g$이면 두 값이 $g(a)$, $g(c)$이므로 $k_1$, $k_2$는 주어진 식이다. 거꾸로 $k_1$, $k_2$가 주어진 식이면 $p(a) = g(a)$이고 $p(c) = g(c)$이다. $p$와 $g$는 모두 차수가 $2$인 모닉 다항식이므로 $p - g = \alpha X + \beta$ 꼴이고, 서로 다른 두 수 $a$, $c$에서 $0$이므로 $\alpha = \beta = 0$이다. 곧 $p = g$이다.

**2.** $g(1) = 4$, $g(2) = 9$이고 $a - c = -1$이므로 $k_1 = 4$, $k_2 = -9$이다. 폐루프의 행렬은 $\begin{pmatrix} 5 & -9 \\ 4 & -7 \end{pmatrix}$이고 대각합은 $-2$, 행렬식은 $-35 + 36 = 1$이므로 다항식은 $X^2 + 2X + 1$이다. 첫째 상태의 이득이 양수인 것이 눈에 띈다. 첫째 상태만 보면 오히려 더 밀어내는 셈이지만, 둘을 함께 보면 안정해진다.

**3.** $a - c = -\varepsilon$이므로
$$
k_1 = \frac{4}{\varepsilon}, \qquad k_2 = -\frac{(2 + \varepsilon)^2}{\varepsilon}
$$
이다. $\varepsilon$이 $0$에 가까워지면 두 이득의 절댓값이 모두 한없이 커진다. 두 상태가 거의 똑같이 움직이므로 하나의 입력으로 둘을 따로 다루려면 큰 힘이 든다.

$\varepsilon = 0$이면 $A = I_2$이고 $x_1 - x_2$가 $(x_1 - x_2)' = x_1 - x_2$를 따르므로 입력이 닿지 않는다. $(1, -1)$은 $A^T$의 고윳값 $1$에 속하는 고유벡터이고 $B = (1, 1)$과 직교하므로, [[hautus-test|하우터스 판정]]의 (2)와 [[controllable-decomposition|제어가능한 부분의 분해]]의 (4)에 의해 $1$은 제어할 수 없는 고윳값이다. [[state-feedback|상태 되먹임]]의 (2)에 의해 모든 이득에서 $1$이 폐루프의 특성다항식의 근이므로, 이때는 어떤 이득으로도 $(X + 1)^2$을 얻을 수 없다.
:::

:::exercise[두 물통에서 잴 것을 고르기]
$A = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$이다. 재는 값이 다음 셋 가운데 하나일 때를 비교하자.
$$
\begin{aligned}
C_1 &= \begin{pmatrix} 1 & 0 \end{pmatrix}, \\
C_2 &= \begin{pmatrix} 1 & 1 \end{pmatrix}, \\
C_3 &= \begin{pmatrix} 1 & -1 \end{pmatrix}
\end{aligned}
$$

1. $j = 1, 2, 3$에서 성분이 $l_1$, $l_2$인 $L$에 대한 $p_{A+LC_j}$를 구하여라.
2. 셋 가운데 [[luenberger-observer|루엔버거 관측기]]를 만들 수 있는 것은 어느 것인가? 오차가 줄어드는 빠르기를 마음대로 정할 수 있는 것은 어느 것인가?
3. $C_1$로 재면서 $p_{A+LC_1} = (X + 3)^2$이 되는 $L$을 구하고 관측기의 방정식을 적어라. 입력은 $B = e_1$로 들어온다.
:::

:::solution
**1.** $A + LC_1 = \begin{pmatrix} -1 + l_1 & 1 \\ 1 + l_2 & -1 \end{pmatrix}$이므로
$$
\begin{aligned}
p_{A+LC_1} &= X^2 + (2 - l_1)X \\
&\quad - (l_1 + l_2)
\end{aligned}
$$
이다. $A + LC_2 = \begin{pmatrix} -1 + l_1 & 1 + l_1 \\ 1 + l_2 & -1 + l_2 \end{pmatrix}$의 대각합은 $-2 + l_1 + l_2$이고 행렬식은 $(l_1 - 1)(l_2 - 1) - (l_1 + 1)(l_2 + 1) = -2(l_1 + l_2)$이므로
$$
\begin{aligned}
p_{A+LC_2} &= (X + 2) \\
&\quad \cdot (X - l_1 - l_2)
\end{aligned}
$$
이다. $A + LC_3 = \begin{pmatrix} -1 + l_1 & 1 - l_1 \\ 1 + l_2 & -1 - l_2 \end{pmatrix}$의 대각합은 $-2 + l_1 - l_2$이고 행렬식은 $(l_1 - 1)(-1 - l_2) - (1 - l_1)(1 + l_2) = 0$이므로
$$
p_{A+LC_3} = X(X + 2 - l_1 + l_2)
$$
이다.

**2.** 관측기를 만들 수 있다는 것은 $A + LC_j$가 후르비츠 행렬인 $L$이 있다는 것이다. $C_1$에서는 두 계수 $2 - l_1$과 $-(l_1 + l_2)$를 마음대로 정할 수 있으므로 모든 모닉 이차식을 얻는다. $C_2$에서는 $l_1 + l_2 < 0$으로 잡으면 두 근이 모두 음수이므로 관측기를 만들 수 있지만, 근 $-2$는 남는다. $C_3$에서는 $0$이 언제나 근이므로 관측기를 만들 수 없다.

따라서 관측기를 만들 수 있는 것은 $C_1$과 $C_2$이고, 빠르기를 마음대로 정할 수 있는 것은 $C_1$뿐이다. $C_2$에서 보이지 않는 것은 두 물통의 차이인데 이것은 $\exp(-2t)$의 빠르기로 저절로 사라진다. $C_3$에서 보이지 않는 것은 전체의 양이고 이것은 저절로 변하지 않으므로, 처음에 잘못 추정하면 고칠 길이 없다.

**3.** $(X + 3)^2 = X^2 + 6X + 9$이므로 $2 - l_1 = 6$이고 $-(l_1 + l_2) = 9$이다. 곧 $l_1 = -4$, $l_2 = -5$이다. 관측기는
$$
\begin{aligned}
z_1' &= -z_1 + z_2 + u - 4(z_1 - y), \\
z_2' &= z_1 - z_2 - 5(z_1 - y)
\end{aligned}
$$
이다.
:::

:::exercise[시간을 거꾸로 돌려도 안정화가능하면]
$(A, B)$가 $n \times n$ 행렬 $A$와 $n \times m$ 행렬 $B$의 선형 제어계라 하자.

1. $(A, B)$가 제어가능한 것은 정확히 $(A, B)$와 $(-A, B)$가 모두 안정화가능할 때임을 보여라.
2. $A = \operatorname{diag}(1, -1)$이고 $B = e_1$일 때와 $B = e_2$일 때에 $(A, B)$와 $(-A, B)$가 안정화가능한지를 각각 판정하여라.
:::

:::solution
**1.** $(A, B)$가 제어가능하다고 하자. $(-A)^kB = (-1)^kA^kB$이므로 $\mathcal{K}(-A, B)$의 열은 $\mathcal{K}(A, B)$의 열이거나 그 $-1$배이고 두 행렬의 계수는 같다. [[kalman-rank-condition|칼만의 계수 조건]]의 (2)에 의해 $(-A, B)$도 제어가능하고, [[stabilizability-and-detectability|안정화가능성과 검출가능성]]의 (3)에 의해 둘 다 안정화가능하다.

거꾸로 둘 다 안정화가능하지만 $(A, B)$가 제어가능하지 않다고 하자. [[hautus-test|하우터스 판정]]의 (1)에 의해 $\iota(A^T)\eta = \lambda\eta$, $\iota(B^T)\eta = 0$인 $\lambda \in \mathbb{C}$와 $\eta \ne 0$이 있다. $\iota(-A^T)\eta = -\lambda\eta$이므로 같은 $\eta$가 $(-A, B)$와 $-\lambda$에 대해서도 같은 조건을 만족한다. 하우터스 판정의 (2)에 의해 $(A, B)$에서는 $\lambda$에서, $(-A, B)$에서는 $-\lambda$에서 하우터스 행렬의 계수가 $n$보다 작다. $\operatorname{Re}\lambda$와 $\operatorname{Re}(-\lambda) = -\operatorname{Re}\lambda$ 가운데 적어도 하나는 $0$ 이상이다. 그 계에 안정화가능성과 검출가능성의 (1)의 (iii)을 쓰면 그 계는 안정화가능하지 않다. 이것은 가정에 어긋난다.

**2.** $B = e_1$이면 제어할 수 없는 고윳값은 $-1$ 하나이다. $(-A, B)$에서는 그것이 $1$이다. 안정화가능성과 검출가능성의 (1)의 (ii)에 의해 $(A, B)$는 안정화가능하고 $(-A, B)$는 안정화가능하지 않다. $B = e_2$이면 제어할 수 없는 고윳값이 $(A, B)$에서는 $1$, $(-A, B)$에서는 $-1$이므로 반대로 된다. 어느 쪽도 둘 다 안정화가능하지는 않고, 이것은 두 계가 제어가능하지 않다는 것과 맞는다.
:::

:::exercise[입력 하나로 만들 수 없는 폐루프]
$n \ge 2$이고 $(A, b)$는 제어가능하며 $b$는 $n \times 1$ 행렬이다. [[pole-placement-theorem|극배치 정리]]에 의해 폐루프의 특성다항식은 마음대로 정할 수 있다. 폐루프의 행렬까지 마음대로 정할 수 있는지를 보자. $k$는 $1 \times n$ 행렬이다.

1. 모든 $k$와 모든 $\lambda \in \mathbb{C}$에서, $\iota(A + bk)v = \lambda v$인 $v \in \mathbb{C}^n$ 전체의 공간의 차원은 $1$ 이하임을 보여라.
2. $c$가 실수이고 $p_{A+bk} = (X - c)^n$이면 $A + bk$는 대각화 가능하지 않음을 보여라.
3. $x_1' = x_2$, $x_2' = u$에 입력을 하나 더해 $x_1' = x_2 + u_1$, $x_2' = u_2$로 바꾸자. 폐루프의 행렬이 $-I_2$가 되는 이득을 찾아라.
:::

:::solution
**1.** [[state-feedback|상태 되먹임]]의 (1)에 의해 $(A + bk, b)$는 제어가능하다. 입력이 하나이므로 [[hautus-test|하우터스 판정]]의 (3)에 의해 $\iota((A + bk)^T)\eta = \lambda\eta$인 $\eta$ 전체의 공간의 차원은 $1$ 이하이다. $S = \iota(A + bk) - \lambda I_n$이라 하면 이 공간은 $S^T$의 핵이고, 문제의 공간은 $S$의 핵이다. [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (1)에 의해 $S$와 $S^T$의 계수는 같고, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)에 의해 두 핵의 차원은 모두 $n$에서 이 계수를 뺀 것이다. 따라서 문제의 공간의 차원도 $1$ 이하이다.

**2.** $A + bk$가 대각화 가능하다고 하자. 그러면 가역행렬 $Q$와 대각행렬 $D$가 있어 $A + bk = QDQ^{-1}$이다. $D$의 대각성분은 $A + bk$의 고윳값이고 고윳값은 $c$뿐이므로 $D = cI_n$이다. 따라서 $A + bk = cI_n$이고, $\lambda = c$일 때 1의 공간은 $\mathbb{C}^n$ 전체이다. 그 차원 $n$이 $2$ 이상이므로 1에 어긋난다.

**3.** 이제 $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 $B = I_2$이다. $K = -I_2 - A = \begin{pmatrix} -1 & -1 \\ 0 & -1 \end{pmatrix}$이면 $A + BK = -I_2$이다. 입력이 하나일 때 $(X + 1)^2$을 이루는 폐루프는 $\begin{pmatrix} 0 & 1 \\ -1 & -2 \end{pmatrix}$이고, 2에 의해 이것은 $-I_2$와 닮지도 않았다.

극배치 정리가 정해 주는 것은 특성다항식까지이다. 입력이 하나이면 겹친 근에 속하는 고유벡터는 상수배를 무시하면 하나뿐이고, 해에는 $t\exp(ct)$ 꼴의 항이 끼어든다.
:::

:::exercise[되먹임으로 멈춰 세울 수 있는 상태]
$(A, B)$가 안정화가능한 선형 제어계이고 $A$는 $n \times n$, $B$는 $n \times m$ 행렬이다.
$$
\mathcal{E} = \{x \in \mathbb{R}^n : Ax \in \operatorname{Col} B\}
$$
라 하자. $x \in \mathcal{E}$이면 $Ax + Bw = 0$인 $w \in \mathbb{R}^m$이 있으므로, 상수 제어 $w$로 $x$에 머물 수 있다.

1. $K$가 $A + BK$를 후르비츠 행렬로 만든다고 하자. $\mathcal{E}$는 $\mathbb{R}^n$의 부분공간이고 $\dim \mathcal{E} = \operatorname{rank} B$임을 보여라.
2. 1의 $K$와 $x^* \in \mathcal{E}$에 대하여, 모든 처음 상태에서 궤적이 $x^*$로 수렴하게 하는 $u = Kx + v$ 꼴의 되먹임($v \in \mathbb{R}^m$은 상수)이 있음을 보여라. 또 $v$가 무엇이든 궤적은 $\mathcal{E}$의 원소로 수렴함을 보여라.
3. $A = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$, $B = e_1$, $K = \begin{pmatrix} -1 & -1 \end{pmatrix}$에서 $\mathcal{E}$를 구하고, 상태를 $(5, 5)$로 보내는 $v$를 구하여라.
:::

:::solution
**1.** $S = A + BK$라 하자. $x \in \mathbb{R}^n$이면 $Sx - Ax = BKx \in \operatorname{Col} B$이므로 $Ax \in \operatorname{Col} B$인 것은 정확히 $Sx \in \operatorname{Col} B$일 때이다. $S$는 후르비츠 행렬이므로 $0$은 $S$의 고윳값이 아니고 $S$는 가역이다. 따라서
$$
\mathcal{E} = \{S^{-1}w : w \in \operatorname{Col} B\}
$$
이다. 곧 $\mathcal{E}$는 부분공간 $\operatorname{Col} B$를 동형사상 $T_{S^{-1}}$로 옮긴 것이므로 부분공간이고 차원은 $\dim \operatorname{Col} B = \operatorname{rank} B$이다.

**2.** $v \in \mathbb{R}^m$이 상수이면 [[state-feedback|상태 되먹임]]의 (4)에 의해 궤적은 $x' = Sx + Bv$를 따른다. $\bar{x} = -S^{-1}Bv$라 하면 $S\bar{x} + Bv = 0$이므로
$$
x(t) = \bar{x} + \exp(tS)(x(0) - \bar{x})
$$
는 $x'(t) = S(x(t) - \bar{x}) = Sx(t) + Bv$를 만족하고, [[linear-control-system|선형 제어계]]의 (1)에 의해 이것이 그 궤적이다. $S$가 후르비츠 행렬이므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)의 (iii)에 의해 $x(t)$는 $\bar{x}$로 수렴한다. $\bar{x} = S^{-1}(-Bv)$이므로 1에 의해 $\bar{x} \in \mathcal{E}$이다. 이것이 뒤의 주장이다.

$x^* \in \mathcal{E}$이면 1에 의해 $Sx^* \in \operatorname{Col} B$이므로 $Bv = -Sx^*$인 $v$가 있다. 이 $v$에서 $\bar{x} = x^*$이다.

**3.** $x = (x_1, x_2)$이면 $Ax = (x_2 - x_1, x_1 - x_2)$이고, 이것이 $e_1$의 배수인 것은 정확히 $x_1 = x_2$일 때이다. 따라서 $\mathcal{E}$는 $(1, 1)$의 배수 전체이고 차원은 $1 = \operatorname{rank} B$이다. 물이 오가는 두 물통은 높이가 같아야만 멈춘다.

$S = A + BK = \begin{pmatrix} -2 & 0 \\ 1 & -1 \end{pmatrix}$이고 고윳값은 $-2$와 $-1$이므로 후르비츠 행렬이다. $S(5, 5) = (-10, 0)$이므로 $Bv = (10, 0)$, 곧 $v = 10$이다. $(5, 5)$에 다가간 뒤의 입력은 $u = -5 - 5 + 10 = 0$에 가까워진다.
:::

:::exercise[안정하게 만드는 두 이득의 평균]
$(A, B)$가 선형 제어계이고 $A + BK_1$과 $A + BK_2$가 모두 후르비츠 행렬이라 하자. $K_0 = \tfrac12(K_1 + K_2)$를 생각한다.

1. $A = O$, $B = I_2$이고
   $$
   \begin{aligned}
   K_1 &= \begin{pmatrix} -1 & 6 \\ 0 & -1 \end{pmatrix}, \\
   K_2 &= \begin{pmatrix} -1 & 0 \\ 6 & -1 \end{pmatrix}
   \end{aligned}
   $$
   일 때 $A + BK_0$은 후르비츠 행렬이 아님을 보이고, $x' = (A + BK_0)x$의 한없이 커지는 해를 하나 구하여라.
2. 실계수 이차식 $X^2 + \alpha X + \beta$의 모든 복소수 근의 실수부가 음수인 것은 정확히 $\alpha > 0$이고 $\beta > 0$일 때임을 보여라.
3. $n = 2$이고 $m = 1$이면 $A + BK_0$은 후르비츠 행렬임을 보여라.
:::

:::solution
**1.** $A + BK_1 = K_1$과 $A + BK_2 = K_2$는 삼각행렬이고 고윳값은 $-1$뿐이므로 후르비츠 행렬이다. 그러나
$$
K_0 = \begin{pmatrix} -1 & 3 \\ 3 & -1 \end{pmatrix}
$$
이고 $K_0(1, 1) = 2(1, 1)$이므로 $2$가 고윳값이다. $x(t) = \exp(2t)(1, 1)$은 $x' = K_0x$의 해이고 한없이 커진다.

**2.** 두 복소수 근을 $c_1$, $c_2$라 하면 $c_1 + c_2 = -\alpha$이고 $c_1c_2 = \beta$이다. 근의 공식에 의해 $\alpha^2 < 4\beta$이면 두 근은 실수부가 $-\alpha/2$인 켤레복소수이고, $\alpha^2 \ge 4\beta$이면 두 근은 실수이다.

$\alpha^2 < 4\beta$이면 $\beta > 0$은 저절로 성립하고, 두 근의 실수부가 음수인 것은 정확히 $\alpha > 0$일 때이다. $\alpha^2 \ge 4\beta$라 하자. 두 실수가 모두 음수이면 합은 음수이고 곱은 양수이므로 $\alpha > 0$, $\beta > 0$이다. 거꾸로 $\beta > 0$이면 두 근은 $0$이 아니고 부호가 같으며, $\alpha > 0$이면 합이 음수이므로 둘 다 음수이다.

**3.** $A = \begin{pmatrix} a_{1,1} & a_{1,2} \\ a_{2,1} & a_{2,2} \end{pmatrix}$, $B = \begin{pmatrix} b_1 \\ b_2 \end{pmatrix}$, $K = \begin{pmatrix} k_1 & k_2 \end{pmatrix}$이라 하자. $A + BK$의 대각합은 $a_{1,1} + a_{2,2} + b_1k_1 + b_2k_2$이다. 행렬식은
$$
\begin{aligned}
&(a_{1,1} + b_1k_1)(a_{2,2} + b_2k_2) \\
&\quad - (a_{1,2} + b_1k_2)(a_{2,1} + b_2k_1)
\end{aligned}
$$
인데 $k_1k_2$의 항 $b_1b_2k_1k_2$가 서로 지워지므로 상수에 $k_1$의 상수배와 $k_2$의 상수배를 더한 꼴이다. 따라서 $p_{A+BK} = X^2 + \alpha(K)X + \beta(K)$의 두 계수는 모두 $K$의 성분의 일차식이고
$$
\begin{aligned}
\alpha(K_0) &= \tfrac12\bigl(\alpha(K_1) + \alpha(K_2)\bigr), \\
\beta(K_0) &= \tfrac12\bigl(\beta(K_1) + \beta(K_2)\bigr)
\end{aligned}
$$
이다. 2에 의해 $\alpha(K_1)$, $\alpha(K_2)$, $\beta(K_1)$, $\beta(K_2)$가 모두 양수이므로 평균도 양수이고, 다시 2에 의해 $A + BK_0$은 후르비츠 행렬이다.

1에서는 입력이 둘이어서 행렬식에 이득의 성분끼리의 곱이 남고, 평균이 그대로 전해지지 않는다. 안정하게 만드는 이득이 둘 있다고 해서 그 사이의 이득까지 쓸 수 있는 것은 아니다.
:::
