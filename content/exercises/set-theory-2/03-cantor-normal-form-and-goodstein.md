---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[표준형으로 하는 합과 자연합과 곱]
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하고
$$
\begin{aligned}
\alpha &= \omega^\omega + \omega^2 \cdot 3 + 5 \\
\beta &= \omega^2 \cdot 2 + \omega
\end{aligned}
$$
라 하자. $\alpha + \beta$, $\beta + \alpha$, $\alpha \mathbin{\natural} \beta$, $\beta \cdot \beta$, $\alpha \cdot \beta$, $\beta \cdot \alpha$의 칸토어 표준형을 구하고 여섯 서수를 작은 것부터 늘어놓아라.
:::

:::solution
합은 [[comparison-of-cantor-normal-forms|표준형의 비교와 계산]]의 (2)로 구한다. $\beta$의 첫 지수는 $2$이고 $\alpha$의 첫 지수는 $\omega$이므로
$$
\begin{aligned}
\alpha + \beta &= \omega^\omega + \omega^2 \cdot 5 + \omega \\
\beta + \alpha &= \omega^\omega + \omega^2 \cdot 3 + 5 = \alpha
\end{aligned}
$$
이다. [[natural-sum-of-ordinals|자연합]]은 같은 지수의 계수를 더한 것이므로
$$
\alpha \mathbin{\natural} \beta = \omega^\omega + \omega^2 \cdot 5 + \omega + 5
$$
이다.

곱은 왼쪽 분배법칙과 결합법칙([[ordinal-multiplication|서수의 곱]]의 (5)와 (6))으로 오른쪽을 나눈 다음 표준형의 비교와 계산의 (4)를 쓴다. 첫 지수가 $2$인 $\beta$에서는 $\beta \cdot \omega^\delta = \omega^{2 + \delta}$이고($\delta \ne 0$), 첫 지수가 $\omega$인 $\alpha$에서는 $\alpha \cdot \omega^\delta = \omega^{\omega + \delta}$이다. 따라서
$$
\begin{aligned}
\beta \cdot \beta &= \beta \cdot \omega^2 \cdot 2 + \beta \cdot \omega \\
&= \omega^4 \cdot 2 + \omega^3
\end{aligned}
$$
이고
$$
\begin{aligned}
\alpha \cdot \beta &= \alpha \cdot \omega^2 \cdot 2 + \alpha \cdot \omega \\
&= \omega^{\omega + 2} \cdot 2 + \omega^{\omega + 1}
\end{aligned}
$$
이다. $2 + \omega = \omega$이고 $\beta \cdot 5 = \omega^2 \cdot 10 + \omega$이므로(표준형의 비교와 계산의 (4)의 (i))
$$
\begin{aligned}
\beta \cdot \alpha &= \beta \cdot \omega^\omega + \beta \cdot \omega^2 \cdot 3 + \beta \cdot 5 \\
&= \omega^\omega + \omega^4 \cdot 3 + \omega^2 \cdot 10 + \omega
\end{aligned}
$$
이다.

계수가 다른 가장 높은 자리를 비교하면(표준형의 비교와 계산의 (1))
$$
\begin{aligned}
\beta \cdot \beta &\prec \beta + \alpha \prec \alpha + \beta \\
&\prec \alpha \mathbin{\natural} \beta \prec \beta \cdot \alpha \prec \alpha \cdot \beta
\end{aligned}
$$
이다.
:::

:::exercise[더하는 차례를 바꾸어도 되는 두 서수]
$X$를 짝지을 수 있는 집합이라 하고 $\alpha, \beta \in H(X)$가 둘 다 $0$이 아니라 하자.

1. $\alpha + \beta = \beta + \alpha$이면 $\alpha$와 $\beta$의 칸토어 표준형의 첫 지수가 같음을 보여라.
2. $\alpha + \beta = \beta + \alpha$인 것은 정확히 $\alpha = \gamma \cdot m$, $\beta = \gamma \cdot n$인 $\gamma \in H(X)$와 자연수 $m$, $n$이 있을 때임을 증명하라.
:::

