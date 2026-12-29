---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[벡터 세 개로 읽는 낱말의 길이]
$n = 3$, $m(1, 2) = 4$, $m(2, 3) = 3$, $m(1, 3) = 2$인 콕세터 행렬의 콕세터 계 $(W; s_1, s_2, s_3)$을 생각하자. $v = x_1\alpha_1 + x_2\alpha_2 + x_3\alpha_3$을 $(x_1, x_2, x_3)$으로 쓴다.

1. $s_1$, $s_2$, $s_3$이 $(x_1, x_2, x_3)$을 어디로 보내는지 구하라.
2. $w = s_1 s_2 s_3 s_2$일 때 $\operatorname{wl}(w) = 4$임을 보이고, $w\alpha_1$, $w\alpha_2$, $w\alpha_3$과 $\operatorname{wl}(ws_1)$, $\operatorname{wl}(ws_2)$, $\operatorname{wl}(ws_3)$을 구하라. $ws_3$을 글자 세 개의 곱으로 써라.
3. $\beta = s_1 s_2\alpha_3$을 구하고, $s_\beta$를 생성원의 곱으로 쓰고, $s_\beta\alpha_2$를 구하라.
:::

:::solution
**1.** $B(\alpha_1, \alpha_2) = -\sqrt{2}/2$, $B(\alpha_2, \alpha_3) = -1/2$, $B(\alpha_1, \alpha_3) = 0$이다. [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 $\sigma_i(v) = v - 2B(\alpha_i, v)\alpha_i$는 $i$번째 좌표만 바꾼다. 새 좌표는
$$
\begin{aligned}
s_1 &:\ x_1 \to -x_1 + \sqrt{2}\,x_2, \\
s_2 &:\ x_2 \to -x_2 + \sqrt{2}\,x_1 + x_3, \\
s_3 &:\ x_3 \to -x_3 + x_2
\end{aligned}
$$
이다.

**2.** 글자를 앞에서부터 하나씩 붙이며 [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (2)를 쓴다. 1로 계산하면
$$
\begin{aligned}
s_1\alpha_2 &= (\sqrt{2}, 1, 0), \\
s_1 s_2\alpha_3 &= s_1(0, 1, 1) = (\sqrt{2}, 1, 1), \\
s_1 s_2 s_3\alpha_2 &= s_1 s_2(0, 1, 1) \\
&= s_1(0, 0, 1) = (0, 0, 1)
\end{aligned}
$$
로 계수가 모두 $0$ 이상이다. 그러므로 $s_1$, $s_1 s_2$, $s_1 s_2 s_3$, $w$의 길이는 차례로 $1, 2, 3, 4$이다.

오른쪽 글자부터 적용하면
$$
\begin{aligned}
\alpha_1 &\to (1, \sqrt{2}, 0) \to (1, \sqrt{2}, \sqrt{2}) \\
&\to (1, \sqrt{2}, \sqrt{2}) \to (1, \sqrt{2}, \sqrt{2}), \\
\alpha_2 &\to (0, -1, 0) \to (0, -1, -1) \\
&\to (0, 0, -1) \to (0, 0, -1), \\
\alpha_3 &\to (0, 1, 1) \to (0, 1, 0) \\
&\to (0, -1, 0) \to (-\sqrt{2}, -1, 0)
\end{aligned}
$$
이다. 따라서 $w\alpha_1 = \alpha_1 + \sqrt{2}\,\alpha_2 + \sqrt{2}\,\alpha_3$, $w\alpha_2 = -\alpha_3$, $w\alpha_3 = -\sqrt{2}\,\alpha_1 - \alpha_2$이고, 같은 (2)에 의해 $\operatorname{wl}(ws_1) = 5$, $\operatorname{wl}(ws_2) = 3$, $\operatorname{wl}(ws_3) = 3$이다.

$m(2, 3) = 3$이므로 $s_2 s_3 s_2 = s_3 s_2 s_3$이고([[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (4)), $ws_3 = s_1(s_2 s_3 s_2)s_3 = s_1 s_3 s_2 s_3 s_3 = s_1 s_3 s_2$이다.

**3.** 위에서 $\beta = \sqrt{2}\,\alpha_1 + \alpha_2 + \alpha_3$이다. [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 (5)에 의해 $s_\beta = (s_1 s_2)s_3(s_1 s_2)^{-1} = s_1 s_2 s_3 s_2 s_1$이다. 또
$$
\begin{aligned}
B(\beta, \alpha_2) &= \sqrt{2} \cdot \Bigl(-\frac{\sqrt{2}}{2}\Bigr) + 1 - \frac{1}{2} \\
&= -\frac{1}{2}
\end{aligned}
$$
이므로 $s_\beta\alpha_2 = \alpha_2 + \beta = \sqrt{2}\,\alpha_1 + 2\alpha_2 + \alpha_3$이다.
:::

:::exercise[주어진 성분을 나누는 행렬로 가는 준동형]
$M$과 $M'$이 크기가 $n$인 콕세터 행렬이고 그 성분을 $m(i, j)$, $m'(i, j)$라 하자. $(W; s_1, \dots, s_n)$과 $(W'; s'_1, \dots, s'_n)$은 각각의 콕세터 계이다.

1. $i < j$이고 $m(i, j)$가 유한한 모든 $i$, $j$에서 $m'(i, j)$가 유한하고 $m(i, j)$를 나눈다고 하자. $s_i$를 $s'_i$로 보내는 전사 준동형 $W \to W'$이 있음을 보여라.
2. 거꾸로 $s_i$를 $s'_i$로 보내는 준동형 $W \to W'$이 있으면 1의 조건이 성립함을 보여라.
3. $n = 3$이고 $m(1, 2) = 12$, $m(2, 3) = 9$, $m(1, 3) = 8$이면 $W$가 무한군임을 보여라.
4. $n = 3$이고 $m(1, 2)$, $m(2, 3)$, $m(1, 3)$이 모두 $3$의 배수이거나 $\infty$이면 $W$가 무한군임을 보여라.
:::

:::solution
**1.** $s_i'^2 = 1$이다. $i < j$이고 $m(i, j)$가 유한하면 $(s'_i s'_j)^{m'(i,j)} = 1$이고 $m(i, j)$는 $m'(i, j)$의 배수이므로 $(s'_i s'_j)^{m(i,j)} = 1$이다. 곧 $s'_1, \dots, s'_n$은 $M$의 관계를 지킨다. [[coxeter-system|콕세터 계]]의 (2)에 의해 $f(s_i) = s'_i$인 준동형 $f : W \to W'$이 있다. $f$의 상은 부분군이고 $W'$을 생성하는 $s'_1, \dots, s'_n$을 모두 원소로 가지므로 $f$는 전사이다.

**2.** 그런 준동형이 있으면 콕세터 계의 (2)에 의해 $s'_1, \dots, s'_n$은 $M$의 관계를 지킨다. $i < j$이고 $m(i, j)$가 유한하면 $(s'_i s'_j)^{m(i,j)} = 1$이므로 $s'_i s'_j$의 위수는 유한하고 $m(i, j)$를 나눈다([[order-of-an-element|원소의 위수]]의 (2)). [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (5)에 의해 이 위수가 $m'(i, j)$이고, $m'(i, j)$는 유한하다.

**3.** $m'(1, 2) = 6$, $m'(2, 3) = 3$, $m'(1, 3) = 2$로 두자. $6 \mid 12$, $3 \mid 9$, $2 \mid 8$이므로 1에 의해 전사 준동형 $W \to W'$이 있다. [[infinite-coxeter-group-examples|무한한 콕세터 군의 예]]의 (3)에 의해 $W'$은 무한군이다. $W$가 유한군이면 그 상 $W'$도 유한군이어야 하므로 $W$는 무한군이다.

**4.** $m'(1, 2) = m'(2, 3) = m'(1, 3) = 3$으로 두자. $m(i, j)$가 유한하면 $3$의 배수이므로 1의 조건이 성립한다. 무한한 콕세터 군의 예의 (3)에 의해 $W'$은 무한군이고, 3과 같은 까닭으로 $W$도 무한군이다.
:::

:::exercise[홀수인 성분으로 이어진 번호]
$(W; s_1, \dots, s_n)$이 크기가 $n \ge 1$인 콕세터 행렬 $M$의 콕세터 계라 하자. $i, j \in \{1, \dots, n\}$에 대하여, $k_0 = i$, $k_r = j$이고 $1 \le p \le r$인 모든 $p$에서 $m(k_{p-1}, k_p)$가 $3$ 이상인 홀수인 열 $k_0, \dots, k_r$($r \ge 0$)이 있으면 $i \approx j$로 쓴다. $\approx$는 동치관계이다. 그 동치류의 개수를 $c$라 하자.

1. $i \approx j$이면 $s_i$와 $s_j$는 $W$에서 켤레임을 보여라.
2. $W$에서 $\{1, -1\}$로 가는 준동형은 정확히 $2^c$개임을 보여라.
3. $s_i$와 $s_j$가 $W$에서 켤레이면 $i \approx j$임을 보여라.
4. $n = 4$, $m(1, 2) = 3$, $m(2, 3) = 6$, $m(3, 4) = 5$이고 나머지 서로 다른 두 번호에서는 $m(i, j) = 2$일 때, 서로 켤레인 표준 생성원의 쌍을 모두 구하라.
:::

:::solution
**1.** $m(i, j)$가 $3$ 이상인 홀수이면 [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]의 (4)에 의해 $ws_iw^{-1} = s_j$인 $w$가 있다. 켤레라는 관계는 동치관계이므로([[conjugacy-class|켤레류]]의 (1)) 열 $k_0, \dots, k_r$을 따라가면 $s_i$와 $s_j$도 켤레이다.

**2.** 준동형 $\chi : W \to \{1, -1\}$은 값 $g_i = \chi(s_i)$로 정해지고, [[coxeter-system|콕세터 계]]의 (2)에 의해 $g_1, \dots, g_n \in \{1, -1\}$이 어떤 준동형에서 나오는 것은 정확히 $M$의 관계를 지킬 때이다. $g_i^2 = 1$은 늘 성립한다. $i < j$이고 $m(i, j)$가 유한할 때 $(g_i g_j)^{m(i,j)} = 1$이 깨지는 것은 정확히 $g_i \ne g_j$이고 $m(i, j)$가 홀수일 때이다. 따라서 관계를 지키는 것은 정확히, $m(i, j)$가 $3$ 이상인 홀수일 때마다 $g_i = g_j$일 때이고, 이것은 정확히 $i \approx j$이면 $g_i = g_j$라는 것이다. 동치류마다 값을 $1$이나 $-1$로 마음대로 고르면 되므로 $2^c$개이다.

**3.** $i \approx j$가 아니라고 하자. $i$의 동치류의 원소 $k$에서는 $g_k = -1$, 나머지 $k$에서는 $g_k = 1$로 두면 2에 의해 $\chi(s_k) = g_k$인 준동형 $\chi$가 있다. $\{1, -1\}$은 아벨군이므로 모든 $w \in W$에서
$$
\begin{aligned}
\chi(ws_iw^{-1}) &= \chi(w)\chi(s_i)\chi(w)^{-1} \\
&= \chi(s_i) = -1
\end{aligned}
$$
이다. $\chi(s_j) = 1$이므로 $s_j$는 $s_i$와 켤레가 아니다.

**4.** 홀수인 성분은 $m(1, 2) = 3$과 $m(3, 4) = 5$뿐이므로 동치류는 $\{1, 2\}$와 $\{3, 4\}$이다. 1과 3에 의해 켤레인 쌍은 $s_1$과 $s_2$, $s_3$과 $s_4$뿐이다.
:::

:::exercise[고리 모양으로 이어진 생성원]
$n \ge 3$이고 $M$이, $1 \le i \le n - 1$에서 $m(i, i + 1) = 3$, $m(1, n) = 3$이고 나머지 서로 다른 두 번호에서는 $m(i, j) = 2$인 크기가 $n$인 콕세터 행렬이라 하자. $(W; s_1, \dots, s_n)$은 $M$의 콕세터 계이고 $\delta = \alpha_1 + \cdots + \alpha_n$이다.

1. 모든 $v \in V$에서 $B(\delta, v) = 0$임을 보여라.
2. $\delta - \alpha_n = s_1 s_2 \cdots s_{n-2}\alpha_{n-1}$임을 보여라.
3. $W$가 무한군임을 보이고, 위수가 무한한 원소를 하나 생성원의 곱으로 써라. 그 원소를 $k$번 거듭한 것은 $\alpha_n$을 어디로 보내는가?
:::

:::solution
**1.** $B$는 쌍선형이므로 $v = \alpha_i$에서 보면 된다. 번호 $i$에 대하여 $m(i, j) = 3$인 $j$는 정확히 둘이다. $2 \le i \le n - 1$이면 $i - 1$과 $i + 1$, $i = 1$이면 $2$와 $n$, $i = n$이면 $n - 1$과 $1$이고, $n \ge 3$이므로 두 수는 서로 다르다. $B(\alpha_i, \alpha_i) = 1$이고 그 두 $j$에서 $B(\alpha_j, \alpha_i) = -\frac{1}{2}$, 나머지에서 $0$이므로
$$
B(\delta, \alpha_i) = 1 - \frac{1}{2} - \frac{1}{2} = 0
$$
이다.

**2.** $1 \le i \le n - 1$에서 $\gamma_i = \alpha_i + \alpha_{i+1} + \cdots + \alpha_{n-1}$로 두고, $i$를 줄여 가며 $\gamma_i = s_i s_{i+1} \cdots s_{n-2}\alpha_{n-1}$임을 보인다. $i = n - 1$이면 양쪽이 $\alpha_{n-1}$이다(오른쪽에는 생성원이 없다). $i \le n - 2$이고 $i + 1$에서 성립한다고 하자. $i + 2 \le j \le n - 1$이면 $m(i, j) = 2$이므로 $B(\alpha_i, \gamma_{i+1}) = B(\alpha_i, \alpha_{i+1}) = -\frac{1}{2}$이고, $s_i\gamma_{i+1} = \gamma_{i+1} + \alpha_i = \gamma_i$이다. $i = 1$일 때가 구하는 등식이다.

**3.** 2에 의해 $\delta - \alpha_n$은 근이고 $\alpha_n$도 근이다. $\delta \ne 0$이고 1이 성립하므로 [[infinite-coxeter-group-examples|무한한 콕세터 군의 예]]의 (2)를 $\beta = \alpha_n$에 쓸 수 있다. $s_{\delta - \alpha_n}s_n$의 위수는 무한하고 $W$는 무한군이다. [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 (5)에 의해 이 원소는
$$
(s_1 \cdots s_{n-2})\,s_{n-1}\,(s_{n-2} \cdots s_1)\,s_n
$$
이다. 같은 (2)의 식에 $v = \alpha_n$을 넣고 $B(\alpha_n, \alpha_n) = 1$을 쓰면, 이 원소를 $k$번 거듭한 것은 $\alpha_n$을 $\alpha_n - 2k\delta$로 보낸다.
:::

:::exercise[형식의 값이 큰 두 근]
$(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계이고 $\Phi$가 그 근 전체의 집합이라 하자.

1. $\beta, \gamma \in \Phi$이고 $\gamma \ne \beta$, $\gamma \ne -\beta$이며 $|B(\beta, \gamma)| \ge 1$이면 $s_\beta s_\gamma$의 위수가 무한함을 보여라.
2. $n \ge 3$이고 $m(1, 2)$와 $m(2, 3)$이 저마다 $4$ 이상인 정수이거나 $\infty$이면, 나머지 성분이 무엇이든 $W$는 무한군임을 보여라.
3. 2에서 두 성분이 모두 유한할 때 위수가 무한한 원소를 글자 네 개의 곱으로 써라.
:::

:::solution
**1.** [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 (5)에 의해 $s_{-\gamma} = s_\gamma$이므로, 필요하면 $\gamma$를 $-\gamma$로 바꾸어 $c = -B(\beta, \gamma) \ge 1$이라 해도 된다. $\beta \ne 0$이고, $\gamma$가 $\beta$의 실수배이면 같은 항목의 (2)에 의해 $\gamma$는 $\beta$이거나 $-\beta$여야 하므로, $\beta$와 $\gamma$는 일차독립이다.

$p_0 = 0$, $p_1 = 1$, $q \ge 1$이면 $p_{q+1} = 2c\,p_q - p_{q-1}$로 두자. 모든 $q \ge 0$에서 $p_q \ge 0$이고 $p_{q+1} - p_q \ge 1$임을 귀납으로 보인다. $q = 0$이면 $p_0 = 0$, $p_1 - p_0 = 1$이다. $q \ge 1$이고 $q - 1$에서 성립하면 $p_q \ge p_{q-1} + 1 > 0$이고
$$
\begin{aligned}
p_{q+1} - p_q &= (2c - 2)p_q \\
&\quad + (p_q - p_{q-1}) \ge 1
\end{aligned}
$$
이다. 따라서 $p_0 < p_1 < p_2 < \cdots$이다.

$B(\beta, \beta) = B(\gamma, \gamma) = 1$이므로 실수 $x$, $y$에서
$$
\begin{aligned}
s_\beta(x\beta + y\gamma) &= (2cy - x)\beta + y\gamma, \\
s_\gamma(x\beta + y\gamma) &= x\beta + (2cx - y)\gamma
\end{aligned}
$$
이다. 이것으로 $0$ 이상인 모든 정수 $k$에서
$$
(s_\beta s_\gamma)^k\beta = p_{2k+1}\beta + p_{2k}\gamma
$$
임을 귀납으로 본다. $k = 0$이면 $\beta$이다. $k$에서 성립하면 $s_\gamma$는 $\gamma$의 계수를 $2c\,p_{2k+1} - p_{2k} = p_{2k+2}$로 바꾸고, 이어서 $s_\beta$는 $\beta$의 계수를 $2c\,p_{2k+2} - p_{2k+1} = p_{2k+3}$으로 바꾸므로 $k + 1$에서도 성립한다. $k \ge 1$이면 $p_{2k} > 0$이고 $\beta$, $\gamma$가 일차독립이므로 $(s_\beta s_\gamma)^k\beta \ne \beta$이다. 따라서 $(s_\beta s_\gamma)^k = 1$인 자연수 $k$는 없다.

**2.** 두 성분 가운데 하나가 $\infty$이면 [[infinite-coxeter-group-examples|무한한 콕세터 군의 예]]의 (1)에 의해 $W$는 무한군이다. 둘 다 유한하다고 하고 $p = m(1, 2)$, $q = m(2, 3)$으로 쓰자. [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (1)에 의해 $p, q \ge 4$이면 $\cos(\pi/p)$와 $\cos(\pi/q)$는 $\cos(\pi/4) = \frac{\sqrt{2}}{2}$ 이상이고, $B(\alpha_1, \alpha_3) \le 0$이다. 근 $\beta = s_2\alpha_1 = \alpha_1 + 2\cos(\pi/p)\,\alpha_2$에 대하여
$$
\begin{aligned}
B(\beta, \alpha_3) &= B(\alpha_1, \alpha_3) \\
&\quad - 2\cos(\pi/p)\cos(\pi/q) \\
&\le -2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{2}}{2} = -1
\end{aligned}
$$
이다. $\beta$의 $\alpha_1$의 계수는 $1$이므로 $\beta$는 $\alpha_3$도 $-\alpha_3$도 아니다. 1에 의해 $s_\beta s_3$의 위수는 무한하고 $W$는 무한군이다.

**3.** 콕세터 군의 근의 (5)에 의해 $s_\beta = s_2 s_1 s_2$이므로 $s_\beta s_3 = s_2 s_1 s_2 s_3$이다.
:::

:::exercise[각을 두 배로 벌린 표현]
$n = 2$, $m(1, 2) = 5$이고 $(W; s_1, s_2)$가 그 콕세터 계라 하자. $V$ 위의 대칭인 쌍선형 범함수 $B'$을 $B'(\alpha_1, \alpha_1) = B'(\alpha_2, \alpha_2) = 1$, $B'(\alpha_1, \alpha_2) = -\cos(2\pi/5)$로 정하고, $\sigma'_i(v) = v - 2B'(\alpha_i, v)\alpha_i$로 둔다. $\cos(\pi/5)$ 대신 $\cos(2\pi/5)$를 쓴 것만 기하 표현과 다르다.

1. $g = 2\cos(2\pi/5)$이면 $g > 0$이고 $g^2 + g = 1$임을 보여라.
2. $\sigma'(s_i) = \sigma'_i$인 준동형 $\sigma' : W \to GL(V)$가 있고 단사임을 보여라.
3. $\sigma'(s_1 s_2)\alpha_1$을 구하라. [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (2)가 $\sigma'$에서도 성립하는가?
:::

:::solution
**1.** $\theta = 2\pi/5$, $c = \cos\theta$라 하자. $0 < \theta < \pi/2$이므로 $0 < c < 1$이다([[inverse-cosine|아크코사인]]의 (1)). $3\theta = 2\pi - 2\theta$이므로 $\cos 3\theta = \cos 2\theta$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)과 (4)에 의해 $4c^3 - 3c = 2c^2 - 1$이다. 옮겨서 묶으면
$$
(c - 1)(4c^2 + 2c - 1) = 0
$$
이고 $c \ne 1$이므로 $4c^2 + 2c = 1$, 곧 $g^2 + g = 1$이다.

**2.** $\sigma'_i$는 선형이고 $B'(\alpha_i, \alpha_i) = 1$이므로 $\sigma'_i(\alpha_i) = -\alpha_i$, $\sigma'_i \circ \sigma'_i = i_V$이다. $\tau = \sigma'_1\sigma'_2$라 하자. $\sigma'_1(\alpha_2) = \alpha_2 + g\alpha_1$, $\sigma'_2(\alpha_1) = \alpha_1 + g\alpha_2$이고 $g^2 - 1 = -g$이므로
$$
\begin{aligned}
\tau(\alpha_1) &= \sigma'_1(\alpha_1 + g\alpha_2) \\
&= (g^2 - 1)\alpha_1 + g\alpha_2 \\
&= -g\alpha_1 + g\alpha_2, \\
\tau(\alpha_2) &= \sigma'_1(-\alpha_2) = -g\alpha_1 - \alpha_2
\end{aligned}
$$
이다. $\alpha_1, \alpha_2$에 관한 $\tau$의 행렬은
$$
T = \begin{pmatrix} -g & -g \\ g & -1 \end{pmatrix}
$$
이고, 대각성분의 합은 $-(1 + g)$, 행렬식은 $g + g^2 = 1$이다. $a = 1 + g$로 두면 [[cayley-hamilton-theorem|케일리-해밀턴 정리]]의 (1)에 의해 $T^2 = -aT - I$이다. $a^2 = 1 + 2g + g^2 = 2 + g = a + 1$을 쓰면
$$
\begin{aligned}
T^3 &= -aT^2 - T = (a^2 - 1)T + aI \\
&= aT + aI, \\
T^4 &= aT^2 + aT \\
&= -(a^2 - a)T - aI \\
&= -T - aI, \\
T^5 &= -T^2 - aT = I
\end{aligned}
$$
이다. 곧 $(\sigma'_1\sigma'_2)^5 = i_V$이고 $\sigma'_1$, $\sigma'_2$는 관계를 지킨다. [[coxeter-system|콕세터 계]]의 (2)에 의해 $\sigma'$이 있다.

단사임을 보이자. $\sigma'_1$, $\sigma'_2$의 행렬식은 모두 $-1$이다(예를 들어 $\sigma'_1$의 행렬은 $\begin{pmatrix} -1 & g \\ 0 & 1 \end{pmatrix}$이다). [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 생성원 홀수 개의 곱의 상은 행렬식이 $-1$이므로 $i_V$가 아니다. $s_i^2 = 1$이므로 생성원 짝수 개의 곱은 이웃한 두 개씩 묶어 $s_1 s_2$와 $s_2 s_1 = (s_1 s_2)^{-1}$과 $1$의 곱으로 볼 수 있고, 따라서 $(s_1 s_2)^k$ 꼴이다. $\sigma'((s_1 s_2)^k) = i_V$이면 $\tau^k = i_V$이다. $\tau^5 = i_V$이고 $\tau \ne i_V$이므로 $\tau$의 위수는 $1$이 아닌 $5$의 약수, 곧 $5$이고 $5 \mid k$이다([[order-of-an-element|원소의 위수]]의 (2)). 그러면 $(s_1 s_2)^k = 1$이다. $\sigma'$의 핵은 $\{1\}$이고, $\sigma'$은 단사이다.

**3.** 위에서 $\sigma'(s_1 s_2)\alpha_1 = -g\alpha_1 + g\alpha_2$이다. $g > 0$이므로 계수의 부호가 섞인다. 그러므로 (2)는 $\sigma'$에서 성립하지 않는다. 두 생성원의 곱의 위수만 맞고 표현이 충실하더라도 길이를 부호로 읽을 수 있는 것은 아니다. 각 $\pi - 2\pi/5$를 이루는 두 벡터 사이에 다른 거울이 끼어 있기 때문이다.
:::
