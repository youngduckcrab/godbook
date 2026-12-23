---
written_by: Claude
status: reviewed
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1절, Exercise 1.1.3 (p.6)"
added: 2026-12-23
---

:::exercise[고리가 하나 있는 네 점 회로망의 걷기]
$V = \{1, 2, 3, 4\}$이고
$$
\begin{gathered}
c(1, 2) = 3, \quad c(1, 3) = 1, \\
c(2, 3) = 2, \quad c(3, 4) = 4, \\
c(4, 4) = 2
\end{gathered}
$$
이며 $c$는 대칭이고 나머지 쌍에서 $0$이다.

1. $c_1, c_2, c_3, c_4$와 $c_V$를 구하고, 전이행렬 $P$와 그 고정 확률벡터를 써라.
2. $1$에서 출발한 걷기가 처음 네 걸음에 $1, 3, 4, 4, 3$의 차례로 지날 확률과, $3$에서 출발한 걷기가 $3, 4, 4, 3, 1$의 차례로 지날 확률을 구하라. 두 확률의 비가 $c_3$과 $c_1$의 비임을 확인하라.
3. $1$에서 출발해 두 걸음 뒤에 있는 점의 분포를 구하고, 그것으로 $p_2(4, 1)$을 구하라.
:::

:::solution
**(1)** 더하면 $c_1 = 3 + 1 = 4$, $c_2 = 3 + 2 = 5$, $c_3 = 1 + 2 + 4 = 7$이다. $4$의 이웃은 $3$과 $4$ 자신이므로 $c_4 = 4 + 2 = 6$이고, $c_V = 22$이다. $p(x, y) = \frac{c(x, y)}{c_x}$이므로
$$
P = \begin{pmatrix}
0 & \frac{3}{4} & \frac{1}{4} & 0 \\[0.6ex]
\frac{3}{5} & 0 & \frac{2}{5} & 0 \\[0.6ex]
\frac{1}{7} & \frac{2}{7} & 0 & \frac{4}{7} \\[0.6ex]
0 & 0 & \frac{2}{3} & \frac{1}{3}
\end{pmatrix}
$$
이다. $1, 2, 3, 4$를 차례로 잇는 전도도가 모두 양수이므로 이 회로망은 연결 회로망이다. [[finite-networks-and-reversible-chains|유한한 회로망과 가역 연쇄]]의 (3)에 의해 고정 확률벡터는
$$
\begin{pmatrix} \frac{4}{22} & \frac{5}{22} & \frac{7}{22} & \frac{6}{22} \end{pmatrix}
$$
이다.

**(2)** 경로의 확률은 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 정의에 의해 전이확률의 곱이다. 앞의 경로의 확률은
$$
\frac{1}{4} \cdot \frac{4}{7} \cdot \frac{1}{3} \cdot \frac{2}{3} = \frac{2}{63}
$$
이고 뒤의 경로의 확률은
$$
\frac{4}{7} \cdot \frac{1}{3} \cdot \frac{2}{3} \cdot \frac{1}{7} = \frac{8}{441}
$$
이다. $\frac{2}{63} = \frac{14}{441}$이므로 두 확률의 비는 $14 : 8 = 7 : 4$이고, 이것은 $c_3 : c_1$이다. 뒤의 경로는 앞의 경로를 거꾸로 읽은 것이므로 회로망 위의 걷기와 경로 공간의 (6)의 (i)이 말하는 대로 $c_1 \cdot \frac{2}{63} = c_3 \cdot \frac{8}{441} = \frac{8}{63}$이다.