:::solution
**(1)** $\alpha$의 첫 지수가 $\beta$의 첫 지수보다 크다고 하자. $\alpha$의 첫 지수를 $\delta$라 하면 $\beta \prec \omega^\delta \preceq \alpha$이므로([[cantor-normal-form|칸토어 표준형]]의 (3), (4)) [[powers-of-omega|ω의 거듭제곱]]의 (2)에 의해 $\beta + \alpha = \alpha$이다. 그런데 $\beta \ne 0$이므로 $\alpha + \beta \succ \alpha$이다([[laws-of-ordinal-addition|서수의 합의 법칙]]의 (2)). 따라서 $\alpha + \beta \ne \beta + \alpha$이다. $\beta$의 첫 지수가 더 클 때도 두 글자를 바꾸면 같다.

**(2)** $\alpha = \gamma \cdot m$, $\beta = \gamma \cdot n$이면 왼쪽 분배법칙([[ordinal-multiplication|서수의 곱]]의 (5))에 의해 $\alpha + \beta = \gamma(m + n) = \gamma(n + m) = \beta + \alpha$이다.

거꾸로 $\alpha + \beta = \beta + \alpha$라 하자. (1)에 의해 두 첫 지수가 같다. 그것을 $\delta$라 하고 칸토어 표준형의 (3)으로
$$
\begin{gathered}
\alpha = \omega^\delta \cdot m + \rho, \qquad \beta = \omega^\delta \cdot n + \sigma, \\
\rho \prec \omega^\delta, \qquad \sigma \prec \omega^\delta
\end{gathered}
$$
로 적는다. $m$, $n$은 자연수이다. ω의 거듭제곱의 (2)에 의해 $\rho + \omega^\delta \cdot n = \omega^\delta \cdot n$이고 $\sigma + \omega^\delta \cdot m = \omega^\delta \cdot m$이므로
$$
\begin{aligned}
\alpha + \beta &= \omega^\delta \cdot (m + n) + \sigma \\
\beta + \alpha &= \omega^\delta \cdot (m + n) + \rho
\end{aligned}
$$
이다. 왼쪽에 더한 서수가 같으므로 $\rho = \sigma$이다(서수의 합의 법칙의 (2)).

$\gamma = \omega^\delta + \rho$라 하자. $\rho$의 지수는 모두 $\delta$보다 작으므로(칸토어 표준형의 (4)) $\gamma$의 표준형은 $\omega^\delta \cdot 1$ 뒤에 $\rho$의 표준형을 적은 것이다. [[comparison-of-cantor-normal-forms|표준형의 비교와 계산]]의 (4)의 (i)에 의해 $\gamma \cdot m$은 첫 계수만 $m$배가 되어 $\omega^\delta \cdot m + \rho = \alpha$이고, 같은 까닭으로 $\gamma \cdot n = \omega^\delta \cdot n + \rho = \beta$이다.
:::

:::exercise[서수를 뒤에서 잘라 낸 꼬리의 개수]
$X$를 짝지을 수 있는 집합이라 하자. $\alpha \in H(X)$에 대하여, $\rho \ne 0$이고 $\alpha = \gamma + \rho$인 $\gamma \in H(X)$가 있는 $\rho \in H(X)$를 이 문제에서 $\alpha$의 **꼬리**라 부르자.

1. $\omega^2 \cdot 2 + \omega + 3$의 꼬리를 모두 구하라.
2. $\alpha \ne 0$의 칸토어 표준형의 계수가 $c_1, \dots, c_n$이면 $\alpha$의 꼬리가 정확히 $c_1 + \dots + c_n$개임을 증명하라.
:::

:::solution
(2)를 먼저 증명하고 (1)에 쓴다.

**(2)** $\alpha = \omega^{\beta_1} \cdot c_1 + \dots + \omega^{\beta_n} \cdot c_n$을 표준형이라 하자. $1 \le k \le n$이고 $1 \le c \le c_k$인 정수 $k$, $c$에 대하여
$$
\begin{aligned}
\rho_{k,c} = {}&\omega^{\beta_k} \cdot c + \omega^{\beta_{k+1}} \cdot c_{k+1} \\
&+ \dots + \omega^{\beta_n} \cdot c_n
\end{aligned}
$$
라 하자. 이것도 표준형이므로 $(k, c)$가 다르면 $\rho_{k,c}$도 다르고([[cantor-normal-form|칸토어 표준형]]의 (2)), $(k, c)$는 모두 $c_1 + \dots + c_n$개 있다. 꼬리가 정확히 이것들임을 보인다.

