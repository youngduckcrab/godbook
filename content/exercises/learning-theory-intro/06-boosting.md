---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[에이다부스트를 손으로 세 번]
$X = \{1, 2, 3, 4, 5\}$이고 표본은 $x_i = i$, $(y_1, \dots, y_5) = (1, 1, -1, -1, 1)$이라 하자. $b_1$은 $x \le 2$에서만 $1$, $b_2$는 모든 점에서 $1$, $b_3$은 $x = 5$에서만 $1$이고, 나머지 점에서의 값은 $-1$이다.

1. $b_1, b_2, b_3$이 에이다부스트의 $3$회 실행임을 확인하고, $\varepsilon_1, \varepsilon_2, \varepsilon_3$과 무게 $D_2$, $D_3$을 구하라.
2. 투표 분류기 $h_g$가 다섯 점을 모두 맞춤을 보여라.
3. $Z_1Z_2Z_3$을 구하여 훈련 오차의 한계와 실제 훈련 오차를 견주어라.
:::

:::solution
1. [[adaboost|에이다부스트와 훈련 오차]]의 (2)로 무게를 고친다. $D_1$은 모두 $\frac15$이다.

   - $b_1$은 $5$에서만 틀리므로 $\varepsilon_1 = \frac15$이다. 맞은 점의 무게는 $2(1 - \varepsilon_1) = \frac85$로, 틀린 점의 무게는 $2\varepsilon_1 = \frac25$로 나눈다. $D_2 = \bigl(\frac18, \frac18, \frac18, \frac18, \frac12\bigr)$이다.
   - $b_2$는 $3$, $4$에서 틀리므로 $\varepsilon_2 = \frac14$이다. 맞은 점은 $\frac32$로, 틀린 점은 $\frac12$로 나누면 $D_3 = \bigl(\frac1{12}, \frac1{12}, \frac14, \frac14, \frac13\bigr)$이다.
   - $b_3$은 $1$, $2$에서 틀리므로 $\varepsilon_3 = \frac16$이다.

   세 오차가 모두 $0$보다 크고 $\frac12$보다 작으므로 이것은 $3$회 실행이다.

2. $\alpha_1 = \frac12\ln 4$, $\alpha_2 = \frac12\ln 3$, $\alpha_3 = \frac12\ln 5$이다. $g = \alpha_1b_1 + \alpha_2b_2 + \alpha_3b_3$의 값은
   $$
   \begin{aligned}
   g(1) = g(2) &= \alpha_1 + \alpha_2 - \alpha_3 \\
   &= \tfrac12\ln\tfrac{12}{5} > 0, \\
   g(3) = g(4) &= -\alpha_1 + \alpha_2 - \alpha_3 \\
   &= \tfrac12\ln\tfrac{3}{20} < 0, \\
   g(5) &= -\alpha_1 + \alpha_2 + \alpha_3 \\
   &= \tfrac12\ln\tfrac{15}{4} > 0
   \end{aligned}
   $$
   이다. 부호가 모두 $y_i$와 같으므로 $h_g$는 다섯 점을 모두 맞춘다.

3. 에이다부스트와 훈련 오차의 (1)의 $Z_t = 2\sqrt{\varepsilon_t(1 - \varepsilon_t)}$에 의해 $Z_1 = \frac45$, $Z_2 = \frac{\sqrt3}{2}$, $Z_3 = \frac{\sqrt5}{3}$이고
   $$
   Z_1Z_2Z_3 = \frac{2\sqrt{15}}{15} \approx 0.516
   $$
   이다. (4)의 한계로는 틀린 점이 많아야 둘이라는 것만 나오지만($\frac25 < 0.516 < \frac35$), 실제로는 하나도 틀리지 않는다.
:::

:::exercise[번갈아 나오는 라벨]
$n$이 홀수인 자연수이고 $X = \{1, \dots, n\}$, $x_i = i$, $y_i = (-1)^{i-1}$이라 하자. $0 \le j \le n$인 정수 $j$에 대하여 $x \le j$이면 $\tau_j(x) = 1$, $x > j$이면 $\tau_j(x) = -1$이라 하고 $\mathcal{B} = \{\tau_j, -\tau_j : 0 \le j \le n\}$이라 하자.

