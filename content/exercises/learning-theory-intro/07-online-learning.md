---
written_by: Claude
status: reviewed
sources:
  - ref: hazan-online-convex-optimization
    loc: "1.3절의 Lemma 1.3 뒤의 논의 p.10 — 문제 '손실이 작은 전문가가 있을 때'와 관련된 주제(가장 잘하는 전문가의 틀린 횟수 L⋆ 로 쓴 가중 다수결의 한계. 이 문제는 지수 가중 알고리즘의 손실의 합을 다룬다)"
  - ref: orabona-online-learning
    loc: "7.17 Exercises, Problem 7.9 p.140 — 문제 '손실이 작은 전문가가 있을 때'와 관련된 주제(L⋆ 로 쓴 후회의 한계. Problem 7.9 는 시각마다 바뀌는 정칙화 함수를 쓰고, 이 문제는 η 를 고정한다)"
added: 2027-01-02
---

:::exercise[반씩 줄이기의 진행표]
$X = \{1, 2, 3\}$이고 가설 $h$를 값의 열 $h(1)h(2)h(3)$으로 적는다. $\mathcal{H} = \{000, 001, 011, 111, 101\}$이라 하자.

1. 열 $s = ((3, 1), (1, 0), (2, 1))$에서 $\mathcal{H}$의 반씩 줄이기의 예측과 맞는 가설의 개수를 차례로 적고, 틀린 횟수를 구하라.
2. $\mathcal{H}$로 실현되고 반씩 줄이기가 꼭 두 번 틀리는 길이 $2$인 열을 찾아라.
3. $\operatorname{Ldim} \mathcal{H} = 2$임을 보이고, $\mathcal{H}$로 실현되는 모든 열에서 많아야 한 번 틀리는 온라인 학습기가 없음을 보여라.
:::

:::solution
1. 처음에 $V = \mathcal{H}$이고 가설은 $5$개이다.

   - $x_1 = 3$에서 값이 $1$인 가설은 $4$개, $0$인 가설은 $1$개이므로 예측은 $1$이다. 정답도 $1$이고 $V = \{001, 011, 111, 101\}$이 남는다.
   - $x_2 = 1$에서 값이 $1$인 가설과 $0$인 가설이 $2$개씩이므로 예측은 $1$이다. 정답은 $0$이므로 틀렸고 $V = \{001, 011\}$이 남는다.
   - $x_3 = 2$에서 $1$개씩이므로 예측은 $1$이다. 정답도 $1$이고 $V = \{011\}$이 남는다.

   맞는 가설의 개수는 $5, 4, 2, 1$로 줄고, 틀린 횟수는 $1$이다.

2. $((1, 1), (2, 0))$이 그런 열이다. $x = 1$에서 값이 $1$인 가설은 $2$개, $0$인 가설은 $3$개이므로 예측은 $0$이고 틀린다. $V = \{111, 101\}$이 남는다. $x = 2$에서 $1$개씩이므로 예측은 $1$이고 다시 틀린다. 이 열은 $101$로 실현된다.

3. $\mathcal{H}_{1 \to 0} = \{000, 001, 011\}$과 $\mathcal{H}_{1 \to 1} = \{111, 101\}$은 가설을 둘 이상 가지므로, [[littlestone-dimension|리틀스톤 차원]]의 (2)에 의해 두 집합의 리틀스톤 차원은 $1$ 이상이다. 같은 항목의 (3)에 의해 $\operatorname{Ldim} \mathcal{H} \ge 2$이다. (5)에 의해 $\operatorname{Ldim} \mathcal{H} \le \log_2 5 < 3$이므로 $\operatorname{Ldim} \mathcal{H} = 2$이다. [[standard-optimal-algorithm|표준 최적 알고리즘]]의 (3)에 의해, 실현되는 모든 열에서 많아야 $M$번 틀리는 학습기가 있는 가장 작은 $M$은 $2$이다. 따라서 $M = 1$인 학습기는 없다.
:::

:::exercise[후회의 한계에 꼭 이르는 네 걸음]
$K = [0, 1]$이고 $f_t(w) = |w - a_t|$, $(a_1, a_2, a_3, a_4) = (1, 1, 0, 1)$이라 하자. $w_1 = 0$, 모든 $t$에서 $\eta_t = \frac12$로 온라인 경사하강법을 쓴다. $\mathbb{R}$ 위의 함수의 부분기울기를 실수로 본다.

