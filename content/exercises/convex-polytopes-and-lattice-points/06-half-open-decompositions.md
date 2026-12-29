---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[사각형의 두 가지 단체 분할]
$\mathbb{R}^2$에서 $v_1 = (0, 0)$, $v_2 = (2, 0)$, $v_3 = (1, 1)$, $v_4 = (0, 1)$이고 $P = \operatorname{conv}\{v_1, v_2, v_3, v_4\}$라 하자. $\omega = (\omega_1, \omega_2, \omega_3, \omega_4) \in \mathbb{R}^4$에 대하여
$$
\delta = -\omega_1 + \omega_2 - 2\omega_3 + 2\omega_4
$$
로 둔다.

1. $\operatorname{ext} P = \{v_1, v_2, v_3, v_4\}$임을 보여라.
2. $\omega$가 $P$의 구별하는 무게인 것은 정확히 $\delta \ne 0$일 때임을 보이고, $\mathcal{K}_\omega$의 원소 가운데 크기가 $3$인 것을 $\delta$의 부호에 따라 모두 구하라.
3. 자연수 $t$에 대하여 $\omega_t = (t, t^2, t^3, t^4)$이 $P$의 구별하는 무게인 것은 정확히 $t \ge 2$일 때임을 보여라.
:::

:::solution
**1.** [[extreme-point|볼록집합의 극점]]의 (5)의 (i)에 의해 $\operatorname{ext} P$는 이 네 점의 집합에 포함된다. 같은 항목의 (5)의 (ii)에 의해, 네 점 가운데 한 점에서만 가장 큰 값을 갖는 선형사상이 있으면 그 점은 극점이다. 점 $(x, y)$에서의 값이 아래와 같은 선형사상을 쓴다.

| 선형사상 | $v_1$ | $v_2$ | $v_3$ | $v_4$ |
|---|---|---|---|---|
| $-x - y$ | $0$ | $-2$ | $-2$ | $-1$ |
| $x$ | $0$ | $2$ | $1$ | $0$ |
| $x + 2y$ | $0$ | $2$ | $3$ | $2$ |
| $-x + y$ | $0$ | $-2$ | $0$ | $1$ |

차례로 $v_1$, $v_2$, $v_3$, $v_4$에서만 가장 크므로 네 점은 모두 극점이다.

**2.** *한 점의 두 표현의 차.* $x \in P$이고 $\lambda, \mu \in \Lambda(x)$이면 $c = \mu - \lambda$는 $\sum c_i = 0$이고 $\sum c_i v_i = 0$이다. 좌표로 쓰면
$$
\begin{gathered}
c_1 + c_2 + c_3 + c_4 = 0, \\
2c_2 + c_3 = 0, \quad c_3 + c_4 = 0
\end{gathered}
$$
이므로 $c_3 = -2c_2$, $c_4 = 2c_2$, $c_1 = -c_2$이다. 곧 $u = (-1, 1, -2, 2)$로 두면 $c = c_2 u$이다. 거꾸로 $u$는 이 식들을 만족한다. 그러므로 $\lambda \in \Lambda(x)$를 하나 잡으면 $\Lambda(x)$는 모든 좌표가 $0$ 이상인 $\lambda + su$($s \in \mathbb{R}$) 전체의 집합이고,
$$
\langle \omega, \lambda + su \rangle = \langle \omega, \lambda \rangle + s\delta
$$
이다.

*$\delta = 0$일 때.* $x = \frac{1}{4}(v_1 + v_2 + v_3 + v_4)$이면 $\lambda = (\frac14, \frac14, \frac14, \frac14) \in \Lambda(x)$이고, $\lambda + \frac{1}{8}u$도 좌표가 모두 $0$ 이상이므로 $\Lambda(x)$에 든다. $\Lambda(x)$ 위에서 $\langle \omega, \cdot \rangle$가 상수이므로 최솟값을 주는 원소가 하나뿐이지 않다. $\omega$는 구별하는 무게가 아니다.