1. 모든 $i$에서 $p_i = \frac1n$인 $p$에 대하여 $\max_{b \in \mathcal{B}}(1 - 2\operatorname{werr}_s(p, b)) = \frac1n$임을 보여라.
2. 모든 $i$에서 $f(i) = \frac1ny_i$인 $f$가 $\operatorname{conv} \mathcal{B}$의 원소임을 보여라.
3. 모든 $p \in \operatorname{Mix}_n$에 대하여 $\operatorname{werr}_s(p, b) \le \frac12 - \gamma$인 $b \in \mathcal{B}$가 있는 가장 큰 실수 $\gamma$를 구하라.
4. $b_1, \dots, b_T \in \mathcal{B}$이고 $\alpha_1, \dots, \alpha_T$가 실수이며 $g = \sum_{t=1}^{T} \alpha_tb_t$가 모든 $i$에서 $y_ig(i) > 0$을 만족하면 $T \ge n - 1$임을 보여라.
:::

:::solution
$0 \le j \le n$일 때 $S_j = y_1 + \dots + y_j$라 하자($S_0 = 0$). $j$가 홀수이면 $S_j = 1$이고 짝수이면 $S_j = 0$이다. $n$이 홀수이므로 $S_n = 1$이다.

1. $\sum_{i=1}^{n} y_i\tau_j(i) = S_j - (S_n - S_j) = 2S_j - 1$이고, 이것은 $1$이나 $-1$이다. [[weak-learnability-and-margins|약한 분류기와 마진]]의 (1)에 의해 $b = \tau_j$와 $b = -\tau_j$에서 $1 - 2\operatorname{werr}_s(p, b)$의 값은 $\frac1n$과 $-\frac1n$을 하나씩 차지한다. 따라서 최댓값은 $\frac1n$이다.

2. $1 \le j \le n - 1$에 대한 $y_j\tau_j$와 상수함수 $\tau_n$은 모두 $\mathcal{B}$의 원소이고, 모두 $n$개이다. 그 평균을 $f$라 하자. $n - 1$은 짝수이므로 $S_{n-1} = 0$이고
   $$
   \begin{aligned}
   &nf(i) \\
   &\quad = 1 + \sum_{j=i}^{n-1} y_j - \sum_{j=1}^{i-1} y_j \\
   &\quad = 1 + (S_{n-1} - S_{i-1}) - S_{i-1} \\
   &\quad = 1 - 2S_{i-1}
   \end{aligned}
   $$
   이다. 둘째 줄의 합은 $i \le j$이면 $\tau_j(i) = 1$, $i > j$이면 $\tau_j(i) = -1$인 것에서 나온다. $i$가 홀수이면 이 값은 $1$, 짝수이면 $-1$이므로 $y_i$와 같다. $n = 1$이면 $f = \tau_1$이고 같은 결론이 성립한다.

3. 2의 $f$는 모든 $i$에서 $y_if(i) = \frac1n$을 만족한다. 약한 분류기와 마진의 (3)에 의해 $\gamma = \frac{1}{2n}$은 조건을 만족한다. 거꾸로 $\gamma$가 조건을 만족하면 1의 $p$에 대해서도 $1 - 2\operatorname{werr}_s(p, b) \ge 2\gamma$인 $b$가 있어야 하므로 $2\gamma \le \frac1n$이다. 답은 $\frac{1}{2n}$이다.

4. $1 \le i \le n - 1$인 $i$를 잡자. $b \in \mathcal{B}$가 $b(i) \ne b(i + 1)$을 만족하는 것은 $b = \tau_i$이거나 $b = -\tau_i$일 때뿐이다. $g(i)$와 $g(i + 1)$은 부호가 다르므로 $b_t(i) \ne b_t(i + 1)$인 $t$가 있고, 이 $b_t$는 $\tau_i$나 $-\tau_i$이다. 서로 다른 $i$에는 서로 다른 $t$가 대응하므로 $T \ge n - 1$이다.

