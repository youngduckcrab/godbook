---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[계단 모양의 누적분포함수에서 분포 읽기]
이산 확률공간 위의 확률변수 $X$의 누적분포함수 $F$가 다음과 같다고 하자. $t < -2$이면 $F(t) = 0$, $-2 \le t < 1$이면 $F(t) = \tfrac13$, $1 \le t < 4$이면 $F(t) = \tfrac56$, $4 \le t$이면 $F(t) = 1$이다.

1. $P(X = -2)$, $P(X = 0)$, $P(X = 1)$, $P(X < 4)$, $P(-2 < X \le 1)$을 구하여라.
2. $P(3X - 1 \le 2)$를 $F$의 값으로 나타내고 구하여라.
3. $P(-X \le t) = 1 - P(X < -t)$임을 보이고, $t = -1$에서 이 값이 $1 - F(1)$과 다름을 확인하여라. 두 수의 차는 어떤 확률인가?
:::

:::solution
1. [[cumulative-distribution-function|누적분포함수]]의 (4)의 (i)에 의해 $P(X = t)$는 $F(t)$에서 $s < t$인 $F(s)$들의 상한을 뺀 수이고, 그 상한은 $P(X < t)$이다. $t = -2$에서 상한은 $0$이므로 $P(X = -2) = \tfrac13$이다. $t = 0$에서는 $F(0) = \tfrac13$이고 상한도 $\tfrac13$이므로 $P(X = 0) = 0$이다. $t = 1$에서 상한은 $\tfrac13$이므로 $P(X = 1) = \tfrac56 - \tfrac13 = \tfrac12$이다. $t = 4$에서 상한은 $\tfrac56$이므로 $P(X < 4) = \tfrac56$이다. 누적분포함수의 (2)에 의해 $P(-2 < X \le 1) = F(1) - F(-2) = \tfrac56 - \tfrac13 = \tfrac12$이다.

2. 누적분포함수의 (5)를 $a = 3$, $b = -1$, $t = 2$에 쓰면
   $$
   \begin{aligned}
   P(3X - 1 \le 2) &= F\Bigl(\frac{2 + 1}{3}\Bigr) \\
   &= F(1) = \frac56
   \end{aligned}
   $$
   이다.