**(3)** 회로망 위의 걷기와 경로 공간의 (5)의 (iii)에 의해 $p_2(1, y) = p(1, 2)\, p(2, y) + p(1, 3)\, p(3, y)$이다. 따라서
$$
\begin{aligned}
p_2(1, 1) &= \tfrac{3}{4} \cdot \tfrac{3}{5} + \tfrac{1}{4} \cdot \tfrac{1}{7} = \tfrac{17}{35}, \\
p_2(1, 2) &= \tfrac{1}{4} \cdot \tfrac{2}{7} = \tfrac{1}{14}, \\
p_2(1, 3) &= \tfrac{3}{4} \cdot \tfrac{2}{5} = \tfrac{3}{10}, \\
p_2(1, 4) &= \tfrac{1}{4} \cdot \tfrac{4}{7} = \tfrac{1}{7}
\end{aligned}
$$
이고, 합은 $\frac{34 + 5 + 21 + 10}{70} = 1$이다. (6)의 (ii)에 의해 $c_4\, p_2(4, 1) = c_1\, p_2(1, 4)$이므로 $p_2(4, 1) = \frac{4}{6} \cdot \frac{1}{7} = \frac{2}{21}$이다. 직접 셈해도 $p(4, 3)\, p(3, 1) = \frac{2}{3} \cdot \frac{1}{7} = \frac{2}{21}$이다.
:::

:::exercise[격자의 이웃한 두 점을 벗어나는 걷기]
$2$차원 격자 $\mathbb{Z}^2$에서 $o = (0, 0)$, $e = (1, 0)$이고 $D = \{o, e\}$라 하자.

1. $\partial D$의 여섯 점을 쓰고, $o$에서 출발한 걷기가 $D$를 처음 벗어난 점이 $b$일 확률 $h^D_{\{b\}}(o)$를 여섯 점 $b$마다 구하라.
2. $D$를 처음 벗어난 점이 $b = (b(1), b(2))$일 때 상금 $b(1)^2 + b(2)^2$을 받는다고 하자. 곧 $D$에서 조화이고 $\mathbb{Z}^2 - D$에서 $f(b) = b(1)^2 + b(2)^2$인 함수 $f$를 생각하자. $f(o)$와 $f(e)$를 구하라.
:::

:::solution
**(1)** $o$의 이웃 가운데 $D$ 밖에 있는 것은 $(-1, 0)$, $(0, 1)$, $(0, -1)$이고, $e$의 이웃 가운데 $D$ 밖에 있는 것은 $(2, 0)$, $(1, 1)$, $(1, -1)$이다. 이 여섯 점이 $\partial D$이다.

$b$가 앞의 셋 가운데 하나이면 $b$는 $o$의 이웃이고 $e$의 이웃이 아니다. $s = h^D_{\{b\}}(o)$, $t = h^D_{\{b\}}(e)$로 두면 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 (2)에 의해 $h^D_{\{b\}}$는 $D$에서 조화이고 $b$에서 $1$, 다른 바깥 이웃에서 $0$이다. [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (1)에 의해 조화라는 것은 네 이웃의 값의 평균과 같다는 것이므로
$$
s = \frac{1 + t}{4}, \qquad t = \frac{s}{4}
$$
이고, 풀면 $s = \frac{4}{15}$, $t = \frac{1}{15}$이다. $b$가 뒤의 셋 가운데 하나이면 $o$와 $e$의 구실이 바뀌어 $h^D_{\{b\}}(o) = \frac{1}{15}$, $h^D_{\{b\}}(e) = \frac{4}{15}$이다. 따라서 $o$에서 출발하면 $(-1, 0)$, $(0, 1)$, $(0, -1)$에서 확률이 $\frac{4}{15}$, $(2, 0)$, $(1, 1)$, $(1, -1)$에서 확률이 $\frac{1}{15}$이다. 합은 $\frac{12 + 3}{15} = 1$이다.

**(2)** 상금은 차례로 $1, 1, 1$과 $4, 2, 2$이다. 처음 벗어나는 점의 확률과 디리클레 문제의 (4)에 의해
$$
\begin{aligned}
f(o) &= 3 \cdot \frac{4}{15} + 8 \cdot \frac{1}{15} = \frac{4}{3}, \\
f(e) &= 3 \cdot \frac{1}{15} + 8 \cdot \frac{4}{15} = \frac{7}{3}
\end{aligned}
$$
이다. 확인하면 $\frac{1}{4}(3 + f(e)) = \frac{1}{4} \cdot \frac{16}{3} = \frac{4}{3}$이고 $\frac{1}{4}(8 + f(o)) = \frac{1}{4} \cdot \frac{28}{3} = \frac{7}{3}$이다.
:::

:::exercise[조화함수의 제곱과 두 조화함수의 곱]
$(V, c)$는 회로망이고 $x \in V$이며 $u, v : V \to \mathbb{R}$는 $x$에서 조화이다.

1. $v(x)^2 \le \sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y)^2$임을 증명하고, 등호가 성립하는 것이 정확히 $x$의 모든 이웃 $y$에서 $v(y) = v(x)$일 때임을 보여라.
2. 함수 $uv$가 $x$에서 조화인 것은 정확히
   $$
   \begin{aligned}
   &\sum_{y \in \operatorname{nb}(x)} c(x, y) \bigl(u(x) - u(y)\bigr) \\
   &\qquad \cdot \bigl(v(x) - v(y)\bigr) = 0
   \end{aligned}
   $$
   일 때임을 보여라.