이 표본에서는 $n$이 커질수록 약한 분류기의 이점은 작아지고, 모두 맞추는 데 필요한 투표자의 수는 늘어난다.
:::

:::exercise[모순되는 자료점이 있는 표본]
라벨의 집합이 $\{1, -1\}$인 길이 $n$인 표본 $s$에, 서로 겹치지 않는 번호의 쌍 $\{i_1, j_1\}, \dots, \{i_k, j_k\}$가 있어 $1 \le r \le k$인 모든 $r$에서 $x_{i_r} = x_{j_r}$이고 $y_{i_r} = -y_{j_r}$라 하자. $k \ge 1$이다.

1. $s$에서의 에이다부스트의 모든 $T$회 실행에서 $\prod_{t=1}^{T} Z_t \ge \dfrac{2k}{n}$임을 보여라.
2. 1의 실행에서 $\sum_{t=1}^{T} \gamma_t^2 \le \dfrac12\ln\dfrac{n}{2k}$임을 보여라. $\gamma > 0$이고 모든 $t$에서 $\gamma_t \ge \gamma$이면 $T$는 얼마 이하인가?
3. $n = 2k$이면 $s$에서의 에이다부스트의 실행이 하나도 없음을 보여라.
:::

:::solution
1. $g$를 그 실행의 $g$라 하자. $r$번째 쌍에서 $u = g(x_{i_r}) = g(x_{j_r})$라 하면, 이 쌍에 대한 $\exp(-y_ig(x_i))$ 둘의 합은 $\exp(u) + \exp(-u)$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $\exp(u) \ge 1 + u$이고 $\exp(-u) \ge 1 - u$이므로 이 합은 $2$ 이상이다. 쌍들은 겹치지 않고 나머지 항은 양수이므로 [[adaboost|에이다부스트와 훈련 오차]]의 (3)에 의해
   $$
   \begin{aligned}
   \prod_{t=1}^{T} Z_t &= \frac1n\sum_{i=1}^{n}\exp(-y_ig(x_i)) \\
   &\ge \frac{2k}{n}
   \end{aligned}
   $$
   이다.

2. 에이다부스트와 훈련 오차의 (1)과 (4)에 의해 $\prod_t Z_t = \prod_t\sqrt{1 - 4\gamma_t^2} \le \exp\bigl(-2\sum_t\gamma_t^2\bigr)$이다. 1과 합쳐 로그를 취하면 $\ln\frac{2k}{n} \le -2\sum_t\gamma_t^2$이고, 이것이 첫 결론이다. 모든 $t$에서 $\gamma_t \ge \gamma > 0$이면 $T\gamma^2 \le \frac12\ln\frac{n}{2k}$이므로
   $$
   T \le \frac{1}{2\gamma^2}\ln\frac{n}{2k}
   $$
   이다.

3. 실행이 있다면 2에 의해 $\sum_{t=1}^{T}\gamma_t^2 \le \frac12\ln 1 = 0$이다. 그러나 실행에서는 $0 < \varepsilon_t < \frac12$이므로 $\gamma_t > 0$이고 $T \ge 1$이다. 모순이다.

모순되는 쌍이 있으면 어떤 함수도 표본을 모두 맞추지 못한다. 그래서 일정한 이점을 가진 약한 분류기를 계속 얻을 수는 없고, 2는 그것이 몇 회까지 가능한지를 말한다.
:::

:::exercise[걸음을 고정한 부스팅]
$s$가 라벨의 집합이 $\{1, -1\}$인 길이 $n$인 표본이고 $0 < \gamma < \frac12$이라 하자. $\alpha = \frac12\ln\dfrac{1 + 2\gamma}{1 - 2\gamma}$로 두고, $D_1(i) = \frac1n$에서 시작해 $t = 1, \dots, T$에 대하여 차례로
$$
\varepsilon_t = \operatorname{werr}_s(D_t, b_t) \le \tfrac12 - \gamma
$$
인 함수 $b_t : X \to \{1, -1\}$을 고르고
$$
\begin{aligned}
&Z_t = \sum_{i=1}^{n} D_t(i)\exp(-\alpha y_ib_t(x_i)), \\
&D_{t+1}(i) \\
&\quad = \frac{D_t(i)\exp(-\alpha y_ib_t(x_i))}{Z_t}
\end{aligned}
$$
로 정한다. $\alpha$는 회마다 바뀌지 않고, $\varepsilon_t = 0$이어도 된다.

