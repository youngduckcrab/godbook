---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[상태 셋에서 두 자산의 투자선 구하기]
확률이 차례로 $\frac14$, $\frac14$, $\frac12$인 세 상태에서 자산 $1$의 수익은 $0$, $4$, $4$이고 자산 $2$의 수익은 $3$, $3$, $1$이라 하자.

1. 평균벡터 $\mu$와 공분산행렬 $\mathsf{C}$를 구하고, $\mathsf{C}$가 양의 정부호임을 보여라.
2. 모든 비중 가운데 분산이 가장 작은 것과 그 평균, 분산을 구하라.
3. 모두 자산 $2$에 넣은 비중 $(0, 1)$은 효율적이 아님을 보이고, 이 비중과 분산이 같은 효율적 비중을 구하라.
:::

:::solution
**1.** $\mathbb{E}(R_1) = 1 + 2 = 3$, $\mathbb{E}(R_2) = \frac34 + \frac34 + \frac12 = 2$이므로 $\mu = (3, 2)$이다. 평균을 뺀 값은 $(-3, 1, 1)$과 $(1, 1, -1)$이다. 따라서
$$
\begin{aligned}
\operatorname{Var}(R_1) &= \tfrac94 + \tfrac14 + \tfrac12 = 3, \\
\operatorname{Var}(R_2) &= 1, \\
\operatorname{Cov}(R_1, R_2) &= -\tfrac34 + \tfrac14 - \tfrac12 = -1
\end{aligned}
$$
이고
$$
\mathsf{C} = \begin{pmatrix} 3 & -1 \\ -1 & 1 \end{pmatrix}
$$
이다. $\langle \mathsf{C}x, x \rangle = 3x_1^2 - 2x_1x_2 + x_2^2 = 2x_1^2 + (x_1 - x_2)^2$은 $0$ 이상이고, $0$이면 $x_1 = 0$이고 $x_1 = x_2$이므로 $x = 0$이다. 곧 $\mathsf{C}$는 양의 정부호이다.

**2.** $\mathsf{C}^{-1} = \frac12\begin{pmatrix} 1 & 1 \\ 1 & 3 \end{pmatrix}$이므로 $\mathsf{C}^{-1}\mathbf{1}_2 = (1, 2)$, $\mathsf{C}^{-1}\mu = \bigl(\frac52, \frac92\bigr)$이다. $\mu$는 $\mathbf{1}_2$의 실수배가 아니므로 [[efficient-frontier|효율적 투자선]]을 쓸 수 있고, 그 기호로
$$
\begin{aligned}
a &= 3, & b &= 7, \\
c &= \tfrac{33}{2}, & \Delta &= \tfrac12
\end{aligned}
$$
이다. 효율적 투자선의 (2)에 의해 분산이 가장 작은 비중은 $w_0 = \bigl(\frac13, \frac23\bigr)$ 하나이고 평균은 $\frac73$, 분산은 $\frac13$이다.

**3.** $(0, 1)$의 평균은 $2$이다. 자산이 둘이므로 효율적 투자선의 (5)에 의해 $(0, 1) = w(2)$이다. $2 < \frac73$이므로 (4)에 의해 효율적이 아니다.

(1)에 의해 평균이 $e$인 비중의 분산은 $V(e) = 2\bigl(3e^2 - 14e + \frac{33}{2}\bigr) = 6e^2 - 28e + 33$이다. $(0, 1)$의 분산은 $1$이고, $V(e) = 1$은 $3e^2 - 14e + 16 = (e - 2)(3e - 8) = 0$과 같은 말이므로 $e = 2$이거나 $e = \frac83$이다. 효율적인 것은 $\frac83 \ge \frac73$인 쪽뿐이다. 평균이 $\frac83$인 비중은 $3w_1 + 2w_2 = \frac83$, $w_1 + w_2 = 1$에서 $\bigl(\frac23, \frac13\bigr)$이다. 이 비중은 $(0, 1)$과 분산이 같고 평균이 $\frac23$만큼 크다.
:::