3. $\mathbb{Z}^d$($d \ge 2$)에서 $f(x) = x(1)$과 $g(x) = x(2)$의 곱은 모든 점에서 조화이지만 $f$의 제곱은 어느 점에서도 조화가 아님을 (1)과 (2)로 보여라.
:::

:::solution
**(1)** $m = v(x)$로 쓴다. $\sum_{y \in \operatorname{nb}(x)} p(x, y) = 1$이고 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (1)에 의해 $\sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y) = m$이므로
$$
\begin{aligned}
&\sum_{y \in \operatorname{nb}(x)} p(x, y) \bigl(v(y) - m\bigr)^2 \\
&\ = \sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y)^2 \\
&\qquad - 2m \cdot m + m^2 \\
&\ = \sum_{y \in \operatorname{nb}(x)} p(x, y)\, v(y)^2 - m^2
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상인 항의 합이므로 부등식이 성립한다. $y \in \operatorname{nb}(x)$이면 $p(x, y) > 0$이므로, 왼쪽이 $0$인 것은 정확히 모든 이웃 $y$에서 $v(y) = m$일 때이다.

**(2)** 모든 $y$에서
$$
\begin{aligned}
&\bigl(u(x) - u(y)\bigr)\bigl(v(x) - v(y)\bigr) \\
&\ = u(x)\bigl(v(x) - v(y)\bigr) \\
&\quad + v(x)\bigl(u(x) - u(y)\bigr) \\
&\quad - \bigl(u(x)v(x) - u(y)v(y)\bigr)
\end{aligned}
$$
이다. 실제로 오른쪽을 펼치면 $u(x)v(x) - u(x)v(y) - v(x)u(y) + u(y)v(y)$이다. $c(x, y)$를 곱해 $y \in \operatorname{nb}(x)$에서 더하면
$$
\begin{aligned}
&\sum_{y \in \operatorname{nb}(x)} c(x, y) \bigl(u(x) - u(y)\bigr) \\
&\qquad\qquad \cdot \bigl(v(x) - v(y)\bigr) \\
&\ = u(x)\, \mathrm{L}_c v(x) + v(x)\, \mathrm{L}_c u(x) \\
&\qquad - \mathrm{L}_c(uv)(x)
\end{aligned}
$$
이다. $\mathrm{L}_c u(x) = \mathrm{L}_c v(x) = 0$이므로 왼쪽은 $-\mathrm{L}_c(uv)(x)$와 같고, 이것이 $0$인 것은 정확히 $uv$가 $x$에서 조화일 때이다.