1. 모든 $t$에서 $Z_t \le \sqrt{1 - 4\gamma^2}$임을 보여라.
2. $b_t(x_i) = y_i$인 $t$의 개수가 $\frac T2$ 이하인 번호 $i$의 비율이 $(1 - 4\gamma^2)^{T/2}$ 이하임을 보여라.
3. $T > \dfrac{\ln n}{2\gamma^2}$이면 $b_1, \dots, b_T$의 무게 없는 다수결이 표본의 모든 점을 맞춤을 보여라.
:::

:::solution
1. 모든 $D_t(i)$는 양수이고 합은 $1$이다. 맞은 점에서는 $y_ib_t(x_i) = 1$, 틀린 점에서는 $-1$이므로
   $$
   \begin{aligned}
   Z_t &= (1 - \varepsilon_t)\exp(-\alpha) \\
   &\quad + \varepsilon_t\exp(\alpha) \\
   &= \exp(-\alpha) \\
   &\quad + \varepsilon_t\bigl(\exp(\alpha) - \exp(-\alpha)\bigr)
   \end{aligned}
   $$
   이다. $\alpha > 0$이므로 이것은 $\varepsilon_t$가 클수록 크고, $\varepsilon_t = \frac12 - \gamma$일 때의 값 이하이다. $\exp(\alpha) = \sqrt{\frac{1 + 2\gamma}{1 - 2\gamma}}$이므로 그 값은
   $$
   \begin{aligned}
   &\frac{1 + 2\gamma}{2}\sqrt{\frac{1 - 2\gamma}{1 + 2\gamma}} \\
   &\quad + \frac{1 - 2\gamma}{2}\sqrt{\frac{1 + 2\gamma}{1 - 2\gamma}} \\
   &= \sqrt{(1 + 2\gamma)(1 - 2\gamma)} \\
   &= \sqrt{1 - 4\gamma^2}
   \end{aligned}
   $$
   이다.

2. $G(i) = \sum_{t=1}^{T} b_t(x_i)$라 하자. 무게의 식을 $t = T, T-1, \dots, 1$의 차례로 풀면
   $$
   D_{T+1}(i) = \frac{\exp(-\alpha y_iG(i))}{nZ_1 \cdots Z_T}
   $$
   이고, $i$에 걸쳐 더하면 왼쪽의 합은 $1$이다. 따라서
   $$
   \begin{aligned}
   &\frac1n\sum_{i=1}^{n}\exp(-\alpha y_iG(i)) \\
   &\quad = Z_1 \cdots Z_T \le (1 - 4\gamma^2)^{T/2}
   \end{aligned}
   $$
   이다. $b_t(x_i) = y_i$인 $t$의 개수를 $m$이라 하면 $y_iG(i) = m - (T - m) = 2m - T$이다. $m \le \frac T2$이면 $y_iG(i) \le 0$이고 $\exp(-\alpha y_iG(i)) \ge 1$이므로, 그런 $i$의 비율은 왼쪽의 평균 이하이다.

3. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 - 4\gamma^2 \le \exp(-4\gamma^2)$이므로 2의 비율은 $\exp(-2\gamma^2T)$ 이하이고, $T$의 조건에 의해 이것은 $\frac1n$보다 작다. 비율은 $\frac1n$의 정수배이므로 $0$이다. 곧 모든 $i$에서 과반의 $b_t$가 $y_i$를 맞춘다.

[[weak-learnability-and-margins|약한 분류기와 마진]]의 (4)는 이런 함수들이 있다고 말한다. 이 문제는 그것을 하나씩 찾는 방법을 준다.
:::