1. $z_1 = -1$, $z_2 = -1$, $z_3 = 1$, $z_4 = -1$로 둘 수 있음을 보이고 $w_2$, $w_3$, $w_4$를 구하라.
2. 네 손실의 합과, $K$의 한 점에 머물 때의 손실의 합의 최솟값을 구하라.
3. $D = G = 1$, $T = 4$일 때 $\operatorname{Regret}_T(u) \le DG\sqrt T$가 어떤 $u \in K$에서 등식이 됨을 확인하라.
:::

:::solution
1. $K$ 위에서 $a_t = 1$이면 $f_t(w) = 1 - w$이므로 모든 점에서 $-1$이 부분기울기이고, $a_t = 0$이면 $f_t(w) = w$이므로 모든 점에서 $1$이 부분기울기이다. 일차함수에서는 부분기울기의 부등식이 등식이 되기 때문이다. 점이 $K$를 벗어나지 않으면 사영은 아무것도 바꾸지 않으므로
   $$
   \begin{aligned}
   w_2 &= 0 + \tfrac12 = \tfrac12, \\
   w_3 &= \tfrac12 + \tfrac12 = 1, \\
   w_4 &= 1 - \tfrac12 = \tfrac12
   \end{aligned}
   $$
   이다.

2. 손실은 차례로 $1, \frac12, 1, \frac12$이고 합은 $3$이다. $u \in K$에 머물면 손실의 합은 $3(1 - u) + u = 3 - 2u$이고, $u = 1$에서 최솟값 $1$을 갖는다.

3. $u = 1$이면 $\operatorname{Regret}_4(1) = 3 - 1 = 2$이고 $DG\sqrt T = 2$이다. $K$의 두 점의 거리는 $1$ 이하이고 $|z_t| = 1$이며 걸음 $\frac12$은 $\frac{D}{G\sqrt T}$이므로, 이것은 [[online-gradient-descent|온라인 경사하강법]]의 (3)이 적용되는 경우이다. 곧 $T = 4$에서는 (3)의 한계를 더 작은 수로 바꿀 수 없다.
:::

:::exercise[1의 개수가 정해진 가설]
$X$가 원소를 $m$개 갖는 집합이고 $r$가 $0 \le r \le m$인 정수라 하자($m \ge 1$). $\mathcal{H}$를 값이 $1$인 점이 꼭 $r$개인 가설 전체의 집합이라 하자.

1. $\mathcal{H}$로 실현되는 모든 열에서 많아야 $r$번 틀리는 온라인 학습기와, 많아야 $m - r$번 틀리는 온라인 학습기를 만들어라.
2. $\operatorname{Ldim} \mathcal{H} = \min\{r, m - r\}$임을 보여라.
3. $m = 6$, $r = 3$일 때 반씩 줄이기의 정리가 주는 틀린 횟수의 한계와 2의 값을 견주어라.
:::

:::solution
1. 앞에 나온 점이 다시 나오면 그때 들은 라벨로 예측하고, 처음 나온 점에서는 늘 $0$이라고 예측하는 학습기를 생각하자. 실현되는 열에서는 같은 점의 라벨이 늘 같으므로 다시 나온 점에서는 틀리지 않는다. 처음 나온 점에서 틀리면 그 점의 라벨은 $1$이고, 열을 실현하는 가설의 값이 $1$인 점은 $r$개이므로 그런 일은 많아야 $r$번이다. 처음 나온 점에서 늘 $1$이라고 예측하는 학습기는 같은 까닭으로 많아야 $m - r$번 틀린다.