**(3)** [[examples-of-networks|회로망의 예]]의 (3)의 (i)에 의해 $x$의 이웃은 $x + e_i$와 $x - e_i$($1 \le i \le d$)이고 전도도는 모두 $1$이다. $i \ne 1$이면 이 두 이웃에서 $f$의 값은 $f(x)$이고, $i = 1$이면 $f(x) + 1$과 $f(x) - 1$이므로 이웃의 값의 평균은 $f(x)$이다. 곧 $f$는 모든 점에서 조화이고, $g$도 마찬가지이다. 어느 이웃 $y$에서나 $x$와 $y$는 한 자리에서만 값이 다르므로 $f(x) = f(y)$이거나 $g(x) = g(y)$이다. 따라서 (2)의 합의 항이 모두 $0$이고 $fg$는 $x$에서 조화이다. 한편 이웃 $x + e_1$에서 $f$의 값은 $f(x)$와 다르므로 (1)의 부등식은 등호 없이 성립한다. 곧 $f^2$의 $x$에서의 값은 이웃에서의 평균보다 작고, $f^2$은 $x$에서 조화가 아니다.
:::

:::exercise[닿을 확률이 정해진 구간의 전도도]
$M$은 자연수이고 $h_0, h_1, \dots, h_M$은 $h_0 = 0$, $h_M = 1$이며 $1 \le k \le M$에서 $h_{k-1} < h_k$인 실수이다.

1. 전도도 $\gamma_0, \dots, \gamma_{M-1}$의 구간 회로망 $\{0, \dots, M\}$에서, 모든 $0 \le k \le M$에 대해 $k$에서 출발해 $0$보다 먼저 $M$에 닿을 확률이 $h_k$라 하자. 이런 전도도는 정확히, 양의 실수 $\kappa$에 대하여
   $$
   \gamma_{k-1} = \frac{\kappa}{h_k - h_{k-1}}
   $$
   이 $1 \le k \le M$인 모든 $k$에서 성립하는 것임을 보여라.
2. $h_k = \left(\frac{k}{M}\right)^2$일 때, $1 \le k \le M - 1$인 $k$에서 오른쪽으로 갈 확률 $p(k, k + 1)$을 구하라. 이 확률은 언제나 $\frac{1}{2}$보다 작은데도 $h_k$가 $\frac{k}{M}$보다 작은 것과 어긋나지 않는지 말하라.
:::

:::solution
**(1)** $R_k = \sum_{i=1}^{k} \frac{1}{\gamma_{i-1}}$로 쓰면 [[walk-on-an-interval|구간 위의 걷기]]의 (1)에 의해 $k$에서 출발해 $0$보다 먼저 $M$에 닿을 확률은 $\frac{R_k}{R_M}$이다.

모든 $k$에서 $\frac{R_k}{R_M} = h_k$라 하자. $1 \le k \le M$이면
$$
\begin{aligned}
\frac{1}{\gamma_{k-1}} &= R_k - R_{k-1} \\
&= R_M (h_k - h_{k-1})
\end{aligned}
$$
이므로 $\kappa = \frac{1}{R_M} > 0$으로 두면 $\gamma_{k-1} = \frac{\kappa}{h_k - h_{k-1}}$이다.

거꾸로 $\kappa > 0$이고 $\gamma_{k-1} = \frac{\kappa}{h_k - h_{k-1}}$이면, $h_k - h_{k-1} > 0$이므로 $\gamma_{k-1}$은 양의 실수이고
$$
\begin{aligned}
R_k &= \sum_{i=1}^{k} \frac{h_i - h_{i-1}}{\kappa} \\
&= \frac{h_k - h_0}{\kappa} = \frac{h_k}{\kappa}
\end{aligned}
$$
이다. $R_M = \frac{1}{\kappa}$이므로 $\frac{R_k}{R_M} = h_k$이다.

**(2)** $h_k - h_{k-1} = \frac{2k - 1}{M^2}$이므로 (1)에서 $\kappa = \frac{1}{M^2}$로 잡으면 $\gamma_{k-1} = \frac{1}{2k - 1}$이다. $\kappa$를 바꾸면 전도도가 모두 같은 배수로 바뀌므로 전이확률은 그대로이다. [[examples-of-networks|회로망의 예]]의 (2)의 (ii)에 의해 $1 \le k \le M - 1$이면
$$
\begin{aligned}
p(k, k + 1) &= \frac{\gamma_k}{\gamma_{k-1} + \gamma_k} \\
&= \frac{\frac{1}{2k + 1}}{\frac{1}{2k - 1} + \frac{1}{2k + 1}} \\
&= \frac{2k - 1}{4k}
\end{aligned}
$$
이다. $\frac{2k - 1}{4k} = \frac{1}{2} - \frac{1}{4k} < \frac{1}{2}$이다. 어긋나지 않는다. 안쪽의 모든 점에서 왼쪽으로 조금 더 자주 가는 걷기이고, 구간 위의 걷기의 (2)에서 전도도가 모두 같을 때의 확률은 $\frac{k}{M}$이다. $0 < k < M$이면 $h_k = \left(\frac{k}{M}\right)^2 < \frac{k}{M}$이므로 $M$에 먼저 닿을 확률이 그보다 작다.
:::

