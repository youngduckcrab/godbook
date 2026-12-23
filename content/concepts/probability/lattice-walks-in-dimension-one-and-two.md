---
title: 1차원과 2차원 격자의 걷기
title_en: Random Walks on the One- and Two-Dimensional Lattices
aliases: [1차원 격자의 걷기, 2차원 격자의 걷기, 평면 격자의 되돌아옴, 정수 위의 걷기의 되돌아옴, recurrence in the plane, simple random walk on Z^2, one- and two-dimensional lattice walks]
kind: theorem
field: probability
msc: ["60J10", "60G50", "31C20"]
level: undergrad
summary: 정수 직선과 평면 격자의 무작위 걷기가 되돌아온다는 것을 두 가지로 증명한다. 하나는 원점을 둘러싼 층으로 무한까지의 저항이 유계가 아님을 보이는 것이고, 다른 하나는 시각 2m 에 원점에 있을 확률을 정확히 구해 그 급수가 발산함을 보이는 것이다. 정수 직선의 경로가 1 과 −1 의 열과 일대일로 대응하고 확률이 균등 분포가 된다는 것도 보인다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, effective-conductance, cut-bound-for-effective-resistance, recurrent-network, renewal-equation-for-returns, escape-to-infinity, half-line-and-tree-networks, sums-of-random-signs, central-binomial-coefficient-and-wallis, harmonic-series-diverges, binomial-coefficient, uniform-distribution, product-probability-space, number-of-functions, finite-sum-of-reals, telescoping-sum, sum-over-a-finite-set, counting-by-fibres, series-indexed-from-zero, comparison-of-infinite-networks, injective-surjective-bijective, power-of-a-real-number, square-root-exists, absolute-value, even-and-odd]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.1.7 One Dimension is easy, but what about higher dimensions? (p.70–72); 2.2.3 The plane is easy (p.75–77), Exercise 2.2.2 (p.77); 2.3.2 Simple random walk in one dimension (p.94–95), Exercise 2.3.2 (p.95); 2.3.3 Simple random walk in two dimensions (p.95–96), Exercise 2.3.6 (p.96); 2.3.6 Simple random walk in two dimensions is the same as two independent one-dimensional random walks (p.99–100); 2.3.7 Simple random walk in three dimensions is not the same as three independent random walks (p.100–101)"
    checked: original
    note: "출처의 두 증명을 모두 따른다. (1)의 (i)은 p.70 이 무한한 한 줄의 저항이 무한대라고 한 것이다. (2)는 p.75–77 의 것이다. 출처는 원점 둘레의 정사각형 위의 점들을 묶어 저항 1/(8n + 4) 를 차례로 이은 회로망을 얻고, 그 합이 발산하며 원래 회로망의 저항은 더 클 수밖에 없다고 한다. 이 항목은 점을 묶는 대신 절단의 어림을 썼고 합이 같다. (4)는 p.94–96 의 것이다. 출처는 1차원에서 u_2n = C(2n, n)/2^(2n), 2차원에서 이항계수의 제곱의 합으로 그 제곱을 얻고, 스털링 공식으로 1/√(πn), 1/(πn) 에 가깝다는 것에서 급수의 발산을 말한다. p.99–100 은 축을 45도 돌리면 2차원의 걷기가 서로 독립인 두 1차원 걷기와 같다고 설명한다. (4)의 둘째 등식의 증명이 이 대응이다. 이 항목은 어림 대신 부등식 C(2m, m) ≥ 4^m/√(π(m + 1/2)) 를 쓴다. p.72 는 원점과의 거리가 3 인 점들을 0 으로 둔 2차원 격자의 전압을 적는데, 예 '한 변에 점이 셋인 정사각형'은 다른 모양의 유한집합에서 한 같은 종류의 계산이다. Exercise 2.2.2(p.77)는 그 격자에서 점을 묶어 얻은 어림을 정확한 값과 견주게 하는데, 이 예가 3/8 과 1/3 을 견주는 것과 같다. 예 '두 좌표가 함께 움직이는 걷기'는 p.99–100 의 서로 독립인 두 걷기를 격자의 점에 놓은 것이다. 반례 '세 좌표로 옮긴 등식'은 2.3.7 의 내용이다. 출처는 독립인 세 걷기가 원점에 있을 확률이 1차원의 세제곱이라 3차원 격자의 걷기와 맞지 않고, 다음 자리가 여덟 가지라고 적는다. Exercise 2.3.2(p.95)는 1차원이 recurrent 라는 것을 x 에서 0 보다 N 에 먼저 닿을 확률 x/N 으로 보이게 하고, Exercise 2.3.6(p.96)은 이항계수의 제곱의 합의 등식을 묻는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1절 Random Walks in Euclidean Space, Returns and First Returns, Theorem 12.1 (p.472–473); Example 12.1 (p.475–476), Example 12.2 (p.476–478); Exercise 4 (p.482), Exercise 11, 12, 13 (p.485–486)"
    checked: original
    note: "Theorem 12.1 이 (4)의 첫 등식이다. p.472 는 길이 n 인 경로의 확률이 모두 2^(−n) 이라고 적고 원점에서 시작해 원점에서 끝나는 경로를 센다. Example 12.2 는 2차원에서 u_2n = (1/4^(2n)) C(2n, n)² 과 스털링 공식으로 급수의 발산을 말한다. 출처는 무한히 긴 경로의 표본공간 대신 n 걸음 안에 처음 돌아올 확률의 극한을 언젠가 돌아올 확률로 정한다(p.475). 연습문제 11 과 12 는 2차원에서 u_2n 을 다항계수의 합으로 적고 이항계수의 제곱의 합으로 C(2n, n)² 꼴을 얻게 하며, 연습문제 13 은 C(2n, n) 의 어림을 스털링 공식으로 증명하게 한다."
  - ref: kochetkov-polya-theorem
    loc: "2. The one-dimensional case (p.1–2); 3. The two-dimensional case, Proposition 1 (p.2), Remark 3.1 (p.3)"
    checked: original
    note: "Proposition 1 은 2차원 격자에서 길이 2n 인 닫힌 걷기의 개수가 C(2n, n)² 임을 +1 과 −1 로 된 열 두 개와의 대응으로 보인다. (4)의 둘째 등식의 증명과 같은 대응이다. 순서쌍과 네 방향을 짝짓는 방법만 다르다. Remark 3.1 은 3차원에서는 부호 셋의 조합이 여덟이고 방향이 여섯이라 같은 대응이 없다고 적는다. 2절은 1차원에서 길이 2n 인 닫힌 걷기의 개수 C(2n, n) 과 생성함수로 돌아올 확률이 1 임을 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $D_r(o)$는 [[weighted-network|회로망과 전도도]]의 것이고, 직선 회로망과 $d$차원 격자 $\mathbb{Z}^d$, $e_i$는 [[examples-of-networks|회로망의 예]]의 것이다. $\operatorname{Pa}_n(x)$, $\mathrm{P}^x_n$, $p_n(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이고, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]], 되돌아오는 회로망은 [[recurrent-network|되돌아오는 회로망]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]], $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]], 균등 확률공간은 [[uniform-distribution|균등 분포]], 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 전도도가 모두 $1$인 직선 회로망을 $(\mathbb{Z}, c)$로 쓴다. $n$, $m$, $r$은 $0$ 이상인 정수이다.

