---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.1절 Generating Functions for Discrete Distributions, 연습문제 2번 (p.374) — 문제 '주사위 눈을 둘로 나눈 몫의 생성함수'와 같은 발상(값이 유한 개인 분포의 생성함수에서 h′(1) 이 첫째 적률, h″(1) 이 둘째 적률에서 첫째 적률을 뺀 것임을 정의로 구한 값과 맞추어 본다. 출처는 연습문제 1번의 (a)–(d) 분포에 쓴다)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.2절 Variance of Discrete Random Variables, 연습문제 23번 (p.267) — 문제 '상관없지만 독립이 아닌 두 확률변수의 합'의 1과 같은 발상(공분산이 0 이지만 독립이 아닌 두 확률변수의 예를 든다). 이 문제는 그 예에서 합의 생성함수가 곱으로 나뉘지 않음을 본다"
added: 2026-12-03
---

:::exercise[주사위 눈을 둘로 나눈 몫의 생성함수]
$\Omega = \{1, \dots, 6\}$ 위의 균등 확률공간에서 확률변수 $X$를
$$
\begin{gathered}
X(1) = 0, \quad X(2) = X(3) = 1, \\
X(4) = X(5) = 2, \quad X(6) = 3
\end{gathered}
$$
으로 정하자. 곧 $X(\omega)$는 $\omega$를 $2$로 나눈 몫이다.

1. $z \in [-1, 1]$에서 $h_X(z)$를 구하여라.
2. $X$의 멱급수가 나타내는 함수 $f$의 $f'(1)$, $f''(1)$을 구하고, 이것으로 $\mathbb{E}(X)$와 $\operatorname{Var}(X)$를 구하여라. 정의로 직접 구한 $\mathbb{E}(X)$, $\mathbb{E}(X^2)$와 맞추어 보아라.
:::