2. $\mathcal{H}$는 공집합이 아니다. 1과 [[standard-optimal-algorithm|표준 최적 알고리즘]]의 (3)에 의해 $\operatorname{Ldim} \mathcal{H}$는 $r$ 이하이고 $m - r$ 이하이다.

   $D = \min\{r, m - r\}$라 하자. $D \le m$이므로 서로 다른 점 $x_1, \dots, x_D \in X$를 잡을 수 있다. 길이가 $t - 1$인 모든 열에 점 $x_t$를 두어 깊이 $D$인 이진 나무를 만들자. $y \in \{0, 1\}^D$에서 $1$의 개수를 $j$라 하면 $0$의 개수는 $D - j$이다. $j \le D \le r$이고 $D - j \le D \le m - r$이므로 $0 \le r - j \le m - D$이다. 따라서 $x_1, \dots, x_D$가 아닌 $m - D$개의 점 가운데 $r - j$개를 고를 수 있다. 모든 $t$에서 $h(x_t) = y_t$이고, 나머지 점 가운데 고른 점에서만 $1$인 $h$는 $\mathcal{H}$의 원소이다. 그러므로 이 나무는 $\mathcal{H}$로 부서지고 $\operatorname{Ldim} \mathcal{H} \ge D$이다. $D = 0$이면 이 말은 $\mathcal{H} \ne \emptyset$이라는 것이다.

3. $|\mathcal{H}| = C(6, 3) = 20$이고 $2^4 < 20 < 2^5$이므로, [[online-classification-and-halving|온라인 분류와 반씩 줄이기]]의 (1)이 주는 한계는 $4$번이다. $\operatorname{Ldim} \mathcal{H} = 3$이므로 많아야 $3$번 틀리는 학습기가 있고, 이보다 나은 것은 없다.
:::

:::exercise[두 가설류를 합치면]
$\mathcal{G}$와 $\mathcal{H}$가 $X$ 위의 공집합이 아닌 가설류이고 $\operatorname{Ldim} \mathcal{G} < \infty$, $\operatorname{Ldim} \mathcal{H} < \infty$라 하자.

1. $\operatorname{Ldim}(\mathcal{G} \cup \mathcal{H}) \le \operatorname{Ldim} \mathcal{G} + \operatorname{Ldim} \mathcal{H} + 1$임을 보여라.
2. 1에서 등호가 성립하는 예를 들어라.
3. $\mathcal{H}_1, \dots, \mathcal{H}_k$가 리틀스톤 차원이 $D$ 이하인 공집합이 아닌 가설류이면 그 합집합의 리틀스톤 차원은 $k(D + 1) - 1$ 이하임을 보여라.
:::

:::solution
1. $\mathcal{L}_G$와 $\mathcal{L}_H$를 $\mathcal{G}$와 $\mathcal{H}$의 표준 최적 알고리즘이라 하자. 온라인 학습기 $\mathcal{L}$을, $\mathcal{H}[r] \ne \emptyset$이면 $\mathcal{L}(r, x) = \mathcal{L}_H(r, x)$로, $\mathcal{H}[r] = \emptyset$이면 $\mathcal{L}(r, x) = \mathcal{L}_G(r, x)$로 정한다. 곧 $\mathcal{H}$에 맞는 가설이 있는 동안은 $\mathcal{H}$를 믿고, 없어지면 $\mathcal{G}$로 옮긴다.

   $s = ((x_1, y_1), \dots, (x_T, y_T))$가 $\mathcal{G} \cup \mathcal{H}$로 실현된다고 하자. $\mathcal{H}[s] \ne \emptyset$이면 처음 몇 항으로 된 모든 열 $r$에서도 $\mathcal{H}[r] \ne \emptyset$이므로 $\mathcal{L}$의 예측은 $\mathcal{L}_H$의 예측과 같다. [[standard-optimal-algorithm|표준 최적 알고리즘]]의 (1)에 의해 틀린 횟수는 $\operatorname{Ldim} \mathcal{H}$ 이하이다.

   $\mathcal{H}[s] = \emptyset$이면 $s$는 $\mathcal{G}$로 실현된다. 처음 $j$개의 항으로 된 열 $r$에서 $\mathcal{H}[r] = \emptyset$인 가장 작은 $j$를 잡자. $\mathcal{H} \ne \emptyset$이므로 $j \ge 1$이다.

   - 처음 $j - 1$개의 항으로 된 열은 $\mathcal{H}$로 실현되므로, 거기서 틀린 횟수는 $\operatorname{Ldim} \mathcal{H}$ 이하이다.
   - $j$번째에서는 많아야 한 번 틀린다.
   - $t > j$이면 $\mathcal{L}$의 $t$번째 예측은 $s$에서의 $\mathcal{L}_G$의 $t$번째 예측과 같다. $s$가 $\mathcal{G}$로 실현되므로, 여기서 틀린 횟수는 $\operatorname{Ldim} \mathcal{G}$ 이하이다.

   어느 경우에나 $\mathcal{L}$이 틀린 횟수는 $\operatorname{Ldim} \mathcal{G} + \operatorname{Ldim} \mathcal{H} + 1$ 이하이다. 표준 최적 알고리즘의 (3)에 의해 $\operatorname{Ldim}(\mathcal{G} \cup \mathcal{H})$는 유한하고 이 수 이하이다.