1. (1차원)
   - (i) $(\mathbb{Z}, c)$에서 모든 $r$에 대하여
     $$
     \begin{aligned}
     &\operatorname{Reff}(\{0\}, \mathbb{Z} - D_r(0)) \\
     &\quad = \frac{r + 1}{2}
     \end{aligned}
     $$
     이고, $(\mathbb{Z}, c)$는 되돌아오는 회로망이다.
   - (ii) $x$를 $x(1)$로 보내는 전단사 $\mathbb{Z}^1 \to \mathbb{Z}$는 $1$차원 격자의 전도도를 $(\mathbb{Z}, c)$의 전도도로 옮긴다. 따라서 $\mathbb{Z}^1$은 되돌아오는 회로망이다.
2. (2차원) $Q_r$을 $|x(1)| \le r$이고 $|x(2)| \le r$인 $x \in \mathbb{Z}^2$ 전체의 집합이라 하면
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{0\}, \mathbb{Z}^2 - Q_r) \\
   &\quad \ge \sum_{k=0}^{r} \frac{1}{8k + 4}
   \end{aligned}
   $$
   이다. $\mathbb{Z}^2$은 되돌아오는 회로망이다.
3. (걸음의 열) $(\mathbb{Z}, c)$에서 $\omega \in \operatorname{Pa}_n(0)$에, $1 \le i \le n$에서의 값이 $\omega(i) - \omega(i - 1)$인 함수를 대응시키는 것은 $\operatorname{Pa}_n(0)$에서 $\{1, -1\}^{\{1, \dots, n\}}$으로의 전단사이다. 그 역은 $\varepsilon$에, $0 \le t \le n$에서의 값이 $\sum_{i=1}^{t} \varepsilon(i)$인 경로를 대응시킨다. $\operatorname{Pa}_n(0)$의 모든 원소의 확률은 $\frac{1}{2^n}$이다. 따라서 $E \subseteq \operatorname{Pa}_n(0)$의 확률 $\mathrm{P}^0_n(E)$는 이 전단사로 옮긴 집합의 $\{1, -1\}^{\{1, \dots, n\}}$ 위의 균등 확률공간에서의 확률과 같다.
4. (원점에 있을 확률) $n$이 홀수이면 $(\mathbb{Z}, c)$와 $\mathbb{Z}^2$에서 모두 $p_n(0, 0) = 0$이다. 모든 $m$에 대하여 $(\mathbb{Z}, c)$에서
   $$
   p_{2m}(0, 0) = \frac{C(2m, m)}{4^m}
   $$
   이고, $\mathbb{Z}^2$에서
   $$
   p_{2m}(0, 0) = \left( \frac{C(2m, m)}{4^m} \right)^2
   $$
   이다. 앞의 수는 $\frac{1}{\sqrt{\pi (m + 1/2)}}$ 이상이고 뒤의 수는 $\frac{1}{\pi (m + 1/2)}$ 이상이다. 두 회로망에서 모두 $n$에서의 값이 $p_n(0, 0)$인 급수가 발산하고, 이것으로도 두 회로망이 되돌아오는 회로망임을 알 수 있다.
