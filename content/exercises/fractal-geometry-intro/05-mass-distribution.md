---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[1 대 2로 나눈 질량]
$0$ 이상인 정수 $k$와 $0 \le j < 2^k$인 정수 $j$에 대하여
$$
\begin{aligned}
&Q_{k,j} = \{te_1 : \\
&\quad j2^{-k} \le t < (j+1)2^{-k}\} \in \mathcal{D}_k
\end{aligned}
$$
로 둔다. $\mathbb{R}^1$의 이진 정육면체에 다음과 같이 값을 준다. $\mu(Q_{0,0}) = 1$이고
$$
\begin{aligned}
\mu(Q_{k+1,2j}) &= \tfrac13\,\mu(Q_{k,j}), \\
\mu(Q_{k+1,2j+1}) &= \tfrac23\,\mu(Q_{k,j})
\end{aligned}
$$
이며, $Q_{k,j}$의 꼴이 아닌 $Q$에서는 $\mu(Q) = 0$이다. $K = \{te_1 : 0 \le t \le 1\}$이라 하자.

1. $\mu$가 $K$ 위에 놓인 이진 질량임을 보여라.
2. 모든 $k \ge 0$과 모든 $Q \in \mathcal{D}_k$에서 $\mu(Q) \le c\,2^{-ks}$인 양수 $c$가 있는 실수 $s \ge 0$을 모두 구하라.
3. $e_k(\mu)$를 구하고, $\mathcal{E}_t(\mu) < \infty$인 실수 $t \ge 0$을 모두 구하라.
4. 2와 질량 분포 원리로 얻는 $\dim_{\mathrm H} K$의 하한과, 3과 이진 에너지 합으로 얻는 하한을 비교하라.
:::

:::solution
**1.** $Q_{k,j}$에 포함되는 $\mathcal{D}_{k+1}$의 원소는 $Q_{k+1,2j}$와 $Q_{k+1,2j+1}$ 둘이다. [[mass-distribution-principle]]의 이진 질량의 세 조건을 확인한다.

- (DM1) 값은 모두 $0$ 이상이다.
- (DM2) $Q = Q_{k,j}$이면 두 자식의 값의 합은 $\left(\frac13 + \frac23\right)\mu(Q) = \mu(Q)$이다. $Q$가 이 꼴이 아니면 $Q$는 $\{te_1 : 0 \le t < 1\}$과 서로소이고, 그 안의 정육면체도 그러하므로 양변이 모두 $0$이다.
- (DM3) $\mathcal{D}_0$에서 값이 $0$이 아닌 것은 $Q_{0,0}$ 하나이고 그 값은 $1$이다.

$\mu(Q) > 0$이면 $Q$는 어떤 $Q_{k,j}$이고, $Q_{k,j} \subseteq K$이므로 $Q \cap K \ne \emptyset$이다. 따라서 $\mu$는 $K$ 위에 놓인다.

**2.** 수준이 하나 오를 때 값은 $\frac13$배나 $\frac23$배가 되므로 수준 $k$에서 가장 큰 값은 $\mu(Q_{k,2^k-1}) = \left(\frac23\right)^k$이다. 그러므로 조건은 모든 $k \ge 0$에서
$$
\left(\tfrac23 \cdot 2^s\right)^k \le c
$$
인 $c > 0$이 있다는 것이다. $\frac23 \cdot 2^s \le 1$이면 $c = 1$로 된다. $\frac23 \cdot 2^s > 1$이면 [[geometric-sequence-limit]]의 (3)에 의해 왼쪽이 유계가 아니므로 그런 $c$가 없다. 구하는 $s$는 $0 \le s \le \dfrac{\ln(3/2)}{\ln 2} = 0.584\cdots$인 모든 $s$이다.

**3.** $e_0(\mu) = 1$이다. $\mu(Q) > 0$인 $Q \in \mathcal{D}_k$마다 두 자식의 값의 제곱의 합은 $\left(\frac19 + \frac49\right)\mu(Q)^2 = \frac59\,\mu(Q)^2$이므로 $e_{k+1}(\mu) = \frac59\,e_k(\mu)$이고, 귀납법에 의해 $e_k(\mu) = \left(\frac59\right)^k$이다. 따라서 [[dyadic-energy-bound]]의 $\mathcal{E}_t(\mu)$는 항이 $\left(\frac59 \cdot 2^t\right)^k$($k = 0, 1, 2, \dots$)인 합이다. 이것이 유한한 것은 정확히 $\frac59 \cdot 2^t < 1$일 때, 곧
$$
0 \le t < \frac{\ln(9/5)}{\ln 2} = 0.847\cdots
$$
일 때이다. $\frac59 \cdot 2^t \ge 1$이면 모든 항이 $1$ 이상이기 때문이다.

