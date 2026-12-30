---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[유리수 하나와 함께 근사하기]
1. $1 \le q \le 16$이고 $\bigl|\frac{q}{3} - p_1\bigr| \le \frac{1}{4}$, $|q\sqrt{2} - p_2| \le \frac{1}{4}$인 정수 $p_1$, $p_2$가 있는 자연수 $q$를 모두 구하라.
2. $x$가 실수이고 $R$가 자연수이면, $1 \le q \le 3R$이고 $\frac{q}{3}$가 정수이며 $|qx - p| \le \frac{1}{R}$인 정수 $q$, $p$가 있음을 보여라.
3. $Q \ge 4$가 자연수일 때, $\theta = \bigl(\frac{1}{3}, x\bigr)$에 디리클레 동시 근사의 (1)을 바로 쓴 것과 2에 $R = Q$를 넣은 것을 견주어라. 어느 쪽이 $q$의 범위를 더 좁게 주는가?
:::

:::solution
**1.** $q$가 $3$의 배수가 아니면 $\frac{q}{3}$에서 가장 가까운 정수까지의 거리는 $\frac{1}{3}$이고 $\frac{1}{4}$보다 크다. 따라서 $q$는 $3, 6, 9, 12, 15$ 가운데 하나이고, 이때 첫 조건은 $p_1 = \frac{q}{3}$로 성립한다. $q\sqrt{2}$의 값은 차례로
$$
\begin{gathered}
4.242\cdots, \quad 8.485\cdots, \\
12.727\cdots, \quad 16.970\cdots, \\
21.213\cdots
\end{gathered}
$$
이다. 가장 가까운 정수까지의 거리가 $0.25$ 이하인 것은 첫째, 넷째, 다섯째이다. 답은 $q = 3, 12, 15$이다.

**2.** 실수 $3x$와 $R$에 [[dirichlet-simultaneous-approximation|디리클레 동시 근사]]의 (1)을 $n = 1$로 쓰면 $1 \le q' \le R$이고 $|q' \cdot 3x - p| \le \frac{1}{R}$인 정수 $q'$, $p$가 있다. $q = 3q'$으로 두면 $1 \le q \le 3R$이고 $\frac{q}{3} = q'$은 정수이며 $|qx - p| \le \frac{1}{R}$이다.

**3.** 디리클레 동시 근사의 (1)은 $n = 2$이므로 $1 \le q \le Q^2$인 $q$를 주고, 2는 $1 \le q \le 3Q$인 $q$를 준다. $Q \ge 4$이면 $3Q < Q^2$이므로 2의 범위가 더 좁다. 오차도 뒤지지 않는다. $x$에 대한 오차의 한계는 둘 다 $\frac{1}{Q}$이고 $\frac{1}{3}$에 대한 오차는 2에서 $0$이다. 분모를 아는 유리수는 근사할 좌표로 세지 않고 $q$를 그 분모의 배수로 잡는 편이 낫다.
:::

:::exercise[일차형식의 값은 언제 빽빽한가]
$n$은 자연수이고 $\theta_1, \dots, \theta_n$은 실수이다. 정수 $q_0, q_1, \dots, q_n$에 대한 $q_0 + q_1\theta_1 + \cdots + q_n\theta_n$의 값 전체의 집합을 $V$라 하자.

1. $\theta_1, \dots, \theta_n$이 모두 유리수이면, $V$의 원소를 하나도 품지 않는 열린구간 $(0, \eta)$($\eta > 0$)가 있음을 보여라.
2. 적어도 하나가 무리수이면, $\alpha < \beta$인 모든 실수 $\alpha$, $\beta$에 대하여 $\alpha < v < \beta$인 $v \in V$가 있음을 보여라.
:::

:::solution
**1.** 모든 $\theta_i$를 자연수 $d$를 분모로 하는 분수로 쓸 수 있다. 그러면 $V$의 원소는 모두 정수를 $d$로 나눈 것이므로 $0$보다 크면 $\frac{1}{d}$ 이상이다. $\eta = \frac{1}{d}$로 두면 된다.