:::

:::english
Networks and $D_r(o)$ are those of the entry on networks and conductances, and the line networks, the $d$-dimensional lattice $\mathbb{Z}^d$ and $e_i$ are those of the entry on examples of networks. $\operatorname{Pa}_n(x)$, $\mathrm{P}^x_n$ and $p_n(x, y)$ are those of the entry on walks and path spaces on a network; $\operatorname{Reff}$ is that of the entry on effective conductance and effective resistance, and recurrent networks are those of the entry on recurrent networks. The binomial coefficients $C(n, k)$ are those of the entry on binomial coefficients, $B^A$ is that of the entry on the number of functions, uniform probability spaces are those of the entry on uniform distributions, and finite sums of reals are those of the entry on finite sums of reals. Write $(\mathbb{Z}, c)$ for the line network with all conductances $1$. Here $n$, $m$, $r$ are integers $\ge 0$.

1. (Dimension one)
   - (i) In $(\mathbb{Z}, c)$, for every $r$,
     $$
     \begin{aligned}
     &\operatorname{Reff}(\{0\}, \mathbb{Z} - D_r(0)) \\
     &\quad = \frac{r + 1}{2},
     \end{aligned}
     $$
     and $(\mathbb{Z}, c)$ is a recurrent network.
   - (ii) The bijection $\mathbb{Z}^1 \to \mathbb{Z}$ sending $x$ to $x(1)$ carries the conductances of the one-dimensional lattice to those of $(\mathbb{Z}, c)$. Hence $\mathbb{Z}^1$ is a recurrent network.
2. (Dimension two) Let $Q_r$ be the set of all $x \in \mathbb{Z}^2$ with $|x(1)| \le r$ and $|x(2)| \le r$. Then
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{0\}, \mathbb{Z}^2 - Q_r) \\
   &\quad \ge \sum_{k=0}^{r} \frac{1}{8k + 4}.
   \end{aligned}
   $$
   The lattice $\mathbb{Z}^2$ is a recurrent network.