:::exercise[손실을 없애는 대가]
$[0, \infty)$에서 $U(x) = \sqrt x$라 하자. $w \ge 64$인 금액을 가진 사람이 확률 $\frac12$로 $64$를 잃고 확률 $\frac12$로 잃지 않는다. 남는 금액을 $X_w$라 하고, $\pi(w) = w - \operatorname{ce}_U(X_w)$로 두자.

1. $\pi(w)$는, 미리 $\pi$를 내고 손실을 없앤 것과 그대로 둔 것의 기대효용이 같은 금액 $\pi$임을 보이고, $\pi(100)$과 $\pi(289)$를 구하라.
2. 모든 $w \ge 64$에서
   $$
   \pi(w) = 16 + \frac{32}{1 + \sqrt{1 - 64/w}}
   $$
   임을 보여라.
3. $\pi$는 순감소이고 늘 평균 손실 $32$보다 큼을 보여라.
:::

:::solution
**1.** $\pi$를 내면 남는 금액은 상수 $w - \pi$이고 그 기대효용은 $U(w - \pi)$이다. 이것이 $\mathbb{E}(U(X_w))$와 같은 것은 [[certainty-equivalent|확실성 등가]]의 정의에 의해 정확히 $w - \pi = \operatorname{ce}_U(X_w)$일 때이다.

$w = 100$이면 $X_w$의 값은 $100$과 $36$이므로 $\mathbb{E}(U(X_w)) = \frac{10 + 6}{2} = 8$이고 $\operatorname{ce}_U(X_w) = 64$, $\pi(100) = 36$이다. $w = 289$이면 값은 $289$와 $225$이므로 기대효용은 $\frac{17 + 15}{2} = 16$이고 $\operatorname{ce}_U(X_w) = 256$, $\pi(289) = 33$이다.

**2.** 확실성 등가는
$$
\begin{aligned}
&\Bigl(\frac{\sqrt w + \sqrt{w - 64}}{2}\Bigr)^2 \\
&\quad = \frac{w}{2} - 16 + \frac12\sqrt{w(w - 64)}
\end{aligned}
$$
이다. $\rho = \sqrt{1 - 64/w}$로 두면 $0 \le \rho < 1$이고 $\sqrt{w(w - 64)} = w\rho$이다. $w(1 - \rho^2) = 64$이므로
$$
\begin{aligned}
\pi(w) &= 16 + \frac{w(1 - \rho)}{2} \\
&= 16 + \frac{w(1 - \rho^2)}{2(1 + \rho)} \\
&= 16 + \frac{32}{1 + \rho}
\end{aligned}
$$
이다.

**3.** $w$가 커지면 $\frac{64}{w}$는 순감소하므로 $\rho$는 순증가하고, 2에 의해 $\pi(w)$는 순감소한다. $\rho < 1$이므로 $\frac{32}{1 + \rho} > 16$이고 $\pi(w) > 32$이다.
:::

:::exercise[위험회피도에서 효용함수 찾기]
1. $[0, \infty)$에서 정의된 2번 미분가능한 함수 $U$가 모든 $x \ge 0$에서 $U'(x) > 0$, $\alpha_U(x) = \frac{1}{x + 2}$이고 $U(0) = 0$, $U(2) = 1$이면 $U$는 무엇인가?
2. $n$이 자연수이고 $x_1, \dots, x_n$과 $h$가 양의 실수이면
   $$
   \begin{aligned}
   &\bigl((x_1 + h) \cdots (x_n + h)\bigr)^{1/n} \\
   &\quad \ge (x_1 \cdots x_n)^{1/n} + h
   \end{aligned}
   $$
   임을, 두 효용함수의 위험회피도를 견주어 보여라.
:::

:::solution
**1.** $W(x) = \ln(x + 2)$로 두면 $W'(x) = \frac{1}{x + 2} > 0$, $W''(x) = -\frac{1}{(x + 2)^2}$이므로 $\alpha_W(x) = \frac{1}{x + 2} = \alpha_U(x)$이다. [[arrow-pratt-risk-aversion|애로–프랫 위험회피도]]의 (2)에 의해 $U = kW + l$인 실수 $k > 0$과 $l$이 있다. $U(0) = k\ln 2 + l = 0$이고 $U(2) = k\ln 4 + l = 2k\ln 2 + l = 1$이므로 $k = \frac{1}{\ln 2}$, $l = -1$이다. 따라서
$$
U(x) = \frac{\ln(x + 2)}{\ln 2} - 1
$$
이다. 거꾸로 이 함수는 모든 조건을 만족한다.