:::exercise[부분공간은 점 몇 개로 적히는가]
$d$가 자연수이고 $X = \mathbb{R}^d$, $Y = \{0, 1\}$이라 하자. $\mathbb{R}^d$의 부분공간 $E$에 대하여 $E$에서 $1$, 나머지에서 $0$인 가설을 $c_E$라 하고, $\mathcal{H}$를 $c_E$ 전체의 집합이라 하자. $z = (z_1, \dots, z_d) \in Z^d$에 대하여 $\kappa(z)$를, 라벨이 $1$인 $z_j$의 입력들이 생성하는 부분공간 $F$에 대한 $c_F$라 하자. 라벨이 $1$인 것이 없으면 $F = \{0\}$이다.

1. $s \in Z^n$이고 $\operatorname{risk}_s(c_E) = 0$인 부분공간 $E$가 있으면, $\operatorname{risk}_s(\kappa(z_J)) = 0$인 $J \in \{1, \dots, n\}^d$가 있음을 보여라.
2. $\mu$가 $\mathcal{H}$로 실현가능하고 $n > d$, $0 < \delta < 1$이면, 확률 $1 - \delta$ 이상으로 $\operatorname{risk}_s(\kappa(z_J)) = 0$인 $J$가 있고 그런 모든 $J$에서
   $$
   \operatorname{risk}_\mu(\kappa(z_J)) \le \frac{d\ln n + \ln(1/\delta)}{n - d}
   $$
   임을 보여라.
3. $\operatorname{VCdim} \mathcal{H} = d$임을 보여라.
:::

:::solution
1. $s$에서 라벨이 $1$인 입력 전체가 생성하는 부분공간을 $F$라 하자. 그 입력은 모두 $E$에 들므로 $F \subseteq E$이다. 라벨이 $0$인 입력은 $E$에 들지 않으므로 $F$에도 들지 않는다. 따라서 $c_F$는 $s$의 모든 점을 맞춘다. 이제 $\kappa(z_J) = c_F$인 $J$를 찾으면 된다. 라벨이 $1$인 번호가 없으면 $F = \{0\}$이고 아무 $J$나 된다. 라벨이 $1$인 번호가 있다고 하자. 생성하는 열은 항을 몇 개 지워 기저로 만들 수 있으므로([[spanning-list-contains-basis|생성하는 열은 기저를 품는다]]) 그 입력 가운데 몇 개를 골라 $F$의 기저를 만들 수 있고, $F \subseteq \mathbb{R}^d$이므로 그 개수는 $d$ 이하이다. 그 번호들을 $J$에 적고 남은 자리는 라벨이 $1$인 번호 하나를 되풀이해 채운다. 이 입력들은 모두 $F$에 들고 $F$를 생성하므로 $\kappa(z_J) = c_F$이다.

2. $\operatorname{risk}_\mu(c_E) = 0$인 $E$를 잡으면 [[supervised-learning-problem|학습 문제와 위험]]의 (4)의 (ii)에 의해 확률 $1$로 $\operatorname{risk}_s(c_E) = 0$이고, 그때 1에 의해 $J$가 있다. 부등식은 [[sample-compression-bound|표본 압축 한계]]의 (2)를 $k = d$로 쓴 것이다. 확률이 $1$인 사건과 확률이 $1 - \delta$ 이상인 사건이 함께 일어날 확률은 $1 - \delta$ 이상이다.