3. (Sequences of steps) In $(\mathbb{Z}, c)$, assigning to $\omega \in \operatorname{Pa}_n(0)$ the function whose value at $1 \le i \le n$ is $\omega(i) - \omega(i - 1)$ is a bijection from $\operatorname{Pa}_n(0)$ onto $\{1, -1\}^{\{1, \dots, n\}}$. Its inverse assigns to $\varepsilon$ the path whose value at $0 \le t \le n$ is $\sum_{i=1}^{t} \varepsilon(i)$. Every element of $\operatorname{Pa}_n(0)$ has probability $\frac{1}{2^n}$. Hence the probability $\mathrm{P}^0_n(E)$ of $E \subseteq \operatorname{Pa}_n(0)$ equals the probability of the set corresponding to $E$ under this bijection in the uniform probability space on $\{1, -1\}^{\{1, \dots, n\}}$.
4. (The probability of being at the origin) If $n$ is odd, then $p_n(0, 0) = 0$ in both $(\mathbb{Z}, c)$ and $\mathbb{Z}^2$. For every $m$, in $(\mathbb{Z}, c)$
   $$
   p_{2m}(0, 0) = \frac{C(2m, m)}{4^m},
   $$
   and in $\mathbb{Z}^2$
   $$
   p_{2m}(0, 0) = \left( \frac{C(2m, m)}{4^m} \right)^2.
   $$
   The former is at least $\frac{1}{\sqrt{\pi (m + 1/2)}}$ and the latter is at least $\frac{1}{\pi (m + 1/2)}$. In both networks the series whose value at $n$ is $p_n(0, 0)$ diverges, which shows again that both networks are recurrent.
:::

## 직관

직선에서는 원점에서 양쪽으로 저항 $1$이 한 줄씩 이어져 있습니다. $r + 1$걸음 떨어진 곳까지 한쪽의 저항이 $r + 1$이고, 두 줄이 나란히 있으니 반이 됩니다. $r$을 키우면 저항이 끝없이 커집니다.

평면에서는 멀어질수록 길이 많아집니다. 원점을 한가운데 둔 정사각형의 $k$번째 둘레에서 다음 둘레로 나가는 변은 $8k + 4$개입니다. 한 둘레를 건너는 저항은 적어도 $\frac{1}{8k + 4}$이고, 이것을 모두 더하면 조화급수처럼 아주 천천히, 그러나 끝없이 커집니다. 평면은 되돌아오기는 하지만 가까스로 그렇습니다.

확률로 보아도 같은 수가 나타납니다. 시각 $2m$에 원점에 있을 확률은 직선에서 $\frac{1}{\sqrt{m}}$, 평면에서 $\frac{1}{m}$ 정도의 크기입니다. 평면의 확률이 직선의 확률의 제곱인 까닭은 평면을 $45$도 돌려 보면 보입니다. 네 방향의 걸음은 두 대각선 방향으로 각각 $+1$이거나 $-1$만큼 움직이는 것이고, 네 가지 부호의 조합이 한 번씩 나옵니다. 그래서 평면의 걷기는 서로 상관하지 않는 두 직선의 걷기입니다.

## 증명

:::idea
저항으로는 (1)에서 앞 항목의 공식을, (2)에서 $\max\{|x(1)|, |x(2)|\}$로 나눈 층을 쓴다. 확률로는 경로를 걸음의 열로 바꾸어 센다.
:::

:::hint
$\lambda(x) = \max\{|x(1)|, |x(2)|\}$로 두고, $\lambda$가 $k$인 점과 $k + 1$인 점을 잇는 변의 개수를 바깥쪽 끝점으로 세어 봅니다. 바깥쪽 끝점은 정사각형의 모서리일 수 없습니다.
:::

:::hint
$\mathbb{Z}^2$의 걸음 $e$를 $(e(1) + e(2), e(1) - e(2))$로 보내면 네 걸음이 어디로 가는지 적어 봅니다.
:::

:::proof
절단으로 하는 유효저항의 어림을 "절단의 항목", 무한으로 벗어날 확률과 유효 전도도를 "무한의 항목"으로 줄여 부른다. 앞의 것은 [[cut-bound-for-effective-resistance|절단으로 하는 유효저항의 어림]], 뒤의 것은 [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]이다.

