---
written_by: Claude
status: reviewed
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.4.1 Rayleigh's Monotonicity Law, Exercise 1.4.1 (p.53)"
added: 2026-12-23
---

:::exercise[함수 하나와 흐름 하나로 끼운 유효저항]
$V = \{a, x, y, b\}$이고
$$
\begin{gathered}
c(a, x) = 2, \quad c(a, y) = 1, \\
c(x, y) = 1, \quad c(x, b) = 1, \\
c(y, b) = 3
\end{gathered}
$$
이며 $c$는 대칭이고 나머지 쌍에서 $0$이다.

1. $f(a) = 1$, $f(x) = \frac{1}{2}$, $f(y) = \frac{1}{4}$, $f(b) = 0$인 함수의 에너지를 구하라.
2. $a$에서 $x$로 $\frac{3}{5}$, $a$에서 $y$로 $\frac{2}{5}$, $x$에서 $y$로 $\frac{1}{5}$, $x$에서 $b$로 $\frac{2}{5}$, $y$에서 $b$로 $\frac{3}{5}$을 보내는 반대칭 함수 $\theta$가 $a$에서 $b$로의 단위 흐름임을 보이고 그 에너지를 구하라.
3. (1)과 (2)로 $\operatorname{Reff}(a, b)$를 위아래로 어림하고, 참값과 견주어라.
:::

:::solution
**(1)** 서로 다른 두 이웃은 에너지의 합에 두 번 들어가고 앞에 $\frac{1}{2}$이 있으므로, 변마다 한 번씩 더하면 된다.
$$
\begin{aligned}
\operatorname{En}(f) &= 2 \cdot \tfrac{1}{4} + 1 \cdot \tfrac{9}{16} + 1 \cdot \tfrac{1}{16} \\
&\quad + 1 \cdot \tfrac{1}{4} + 3 \cdot \tfrac{1}{16} \\
&= \tfrac{25}{16}
\end{aligned}
$$

**(2)** $a$에서 나가는 양은 $\frac{3}{5} + \frac{2}{5} = 1$이다. $x$에서 나가는 양은 $-\frac{3}{5} + \frac{1}{5} + \frac{2}{5} = 0$이고, $y$에서 나가는 양은 $-\frac{2}{5} - \frac{1}{5} + \frac{3}{5} = 0$이다. 따라서 $\theta$는 $a$에서 $b$로의 단위 흐름이다. 에너지는
$$
\begin{aligned}
\operatorname{En}(\theta) &= \tfrac{1}{2} \cdot \tfrac{9}{25} + \tfrac{4}{25} + \tfrac{1}{25} \\
&\quad + \tfrac{4}{25} + \tfrac{1}{3} \cdot \tfrac{9}{25} \\
&= \tfrac{33}{50}
\end{aligned}
$$
이다.

**(3)** [[thomson-principle|톰슨 원리]]의 (3)에 의해
$$
\frac{16}{25} \le \operatorname{Reff}(a, b) \le \frac{33}{50}
$$
이다. 곧 $0.64$와 $0.66$ 사이이다. 참값을 구하려면 전압 $u = u_{a,b}$의 식 $4u(x) = 2 + u(y)$, $5u(y) = 1 + u(x)$를 푼다. $u(x) = \frac{11}{19}$, $u(y) = \frac{6}{19}$이고
$$
\operatorname{Ceff}(a, b) = 2 \cdot \frac{8}{19} + \frac{13}{19} = \frac{29}{19}
$$
이므로 $\operatorname{Reff}(a, b) = \frac{19}{29}$이다. $\frac{16}{25} < \frac{19}{29}$는 $464 < 475$, $\frac{19}{29} < \frac{33}{50}$은 $950 < 957$과 같은 말이다.
:::

:::exercise[두 전도도를 더한 회로망]
$V$는 유한집합이고 $(V, c_1)$과 $(V, c_2)$는 연결 회로망이며 $A$, $B$는 $V$의 공집합이 아닌 서로소인 부분집합이다. $(V, c)$에서의 유효 전도도를 $\operatorname{Ceff}_c$로 쓴다.