:::exercise[직선 회로망 전체에서 조화인 함수]
$k \in \mathbb{Z}$마다 양의 실수 $\gamma_k$가 정해져 있고, $\mathbb{Z}$에 전도도 $\gamma_k$의 직선 회로망이 주어져 있다. 자연수 $m$에 대하여 $A_m = \sum_{i=1}^{m} \frac{1}{\gamma_{i-1}}$, $B_m = \sum_{i=1}^{m} \frac{1}{\gamma_{-i}}$로 쓴다.

1. $v : \mathbb{Z} \to \mathbb{R}$가 $\mathbb{Z}$에서 조화인 것은 정확히, 모든 $k \in \mathbb{Z}$에서 $\gamma_k \bigl(v(k + 1) - v(k)\bigr) = \beta$인 실수 $\beta$가 있을 때임을 보여라.
2. $\mathbb{Z}$에서 조화이고 유계이며 상수가 아닌 함수가 있는 것은 정확히 두 수열 $(A_m)$과 $(B_m)$이 모두 유계일 때임을 증명하라.
3. $\gamma_k = 2^{|k|}$일 때 그런 함수를 하나 구하라.
4. 반직선 회로망에서는 전도도가 무엇이든 모든 점에서 조화인 함수가 상수함수뿐임을 보여라.
:::

:::solution
**(1)** $k \in \mathbb{Z}$의 이웃은 $k - 1$과 $k + 1$이므로
$$
\begin{aligned}
&\mathrm{L}_c v(k) \\
&\ = \gamma_{k-1}\bigl(v(k) - v(k - 1)\bigr) \\
&\qquad - \gamma_k\bigl(v(k + 1) - v(k)\bigr)
\end{aligned}
$$
이다. $s_k = \gamma_k\bigl(v(k + 1) - v(k)\bigr)$로 쓰면 $v$가 $\mathbb{Z}$에서 조화인 것은 정확히 모든 $k$에서 $s_{k-1} = s_k$일 때이다. 이것은 위아래로 귀납하면 모든 $k$에서 $s_k = s_0$이라는 것과 같고, $\beta = s_0$으로 두면 된다.

**(2)** $v$가 $\mathbb{Z}$에서 조화이고 $\beta$가 (1)의 수라 하자. $v(k + 1) - v(k) = \frac{\beta}{\gamma_k}$를 $k = 0, \dots, m - 1$에서 더하고, 또 $k = -1, \dots, -m$에서 더하면 모든 자연수 $m$에서
$$
\begin{aligned}
v(m) &= v(0) + \beta A_m, \\
v(-m) &= v(0) - \beta B_m
\end{aligned}
$$
이다. $v$가 상수가 아니면 $\beta \ne 0$이다. 이때 $v$가 유계이면 $(A_m)$과 $(B_m)$은 유계이다.

거꾸로 $(A_m)$과 $(B_m)$이 유계라 하자. $v(0) = 0$, $v(m) = A_m$, $v(-m) = -B_m$($m$은 자연수)으로 두면 모든 $k$에서 $v(k + 1) - v(k) = \frac{1}{\gamma_k}$이다. $k \ge 0$이면 $A_{k+1} - A_k$를($A_0 = 0$), $k = -m < 0$이면 $-B_{m-1} + B_m = \frac{1}{\gamma_{-m}}$을($B_0 = 0$) 본 것이다. 따라서 $\beta = 1$로 (1)의 조건이 성립해 $v$는 $\mathbb{Z}$에서 조화이다. $v$는 유계이고, $v(1) - v(0) > 0$이므로 상수가 아니다.