**(1)의 증명.** (i) [[half-line-and-tree-networks|반직선, 나무, 치우친 걷기]]의 (3)에서 $R^+_r = R^-_r = r + 1$이므로 $\{0\}$과 $\mathbb{Z} - D_r(0)$ 사이의 유효 전도도는 $\frac{2}{r + 1}$이다. 두 급수의 부분합 $r + 1$이 위로 유계가 아니므로 같은 (3)에 의해 되돌아오는 회로망이다. (ii) $x, y \in \mathbb{Z}^1$이면 $\|y - x\|_1 = |y(1) - x(1)|$이고, 이것이 $1$인 것은 정확히 $x(1)$과 $y(1)$이 이웃한 두 정수일 때이다. 되돌아오는 회로망의 (2)에 의해 $\mathbb{Z}^1$의 모든 점으로 되돌아온다.

**(2)의 증명.** $\lambda(x) = \max\{|x(1)|, |x(2)|\}$로 두자. $\lambda(x) \le r$인 $x$ 전체의 집합 $Q_r$은 원소가 $(2r + 1)^2$개인 유한집합이고, $\lambda(0) = 0$, $\lambda((r + 1)e_1) = r + 1$이다. 이웃한 두 점은 한 좌표가 $1$만큼 다르고 다른 좌표가 같으므로 $\lambda$의 값의 차는 $1$ 이하이다. 따라서 절단의 항목의 층의 조건이 성립하고 $A = \{0\}$, $B = \mathbb{Z}^2 - Q_r$이다.

$0 \le k \le r$이라 하고 $S_k$를 구하자. $(x, y) \in \mathbf{P}_k$이면 $x$와 $y$는 이웃이고 $\lambda(x) = k$, $\lambda(y) = k + 1$이다. $x$와 $y$가 다른 좌표를 $i$라 하면, 다른 한 좌표 $j$에서는 $|y(j)| = |x(j)| \le k$이므로 $|y(i)| = k + 1$이다. $\sigma$를 $y(i)$의 부호라 하면 $y(i) = \sigma(k + 1)$이고 $x(i) = \sigma k$이다. 거꾸로 $i \in \{1, 2\}$, $\sigma \in \{1, -1\}$과 $|w| \le k$인 정수 $w$를 고르면, $y(i) = \sigma(k + 1)$이고 다른 좌표가 $w$인 $y$와 $x = y - \sigma e_i$의 순서쌍 $(x, y)$는 $\mathbf{P}_k$에 든다. $y$에서 절댓값이 $k + 1$인 좌표는 하나뿐이므로 $(i, \sigma, w)$는 $(x, y)$로 정해진다. 따라서 $\mathbf{P}_k$의 원소는 $2 \cdot 2 \cdot (2k + 1) = 8k + 4$개이고 전도도가 모두 $1$이므로 $S_k = 8k + 4$이다. 절단의 항목의 (2)가 진술의 부등식이다.