**2.** $\theta_i$가 무리수라 하자. $0$이 아닌 정수 $m$에서 $m\theta_i$가 정수이면 $\theta_i$가 유리수이므로, [[averages-of-trigonometric-products|코사인 곱의 평균]]의 (1)을 $n = 1$로 써서 $1, \theta_i$는 $\mathbb{Q}$ 위에서 일차독립이다. [[small-values-of-linear-forms|일차형식의 작은 값]]의 (2)를 $n = 1$로 쓰면
$$
0 < |a + b\theta_i| \le \frac{1}{|b|}
$$
이고 $b \ne 0$인 정수의 쌍 $(a, b)$가 무한히 많다.

자연수 $H_0$을 정하자. $1 \le |b| \le H_0$인 것은 유한 개뿐이다. $b$가 유한 개이고, $b$마다 $|a| \le 1 + H_0|\theta_i|$이기 때문이다. 따라서 $|b| > H_0$인 쌍이 있고 그때 값의 절댓값은 $\frac{1}{H_0}$보다 작다. $\frac{1}{H_0} < \beta - \alpha$인 $H_0$에서 이렇게 얻은 값의 절댓값을 $\ell$이라 하면 $0 < \ell < \beta - \alpha$이고, 부호를 바꾸어도 $V$에 들므로 $\ell \in V$이다.

$k = \bigl\lfloor \frac{\alpha}{\ell} \bigr\rfloor + 1$로 두면 $\frac{\alpha}{\ell} < k \le \frac{\alpha}{\ell} + 1$이므로 $\alpha < k\ell \le \alpha + \ell < \beta$이다. $V$는 $\ell$의 정수배를 모두 품으므로 $v = k\ell$이 원하는 원소이다.
:::

:::exercise[정수행렬로 바꾼 좌표]
$A$는 성분이 모두 정수인 $n \times n$ 행렬이고 $\theta \in \mathbb{R}^n$이다. $\eta = A\theta$로 두고 그 성분을 $\eta_1, \dots, \eta_n$으로 쓴다.

1. $1, \theta_1, \dots, \theta_n$이 $\mathbb{Q}$ 위에서 일차독립이고 $\det A \ne 0$이면 $1, \eta_1, \dots, \eta_n$도 $\mathbb{Q}$ 위에서 일차독립임을 보여라.
2. $q(\sqrt{2} + \sqrt{3})$에서 그 바닥을 뺀 것은 $0.5$와의 차이가 $0.01$보다 작고, $q(\sqrt{2} - \sqrt{3})$에서 그 바닥을 뺀 것은 $0.99$보다 큰 자연수 $q$가 무한히 많음을 보여라.
3. $\det A \ne 0$이라는 가정을 빼면 1이 성립하지 않는 $2 \times 2$ 행렬 $A$의 예를 하나 들어라.
:::

:::solution
**1.** $m \in \mathbb{Z}^n$이 $0$이 아니라 하자. [[standard-inner-product|표준내적]]의 (4)에 의해
$$
\begin{aligned}
m_1\eta_1 + \cdots + m_n\eta_n &= \langle A\theta, m \rangle \\
&= \langle \theta, A^Tm \rangle
\end{aligned}
$$
이다. [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $\det A^T = \det A \ne 0$이므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)에 의해 $A^Tm \ne 0$이고, $A^Tm$의 성분은 정수이다. [[averages-of-trigonometric-products|코사인 곱의 평균]]의 (1)에 의해 $\langle \theta, A^Tm \rangle$은 정수가 아니다. $m$은 임의였으므로 같은 (1)에 의해 $1, \eta_1, \dots, \eta_n$은 일차독립이다.