$\rho_{k,c}$는 꼬리이다. $\gamma = \omega^{\beta_1} \cdot c_1 + \dots + \omega^{\beta_{k-1}} \cdot c_{k-1} + \omega^{\beta_k} \cdot (c_k - c)$로 두면($c = c_k$이면 마지막 항은 $0$) $\omega^{\beta_k}(c_k - c) + \omega^{\beta_k} c = \omega^{\beta_k} c_k$이므로 $\gamma + \rho_{k,c} = \alpha$이다.

거꾸로 $\rho \ne 0$이고 $\alpha = \gamma + \rho$라 하자. $\rho$의 첫 지수를 $\delta$, 첫 계수를 $c$라 하면 [[comparison-of-cantor-normal-forms|표준형의 비교와 계산]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{dig}_\alpha(\delta) &= \operatorname{dig}_\gamma(\delta) + c \\
\operatorname{dig}_\alpha(\beta) &= \operatorname{dig}_\rho(\beta) \quad (\beta \prec \delta)
\end{aligned}
$$
이다. 첫 줄에서 $\operatorname{dig}_\alpha(\delta) \ge c \ge 1$이므로 $\delta$는 $\alpha$의 지수 $\beta_k$이고 $1 \le c \le c_k$이다. 둘째 줄에 의해 $\delta$보다 작은 자리의 계수는 $\alpha$와 $\rho$에서 같다. $\delta$보다 큰 자리에서 $\rho$의 계수는 $0$이다. 따라서 $\rho$와 $\rho_{k,c}$는 계수 함수가 같고, 칸토어 표준형의 (5)에 의해 $\rho = \rho_{k,c}$이다.

**(1)** 계수가 $2, 1, 3$이므로 꼬리는 여섯 개이다.
$$
\begin{gathered}
1, \quad 2, \quad 3, \quad \omega + 3, \\
\omega^2 + \omega + 3, \quad \omega^2 \cdot 2 + \omega + 3
\end{gathered}
$$
앞을 자르는 방법은 무한히 많지만 남는 모양은 유한 가지뿐이다. 예를 들어 앞에서 $\omega \cdot 7 + 2$만큼을 잘라 내도 남는 것은 원래의 서수이다.
:::

:::exercise[ε₀의 거듭제곱]
$X$를 짝지을 수 있는 집합이라 하고 $\varepsilon_0$을 [[epsilon-zero|ε₀]]의 서수라 하자. $\omega^{\varepsilon_0} = \varepsilon_0$이다.

1. $\omega \cdot \varepsilon_0 = \varepsilon_0$과 $2^{\varepsilon_0} = \varepsilon_0$을 보여라.
2. $\varepsilon_0 \cdot 2$, $\varepsilon_0^2$, $\varepsilon_0^{\omega}$, $\varepsilon_0^{\varepsilon_0}$의 칸토어 표준형을 구하고 크기를 비교하라.
3. (2)의 네 서수 가운데 $\omega^\gamma = \gamma$를 만족하는 $\gamma$가 있는가?
:::

:::solution
**(1)** $\omega \preceq \varepsilon_0$이므로 $1 + \varepsilon_0 = \varepsilon_0$이다([[laws-of-ordinal-addition|서수의 합의 법칙]]의 (7)). [[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 (1)에 의해
$$
\omega \cdot \varepsilon_0 = \omega^1 \cdot \omega^{\varepsilon_0} = \omega^{1 + \varepsilon_0} = \omega^{\varepsilon_0} = \varepsilon_0
$$
이다. $2^\omega = \omega$이므로([[ordinal-exponentiation|서수의 거듭제곱]]의 (6)) 서수의 지수법칙의 (2)에 의해
$$
2^{\varepsilon_0} = 2^{\omega \cdot \varepsilon_0} = (2^\omega)^{\varepsilon_0} = \omega^{\varepsilon_0} = \varepsilon_0
$$
이다.

**(2)** $\varepsilon_0 \cdot 2 = \omega^{\varepsilon_0} \cdot 2$는 그대로 표준형이다. $\delta \in H(X)$이면 서수의 지수법칙의 (2)에 의해 $\varepsilon_0^\delta = (\omega^{\varepsilon_0})^\delta = \omega^{\varepsilon_0 \cdot \delta}$이므로
$$
\begin{gathered}
\varepsilon_0^2 = \omega^{\varepsilon_0 \cdot 2}, \qquad \varepsilon_0^\omega = \omega^{\varepsilon_0 \cdot \omega}, \\
\varepsilon_0^{\varepsilon_0} = \omega^{\varepsilon_0 \cdot \varepsilon_0}
\end{gathered}
$$
이고 이것이 표준형이다. 지수도 표준형으로 적으면 $\varepsilon_0 \cdot \omega = \omega^{\varepsilon_0 + 1}$이고 $\varepsilon_0 \cdot \varepsilon_0 = \omega^{\varepsilon_0 \cdot 2}$이다.

네 서수의 첫 지수는 차례로 $\varepsilon_0$, $\varepsilon_0 \cdot 2$, $\varepsilon_0 \cdot \omega$, $\varepsilon_0 \cdot \varepsilon_0$이고, $1 \prec 2 \prec \omega \prec \varepsilon_0$이므로 이 차례로 커진다([[ordinal-multiplication|서수의 곱]]의 (7)의 (i)). [[comparison-of-cantor-normal-forms|표준형의 비교와 계산]]의 (1)에 의해
$$
\varepsilon_0 \cdot 2 \prec \varepsilon_0^2 \prec \varepsilon_0^\omega \prec \varepsilon_0^{\varepsilon_0}
$$
이다.

**(3)** 없다. $\omega^\gamma = \gamma$이면 $\gamma$의 표준형은 $\omega^\gamma \cdot 1$이고 첫 지수가 $\gamma$ 자신이다([[cantor-normal-form|칸토어 표준형]]의 (2)). 그런데 네 서수의 첫 지수는 모두 그 서수보다 작다. $\varepsilon_0 \prec \varepsilon_0 \cdot 2$이고, $\varepsilon_0 \cdot 2 \prec \varepsilon_0 \cdot \varepsilon_0 = \varepsilon_0^2$이며, $\varepsilon_0 \cdot \omega \prec \varepsilon_0 \cdot \varepsilon_0 \prec \varepsilon_0^\omega$이고, $\varepsilon_0 \cdot \varepsilon_0 = \varepsilon_0^2 \prec \varepsilon_0^{\varepsilon_0}$이다.
:::

:::exercise[밑을 바꾸는 계산]
$T_b$와 $S_{b,d}$는 [[hereditary-base-representation|유전적 b진 표현]]의 함수이다. $T_b$의 값은 $H(\mathbb{N})$의 서수로 본다.

1. $T_2(22)$, $S_{2,3}(22)$, $T_3(22)$, $S_{3,4}(22)$를 구하라.
2. $T_3(n) = \omega^\omega \cdot 2 + \omega \cdot 2 + 1$인 정수 $n \ge 0$을 구하라.
3. $2 \le b \le d$인 정수 $b$, $d$와 $0$ 이상인 정수 $n$, $m$에 대하여, $T_b(n) = T_d(m)$인 것은 정확히 $m = S_{b,d}(n)$일 때임을 보여라. 이것을 써서 $2 \le b \le d \le e$이면 $S_{d,e}(S_{b,d}(n)) = S_{b,e}(n)$임을 보여라.
:::

:::solution
**(1)** 밑 $2$에서 $22 = 2^4 + 2^2 + 2$이고 $4 = 2^2$이므로
$$
\begin{aligned}
T_2(22) &= \omega^{\omega^\omega} + \omega^\omega + \omega \\
S_{2,3}(22) &= 3^{27} + 3^3 + 3 \\
&= 7625597485017
\end{aligned}
$$
이다. 지수 $4$는 $S_{2,3}(4) = 3^3 = 27$로 바뀐다. 밑 $3$에서 $22 = 3^2 \cdot 2 + 3 + 1$이고 지수가 모두 $3$보다 작으므로
$$
\begin{aligned}
T_3(22) &= \omega^2 \cdot 2 + \omega + 1 \\
S_{3,4}(22) &= 4^2 \cdot 2 + 4 + 1 = 37
\end{aligned}
$$
이다.

**(2)** $T_3(3) = \omega$, $T_3(1) = 1$, $T_3(0) = 0$이므로 $n = 3^3 \cdot 2 + 3 \cdot 2 + 1 = 61$이면 된다. $T_3$은 순서를 엄격하게 지키므로(유전적 b진 표현의 (4)) 단사이고, 답은 $61$ 하나이다.

**(3)** 유전적 b진 표현의 (5)에 의해 $T_d(S_{b,d}(n)) = T_b(n)$이다. 그래서 $m = S_{b,d}(n)$이면 $T_d(m) = T_b(n)$이다. 거꾸로 $T_d(m) = T_b(n) = T_d(S_{b,d}(n))$이면 $T_d$가 단사이므로 $m = S_{b,d}(n)$이다.

$m = S_{d,e}(S_{b,d}(n))$이라 하면 유전적 b진 표현의 (5)를 두 번 써서 $T_e(m) = T_d(S_{b,d}(n)) = T_b(n)$이다. 앞의 결과를 $b$와 $e$에 쓰면 $m = S_{b,e}(n)$이다. 밑을 $b$에서 $d$를 거쳐 $e$로 바꾸나 한 번에 $e$로 바꾸나 같다.
:::

:::exercise[5에서 시작하는 굿스타인 수열과 시작하는 수의 비교]
굿스타인 수열은 [[goodstein-theorem|굿스타인의 정리]]의 것이고, 밑은 $f(k) = k + 2$이다.

1. $m = 5$에서 시작하는 수열의 $g_0, g_1, g_2, g_3$과 서수 $\alpha_k = T_{k+2}(g_k)$를 $k = 0, 1, 2, 3$에서 구하라.
2. $0 \le m \le m'$이고, $m$에서 시작하는 수열이 $g_0, g_1, \dots$, $m'$에서 시작하는 수열이 $g'_0, g'_1, \dots$이면 모든 $k \ge 0$에서 $g_k \le g'_k$임을 증명하라.
3. $m$에서 시작하는 수열이 처음으로 $0$이 되는 번호를 $K(m)$이라 하자. $m \le m'$이면 $K(m) \le K(m')$임을 보여라.
:::

:::solution
**(1)** 차례로 계산한다.

- $g_0 = 5 = 2^2 + 1$이고 $\alpha_0 = \omega^\omega + 1$이다.
- $g_1 = (3^3 + 1) - 1 = 27$이고 $\alpha_1 = \omega^\omega$이다.
- $g_2 = 4^4 - 1 = 255$이다. $255 = 4^3 \cdot 3 + 4^2 \cdot 3 + 4 \cdot 3 + 3$이므로 $\alpha_2 = \omega^3 \cdot 3 + \omega^2 \cdot 3 + \omega \cdot 3 + 3$이다.
- 밑을 $5$로 바꾸어도 지수와 계수는 그대로이므로 $g_3 = 5^3 \cdot 3 + 5^2 \cdot 3 + 5 \cdot 3 + 2 = 467$이고 $\alpha_3 = \omega^3 \cdot 3 + \omega^2 \cdot 3 + \omega \cdot 3 + 2$이다.

수는 $5, 27, 255, 467$로 커지지만 서수는 한 번마다 작아진다.

**(2)** $k$에 대한 귀납법을 쓴다. $k = 0$이면 $m \le m'$이다. $g_k \le g'_k$라 하자. $g_k = 0$이면 $g_{k+1} = 0 \le g'_{k+1}$이다. $g_k > 0$이면 $g'_k > 0$이고, $S_{k+2,k+3}$은 순증가이므로([[hereditary-base-representation|유전적 b진 표현]]의 (5))
$$
\begin{aligned}
g_{k+1} &= S_{k+2,k+3}(g_k) - 1 \\
&\le S_{k+2,k+3}(g'_k) - 1 = g'_{k+1}
\end{aligned}
$$
이다.

**(3)** 굿스타인의 정리의 (2)에 의해 $K(m)$과 $K(m')$이 있다. $k = K(m')$이면 (2)에 의해 $0 \le g_k \le g'_k = 0$이므로 $g_k = 0$이고 $K(m) \le K(m')$이다.
:::

:::exercise[1 대신 다른 수를 빼는 굿스타인 수열]
$f$를 $0$ 이상인 정수마다 정수를 하나씩 주는 함수로서 $f(0) \ge 2$이고 모든 $k \ge 0$에서 $f(k) \le f(k + 1)$인 것이라 하고, $s$를 $0$ 이상인 정수마다 $0$ 이상인 정수 $s_k$를 하나씩 주는 함수라 하자. 정수 $m \ge 0$에 대하여 $h_0 = m$과
$$
\begin{aligned}
&h_{k+1} \\
&= \max\bigl(S_{f(k), f(k+1)}(h_k) - s_k,\ 0\bigr)
\end{aligned}
$$
로 수열을 정한다. $s_k = 1$이 [[goodstein-theorem|굿스타인의 정리]]의 수열이다.

1. $s_k \ge 1$인 $k$가 무한히 많으면, 모든 $m \ge 0$에서 $h_k = 0$인 $k$가 있음을 증명하라.
2. $s_k \ge 1$인 $k$가 유한 개뿐이면, 모든 $k \ge 0$에서 $h_k > 0$인 $m$이 있음을 증명하라.
:::

:::solution
$T_b$와 $S_{b,d}$에 관한 사실은 [[hereditary-base-representation|유전적 b진 표현]]의 것이다.

**(1)** $\alpha_k = T_{f(k)}(h_k) \in H(\mathbb{N})$이라 하자. $h_{k+1} \le S_{f(k),f(k+1)}(h_k)$이고 $T_{f(k+1)}$이 순서를 엄격하게 지키므로, 유전적 b진 표현의 (4)와 (5)에 의해
$$
\begin{aligned}
\alpha_{k+1} &= T_{f(k+1)}(h_{k+1}) \\
&\preceq T_{f(k+1)}\bigl(S_{f(k),f(k+1)}(h_k)\bigr) \\
&= \alpha_k
\end{aligned}
$$
이다. $h_k > 0$이고 $s_k \ge 1$이면 $S_{f(k),f(k+1)}(h_k) \ge h_k > 0$이므로 $h_{k+1} < S_{f(k),f(k+1)}(h_k)$이고, 이때는 $\alpha_{k+1} \prec \alpha_k$이다.

$\{\alpha_k : k \ge 0\}$은 정렬집합 $H(\mathbb{N})$의 공집합이 아닌 부분집합이므로 최소 원소 $\alpha_M$을 갖는다. 가정에 의해 $k \ge M$이고 $s_k \ge 1$인 $k$가 있다. 서수가 커지지 않으므로 $\alpha_{k+1} \preceq \alpha_k \preceq \alpha_M$이고, $\alpha_M$이 최소이므로 $\alpha_{k+1} = \alpha_k = \alpha_M$이다. $h_k > 0$이면 $\alpha_{k+1} \prec \alpha_k$가 되어 모순이다. 따라서 $h_k = 0$이다.

**(2)** 모든 $k \ge K$에서 $s_k = 0$인 정수 $K \ge 0$을 잡고, $t_0 = 0$, $t_{k+1} = t_k + s_k$라 하자. $m = t_K + 1$로 둔다. $n \le S_{b,d}(n)$이므로 $h_{k+1} \ge h_k - s_k$이고, 귀납법으로 모든 $k \ge 0$에서 $h_k \ge m - t_k$이다. $k \le K$이면 $t_k \le t_K$이고, $k \ge K$이면 $s_K, s_{K+1}, \dots$이 모두 $0$이므로 $t_k = t_K$이다. 어느 경우이든 $h_k \ge m - t_K = 1$이다.

굿스타인 수열이 끝나는 데에는 얼마를 빼는지, 얼마나 자주 빼는지가 상관없다. 무한히 여러 번 빼기만 하면 된다.
:::

:::exercise[ε₀보다 작은 서수를 갖는 히드라]
히드라와 $o_T$, $o(T)$는 [[hydra-theorem|히드라 정리]]의 것이다.

1. 꼭짓점이 $0, 1, \dots, 7$이고 뿌리가 $0$이며 부모가 $p(1) = 0$, $p(2) = 1$, $p(3) = 2$, $p(4) = 0$, $p(5) = 4$, $p(6) = 0$, $p(7) = 6$인 히드라의 서수를 구하라.
2. $\alpha \in H(\mathbb{N})$이 $\alpha \prec \varepsilon_0$이면 $o(T) = \alpha$인 히드라 $T$가 있음을 증명하라. 따라서 히드라의 서수로 나오는 서수는 정확히 $\varepsilon_0$보다 작은 서수들이다.
:::

:::solution
**(1)** 자식이 없는 $3, 5, 7$의 값은 $0$이다. $2, 4, 6$은 값이 $0$인 자식을 하나씩 가지므로 값이 $\omega^0 = 1$이다. $1$의 값은 $\omega^1 = \omega$이다. 뿌리의 자식은 $1, 4, 6$이므로
$$
o(T) = \omega^\omega \mathbin{\natural} \omega \mathbin{\natural} \omega = \omega^\omega + \omega \cdot 2
$$
이다.

**(2)** 히드라 $(V, r, p)$의 꼭짓점이 $m + 1$개이면 $r$을 $0$으로 보내는 전단사 $V \to \{0, 1, \dots, m\}$으로 부모 함수를 옮겨, 이 히드라와 동형이고 꼭짓점이 $0, 1, \dots, m$이며 뿌리가 $0$인 히드라를 얻는다. 히드라 정리의 (1)에 의해 서수도 같다. 이런 히드라를 이 풀이에서 번호 붙은 히드라라 부르고, $\alpha \prec \varepsilon_0$에 대한 명제 "$o(T) = \alpha$인 번호 붙은 히드라 $T$가 있다"를 [[transfinite-induction|초한 귀납법]]으로 증명한다.

$\alpha = 0$이면 꼭짓점이 $0$ 하나인 히드라의 서수가 $0$이다. $\alpha \ne 0$이고 $\alpha$보다 작은 서수에서 명제가 성립한다고 하자. $\alpha$의 [[cantor-normal-form|칸토어 표준형]]의 지수를 $\beta_1 \succ \dots \succ \beta_n$, 계수를 $c_1, \dots, c_n$이라 하자. [[epsilon-zero|ε₀]]의 (3)에 의해 $\beta_j \prec \alpha$이므로 귀납 가정에 의해 $o(T_j) = \beta_j$인 번호 붙은 히드라 $T_j$가 있다. $j$는 유한 개이므로 하나씩 잡아 둔다.

$N = c_1 + \dots + c_n$이라 하고, $\beta_1$을 $c_1$번, …, $\beta_n$을 $c_n$번 적은 길이 $N$인 열을 $\delta_1, \dots, \delta_N$이라 하자. $\delta_i = \beta_j$일 때 $T_j$를 $U_i = (V_i, 0, p_i)$로 쓴다. 뿌리 하나 위에 $U_1, \dots, U_N$을 겹치지 않게 올린다. 곧
$$
\begin{aligned}
V = \{(0, 0)\} \cup \{&(i, v) : 1 \le i \le N, \\
&v \in V_i\}
\end{aligned}
$$
로 두고 뿌리를 $(0, 0)$이라 하며, 부모를
$$
\begin{aligned}
p(i, 0) &= (0, 0) \\
p(i, v) &= (i, p_i(v)) \quad (v \ne 0)
\end{aligned}
$$
로 정한다. $V$는 유한집합이다. $(i, v)$에서 부모로 옮겨 가면 $U_i$에서처럼 유한 번에 $(i, 0)$에 닿고, 한 번 더 옮기면 $(0, 0)$이다. 그러므로 $T = (V, (0, 0), p)$는 히드라이다.

$o'(i, v) = o_{U_i}(v)$, $o'(0, 0) = \natural_{1 \le i \le N}\, \omega^{\delta_i}$로 함수 $o' : V \to H(\mathbb{N})$을 정한다. $(i, v)$의 자식은 $U_i$에서 $v$의 자식 $w$에 대한 $(i, w)$들이므로 $o_{U_i}$가 만족하는 등식에서
$$
o'(i, v) = \natural_{x \in C(i, v)}\, \omega^{o'(x)}
$$
를 얻는다([[natural-sum-of-ordinals|자연합]]의 (5)의 (ii)). $(0, 0)$의 자식은 $(1, 0), \dots, (N, 0)$이고 $o'(i, 0) = o(U_i) = \delta_i$이므로 $(0, 0)$에서도 같은 등식이 성립한다. 그런 함수는 하나뿐이므로(히드라 정리의 (1)) $o' = o_T$이다.

따라서 $o(T)$는 $\omega^{\delta_1}, \dots, \omega^{\delta_N}$의 자연합이다. 그 계수 함수의 $\xi$에서의 값은 $\delta_i = \xi$인 $i$의 개수이고, 이것은 $\xi = \beta_j$이면 $c_j$, $\xi$가 지수가 아니면 $0$이다. 곧 $\alpha$의 계수 함수와 같으므로 $o(T) = \alpha$이다(칸토어 표준형의 (5)). $T$와 동형인 번호 붙은 히드라를 잡으면 귀납 단계가 끝난다.

거꾸로 히드라의 서수는 언제나 $\varepsilon_0$보다 작다(히드라 정리의 (1)).
:::