**2.** $\mathbb{R}_{>0}$에서 $U(x) = \ln x$, $W(x) = \ln(x + h)$라 하자. 둘 다 2번 미분가능하고 도함수가 양수이며, 모든 $x > 0$에서
$$
\alpha_U(x) = \frac1x > \frac{1}{x + h} = \alpha_W(x)
$$
이다. 상태가 $n$개이고 확률이 $\frac1n$씩이며 상태 $i$에서의 값이 $x_i$인 확률변수를 $X$라 하자. 애로–프랫 위험회피도의 (1)에 의해 $\operatorname{ce}_U(X) \le \operatorname{ce}_W(X)$이다.

[[certainty-equivalent|확실성 등가]]의 정의에서 $\ln\operatorname{ce}_U(X) = \frac1n(\ln x_1 + \cdots + \ln x_n)$이므로 $\operatorname{ce}_U(X) = (x_1 \cdots x_n)^{1/n}$이다. 같은 방법으로 $\operatorname{ce}_W(X) + h = \bigl((x_1 + h) \cdots (x_n + h)\bigr)^{1/n}$이다. 두 식을 부등식에 넣으면 된다.
:::

:::exercise[자산을 하나 더할 때의 샤프 비율]
$n$이 자연수이고 $\mathsf{C}'$이 양의 정부호인 $(n + 1) \times (n + 1)$ 대칭행렬, $\nu' = (\nu_1, \dots, \nu_n, \nu_{n+1}) \in \mathbb{R}^{n+1}$이라 하자. $\mathsf{C}'$의 처음 $n$개의 행과 열로 된 행렬을 $\mathsf{C}$, $(\nu_1, \dots, \nu_n)$을 $\nu$라 하고 $\nu \ne 0$이라 하자. $\kappa = \langle \mathsf{C}^{-1}\nu, \nu \rangle$, $\kappa' = \langle \mathsf{C}'^{-1}\nu', \nu' \rangle$이다. [[tangency-portfolio|접점 포트폴리오]]의 (1)에 의해 $\sqrt\kappa$와 $\sqrt{\kappa'}$은 처음 $n$개의 자산과 $n + 1$개의 자산에서 샤프 비율의 가장 큰 값이다.

1. $\mathsf{C}$가 양의 정부호이고 $\kappa \le \kappa'$임을 보여라.
2. $z = \mathsf{C}^{-1}\nu$라 하자. $\kappa = \kappa'$인 것은 정확히 $\nu_{n+1} = \mathsf{C}'_{n+1,1}z_1 + \cdots + \mathsf{C}'_{n+1,n}z_n$일 때임을 보여라.
3. 새 자산의 수익이 처음 $n$개의 수익과 모두 상관없고 분산이 $v > 0$이면 $\kappa' = \kappa + \frac{\nu_{n+1}^2}{v}$임을 보여라.
:::

:::solution
$x \in \mathbb{R}^n$의 끝에 $0$을 붙인 $\mathbb{R}^{n+1}$의 벡터를 $\bar x$로 쓰자. $\langle \mathsf{C}'\bar x, \bar x \rangle = \langle \mathsf{C}x, x \rangle$이고 $\langle \nu', \bar x \rangle = \langle \nu, x \rangle$이다.

**1.** $x \ne 0$이면 $\bar x \ne 0$이므로 $\langle \mathsf{C}x, x \rangle = \langle \mathsf{C}'\bar x, \bar x \rangle > 0$이다. $\mathsf{C}$는 대칭행렬이므로 양의 정부호이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 가역이다.

$z = \mathsf{C}^{-1}\nu$이면 $\langle \nu', \bar z \rangle = \langle \nu, z \rangle = \kappa$이고 $\langle \mathsf{C}'\bar z, \bar z \rangle = \langle \nu, z \rangle = \kappa$이다. 접점 포트폴리오의 (1)을 $\mathsf{C}'$, $\nu'$, $\bar z$에 쓰면 $\kappa^2 \le \kappa'\kappa$이다. $\kappa > 0$이므로 $\kappa \le \kappa'$이다.