**2.** [[diophantine-approximation-examples|디오판토스 근사의 예]]의 (1)에 의해 $1, \sqrt{2}, \sqrt{3}$은 $\mathbb{Q}$ 위에서 일차독립이다. $A = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$의 행렬식은 $-2$이므로 1에 의해 $1$, $\sqrt{2} + \sqrt{3}$, $\sqrt{2} - \sqrt{3}$도 일차독립이다. [[kronecker-approximation-theorem|크로네커 근사 정리]]의 (3)에 $y = (0.5, 1)$, $\varepsilon = 0.01$을 넣으면 된다. 둘째 조건은 바닥을 뺀 것이 $1 - 0.01 = 0.99$보다 크다는 말이다.

**3.** $\theta = (\sqrt{2}, \sqrt{3})$, $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$이면 $\det A = 0$이고 $\eta_2 = 2\eta_1$이다. $2\eta_1 - \eta_2 = 0$은 정수이므로 $1, \eta_1, \eta_2$는 일차독립이 아니다.
:::

:::exercise[세 제곱근을 한꺼번에]
1. $1, \sqrt{2}, \sqrt{3}, \sqrt{6}$은 $\mathbb{Q}$ 위에서 일차독립임을 보여라.
2. $q\sqrt{2}$, $q\sqrt{3}$, $q\sqrt{6}$의 소수점 아래 첫 자리가 차례로 $1$, $2$, $3$인 자연수 $q$가 무한히 많음을 보여라. 그런 $q$를 하나 찾아라.
3. $q\sqrt{2}$, $q\sqrt{3}$, $q(\sqrt{2} + \sqrt{3})$의 소수점 아래 첫 자리가 차례로 $1$, $2$, $5$인 자연수 $q$는 없음을 보여라.
:::

:::solution
**1.** 유리수 $a$, $b$, $c$, $d$가 $a + b\sqrt{2} + c\sqrt{3} + d\sqrt{6} = 0$을 만족한다고 하자. $\sqrt{6} = \sqrt{2}\sqrt{3}$이므로
$$
a + b\sqrt{2} = -(c + d\sqrt{2})\sqrt{3}
$$
이다. $c$, $d$ 가운데 $0$이 아닌 것이 있다고 하자. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{2}$는 무리수이므로 $c + d\sqrt{2}$와 $c - d\sqrt{2}$는 $0$이 아니고, 그 곱 $c^2 - 2d^2$은 $0$이 아닌 유리수이다. 따라서
$$
\sqrt{3} = -\frac{(a + b\sqrt{2})(c - d\sqrt{2})}{c^2 - 2d^2}
$$
이고, 오른쪽을 펼치면 유리수 $r$, $s$로 $r + s\sqrt{2}$의 꼴이다. 이것은 $1, \sqrt{2}, \sqrt{3}$이 $\mathbb{Q}$ 위에서 일차독립이라는 [[diophantine-approximation-examples|디오판토스 근사의 예]]의 (1)에 어긋난다. 그러므로 $c = d = 0$이고, $a + b\sqrt{2} = 0$에서 $a = b = 0$이다.

**2.** 1에 의해 [[kronecker-approximation-theorem|크로네커 근사 정리]]의 (3)을 $\theta = (\sqrt{2}, \sqrt{3}, \sqrt{6})$에 쓸 수 있다. $y = (0.15, 0.25, 0.35)$, $\varepsilon = 0.05$로 두면, 바닥을 뺀 세 수가 각각 $0.1$과 $0.2$, $0.2$와 $0.3$, $0.3$과 $0.4$ 사이에 있는 $q$가 무한히 많다. 이것이 첫 자리의 조건이다.

$q = 290$이 한 예이다. $290\sqrt{2} = 410.12\cdots$, $290\sqrt{3} = 502.29\cdots$, $290\sqrt{6} = 710.35\cdots$이다.

**3.** 앞의 두 조건이 성립하면 정수 $p_1$, $p_2$가 있어 $p_1 + 0.1 \le q\sqrt{2} < p_1 + 0.2$이고 $p_2 + 0.2 \le q\sqrt{3} < p_2 + 0.3$이다. 더하면 $q(\sqrt{2} + \sqrt{3})$은 $p_1 + p_2 + 0.3$ 이상이고 $p_1 + p_2 + 0.5$보다 작다. 그 소수점 아래 첫 자리는 $3$이거나 $4$이고 $5$일 수 없다.
:::

