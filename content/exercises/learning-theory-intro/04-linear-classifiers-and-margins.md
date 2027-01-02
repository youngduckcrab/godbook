---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[세 점의 최대 마진]
평면 $\mathbb{R}^2$의 라벨이 붙은 점의 목록 $((2, 0), 1)$, $((0, -1), -1)$, $((3, 1), 1)$을 생각하자. $z_i = y_ix_i$로 둔다.

1. $z_1$, $z_2$, $z_3$의 볼록 껍질에서 원점에 가장 가까운 점 $p$를 구하고, $w_*$와 가장 큰 마진을 구하라.
2. $C \ge \tfrac14$일 때 부드러운 마진의 서포트 벡터 기계의 최소점이 $w_C = (\tfrac12, \min\{C, 1\})$임을 보여라.
3. $w_C = w_*$가 되는 $C \ge \tfrac14$의 범위를 [[soft-margin-support-vector-machine|부드러운 마진의 서포트 벡터 기계]]의 (5)의 조건과 견주어라.
:::

:::solution
**1.** $z_1 = (2, 0)$, $z_2 = (0, 1)$, $z_3 = (3, 1)$이다. $z_1$과 $z_2$를 잇는 선분의 점 $(2t, 1 - t)$의 노름의 제곱 $4t^2 + (1 - t)^2$은 $t = \tfrac15$에서 가장 작으므로
$$
\begin{aligned}
p &= \tfrac15z_1 + \tfrac45z_2 = \Bigl(\frac25, \frac45\Bigr), \\
\lVert p \rVert^2 &= \frac45
\end{aligned}
$$
를 후보로 삼는다. $\langle p, z_1 \rangle = \tfrac45$, $\langle p, z_2 \rangle = \tfrac45$, $\langle p, z_3 \rangle = 2$가 모두 $\tfrac45$ 이상이므로 [[margin-and-distance-to-convex-hull|마진과 볼록 껍질까지의 거리]]의 (1)에 의해 $p$가 볼록 껍질 전체에서 원점에 가장 가까운 점이다. 같은 항목의 (4)에 의해
$$
w_* = \frac{p}{\lVert p \rVert^2} = \Bigl(\frac12, 1\Bigr)
$$
이고 가장 큰 마진은 $\lVert p \rVert = \tfrac{2}{\sqrt5}$이다.

**2.** $c = \min\{C, 1\}$이라 하고 $\alpha = (\tfrac14, c, 0)$으로 두자. $C \ge \tfrac14$이므로 세 성분은 모두 $0$ 이상 $C$ 이하이고
$$
v_\alpha = \tfrac14(2, 0) + c\,(0, 1) = \Bigl(\frac12, c\Bigr)
$$
이다. $\langle v_\alpha, z_1 \rangle = 1$, $\langle v_\alpha, z_2 \rangle = c$, $\langle v_\alpha, z_3 \rangle = \tfrac32 + c$이다. 부드러운 마진의 서포트 벡터 기계의 (3)의 조건을 본다. 첫째 값은 $1$이므로 조건이 없다. 둘째 값은 $1$보다 작을 수 있는데, 그때는 $c = C$이므로 $\alpha_2 = C$이다. 셋째 값은 $1$보다 크고 $\alpha_3 = 0$이다. 따라서 $\alpha$는 쌍대 문제의 최대점이고, 같은 항목의 (2)에 의해 $w_C = v_\alpha$이다.

**3.** $w_C = w_*$인 것은 정확히 $C \ge 1$일 때이다. (5)의 조건은 $C \ge \lVert w_* \rVert^2 = \tfrac54$이다. $1 \le C < \tfrac54$에서도 결론이 성립하므로 (5)의 조건은 충분하지만 필요하지는 않다.
:::

:::exercise[노름을 제한한 두 함수류]
$u = ((1, 0), (0, 1), (1, 1))$이 평면의 점 세 개의 열이고 $B \ge 0$이라 하자. $F$는 $\lVert w \rVert \le B$인 $w \in \mathbb{R}^2$마다 $x$에서의 값이 $\langle w, x \rangle$인 함수를 모은 집합, $F'$은 $|w_1| + |w_2| \le B$인 $w$로 같은 방법으로 만든 집합이다.