2. $\mathcal{G}$가 값이 늘 $0$인 가설 하나, $\mathcal{H}$가 값이 늘 $1$인 가설 하나로 이루어졌다고 하자. [[littlestone-dimension|리틀스톤 차원]]의 (2)에 의해 두 차원은 $0$이고, 가설이 둘인 $\mathcal{G} \cup \mathcal{H}$의 차원은 $0$이 아니다. 1에 의해 그 차원은 $1$ 이하이므로 $1$이고, 등호가 성립한다.

3. $k$에 대한 귀납법을 쓴다. $k = 1$이면 가정이다. $k$개에서 성립하면 $k + 1$개의 합집합의 차원은 1에 의해
   $$
   \begin{aligned}
   &\bigl(k(D + 1) - 1\bigr) + D + 1 \\
   &\quad = (k + 1)(D + 1) - 1
   \end{aligned}
   $$
   이하이다.
:::

:::exercise[손실이 작은 전문가가 있을 때]
$\eta > 0$이고 $p_1, \dots, p_T$가 손실 $\ell_t(i) \in [0, 1]$에 대한 지수 가중 알고리즘의 분포라 하자.

1. $0 \le a \le 1$이면 $\exp(-\eta a) \le 1 - (1 - \exp(-\eta))a$임을 보여라.
2. 모든 전문가 $i$에서
   $$
   \sum_{t=1}^{T} \langle p_t, \ell_t \rangle \le \frac{\eta L_T(i) + \ln K}{1 - \exp(-\eta)}
   $$
   임을 보여라.
3. $\eta = \ln 2$일 때 2를 쓰고, 한 번도 손실을 입지 않는 전문가가 있으면 손실의 합이 $T$와 관계없는 수 이하임을 보여라. [[hedge-algorithm|지수 가중 알고리즘]]의 (2)의 한계와 견주어라.
:::

:::solution
1. $a = (1 - a) \cdot 0 + a \cdot 1$이고 $\exp$는 볼록이므로([[strongly-convex-function|강볼록 함수]]의 (6)의 (iii))
   $$
   \begin{aligned}
   &\exp(-\eta a) \\
   &\ \le (1 - a)\exp(0) + a\exp(-\eta) \\
   &\ = 1 - (1 - \exp(-\eta))a
   \end{aligned}
   $$
   이다.

2. $c = 1 - \exp(-\eta) > 0$으로 두고 $W_t = \sum_{j=1}^{K}\exp(-\eta L_t(j))$라 하자. $W_0 = K$이다. $\exp(-\eta L_t(j)) = \exp(-\eta L_{t-1}(j))\exp(-\eta\ell_t(j))$이므로 1과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해
   $$
   \begin{aligned}
   \frac{W_t}{W_{t-1}} &= \sum_{j=1}^{K} p_t(j)\exp(-\eta\ell_t(j)) \\
   &\le \sum_{j=1}^{K} p_t(j)(1 - c\,\ell_t(j)) \\
   &= 1 - c\,\langle p_t, \ell_t \rangle \\
   &\le \exp(-c\,\langle p_t, \ell_t \rangle)
   \end{aligned}
   $$
   이다. $t = 1, \dots, T$에 걸쳐 곱하면
   $$
   \begin{aligned}
   &\exp(-\eta L_T(i)) \le W_T \\
   &\quad \le K\exp\Bigl(-c\sum_{t=1}^{T}\langle p_t, \ell_t \rangle\Bigr)
   \end{aligned}
   $$
   이다. 로그를 취하면 $c\sum_t\langle p_t, \ell_t \rangle \le \eta L_T(i) + \ln K$이고, $c$로 나누면 된다.