**4.** $K$는 콤팩트이다. 2와 질량 분포 원리의 (3)에서 $\dim_{\mathrm H} K \ge \frac{\ln(3/2)}{\ln 2}$를 얻는다. 3과 이진 에너지 합으로 얻는 하한의 (1)의 (ii)에서는 $t < \frac{\ln(9/5)}{\ln 2}$인 모든 $t \ge 0$에서 $\dim_{\mathrm H} K \ge t$이므로 $\dim_{\mathrm H} K \ge \frac{\ln(9/5)}{\ln 2}$를 얻는다. $\frac95 > \frac32$이므로 뒤의 것이 더 좋다. 앞의 방법은 질량이 가장 많이 몰린 정육면체 하나에 묶이고, 뒤의 방법은 제곱의 합으로 평균을 내기 때문이다. $\dim_{\mathrm H} K$는 $1$이므로([[hausdorff-measure-and-volume|하우스도르프 측도: 길이·부피와의 비교]]의 (1), [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (5)의 (iii)) 이 $\mu$로는 두 방법 모두 참값에 이르지 못한다.
:::

:::exercise[비가 다른 두 사상의 평균]
$\mathbb{R}$에서 $f_1(x) = \dfrac{x}{4}$, $f_2(x) = \dfrac{x+1}{2}$이라 하고 끌개를 $K$라 하자. $\tau = \dfrac{\sqrt5 - 1}{2}$로 둔다. $\tau^2 + \tau = 1$이다.

1. $\mathbf{f} = (f_1, f_2)$가 강한 분리 조건을 만족함을 보이고, 축소비의 지수 $s$와 $K$ 위의 자연스러운 확률을 정하는 $\rho$를 $\tau$로 나타내라.
2. 자연스러운 확률에 대한 $g(x) = x$의 평균 $\mathrm{E}_\rho(g)$를 구하라.
3. $\nu_\rho\left(K \cap \left[\frac18, \frac14\right]\right)$를 구하라.
4. 열 $x$에서 낱말의 비율이 $\rho$를 따르고 $z_0 \in K$일 때, 카오스 게임의 점 $z_1, z_2, \dots$ 가운데 $\frac12$ 이상인 것의 비율의 극한을 구하라.
:::

:::solution
**1.** $f_1([0,1]) = \left[0, \frac14\right]$, $f_2([0,1]) = \left[\frac12, 1\right]$이므로 $\operatorname{Hut}_{\mathbf{f}}([0,1]) \subseteq [0,1]$이고, [[attractor-of-an-iterated-function-system]]의 (4)에 의해 $K \subseteq [0,1]$이다. 그래서 $f_1(K) \subseteq \left[0, \frac14\right]$과 $f_2(K) \subseteq \left[\frac12, 1\right]$은 서로소이다. 두 사상은 단사이고, [[strongly-separated-attractors]]의 강한 분리 조건이 성립한다.

축소 상수는 $\frac14$, $\frac12$이다. $4^{-s} + 2^{-s} = 1$에서 $2^{-s} = y$로 두면 $y > 0$이고 $y^2 + y = 1$이므로 $y = \tau$이다. 따라서 [[similarity-exponent]]의 (1)의 (i)에 의해 지수는
$$
s = \frac{\ln(1/\tau)}{\ln 2} = 0.694\cdots
$$
이고, [[natural-probability-on-an-attractor]]의 $\rho$는 $\rho(1) = 4^{-s} = \tau^2$, $\rho(2) = 2^{-s} = \tau$이다.

**2.** $e = \mathrm{E}_\rho(g)$라 하자. $g(f_1(x)) = \frac{x}{4}$, $g(f_2(x)) = \frac{x+1}{2}$이므로 끌개 위의 자연스러운 확률의 (4)의 (ii)와 (i)에 의해
$$
e = \tau^2 \cdot \frac{e}{4} + \tau \cdot \frac{e+1}{2}
$$
이다. $\tau^2 = 1 - \tau$를 넣으면 $e\left(1 - \frac{1-\tau}{4} - \frac{\tau}{2}\right) = \frac{\tau}{2}$, 곧 $e \cdot \frac{3 - \tau}{4} = \frac{\tau}{2}$이다. 따라서
$$
\begin{aligned}
e &= \frac{2\tau}{3 - \tau} = \frac{2(\sqrt5 - 1)}{7 - \sqrt5} \\
&= \frac{3\sqrt5 - 1}{11} = 0.518\cdots
\end{aligned}
$$
이다.

**3.** $K = f_1(K) \cup f_2(K)$이고 $f_2(K) \subseteq \left[\frac12, 1\right]$이므로 $K \cap \left[\frac18, \frac14\right] = f_1(K) \cap \left[\frac18, \frac14\right]$이다. $f_1(p) \in \left[\frac18, \frac14\right]$인 것은 정확히 $p \in \left[\frac12, 1\right]$일 때이고, $K \cap \left[\frac12, 1\right] = f_2(K)$이다. 그러므로
$$
K \cap \left[\tfrac18, \tfrac14\right] = f_1(f_2(K)) = f_{12}(K)
$$
이다. 끌개 위의 자연스러운 확률의 (2)에 의해 그 확률은
$$
\begin{aligned}
p_\rho(12) &= \tau^2 \cdot \tau = \tau(1 - \tau) \\
&= \tau - \tau^2 = 2\tau - 1 = \sqrt5 - 2
\end{aligned}
$$
이다. 약 $0.236$이다.

**4.** $z_0 \in K$이면 모든 $z_k$가 $K$에 들고, $z_k \ge \frac12$인 것은 정확히 $z_k \in K \cap \left[\frac12, 1\right] = f_2(K)$일 때이다. [[visit-frequencies-of-the-chaos-game]]의 (2)를 낱말 $u = 2$에 쓰면 극한은 $\rho(2) = \tau = 0.618\cdots$이다.
:::

:::exercise[칸토어의 삼분 집합의 한 부분의 측도]
$C$는 칸토어의 삼분 집합이고 $s = \dfrac{\ln 2}{\ln 3}$이다. $\mathcal{J}_m$은 $m$단계의 구간 전체의 집합이다.

1. $m \ge 0$이고 $J \in \mathcal{J}_m$이면 $\mathscr{H}^s(C \cap J) = 2^{-m}$임을 보여라.
2. $\mathscr{H}^s\left(C \cap \left[\frac29, \frac79\right]\right)$를 구하라.
3. $\alpha < \beta$인 모든 실수 $\alpha$, $\beta$에서 $\mathscr{H}^s(C \cap [\alpha, \beta]) \le (\beta - \alpha)^s$임을 보여라.
:::

:::solution
**1.** 먼저 $\mathscr{H}^s(C \cap J) \le 2^{-m}$을 보인다. $l \ge m$이라 하자. '[[cantor-set-is-null|칸토어의 삼분 집합은 영집합이다]]' 항목의 (1)의 (ii)에 의해 구간 하나는 다음 단계의 구간 두 개를 품으므로, $J$에는 $\mathcal{J}_l$의 원소가 $2^{l-m}$개 포함된다. $\mathcal{J}_l$의 원소는 저마다 $\mathcal{J}_m$의 원소 하나에 포함되고, [[hausdorff-measure-of-the-cantor-set]]의 (1)에 의해 $\mathcal{J}_m$의 원소들은 서로소이다. $C$의 점은 모두 $\mathcal{J}_l$의 어떤 원소에 드므로, $C \cap J$는 $J$에 포함되는 이 $2^{l-m}$개의 구간으로 덮인다. 길이는 $3^{-l}$이고 $3^{-ls} = 2^{-l}$이므로
$$
\mathscr{H}^s_{3^{-l}}(C \cap J) \le 2^{l-m} \cdot 2^{-l} = 2^{-m}
$$
이다. 모든 $l \ge m$에서 성립하고 $l$이 커질 때 $3^{-l}$은 $0$으로 가므로, [[hausdorff-measure]]의 (2)의 (i)과 정의에 의해 $\mathscr{H}^s(C \cap J) \le 2^{-m}$이다.

이제 $C$는 $2^m$개의 $C \cap J'$($J' \in \mathcal{J}_m$)의 합집합이므로, 칸토어의 삼분 집합의 측도는 1의 (2)와 [[hausdorff-measure-of-unions]]의 (1)에 의해
$$
\begin{aligned}
1 &= \mathscr{H}^s(C) \\
&\le \sum_{J' \in \mathcal{J}_m} \mathscr{H}^s(C \cap J') \\
&\le 2^m \cdot 2^{-m} = 1
\end{aligned}
$$
이다. 등호가 모두 성립해야 하므로 각 항이 꼭 $2^{-m}$이다.