*$\delta \ne 0$일 때.* [[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (1)의 (i)에 의해 최솟값은 있다. $s \ne s'$이면 $s\delta \ne s'\delta$이므로 최솟값을 주는 원소는 하나뿐이다. 따라서 $\omega$는 구별하는 무게이다.

*$\delta > 0$일 때의 $\mathcal{K}_\omega$.* $\lambda \in \Lambda(x)$가 최솟값을 주는 것은 정확히, 어떤 $s < 0$에서도 $\lambda + su \in \Lambda(x)$가 아닐 때이다. $s < 0$이면 $\lambda + su$에서 첫째와 셋째 좌표는 커지고, 둘째와 넷째 좌표는 각각 $|s|$, $2|s|$만큼 줄어든다. $\lambda_2 > 0$이고 $\lambda_4 > 0$이면 $|s|$가 충분히 작을 때 $\lambda + su \in \Lambda(x)$이고, $\lambda_2 = 0$이거나 $\lambda_4 = 0$이면 모든 $s < 0$에서 음수인 좌표가 생긴다. 그러므로 $\lambda = \lambda(x)$인 것은 정확히 $\operatorname{supp} \lambda$가 $v_2$와 $v_4$를 함께 품지 않을 때이다. 공집합이 아닌 $A \subseteq \operatorname{ext} P$는 $x = \frac{1}{|A|}\sum_{v \in A} v$의 한 표현의 받침이므로, $\mathcal{K}_\omega$는 $v_2$와 $v_4$를 함께 품지 않는, 공집합이 아닌 $A \subseteq \operatorname{ext} P$ 전체의 집합이다. 크기가 $3$인 것은
$$
\{v_1, v_2, v_3\}, \qquad \{v_1, v_3, v_4\}
$$
이다.

*$\delta < 0$일 때의 $\mathcal{K}_\omega$.* 같은 이유로 $\lambda = \lambda(x)$인 것은 정확히 어떤 $s > 0$에서도 $\lambda + su \in \Lambda(x)$가 아닐 때이고, 이번에 줄어드는 좌표는 첫째와 셋째이므로 이것은 $\operatorname{supp} \lambda$가 $v_1$과 $v_3$을 함께 품지 않는다는 것과 같다. 크기가 $3$인 것은
$$
\{v_1, v_2, v_4\}, \qquad \{v_2, v_3, v_4\}
$$
이다. $P$를 $\delta > 0$이면 대각선 $\operatorname{conv}\{v_1, v_3\}$으로, $\delta < 0$이면 대각선 $\operatorname{conv}\{v_2, v_4\}$로 자른 것이다.

**3.** $\omega = \omega_t$이면
$$
\begin{aligned}
\delta &= -t + t^2 - 2t^3 + 2t^4 \\
&= t(t - 1)(2t^2 + 1)
\end{aligned}
$$
이다. $t \ge 1$이고 $2t^2 + 1 > 0$이므로 $\delta = 0$인 것은 정확히 $t = 1$일 때이다. 2에 의해 $\omega_t$가 구별하는 무게인 것은 정확히 $t \ge 2$일 때이다.
:::

:::exercise[평행육면체의 격자점 다섯 개]
$N = 3$이고
$$
\begin{gathered}
w_0 = (0, 0, 1), \quad w_1 = (3, 1, 1), \\
w_2 = (1, 2, 1)
\end{gathered}
$$
이라 하자. $D = \{0, 1, 2\}$이다.

1. $w_0$, $w_1$, $w_2$가 일차독립임을 보이고 $\Pi_\emptyset \cap \mathbb{Z}^3$을 모두 구하라.
2. $\Pi_D \cap \mathbb{Z}^3$을 모두 구하라.
3. $K_\emptyset$의 점 $(7, 6, 5)$를 $z \in \Pi_\emptyset \cap \mathbb{Z}^3$과 $0$ 이상인 정수 $k_0$, $k_1$, $k_2$로 $z + k_0 w_0 + k_1 w_1 + k_2 w_2$의 꼴로 써라.
:::

:::solution
**1.** $\lambda_0 w_0 + \lambda_1 w_1 + \lambda_2 w_2 = (x, y, h)$는
$$
\begin{gathered}
3\lambda_1 + \lambda_2 = x, \quad \lambda_1 + 2\lambda_2 = y, \\
\lambda_0 + \lambda_1 + \lambda_2 = h
\end{gathered}
$$
라는 것이고, 이것을 풀면
$$
\begin{gathered}
\lambda_1 = \frac{2x - y}{5}, \quad \lambda_2 = \frac{3y - x}{5}, \\
\lambda_0 = h - \lambda_1 - \lambda_2
\end{gathered}
$$
이다. $x = y = h = 0$이면 $\lambda_0 = \lambda_1 = \lambda_2 = 0$이므로 $w_0$, $w_1$, $w_2$는 일차독립이다.

$(x, y, h)$가 $\Pi_\emptyset$의 격자점이라 하고 $a = 2x - y$, $b = 3y - x$로 두자. $a = 5\lambda_1$, $b = 5\lambda_2$는 $0$ 이상 $4$ 이하인 정수이다. $b - 2a = 5y - 5x$이므로 $b$는 $2a$를 $5$로 나눈 나머지이다. 따라서 $(a, b)$는
$$
\begin{gathered}
(0, 0), \quad (1, 2), \quad (2, 4), \\
(3, 1), \quad (4, 3)
\end{gathered}
$$
가운데 하나이다. 이때 $x = \frac{3a + b}{5}$, $y = \frac{a + 2b}{5}$이고, $0 \le \lambda_0 < 1$이므로 $h$는 $\frac{a + b}{5}$ 이상인 가장 작은 정수이다. 거꾸로 다섯 경우를 계산하면 다음과 같이 모두 격자점이 된다.

| $(a, b)$ | $(\lambda_0, \lambda_1, \lambda_2)$ | $(x, y, h)$ |
|---|---|---|
| $(0, 0)$ | $(0, 0, 0)$ | $(0, 0, 0)$ |
| $(1, 2)$ | $(\frac25, \frac15, \frac25)$ | $(1, 1, 1)$ |
| $(2, 4)$ | $(\frac45, \frac25, \frac45)$ | $(2, 2, 2)$ |
| $(3, 1)$ | $(\frac15, \frac35, \frac15)$ | $(2, 1, 1)$ |
| $(4, 3)$ | $(\frac35, \frac45, \frac35)$ | $(3, 2, 2)$ |

그러므로 $\Pi_\emptyset \cap \mathbb{Z}^3$은 셋째 열의 다섯 점이다.

**2.** $w = w_0 + w_1 + w_2 = (4, 3, 3)$이다. [[lattice-points-of-a-half-open-cone|반열린 단체 뿔의 격자점]]의 (3)을 $I = \emptyset$에 쓰면 $\Pi_D \cap \mathbb{Z}^3$은 1의 다섯 점 $z$에 대한 $w - z$ 전체의 집합이다. 표의 순서대로
$$
\begin{gathered}
(4, 3, 3), \quad (3, 2, 2), \quad (2, 1, 1), \\
(2, 2, 2), \quad (1, 1, 1)
\end{gathered}
$$
이다.

**3.** $x = 7$, $y = 6$, $h = 5$이면 $\lambda_1 = \frac{8}{5}$, $\lambda_2 = \frac{11}{5}$, $\lambda_0 = 5 - \frac{19}{5} = \frac{6}{5}$이다. 정수 부분을 떼면 $\lambda_0 = 1 + \frac15$, $\lambda_1 = 1 + \frac35$, $\lambda_2 = 2 + \frac15$이고, 남은 계수 $(\frac15, \frac35, \frac15)$는 표에서 $(2, 1, 1)$의 것이다. 따라서
$$
(7, 6, 5) = (2, 1, 1) + w_0 + w_1 + 2w_2
$$
이다. 반열린 단체 뿔의 격자점의 (1)에 의해 이렇게 쓰는 방법은 이것뿐이다.
:::

:::exercise[열린 쪽을 바꾸어도 같은 개수]
$w_0, \dots, w_d \in \mathbb{Z}^N$은 $\mathbb{R}^N$에서 일차독립이고 $D = \{0, 1, \dots, d\}$이다. $\Pi_I$는 이들과 $I \subseteq D$가 정하는 반열린 평행육면체이다. $\Pi_I$의 격자점의 개수는 $I$에 상관없음을 보여라.
:::

:::solution
[[lattice-points-of-a-half-open-cone|반열린 단체 뿔의 격자점]]의 (2)에 의해 $\Pi_I \cap \mathbb{Z}^N$은 유한집합이다. $I \subseteq D$마다 $\Pi_\emptyset \cap \mathbb{Z}^N$에서 $\Pi_I \cap \mathbb{Z}^N$으로의 전단사를 만들면 된다. $w_0, \dots, w_d$가 일차독립이므로 점 $z = \sum_{i=0}^{d} \lambda_i w_i$의 계수 $\lambda_i$는 하나로 정해진다.

*함수 $f$.* $z = \sum \lambda_i w_i \in \Pi_\emptyset \cap \mathbb{Z}^N$이면 모든 $i$에서 $0 \le \lambda_i < 1$이다. $\lambda_i = 0$인 $i \in I$ 전체에 걸쳐 $w_i$를 $z$에 더한 점을 $f(z)$라 하자. $f(z)$는 격자점이고, 그 계수는 $\lambda_i = 0$인 $i \in I$에서 $1$, 다른 $i$에서 $\lambda_i$이다. 따라서 $i \in I$에서는 계수가 $0$보다 크고 $1$ 이하이며, $i \in D - I$에서는 $0$ 이상이고 $1$보다 작다. 곧 $f(z) \in \Pi_I$이다.

*함수 $g$.* $y = \sum \mu_i w_i \in \Pi_I \cap \mathbb{Z}^N$이면, $\mu_i = 1$인 $i \in I$ 전체에 걸쳐 $w_i$를 $y$에서 뺀 점을 $g(y)$라 하자. $i \in D - I$이면 $\mu_i < 1$이므로 $\mu_i = 1$인 $i$는 모두 $I$에 든다. $g(y)$는 격자점이고 계수가 모두 $0$ 이상이고 $1$보다 작으므로 $\Pi_\emptyset$에 든다.

*서로 역이다.* $f$는 $I$의 자리의 계수 $0$을 $1$로 바꾸고 다른 계수는 그대로 두며, $\Pi_\emptyset$의 점에는 계수 $1$이 없다. $g$는 $I$의 자리의 계수 $1$을 $0$으로 바꾸고 다른 계수는 그대로 두며, $\Pi_I$의 점에는 $I$의 자리에 계수 $0$이 없다. 따라서 $g(f(z)) = z$이고 $f(g(y)) = y$이다. 그러므로 $f$는 전단사이고
$$
|\Pi_I \cap \mathbb{Z}^N| = |\Pi_\emptyset \cap \mathbb{Z}^N|
$$
이다.
:::

:::exercise[면으로 제한한 단체 분할]
$P \subseteq \mathbb{R}^n$은 다포체이고 $\operatorname{ext} P = \{v_1, \dots, v_m\}$이다. $\omega \in \mathbb{R}^m$은 $P$의 구별하는 무게이고 $F$는 $P$의 공집합이 아닌 면이다. $v_i \in F$인 번호 $i$에서의 $\omega_i$만 남긴 것을 $\omega|_F$로 쓰고, $F$의 극점의 무게로 본다.

1. $\omega|_F$는 다포체 $F$의 구별하는 무게이고, 이것이 만드는 $F$의 단체 분할은 $\{A \in \mathcal{K}_\omega : A \subseteq F\}$임을 보여라.
2. $F$가 기하적 단체이면 $P$의 구별하는 무게 $\omega$가 무엇이든 $\operatorname{ext} F \in \mathcal{K}_\omega$임을 보여라. 특히 $P$의 모서리의 두 꼭짓점의 집합은 $P$의 모든 단체 분할에 든다.
:::

:::solution
**1.** [[face-of-a-polytope|다포체의 면]]의 (1)의 (ii)에 의해 $F$는 다포체이고 $\operatorname{ext} F = F \cap \operatorname{ext} P$이다. 따라서 $\omega|_F$는 $F$의 극점마다 무게를 하나씩 준다.

*면의 점의 표현.* $x \in F$이고 $\lambda \in \Lambda(x)$라 하자. 여기서 $\Lambda(x)$는 $P$의 극점으로 쓴 표현 전체의 집합이다. 다포체의 면의 (1)의 (i)에 의해, 어떤 $a \in \mathbb{R}^n$와 $P$에서의 $\langle a, y \rangle$의 최댓값 $\beta$로 $F = \{y \in P : \langle a, y \rangle = \beta\}$이다. 그러면
$$
\begin{aligned}
0 &= \beta - \langle a, x \rangle \\
&= \sum_{i=1}^{m} \lambda_i \bigl(\beta - \langle a, v_i \rangle\bigr)
\end{aligned}
$$
이고 오른쪽의 항은 모두 $0$ 이상이므로 모두 $0$이다. 따라서 $\lambda_i > 0$이면 $\langle a, v_i \rangle = \beta$, 곧 $v_i \in F$이다. 그러므로 $\Lambda(x)$의 원소에서 $v_i \in F$인 자리만 남기면 $x$를 $F$의 극점으로 쓴 표현이 되고, 거꾸로 $F$의 극점으로 쓴 표현에 $0$을 채우면 $\Lambda(x)$의 원소가 된다. 이 대응에서 $\omega$로 만든 값 $\sum \omega_i \lambda_i$와 받침은 달라지지 않는다.

$\omega$가 $P$의 구별하는 무게이므로 $x \in F$마다 최솟값을 주는 표현은 하나뿐이다. 따라서 $\omega|_F$는 $F$의 구별하는 무게이고, 이것이 만드는 단체 분할은 $\{\operatorname{supp} \lambda(x) : x \in F\}$이다.

*두 집합이 같다.* $x \in F$이면 $\operatorname{supp} \lambda(x)$는 $\mathcal{K}_\omega$의 원소이고, 위에서 본 대로 $F$에 포함된다. 거꾸로 $A \in \mathcal{K}_\omega$이고 $A \subseteq F$라 하자. $A = \operatorname{supp} \lambda(x)$인 $x \in P$가 있다. $x$는 $A$의 점들의 볼록 결합이고 다포체 $F$는 볼록이므로 $x \in F$이다. 따라서 $A$는 $F$의 단체 분할에 든다.

**2.** [[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (5)를 기하적 단체 $F$에 쓰면, $\omega|_F$가 만드는 $F$의 단체 분할은 $\operatorname{ext} F$의 공집합이 아닌 부분집합 전체의 집합이다. $\operatorname{ext} F$ 자신도 여기에 들므로 1에 의해 $\operatorname{ext} F \in \mathcal{K}_\omega$이다.

$F$가 모서리이면 $\dim F = 1$이고, [[polytope|다포체]]의 (2)에 의해 $F$의 극점은 정확히 둘이다. $2 = \dim F + 1$이므로 다포체의 (3)의 (ii)에 의해 $F$는 기하적 단체이다. 따라서 두 꼭짓점의 집합은 $\mathcal{K}_\omega$에 든다.
:::

:::exercise[거리가 모두 다른 점]
$P \subseteq \mathbb{R}^n$은 다포체이고 $S$는 $P$의 유한 부분집합이다.

1. $x \in P$이고 $\delta > 0$이면, $\lVert q - x \rVert < \delta$이고 $S$의 서로 다른 두 점 $a$, $b$마다 $\lVert q - a \rVert \ne \lVert q - b \rVert$인 $q \in \operatorname{relint} P$가 있음을 보여라.
2. $S \subseteq P$라는 가정을 빼면 1의 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $S$의 서로 다른 두 점의 순서쌍 $(a, b)$ 전체의 집합을 $J$라 하자. $J$는 유한집합이다. $(a, b) \in J$와 $y \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\beta_{a,b}(y) &= \lVert y - a \rVert^2 - \lVert y - b \rVert^2 \\
&= 2\langle b - a, y \rangle + \lVert a \rVert^2 - \lVert b \rVert^2
\end{aligned}
$$
으로 두자. 둘째 줄에서 $\langle y, y \rangle$가 서로 지워졌으므로 $\beta_{a,b}$는 아핀 함수이다. 또 $a, b \in P$이고
$$
\begin{aligned}
\beta_{a,b}(a) &= -\lVert a - b \rVert^2 < 0, \\
\beta_{a,b}(b) &= \lVert b - a \rVert^2 > 0
\end{aligned}
$$
이므로 $\beta_{a,b}$는 $P$에서 상수가 아니다. [[point-in-general-position|어느 벽에도 놓이지 않는 점]]의 (4)에 의해, $\lVert q - x \rVert < \delta$이고 모든 $(a, b) \in J$에서 $\beta_{a,b}(q) \ne 0$인 $q \in \operatorname{relint} P$가 있다. 노름은 $0$ 이상이므로 $\lVert q - a \rVert^2 \ne \lVert q - b \rVert^2$이면 $\lVert q - a \rVert \ne \lVert q - b \rVert$이다. $S$의 원소가 하나 이하이면 $J = \emptyset$이고 조건은 저절로 성립한다.

**2.** $\mathbb{R}^2$에서 $P = \operatorname{conv}\{(0, 0), (1, 0)\}$, $S = \{(0, 1), (0, -1)\}$이라 하자. $S$의 점은 $P$에 들지 않는다. $P$의 점은 $0 \le s \le 1$인 실수 $s$로 $q = (s, 0)$의 꼴이고, $S$의 두 점까지의 거리는 모두 $\sqrt{s^2 + 1}$이다. 따라서 결론을 만족하는 $q$가 $P$에 하나도 없다. 이때 $\beta_{a,b}$는 $P$에서 값이 $0$인 상수이다.
:::

:::exercise[정육면체의 다른 기준점]
$d$는 자연수이고 $P = [0, 1]^d$이다. 극점 $1_S$의 무게를 $|S|(d - |S|)$로 정한 구별하는 무게 $\omega$를 쓴다. $u_{\sigma,k}$, $A_\sigma$, $\operatorname{Des}$는 반열린 분해의 예의 것이다. $\tau \in S_d$를 하나 정하고, $q \in \mathbb{R}^d$가
$$
1 > q_{\tau(1)} > q_{\tau(2)} > \cdots > q_{\tau(d)} > 0
$$
을 만족한다고 하자.

1. $q$가 반열린 분해의 기준점의 조건을 만족하고, 모든 $\sigma \in S_d$에서
   $$
   I_{A_\sigma} = \{u_{\sigma,k} : k \in \operatorname{Des}(\tau^{-1}\sigma)\}
   $$
   임을 보여라. $\tau^{-1}\sigma$는 $i$에서의 값이 $\tau^{-1}(\sigma(i))$인 치환이다.
2. $0 \le i \le d - 1$이면, $|I_{A_\sigma}| = i$인 $\sigma \in S_d$의 개수는 $\tau$에 상관없음을 보여라.
3. $d = 3$이고 $\tau(1) = 2$, $\tau(2) = 3$, $\tau(3) = 1$일 때, $\sigma \in S_3$마다 $u_{\sigma,k} \in I_{A_\sigma}$인 $k$를 모두 구하라.
:::

:::solution
**1.** [[half-open-decomposition-examples|반열린 분해의 예]]의 (1)에 의해 $\mathcal{K}_\omega$의 원소 가운데 크기가 $d + 1$인 것은 정확히 $\sigma \in S_d$에 대한 $A_\sigma$이다. 같은 항목의 (2)에 의해 $q$에서의 무게중심 좌표 함수의 값은 $u_{\sigma,0}$, $u_{\sigma,k}$($1 \le k \le d - 1$), $u_{\sigma,d}$에서 차례로
$$
\begin{gathered}
1 - q_{\sigma(1)}, \quad q_{\sigma(k)} - q_{\sigma(k+1)}, \\
q_{\sigma(d)}
\end{gathered}
$$
이다. $q$의 좌표는 모두 $0$보다 크고 $1$보다 작으므로 첫째와 셋째 값은 양수이다. $q$의 좌표는 서로 다르므로 둘째 값은 $0$이 아니다. 또 $P$는 $2d$개의 부등식 $x_i \le 1$, $-x_i \le 0$을 모두 만족하는 점 전체의 집합이고 $q$에서는 모든 부등식이 엄격하므로, [[relative-interior-of-a-polytope|다포체의 상대 내부]]의 (1)에 의해 $q \in \operatorname{relint} P$이다. 따라서 $q$는 [[half-open-decomposition|반열린 분해]]의 기준점의 조건을 만족한다.

$I_{A_\sigma}$는 값이 음수인 꼭짓점의 집합이므로, $1 \le k \le d - 1$이고 $q_{\sigma(k)} < q_{\sigma(k+1)}$인 $k$에 대한 $u_{\sigma,k}$ 전체의 집합이다. $i, j \in \{1, \dots, d\}$에 대하여 $q_{\tau(i)} < q_{\tau(j)}$인 것은 정확히 $i > j$일 때이다. $i = \tau^{-1}(\sigma(k))$, $j = \tau^{-1}(\sigma(k + 1))$로 두면, $q_{\sigma(k)} < q_{\sigma(k+1)}$인 것은 정확히
$$
(\tau^{-1}\sigma)(k) > (\tau^{-1}\sigma)(k + 1)
$$
일 때, 곧 $k \in \operatorname{Des}(\tau^{-1}\sigma)$일 때이다.

**2.** $u_{\sigma,0}, \dots, u_{\sigma,d}$는 서로 다르므로 1에 의해 $|I_{A_\sigma}| = |\operatorname{Des}(\tau^{-1}\sigma)|$이다. $\sigma$를 $\tau^{-1}\sigma$로 보내는 함수는 $S_d$에서 $S_d$로의 전단사이다($\rho$를 $\tau\rho$로 보내는 함수가 그 역이다). 따라서 $|I_{A_\sigma}| = i$인 $\sigma$의 개수는 하강이 $i$개인 치환의 개수와 같고, $\tau$에 상관없다.

**3.** $\tau^{-1}(1) = 3$, $\tau^{-1}(2) = 1$, $\tau^{-1}(3) = 2$이다. 치환 $\rho$를 값의 열 $\rho(1)\rho(2)\rho(3)$으로 적으면 다음과 같다.

| $\sigma$ | $\tau^{-1}\sigma$ | $u_{\sigma,k} \in I_{A_\sigma}$인 $k$ |
|---|---|---|
| $123$ | $312$ | $1$ |
| $132$ | $321$ | $1$, $2$ |
| $213$ | $132$ | $2$ |
| $231$ | $123$ | 없다 |
| $312$ | $231$ | $2$ |
| $321$ | $213$ | $1$ |

모두 닫힌 조각을 주는 $\sigma$는 $\tau$ 자신이다. $k$가 $0$개, $1$개, $2$개인 $\sigma$는 차례로 $1$, $4$, $1$개이고, 이것은 반열린 분해의 예의 (5)의 수와 같다.
:::

:::exercise[꼭짓점이 드는 조각]
$P \subseteq \mathbb{R}^n$은 $d$차원 다포체이고, $H_A$($A \in \mathcal{K}^{(d)}$)는 구별하는 무게 $\omega$와 기준점 $q$가 정하는 $P$의 반열린 분해이다.

1. $A \in \mathcal{K}^{(d)}$에 대하여 $H_A$에 드는 $P$의 꼭짓점의 개수를 $|I_A|$로 나타내라.
2. $|I_A| = 1$인 $A \in \mathcal{K}^{(d)}$의 개수는 $|\operatorname{ext} P| - d - 1$임을 보여라.
3. $d$가 자연수일 때 하강이 정확히 하나인 $\sigma \in S_d$는 $2^d - d - 1$개임을 보여라.
:::

:::solution
**1.** [[half-open-decomposition|반열린 분해]]의 (2)에 의해 $H_A \subseteq \operatorname{conv} A$이다. $v \in \operatorname{ext} P$가 $\operatorname{conv} A$에 들면 $v$는 $A$의 점들의 볼록 결합이고 $A \subseteq P$이므로, [[extreme-point|볼록집합의 극점]]의 (3)에 의해 $v \in A$이다. 거꾸로 $A$의 점은 모두 $P$의 꼭짓점이다. 따라서 $v \in A$ 가운데 $H_A$에 드는 것을 세면 된다.

$v \in A$이면 [[purity-of-the-regular-triangulation|차원이 가장 높은 단체로 덮기]]의 (4)의 (iii)에 의해 $\beta_{A,v}(v) = 1$이고, $u \in A$, $u \ne v$이면 $\beta_{A,u}(v) = 0$이다. 이 값은 모두 $0$ 이상이므로, $v \in H_A$인 것은 정확히 모든 $u \in I_A$에서 $\beta_{A,u}(v) > 0$일 때, 곧 $I_A \subseteq \{v\}$일 때이다. 그러므로 $H_A$에 드는 꼭짓점의 개수는
- $|I_A| = 0$이면 $|A| = d + 1$,
- $|I_A| = 1$이면 $1$($I_A$의 원소),
- $|I_A| \ge 2$이면 $0$

이다.

**2.** 반열린 분해의 (2)에 의해 $P$의 꼭짓점마다 그것이 드는 $H_A$가 정확히 하나 있다. 따라서 1의 개수를 모든 $A \in \mathcal{K}^{(d)}$에 걸쳐 더하면 $|\operatorname{ext} P|$이다. 반열린 분해의 (4)에 의해 $I_A = \emptyset$인 $A$는 정확히 하나이므로, $|I_A| = 1$인 $A$의 개수를 $s$라 하면
$$
|\operatorname{ext} P| = (d + 1) + s
$$
이다.

**3.** $P = [0, 1]^d$에 [[half-open-decomposition-examples|반열린 분해의 예]]의 (3)의 반열린 분해를 쓴다. 그 항목의 (1)에 의해 $\mathcal{K}^{(d)}$의 원소는 $\sigma \in S_d$에 대한 $A_\sigma$이고 $\sigma$가 다르면 $A_\sigma$도 다르며, (3)에 의해 $|I_{A_\sigma}| = |\operatorname{Des} \sigma|$이다. $\operatorname{ext} P = \{1_S : S \subseteq \{1, \dots, d\}\}$이고 $S$가 다르면 $1_S$도 다르므로, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $|\operatorname{ext} P| = 2^d$이다. 2에 의해 하강이 정확히 하나인 $\sigma$는 $2^d - d - 1$개이다. $d = 1$이면 $0$개, $d = 2$이면 $1$개, $d = 3$이면 $4$개이고, 반열린 분해의 예의 (5)와 맞는다.
:::