**2.** $\kappa = \kappa'$인 것은 위의 부등식에서 등호가 성립하는 것이고, 접점 포트폴리오의 (1)에 의해 정확히 $\bar z = s\mathsf{C}'^{-1}\nu'$, 곧 $\mathsf{C}'\bar z = s\nu'$인 실수 $s$가 있을 때이다.

$\mathsf{C}'\bar z$의 처음 $n$개의 성분은 $\mathsf{C}z = \nu$이고, 마지막 성분은 $\mathsf{C}'_{n+1,1}z_1 + \cdots + \mathsf{C}'_{n+1,n}z_n$이다. $\mathsf{C}'\bar z = s\nu'$이면 처음 $n$개의 성분에서 $\nu = s\nu$이고 $\nu \ne 0$이므로 $s = 1$이며, 마지막 성분에서 원하는 등식을 얻는다. 거꾸로 그 등식이 성립하면 $\mathsf{C}'\bar z = \nu'$이므로 $s = 1$로 등호가 성립한다.

**3.** 이때 $\mathsf{C}'$의 마지막 행과 열은 $(n + 1, n + 1)$ 성분 $v$만 남고 나머지가 $0$이다. $z$의 끝에 $\frac{\nu_{n+1}}{v}$을 붙인 벡터를 $z'$이라 하면 $\mathsf{C}'z' = \nu'$이므로 $z' = \mathsf{C}'^{-1}\nu'$이고
$$
\kappa' = \langle z', \nu' \rangle = \kappa + \frac{\nu_{n+1}^2}{v}
$$
이다. 2와 맞추어 보면 $\kappa' = \kappa$인 것은 정확히 $\nu_{n+1} = 0$일 때이다.
:::

:::exercise[완비가 아닌 시장의 최적 금액]
상태가 셋이고 확률이 $p = \bigl(\frac12, \frac14, \frac14\bigr)$, $x = 1$이라 하자. $\mathcal{G}$는 $(2, 0, -1)$의 실수배 전체이다. 기호는 [[utility-maximization-in-a-finite-market|유한 시장에서 기대효용의 최대화]]의 것이다.

1. $U = \ln$일 때 최적인 벡터 $W^*$과 (1)의 $q^*$을 구하라.
2. 1의 $q^*$에 대하여 $\mathcal{G}' = \{G \in \mathbb{R}^3 : \langle q^*, G \rangle = 0\}$이라 하자. $\mathcal{G}$를 $\mathcal{G}'$으로 바꾸어도 로그 효용의 최적인 벡터가 같음을 보여라.
3. $U(y) = 2\sqrt y$이면 $\mathcal{G}$에서 최적인 벡터와 $\mathcal{G}'$에서 최적인 벡터가 서로 다름을 보여라.
:::

:::solution
$\mathcal{W}$의 벡터는 $W = (1 + 2s, 1, 1 - s)$이고 $-\frac12 < s < 1$이다. 그 항목의 (1)에 의해 $W^* \in \mathcal{W}$가 최적인 것은 정확히 $\langle q^*, (2, 0, -1) \rangle = 0$일 때이고, $q^*_k$는 $p_kU'(W^*_k)$에 비례하므로 이것은
$$
2p_1U'(W^*_1) = p_3U'(W^*_3)
$$
과 같은 말이다.

**1.** $U'(y) = \frac1y$이므로 조건은 $\frac{1}{1 + 2s} = \frac{1}{4(1 - s)}$이고 $s = \frac12$이다. 따라서 $W^* = \bigl(2, 1, \frac12\bigr)$이다. $p_k/W^*_k$는 차례로 $\frac14$, $\frac14$, $\frac12$이고 그 합은 $1$이므로 $q^* = \bigl(\frac14, \frac14, \frac12\bigr)$이다.

**2.** 그 항목의 (3)을 $q = q^*$에 쓰면 최적인 벡터의 $k$번째 성분은 $\frac{p_k}{q^*_k}$이고, 이것은 $\bigl(2, 1, \frac12\bigr) = W^*$이다. $\mathcal{G} \subseteq \mathcal{G}'$이어서 고를 수 있는 벡터는 늘었지만 최적인 벡터는 그대로이다.