:::solution
1. [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(X = 0) = P(X = 3) = \tfrac16$, $P(X = 1) = P(X = 2) = \tfrac26$이다. $X(\Omega) \subseteq \{0, 1, 2, 3\}$이므로 [[probability-generating-function|확률 생성함수]]의 (4)를 $n = 3$에 쓰면, $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이고 모든 실수 $z$에서 그 합은
   $$
   g(z) = \frac{1 + 2z + 2z^2 + z^3}{6}
   $$
   이다. 특히 $z \in [-1, 1]$에서 $h_X(z) = g(z)$이다.

2. [[moments-from-generating-function|생성함수로 구하는 기댓값과 분산]]의 (1)의 (ii)에 의해 그 (1)의 조건이 성립한다. $X$의 멱급수가 모든 실수에서 수렴하므로 [[radius-of-convergence|수렴 반지름]]의 (7)의 (i)에 의해 $I = \mathbb{R}$이고, 1에 의해 $f = g$이다. [[higher-derivative|고계 도함수]]의 (8)을 $a = 0$에 쓰면
   $$
   \begin{aligned}
   f'(z) &= \frac{2 + 4z + 3z^2}{6}, \\
   f''(z) &= \frac{4 + 6z}{6}
   \end{aligned}
   $$
   이므로 $f'(1) = \tfrac96 = \tfrac32$, $f''(1) = \tfrac{10}{6} = \tfrac53$이다. 생성함수로 구하는 기댓값과 분산의 (4)와 (5)에 의해
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \tfrac32, \\
   \mathbb{E}(X^2) &= \tfrac53 + \tfrac32 = \tfrac{19}{6}, \\
   \operatorname{Var}(X) &= \tfrac{19}{6} - \tfrac94 = \tfrac{11}{12}
   \end{aligned}
   $$
   이다. 정의로 직접 구하면 [[expectation|기댓값]]의 (3)의 (iii)에 의해 $\mathbb{E}(X) = \tfrac{0 + 1 + 1 + 2 + 2 + 3}{6} = \tfrac96$, $\mathbb{E}(X^2) = \tfrac{0 + 1 + 1 + 4 + 4 + 9}{6} = \tfrac{19}{6}$이므로 맞는다.
:::

:::exercise[더해도 분포가 그대로인 독립인 확률변수]
$X$, $Y$가 같은 이산 확률공간 위의 독립인 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$, $Y(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이라 하자. $X + Y$와 $X$가 같은 분포를 가지면 $P(Y = 0) = 1$임을 보여라.
:::

:::solution
[[probability-generating-function|확률 생성함수]]의 (1)에 의해 $\sum_{k=0}^{\infty} P(X = k) = 1$이므로 $P(X = k) > 0$인 $0$ 이상의 정수 $k$가 있다. 따라서 $K = \{k \in \mathbb{Z}_{\ge 0} : P(X = k) > 0\}$은 공집합이 아니고 $0$이 아래 한계이므로, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 가장 작은 원소 $k_0$을 갖는다. $k < k_0$이면 $P(X = k) = 0$이다.

[[generating-function-of-a-sum|독립인 확률변수의 합의 생성함수]]의 (1)을 $j = k_0$에 쓰면
$$
\begin{aligned}
&P(X + Y = k_0) \\
&\quad = \sum_{k=0}^{k_0} P(X = k)\,P(Y = k_0 - k)
\end{aligned}
$$
이고, $k < k_0$인 항은 $0$이므로 오른쪽은 $P(X = k_0)\,P(Y = 0)$이다. 한편 $X + Y$와 $X$는 같은 분포를 가지므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (i)을 $B = \{k_0\}$에 쓰면 $P(X + Y = k_0) = P(X = k_0)$이다. 따라서 $P(X = k_0)\,P(Y = 0) = P(X = k_0)$이고, $P(X = k_0) > 0$이므로 $P(Y = 0) = 1$이다.
:::

:::exercise[값이 짝수일 확률과 생성함수의 −1 에서의 값]
$n$을 $0$ 이상인 정수, $X$를 $X(\Omega) \subseteq \{0, \dots, n\}$인 확률변수라 하자. $D_e = \{k \in \{0, \dots, n\} : k\text{는 짝수}\}$, $D_o = \{k \in \{0, \dots, n\} : k\text{는 홀수}\}$로 두자.

1. $P(X \in D_e) = \dfrac{1 + h_X(-1)}{2}$, $P(X \in D_o) = \dfrac{1 - h_X(-1)}{2}$임을 보여라.
2. $h_X(-1) \ge -1$에서 무엇을 알 수 있는가? 또 $h_X(-1) = -1$인 것은 언제인가?
:::

:::solution
1. $D = \{0, \dots, n\}$으로 두고 $k \in D$마다 $c_k = P(X = k)$라 하자. [[probability-generating-function|확률 생성함수]]의 (4)와 (1)에 의해
   $$
   \begin{aligned}
   h_X(1) &= \sum_{k=0}^{n} c_k = 1, \\
   h_X(-1) &= \sum_{k=0}^{n} c_k\,(-1)^k
   \end{aligned}
   $$
   이다. [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 정의에 의해 $\sum_{k=0}^{n}$은 한 칸 옮긴 수열의 합 $\sum_{j=1}^{n+1}$이고, $j$에 $j - 1$을 대응시키는 함수는 $\{1, \dots, n + 1\}$에서 $D$로의 전단사이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)과 (3)에 의해 이 두 합은 $D$ 위의 합 $\sum_{k \in D} c_k$와 $\sum_{k \in D} c_k(-1)^k$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (5)에 의해 $k \in D_e$이면 $(-1)^k = 1$, $k \in D_o$이면 $(-1)^k = -1$이다. [[even-and-odd|짝수와 홀수]]에 의해 $D$는 서로 만나지 않는 $D_e$와 $D_o$의 합집합이므로, 유한집합 위의 합의 (5)의 (i)과 (4)의 (i)에 의해
   $$
   \begin{aligned}
   1 &= \sum_{k \in D_e} c_k + \sum_{k \in D_o} c_k, \\
   h_X(-1) &= \sum_{k \in D_e} c_k - \sum_{k \in D_o} c_k
   \end{aligned}
   $$
   이다.

   이제 $P(X \in D_e) = \sum_{k \in D_e} c_k$임을 보이자. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (2)에 의해 $P(X \in D_e) = \sum_{x \in D_e \cap X(\Omega)} m_X(x)$이다. $D_e \cap X(\Omega) \subseteq D_e$이고, $k \in D_e - X(\Omega)$이면 그 (1)에 의해 $c_k = 0$이다. 유한집합 위의 $0$ 이상인 항의 합은 유한집합 위의 합과 같으므로([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (2)의 (i)), 유한집합 위의 합의 (5)의 (iii)에 의해 $P(X \in D_e) = \sum_{k \in D_e} c_k$이다. 같은 방법으로 $P(X \in D_o) = \sum_{k \in D_o} c_k$이다.

   두 식을 더하고 빼면 $1 + h_X(-1) = 2P(X \in D_e)$, $1 - h_X(-1) = 2P(X \in D_o)$이다.

2. $P(X \in D_e) \ge 0$이므로 1에서 $h_X(-1) \ge -1$이고, $h_X(-1) = -1$인 것은 정확히 $P(X \in D_e) = 0$, 곧 $P(X \in D_o) = 1$일 때이다. 마찬가지로 $h_X(-1) = 1$인 것은 정확히 $P(X \in D_e) = 1$일 때이다.
:::

:::exercise[이항분포에서 성공 횟수가 짝수일 확률]
$n$을 자연수, $0 \le p \le 1$, $q = 1 - p$라 하고, $X$가 $X(\Omega) \subseteq \{0, \dots, n\}$이고 이항분포 $b_{n,p}$를 따르는 확률변수라 하자.

1. 성공 횟수가 짝수일 확률이 $P(X \in D_e) = \dfrac{1 + (1 - 2p)^n}{2}$임을 보여라. 여기서 $D_e$는 문제 3의 것이다.
2. $p = \tfrac12$이면 이 확률은 $n$에 상관없이 $\tfrac12$임을 보여라.
3. $n = 3$, $p = \tfrac13$이면 이 확률은 얼마인가? $b_{3, 1/3}$의 값으로 직접 확인하여라.
:::

:::solution
1. [[generating-functions-of-standard-distributions|여러 분포의 생성함수]]의 (1)의 (ii)에 의해 $z \in [-1, 1]$에서 $h_X(z) = (q + pz)^n$이므로 $h_X(-1) = (q - p)^n = (1 - 2p)^n$이다. 문제 3의 1에 의해 $P(X \in D_e) = \dfrac{1 + (1 - 2p)^n}{2}$이다.

2. $p = \tfrac12$이면 $1 - 2p = 0$이고, $n \ge 1$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iv)에 의해 $0^n = 0$이다. 따라서 확률은 $\tfrac12$이다.

3. $(1 - \tfrac23)^3 = \tfrac{1}{27}$이므로 확률은 $\tfrac12(1 + \tfrac{1}{27}) = \tfrac{14}{27}$이다. 직접 구하면 $b_{3,1/3}(0) = (\tfrac23)^3 = \tfrac{8}{27}$, $b_{3,1/3}(2) = 3 \cdot (\tfrac13)^2 \cdot \tfrac23 = \tfrac{6}{27}$이고 $D_e = \{0, 2\}$이므로 $\tfrac{8}{27} + \tfrac{6}{27} = \tfrac{14}{27}$로 같다.
:::

:::exercise[이진법 자리의 합으로 만든 균등 분포]
$(\Omega, m)$을 성공 확률이 $\tfrac12$인 $3$번의 베르누이 시행의 확률공간이라 하고, $i = 1, 2, 3$마다 $B_i(\omega) = \omega(i)$로 두자. 또 $(\Omega', m')$이 이산 확률공간이고 $U$가 그 위의 확률변수로서 $U(\Omega') \subseteq \{0, \dots, 7\}$이고 $\{0, \dots, 7\}$ 위의 균등 분포를 따른다고 하자.

1. $V = B_1 + 2B_2$의 확률 생성함수를 구하고, $V$가 $\{0, 1, 2, 3\}$ 위의 균등 분포를 따르는 확률변수와 같은 분포를 가짐을 보여라.
2. $W = B_1 + 2B_2 + 4B_3$과 $U$가 같은 분포를 가짐을 확률 생성함수로 보여라.
:::

:::solution
[[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 $B_1, B_2, B_3$은 서로 독립이고 모두 성공 확률이 $\tfrac12$인 베르누이 분포를 따른다. $i = 1, 2, 3$마다 $\varphi_i(x) = 2^{i-1}x$로 두면 그 (4)의 (ii)에 의해 $\varphi_1(B_1), \varphi_2(B_2), \varphi_3(B_3)$, 곧 $B_1, 2B_2, 4B_3$도 서로 독립이다. $2^{i-1}B_i$의 값은 $0$ 또는 $2^{i-1}$이고 각각의 확률은 $\tfrac12$이므로, [[probability-generating-function|확률 생성함수]]의 (4)에 의해 $z \in [-1, 1]$에서
$$
h_{2^{i-1}B_i}(z) = \frac{1 + z^{2^{i-1}}}{2}
$$
이다.

1. 서로 독립인 열의 처음 두 항 $B_1$, $2B_2$는 그 (4)의 (i)에 의해 서로 독립이고, 그 (1)의 (iii)에 의해 독립이다. [[generating-function-of-a-sum|독립인 확률변수의 합의 생성함수]]의 (1)에 의해 $z \in [-1, 1]$에서
   $$
   \begin{aligned}
   h_V(z) &= \frac{1 + z}{2} \cdot \frac{1 + z^2}{2} \\
   &= \frac{1 + z + z^2 + z^3}{4}
   \end{aligned}
   $$
   이다. $\{0, 1, 2, 3\}$ 위의 균등 분포를 따르고 값이 $\{0, 1, 2, 3\}$에 있는 확률변수 $R$(예를 들어 $\{0, 1, 2, 3\}$ 위의 균등 확률공간에서 $R(\omega) = \omega$)에 대해서도 확률 생성함수의 (4)에 의해 $h_R(z) = \tfrac14(1 + z + z^2 + z^3)$이다. [[uniqueness-of-probability-generating-function|확률 생성함수가 분포를 정한다]]의 (3)에 의해 $V$와 $R$은 같은 분포를 갖는다.

2. 합의 생성함수의 (2)를 서로 독립인 $B_1, 2B_2, 4B_3$에 쓰면 $z \in [-1, 1]$에서
   $$
   \begin{aligned}
   &h_W(z) \\
   &\quad = \tfrac18 (1 + z)(1 + z^2)(1 + z^4) \\
   &\quad = \tfrac18 (1 + z + z^2 + \cdots + z^7)
   \end{aligned}
   $$
   이다. 둘째 등호는 $(1 + z + z^2 + z^3)(1 + z^4)$를 전개한 것이다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (4)의 (ii)에 의해 $0 \le k \le 7$에서 $P'(U = k) = \tfrac18$이므로, 확률 생성함수의 (4)에 의해 $h_U(z) = \tfrac18(1 + z + \cdots + z^7)$이다. 확률 생성함수가 분포를 정한다의 (3)에 의해 $W$와 $U$는 같은 분포를 갖는다. 곧 공평한 동전 세 번의 결과를 이진법의 세 자리로 읽으면 $0$부터 $7$까지의 수가 고르게 나온다.
:::

:::exercise[상관없지만 독립이 아닌 두 확률변수의 합]
$\Omega = \{0, 1, 2\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y = \chi_{\{1\}}$이라 하자.

1. $\operatorname{Cov}(X, Y) = 0$이지만 $X$와 $Y$가 독립이 아님을 보여라.
2. $h_{X+Y}(0) \ne h_X(0)\,h_Y(0)$임을 보여라. 곧 [[generating-function-of-a-sum|독립인 확률변수의 합의 생성함수]]의 (1)에서 독립을 "상관없다"로 바꿀 수 없다.
3. 그래도 $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$임을 직접 확인하여라.
:::

:::solution
$\Omega$가 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)과 [[variance|분산]]의 (1)의 (ii)에 의해 아래의 확률변수들의 기댓값과 분산이 있다.

1. $\mathbb{E}(X) = \tfrac{0 + 1 + 2}{3} = 1$, $\mathbb{E}(Y) = P(\{1\}) = \tfrac13$이다. $XY$는 $\omega = 1$에서 $1$, 나머지에서 $0$이므로 $\mathbb{E}(XY) = \tfrac13$이다. [[covariance-and-correlation|공분산과 상관계수]]의 (2)에 의해 $\operatorname{Cov}(X, Y) = \tfrac13 - 1 \cdot \tfrac13 = 0$이다. 한편 $\{X = 1\} \cap \{Y = 0\} = \emptyset$이므로 $P(X = 1, Y = 0) = 0$이지만 $P(X = 1)\,P(Y = 0) = \tfrac13 \cdot \tfrac23 \ne 0$이다. 따라서 [[independent-random-variables|독립인 확률변수]]의 두 함수의 독립의 정의에 의해 $X$와 $Y$는 독립이 아니다.

2. $X + Y$는 $\omega = 0, 1, 2$에서 차례로 $0, 2, 2$이므로 $P(X + Y = 0) = \tfrac13$이다. [[probability-generating-function|확률 생성함수]]의 (1)에 의해 $h_{X+Y}(0) = P(X + Y = 0) = \tfrac13$이고, $h_X(0)\,h_Y(0) = P(X = 0)\,P(Y = 0) = \tfrac13 \cdot \tfrac23 = \tfrac29$이다. $\tfrac13 \ne \tfrac29$이다.

3. $\mathbb{E}(X^2) = \tfrac{0 + 1 + 4}{3} = \tfrac53$이므로 분산의 (2)에 의해 $\operatorname{Var}(X) = \tfrac53 - 1 = \tfrac23$이다. $Y$는 성공 확률이 $\tfrac13$인 베르누이 분포를 따르므로 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}(Y) = \tfrac13 \cdot \tfrac23 = \tfrac29$이다. $X + Y$에 대해서는 $\mathbb{E}(X + Y) = \tfrac{0 + 2 + 2}{3} = \tfrac43$, $\mathbb{E}\bigl((X + Y)^2\bigr) = \tfrac{0 + 4 + 4}{3} = \tfrac83$이므로 $\operatorname{Var}(X + Y) = \tfrac83 - \tfrac{16}{9} = \tfrac89 = \tfrac23 + \tfrac29$이다. 이것은 [[variance-of-a-sum|합의 분산]]의 (1)이 말하는 대로이다. 분산의 덧셈에는 상관없다는 것으로 충분하지만, 생성함수의 곱셈에는 분포 전체에 대한 독립이 필요하다.
:::