3. 표준기저 $\{e_1, \dots, e_d\}$의 부분집합 $B$마다 $B$가 생성하는 부분공간을 $E$라 하면, $E$에 드는 표준기저의 원소는 꼭 $B$의 원소이다. 따라서 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 (6)에 의해 $\mathcal{H}$는 이 집합을 부수고 $\operatorname{VCdim} \mathcal{H} \ge d$이다. 거꾸로 $\mathcal{H}$가 서로 다른 점 $x_1, \dots, x_m$의 집합($m \ge 1$)을 부순다고 하자. 이 열이 일차종속이면 한 점 $x_j$가 나머지 점들의 생성에 든다($m = 1$이면 $x_1 = 0$이다). 나머지 점을 모두 포함하는 부분공간은 $x_j$도 포함하므로, $x_j$에서만 $0$인 무늬가 나오지 않는다. 이것은 모순이므로 열은 일차독립이고, [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (1)에 의해 $m \le d$이다.

부분공간은 무한히 많지만 표본에 맞는 것 하나를 적는 데에는 점 $d$개면 된다.
:::

:::exercise[조금 나은 규칙도 없는 가설류]
$X = \mathbb{N}$, $Y = \{0, 1\}$이고 $\mathcal{H}$를 값이 $1$인 점이 유한개뿐인 가설 전체의 집합이라 하자.

1. 모든 한 값 규칙 $\mathcal{W}$와 자연수 $m_0$, 실수 $\gamma > 0$에 대하여, $\mathcal{H}$로 실현가능하고
   $$
   \begin{aligned}
   &P_{\mu^{m_0}}\Bigl(\operatorname{risk}_\mu(\mathcal{W}(s)) \\
   &\qquad \le \frac12 - \gamma\Bigr) = 0
   \end{aligned}
   $$
   인 자료분포 $\mu$가 있음을 보여라.
2. $s = ((x_1, y_1), \dots, (x_n, y_n))$에 대하여 $\mathcal{W}(s)$를 다음과 같은 가설이라 하자. $x$가 $x_1, \dots, x_n$ 가운데 있으면 $x_i = x$인 가장 작은 $i$의 $y_i$를, 없으면 $0$을 $x$에서의 값으로 한다. $\mathcal{H}$로 실현가능한 모든 자료분포 $\mu$마다 자연수 $m_0$이 있어 $P_{\mu^{m_0}}\bigl(\operatorname{risk}_\mu(\mathcal{W}(s)) \le \frac14\bigr) > 0$임을 보여라.
3. 1과 2가 서로 어긋나지 않는 까닭을 말하라.
:::

:::solution
1. 그런 $\mu$가 없는 $\mathcal{W}$, $m_0$, $\gamma$가 있다고 하자. 그러면 $\mathcal{H}$로 실현가능한 모든 $\mu$에서 이 확률이 양수이므로 [[weak-learning-implies-pac-learning|약한 학습에서 PAC 학습으로]]의 가정이 성립하고, 그 항목의 (3)에 의해 $\operatorname{VCdim} \mathcal{H} < \infty$이다. 그러나 [[vc-dimension-examples|VC 차원의 예]]의 (4)에 의해 $\operatorname{VCdim} \mathcal{H} = \infty$이다. 모순이다.

2. $(T, \mu)$의 점 가운데 확률이 양수인 것의 집합을 $T_+$라 하자. $\mu$의 확률의 합은 $1$이므로, $T_+$의 유한 부분집합 $F$로서 $P_\mu(F) \ge \frac34$인 것이 있다. $m_0 = |F|$로 두고 $F$의 원소를 늘어놓은 표본을 $s_0$이라 하자. $\mu^{m_0}(s_0)$은 양수 $m_0$개의 곱이므로 양수이다. $h \in \mathcal{H}$가 $\operatorname{risk}_\mu(h) = 0$을 만족한다고 하면 [[supervised-learning-problem|학습 문제와 위험]]의 (2)에 의해 $(x, y) \in F$마다 $y = h(x)$이다. 따라서 $s_0$에서 입력이 같은 두 점은 없고, $\mathcal{W}(s_0)$은 $F$의 모든 점을 맞춘다. 그러므로 $\operatorname{risk}_\mu(\mathcal{W}(s_0)) \le 1 - P_\mu(F) \le \frac14$이다.

3. 2에서는 $\mu$를 먼저 정하고 그에 맞추어 $m_0$을 고른다. 1은 $m_0$을 먼저 정하면 그 $m_0$으로는 안 되는 $\mu$가 있다는 말이다. $\mu$의 확률이 많은 점에 흩어질수록 2의 $m_0$은 커져야 하고, 모든 $\mu$에 통하는 하나의 $m_0$은 없다.
:::

:::exercise[양쪽 문턱값으로 만든 투표의 위험]
$X = \mathbb{R}$이고, 실수 $a$에 대하여 $x \ge a$에서 $1$, $x < a$에서 $-1$인 함수를 $b_a$라 하자. $\mathcal{B} = \{b_a, -b_a : a \in \mathbb{R}\}$로 둔다.

1. 모든 자연수 $n$에서 $\operatorname{growth}_{\mathcal{B}}(n) = 2n$이고 $\operatorname{VCdim} \mathcal{B} = 2$임을 보여라.
2. $\mu$가 $\mathbb{R} \times \{1, -1\}$ 위의 자료분포이고 $0 < \delta < 1$, $0 < \theta \le \gamma < \frac12$이며
   $$
   T > \frac{\ln n}{-\ln\rho_\theta(\gamma)}
   $$
   라 하자. 확률 $1 - \delta$ 이상으로 다음이 성립함을 보여라. $b_1, \dots, b_T \in \mathcal{B}$가 $s$에서의 에이다부스트의 $T$회 실행이고 모든 $t$에서 $\gamma_t \ge \gamma$이면, 그 투표 분류기 $h_g$의 위험은
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h_g) \\
   &\quad \le \frac2\theta\sqrt{\frac{2\ln(2n)}{n}} + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
   을 만족한다.