**(3)** $A_m = \sum_{i=1}^{m} 2^{-(i-1)} = 2 - 2^{1-m}$이고 $B_m = \sum_{i=1}^{m} 2^{-i} = 1 - 2^{-m}$이다. 두 수열은 유계이므로 (2)의 증명의 함수
$$
v(k) = \begin{cases} 2 - 2^{1-k} & (k \ge 0), \\ 2^{k} - 1 & (k < 0) \end{cases}
$$
이 유계이고 상수가 아니며 $\mathbb{Z}$에서 조화이다. 값은 모두 $-1$과 $2$ 사이에 있다. 예를 들어 $0$에서는 $\gamma_{-1} = 2$, $\gamma_0 = 1$, $v(-1) = -\frac{1}{2}$, $v(1) = 1$이므로 이웃의 값의 평균이 $\frac{1}{3}\left(2 \cdot \left(-\frac{1}{2}\right) + 1\right) = 0 = v(0)$이다.

**(4)** 반직선 회로망에서 $0$의 이웃은 $1$뿐이다. $v$가 모든 점에서 조화이면 $\mathrm{L}_c v(0) = \gamma_0\bigl(v(0) - v(1)\bigr) = 0$이다. 곧 $\gamma_0 \bigl(v(1) - v(0)\bigr) = 0$이다. $k \ge 1$에서는 (1)의 첫 식이 그대로 성립하므로 귀납으로 모든 $k \ge 0$에서 $\gamma_k\bigl(v(k + 1) - v(k)\bigr) = 0$이다. $\gamma_k > 0$이므로 $v(k + 1) = v(k)$이고 $v$는 상수함수이다. 상수함수가 조화라는 것은 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (2)이다. $0$에서도 조화라는 조건을 빼면 이 결론은 나오지 않는다. $v(0) = 0$, $v(m) = A_m$인 함수는 $k \ge 1$인 모든 점에서 조화이다.
:::

:::exercise[짝수 걸음 뒤의 확률이 가장 큰 곳]
$(V, c)$는 회로망이고 $x, y \in V$이며 $n$은 $0$ 이상인 정수이다. $S = D_n(x) \cup D_n(y)$로 쓴다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\frac{p_{2n}(x, y)}{c_y} \\
   &\ = \sum_{z \in S} \frac{p_n(x, z)\, p_n(y, z)}{c_z}
   \end{aligned}
   $$
2. 다음 부등식을 증명하라.
   $$
   \begin{aligned}
   &p_{2n}(x, y)^2 \\
   &\ \le \frac{c_y}{c_x}\, p_{2n}(x, x)\, p_{2n}(y, y)
   \end{aligned}
   $$
3. 격자 $\mathbb{Z}^d$에서 모든 $x$에 대해 $p_{2n}(0, x) \le p_{2n}(0, 0)$임을 보여라. $2n$을 홀수로 바꾸면 이 부등식이 깨질 수 있음을 예로 보여라.
:::