3. $\eta = \ln 2$이면 $1 - \exp(-\eta) = \frac12$이므로 모든 $i$에서
   $$
   \begin{aligned}
   &\sum_{t=1}^{T}\langle p_t, \ell_t \rangle \\
   &\quad \le (2\ln 2)L_T(i) + 2\ln K
   \end{aligned}
   $$
   이다. $L_T(i) = 0$인 $i$가 있으면 오른쪽은 $2\ln K$이고 $T$와 관계없다. 지수 가중 알고리즘의 (2)는 이때 $\sqrt{(T\ln K)/2}$를 주고, $K \ge 2$이면 이 수는 $T$가 커질 때 얼마든지 커진다. 그 대신 여기서는 $L_T(i)$ 앞에 $1$보다 큰 수 $2\ln 2$가 붙으므로, 가장 좋은 전문가의 손실이 $T$에 비례해 커질 때에는 $T$가 크면 (2)의 한계가 더 낫다.
:::

:::exercise[세 번 맞히는 가장 좋은 규칙]
길이 $3$인 예측의 규칙을 생각한다. $\hat{y}_1 = \frac12$이라 하고, $y_1 = 1$이면 $\hat{y}_2 = \frac34$, $y_1 = 0$이면 $\hat{y}_2 = \frac14$이라 하자. 또 $y_1 = y_2$이면 $\hat{y}_3 = y_1$, $y_1 \ne y_2$이면 $\hat{y}_3 = \frac12$이라 하자.

1. 모든 $y \in \{0, 1\}^3$에서 $\operatorname{reg}(y) = \frac34$임을 보여라.
2. 길이 $3$인 어떤 예측의 규칙도 모든 $y$에서 $\operatorname{reg}(y) < \frac34$일 수는 없음을 보여라.
3. [[lower-bound-for-online-regret|온라인 후회의 하한]]의 (2)의 마지막 부등식이 $T = 3$에서 주는 수를 2와 견주어라.
:::

:::solution
1. $0$과 $1$을 모두 바꾸면 예측 $\hat{y}_t$는 $1 - \hat{y}_t$로 바뀌고 손실과 $\min\{\sum_t y_t, 3 - \sum_t y_t\}$는 변하지 않는다. 따라서 $y_1 = 1$인 네 경우만 보면 된다.

   | $y$ | 세 손실 | 좋은 쪽의 손실 | 후회 |
   |---|---|---|---|
   | $(1, 1, 1)$ | $\frac12, \frac14, 0$ | $0$ | $\frac34$ |
   | $(1, 1, 0)$ | $\frac12, \frac14, 1$ | $1$ | $\frac34$ |
   | $(1, 0, 1)$ | $\frac12, \frac34, \frac12$ | $1$ | $\frac34$ |
   | $(1, 0, 0)$ | $\frac12, \frac34, \frac12$ | $1$ | $\frac34$ |

2. 온라인 후회의 하한의 (2)에 의해, 어떤 규칙에서도 여덟 개의 $y$에 대한 $\operatorname{reg}(y)$의 평균은 $\frac12\mathbb{E}(|Q|)$이다. $Q$는 서로 독립인 공정한 부호 셋의 합이다. 부호 셋이 모두 같을 확률은 $\frac28$이고 이때 $|Q| = 3$이다. 그 밖에는 $|Q| = 1$이다. 따라서
   $$
   \mathbb{E}(|Q|) = \frac28 \cdot 3 + \frac68 \cdot 1 = \frac32
   $$
   이고 평균은 $\frac34$이다. 평균이 $\frac34$이므로 $\operatorname{reg}(y) \ge \frac34$인 $y$가 있다.

3. $T = 3$이면 그 부등식은 $\frac12\sqrt{\frac33} = \frac12$을 준다. 실제로 피할 수 없는 후회는 $\frac34$이다. 1의 규칙은 모든 $y$에서 이 값에 이르므로 가장 좋은 규칙이고, 그 후회는 어느 $y$에서나 평균과 같다.
:::

:::exercise[너무 빨리 줄어드는 걸음]
$N$이 자연수이고 $T = 3N$, $K = [-1, 1]$이라 하자. $t \le N$이면 $f_t(w) = w$, $t > N$이면 $f_t(w) = -w$이다. $w_1 = -1$, $\eta_t = \frac1t$로 온라인 경사하강법을 쓴다.