$8k + 4 \le 8(k + 1)$이므로 오른쪽은 $\frac{1}{8} \sum_{j=1}^{r+1} \frac{1}{j}$ 이상이고, [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 모든 실수 $M$에 대하여 이 수가 $M$보다 큰 $r$이 있다. 무한의 항목의 (3)의 (iii)을 $D = Q_r$에 쓰면 $\mathbb{Z}^2$은 되돌아오는 회로망이다.

**(3)의 증명.** $\omega : \{0, \dots, n\} \to \mathbb{Z}$가 $0$에서 시작하는 $n$걸음 경로인 것은 정확히 $\omega(0) = 0$이고 $1 \le i \le n$인 모든 $i$에서 $\omega(i) - \omega(i - 1)$이 $1$이거나 $-1$일 때이다. 따라서 진술의 대응은 $\{1, -1\}^{\{1, \dots, n\}}$으로의 함수이다. [[telescoping-sum|망원 합]]의 (1)에 의해 $\omega(t) = \sum_{i=1}^{t} (\omega(i) - \omega(i - 1))$이고, 거꾸로 $\varepsilon$에서 $\omega(t) = \sum_{i=1}^{t} \varepsilon(i)$로 두면 $\omega(0) = 0$이고 $\omega(i) - \omega(i - 1) = \varepsilon(i)$이다. 두 대응은 서로 역이므로 전단사이다. 모든 점에서 $c_x = 2$이므로 이웃으로 가는 전이확률은 $\frac{1}{2}$이고, $n$걸음 경로의 확률은 $\frac{1}{2^n}$이다. $\{1, -1\}^{\{1, \dots, n\}}$의 원소는 $2^n$개이므로 균등 분포에서 원소 하나의 확률도 $\frac{1}{2^n}$이다.

**(4)의 증명.** $Z_n$을 $\sum_{i=1}^{n} \varepsilon(i) = 0$인 $\varepsilon \in \{1, -1\}^{\{1, \dots, n\}}$ 전체의 집합이라 하자. (3)에 의해 $(\mathbb{Z}, c)$에서 $p_n(0, 0) = \frac{|Z_n|}{2^n}$이다.

*1차원.* $1$이나 $-1$인 항 $n$개의 합은 $n$과 홀짝이 같으므로, $n$이 홀수이면 $Z_n = \emptyset$이다. $m = 0$이면 $p_0(0, 0) = 1 = C(0, 0)$이다. $m \ge 1$이고 $n = 2m$이라 하자. $\{1, -1\}$ 위의 균등 확률공간 $n$개의 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 곱 확률공간은 $\{1, -1\}^{\{1, \dots, n\}}$의 원소마다 확률 $\frac{1}{2^n}$을 주므로 균등 확률공간과 같다. [[sums-of-random-signs|공정한 부호의 합]]의 (5)에 의해 그 좌표 함수는 서로 독립인 공정한 부호이고, 같은 항목의 (4)에 의해 합이 $0$일 확률은 $\frac{C(2m, m)}{4^m}$이다.

*2차원.* 모든 점에서 $c_x = 4$이므로 $\mathbb{Z}^2$의 $n$걸음 경로의 확률은 모두 $\frac{1}{4^n}$이고, $0$에서 시작하는 $n$걸음 경로 $\omega$는 걸음 $\omega(i) - \omega(i - 1)$ $(1 \le i \le n)$의 열로 정해진다. 걸음은 $e_1$, $-e_1$, $e_2$, $-e_2$ 가운데 아무것이나 될 수 있다. 걸음 $e$를 $(e(1) + e(2), e(1) - e(2))$로 보내면 네 걸음이 차례로
$$
\begin{gathered}
(1, 1), \quad (-1, -1), \\
(1, -1), \quad (-1, 1)
\end{gathered}
$$
로 가므로, 이것은 네 걸음의 집합에서 $\{1, -1\} \times \{1, -1\}$로의 전단사이다. 그래서 $\omega$에, $i$에서의 값이 각각 $i$번째 걸음의 두 성분인 두 함수 $\varepsilon$, $\delta$를 대응시키면, $0$에서 시작하는 $n$걸음 경로 전체에서 $\{1, -1\}^{\{1, \dots, n\}}$의 원소의 순서쌍 전체로의 전단사가 된다. 걸음을 모두 더하면
$$
\begin{gathered}
\omega(n)(1) + \omega(n)(2) = \sum_{i=1}^{n} \varepsilon(i), \\
\omega(n)(1) - \omega(n)(2) = \sum_{i=1}^{n} \delta(i)
\end{gathered}
$$
이다. $\omega(n) = 0$인 것은 정확히 두 왼쪽이 모두 $0$일 때, 곧 $\varepsilon \in Z_n$이고 $\delta \in Z_n$일 때이다. 따라서 $\mathbb{Z}^2$에서
$$
p_n(0, 0) = \frac{|Z_n|^2}{4^n} = \left( \frac{|Z_n|}{2^n} \right)^2
$$
이고, 이것은 $(\mathbb{Z}, c)$에서의 $p_n(0, 0)$의 제곱이다.

*급수.* 아래 어림은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)이고, 그 제곱이 둘째 어림이다. $m + \frac{1}{2} \le m + 1$이므로 $\mathbb{Z}^2$에서 모든 $M \ge 0$에 대하여
$$
\begin{aligned}
&\sum_{n=0}^{2M} p_n(0, 0) \\
&\quad \ge \frac{1}{\pi} \sum_{j=1}^{M+1} \frac{1}{j}
\end{aligned}
$$
이다. 조화급수의 발산의 (3)에 의해 오른쪽은 위로 유계가 아니므로 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (10)의 (ii)에 의해 급수가 발산한다. $(\mathbb{Z}, c)$의 $p_n(0, 0)$은 $0$ 이상 $1$ 이하이므로 그 제곱 이상이고, 그 급수도 같은 항목의 (10)의 (iii)에 의해 발산한다. 두 회로망은 연결 회로망이므로 [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (3)과 (5)의 (i)에 의해 되돌아오는 회로망이다.
:::

## 예시와 반례

:::example[한 변에 점이 셋인 정사각형]
$\mathbb{Z}^2$에서 $Q_1$은 점 $9$개입니다. 원점의 전위를 $1$, $Q_1$ 바깥의 전위를 $0$으로 두면, 네 이웃의 전위는 $\frac{1}{3}$, 네 모서리의 전위는 $\frac{1}{6}$입니다. 이웃에서 $\frac{1}{4}(1 + \frac{1}{6} + \frac{1}{6} + 0) = \frac{1}{3}$이고 모서리에서 $\frac{1}{4}(\frac{1}{3} + \frac{1}{3} + 0 + 0) = \frac{1}{6}$이기 때문입니다. 유효 전도도는 $4(1 - \frac{1}{3}) = \frac{8}{3}$, 유효저항은 $\frac{3}{8}$이고, (2)의 어림은 $\frac{1}{4} + \frac{1}{12} = \frac{1}{3}$입니다.
:::

:::example[작은 시각의 확률]
평면에서 $p_2(0, 0) = \frac{1}{4}$이고 $p_4(0, 0) = \left(\frac{6}{16}\right)^2 = \frac{9}{64}$입니다. 앞의 것은 어느 쪽으로 가든 곧바로 되돌아서는 확률입니다. 직선에서는 차례로 $\frac{1}{2}$, $\frac{3}{8}$입니다.
:::

:::example[두 좌표가 함께 움직이는 걷기]
$\mathbb{Z} \times \mathbb{Z}$에서 두 좌표가 모두 $1$만큼 다른 두 점 사이에만 전도도 $1$을 줍시다. 한 걸음에 두 좌표가 저마다 $1$이나 $-1$만큼 움직입니다. (4)의 증명에서 본 대로 원점에 있을 확률은 $\mathbb{Z}^2$과 같고, 따라서 원점으로 되돌아옵니다. 그러나 두 좌표의 합의 홀짝이 바뀌지 않으므로 연결 회로망이 아닙니다. 그래서 되돌아오는 회로망이라고 부르지는 않습니다.
:::

:::counterexample[세 좌표로 옮긴 등식]
$\mathbb{Z}^3$에서 시각 $2$에 원점에 있을 확률은 $\frac{1}{6}$입니다. 직선의 확률의 세제곱은 $\frac{1}{8}$입니다. 세 부호의 조합은 여덟 가지인데 $\mathbb{Z}^3$의 걸음은 여섯 가지뿐이라, (4)의 둘째 등식의 증명을 그대로 옮길 수 없습니다.
:::

## 확인 질문

:::check[정사각형의 $k$ 번째 둘레에는 점이 $8k$ 개인데 나가는 변은 왜 $8k + 4$ 개인가?]
$k \ge 1$일 때 네 모서리의 점에서는 바깥으로 나가는 변이 둘씩이고, 나머지 점에서는 하나씩입니다. 그래서 $8k + 4$개입니다. $k = 0$이면 둘레는 원점 하나이고 나가는 변은 $4$개입니다.
:::

:::check[(2)에서 $r \ge 1$ 이면 등호가 성립하는가?]
성립하지 않습니다. 모서리의 점 $(1, 1)$에서는 바깥 층으로 가는 변이 둘, 안쪽 층으로 가는 변이 $0$개입니다. 절단의 어림의 등호 조건은 $\frac{2}{12} = \frac{0}{4}$이 되어 어긋납니다. 위의 예에서도 $\frac{3}{8} > \frac{1}{3}$입니다.
:::

:::check[평면 격자에서 변을 몇 개 없애면 되돌아오지 않게 될 수 있는가?]
연결 회로망으로 남는 한 그럴 수 없습니다. 무한히 많은 변을 없애도 마찬가지입니다. [[comparison-of-infinite-networks|무한 회로망의 비교]]의 (2)에 의해 되돌아오는 회로망의 연결된 부분은 되돌아옵니다.
:::
