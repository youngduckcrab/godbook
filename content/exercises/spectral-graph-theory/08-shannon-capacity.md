---
written_by: Claude
status: reviewed
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "Example 5.1, p.29"
added: 2026-12-23
---

:::exercise[이웃한 입력이 섞이는 채널]
입력이 $1, \dots, 6$이고 출력이 $r, s, t, u$인 채널에서 입력마다 나올 수 있는(확률이 양수인) 출력이 다음과 같다.

| 입력 | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| 출력 | $r$ | $r, s$ | $s$ | $s, t$ | $t, u$ | $u$ |

1. 혼동 그래프 $G$의 변을 모두 적고 $\Theta(G)$를 구하라.
2. 이 채널을 $10$번 쓸 때 평균 오류 확률이 $0$인 채널 부호로 보낼 수 있는 메시지의 개수의 최댓값을 구하라.
3. 받는 쪽이 $r$과 $u$를 구별하지 못해 둘을 한 출력으로 보면 (1)과 (2)의 답은 어떻게 바뀌는가?
:::

:::solution
**(1)** 출력 $r$을 함께 갖는 것은 $1, 2$, $s$는 $2, 3, 4$, $t$는 $4, 5$, $u$는 $5, 6$이다. 변은
$$
\begin{gathered}
\{1, 2\},\ \{2, 3\},\ \{2, 4\}, \\
\{3, 4\},\ \{4, 5\},\ \{5, 6\}
\end{gathered}
$$
이다. $\{1, 3, 6\}$은 안정집합이므로 $\alpha(G) \ge 3$이다. $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$은 저마다 $G$에서 서로 인접한 두 점이므로, 세 집합에 세 색을 하나씩 주면 $\overline{G}$의 올바른 $3$-색칠이다. 따라서 $\chi(\overline{G}) \le 3$이고, [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (1)에 의해 $\alpha(G) = \Theta(G) = \chi(\overline{G}) = 3$이다.

**(2)** 그래프의 섀넌 용량의 (7)의 (i)과 (ii)에 의해 최댓값은 $\alpha(G^{\boxtimes 10})$이다. [[strong-product-of-graphs|그래프의 강한 곱]]의 (3)의 (ii)에 의해 $3^{10}$ 이상이고, 그래프의 섀넌 용량의 (2)에 의해 $3^{10}$ 이하이다. 답은 $3^{10} = 59049$이다.

**(3)** 합친 출력을 함께 갖는 입력은 $1, 2, 5, 6$이다. 혼동 그래프 $G'$에서는 이 넷이 서로 인접하고, 거기에 $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$, $\{4, 5\}$가 더해진다. $\{1, 3\}$은 안정집합이고, $\{1, 2, 5, 6\}$과 $\{3, 4\}$는 저마다 서로 인접한 점들의 집합이므로 $\chi(\overline{G'}) \le 2$이다. 따라서 $\Theta(G') = 2$이고, 메시지는 $2^{10} = 1024$개까지 보낼 수 있다.
:::

:::exercise[5-사이클에 변 하나를 더하거나 빼기]
$C$를 꼭짓점 $5$개인 사이클 그래프라 하자.

1. $C$에 변 $\{1, 3\}$을 더한 그래프의 섀넌 용량과 로바스 수를 구하라.
2. $C$에서 변 $\{5, 1\}$을 뺀 그래프의 섀넌 용량과 로바스 수를 구하라.
3. 두 답과 $\Theta(C)$를 크기순으로 늘어놓고, 그 순서를 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (5)로 설명하라.
:::

:::solution
[[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (4)에 의해, $\alpha$와 여그래프의 채색수가 같으면 섀넌 용량과 로바스 수도 그 수이다. 여그래프의 올바른 $m$-색칠은 꼭짓점들을 저마다 서로 인접한 점들로 된 $m$개의 조각으로 나누면 얻는다.

**(1)** $\{2, 4\}$는 안정집합이다. $\{1, 2, 3\}$의 점들은 서로 인접하고 $\{4, 5\}$도 그렇다. 그러므로 $\alpha$와 여그래프의 채색수가 모두 $2$이고 두 값은 $2$이다.

**(2)** 남은 그래프는 $1, 2, 3, 4, 5$를 차례로 이은 경로 그래프이다. $\{1, 3, 5\}$는 안정집합이고, $\{1, 2\}$, $\{3, 4\}$, $\{5\}$가 서로 인접한 점들로 된 세 조각이다. 두 값은 $3$이다.

**(3)** [[shannon-capacity-examples|섀넌 용량의 예와 5-사이클]]의 (2)에 의해 $\Theta(C) = \sqrt{5}$이므로 $2 < \sqrt{5} < 3$이다. $C$는 (1)의 그래프의 생성 부분그래프이고 (2)의 그래프는 $C$의 생성 부분그래프이므로, 그래프의 섀넌 용량의 (5)에 의해 변을 더할수록 섀넌 용량은 커지지 않는다. 여기서는 두 번 모두 실제로 작아진다.
:::

:::exercise[모든 꼭짓점과 이어진 점을 더하기]
$G = (V, E)$가 그래프이고 $w \notin V$라 하자. $G$에 꼭짓점 $w$를 더하고 $w$를 $V$의 모든 점과 이은 그래프를 $G_1$이라 하자.

1. $G$에서 $G_1$으로, 또 $G_1$에서 $G$로 비인접을 지키는 함수를 찾아라.
2. 모든 자연수 $k$에서 $\alpha(G_1^{\boxtimes k}) = \alpha(G^{\boxtimes k})$이고, $\Theta(G_1) = \Theta(G)$, $\vartheta(G_1) = \vartheta(G)$임을 보여라.
3. $G$가 꼭짓점 $5$개인 사이클 그래프일 때 $\Theta(G_1)$을 구하고, $\alpha(G_1^{\boxtimes 2})$가 $G_1$의 꼭짓점의 개수보다 작음을 확인하라.
:::

:::solution
**(1)** $G$는 $G_1$의 유도 부분그래프이므로 $v$를 $v$로 보내는 함수 $V \to V \cup \{w\}$는 비인접을 지킨다. 거꾸로 $v_0 \in V$를 하나 잡고, $v \in V$는 $v$로, $w$는 $v_0$으로 보내는 함수를 생각하자. $G_1$에서 서로 다르고 인접하지 않은 두 점은 $w$가 아니므로 둘 다 $V$에 있고, 자기 자신으로 가며 $G$에서도 인접하지 않는다. 그러므로 이 함수도 비인접을 지킨다.

**(2)** 두 함수에 [[strong-product-of-graphs|그래프의 강한 곱]]의 (4)의 (ii)를 쓰면 $\alpha(G^{\boxtimes k}) \le \alpha(G_1^{\boxtimes k}) \le \alpha(G^{\boxtimes k})$이다. [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (5)와 [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (5)를 두 함수에 쓰면 나머지 두 등식을 얻는다.

**(3)** [[shannon-capacity-examples|섀넌 용량의 예와 5-사이클]]의 (2)에 의해 $\Theta(G_1) = \sqrt{5}$이다. (2)에 의해 $\alpha(G_1^{\boxtimes 2}) = 5$이고 $G_1$의 꼭짓점은 $6$개이다.
:::

:::exercise[섀넌 용량과 로바스 수가 같은 두 그래프의 강한 곱]
$G$와 $H$가 $\Theta(G) = \vartheta(G)$, $\Theta(H) = \vartheta(H)$인 그래프라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \Theta(G \boxtimes H) &= \vartheta(G \boxtimes H) \\
   &= \Theta(G)\,\Theta(H)
   \end{aligned}
   $$
2. $G$와 $H$가 꼭짓점이 $5$개, $6$개인 사이클 그래프일 때 $\Theta(G \boxtimes H)$와 $\alpha(G \boxtimes H)$를 구하라.
3. (2)의 $G$, $H$에서 $\alpha\bigl((G \boxtimes H)^{\boxtimes 2}\bigr) = 45$임을 보여라.
:::

:::solution
**(1)** [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (4), 가정, [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (3)과 (2)를 차례로 쓰면
$$
\begin{aligned}
\Theta(G \boxtimes H) &\ge \Theta(G)\,\Theta(H) \\
&= \vartheta(G)\,\vartheta(H) \\
&\ge \vartheta(G \boxtimes H) \\
&\ge \Theta(G \boxtimes H)
\end{aligned}
$$
이므로 모두 같다.

**(2)** [[shannon-capacity-examples|섀넌 용량의 예와 5-사이클]]의 (2)와 (5)의 (i)에 의해 $\Theta(G) = \vartheta(G) = \sqrt{5}$, $\Theta(H) = \vartheta(H) = 3$이다. (1)에 의해 $\Theta(G \boxtimes H) = 3\sqrt{5}$이다. $\alpha(G \boxtimes H)$는 $3\sqrt{5} < 7$ 이하인 정수이고, [[strong-product-of-graphs|그래프의 강한 곱]]의 (3)의 (i)에 의해 $\alpha(G)\,\alpha(H) = 2 \cdot 3 = 6$ 이상이므로 $6$이다.

**(3)** 그래프의 섀넌 용량의 (2)에 의해 $\alpha\bigl((G \boxtimes H)^{\boxtimes 2}\bigr) \le (3\sqrt{5})^2 = 45$이다. 그래프의 강한 곱의 (2)의 (iv)와 (3)에 의해
$$
\begin{aligned}
&\alpha\bigl((G \boxtimes H)^{\boxtimes 2}\bigr) \\
&\quad = \alpha\bigl(G^{\boxtimes 2} \boxtimes H^{\boxtimes 2}\bigr) \\
&\quad \ge \alpha(G^{\boxtimes 2})\,\alpha(H^{\boxtimes 2}) \\
&\quad \ge 5 \cdot 9 = 45
\end{aligned}
$$
이다.
:::

:::exercise[홀수 m의 삼각 그래프]
$m \ge 5$가 홀수이고 $G$가 $m$의 삼각 그래프라 하자. 곧 꼭짓점은 $\{1, \dots, m\}$의 원소 두 개인 부분집합이고, 서로 다른 둘은 정확히 원소를 나누어 가질 때 인접한다.

1. $\alpha(G) = \dfrac{m - 1}{2}$, $\vartheta(G) = \dfrac{m}{2}$, $\vartheta(\overline{G}) = m - 1$임을 보여라.
2. $\alpha(G^{\boxtimes 2}) \le \dfrac{m^2 - 1}{4}$임을 보여라.
3. $m = 5$이면 $\alpha(G) < \Theta(G)$임을 보여라.
:::

:::solution
**(1)** $G$의 안정집합 $S$는 둘씩 서로소인 두 원소 집합들의 모임이므로 $2|S| \le m$이고, $m$이 홀수이므로 $|S| \le \frac{m - 1}{2}$이다. $\{1, 2\}, \{3, 4\}, \dots, \{m - 2, m - 1\}$에서 등호이다.

[[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (4)에 의해 $G$는 꼭짓점이 $n = \frac{m(m - 1)}{2}$개이고 $d = 2(m - 2)$인 강한 정칙 그래프이며 가장 작은 고윳값은 $\tau = -2$이다. $1 - \frac{d}{\tau} = m - 1$이므로 [[theta-bound-for-regular-graphs|정칙 그래프의 로바스 수의 한계]]의 (5)에 의해 $\vartheta(G) = \frac{n}{m - 1} = \frac{m}{2}$이고 $\vartheta(\overline{G}) = m - 1$이다.

**(2)** [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (2)에 의해 $\alpha(G^{\boxtimes 2}) \le \frac{m^2}{4}$이다. $m^2 = (m - 1)(m + 1) + 1$이고 $(m - 1)(m + 1)$은 이웃한 두 짝수의 곱이라 $4$의 배수이므로, $\frac{m^2}{4}$ 이하인 가장 큰 정수는 $\frac{m^2 - 1}{4}$이다.

**(3)** $\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 5\}, \{5, 1\}$을 이 차례로 놓으면 원소를 나누어 갖는 둘은 이웃한 둘과 처음과 마지막뿐이다. 그러므로 이 다섯 꼭짓점이 정하는 유도 부분그래프는 꼭짓점 $5$개인 사이클 그래프와 동형이다. [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (5)와 [[shannon-capacity-examples|섀넌 용량의 예와 5-사이클]]의 (2)에 의해 $\Theta(G) \ge \sqrt{5} > 2 = \alpha(G)$이다.
:::

:::exercise[낮은 차원의 정규직교 표현]
$G = (V, E)$가 그래프이고 $d$가 자연수라 하자.

1. $G$의 $\mathbb{R}^d$ 안의 정규직교 표현이 있으면 $\vartheta(G) \le d$임을 보여라.
2. 꼭짓점 $5$개인 사이클 그래프의 정규직교 표현은 $\mathbb{R}^2$ 안에는 없고 $\mathbb{R}^3$ 안에는 있음을 보여라.
3. 페테르센 그래프의 정규직교 표현은 $\mathbb{R}^3$ 안에 없음을 보여라.
:::

:::solution
**(1)** $u$가 $G$의 $\mathbb{R}^d$ 안의 정규직교 표현이라 하자. [[orthonormal-representation-of-a-graph|그래프의 정규직교 표현]]의 (4)의 기호로 $U_v = \mathsf{m}(u_v, u_v)$라 하자. 그 식에 의해 $M_{d \times d}$의 프로베니우스 내적에서
$$
\langle U_v, U_w \rangle = \langle u_v, u_w \rangle^2
$$
이므로 $U$는 $G$의 $M_{d \times d}$ 안의 정규직교 표현이다. $c = \frac{1}{\sqrt{d}} I_d$로 두면 $\langle c, c \rangle = \frac{d}{d} = 1$이다. $U_v$의 대각성분의 합은 $u_v$의 성분의 제곱의 합 $1$이므로 $\langle c, U_v \rangle = \frac{1}{\sqrt{d}}$이다. 곧 모든 $v$에서 $d \langle c, U_v \rangle^2 = 1$이고, [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (1)에 의해 $\vartheta(G) \le d$이다.

**(2)** [[shannon-capacity-examples|섀넌 용량의 예와 5-사이클]]의 (2)에 의해 로바스 수가 $\sqrt{5} > 2$이므로 (1)에 의해 $\mathbb{R}^2$ 안에는 없다. $\mathbb{R}^3$에서
$$
\begin{gathered}
u_1 = (1, 0, 0), \quad u_3 = u_4 = (0, 1, 0), \\
u_2 = \tfrac{1}{\sqrt{2}}(1, 0, -1), \\
u_5 = \tfrac{1}{\sqrt{2}}(1, 0, 1)
\end{gathered}
$$
로 두자. 모두 단위벡터이다. 서로 다르고 인접하지 않는 쌍은 $\{1, 3\}$, $\{1, 4\}$, $\{2, 4\}$, $\{2, 5\}$, $\{3, 5\}$이다. $u_3 = u_4$와 나머지 세 벡터의 내적은 $0$이고 $\langle u_2, u_5 \rangle = \frac{1}{2}(1 - 1) = 0$이므로 다섯 쌍에서 모두 직교한다.

**(3)** 섀넌 용량의 예와 5-사이클의 (4)의 (i)에 의해 페테르센 그래프의 로바스 수는 $4$이다. $4 > 3$이므로 (1)에 의해 $\mathbb{R}^3$ 안에는 없다.
:::

:::exercise[5-사이클과 떨어진 점 하나]
$H$를 꼭짓점 $5$개인 사이클 그래프, $G$를 $H$에 이웃이 없는 꼭짓점 $0$을 더한 그래프라 하자.

1. $\alpha(G^{\boxtimes k})$가 $0 \le j \le k$인 짝수 $j$에 걸친 $C(k, j)\, 5^{j/2}$의 합 이상임을 보여라. $C(k, j)$는 이항계수이다.
2. (1)의 합이 $\frac{1}{2}\bigl((1 + \sqrt{5})^k + (1 - \sqrt{5})^k\bigr)$임을 보이고, $\Theta(G) \ge 1 + \sqrt{5}$를 이끌어 내라.
3. $\vartheta(G) \le 1 + \sqrt{5}$임을 보여라. $\Theta(G)$는 얼마인가?
:::

:::solution
**(1)** 원소가 짝수 $j$개인 $J \subseteq \{1, \dots, k\}$마다 $G^{\boxtimes k}$의 안정집합 $S_J$를 만든다. $j = 0$이면 모든 좌표가 $0$인 점 하나의 집합이다. $j \ge 2$이면 [[strong-product-of-graphs|그래프의 강한 곱]]의 (3)의 (ii)와 [[shannon-capacity-examples|섀넌 용량의 예와 5-사이클]]의 (2)에 의해 $\alpha(H^{\boxtimes j}) \ge 5^{j/2}$이므로 $H^{\boxtimes j}$의 원소가 $5^{j/2}$개인 안정집합이 있다. 그 원소의 좌표를 $J$의 자리에 차례로 놓고 나머지 자리에 $0$을 놓은 점 전체를 $S_J$라 하자. 그래프의 강한 곱의 (1)의 (ii)에 의해 $S_J$는 안정집합이다.

$J \ne J'$이면 한쪽에만 드는 자리가 있다. 그 자리에서 $S_J$의 점과 $S_{J'}$의 점은 하나가 $0$이고 다른 하나가 $H$의 꼭짓점이므로, 두 좌표는 서로 다르고 $G$에서 인접하지 않는다. 그러므로 두 점도 서로 다르고 인접하지 않는다. 따라서 $S_J$들은 둘씩 서로소이고 그 합집합은 안정집합이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 원소가 $j$개인 $J$는 $C(k, j)$개이므로 원하는 어림을 얻는다.

**(2)** [[binomial-theorem|이항정리]]의 (1)로 $(1 + \sqrt{5})^k$과 $(1 - \sqrt{5})^k$을 펼쳐 더하면 $j$가 홀수인 항은 지워지고 짝수인 항은 두 배가 된다. 이것이 합의 식이다. $k$가 짝수이면 $(1 - \sqrt{5})^k > 0$이므로 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (2)와 함께
$$
\begin{aligned}
\Theta(G)^k &\ge \alpha(G^{\boxtimes k}) \\
&\ge \tfrac{1}{2}(1 + \sqrt{5})^k
\end{aligned}
$$
이다. $\Theta(G) < 1 + \sqrt{5}$라 하고 $q = \frac{\Theta(G)}{1 + \sqrt{5}}$로 두면 $0 < q < 1$이고 모든 짝수 $k \ge 2$에서 $q^k \ge \frac{1}{2}$이다. 이것은 $(q^k)$이 $0$으로 수렴한다는 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 어긋난다. 그러므로 $\Theta(G) \ge 1 + \sqrt{5}$이다.

**(3)** $t > \sqrt{5}$라 하자. 섀넌 용량의 예와 5-사이클의 (2)에 의해 $\vartheta(H) = \sqrt{5} < t$이므로, [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (1)에 의해 $H$의 어떤 $\mathbb{R}^d$ 안의 정규직교 표현 $u$와 값이 $t$보다 작은 손잡이 $c$가 있다. 모든 $v \in \{1, \dots, 5\}$에서 $t \langle c, u_v \rangle^2 \ge 1$이다.

$\mathbb{R}^{d+1}$의 벡터를 앞의 $d$개 성분과 마지막 성분의 쌍으로 적자. $v \ne 0$이면 $\hat{u}_v = (u_v, 0)$, $\hat{u}_0 = (0, 1)$로 두면 $\hat{u}$는 $G$의 정규직교 표현이다. 꼭짓점 $0$의 벡터가 나머지와 모두 직교하기 때문이다.
$$
\hat{c} = \Bigl(\sqrt{\tfrac{t}{t + 1}}\, c,\ \tfrac{1}{\sqrt{t + 1}}\Bigr)
$$
는 $\frac{t}{t + 1} + \frac{1}{t + 1} = 1$이므로 단위벡터이고
$$
\begin{aligned}
(t + 1) \langle \hat{c}, \hat{u}_v \rangle^2 &= t \langle c, u_v \rangle^2 \ge 1 \\
&\qquad (v \ne 0), \\
(t + 1) \langle \hat{c}, \hat{u}_0 \rangle^2 &= 1
\end{aligned}
$$
이다. 로바스 수와 섀넌 용량의 (1)에 의해 $\vartheta(G) \le t + 1$이다. 이것이 $t > \sqrt{5}$인 모든 $t$에서 성립하므로 $\vartheta(G) \le 1 + \sqrt{5}$이다.

$\Theta(G) \le \vartheta(G)$이므로 (2)와 합치면 $\Theta(G) = \vartheta(G) = 1 + \sqrt{5}$이다.
:::