:::exercise[1, √2, √3의 일차형식의 아래 어림]
정수 $a$, $b$, $c$에 대하여 $L = a + b\sqrt{2} + c\sqrt{3}$으로 두자.

1. $L$에 $a + b\sqrt{2} - c\sqrt{3}$, $a - b\sqrt{2} + c\sqrt{3}$, $a - b\sqrt{2} - c\sqrt{3}$을 모두 곱하면 $(a^2 + 2b^2 - 3c^2)^2 - 8a^2b^2$이 됨을 보여라.
2. $a$, $b$, $c$가 모두 $0$인 것이 아니고 $M$이 $|a|$, $|b|$, $|c|$ 이상인 자연수이면 $|L| \ge \dfrac{1}{72M^3}$임을 보여라.
3. $\tau > 3$이 실수이고 $K$가 양수라 하자. $b$, $c$ 가운데 적어도 하나가 $0$이 아니고, $|b|$와 $|c|$ 가운데 크거나 같은 쪽을 $H$라 할 때 $|L| \le KH^{-\tau}$인 정수의 열 $(a, b, c)$는 유한 개뿐임을 보여라.
4. 지수가 $2$이고 $K = 1$이면 그런 열이 무한히 많음을 보여라.
:::

:::solution
**1.** 두 개씩 묶는다. $s = a^2 + 2b^2 - 3c^2$으로 두면
$$
\begin{aligned}
&(a + b\sqrt{2} + c\sqrt{3})(a + b\sqrt{2} - c\sqrt{3}) \\
&\quad = (a + b\sqrt{2})^2 - 3c^2 \\
&\quad = s + 2ab\sqrt{2}
\end{aligned}
$$
이고, $b$를 $-b$로 바꾸면 나머지 둘의 곱은 $s - 2ab\sqrt{2}$이다. 둘을 곱하면 $s^2 - 8a^2b^2$이다.

**2.** [[diophantine-approximation-examples|디오판토스 근사의 예]]의 (1)에 의해 $1, \sqrt{2}, \sqrt{3}$은 $\mathbb{Q}$ 위에서 일차독립이므로 1의 네 인수는 모두 $0$이 아니다. 따라서 그 곱은 $0$이 아닌 정수이고 절댓값이 $1$ 이상이다. $1.415^2 > 2$이고 $1.733^2 > 3$이므로 $L$이 아닌 세 인수의 절댓값은 각각
$$
(1 + \sqrt{2} + \sqrt{3})M < 4.148M
$$
이하이고, $4.148^3 < 72$이므로 세 인수의 곱의 절댓값은 $72M^3$보다 작다. 그러므로 $|L| \ge \dfrac{1}{72M^3}$이다.

**3.** 그런 열에서 $H \ge 1$이므로 $|L| \le K$이고
$$
\begin{aligned}
|a| &\le K + |b|\sqrt{2} + |c|\sqrt{3} \\
&\le K + 4H \le (K + 4)H
\end{aligned}
$$
이다. $k$를 $K + 4$ 이상인 자연수로 두면 $M = kH$에 2를 쓸 수 있어 $\dfrac{1}{72k^3H^3} \le KH^{-\tau}$, 곧 $H^{\tau - 3} \le 72k^3K$이다. $\tau - 3 > 0$이므로 [[real-power|양수의 실수 거듭제곱]]의 (4), (6)에 의해 $H \le (72k^3K)^{1/(\tau - 3)}$이다. $H$가 한계를 가지므로 $b$, $c$가 유한 개이고, $|a| \le kH$이므로 $a$도 유한 개이다.

**4.** $1, \sqrt{2}, \sqrt{3}$이 $\mathbb{Q}$ 위에서 일차독립이므로 [[small-values-of-linear-forms|일차형식의 작은 값]]의 (2)를 $n = 2$로 쓰면 $0 < |L| \le \dfrac{1}{H^2}$인 정수의 열이 무한히 많다. 지수가 $2$보다 크고 $3$ 이하일 때 어떻게 되는지는 이 문제의 방법으로 알 수 없다.
:::