1. 다음을 증명하라.
   $$
   \begin{aligned}
   &\operatorname{Ceff}_{c_1 + c_2}(A, B) \\
   &\ \ge \operatorname{Ceff}_{c_1}(A, B) \\
   &\qquad + \operatorname{Ceff}_{c_2}(A, B)
   \end{aligned}
   $$
   또 등호가 성립하는 것이 정확히 두 회로망에서 $A$와 $B$ 사이의 전압이 같을 때임을 보여라.
2. $0 < t < 1$일 때 $\operatorname{Ceff}_{tc_1 + (1 - t)c_2}(A, B)$와 $t \operatorname{Ceff}_{c_1}(A, B) + (1 - t) \operatorname{Ceff}_{c_2}(A, B)$의 크기를 견주어라.
3. $V = \{a, m, b\}$이고 $c_1(a, m) = 1$, $c_1(m, b) = 2$, $c_2(a, m) = 2$, $c_2(m, b) = 1$이며 두 전도도가 대칭이고 나머지 쌍에서 $0$일 때, $A = \{a\}$, $B = \{b\}$에서 (1)의 양변을 구하라.
:::

:::solution
**(1)** $c = c_1 + c_2$로 쓴다. $(V, c)$는 회로망이고, $(V, c_1)$의 경로는 $(V, c)$의 경로이므로 연결 회로망이다. $f : V \to \mathbb{R}$가 $B$에서 상수이면 세 회로망에서 에너지를 말할 수 있다. [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 (1)에 의해 $L = V$로 더해도 되고, 전도도가 $0$인 순서쌍의 항은 $0$이므로 $V \times V$ 전체에서 더해도 된다. 따라서
$$
\operatorname{En}_c(f) = \operatorname{En}_{c_1}(f) + \operatorname{En}_{c_2}(f)
$$
이다. $u$를 $(V, c)$에서 $A$와 $B$ 사이의 전압이라 하자. [[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]의 (3)을 세 회로망에 쓰면
$$
\begin{aligned}
&\operatorname{Ceff}_c(A, B) \\
&\ = \operatorname{En}_{c_1}(u) + \operatorname{En}_{c_2}(u) \\
&\ \ge \operatorname{Ceff}_{c_1}(A, B) \\
&\qquad + \operatorname{Ceff}_{c_2}(A, B)
\end{aligned}
$$
이다. 등호가 성립하면 $i = 1, 2$에서 모두 $\operatorname{En}_{c_i}(u) = \operatorname{Ceff}_{c_i}(A, B)$이고, 같은 (3)에 의해 $u$는 두 회로망의 전압과 모두 같다. 거꾸로 두 회로망의 전압이 같은 함수 $u'$이면 $V - (A \cup B)$에서 $\mathrm{L}_c u' = \mathrm{L}_{c_1} u' + \mathrm{L}_{c_2} u' = 0$이므로 $u' = u$이고 등호가 성립한다.

**(2)** $(V, tc_1)$과 $(V, (1 - t)c_2)$는 연결 회로망이고 [[effective-conductance|유효 전도도와 유효저항]]의 (6)에 의해 유효 전도도가 각각 $t$배, $1 - t$배이다. (1)을 이 둘에 쓰면
$$
\begin{aligned}
&\operatorname{Ceff}_{tc_1 + (1 - t)c_2}(A, B) \\
&\ \ge t \operatorname{Ceff}_{c_1}(A, B) \\
&\qquad + (1 - t) \operatorname{Ceff}_{c_2}(A, B)
\end{aligned}
$$
이다. 곧 섞은 회로망의 유효 전도도는 유효 전도도를 섞은 것 이상이다.

**(3)** [[effective-resistance-examples|유효저항의 계산 예]]의 (1)에 의해 두 회로망에서 $\operatorname{Reff}(a, b) = 1 + \frac{1}{2} = \frac{3}{2}$이므로 오른쪽은 $\frac{2}{3} + \frac{2}{3} = \frac{4}{3}$이다. 더한 회로망의 두 전도도는 모두 $3$이므로 왼쪽은 $\frac{3}{2}$이다. $m$에서의 전압이 $\frac{1}{3}$과 $\frac{2}{3}$으로 다르므로 등호가 성립하지 않는 것이 (1)과 맞다.
:::

:::exercise[변을 함께 쓰지 않는 단순 경로 여러 개]
$G = (V, E)$는 연결 그래프이고 $a$, $b$는 서로 다른 두 꼭짓점이다. $\omega_1, \dots, \omega_k$($k \ge 1$)는 $a$에서 $b$로 가는 단순 경로이고, $\omega_i$의 걸음 수는 $l_i$이며, $G$의 어느 변도 이 가운데 두 경로에 함께 쓰이지 않는다. $G$의 단위 전도도 회로망을 생각하자.

1. 다음을 증명하라.
   $$
   \operatorname{Reff}(a, b) \le \left( \sum_{i=1}^{k} \frac{1}{l_i} \right)^{-1}
   $$
2. $n \ge 3$이고 $G$가 꼭짓점이 $n$개이며 서로 다른 두 꼭짓점이 모두 이웃인 그래프일 때, (1)이 주는 값을 구하고, $f(a) = 1$, $f(b) = 0$이며 다른 점에서 $\frac{1}{2}$인 함수로 등호가 성립함을 보여라.
3. 정육면체의 마주 보는 두 꼭짓점에서 (1)이 주는 값을 구하고, 참값과 같은지 말하라.
:::

:::solution
**(1)** $S = \sum_{i=1}^{k} \frac{1}{l_i}$, $s_i = \frac{1}{l_i S}$로 두면 $s_i$의 합은 $1$이다. $\theta_i$를 [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 (6)에서 $\omega_i$를 따르는 단위 흐름이라 하고 $\theta = s_1 \theta_1 + \cdots + s_k \theta_k$라 하자. (3)의 (i)을 되풀이해 쓰면 $\theta$는 $a$에서 $b$로의 흐름이고 세기는 $s_1 + \cdots + s_k = 1$이다. 순서쌍 $(x, y)$마다 $\theta_i(x, y) \ne 0$인 $i$는 많아야 하나이므로 $\theta(x, y)^2$은 $s_i^2\, \theta_i(x, y)^2$의 합과 같다. 따라서
$$
\begin{aligned}
\operatorname{En}(\theta) &= \sum_{i=1}^{k} s_i^2 \operatorname{En}(\theta_i) = \sum_{i=1}^{k} s_i^2\, l_i \\
&= \frac{1}{S^2} \sum_{i=1}^{k} \frac{1}{l_i} = \frac{1}{S}
\end{aligned}
$$
이다. 둘째 등호는 (6)의 에너지 식에서 전도도가 모두 $1$인 경우이다. [[thomson-principle|톰슨 원리]]의 (2)에 의해 $\operatorname{Reff}(a, b) \le \operatorname{En}(\theta) = \frac{1}{S}$이다.

**(2)** $a$에서 $b$로 바로 가는 한 걸음 경로와, 다른 점 $x$마다 $a, x, b$로 가는 두 걸음 경로 $n - 2$개는 변을 함께 쓰지 않는다. $S = 1 + \frac{n - 2}{2} = \frac{n}{2}$이므로 $\operatorname{Reff}(a, b) \le \frac{2}{n}$이다. 주어진 $f$에서 차가 $0$이 아닌 변은 $\{a, b\}$와 $\{a, x\}$, $\{x, b\}$이므로
$$
\operatorname{En}(f) = 1 + (n - 2) \left(\frac{1}{4} + \frac{1}{4}\right) = \frac{n}{2}
$$
이다. 톰슨 원리의 (3)에 의해 $\operatorname{Reff}(a, b) \ge \frac{1}{\operatorname{En}(f)} = \frac{2}{n}$이므로 등호가 성립한다.

**(3)** 꼭짓점을 $0$과 $1$로 된 세 자리로 적고 $a = 000$, $b = 111$이라 하자. 세 경로
$$
\begin{gathered}
000,\ 100,\ 110,\ 111, \\
000,\ 010,\ 011,\ 111, \\
000,\ 001,\ 101,\ 111
\end{gathered}
$$
은 가운데 점이 모두 다르고 걸음 수가 $3$이므로 변을 함께 쓰지 않는다. (1)이 주는 값은 $\left(3 \cdot \frac{1}{3}\right)^{-1} = 1$이다. [[effective-resistance-examples|유효저항의 계산 예]]의 (4)에 의해 참값은 $\frac{5}{6}$이므로 같지 않다. $a$에서 나가는 변이 셋뿐이어서 변을 함께 쓰지 않는 경로는 셋보다 많을 수 없고, 어느 경로나 세 걸음 이상이므로 이 방법으로는 $1$보다 작은 값을 얻지 못한다.
:::

:::exercise[층마다 모두 이은 회로망]
$n$은 자연수이고 $m_0, m_1, \dots, m_n$은 자연수이다. $V$는 $0 \le k \le n$, $1 \le i \le m_k$인 정수의 순서쌍 $(k, i)$ 전체의 집합이고, 첫 성분의 차가 $1$인 두 점 사이의 전도도는 $1$, 나머지 쌍의 전도도는 $0$이다. 첫 성분이 $k$인 점의 집합을 $V_k$라 하고 $A = V_0$, $B = V_n$이라 하자.

1. 다음을 증명하라.
   $$
   \operatorname{Reff}(A, B) = \sum_{k=1}^{n} \frac{1}{m_{k-1}\, m_k}
   $$
2. $n = 4$이고 $m_0, \dots, m_4$가 $1, 2, 3, 2, 1$일 때 값을 구하라. $V_1, V_2, V_3$ 안의 점끼리 아무 전도도로나 더 이어도 값이 바뀌지 않음을 보여라.
3. (2)의 처음 회로망에서 $(1, 1)$과 $(2, 1)$ 사이의 전도도만 $0$으로 바꾸면 유효저항이 $\frac{4}{3}$보다 커짐을 보여라.
:::

:::solution
**(1)** 이웃한 두 층은 모든 쌍이 이어져 있고 층마다 점이 있으므로 회로망은 연결이다. [[cut-bound-for-effective-resistance|절단으로 하는 유효저항의 어림]]을 $\lambda(k, i) = k$와 $r = n - 1$로 쓴다. 이웃한 두 점에서 $\lambda$의 차는 $1$이고, $\lambda = 0$인 점과 $\lambda = n$인 점이 있으므로 가정이 성립한다. $S_k = m_k m_{k+1}$이다($0 \le k \le n - 1$). $1 \le k \le n - 1$이고 $x \in V_k$이면 $c^+(x) = m_{k+1}$, $c^-(x) = m_{k-1}$이므로
$$
\frac{c^+(x)}{S_k} = \frac{1}{m_k} = \frac{c^-(x)}{S_{k-1}}
$$
이다. 같은 항목의 (3)에 의해 (2)의 어림에서 등호가 성립하고, $\operatorname{Reff}(A, B)$는 $S_0, \dots, S_{n-1}$의 역수의 합이다.

**(2)** 값은 $\frac{1}{2} + \frac{1}{6} + \frac{1}{6} + \frac{1}{2} = \frac{4}{3}$이다. 같은 층의 점끼리 전도도를 더해도 이웃한 두 점의 $\lambda$의 차는 $1$ 이하이고, $S_k$와 $c^+(x)$, $c^-(x)$에는 $\lambda$의 값이 다른 이웃만 들어가므로 이 수들은 그대로이다. 따라서 등호의 조건이 여전히 성립하고 유효저항은 $\frac{4}{3}$이다.

**(3)** 처음 회로망을 $(V, \tilde{c})$, 바꾼 회로망을 $(V, c)$라 하고 $s = (1, 1)$, $t = (2, 1)$로 쓴다. $(V, c)$에서 $s$는 $(2, 2)$와, $t$는 $(1, 2)$와 여전히 이웃이므로 $(V, c)$는 연결 회로망이다. $(V, \tilde{c})$에서의 전압을 $\tilde{u}$라 하자. 층 $k$에서 값이
$$
g_k = \frac{3}{4} \sum_{j=k+1}^{4} \frac{1}{m_{j-1}\, m_j}
$$
인 함수는 $g_0 = 1$, $g_4 = 0$이고, 층 $1 \le k \le 3$의 점에서 $\mathrm{L}_{\tilde{c}}$의 값이
$$
\begin{aligned}
&m_{k+1}(g_k - g_{k+1}) - m_{k-1}(g_{k-1} - g_k) \\
&\ = \frac{3}{4} \left( \frac{1}{m_k} - \frac{1}{m_k} \right) = 0
\end{aligned}
$$
이다. 전압은 하나뿐이므로 이 함수가 $\tilde{u}$이고, $\tilde{u}(s) - \tilde{u}(t) = \frac{3}{4} \cdot \frac{1}{6} = \frac{1}{8} \ne 0$이다.

[[rayleigh-monotonicity|레일리의 단조성]]의 (2)에 의해 $(V, c)$의 유효저항은 $\frac{4}{3}$ 이상이다. $(V, c)$의 전압을 $u$라 하고 등호가 성립한다고 하자. 그러면 같은 (2)에 의해 $u(s) = u(t)$이다. 이때 $s$와 $t$ 사이의 항은 $0$이므로 $(V, \tilde{c})$에서 $u$의 에너지는 $(V, c)$에서의 에너지와 같고, 그 값은 두 회로망에 공통인 유효 전도도 $\frac{3}{4}$이다. [[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]의 (3)에 의해 $u = \tilde{u}$이고, $\tilde{u}(s) = \tilde{u}(t)$가 되어 모순이다. 따라서 유효저항은 $\frac{4}{3}$보다 크다.
:::

:::exercise[유효저항으로 누른 제곱의 합]
$(V, c)$는 유한한 연결 회로망이고 $V$는 두 점 이상이다. $f : V \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&\mathcal{S}(f) = \frac{1}{2} \sum_{(x, y) \in V \times V} c(x, y) \\
&\qquad\qquad\qquad \cdot \bigl(f(x) - f(y)\bigr)^2
\end{aligned}
$$
로 쓰고, 서로 다른 두 점 사이의 유효저항 가운데 가장 큰 것을 $M$이라 하자.

1. 서로 다른 모든 $x, y \in V$에서 $\bigl(f(x) - f(y)\bigr)^2 \le \operatorname{Reff}(x, y)\, \mathcal{S}(f)$임을 보여라.
2. $\sum_{x \in V} c_x f(x) = 0$이면
   $$
   \sum_{x \in V} c_x f(x)^2 \le \frac{c_V M}{2}\, \mathcal{S}(f)
   $$
   임을 증명하라.
3. $n \ge 3$이고 실수 $t_1, \dots, t_n$의 합이 $0$이라 하자. $t_{n+1} = t_1$로 두면
   $$
   \sum_{i=1}^{n} t_i^2 \le \frac{n^2}{8} \sum_{i=1}^{n} (t_i - t_{i+1})^2
   $$
   임을 보여라.
:::

:::solution
**(1)** $(V, c)$, $\{x\}$, $\{y\}$는 가정 (F)를 만족하고 $f$는 $\{y\}$에서 상수이다. [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 (1)에서 $L = V$로 두면 $f$의 에너지는 $\mathcal{S}(f)$이다. 전도도가 $0$인 순서쌍의 항은 $0$이기 때문이다. [[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]의 (2)에 의해
$$
\mathcal{S}(f) \ge \bigl(f(x) - f(y)\bigr)^2 \operatorname{Ceff}(x, y)
$$
이고, 양수 $\operatorname{Reff}(x, y)$를 곱하면 구하는 부등식이다.

**(2)** 제곱을 펼치고 $\sum_{x \in V} c_x f(x) = 0$을 쓰면
$$
\begin{aligned}
&\sum_{(x, y) \in V \times V} c_x c_y \bigl(f(x) - f(y)\bigr)^2 \\
&\ = 2 c_V \sum_{x \in V} c_x f(x)^2 \\
&\qquad - 2 \Bigl( \sum_{x \in V} c_x f(x) \Bigr)^2 \\
&\ = 2 c_V \sum_{x \in V} c_x f(x)^2
\end{aligned}
$$
이다. 한편 (1)에 의해 왼쪽의 각 항은 $c_x c_y M\, \mathcal{S}(f)$ 이하이다. $x = y$이면 항이 $0$이고 $M > 0$, $\mathcal{S}(f) \ge 0$이므로 역시 성립한다. 모두 더하면 왼쪽은 $c_V^2 M\, \mathcal{S}(f)$ 이하이다. $2 c_V$로 나누면 구하는 부등식이다.

**(3)** $n$개의 점이 전도도 $1$로 둘러선 회로망에서 $i$번째 점의 값이 $t_i$인 함수를 $f$라 하자. 모든 점에서 $c_x = 2$이므로 $\sum_{x \in V} c_x f(x) = 0$이고 $c_V = 2n$이며, $\mathcal{S}(f)$는 부등식의 오른쪽에 있는 차의 제곱의 합이다. [[effective-resistance-examples|유효저항의 계산 예]]의 (2)에 의해 유효저항은 $1 \le m \le n - 1$인 정수 $m$에 대한 $\frac{m(n - m)}{n}$이고, $m(n - m) = \frac{n^2}{4} - \left(m - \frac{n}{2}\right)^2$이므로 $M \le \frac{n}{4}$이다. (2)에 의해
$$
2 \sum_{i=1}^{n} t_i^2 \le \frac{2n}{2} \cdot \frac{n}{4}\, \mathcal{S}(f) = \frac{n^2}{4}\, \mathcal{S}(f)
$$
이고, $2$로 나누면 된다.
:::

:::exercise[한 변의 전도도를 키울 때 다른 변의 전류]
$t > 0$이고 $V = \{a, x, y, b\}$이며
$$
\begin{gathered}
c(a, x) = c(x, b) = 1, \\
c(a, y) = c(x, y) = 1, \\
c(y, b) = t
\end{gathered}
$$
이고 $c$는 대칭이며 나머지 쌍에서 $0$이다. $\theta$를 $a$에서 $b$로의 단위 전류라 하자.

1. $u_{a,b}$와 $\operatorname{Reff}(a, b)$를 $t$로 써라.
2. $\theta(a, x)$와 $\theta(x, y)$를 $t$로 써라.
3. $t$가 커질 때 $\operatorname{Reff}(a, b)$, $\theta(a, x)$, $|\theta(x, y)|$가 저마다 어떻게 변하는지 말하라. "전도도를 하나 키우면 다른 변의 단위 전류의 크기는 늘 작아진다"는 말이 맞는가?
:::

:::solution
**(1)** $u = u_{a,b}$는 $x$와 $y$에서 조화이므로
$$
\begin{aligned}
3 u(x) &= 1 + u(y), \\
(2 + t)\, u(y) &= 1 + u(x)
\end{aligned}
$$
이다. 풀면
$$
u(x) = \frac{t + 3}{3t + 5}, \qquad u(y) = \frac{4}{3t + 5}
$$
이다. $a$에서 나가는 전류를 더하면
$$
\begin{aligned}
\operatorname{Ceff}(a, b) &= 2 - u(x) - u(y) \\
&= 2 - \frac{t + 7}{3t + 5} = \frac{5t + 3}{3t + 5}
\end{aligned}
$$
이므로 $\operatorname{Reff}(a, b) = \frac{3t + 5}{5t + 3}$이다.

**(2)** [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 (5)에 의해 단위 전류는 전압이 정하는 전류의 $\operatorname{Reff}(a, b)$배이다. 따라서
$$
\begin{aligned}
\theta(a, x) &= \frac{3t + 5}{5t + 3} \cdot \frac{2t + 2}{3t + 5} = \frac{2t + 2}{5t + 3}, \\
\theta(x, y) &= \frac{3t + 5}{5t + 3} \cdot \frac{t - 1}{3t + 5} = \frac{t - 1}{5t + 3}
\end{aligned}
$$
이다.

**(3)** 식을 고쳐 쓰면
$$
\begin{aligned}
\operatorname{Reff}(a, b) &= \frac{3}{5} + \frac{16}{5(5t + 3)}, \\
\theta(a, x) &= \frac{2}{5} + \frac{4}{5(5t + 3)}, \\
\theta(x, y) &= \frac{1}{5} - \frac{8}{5(5t + 3)}
\end{aligned}
$$
이다. $t$가 커지면 $\operatorname{Reff}(a, b)$는 작아지고([[rayleigh-monotonicity|레일리의 단조성]]의 (2)와 맞다) $\theta(a, x)$도 작아진다. $\theta(x, y)$는 커지는데, $0 < t < 1$에서 음수, $t = 1$에서 $0$, $t > 1$에서 양수이다. 곧 $x$와 $y$ 사이의 전류는 $t < 1$일 때 $y$에서 $x$로, $t > 1$일 때 $x$에서 $y$로 흐른다. 그 크기 $|\theta(x, y)|$는 $0 < t \le 1$에서 작아져 $0$이 되었다가 $t \ge 1$에서 다시 커진다. 따라서 그 말은 맞지 않다. 단조성은 유효저항에 대한 것이고, 변마다의 전류에 대한 것이 아니다.
:::