**2.** $\mathcal{J}_2$의 원소는 $\left[0, \frac19\right]$, $\left[\frac29, \frac13\right]$, $\left[\frac23, \frac79\right]$, $\left[\frac89, 1\right]$이다. 첫째와 넷째는 $\left[\frac29, \frac79\right]$와 서로소이고 둘째와 셋째는 그 안에 든다. 따라서
$$
\begin{aligned}
&C \cap \left[\tfrac29, \tfrac79\right] \\
&\quad = \left(C \cap \left[\tfrac29, \tfrac13\right]\right) \cup \left(C \cap \left[\tfrac23, \tfrac79\right]\right)
\end{aligned}
$$
이다. 두 집합의 점은 언제나 $\frac13$ 이상 떨어져 있으므로 합집합의 하우스도르프 측도의 (4)의 (i)과 1에 의해 측도는 $\frac14 + \frac14 = \frac12$이다.

**3.** $m \ge 0$이라 하자. $C \cap [\alpha, \beta]$는 $[\alpha, \beta]$와 만나는 $J \in \mathcal{J}_m$에 대한 $C \cap J$들로 덮인다. 그런 $J$ 가운데 $[\alpha, \beta]$에 포함되는 것은 $N_m(\alpha, \beta)$개이다. $[\alpha, \beta]$와 만나지만 포함되지 않는 닫힌구간 $J$는 $\alpha$나 $\beta$를 원소로 갖는다. $\mathcal{J}_m$의 원소들은 서로소이므로 이런 $J$는 많아야 두 개이다. 1과 합집합의 하우스도르프 측도의 (1), 칸토어의 삼분 집합의 측도는 1의 (1)에 의해
$$
\begin{aligned}
&\mathscr{H}^s(C \cap [\alpha, \beta]) \\
&\quad \le \bigl(N_m(\alpha, \beta) + 2\bigr) 2^{-m} \\
&\quad \le (\beta - \alpha)^s + 2 \cdot 2^{-m}
\end{aligned}
$$
이다. 왼쪽은 $m$과 상관없고 $2 \cdot 2^{-m}$은 $0$으로 수렴하므로 $\mathscr{H}^s(C \cap [\alpha, \beta]) \le (\beta - \alpha)^s$이다.