:::exercise[관계가 막는 목표]
$\theta \in \mathbb{R}^n$이고, $0$이 아닌 $m \in \mathbb{Z}^n$에서 $m_1\theta_1 + \cdots + m_n\theta_n$이 정수라 하자. $\alpha \in \mathbb{R}^n$이고 $m_1\alpha_1 + \cdots + m_n\alpha_n$에서 가장 가까운 정수까지의 거리를 $d$라 하자.

1. 모든 정수 $q$, $p_1, \dots, p_n$에 대하여 $n$개의 수 $|q\theta_i - p_i - \alpha_i|$ 가운데 적어도 하나는
   $$
   \frac{d}{|m_1| + \cdots + |m_n|}
   $$
   이상임을 보여라.
2. 모든 정수 $q$, $p_1$, $p_2$에 대하여 $\bigl|q\sqrt{5} - p_1 - \frac{1}{3}\bigr|$과 $\bigl|q\sqrt{45} - p_2 - \frac{1}{2}\bigr|$ 가운데 적어도 하나는 $\frac{1}{8}$ 이상임을 보여라.
3. 2의 목표 $\bigl(\frac{1}{3}, \frac{1}{2}\bigr)$을 $\bigl(\frac{1}{2}, \frac{1}{2}\bigr)$로 바꾸면, 모든 양수 $\varepsilon$에 대하여 두 수가 모두 $\varepsilon$보다 작은 정수 $q$, $p_1$, $p_2$가 있음을 보여라.
:::

:::solution
**1.** $\beta_i = q\theta_i - p_i - \alpha_i$로 두면
$$
\begin{aligned}
&m_1\beta_1 + \cdots + m_n\beta_n \\
&\quad = N - (m_1\alpha_1 + \cdots + m_n\alpha_n)
\end{aligned}
$$
이고, 가정에 의해 $N$은 정수이다. 따라서 왼쪽의 절댓값은 $d$ 이상이다. $|\beta_i|$ 가운데 가장 큰 것을 $\beta$라 하면 왼쪽의 절댓값은 $(|m_1| + \cdots + |m_n|)\beta$ 이하이다. $m \ne 0$이므로 나누면 된다.

**2.** $\sqrt{45} = 3\sqrt{5}$이므로 $m = (3, -1)$에서 $3\sqrt{5} - \sqrt{45} = 0$은 정수이다. $3 \cdot \frac{1}{3} - \frac{1}{2} = \frac{1}{2}$이므로 $d = \frac{1}{2}$이고, 1의 한계는 $\frac{1/2}{4} = \frac{1}{8}$이다.