**3.** $U'(y) = \frac{1}{\sqrt y}$은 값이 양수이고 순감소이다. $\mathcal{G}$에서 조건은 $\frac{1}{\sqrt{1 + 2s}} = \frac{1}{4\sqrt{1 - s}}$, 곧 $16(1 - s) = 1 + 2s$이고 $s = \frac56$이다. 최적인 벡터는 $\bigl(\frac83, 1, \frac16\bigr)$이다.

$\mathcal{G}'$에서는 그 항목의 (2)를 쓴다. $U'$은 연속이고 값 전체의 집합이 $\mathbb{R}_{>0}$이며 역함수는 $J(y) = y^{-2}$이므로, 최적인 벡터의 $k$번째 성분은 $\bigl(\frac{p_k}{q^*_k}\bigr)^2$에 비례한다. 곧 어떤 양수 $\gamma$에 대하여 $\gamma\bigl(4, 1, \frac14\bigr)$이다. $q^*$에 관한 평균이 $1$이므로 $\gamma\bigl(1 + \frac14 + \frac18\bigr) = 1$, $\gamma = \frac{8}{11}$이고 최적인 벡터는 $\bigl(\frac{32}{11}, \frac{8}{11}, \frac{2}{11}\bigr)$이다. 둘째 성분이 $1$이 아니므로 앞의 것과 다르다.

로그 효용으로 정한 $q^*$이 $2\sqrt y$의 문제에는 맞지 않는 것이다. 완비가 아닌 시장에서 (1)의 $q^*$은 효용함수에 따라 달라질 수 있다.
:::

:::exercise[켈리 비율의 두 배]
[[kelly-criterion|켈리 기준]]의 놀이에서 $b = 1$이고 $\frac12 < p < \frac34$라 하자. $\delta = 2p - 1$로 두면 $0 < \delta < \frac12$이다.

1. 켈리 비율은 $f^* = \delta$임을 보이고, $f = 2\delta$일 때 $n$번 뒤의 금액의 기댓값 $\mathbb{E}_n(W_n(f))$를 구하라.
2. $0 \le x < \frac12$에서
   $$
   \begin{aligned}
   h(x) &= \frac{1 + x}{2}\ln(1 + 2x) \\
   &\quad + \frac{1 - x}{2}\ln(1 - 2x)
   \end{aligned}
   $$
   로 둘 때, $0 < x < \frac12$이면 $h(x) < 0$임을 보여라.
3. 모든 $c > 0$에서 $P_n(W_n(2f^*) < c)$가 $1$로 수렴함을 보여라.
:::

:::solution
**1.** $b = 1$이므로 $p - (1 - p) = \delta > 0$이고, 켈리 기준의 (1)에 의해 $f^* = \delta$이다. $2\delta < 1$이므로 $f = 2\delta$는 비율이다. (2)의 (iii)에 의해 $\mathbb{E}_n(W_n(2\delta)) = W_0(1 + 2\delta^2)^n$이다.

**2.** $h(0) = 0$이다. 곱의 법칙과 연쇄법칙으로
$$
\begin{aligned}
h'(x) &= \frac12\ln(1 + 2x) - \frac12\ln(1 - 2x) \\
&\quad + \frac{1 + x}{1 + 2x} - \frac{1 - x}{1 - 2x}
\end{aligned}
$$
이다. 마지막 두 항의 합은
$$
\begin{aligned}
&\frac{(1 + x)(1 - 2x) - (1 - x)(1 + 2x)}{1 - 4x^2} \\
&\quad = \frac{-2x}{1 - 4x^2}
\end{aligned}
$$
이다. 특히 $h'(0) = 0$이다. 한 번 더 미분하면, 로그 두 항의 도함수의 합은 $\frac{1}{1 + 2x} + \frac{1}{1 - 2x} = \frac{2}{1 - 4x^2}$이므로
$$
\begin{aligned}
h''(x) &= \frac{2}{1 - 4x^2} \\
&\quad - \frac{2(1 - 4x^2) + 16x^2}{(1 - 4x^2)^2} \\
&= \frac{-16x^2}{(1 - 4x^2)^2}
\end{aligned}
$$
이다. 따라서 $0 \le x < \frac12$에서 $h'' \le 0$이고, $0 < x < \frac12$에서는 $h''(x) < 0$이다.