2의 구간에서는 왼쪽이 $\frac12$이고 오른쪽은 $\left(\frac59\right)^s = 0.690\cdots$이다.
:::

:::exercise[프로스트만의 질량을 끝까지 계산하기]
$b = 4$, $D = \{0, 3\}$일 때의 자릿수로 정한 집합 $K_D$에 대하여 $K = \{te_1 : t \in K_D\} \subseteq \mathbb{R}^1$이라 하고, $s = \frac12$로 둔다. $j \ge 0$이고 $w = (w_1, \dots, w_j)$의 항이 모두 $0$이나 $3$일 때 $\bar{w} = \sum_{i=1}^{j} w_i 4^{-i}$이라 하고
$$
\begin{aligned}
&I_w = \{te_1 : \\
&\quad \bar{w} \le t < \bar{w} + 4^{-j}\} \in \mathcal{D}_{2j}
\end{aligned}
$$
로 둔다. $j = 0$이면 $I_w = \{te_1 : 0 \le t < 1\}$이다.

1. $\mathcal{D}_{2j}$의 원소 가운데 $K$와 두 점 이상에서 만나는 것은 어떤 $I_w$임을 보여라.
2. $M_{K,s}(I_w) = 2^{-j}$이고 $T_{K,s} = 1$임을 보여라.
3. 길이 $j$인 모든 $w$에서 $\mu_{K,s}(I_w) = 2^{-j}$임을 보여라.
4. $\mathscr{H}^{1/2}(K)$의 양수인 하한을 하나 구하라.
:::

:::solution
$\mathbb{R}^1$의 점 $te_1$을 수 $t$로 쓴다. [[digit-sets-as-attractors]]의 (1)에 의해 $K_D$는 $d_i \in \{0, 3\}$인 $\sum_{i=1}^{\infty} d_i 4^{-i}$ 전체의 집합이다. $K$는 끌개와 거리가 같은 집합이므로 콤팩트이다([[mass-distribution-principle]]의 (5)).

**1.** 더 자세한 사실을 보인다. $Q \in \mathcal{D}_{2j}$이고 $Q = \{t : a4^{-j} \le t < (a+1)4^{-j}\}$($a$는 정수)이며 $t \in Q \cap K$라 하자. $t = \sum d_i 4^{-i}$로 쓰고 $w = (d_1, \dots, d_j)$라 하면 $\bar{w} \le t \le \bar{w} + 4^{-j}$이고, $\bar{w}$는 $4^{-j}$의 정수배이다. 그래서

- $a4^{-j} = \bar{w}$, 곧 $Q = I_w$이거나,
- $t = \bar{w} + 4^{-j} = a4^{-j}$이다.

$Q$가 어떤 $I_w$도 아니면 $Q \cap K$의 점은 $a4^{-j}$뿐이다. 따라서 두 점 이상에서 만나면 $Q$는 어떤 $I_w$이다.