**3.** [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{5}$는 무리수이다. $0$이 아닌 정수 $m$에서 $m\sqrt{5}$는 정수가 아니므로 [[averages-of-trigonometric-products|코사인 곱의 평균]]의 (1)에 의해 $1, \sqrt{5}$는 $\mathbb{Q}$ 위에서 일차독립이다. [[kronecker-approximation-theorem|크로네커 근사 정리]]의 (1)을 $n = 1$로 쓰면 $\bigl|q\sqrt{5} - p_1 - \frac{1}{2}\bigr| < \frac{\varepsilon}{3}$인 정수 $q$, $p_1$이 있다. $p_2 = 3p_1 + 1$로 두면
$$
\begin{aligned}
&q\sqrt{45} - p_2 - \frac{1}{2} \\
&\quad = 3\Bigl(q\sqrt{5} - p_1 - \frac{1}{2}\Bigr)
\end{aligned}
$$
이므로 절댓값이 $\varepsilon$보다 작다. 이 목표에서는 $3 \cdot \frac{1}{2} - \frac{1}{2} = 1$이 정수여서 1의 $d$가 $0$이다.
:::

:::exercise[$\frac{1}{3}$의 배수에서 본 코사인의 평균]
$\theta = \frac{1}{3}$이라 하자. $1$과 $\theta$는 $\mathbb{Q}$ 위에서 일차종속이다. 자연수 $K$, $N$과 실수 $\alpha$에 대하여
$$
\begin{aligned}
&A_K(N, \alpha) \\
&\quad = \frac{1}{N}\sum_{q=1}^{N} \Bigl(\cos\bigl(\pi(\tfrac{q}{3} - \alpha)\bigr)\Bigr)^{2K}
\end{aligned}
$$
로 둔다.

1. $K$가 $1$이거나 $2$이고 $N$이 $3$의 배수이면, 모든 $\alpha$에서 $A_K(N, \alpha) = \dfrac{C(2K, K)}{4^K}$임을 보여라.
2. $N$이 $3$의 배수이면 모든 $\alpha$에서
   $$
   A_3(N, \alpha) = \frac{5}{16} + \frac{\cos(6\pi\alpha)}{32}
   $$
   임을 보여라.
3. $K = 3$일 때 코사인 곱의 평균의 (4)의 결론이 이 $\theta$에서 성립하지 않음을 보여라.
:::

:::solution
**1.** [[averages-of-trigonometric-products|코사인 곱의 평균]]의 (2)를 $n = 1$로 쓰면, $c_K(s) = \dfrac{C(2K, K + s)}{4^K}$이고
$$
\begin{aligned}
&\Bigl(\cos\bigl(\pi(\tfrac{q}{3} - \alpha)\bigr)\Bigr)^{2K} \\
&\quad = \sum_{s=-K}^{K} c_K(s)\exp(-2\pi i s\alpha) \\
&\qquad\quad \cdot \exp\Bigl(\frac{2\pi i sq}{3}\Bigr)
\end{aligned}
$$
이다. $w = \exp\bigl(\frac{2\pi i s}{3}\bigr)$로 두면 $w^3 = 1$이다. $s$가 $3$의 배수가 아니면 $w \ne 1$이고 $(w - 1)(1 + w + w^2) = w^3 - 1 = 0$이므로, 이웃한 세 $q$에 대한 $w^q$의 합은 $0$이다. $s$가 $3$의 배수이면 $w = 1$이다. 그래서 $N$이 $3$의 배수이면 평균에는 $s$가 $3$의 배수인 항만 남는다.

$K \le 2$이면 $|s| \le K$인 $3$의 배수는 $s = 0$뿐이고 남는 것은 $c_K(0)$이다. 값은 $K = 1$에서 $\frac{1}{2}$, $K = 2$에서 $\frac{3}{8}$이다.

**2.** $K = 3$이면 $s = -3, 0, 3$의 세 항이 남는다. $c_3(0) = \frac{20}{64} = \frac{5}{16}$이고 $c_3(3) = c_3(-3) = \frac{1}{64}$이므로
$$
\begin{aligned}
A_3(N, \alpha) &= \frac{5}{16} + \frac{1}{64}\bigl(\exp(6\pi i\alpha) \\
&\qquad + \exp(-6\pi i\alpha)\bigr) \\
&= \frac{5}{16} + \frac{\cos(6\pi\alpha)}{32}
\end{aligned}
$$
이다.

**3.** 결론이 성립한다면 실수 $E$가 있어 모든 $N$에서 $|A_3(N, 0) - \frac{5}{16}| \le \frac{E}{N}$이다. 그런데 $N$이 $3$의 배수이면 2에 의해 왼쪽은 $\frac{1}{32}$이다. $N > 32E$인 $3$의 배수에서 어긋난다. 1이 보이듯 $K$가 $1$이나 $2$일 때는 관계 $3 \cdot \frac{1}{3} = 1$이 드러나지 않는다. $K$가 작으면 $|s| \le K$인 $s$ 가운데 이 관계를 주는 $0$이 아닌 것이 없기 때문이다. $K$가 $3$이 되면 관계가 드러나므로, (4)는 모든 $K$에 통하도록 일차독립을 가정한다.
:::