3. $n \ge 2$이면 $\ln(2n)$이 $d = 2$일 때의 $d\ln(en/d)$보다 작음을 보여라.
:::

:::solution
1. [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 (1)에 의해 서로 다른 점 $x_1 < \dots < x_n$만 보면 된다. $b_a$가 남기는 무늬는 앞의 $j$개가 $-1$이고 나머지가 $1$인 것($0 \le j \le n$)이고, 모두 $n + 1$가지이다. $-b_a$가 남기는 무늬는 그 부호를 바꾼 $n + 1$가지이다. 두 쪽에 함께 나오는 무늬를 찾자. 앞의 것은 왼쪽에서 오른쪽으로 갈 때 값이 줄지 않고 뒤의 것은 늘지 않으므로, 함께 나오는 것은 값이 모두 같은 두 무늬뿐이다. $n \ge 1$이므로 그 둘은 서로 다르다. 따라서 무늬는 $2(n + 1) - 2 = 2n$가지이다. $2 \cdot 2 = 2^2$이고 $2 \cdot 3 < 2^3$이므로 [[vc-dimension|VC 차원]]의 (1)에 의해 $\operatorname{VCdim} \mathcal{B} = 2$이다.

2. [[generalization-of-voting-classifiers|투표 분류기의 일반화 한계]]의 (1)에 의해, 확률 $1 - \delta$ 이상으로 모든 $f \in \operatorname{conv} \mathcal{B}$에서
   $$
   \begin{aligned}
   &P_\mu(yf(x) \le 0) \\
   &\quad \le \operatorname{err}_s^\theta(f) + \frac2\theta\sqrt{\frac{2\ln(2n)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
   이다. 이런 $s$와 문제의 실행을 잡고 $f = g/(\alpha_1 + \dots + \alpha_T)$로 두자. $f \in \operatorname{conv} \mathcal{B}$이다. [[adaboost-margin-bound|에이다부스트의 마진]]의 (2)에 의해 $\rho_\theta(\gamma) < 1$이므로 $T$의 조건은 뜻이 있고, 같은 항목의 (3)에 의해 모든 $i$에서 $y_if(x_i) > \theta$이다. 따라서 $\operatorname{err}_s^\theta(f) = 0$이다. 또 $h_g(x) \ne y$이면 $yg(x) \le 0$이고 $yf(x) \le 0$이므로 $\operatorname{risk}_\mu(h_g) \le P_\mu(yf(x) \le 0)$이다. 둘을 합치면 된다.

3. $2\ln\frac{en}{2} = \ln\frac{e^2n^2}{4}$이다. $n \ge 2$이고 $e > 2$이므로 $\frac{e^2n^2}{4} > n^2 \ge 2n$이고, 로그는 순증가이다.

여기서는 성장함수를 직접 세어 얻은 한계가 VC 차원만 쓴 한계보다 낫다.
:::