1. $\mathfrak{R}_u(F)$를 구하고 [[rademacher-complexity-of-linear-classes|선형함수의 라데마허 복잡도]]의 (1)의 한계와 견주어라.
2. $\mathfrak{R}_u(F')$을 구하고 같은 항목의 (3)의 한계와 견주어라.
3. $\mathfrak{R}_u(F') \le \mathfrak{R}_u(F)$를 계산 없이 설명하라.
:::

:::solution
$\sigma \in \{-1, 1\}^3$에 대하여 $v_\sigma = \sigma_1(1, 0) + \sigma_2(0, 1) + \sigma_3(1, 1) = (\sigma_1 + \sigma_3, \sigma_2 + \sigma_3)$이다. $\sigma_3 = 1$이면 $(\sigma_1, \sigma_2)$가 $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$일 때 $v_\sigma$는 차례로 $(2, 2)$, $(2, 0)$, $(0, 2)$, $(0, 0)$이고, $\sigma_3 = -1$이면 이 네 벡터의 부호를 바꾼 것이 나온다.

**1.** 선형함수의 라데마허 복잡도의 (1)의 등식에 의해
$$
\begin{aligned}
\mathfrak{R}_u(F) &= \frac{B}{3} \cdot \frac{2\sqrt2 + 2 + 2 + 0}{4} \\
&= \frac{B}{3}\Bigl(1 + \frac{\sqrt2}{2}\Bigr) \approx 0.569B
\end{aligned}
$$
이다. 한계는 $\tfrac{B}{3}\sqrt{1 + 1 + 2} = \tfrac{2B}{3} \approx 0.667B$이다.

**2.** $|w_1| + |w_2| \le B$이면 $\langle w, v \rangle \le B\max\{|v_1|, |v_2|\}$이고, 절댓값이 가장 큰 좌표 하나에 $B$나 $-B$를 두면 등호가 된다. 그러므로 상한은 $B\max\{|v_1|, |v_2|\}$이고
$$
\mathfrak{R}_u(F') = \frac{B}{3} \cdot \frac{2 + 2 + 2 + 0}{4} = \frac{B}{2}
$$
이다. 좌표의 절댓값이 모두 $1$ 이하이고 $d = 2$, $n = 3$이므로 (3)의 한계는 $B\sqrt{\tfrac{2\ln 4}{3}} \approx 0.961B$이다.

**3.** $\lVert w \rVert^2 = w_1^2 + w_2^2 \le (|w_1| + |w_2|)^2$이므로 $|w_1| + |w_2| \le B$이면 $\lVert w \rVert \le B$이다. 곧 $F' \subseteq F$이고 [[rademacher-complexity|라데마허 복잡도]]의 (2)에서 부등식이 나온다.
:::

:::exercise[벌의 세기를 키울 때]
$V$가 실수 위의 내적공간이고 $(x_1, y_1), \dots, (x_n, y_n)$이 $V$의 라벨이 붙은 점의 목록이라 하자. $w \in V$에 대하여
$$
S(w) = \sum_{i=1}^{n} \operatorname{hinge}\bigl(y_i\langle w, x_i \rangle\bigr)
$$
라 하고, $C > 0$마다 $w_C$를 [[soft-margin-support-vector-machine|부드러운 마진의 서포트 벡터 기계]]의 최소점이라 하자. $0 < C < C'$이다.

1. $S(w_{C'}) \le S(w_C)$이고 $\lVert w_C \rVert \le \lVert w_{C'} \rVert$임을 보여라.
2. 1의 두 부등식 가운데 하나가 등호로 성립하면 $w_C = w_{C'}$임을 보여라.
3. 목록이 분리 가능하고 $w_*$가 [[maximal-margin-separator|최대 마진 분리]]의 벡터이면, 모든 $C > 0$에서 $\lVert w_C \rVert \le \lVert w_* \rVert$이고 $w_C$가 틀리는 번호의 개수가 $\lVert w_* \rVert^2/(2C)$ 이하임을 보여라.
:::

:::solution
$w = w_C$, $w' = w_{C'}$으로 쓴다. 두 최소점의 뜻에서
$$
\begin{aligned}
&\tfrac12\lVert w \rVert^2 + C\,S(w) \\
&\quad \le \tfrac12\lVert w' \rVert^2 + C\,S(w'), \\
&\tfrac12\lVert w' \rVert^2 + C'S(w') \\
&\quad \le \tfrac12\lVert w \rVert^2 + C'S(w)
\end{aligned}
$$
이다.

**1.** 두 식을 더하고 정리하면 $(C' - C)(S(w') - S(w)) \le 0$이다. $C' - C > 0$이므로 $S(w') \le S(w)$이다. 이것을 첫째 식에 쓰면
$$
\begin{aligned}
&\tfrac12\lVert w \rVert^2 - \tfrac12\lVert w' \rVert^2 \\
&\quad \le C\,(S(w') - S(w)) \le 0
\end{aligned}
$$
이므로 $\lVert w \rVert \le \lVert w' \rVert$이다.

**2.** $S(w') = S(w)$이면 둘째 식에서 $\lVert w' \rVert \le \lVert w \rVert$이고 1과 합쳐 두 노름이 같다. $\lVert w \rVert = \lVert w' \rVert$이면 첫째 식에서 $S(w) \le S(w')$이고 1과 합쳐 $S(w) = S(w')$이다. 어느 쪽이든 노름과 $S$의 값이 모두 같으므로 $w'$도 $C$에 대한 최소점이다. 부드러운 마진의 서포트 벡터 기계의 (2)에 의해 최소점은 하나뿐이므로 $w = w'$이다.

**3.** 모든 $i$에서 $y_i\langle w_*, x_i \rangle \ge 1$이므로 $S(w_*) = 0$이다. 따라서
$$
\tfrac12\lVert w_C \rVert^2 + C\,S(w_C) \le \tfrac12\lVert w_* \rVert^2
$$
이다. 왼쪽의 두 항은 모두 $0$ 이상이므로 $\lVert w_C \rVert \le \lVert w_* \rVert$이고 $S(w_C) \le \lVert w_* \rVert^2/(2C)$이다. [[linear-classifier-and-margin|선형 분류기와 마진]]의 (6)에 의해 $w_C$가 틀리는 번호의 개수는 $S(w_C)$ 이하이다.
:::

:::exercise[여유를 요구하는 퍼셉트론]
$V$가 실수 위의 내적공간이고 $c > 0$이라 하자. 라벨이 붙은 점의 목록 $(x_1, y_1), \dots, (x_T, y_T)$를 차례로 읽으며, $w_1 = 0_V$에서 시작하여 $y_t\langle w_t, x_t \rangle < c$이면 $w_{t+1} = w_t + y_tx_t$, 그 밖에는 $w_{t+1} = w_t$로 정한다. $R \ge 0$은 모든 $t$에서 $\lVert x_t \rVert \le R$인 실수이고, $\lVert u \rVert = 1$인 $u \in V$와 $\gamma > 0$이 있어 모든 $t$에서 $y_t\langle u, x_t \rangle \ge \gamma$라 하자.

1. 벡터를 고치는 횟수 $M$이 $\dfrac{R^2 + 2c}{\gamma^2}$ 이하임을 보여라.
2. 위의 목록이 분리 가능한 짧은 목록을 되풀이해 늘어놓은 것이고, 짧은 목록을 한 번도 고치지 않고 지나간 회가 있었다고 하자. 그 회의 벡터 $w$가 짧은 목록에서 갖는 마진이
   $$
   \operatorname{mar}(w) \ge \frac{c\,\gamma}{R^2 + 2c}
   $$
   를 만족함을 보여라.
3. $c = R^2$으로 두면 2는 무엇을 말하는가? [[perceptron-mistake-bound|퍼셉트론의 실수 한계]]의 (3)이 주는 벡터와 견주어라.
:::

:::solution
**1.** $w$를 $M$번 고친 뒤의 벡터라 하자. 한 번 고칠 때마다 $\langle u, w_{t+1} \rangle = \langle u, w_t \rangle + y_t\langle u, x_t \rangle$이므로 $u$와의 내적이 $\gamma$ 이상 커진다. 따라서 $\langle u, w \rangle \ge M\gamma$이다. 또 고칠 때는 $y_t\langle w_t, x_t \rangle < c$이므로
$$
\begin{aligned}
\lVert w_{t+1} \rVert^2 &= \lVert w_t \rVert^2 + 2y_t\langle w_t, x_t \rangle \\
&\quad + \lVert x_t \rVert^2 \\
&\le \lVert w_t \rVert^2 + 2c + R^2
\end{aligned}
$$
이고 $\lVert w \rVert^2 \le M(R^2 + 2c)$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]과 $\lVert u \rVert = 1$에서
$$
\begin{aligned}
M^2\gamma^2 &\le \langle u, w \rangle^2 \le \lVert w \rVert^2 \\
&\le M(R^2 + 2c)
\end{aligned}
$$
이다. $M \ge 1$이면 $M\gamma^2$으로 나누고, $M = 0$이면 부등식이 그대로 성립한다.

**2.** 그 회에는 벡터가 바뀌지 않았으므로 짧은 목록의 모든 $(x, y)$에서 $y\langle w, x \rangle \ge c > 0$이다. 특히 $w \ne 0_V$이고 $\operatorname{mar}(w) \ge c/\lVert w \rVert$이다. 그때까지 고친 횟수를 $M$이라 하면 1의 계산에서 $\lVert w \rVert^2 \le M(R^2 + 2c)$이고 $M \le (R^2 + 2c)/\gamma^2$이므로
$$
\lVert w \rVert \le \frac{R^2 + 2c}{\gamma}
$$
이다. 이것을 $c/\lVert w \rVert$에 넣으면 주장이 나온다.

**3.** 분리 가능하면 $x_t \ne 0_V$이므로 $R > 0$이고 $c = R^2$으로 둘 수 있다. 그러면 $\operatorname{mar}(w) \ge \tfrac{\gamma}{3}$이다. $u$는 짧은 목록을 마진 $\gamma$로 분리하는 아무 벡터여도 되므로, 이렇게 얻은 벡터의 마진은 가장 큰 마진의 $\tfrac13$ 이상이다. 고치는 횟수의 한계는 $3R^2/\gamma^2$으로 세 배가 된다. 퍼셉트론의 실수 한계의 (3)은 벡터가 목록을 분리한다는 것, 곧 마진이 양수라는 것만 말하고 얼마나 큰지는 말하지 않는다.
:::

:::exercise[점 하나를 더하거나 빼기]
$V$가 실수 위의 내적공간이고, $L$은 라벨이 붙은 점 $n$개의 분리 가능한 목록, $L'$은 $L$에 $(x, y)$를 하나 덧붙인 목록이라 하자. $w_*$는 $L$에 대한 [[maximal-margin-separator|최대 마진 분리]]의 벡터이다.

1. $y\langle w_*, x \rangle \ge 1$이면 $L'$도 분리 가능하고 $L'$에 대한 최대 마진 분리의 벡터가 $w_*$임을 보여라.
2. $y\langle w_*, x \rangle < 1$이면 $L'$이 분리 가능하지 않거나, $L'$의 가장 큰 마진이 $L$의 가장 큰 마진보다 작음을 보여라.
3. $L'$이 분리 가능하고 $w'_*$이 $L'$에 대한 최대 마진 분리의 벡터라 하자. $y\langle w'_*, x \rangle > 1$이면 $w'_* = w_*$임을 보여라.
:::

:::solution
$L$, $L'$의 모든 점 $(x_i, y_i)$에서 $y_i\langle w, x_i \rangle \ge 1$인 $w \in V$ 전체의 집합을 각각 $W$, $W'$이라 하자. $W' \subseteq W$이다. 최대 마진 분리의 (1)에 의해 $w_*$는 $W$에서 노름이 가장 작은 단 하나의 벡터이고, $L'$이 분리 가능하면 $W'$에서도 그런 벡터 $w'_*$이 하나 있다.

**1.** $w_* \in W'$이다. 따라서 $W'$은 공집합이 아니고 $L'$은 분리 가능하다. $W'$의 모든 원소는 $W$에 들어 노름이 $\lVert w_* \rVert$ 이상이므로, $w_*$가 $W'$에서 노름이 가장 작은 벡터이다.

**2.** $L'$이 분리 가능하다고 하자. $w'_* \in W' \subseteq W$이므로 $\lVert w'_* \rVert \ge \lVert w_* \rVert$이다. 두 노름이 같으면 $w'_*$도 $W$에서 노름이 가장 작은 벡터이므로 $w'_* = w_*$인데, $y\langle w_*, x \rangle < 1$이어서 $w_* \notin W'$이므로 모순이다. 따라서 $\lVert w'_* \rVert > \lVert w_* \rVert$이다. 최대 마진 분리의 (3)에 의해 가장 큰 마진은 각각 $\lVert w'_* \rVert^{-1}$과 $\lVert w_* \rVert^{-1}$이므로 앞의 것이 더 작다.

**3.** $w'_* \in W$이므로 $\lVert w_* \rVert \le \lVert w'_* \rVert$이다. $w'_* \ne w_*$라고 가정하면 2에서처럼 $\lVert w_* \rVert < \lVert w'_* \rVert$이다. $0 < t \le 1$에 대하여 $w(t) = (1 - t)w'_* + tw_*$라 하자. $W$는 볼록집합이므로 $w(t) \in W$이고
$$
\begin{aligned}
\lVert w(t) \rVert &\le (1 - t)\lVert w'_* \rVert + t\lVert w_* \rVert \\
&< \lVert w'_* \rVert
\end{aligned}
$$
이다. 한편
$$
\begin{aligned}
&y\langle w(t), x \rangle = y\langle w'_*, x \rangle \\
&\quad - t\bigl(y\langle w'_*, x \rangle - y\langle w_*, x \rangle\bigr)
\end{aligned}
$$
이고 $y\langle w'_*, x \rangle > 1$이므로, $t > 0$을 충분히 작게 잡으면 이 값이 $1$ 이상이다. 그러면 $w(t) \in W'$인데 노름이 $\lVert w'_* \rVert$보다 작으므로 모순이다. 따라서 $w'_* = w_*$이다. 곧 경계에서 멀리 떨어진 점 하나는 목록에서 빼도 답이 달라지지 않는다.
:::

:::exercise[두 선형함수의 작은 쪽]
$U$가 집합, $F$와 $G$가 $U$에서 $\mathbb{R}$로의 함수의 공집합이 아닌 집합, $n$이 자연수, $u \in U^n$이고 $F(u)$와 $G(u)$가 유계라 하자. $f \in F$와 $g \in G$마다 $v$에서의 값이 $\min\{f(v), g(v)\}$인 함수를 모은 집합을 $M$이라 하자.

1. $\mathfrak{R}_u(M) \le \mathfrak{R}_u(F) + \mathfrak{R}_u(G)$임을 보여라.
2. $V$가 실수 위의 내적공간, $R > 0$, $\mu$가 $V \times \{1, -1\}$ 위의 자료분포이고 그 표본공간의 모든 $(x, y)$에서 $\lVert x \rVert \le R$이라 하자. $\lVert w \rVert \le 1$, $\lVert w' \rVert \le 1$인 $w, w' \in V$에 대하여 $f_{w, w'}(x) = \min\{\langle w, x \rangle, \langle w', x \rangle\}$으로 두고, $\langle w, x \rangle$와 $\langle w', x \rangle$가 모두 양수이면 $1$, 아니면 $-1$을 내놓는 분류기를 $h_{w, w'}$이라 하자. $\gamma > 0$이고 $0 < \delta < 1$이면, 확률 $1 - \delta$ 이상으로 이런 모든 $w$, $w'$에서
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h_{w, w'}) \\
   &\quad \le \operatorname{err}_s^\gamma(f_{w, w'}) + \frac{4R}{\gamma\sqrt{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**1.** $A = F(u)$, $B = G(u)$라 하자. 실수 $a$, $b$에서 $\min\{a, b\} = \tfrac12(a + b) - \tfrac12|a - b|$이므로, $M(u)$의 벡터의 $i$번째 성분은 어떤 $a \in A$와 $b \in B$에 대하여
$$
\tfrac12(a_i + b_i) - \tfrac12|a_i - b_i|
$$
이다. $M(u)$는 유계이다. $a \in A$, $b \in B$에 대한 $a + b$ 전체의 집합을 $P$, $a - b$ 전체의 집합을 $Q$, $Q$의 벡터의 성분마다 절댓값을 씌운 것 전체의 집합을 $|Q|$라 하자. $\sigma \in \{-1, 1\}^n$이면
$$
\begin{aligned}
\sup_{m \in M(u)} \langle \sigma, m \rangle &\le \tfrac12\sup_{c \in P} \langle \sigma, c \rangle \\
&\quad + \tfrac12\sup_{q \in |Q|} \langle -\sigma, q \rangle
\end{aligned}
$$
이다. $n$으로 나누고 $\sigma$에 대하여 평균하자. $\sigma$가 모든 부호열을 한 번씩 지나면 $-\sigma$도 그러하므로
$$
\mathfrak{R}_u(M) \le \tfrac12\mathfrak{R}(P) + \tfrac12\mathfrak{R}(|Q|)
$$
이다. 절댓값 함수는 $1$을 립시츠 상수로 가지므로 [[rademacher-contraction-inequality|라데마허 복잡도의 수축 부등식]]의 (1)에 의해 $\mathfrak{R}(|Q|) \le \mathfrak{R}(Q)$이다. 또 $\langle \sigma, a \pm b \rangle = \langle \sigma, a \rangle \pm \langle \sigma, b \rangle$의 상한은 두 항의 상한의 합 이하이므로 $\mathfrak{R}(P) \le \mathfrak{R}(A) + \mathfrak{R}(B)$이고, [[rademacher-complexity|라데마허 복잡도]]의 (3)에서 $\mathfrak{R}(\{-b : b \in B\}) = \mathfrak{R}(B)$이므로 $\mathfrak{R}(Q) \le \mathfrak{R}(A) + \mathfrak{R}(B)$이다. 이들을 넣으면 주장이 나온다.

**2.** 이런 $f_{w, w'}$ 전체의 집합을 $M$이라 하자. 표본공간의 모든 $(x, y)$에서 $|\langle w, x \rangle| \le R$이고 $|\langle w', x \rangle| \le R$이므로 $|f_{w, w'}(x)| \le R$이다. 1에서 $F$와 $G$를 모두 $\lVert w \rVert \le 1$인 $w$가 정하는 선형함수의 집합으로 두고 [[rademacher-complexity-of-linear-classes|선형함수의 라데마허 복잡도]]의 (1)을 쓰면, $\mu$의 표본공간에서 뽑은 모든 표본에서 $\mathfrak{R}_s(M) \le 2R/\sqrt{n}$이다. 평균하면 $\mathfrak{R}_{\mu, n}(M) \le 2R/\sqrt{n}$이다.

$h_{w, w'}(x) = 1$인 것은 정확히 $f_{w, w'}(x) > 0$일 때이다. 따라서 $h_{w, w'}(x) \ne y$이면 $y = 1$일 때 $f_{w, w'}(x) \le 0$, $y = -1$일 때 $f_{w, w'}(x) > 0$이고, 어느 쪽이든 $y f_{w, w'}(x) \le 0$이다. 곧
$$
\operatorname{risk}_\mu(h_{w, w'}) \le P_\mu\bigl(y f_{w, w'}(x) \le 0\bigr)
$$
이다. 함수류 $M$에 [[margin-generalization-bound|마진 한계]]의 (1)을 쓰면 $\tfrac{2}{\gamma} \cdot \tfrac{2R}{\sqrt{n}} = \tfrac{4R}{\gamma\sqrt{n}}$이 나와 주장을 얻는다. 내적공간의 차원은 한계에 나오지 않는다.
:::

:::exercise[분리 가능한데도 틀리는 최소점]
평면의 목록 $((2, 0), 1)$, $((2, 0), 1)$, $((1, -1), -1)$을 생각하자. 첫째와 둘째는 같은 점이다.

1. 목록이 분리 가능함을 보이고 [[maximal-margin-separator|최대 마진 분리]]의 벡터 $w_*$를 구하라.
2. $0 < C \le \tfrac16$이면 부드러운 마진의 서포트 벡터 기계의 최소점이 $w_C = (3C, C)$이고, $w_C$가 셋째 점에서 틀림을 보여라.
3. $w_C$가 셋째 점에서 틀리는 $C$의 범위와 $w_C = w_*$인 $C$의 범위를 구하라.
:::

:::solution
$z_1 = z_2 = (2, 0)$이고 $z_3 = -(1, -1) = (-1, 1)$이다.

**1.** $p = \tfrac15z_1 + \tfrac15z_2 + \tfrac35z_3 = (\tfrac15, \tfrac35)$이라 하자. $\lVert p \rVert^2 = \tfrac{10}{25} = \tfrac25$이고
$$
\begin{aligned}
\langle p, z_1 \rangle &= \langle p, z_2 \rangle = \tfrac25, \\
\langle p, z_3 \rangle &= -\tfrac15 + \tfrac35 = \tfrac25
\end{aligned}
$$
이다. [[margin-and-distance-to-convex-hull|마진과 볼록 껍질까지의 거리]]의 (1)에 의해 $p$는 볼록 껍질에서 원점에 가장 가까운 점이고, $p \ne 0$이므로 (3)에 의해 목록은 분리 가능하다. (4)에 의해 $w_* = \lVert p \rVert^{-2}p = (\tfrac12, \tfrac32)$이다.

**2.** $\alpha = (C, C, C)$로 두면 $v_\alpha = C(2 + 2 - 1, 1) = (3C, C)$이다. $\langle v_\alpha, z_1 \rangle = \langle v_\alpha, z_2 \rangle = 6C \le 1$이고 $\langle v_\alpha, z_3 \rangle = -2C < 1$이다. $1$보다 큰 값이 없고 모든 $\alpha_i$가 $C$이므로 [[soft-margin-support-vector-machine|부드러운 마진의 서포트 벡터 기계]]의 (3)의 조건이 성립한다. 따라서 같은 항목의 (2)에 의해 $w_C = (3C, C)$이고, $\langle w_C, z_3 \rangle = -2C \le 0$이므로 $w_C$는 셋째 점에서 틀린다.

**3.** $\tfrac16 < C \le \tfrac32$이면 $\alpha = (\tfrac{1 + 2C}{8}, \tfrac{1 + 2C}{8}, C)$로 둔다. $C \ge \tfrac16$이면 $1 + 2C \le 8C$이므로 $\alpha_1 = \alpha_2 \le C$이다. 이때
$$
v_\alpha = \Bigl(\frac{1 + 2C}{2} - C,\ C\Bigr) = \Bigl(\frac12, C\Bigr)
$$
이고 $z_1$, $z_2$와의 내적은 $1$, $z_3$과의 내적은 $C - \tfrac12 \le 1$이며 $\alpha_3 = C$이다. (3)의 조건이 성립하므로 $w_C = (\tfrac12, C)$이다. $C > \tfrac32$이면 $\alpha = (\tfrac12, \tfrac12, \tfrac32)$로 둔다. $v_\alpha = (\tfrac12, \tfrac32) = w_*$이고 세 내적이 모두 $1$이므로 $w_C = w_*$이다.

셋째 점에서 틀리는 것은 $\langle w_C, z_3 \rangle \le 0$일 때이다. $C \le \tfrac16$이면 늘 틀리고, $\tfrac16 < C \le \tfrac32$이면 $C - \tfrac12 \le 0$일 때 틀리며, $C > \tfrac32$이면 틀리지 않는다. 따라서 틀리는 범위는 $0 < C \le \tfrac12$이다. $w_C = w_*$인 것은 정확히 $C \ge \tfrac32$일 때이다. 부드러운 마진의 서포트 벡터 기계의 (5)에서 $C$가 작지 않다는 가정을 빼면, 분리 가능한 목록에서도 $w_C$가 $w_*$와 다를 뿐 아니라 목록을 분리하지 못할 수 있다.
:::