:::solution
**(1)** [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (5)의 (iii)에 의해
$$
p_{2n}(x, y) = \sum_{z \in D_n(x)} p_n(x, z)\, p_n(z, y)
$$
이다. (5)의 (i)에 의해 $z \notin D_n(x)$이면 $p_n(x, z) = 0$이므로 유한집합 $S$에서 더해도 같다. (6)의 (ii)에 의해 $p_n(z, y) = \frac{c_y}{c_z}\, p_n(y, z)$이므로, 대입하고 $c_y$로 나누면 구하는 식이다.

**(2)** $z \in S$에 대하여 $a_z = p_n(x, z)$, $b_z = p_n(y, z)$로 쓰고
$$
\begin{gathered}
A = \sum_{z \in S} \frac{a_z^2}{c_z}, \quad
B = \sum_{z \in S} \frac{b_z^2}{c_z}, \\
C = \sum_{z \in S} \frac{a_z b_z}{c_z}
\end{gathered}
$$
로 둔다. (1)에 의해 $C = \frac{p_{2n}(x, y)}{c_y}$이다. (1)을 $y = x$인 경우와 $x$를 $y$로 바꾼 경우에 쓰면, 더해지는 항이 $0$인 $z$를 넣거나 빼도 합이 같으므로 $A = \frac{p_{2n}(x, x)}{c_x}$, $B = \frac{p_{2n}(y, y)}{c_y}$이다. 모든 실수 $t$에서
$$
\begin{aligned}
0 &\le \sum_{z \in S} \frac{(t a_z - b_z)^2}{c_z} \\
&= t^2 A - 2tC + B
\end{aligned}
$$
이다. (5)의 (ii)에 의해 $a_z$의 합이 $1$이므로 $a_z > 0$인 $z$가 있고 $A > 0$이다. $t = \frac{C}{A}$를 넣고 $A$를 곱하면 $C^2 \le AB$이다. 곧
$$
\frac{p_{2n}(x, y)^2}{c_y^2} \le \frac{p_{2n}(x, x)}{c_x} \cdot \frac{p_{2n}(y, y)}{c_y}
$$
이고, $c_y^2$을 곱하면 구하는 부등식이다.

**(3)** [[examples-of-networks|회로망의 예]]의 (3)의 (i)에 의해 모든 점에서 $c_x = 2d$이다. 같은 (3)의 (ii)에 의해 $\varphi(z) = z + x$는 전도도를 바꾸지 않는 전단사이다. 회로망 위의 걷기와 경로 공간의 (8)에 의해 $\varphi$는 $0$에서 출발해 $2n$걸음 뒤에 $0$에 있는 경로를, $x$에서 출발해 $2n$걸음 뒤에 $x$에 있는 경로로 확률을 지키며 하나씩 짝지으므로 $p_{2n}(x, x) = p_{2n}(0, 0)$이다. (2)에서
$$
\begin{aligned}
p_{2n}(0, x)^2 &\le p_{2n}(0, 0)\, p_{2n}(x, x) \\
&= p_{2n}(0, 0)^2
\end{aligned}
$$
이고 두 확률은 $0$ 이상이므로 $p_{2n}(0, x) \le p_{2n}(0, 0)$이다.

걸음 수가 $1$이면 $p_1(0, e_1) = \frac{1}{2d} > 0$이지만 격자에는 고리가 없으므로 $p_1(0, 0) = 0$이다. 홀수에서는 부등식이 깨진다.
:::

:::exercise[양의 조화함수로 전도도를 바꾸기]
$(V, c)$는 연결 회로망, $D$는 $V$의 유한 부분집합으로 $D \ne \emptyset$, $D \ne V$이고, $v : V \to \mathbb{R}$는 모든 점에서 값이 양수이며 $D$에서 조화인 함수이다. $c^v(x, y) = v(x)\, v(y)\, c(x, y)$로 정한다.

1. $(V, c^v)$가 연결 회로망이고, $x \in D$에서 $c^v_x = v(x)^2 c_x$이며 $(V, c^v)$의 전이확률이 $p^v(x, y) = p(x, y)\, \frac{v(y)}{v(x)}$임을 보여라.
2. $E \subseteq V - D$라 하자. $(V, c^v)$의 걷기가 $x \in D$에서 출발해 $D$를 처음 벗어난 점이 $E$에 들 확률이
   $$
   \frac{1}{v(x)} \sum_{b \in E \cap \partial D} v(b)\, h^D_{\{b\}}(x)
   $$
   임을 증명하라. $h^D_{\{b\}}$는 $(V, c)$에서의 확률이다.
3. $M \ge 2$이고 $(V, c)$가 전도도가 모두 $1$인 구간 회로망 $\{0, \dots, M\}$이며 $D = \{1, \dots, M - 1\}$, $v(k) = k + 1$이라 하자. $p^v(k, k + 1)$과, $(V, c^v)$에서 $k \in D$에서 출발해 $0$보다 먼저 $M$에 닿을 확률을 구하라. 뒤의 값을 구간의 저항의 비로도 구해 견주어라.
:::

:::solution
**(1)** $v$의 값이 양수이고 $c$가 대칭이므로 $c^v$는 대칭이고 $0$ 이상이다. $c^v(x, y) > 0$인 것은 정확히 $c(x, y) > 0$일 때이므로 이웃의 집합과 경로가 두 회로망에서 같다. 따라서 $(V, c^v)$는 연결 회로망이다. $x \in D$이면 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (1)에 의해 $\sum_{y \in \operatorname{nb}(x)} c(x, y)\, v(y) = c_x v(x)$이므로
$$
\begin{aligned}
c^v_x &= v(x) \sum_{y \in \operatorname{nb}(x)} c(x, y)\, v(y) \\
&= v(x)^2 c_x
\end{aligned}
$$
이고
$$
\begin{aligned}
p^v(x, y) &= \frac{v(x) v(y) c(x, y)}{v(x)^2 c_x} \\
&= p(x, y)\, \frac{v(y)}{v(x)}
\end{aligned}
$$
이다.

**(2)** $E$에서 $v$와 같고 $V - (D \cup E)$에서 $0$이며 $(V, c)$의 $D$에서 조화인 함수를 $f : V \to \mathbb{R}$라 하자. [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 (4)에 의해 $f$는 꼭 하나 있고 $x \in D$에서
$$
f(x) = \sum_{b \in E \cap \partial D} v(b)\, h^D_{\{b\}}(x)
$$
이다. $g = \frac{f}{v}$로 두면 $g$는 $E$에서 $1$, $V - (D \cup E)$에서 $0$이다. $x \in D$이면 (1)에 의해
$$
\begin{aligned}
&\sum_{y \in \operatorname{nb}(x)} p^v(x, y)\, g(y) \\
&\ = \frac{1}{v(x)} \sum_{y \in \operatorname{nb}(x)} p(x, y)\, f(y) \\
&\ = \frac{f(x)}{v(x)} = g(x)
\end{aligned}
$$
이므로 $g$는 $(V, c^v)$의 $D$에서 조화이다. 같은 항목의 (2)를 $(V, c^v)$에 쓰면 이 세 조건을 만족하는 함수는 $(V, c^v)$에서 $D$를 처음 벗어난 점이 $E$에 들 확률뿐이다. 따라서 $x \in D$에서 그 확률은 $g(x) = \frac{f(x)}{v(x)}$이다.

**(3)** $k \in D$에서 $\frac{1}{2}\bigl(v(k - 1) + v(k + 1)\bigr) = \frac{k + (k + 2)}{2} = v(k)$이므로 $v$는 $D$에서 조화이고 값이 모두 양수이다. (1)에 의해
$$
p^v(k, k + 1) = \frac{1}{2} \cdot \frac{k + 2}{k + 1} = \frac{k + 2}{2(k + 1)}
$$
이다. [[walk-on-an-interval|구간 위의 걷기]]의 (2)에 의해 $(V, c)$에서 $h^D_{\{M\}}(k) = \frac{k}{M}$이다. (2)에서 $E = \{M\}$으로 두면 구하는 확률은
$$
\frac{v(M)}{v(k)} \cdot \frac{k}{M} = \frac{(M + 1)\, k}{M (k + 1)}
$$
이다.

$(V, c^v)$는 전도도 $\gamma_k = (k + 1)(k + 2)$의 구간 회로망이므로
$$
\begin{aligned}
R_k &= \sum_{i=1}^{k} \frac{1}{i(i + 1)} \\
&= \sum_{i=1}^{k} \left(\frac{1}{i} - \frac{1}{i + 1}\right) = \frac{k}{k + 1}
\end{aligned}
$$
이다. 구간 위의 걷기의 (1)에 의해 확률은 $\frac{R_k}{R_M} = \frac{k}{k + 1} \cdot \frac{M + 1}{M}$이고, 앞의 값과 같다.
:::