3. $-X(\omega) \le t$인 것은 정확히 $X(\omega) \ge -t$일 때이고, 이 사건은 $\{X < -t\}$의 여사건이다. [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(-X \le t) = 1 - P(X < -t)$이다. $t = -1$이면 $P(X < 1) = \tfrac13$이므로 $P(-X \le -1) = \tfrac23$이다. 한편 $1 - F(1) = \tfrac16$이다. 두 수의 차 $\tfrac23 - \tfrac16 = \tfrac12$은
   $$
   F(1) - P(X < 1) = P(X = 1)
   $$
   이다. $F$가 뛰는 점에서는 $\{X < 1\}$과 $\{X \le 1\}$을 바꾸어 쓸 수 없다.
:::

:::exercise[두 확률변수 가운데 큰 것과 작은 것]
자연수 $n$마다 이산 확률공간 위에 독립인 두 확률변수 $V_n$, $W_n$이 정해져 있고, 둘 다 연속인 누적분포함수 $F$로 분포수렴한다고 하자. $\omega$에서의 값이 $\max\{V_n(\omega), W_n(\omega)\}$, $\min\{V_n(\omega), W_n(\omega)\}$인 확률변수를 $A_n$, $B_n$이라 하자.

1. $t$에서의 값이 $F(t)^2$, $1 - (1 - F(t))^2$인 두 함수가 연속인 누적분포함수임을 보여라.
2. $A_n$과 $B_n$이 차례로 1의 두 함수로 분포수렴함을 보여라.
3. $\lambda$가 양의 실수이고, $\lambda \le n$인 자연수 $n$마다 $X_n$과 $Y_n$이 독립이며 둘 다 [[geometric-distribution|기하분포]] $g_{\lambda/n}$을 따른다고 하자. $\tfrac1n\min\{X_n, Y_n\}$의 분포수렴의 극한을 구하여라.
:::

:::solution
1. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (5)의 (i)에 의해 $0 \le F(t) \le 1$이다. $F$가 단조증가이고 값이 $0$ 이상이므로 $F^2$도 단조증가이다. $1 - F$는 단조감소이고 값이 $0$ 이상이므로 $(1 - F)^2$은 단조감소이고, $1 - (1 - F)^2$은 단조증가이다. 두 함수는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이다. [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)와 (5)에 의해 $F^2$은 $-\infty$에서 $0$으로, $\infty$에서 $1$로 수렴하고, $1 - (1 - F)^2$은 $-\infty$에서 $1 - 1 = 0$으로, $\infty$에서 $1 - 0 = 1$로 수렴한다.

2. $t$를 실수라 하자. 두 수 가운데 큰 것이 $t$ 이하인 것은 정확히 두 수가 모두 $t$ 이하일 때이고, 작은 것이 $t$보다 큰 것은 정확히 두 수가 모두 $t$보다 클 때이다. [[independent-random-variables|독립인 확률변수]]의 (2)의 (i)에 의해
   $$
   \begin{aligned}
   &P_n(A_n \le t) \\
   &\quad = P_n(V_n \le t)\,P_n(W_n \le t), \\
   &P_n(B_n > t) \\
   &\quad = P_n(V_n > t)\,P_n(W_n > t)
   \end{aligned}
   $$
   이다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (3)에 의해 첫째 수열은 $F(t)^2$으로 수렴한다. 분포수렴의 (3)의 (i)에 의해 $P_n(V_n > t)$와 $P_n(W_n > t)$는 $1 - F(t)$로 수렴하므로 둘째 수열은 $(1 - F(t))^2$으로 수렴하고, $P_n(B_n \le t) = 1 - P_n(B_n > t)$는 $1 - (1 - F(t))^2$으로 수렴한다.

3. [[convergence-in-distribution-examples|분포수렴의 예]]의 (1)에 의해 $X_n/n$과 $Y_n/n$은 그 항목의 $F_\lambda$로 분포수렴하고, 독립인 확률변수의 (2)의 (ii)에 의해 둘은 독립이다. $\tfrac1n\min\{X_n, Y_n\}$은 $X_n/n$과 $Y_n/n$ 가운데 작은 것이므로 2에 의해 $1 - (1 - F_\lambda)^2$으로 분포수렴한다. ($\lambda$ 이상인 $n$에서만 정해진 열이지만 2의 계산은 그런 $n$에서 그대로 쓸 수 있다.) $t < 0$이면 이 함수의 값은 $0$이고, $0 \le t$이면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)에 의해
   $$
   \begin{aligned}
   &1 - \exp(-\lambda t)^2 \\
   &\quad = 1 - \exp(-2\lambda t)
   \end{aligned}
   $$
   이다. 곧 극한은 $F_{2\lambda}$이다. 두 기다림 가운데 먼저 끝나는 것의 극한은 빈도가 두 배인 기다림의 극한과 같다.
:::

:::exercise[제곱한 확률변수의 극한]
자연수 $n$마다 정해진 확률변수 $W_n$이 $\Phi$로 분포수렴한다고 하자. $t < 0$이면 $G(t) = 0$, $0 \le t$이면 $G(t) = 2\,\Phi(\sqrt{t}) - 1$로 정한 함수를 $G$라 하자.

1. $G$가 연속인 누적분포함수임을 보여라.
2. $W_n^2$이 $G$로 분포수렴함을 보여라. $t = 0$에서의 수렴을 따로 확인하여라.
3. $T_m$이 [[sums-of-random-signs|공정한 부호의 합]]의 합일 때 $P_m(T_m^2 > 4m)$의 극한을 $\Phi(2)$로 나타내고, 그 극한이 $\tfrac1{16}$보다 작음을 보여라. $T_m^2$의 기댓값에 마르코프 부등식을 바로 쓰면 어떤 위 어림을 얻는가?
:::