1. $2$ 이상인 모든 자연수 $r$에서 $\frac1r \le \ln\frac{r}{r - 1}$이고, $\ln 2 < 0.7$, $\ln 3 < 1.1$임을 보여라.
2. $t \le N + 1$이면 $w_t = -1$이고, $N + 1 \le t \le 3N$이면 $w_t = -1 + \sum_{r=N+1}^{t-1}\frac1r$임을 보여라.
3. $\operatorname{Regret}_T(1) \ge \dfrac T{15}$임을 보여라.
4. 이 결과가 [[online-gradient-descent|온라인 경사하강법]]의 (5)와 어긋나지 않는 까닭을 말하고, 같은 함수들에서 후회가 $\sqrt T$의 상수배 이하인 걸음을 하나 들어라.
:::

:::solution
1. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 - \frac1r \le \exp\bigl(-\frac1r\bigr)$이다. 로그를 취하면 $\ln\frac{r - 1}{r} \le -\frac1r$이고, 부호를 바꾸면 첫 부등식이다. [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해
   $$
   \begin{aligned}
   &\exp(0.7) \\
   &\quad \ge 1 + 0.7 + \frac{0.49}{2} + \frac{0.343}{6} \\
   &\quad > 2.002, \\
   &\exp(1.1) \\
   &\quad \ge \sum_{n=0}^{5}\frac{(1.1)^n}{n!} > 3.001
   \end{aligned}
   $$
   이므로 $\ln 2 < 0.7$이고 $\ln 3 < 1.1$이다.

2. 일차함수의 부분기울기로 그 기울기를 쓴다. $K$의 끝점에서도 이것은 부분기울기이다. $t \le N$이고 $w_t = -1$이면 $w_t - \frac1t < -1$이므로 사영한 점은 $-1$이다. 따라서 $w_1 = \dots = w_{N+1} = -1$이다. $t > N$이면 사영하기 전의 점은 $w_t + \frac1t$이다. $N + 1 \le t \le 3N$이면 1에 의해
   $$
   \begin{aligned}
   \sum_{r=N+1}^{t-1}\frac1r &\le \sum_{r=N+1}^{t-1}\ln\frac{r}{r - 1} \\
   &= \ln\frac{t - 1}{N} < \ln 3 < 1.1
   \end{aligned}
   $$
   이므로 $-1 + \sum_{r=N+1}^{t-1}\frac1r < 1$이다. 곧 $t$가 $3N$이 될 때까지 점은 $1$에 이르지 않고 사영은 아무것도 바꾸지 않는다. $t$에 대한 귀납법으로 주장이 나온다.

3. $N + 1 \le t \le 3N$일 때 $h_t = \sum_{r=N+1}^{t-1}\frac1r$이라 하자. 처음 $N$번의 손실의 합은 $-N$이고, $t > N$이면 손실은 $-w_t = 1 - h_t$이다. 2의 계산에서 $t \le 2N$이면 $h_t \le \ln\frac{2N - 1}{N} < \ln 2 < 0.7$이고, $2N < t \le 3N$이면 $h_t < 1.1$이다. 따라서 뒤의 $2N$번의 손실의 합은
   $$
   2N - 0.7N - 1.1N = 0.2N
   $$
   이상이다. $u = 1$에 머물면 손실의 합은 $N - 2N = -N$이므로
   $$
   \begin{aligned}
   \operatorname{Regret}_T(1) &\ge -N + 0.2N + N \\
   &= \frac N5 = \frac T{15}
   \end{aligned}
   $$
   이다.

4. (5)는 모든 $f_t$가 강볼록이라고 가정한다. 일차함수는 [[convex-function|볼록함수]]의 (5)의 (i)에 의해 순볼록이 아니므로 어떤 $\lambda > 0$으로도 강볼록이 아니다. $K$의 두 점의 거리는 $2$ 이하이고 부분기울기의 크기는 $1$이므로, 온라인 경사하강법의 (4)에 의해 $\eta_t = \frac{2}{\sqrt t}$로 두면 모든 $u \in K$에서 $\operatorname{Regret}_T(u) \le 3\sqrt T$이다. 걸음 $\frac1t$은 너무 빨리 줄어서, 처음 $N$번에 배운 방향을 그 뒤의 $2N$번 동안에도 되돌리지 못한다.
:::

:::exercise[퍼셉트론이 틀린 횟수에서 위험으로]
$V$가 실수 위의 내적공간이고 $\mu$가 $V \times \{1, -1\}$ 위의 자료분포, $(T, \mu)$가 그 표본공간이라 하자. $\lVert u \rVert = 1$인 $u \in V$와 양수 $R$, $\gamma$가 있어 모든 $(x, y) \in T$에서 $\lVert x \rVert \le R$이고 $y\langle u, x \rangle \ge \gamma$라고 하자. $s \in T^n$에 퍼셉트론 알고리즘을 쓸 때의 벡터를 $w_1, \dots, w_n$, 실수 횟수를 $M(s)$라 하고, $w \in V$에 대하여 $q(w) = P_\mu(y\langle w, x \rangle \le 0)$이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\Bigl(\frac1n\sum_{t=1}^{n} q(w_t)\Bigr) \\
   &\quad = \frac{\mathbb{E}_{\mu^n}(M)}{n} \le \frac{R^2}{n\gamma^2}
   \end{aligned}
   $$
2. $0 < \delta < 1$이면 확률 $1 - \delta$ 이상으로 $q(w_t) \le \dfrac{R^2}{\delta n\gamma^2}$인 $t \in \{1, \dots, n\}$이 있음을 보여라.
:::

:::solution
1. $s \in T^n$에 대하여 $y_t\langle w_t, x_t \rangle \le 0$이면 $g_t(s) = 1$, 아니면 $g_t(s) = 0$이라 하자. $M = g_1 + \dots + g_n$이다. $w_t$는 $z_1, \dots, z_{t-1}$만으로, $g_t$는 $z_1, \dots, z_t$만으로 정해진다. 먼저
   $$
   \mathbb{E}_{\mu^n}(g_t) = \mathbb{E}_{\mu^n}(q(w_t))
   $$
   임을 보이자. [[supervised-learning-problem|학습 문제와 위험]]의 (5)의 (iii)을 쓴다. 처음 몇 좌표만으로 정해지는 유계인 함수에 이것을 쓰면, 나머지 좌표에 걸친 기댓값은 그 함수의 값을 바꾸지 않으므로 처음 몇 좌표에 대한 기댓값만 남는다.

   $t = 1$이면 $w_1 = 0_V$이므로 모든 $(x, y)$에서 $y\langle w_1, x \rangle = 0$이고, $g_1$과 $q(w_1)$은 모두 $1$이다. $t \ge 2$라 하자. $\mathbb{E}_{\mu^n}(g_t) = \mathbb{E}_{\mu^t}(g_t)$이고, $t = (t - 1) + 1$로 나누면 $(z_1, \dots, z_{t-1})$을 고정했을 때 $z_t$에 걸친 $g_t$의 기댓값은 $q(w_t)$이다. 따라서
   $$
   \begin{aligned}
   \mathbb{E}_{\mu^t}(g_t) &= \mathbb{E}_{\mu^{t-1}}(q(w_t)) \\
   &= \mathbb{E}_{\mu^n}(q(w_t))
   \end{aligned}
   $$
   이다.

   $t = 1, \dots, n$에 걸쳐 더하고 $n$으로 나누면 [[linearity-of-expectation|기댓값의 선형성]]의 (5)에 의해 등식이 나온다. 모든 $s \in T^n$에서 [[perceptron-mistake-bound|퍼셉트론의 실수 한계]]의 (1)에 의해 $M(s) \le R^2/\gamma^2$이므로 부등식도 나온다.

2. $B(s) = \frac1n\sum_{t=1}^{n} q(w_t)$는 $0$ 이상이고, 1에 의해 그 기댓값은 $\frac{R^2}{n\gamma^2}$ 이하이다. $a = \frac{R^2}{\delta n\gamma^2} > 0$으로 두면 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)에 의해 $P_{\mu^n}(B \ge a) \le \delta$이다. $B(s) < a$이면 평균이 $a$보다 작으므로 $q(w_t) < a$인 $t$가 있다.

어느 $t$인지는 이 계산이 말해 주지 않는다. 1은 $t$를 고르게 뽑으면 평균적으로 좋다는 말이기도 하다.
:::