$0 < x < \frac12$이라 하자. [[mean-value-theorem|평균값 정리]]에 의해 $h'(x) = h'(0) + h''(\xi)x = h''(\xi)x$인 $\xi \in (0, x)$가 있으므로 $h'(x) < 0$이다. 이것은 $0 < x < \frac12$인 모든 $x$에서 성립한다. 다시 평균값 정리에 의해 $h(x) = h(0) + h'(\zeta)x = h'(\zeta)x$인 $\zeta \in (0, x)$가 있으므로 $h(x) < 0$이다.

**3.** $p = \frac{1 + \delta}{2}$, $1 - p = \frac{1 - \delta}{2}$이므로 $g(2\delta) = h(\delta)$이고, 2에 의해 음수이다. 켈리 기준의 (2)의 (ii)에 의해 모든 $c > 0$에서 $P_n(W_n(2f^*) < c)$는 $1$로 수렴한다. 1에서 본 것처럼 같은 비율에서 금액의 기댓값은 한없이 커진다.
:::

:::exercise[다르게 믿는 사람의 로그 성장률]
[[kelly-criterion|켈리 기준]]의 (4)의 놀이에서 $m = 3$, $(o_1, o_2, o_3) = (2, 4, 4)$라 하자.

1. $p = \bigl(\frac12, \frac38, \frac18\bigr)$일 때 $G$의 최댓값을 구하라. $y = \bigl(\frac13, \frac13, \frac13\bigr)$이면 $G(y)$의 부호는 무엇인가?
2. 일반의 $m$과 $o_1, \dots, o_m$, $p$에서, $p_j > 0$인 모든 $j$에서 $y_j > 0$인 $y \in \operatorname{Mix}_m$에 대하여 $G(y) > 0$인 것은 정확히 $\operatorname{D}(p \,\|\, y) < \operatorname{D}(p \,\|\, r)$일 때임을 보여라. $y = r$이면 어떤가?
3. $p = \bigl(\frac34, \frac14, 0\bigr)$이면 $G$는 어디에서 최댓값을 가지며 그 값은 얼마인가?
:::

:::solution
$\frac12 + \frac14 + \frac14 = 1$이므로 조건이 맞고 $r = \bigl(\frac12, \frac14, \frac14\bigr)$이다.

**1.** 켈리 기준의 (4)에 의해 $G$는 $y = p$에서만 최댓값을 갖고 그 값은
$$
\begin{aligned}
G(p) &= \tfrac12\ln 1 + \tfrac38\ln\tfrac32 + \tfrac18\ln\tfrac12 \\
&= \tfrac38\ln 3 - \tfrac12\ln 2
\end{aligned}
$$
이다. $3^3 = 27 > 16 = 2^4$이므로 $3\ln 3 > 4\ln 2$이고 이 값은 양수이다. $y = \bigl(\frac13, \frac13, \frac13\bigr)$이면
$$
\begin{aligned}
G(y) &= \tfrac12\ln\tfrac23 + \tfrac38\ln\tfrac43 + \tfrac18\ln\tfrac43 \\
&= \tfrac12\ln\tfrac89 < 0
\end{aligned}
$$
이다.

**2.** (4)의 등식 $G(y) = \operatorname{D}(p \,\|\, r) - \operatorname{D}(p \,\|\, y)$에서 바로 나온다. $y = r$이면 $G(r) = 0$이다. 실제로 모든 $j$에서 $o_jr_j = 1$이므로 어느 결과에서도 금액이 그대로이다. 곧 실제의 확률 $p$에서 잰 $\operatorname{D}$가 $r$보다 작은 $y$로 나누어 걸 때에만 로그 성장률이 양수이다.

**3.** (4)는 $p_j = 0$인 $j$가 있어도 성립한다. $G$는 $y = p = \bigl(\frac34, \frac14, 0\bigr)$에서만 최댓값을 갖고, 그 값은 $\frac34\ln\bigl(2 \cdot \frac34\bigr) + \frac14\ln\bigl(4 \cdot \frac14\bigr) = \frac34\ln\frac32$이다. 확률이 $0$인 결과에는 걸지 않는다.
:::