:::solution
1. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 $G(0) = 2 \cdot \tfrac12 - 1 = 0$이다. 표준정규 누적함수는 순증가이고(그 (4)) 제곱근도 단조증가이므로 $G$는 $[0, \infty)$에서 단조증가이고 값이 $0$ 이상이다. 따라서 $G$는 $\mathbb{R}$에서 단조증가이다. $[0, \infty)$ 위의 $2\Phi(\sqrt{t}) - 1$은 연속함수의 합성이어서 연속이고 $0$에서의 값이 $0$이므로, $(-\infty, 0]$ 위의 상수 $0$과 이어 붙인 $G$는 $\mathbb{R}$에서 연속이다. $-\infty$에서는 $0$으로 수렴한다. $\varepsilon$이 양의 실수이면 표준정규 누적함수의 (5)에 의해 $1 - \Phi(A) < \varepsilon/2$인 양의 실수 $A$가 있고, $t \ge A^2$이면 $\sqrt{t} \ge A$이므로 $0 \le 1 - G(t) = 2(1 - \Phi(\sqrt{t})) < \varepsilon$이다. 곧 $G$는 $\infty$에서 $1$로 수렴한다.

2. $t < 0$이면 $P_n(W_n^2 \le t) = 0 = G(t)$이다. $t > 0$이면 $W_n(\omega)^2 \le t$인 것은 정확히 $-\sqrt{t} \le W_n(\omega) \le \sqrt{t}$일 때이므로, [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (ii)와 표준정규 누적함수의 (3)에 의해 $P_n(W_n^2 \le t)$는
   $$
   \begin{aligned}
   &\Phi(\sqrt{t}) - \Phi(-\sqrt{t}) \\
   &\quad = 2\,\Phi(\sqrt{t}) - 1 = G(t)
   \end{aligned}
   $$
   로 수렴한다. $t = 0$이면 $\{W_n^2 \le 0\} = \{W_n = 0\}$이고, 분포수렴의 (3)의 (i)에 의해 $P_n(W_n = 0)$은 $0 = G(0)$으로 수렴한다.

3. 공정한 부호의 합의 (3)에 의해 $T_m/\sqrt{m}$은 $\Phi$로 분포수렴한다. $T_m^2 > 4m$인 것은 정확히 $(T_m/\sqrt{m})^2 > 4$일 때이므로 2에 의해 극한은
   $$
   1 - G(4) = 2\bigl(1 - \Phi(2)\bigr)
   $$
   이다. [[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]의 (4)에 의해 $1 - \Phi(2) < \tfrac1{32}$이므로 극한은 $\tfrac1{16}$보다 작다. 공정한 부호의 합의 (1)에 의해 $\mathbb{E}_m(T_m^2) = m$이므로, [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)이 주는 것은 $P_m(T_m^2 \ge 4m) \le \tfrac14$이다.
:::

:::exercise[성공 횟수를 그 기댓값으로 나누기]
자연수 $n$마다 $0 < p_n \le 1$인 실수 $p_n$과, [[binomial-distribution|베르누이 분포와 이항분포]]의 $b_{n,p_n}$을 따르는 확률변수 $X_n$이 정해져 있다고 하자.

1. $n$번째 항이 $np_n$인 수열이 $\infty$로 발산하면 $\dfrac{X_n}{np_n}$이 $1$로 확률수렴함을 보여라.
2. $p_n = \tfrac1n$이면 $\dfrac{X_n}{np_n}$이 $1$로 확률수렴하지 않음을 보여라.
:::

:::solution
1. $D_n = X_n/(np_n)$으로 두자. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)에 의해 $\mathbb{E}_n(X_n) = np_n$이고, [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}_n(X_n) = np_n(1 - p_n)$이다. 따라서 $\mathbb{E}_n(D_n) = 1$이고, [[variance|분산]]의 (3)에 의해
   $$
   \begin{aligned}
   0 \le \operatorname{Var}_n(D_n) &= \frac{np_n(1 - p_n)}{(np_n)^2} \\
   &\le \frac{1}{np_n}
   \end{aligned}
   $$
   이다. [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (10)의 (iii)에 의해 오른쪽은 $0$으로 수렴하므로 분산의 수열도 $0$으로 수렴한다. [[convergence-in-probability|확률수렴]]의 (2)의 (ii)에 의해 $D_n$은 $1$로 확률수렴한다.

2. 이때 $np_n = 1$이므로 $X_n/(np_n) = X_n$이다. 베르누이 분포와 이항분포의 (1)에 의해 $P_n(X_n = 0) = (1 - \tfrac1n)^n$이고, 이 수열은 [[limit-of-compound-interest|복리의 극한]]의 (2)에 의해 $\exp(-1) > 0$으로 수렴한다. $X_n(\omega) = 0$이면 $|X_n(\omega) - 1| = 1$이므로
   $$
   P_n(|X_n - 1| \ge 1) \ge \Bigl(1 - \frac1n\Bigr)^n
   $$
   이다. 오른쪽이 양수로 수렴하므로 왼쪽은 $0$으로 수렴하지 않는다. 곧 $X_n$은 $1$로 확률수렴하지 않는다. 기댓값이 커지지 않으면 1의 결론은 깨진다.
:::

:::exercise[합의 크기가 섞인 분모와 덧붙은 항]
자연수 $m$마다 $T_m$이 서로 독립인 공정한 부호 $m$개의 합이라 하자.

1. $T_m/m$과 $|T_m|/m$이 $0$으로 확률수렴함을 보여라.
2. $\dfrac{T_m}{\sqrt{m + |T_m|}}$이 $\Phi$로 분포수렴함을 보여라.
3. $\dfrac{T_m + \sqrt{|T_m|}}{\sqrt{m}}$이 $\Phi$로 분포수렴함을 보여라.
4. $\dfrac{T_m + |T_m|}{\sqrt{m}}$은 $\Phi$로 분포수렴하지 않음을 보여라.
:::

:::solution
[[sums-of-random-signs|공정한 부호의 합]]의 (3)에 의해 $W_m = T_m/\sqrt{m}$은 $\Phi$로 분포수렴한다.

1. 공정한 부호의 합의 (1)에 의해 $\mathbb{E}_m((T_m/m)^2) = m/m^2 = 1/m$이고 이것은 $0$으로 수렴한다. [[convergence-in-probability|확률수렴]]의 (2)의 (i)에 의해 $T_m/m$은 $0$으로 확률수렴하고, 그 (1)의 (v)에 의해 $|T_m|/m$도 그렇다.

2. $m \ge 1$이므로 분모는 양수이다. $g(x) = 1/\sqrt{1 + x}$로 정한 함수 $g : [0, \infty) \to \mathbb{R}$는 연속함수이고 $g(0) = 1$이다. $m + |T_m| = m(1 + |T_m|/m)$이므로
   $$
   \begin{gathered}
   \frac{T_m}{\sqrt{m + |T_m|}} = C_m W_m, \\
   C_m = g\Bigl(\frac{|T_m|}{m}\Bigr)
   \end{gathered}
   $$
   이다. 1과 확률수렴의 (4)에 의해 $C_m$은 $g(0) = 1$로 확률수렴한다. [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (2)에 의해 $C_mW_m$은 $\Phi$로 분포수렴한다.

3. $D_m = \sqrt{|T_m|}/\sqrt{m}$으로 두면 $D_m^2 = |T_m|/m$이다. [[variance|분산]]의 (2)를 확률변수 $|T_m|$에 쓰면 $\mathbb{E}_m(|T_m|)^2 \le \mathbb{E}_m(T_m^2) = m$이므로
   $$
   \mathbb{E}_m(D_m^2) \le \frac{\sqrt{m}}{m} = \frac{1}{\sqrt{m}}
   $$
   이고, 이것은 $0$으로 수렴한다. 확률수렴의 (2)의 (i)에 의해 $D_m$은 $0$으로 확률수렴하고, 작은 교란과 분포수렴의 (1)에 의해 $W_m + D_m$은 $\Phi$로 분포수렴한다.

4. 모든 $\omega$에서 $T_m(\omega) + |T_m(\omega)| \ge 0$이다. 따라서 모든 $m$에서
   $$
   P_m\Bigl(\frac{T_m + |T_m|}{\sqrt{m}} \le -1\Bigr) = 0
   $$
   이다. 이 상수 수열은 $0$으로 수렴하고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $\Phi(-1) > 0$이므로 분포수렴의 정의가 $t = -1$에서 깨진다. 3에서 덧붙인 항은 $\sqrt{m}$에 비해 작지만, 여기서 덧붙인 $|T_m|$은 $\sqrt{m}$과 같은 크기이다.
:::

:::exercise[크기가 1 인 확률변수를 곱하기]
자연수 $n$마다 정해진 확률변수 $W_n$이 $\Phi$로 분포수렴한다고 하자.

1. $W_n(\omega) \ge 0$이면 $C_n(\omega) = 1$, $W_n(\omega) < 0$이면 $C_n(\omega) = -1$이라 하자. $C_nW_n$은 $\Phi$로 분포수렴하지 않음을 보여라.
2. $\eta_n$이 $W_n$과 같은 확률공간 위에 있고 $W_n$과 독립인 공정한 부호라 하자. $\eta_nW_n$은 $\Phi$로 분포수렴함을 보여라.
3. $C_n$과 $\eta_n$이 $1$로 확률수렴하지 않음을 보여라. "$C_nW_n$이 $\Phi$로 분포수렴한다"의 충분조건으로 "$C_n$이 $1$로 확률수렴한다"를 "$|C_n|$이 $1$로 확률수렴한다"로 바꿀 수 있는가?
:::

:::solution
1. 모든 $\omega$에서 $C_n(\omega)W_n(\omega) = |W_n(\omega)| \ge 0$이므로 $P_n(C_nW_n \le -1) = 0$이다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $\Phi(-1) > 0$이므로 $C_nW_n$은 $\Phi$로 분포수렴하지 않는다.

2. $t$를 실수라 하자. $\eta_n$의 값이 $1$이나 $-1$일 확률은 $1$이므로, [[independent-random-variables|독립인 확률변수]]의 (2)의 (i)에 의해
   $$
   \begin{aligned}
   &P_n(\eta_nW_n \le t) \\
   &= P_n(\eta_n = 1,\, W_n \le t) \\
   &\quad + P_n(\eta_n = -1,\, W_n \ge -t) \\
   &= \tfrac12 P_n(W_n \le t) \\
   &\quad + \tfrac12 P_n(W_n \ge -t)
   \end{aligned}
   $$
   이다. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)와 표준정규 누적함수의 (3)에 의해 이 수열은
   $$
   \begin{aligned}
   &\tfrac12\Phi(t) + \tfrac12\bigl(1 - \Phi(-t)\bigr) \\
   &\quad = \tfrac12\Phi(t) + \tfrac12\Phi(t) = \Phi(t)
   \end{aligned}
   $$
   로 수렴한다.

3. $\eta_n(\omega) = -1$이면 $|\eta_n(\omega) - 1| = 2$이므로 모든 $n$에서 $P_n(|\eta_n - 1| \ge 1) \ge \tfrac12$이고, $\eta_n$은 $1$로 확률수렴하지 않는다. $P_n(|C_n - 1| \ge 1) = P_n(W_n < 0)$은 분포수렴의 (3)의 (i)에 의해 $\Phi(0) = \tfrac12$로 수렴하므로 $C_n$도 그렇다.

   바꿀 수 없다. 1의 $C_n$은 $|C_n| = 1$이어서 [[convergence-in-probability|확률수렴]]의 (1)의 (iv)에 의해 $|C_n|$이 $1$로 확률수렴하지만 $C_nW_n$은 $\Phi$로 분포수렴하지 않는다. 2는 $1$로 확률수렴하지 않는 것을 곱하고도 $\Phi$로 분포수렴하는 경우이므로, [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (2)의 조건은 충분조건이고 필요조건은 아니다.
:::

:::exercise[성공 횟수의 제곱근]
$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하고, 자연수 $n$마다 $X_n$이 [[binomial-distribution|베르누이 분포와 이항분포]]의 $b_{n,p}$를 따르는 $0$ 이상인 확률변수라 하자.

1. $V_n = \dfrac{X_n - np}{\sqrt{npq}}$로 두면 $V_n$이 $\Phi$로 분포수렴함을 설명하여라.
2. $\dfrac{2}{\sqrt{q}}\bigl(\sqrt{X_n} - \sqrt{np}\bigr) = C_nV_n$인 확률변수 $C_n$을 찾아, 왼쪽이 $\Phi$로 분포수렴함을 보여라.
3. 어떤 자연수 $N$ 이상인 모든 $n$에서 $P_n\bigl(|\sqrt{X_n} - \sqrt{np}| \le 1\bigr) > \tfrac{15}{16}$임을 보여라.
:::

:::solution
1. $t$를 실수라 하자. $X_n$이 $b_{n,p}$를 따르므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해 $P_n(V_n \le t)$는 $\{0, \dots, n\}$의 원소 $k$ 가운데 $(k - np)/\sqrt{npq} \le t$인 것 위에서 $b_{n,p}(k)$를 더한 합이다. [[one-sided-de-moivre-laplace|드무아브르–라플라스 정리의 한쪽 꼴]]의 (3)에 의해 이것은 $\Phi(t)$로 수렴한다.

2. $np > 0$이므로 $\sqrt{X_n} + \sqrt{np} > 0$이고
   $$
   \begin{aligned}
   &\frac{2}{\sqrt{q}}\bigl(\sqrt{X_n} - \sqrt{np}\bigr) \\
   &= \frac{2}{\sqrt{q}} \cdot \frac{X_n - np}{\sqrt{X_n} + \sqrt{np}} \\
   &= \frac{2\sqrt{np}}{\sqrt{X_n} + \sqrt{np}}\,V_n
   \end{aligned}
   $$
   이다. 분모와 분자를 $\sqrt{np}$로 나누면
   $$
   C_n = \frac{2}{\sqrt{X_n/(np)} + 1}
   $$
   이다. $\mathbb{E}_n(X_n/(np)) = 1$이고 그 분산은 $npq/(np)^2 = q/(np)$여서 $0$으로 수렴하므로([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1), [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)), [[convergence-in-probability|확률수렴]]의 (2)의 (ii)에 의해 $X_n/(np)$는 $1$로 확률수렴한다. $g(x) = 2/(\sqrt{x} + 1)$로 정한 $g : [0, \infty) \to \mathbb{R}$는 $1$에서 연속이고 $g(1) = 1$이므로, 확률수렴의 (4)에 의해 $C_n$은 $1$로 확률수렴한다. 1과 [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (2)에 의해 $C_nV_n$은 $\Phi$로 분포수렴한다.

3. $0 < \sqrt{q} < 1$이므로 $|\sqrt{X_n} - \sqrt{np}| \le \sqrt{q}$이면 $|\sqrt{X_n} - \sqrt{np}| \le 1$이다. 앞의 사건은 $|C_nV_n| \le 2$인 사건이고, 2와 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (ii)에 의해 그 확률은 $\Phi(2) - \Phi(-2)$로 수렴한다. [[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]의 (4)에 의해 이 극한은 $\tfrac{15}{16}$보다 크므로, 어떤 자연수 $N$ 이상인 모든 $n$에서 그 확률이 $\tfrac{15}{16}$보다 크다. 이때 문제의 확률도 그렇다. $X_n$ 자신은 $np$에서 $\sqrt{npq}$ 만큼 벗어나는 일이 흔하지만, 제곱근을 씌우면 벗어나는 폭이 $n$과 함께 커지지 않는다.
:::