**2.** *보조로 쓸 이진 질량.* $\nu$를 다음과 같이 정한다. $\nu(I_w) = 2^{-j}$이고, $I_w$의 두 자식(왼쪽 절반과 오른쪽 절반)에서는 $2^{-j-1}$이며, 나머지 이진 정육면체에서는 $0$이다. $I_w$의 왼쪽 절반을 다시 반으로 나누면 $I_{w0}$과 어떤 $I_{w'}$도 아닌 칸이 되고, 오른쪽 절반은 그런 칸과 $I_{w3}$이 된다. 그래서 (DM2)가 모든 수준에서 성립하고 $\nu$는 이진 질량이다. $\bar{w} \in I_w \cap K$이고, $I_w$의 두 절반에는 $\bar{w}$와 $\bar{w} + 3 \cdot 4^{-j-1}$이 하나씩 들므로 $\nu$는 $K$ 위에 놓인다. 또
$$
\nu(Q) \le 2^{-k/2} \qquad (Q \in \mathcal{D}_k)
$$
이다. $k = 2j$이면 $2^{-j}$ 이하이고, $k = 2j + 1$이면 $2^{-j-1} < 2^{-j-1/2}$이기 때문이다.

*아래에서.* $Q \in \mathcal{D}$이고 $\mathcal{P}$가 $Q \cap K$의 이진 덮개라 하자. $l$을 $Q$와 $\mathcal{P}$의 모든 원소의 수준 이상인 정수로 잡는다. $R \in \mathcal{D}_l$이 $R \subseteq Q$이고 $\nu(R) > 0$이면 $R$에는 $K$의 점이 있고, 그 점은 어떤 $P \in \mathcal{P}$에 들며, [[covering-number-at-a-scale]]의 (6)의 (ii)에 의해 $R \subseteq P$이다. 따라서 질량 분포 원리의 (4)의 (i)에 의해
$$
\nu(Q) \le \sum_{P \in \mathcal{P}} \nu(P) \le \sum_{P \in \mathcal{P}} 2^{-k(P)/2}
$$
이고, 하한을 잡으면 $\nu(Q) \le M_{K,s}(Q)$이다.

*위에서.* [[frostman-lemma-for-compact-sets]]의 (1)의 (i)에 의해 $M_{K,s}(I_w) \le 2^{-2j/2} = 2^{-j}$이다. $\nu(I_w) = 2^{-j}$이므로 $M_{K,s}(I_w) = 2^{-j}$이다.

*$T_{K,s}$.* $K_D \subseteq [0, 1]$이므로 $K$와 만나는 $\mathcal{D}_0$의 원소는 $I_\emptyset = \{t : 0 \le t < 1\}$과, 점 $1$에서만 만나는 $\{t : 1 \le t < 2\}$이다. $1 = \sum 3 \cdot 4^{-i} \in K_D$이다. 일반적으로 $Q \cap K$가 한 점이면 그 점을 품고 $Q$에 포함되는 수준 $l$의 정육면체 하나가 이진 덮개이고 $2^{-l/2}$은 얼마든지 작으므로 $M_{K,s}(Q) = 0$이다. 따라서 $T_{K,s} = 1 + 0 = 1$이다.

**3.** $T_{K,s} = 1 > 0$이므로 콤팩트 집합의 프로스트만 보조정리의 (2)의 (ii)에 의해 $\mathscr{H}^{1/2}(K) > 0$이고 $\mu_{K,s}$가 정해진다. $j$에 관한 귀납법을 쓴다. $j = 0$이면 $\mu_{K,s}(I_\emptyset) = M_{K,s}(I_\emptyset)/T_{K,s} = 1$이다.

길이 $j$인 $w$에서 $\mu_{K,s}(I_w) = 2^{-j}$이라 하자. $I_w$의 왼쪽 절반을 $L$, 오른쪽 절반을 $R$라 하고, $L$에서 $I_{w0}$을 뺀 칸을 $L'$, $R$에서 $I_{w3}$을 뺀 칸을 $R'$이라 하자. $L'$과 $R'$은 $\mathcal{D}_{2(j+1)}$의 원소이고 $I_{w'}$의 꼴이 아니므로, 1에 의해 $K$와 많아야 한 점에서 만난다. 그러므로 $M_{K,s}(L') = M_{K,s}(R') = 0$이고
$$
\begin{aligned}
\sigma_{K,s}(L) &= M_{K,s}(I_{w0}) = 2^{-j-1}, \\
\sigma_{K,s}(R) &= M_{K,s}(I_{w3}) = 2^{-j-1}
\end{aligned}
$$
이다. $L$과 $R$의 수준은 $2j + 1$이고 $2^{-j-1} < 2^{-(2j+1)/2}$이므로 콤팩트 집합의 프로스트만 보조정리의 (1)의 (ii)에 의해 $M_{K,s}(L) = M_{K,s}(R) = 2^{-j-1}$이다. 그래서 $\mu_{K,s}$의 정의에 의해 $L$과 $R$는 $I_w$의 질량을 반씩 받고, $L$의 질량은 모두 $I_{w0}$으로, $R$의 질량은 모두 $I_{w3}$으로 간다. 곧
$$
\begin{aligned}
\mu_{K,s}(I_{w0}) &= \mu_{K,s}(I_{w3}) \\
&= \tfrac12 \cdot 2^{-j} = 2^{-(j+1)}
\end{aligned}
$$
이다.

**4.** 콤팩트 집합의 프로스트만 보조정리의 (2)의 (i)을 $n = 1$, $s = \frac12$에 쓰면 $1 = T_{K,s} \le 2^{3/2}\,\mathscr{H}^{1/2}(K)$이므로
$$
\mathscr{H}^{1/2}(K) \ge 2^{-3/2} = 0.353\cdots
$$
이다.
:::

:::exercise[콤팩트가 아니면 질량이 있어도 측도가 0]
$K = \{q \in \mathbb{Q} : 0 \le q < 1\}$이라 하자. $k \ge 0$과 $W \subseteq \{0, 1, \dots, 2^k - 1\}$에 대하여
$$
\begin{aligned}
&A_{k,W} = \{q \in K : \text{어떤 } j \in W \text{에서} \\
&\qquad j2^{-k} \le q < (j+1)2^{-k}\}
\end{aligned}
$$
로 두고, 이런 집합 전체의 집합을 $\mathcal{A}$라 하자.

1. $\mathcal{A}$는 $K$ 위의 집합대수이고, $\mu(A_{k,W}) = |W|\,2^{-k}$으로 정한 $\mu$는 $\mathcal{A}$ 위의 유한 가법 질량임을 보여라.
2. $s = 1$, $c = 4$, $\delta_0 = 1$일 때, $K$가 콤팩트라는 것만 빼고 질량 분포 원리의 (1)의 가정이 모두 성립함을 보여라.
3. 그 결론은 성립하지 않음을 보여라.
:::

:::solution
**1.** 칸 $\{t : j2^{-k} \le t < (j+1)2^{-k}\}$은 수준 $k + 1$의 두 칸의 합집합이다. 그래서 $W' = \{2j, 2j + 1 : j \in W\}$로 두면 $A_{k,W} = A_{k+1,W'}$이고 $|W'|\,2^{-(k+1)} = |W|\,2^{-k}$이다. 이것을 되풀이하면 $\mathcal{A}$의 두 원소는 언제나 같은 $k$로 쓸 수 있고, 그때 $\mu$를 정하는 식의 값은 바뀌지 않는다. 같은 $k$에서 $A_{k,W} = A_{k,V}$이면 $W = V$이다. 모든 칸에 유리수 $j2^{-k}$이 있기 때문이다. 따라서 $\mu$는 잘 정해진다.

$K = A_{0,\{0\}}$이고, 같은 $k$에서 여집합과 합집합은 각각 $W$의 여집합과 합집합에 해당하므로 $\mathcal{A}$는 집합대수이다. $\mu$의 값은 $0$ 이상이고 $\mu(K) = 1$이다. $A_{k,W} \cap A_{k,V} = \emptyset$이면 $W \cap V = \emptyset$이고 $|W \cup V| = |W| + |V|$이므로 $\mu$는 [[mass-distribution-principle]]의 유한 가법 질량이다.

**2.** $0 < r < 1$이고 $U$가 공집합이 아니고 유계이며 $\operatorname{diam} U \le r$인 $\mathbb{R}$의 열린집합이라 하자. $2^{-k-1} \le r < 2^{-k}$인 $0$ 이상의 정수 $k$를 잡는다. $U$의 두 점의 차는 $2^{-k}$보다 작으므로 $U$는 길이가 $2^{-k}$인 이웃한 칸 많아야 두 개와 만난다. $K$의 점이 있는 칸 가운데 $U$와 만나는 것들의 번호의 집합을 $W$라 하면 $U \cap K \subseteq A_{k,W}$이고
$$
\begin{aligned}
\mu(A_{k,W}) &\le 2 \cdot 2^{-k} = 4 \cdot 2^{-k-1} \\
&\le 4r = c\,r^s
\end{aligned}
$$
이다.

**3.** 결론은 $\mathscr{H}^1(K) \ge \frac14$이라는 것이다. 그러나 $K$는 가산이므로 [[hausdorff-measure-of-unions]]의 (3)에 의해 $\mathscr{H}^1(K) = 0$이다. $K$가 $\mathbb{R}$의 닫힌집합이 아니어서 콤팩트가 아닌 것이 까닭이다. 집합대수 위의 유한 가법 질량은 $K$를 유한 개의 집합으로 덮을 때만 힘을 쓴다. $K$를 한 점씩 무한히 많은 작은 집합으로 덮으면, 저마다의 질량이 작다는 것에서 그 합이 $1$ 이상이라는 결론이 나오지 않는다.
:::

:::exercise[쓸 수 있는 자리를 정한 이진 전개]
$A \subseteq \mathbb{N}$에 대하여
$$
\begin{aligned}
&E_A = \Bigl\{\sum_{i=1}^{\infty} a_i 2^{-i} : a_i \in \{0, 1\}, \\
&\qquad i \notin A \text{이면 } a_i = 0\Bigr\}
\end{aligned}
$$
이라 하고, 자연수 $k$에 대하여 $\alpha_k = |\{i \in A : i \le k\}|$라 하자.

1. $E_A$는 $\mathbb{R}$의 콤팩트 부분집합임을 보여라.
2. $\underline{\dim}_{\mathrm B} E_A \le \liminf_{k \to \infty} \dfrac{\alpha_k}{k}$임을 보여라.
3. $\dim_{\mathrm H} E_A = \underline{\dim}_{\mathrm B} E_A = \liminf_{k \to \infty} \dfrac{\alpha_k}{k}$임을 보여라.
4. $A$가 $3$의 배수가 아닌 자연수 전체의 집합일 때 $\dim_{\mathrm H} E_A$를 구하라.
:::

:::solution
$S = \{1, 2\}$라 하고, $x \in S^{\mathbb{N}}$에 대하여 $i \in A$이면 $a_i(x) = x_i - 1$, $i \notin A$이면 $a_i(x) = 0$으로 둔다. $\pi(x) = \sum_{i=1}^{\infty} a_i(x) 2^{-i}$이면 $\pi(S^{\mathbb{N}}) = E_A$이다. $k \ge 0$에 대하여 $c_k(x) = \sum_{i=1}^{k} a_i(x)2^{-i}$이라 하면 $c_k(x)$는 $2^{-k}$의 정수배이고
$$
c_k(x) \le \pi(x) \le c_k(x) + 2^{-k} \qquad (*)
$$
이다. $\lambda = \liminf_{k \to \infty} \frac{\alpha_k}{k}$로 쓴다. $0 \le \alpha_k \le k$이므로 이 수열은 유계이다.

**1.** $x$와 $y$의 처음 $k$글자가 같으면 $c_k(x) = c_k(y)$이고 $(*)$에 의해 $|\pi(x) - \pi(y)| \le 2^{-k}$이다. [[space-of-infinite-sequences-of-letters]]의 (2)에 의해 $d(x, y) < \frac1k$이면 처음 $k$글자가 같으므로 $\pi$는 연속이다. 같은 항목의 (5)에 의해 $S^{\mathbb{N}}$은 콤팩트이고, [[continuous-image-of-compact]]의 (1)에 의해 $E_A = \pi(S^{\mathbb{N}})$은 콤팩트이다.

**2.** $c_k(x)$의 값은 $A$의 원소인 $k$ 이하의 자리마다 $0$이나 $1$을 골라 정해지므로 많아야 $2^{\alpha_k}$개이다. $(*)$에 의해 $E_A$는 길이가 $2^{-k}$인 닫힌구간 $2^{\alpha_k}$개로 덮이고 $\operatorname{cvn}_k(E_A) \le 2^{\alpha_k}$이다. $\frac{\ln 2^{\alpha_k}}{k \ln 2} = \frac{\alpha_k}{k}$이므로 [[box-dimension]]의 (1)의 (vi)을 $C = 1$, $c = 0$에 쓰면 $\underline{\dim}_{\mathrm B} E_A \le \lambda$이다.

**3.** [[hausdorff-and-box-dimension]]의 (2)의 (ii)와 2에 의해
$$
\dim_{\mathrm H} E_A \le \underline{\dim}_{\mathrm B} E_A \le \lambda
$$
이므로 $\lambda \le \dim_{\mathrm H} E_A$만 보이면 된다. $\lambda = 0$이면 분명하다. $\lambda > 0$이라 하고 $0 \le t < \lambda$인 $t$를 잡는다. 상자 차원의 (1)의 (ii)를 수열 $(2^{\alpha_k})$에 쓰면, 자연수 $K$가 있어 $k \ge K$인 모든 $k$에서 $2^{\alpha_k} > 2^{kt}$이다.

길이 $k$인 낱말 $u$마다 $p(u) = 2^{-k}$으로 둔 일관된 함수가 정하는 $\mathcal{C}_S$ 위의 확률을 $\mu$라 하자([[probability-on-infinite-sequences]]의 (2)의 (ii)). $U$가 $0 < \operatorname{diam} U < 2^{-K}$인 유계인 열린집합이라 하고 $r = \operatorname{diam} U$라 하자. $2^{-k-1} \le r < 2^{-k}$인 정수 $k$를 잡으면 $k \ge K$이다. $\pi(x), \pi(y) \in U$이면 $(*)$에 의해
$$
|c_k(x) - c_k(y)| \le r + 2^{-k} < 2 \cdot 2^{-k}
$$
이다. $c_k$의 값은 $2^{-k}$의 정수배이므로, $\pi(x) \in U$인 $x$에서 $c_k(x)$의 값은 많아야 두 개이다. 그 값의 집합을 $V$라 하고
$$
B = \{x \in S^{\mathbb{N}} : c_k(x) \in V\}
$$
로 두면 $\pi^{-1}(U \cap E_A) \subseteq B$이고 $B$는 앞 $k$자리로 정해지는 집합이다. $c_k(x)$의 값 하나는 $A$의 원소인 $k$ 이하의 자리 $\alpha_k$개의 숫자를 모두 정한다. 자릿수가 $k$개인 이진 전개는 하나뿐이기 때문이다. 나머지 $k - \alpha_k$개의 자리는 자유로우므로 그런 길이 $k$인 낱말은 $2^{k - \alpha_k}$개이고, 그 확률의 합은 $2^{-\alpha_k}$이다. 따라서
$$
\begin{aligned}
\mu(B) &\le 2 \cdot 2^{-\alpha_k} \le 2 \cdot 2^{-kt} \\
&\le 2 \cdot (2r)^t = 2^{1+t} r^t
\end{aligned}
$$
이다. [[mass-distribution-principle]]의 (2)의 (i)과 (ii)를 $c = 2^{1+t}$, $\delta_0 = 2^{-K}$에 쓰면 $\dim_{\mathrm H} E_A \ge t$이다. $t$는 $\lambda$보다 작은 아무 수였으므로 $\dim_{\mathrm H} E_A \ge \lambda$이다.

**4.** $\alpha_k = k - \lfloor k/3 \rfloor$이고 $\frac{k}{3} - 1 < \lfloor k/3 \rfloor \le \frac{k}{3}$이므로 $\frac{\alpha_k}{k}$는 $\frac23$으로 수렴한다. 3에 의해 $\dim_{\mathrm H} E_A = \frac23$이다.
:::

:::exercise[곱의 차원이 차원의 합보다 큰 경우]
$E_A$는 앞 문제의 집합이다.
$$
\begin{aligned}
A = \{i \in \mathbb{N} : {}&\text{어떤 정수 } j \ge 0 \text{에서} \\
&3^{2j} < i \le 3^{2j+1}\}
\end{aligned}
$$
라 하고 $B = \mathbb{N} - A$라 하자. $A$와 $B$에 대한 $\alpha_k$를 각각 $\alpha_k$, $\beta_k$로 쓴다.

1. 모든 자연수 $k$에서 $\dfrac{k - 1}{4} \le \alpha_k \le \dfrac{3k}{4}$임을 보여라.
2. $\dim_{\mathrm H} E_A = \dim_{\mathrm H} E_B = \dfrac14$임을 보여라.
3. $G = \{(x, y) : x \in E_A,\ y \in E_B\}$일 때 $\dim_{\mathrm H} G = 1$임을 보여라.
4. $\overline{\dim}_{\mathrm B} E_A$와 $\overline{\dim}_{\mathrm B} E_B$를 구하고, 3이 곱의 하우스도르프 차원의 (3)과 어긋나지 않는 까닭을 말하라.
:::

:::solution
**1.** $k = 1$이면 $1 \notin A$이므로 $\alpha_1 = 0$이고 성립한다. $j \ge 0$이라 하자. $3^{2j}$ 이하인 $A$의 원소는 $0 \le l < j$인 $l$마다 $3^{2l+1} - 3^{2l} = 2 \cdot 9^l$개씩이므로 모두 $\frac{9^j - 1}{4}$개이다.

*$9^j < k \le 3 \cdot 9^j$일 때.*
$$
\begin{aligned}
\alpha_k &= \frac{9^j - 1}{4} + (k - 9^j) \\
&= k - \frac{3 \cdot 9^j + 1}{4}
\end{aligned}
$$
이다. $9^j < k$이므로 $\alpha_k > \frac{k-1}{4}$이고, $3 \cdot 9^j \ge k$이므로 $\alpha_k \le \frac{3k - 1}{4}$이다.

*$3 \cdot 9^j < k \le 9^{j+1}$일 때.* $\alpha_k = \frac{9^{j+1} - 1}{4}$이다. $k \le 9^{j+1} < 3k$이므로 $\frac{k-1}{4} \le \alpha_k < \frac{3k}{4}$이다.

**2.** 1에 의해 $\frac{\alpha_k}{k} \ge \frac14 - \frac{1}{4k}$이고, $k = 9^j$이면 등호가 성립한다. 따라서 $\frac{\alpha_k}{k}$의 하극한은 $\frac14$이다. $\alpha_k + \beta_k = k$이므로 1에 의해
$$
\frac{k}{4} \le \beta_k \le \frac{3k + 1}{4}
$$
이고, $k = 3 \cdot 9^j$이면 $\alpha_k = \frac{3k - 1}{4}$이므로 $\frac{\beta_k}{k} = \frac14 + \frac{1}{4k}$이다. 따라서 $\frac{\beta_k}{k}$의 하극한도 $\frac14$이다. 앞 문제의 3에 의해 두 차원은 $\frac14$이다.

**3.** *아래에서.* $h : G \to \mathbb{R}$를 $h(x, y) = x + y$로 정한다. $z \in [0, 1]$이면 [[digit-sets-as-attractors]]의 (2)에 의해 $d_i \in \{0, 1\}$인 $z = \sum_{i=1}^{\infty} d_i 2^{-i}$이 있고, $A$의 자리만 남긴 합은 $E_A$에, $B$의 자리만 남긴 합은 $E_B$에 들며 둘을 더하면 $z$이다. 따라서 $[0, 1] \subseteq h(G)$이다. $|u + v| \le \sqrt2\,\sqrt{u^2 + v^2}$이므로 $h$는 $\sqrt2$-립시츠이고, [[hausdorff-measure-and-volume|하우스도르프 측도: 길이·부피와의 비교]]의 (1), [[hausdorff-dimension]]의 (3)의 (i), [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (2)에 의해
$$
\begin{aligned}
1 &= \dim_{\mathrm H} [0, 1] \le \dim_{\mathrm H} h(G) \\
&\le \dim_{\mathrm H} G
\end{aligned}
$$
이다.

*위에서.* 앞 문제의 2의 풀이에서 본 것처럼 $\operatorname{cvn}_k(E_B) \le 2^{\beta_k} \le 2^{1/4} \cdot 2^{3k/4}$이므로 [[box-dimension]]의 (1)의 (v)에 의해 $\overline{\dim}_{\mathrm B} E_B \le \frac34$이다. [[hausdorff-dimension-of-products]]의 (4)와 (2)에 의해
$$
\begin{aligned}
\dim_{\mathrm H} G &\le \dim_{\mathrm H} E_A + \overline{\dim}_{\mathrm B} E_B \\
&\le \tfrac14 + \tfrac34 = 1
\end{aligned}
$$
이다. 따라서 $\dim_{\mathrm H} G = 1$이고, 이것은 $\dim_{\mathrm H} E_A + \dim_{\mathrm H} E_B = \frac12$보다 크다.

**4.** 3의 부등식에서 $1 \le \frac14 + \overline{\dim}_{\mathrm B} E_B$이므로 $\overline{\dim}_{\mathrm B} E_B = \frac34$이다. $\operatorname{cvn}_k(E_A) \le 2^{\alpha_k} \le 2^{3k/4}$이므로 $\overline{\dim}_{\mathrm B} E_A \le \frac34$이고, 두 집합의 자리를 바꾼 부등식 $\dim_{\mathrm H} G \le \overline{\dim}_{\mathrm B} E_A + \dim_{\mathrm H} E_B$에서 $\overline{\dim}_{\mathrm B} E_A = \frac34$이다. 두 집합 모두 하우스도르프 차원 $\frac14$과 위 상자 차원 $\frac34$이 다르므로 곱의 하우스도르프 차원의 (3)의 가정이 성립하지 않는다.
:::
