---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절 연습문제 2(a) (p.392) — 문제 '세 명을 낳거나 낳지 않는 집안의 전체 인원'의 2번과 같은 자손 분포(확률 1/2 씩으로 0 명이나 3 명)의 멸종 확률을 묻는다"
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.7절 Exercise 4.2(b) (p.63) — 문제 '두 세대에 한 번씩만 세기'의 1번과 같은 발상(짝수 번째 세대만 본 분기과정의 전이확률)"
added: 2026-12-30
---

:::exercise[아이가 없거나 하나이거나 셋인 집안]
자손 분포가 $\rho(0) = \rho(1) = \tfrac14$, $\rho(3) = \tfrac12$이고 한 명에서 시작하는 갈톤–왓슨 분기과정 $(Z_n)$을 생각하자.

1. $P_1(Z_2 = 0)$과 $P_1(Z_2 = 3)$을 구하여라.
2. $m_\rho$, $\sigma_\rho^2$, $\mathbb{E}_1(Z_2)$를 구하여라.
3. 멸종 확률 $q$를 구하여라. 두 명에서 시작하면 멸종할 확률은 얼마인가?
:::

:::solution
생성함수는 $f(s) = \tfrac14 + \tfrac14 s + \tfrac12 s^3$이다.

**1.** [[generating-function-of-a-generation|세대의 크기의 생성함수]]의 (4)와 (2)에 의해
$$
\begin{aligned}
P_1(Z_2 = 0) &= f(f(0)) = f\bigl(\tfrac14\bigr) \\
&= \frac14 + \frac1{16} + \frac1{128} = \frac{41}{128}
\end{aligned}
$$
이다. $Z_2 = 3$일 확률은 $Z_1$의 값으로 나눈다. $Z_1 = 1$이면 그 한 명이 셋을 낳아야 하고, 확률은 $\tfrac14 \cdot \tfrac12 = \tfrac18$이다. $Z_1 = 3$이면 세 사람의 아이 수가 모두 $1$이거나, 한 사람만 $3$이고 나머지는 $0$이다. 그 확률은 $\tfrac1{64} + 3 \cdot \tfrac12 \cdot \tfrac1{16} = \tfrac7{64}$이다([[galton-watson-process|갈톤–왓슨 분기과정]]의 (1)의 (iii)). 따라서
$$
P_1(Z_2 = 3) = \frac18 + \frac12 \cdot \frac7{64} = \frac{23}{128}
$$
이다.

**2.** $m_\rho = \tfrac14 + \tfrac32 = \tfrac74$이고 $\sum_{k \ge 0} k^2 \rho(k) = \tfrac14 + \tfrac92 = \tfrac{19}4$이므로 $\sigma_\rho^2 = \tfrac{19}4 - \tfrac{49}{16} = \tfrac{27}{16}$이다. [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]]의 (2)에 의해 $\mathbb{E}_1(Z_2) = \tfrac{49}{16}$이다.

**3.** $f(s) = s$에 $4$를 곱해 정리하면
$$
\begin{aligned}
0 &= 2s^3 - 3s + 1 \\
&= (s - 1)(2s^2 + 2s - 1)
\end{aligned}
$$
이다. $[0, 1]$에 드는 해는 $1$과 $\tfrac{\sqrt3 - 1}{2}$이고, [[extinction-probability|멸종 확률]]의 (2)에 의해 작은 쪽인
$$
q = \frac{\sqrt3 - 1}{2} \approx 0.366
$$
이 멸종 확률이다. 두 명에서 시작하면 같은 항목의 (3)에 의해 $q^2 = 1 - \tfrac{\sqrt3}{2} \approx 0.134$이다.
:::

:::exercise[한 세대를 그냥 넘길 수 있는 사람들]
$\rho$는 자손 분포이고 $0 \le \theta < 1$이다. 사람마다 따로, 확률 $\theta$로 한 세대를 그냥 넘기고(다음 세대에 자기 하나가 그대로 남는다) 확률 $1 - \theta$로 $\rho$를 따라 아이를 남긴다. 곧 자손 분포를
$$
\rho' = \theta\,\delta_1 + (1 - \theta)\,\rho
$$
로 바꾼다. $\rho$와 $\rho'$의 생성함수를 $f$, $g$라 하자.

1. $\rho'$의 멸종 확률은 $\rho$의 멸종 확률 $q$와 같음을 보여라.
2. $m_\rho < \infty$이면 $m_{\rho'} - 1 = (1 - \theta)(m_\rho - 1)$임을 보여라.
3. 모든 $n \ge 0$에서 $g_n(0) \le f_n(0)$임을 보이고, 이것이 1과 어긋나지 않는 까닭을 설명하여라. 여기서 $f_n$, $g_n$은 $f$, $g$를 $n$번 합성한 것이다.
:::

:::solution
$g(s) = \theta s + (1 - \theta) f(s)$이다.

**1.** $g(s) - s = (1 - \theta)(f(s) - s)$이고 $1 - \theta > 0$이므로 $[0, 1]$에서 $g(s) = s$인 것은 정확히 $f(s) = s$일 때이다. [[extinction-probability|멸종 확률]]의 (2)에 의해 두 멸종 확률은 같은 방정식의 가장 작은 해이므로 같다.

**2.** $m_{\rho'} = \theta + (1 - \theta) m_\rho$에서 $1 = \theta + (1 - \theta)$를 빼면 된다.

**3.** 먼저 $0 \le s \le q$이면 $f(s) \ge s$임을 보인다. $s = q$이면 등호이므로 $s < q$라 하자. 그러면 $q > 0$이고 $\rho(1) < 1$이다([[extinction-criterion|멸종의 판정]]의 (3)). $m_\rho \le 1$이면 같은 항목의 (1)에 의해, $m_\rho > 1$이면 (2)에 의해 $f(s) > s$이다. 따라서 $0 \le s \le q$이면
$$
\begin{aligned}
g(s) &= \theta s + (1 - \theta) f(s) \\
&\le f(s)
\end{aligned}
$$
이다. 이제 $n$에 대한 귀납법을 쓴다. $g_0(0) = f_0(0) = 0$이다. $g_n(0) \le f_n(0)$이라 하자. 1과 멸종 확률의 (1)에 의해 $g_n(0) \le q$이고, $f$는 줄지 않으므로([[generating-function-of-a-generation|세대의 크기의 생성함수]]의 (3))
$$
\begin{aligned}
g_{n+1}(0) &= g(g_n(0)) \le f(g_n(0)) \\
&\le f(f_n(0)) = f_{n+1}(0)
\end{aligned}
$$
이다. $g_n(0)$은 $n$세대까지 끊겼을 확률이다. 쉬어 가면 정해진 세대까지 끊길 확률은 커지지 않지만, $n$이 커질 때 두 열은 같은 $q$로 수렴한다. 멸종이 늦어질 뿐 언젠가 멸종할 확률은 변하지 않는다.
:::

:::exercise[아이마다 살아남아야 하는 집안]
$\rho$는 자손 분포이고 $0 < \theta \le 1$이다. 태어난 아이는 저마다 따로 확률 $\theta$로 살아남아 다음 세대의 사람이 된다. 곧 자손 분포를
$$
\begin{aligned}
&\rho_\theta(j) = \sum_{k \ge j} \rho(k) \\
&\quad \cdot C(k, j)\,\theta^j (1 - \theta)^{k-j}
\end{aligned}
$$
으로 바꾼다. $\rho$의 생성함수를 $f$라 하자.

1. $\rho_\theta$가 분포이고 그 생성함수가 $f(1 - \theta + \theta s)$이며, $[0, \infty]$에서 $m_{\rho_\theta} = \theta m_\rho$임을 보여라.
2. $1 < m_\rho < \infty$이면 $\rho_\theta$의 멸종 확률이 $1$인 것은 정확히 $\theta \le \tfrac{1}{m_\rho}$일 때임을 보여라.
3. $\rho(2) = 1$일 때 $\rho_\theta$의 멸종 확률을 $\theta$로 나타내어라.
:::

:::solution
**1.** $\rho_\theta(j) \ge 0$이다. $s \in [0, 1]$에서 $0$ 이상인 항의 합은 차례를 바꾸어도 되므로 [[binomial-theorem|이항정리]]의 (1)에 의해
$$
\begin{aligned}
&\sum_{j \ge 0} \rho_\theta(j)\,s^j \\
&= \sum_{k \ge 0} \rho(k) \sum_{j=0}^{k} C(k, j) \\
&\qquad \cdot (\theta s)^j (1 - \theta)^{k-j} \\
&= \sum_{k \ge 0} \rho(k)\,(1 - \theta + \theta s)^k \\
&= f(1 - \theta + \theta s)
\end{aligned}
$$
이다. $s = 1$이면 값이 $f(1) = 1$이므로 $\rho_\theta$는 분포이다. 같은 방법으로 $s^j$ 대신 $j$를 곱해 더하면 안쪽의 합은 시행 횟수가 $k$이고 성공 확률이 $\theta$인 이항분포의 평균 $k\theta$이므로([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1), $k = 0$이면 $0$) $m_{\rho_\theta} = \sum_{k \ge 0} k\theta\,\rho(k) = \theta m_\rho$이다.

**2.** $\theta > \tfrac{1}{m_\rho}$이면 $m_{\rho_\theta} > 1$이므로 [[extinction-criterion|멸종의 판정]]의 (2)에 의해 멸종 확률은 $1$보다 작다. $\theta \le \tfrac{1}{m_\rho}$이라 하자. $m_{\rho_\theta} \le 1$이고 $m_\rho > 1$이므로 $\theta < 1$이다. $\rho(k) > 0$인 $k$가 있으므로 $\rho_\theta(0) = f(1 - \theta) \ge \rho(k)(1 - \theta)^k > 0$이고 $\rho_\theta(1) < 1$이다. 멸종의 판정의 (1)에 의해 멸종 확률은 $1$이다.

**3.** 생성함수는 $(1 - \theta + \theta s)^2$이다. $(1 - \theta + \theta s)^2 = s$를 정리하면
$$
\begin{aligned}
&\theta^2 s^2 - \bigl(1 - 2\theta(1 - \theta)\bigr) s \\
&\quad + (1 - \theta)^2 = 0
\end{aligned}
$$
이다. $s = 1$이 한 해이고 두 해의 곱이 $\bigl(\tfrac{1-\theta}{\theta}\bigr)^2$이므로 다른 해는 $\bigl(\tfrac{1-\theta}{\theta}\bigr)^2$이다. [[extinction-probability|멸종 확률]]의 (2)에 의해 멸종 확률은
$$
\min\Bigl\{1, \Bigl(\frac{1 - \theta}{\theta}\Bigr)^2\Bigr\}
$$
이다. $\theta \le \tfrac12$이면 $1$이고 $\theta > \tfrac12$이면 $1$보다 작으므로 $m_\rho = 2$일 때의 2와 맞는다. $\theta = \tfrac35$이면 $\tfrac49$, $\theta = 1$이면 $0$이다.
:::

:::exercise[두 세대에 한 번씩만 세기]
자손 분포가 $\rho$이고 생성함수가 $f$, 멸종 확률이 $q$인 갈톤–왓슨 분기과정 $(Z_n)$에서 짝수 번째 세대만 센다. $\alpha(j) = P_1(Z_2 = j)$로 두자.

1. $P_1$에 대하여 $(Z_{2n})_{n \ge 0}$은 자손 분포가 $\alpha$인 갈톤–왓슨 분기과정임을 보이고, $\alpha$의 멸종 확률이 $q$임을 보여라.
2. $\rho(1) < 1$이라 하자. $0 \le s < 1$이고 $f(f(s)) = s$이면 $s = q$임을 보여라. 곧 $[0, 1)$에서 $s$와 $f(s)$를 오가는 서로 다른 두 수는 없다.
:::

:::solution
**1.** $u : \{0, \dots, n\} \to \mathbb{Z}_{\ge 0}$에 대하여, [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (4)의 (i)을 시각 $2n - 2, \dots, 2, 0$에서 차례로 쓰면
$$
\begin{aligned}
&P_1(Z_0 = u(0), \dots, Z_{2n} = u(n)) \\
&= \delta_1(u(0)) \prod_{l=0}^{n-1} p_2(u(l), u(l+1))
\end{aligned}
$$
이다. [[galton-watson-process|갈톤–왓슨 분기과정]]의 (4)에 의해 $p_2(i, \cdot) = \alpha^{*i}$이므로 $p_2$는 자손 분포가 $\alpha$인 분기과정의 전이함수이다. 사건 $\{Z_{2n} = c\}$는 유한 시각으로 정해지므로 가산 상태의 마르코프 연쇄의 (7)에 의해 $(Z_{2n})$은 그런 분기과정이다.

$\alpha$의 생성함수는 $f_2$이고 이것을 $n$번 합성한 것은 $f_{2n}$이다. [[extinction-probability|멸종 확률]]의 (1)에 의해 $\alpha$의 멸종 확률은 $\lim_{n \to \infty} f_{2n}(0)$이고, 이것은 수렴하는 수열 $(f_n(0))$의 부분수열의 극한이므로 $q$이다.

**2.** $f_2(s) = s$이면 귀납법으로 모든 $n$에서 $f_{2n}(s) = s$이다. $\rho(1) < 1$이고 $s < 1$이므로 [[extinction-criterion|멸종의 판정]]의 (4)에 의해 $f_{2n}(s)$는 $q$로 수렴한다. 따라서 $s = q$이다. $q = 1$이면 이것은 $s < 1$과 어긋나므로 그런 $s$가 없다. $s$와 $f(s)$가 모두 $[0, 1)$에 들고 $f(f(s)) = s$이면 두 수 모두 $q$이므로 서로 같다.
:::

:::exercise[세 명을 낳거나 낳지 않는 집안의 전체 인원]
$0 < a < 1$이고 $\rho(3) = a$, $\rho(0) = 1 - a$라 하자. 한 명에서 시작하는 분기과정의 전체 자손 수를 $W$라 한다.

1. $k \ge 0$에서
   $$
   \begin{aligned}
   &P_1(W = 3k + 1) \\
   &\quad = \frac{C(3k+1, k)}{3k+1} \\
   &\qquad \cdot a^k (1 - a)^{2k+1}
   \end{aligned}
   $$
   이고, 자연수 $n$이 $3k + 1$ 꼴이 아니면 $P_1(W = n) = 0$임을 보여라.
2. $a = \tfrac12$일 때 $P_1(W \le 4)$를 구하고, 다음 합을 구하여라.
   $$
   \sum_{k \ge 0} \frac{C(3k+1, k)}{(3k+1)\,2^{3k+1}}
   $$
3. 다음 합을 구하여라.
   $$
   \sum_{k \ge 0} \frac{C(3k+1, k)\,2^{2k+1}}{(3k+1)\,3^{3k+1}}
   $$
4. $a = \tfrac14$일 때 $W$의 평균을 구하여라. $a = \tfrac13$이면 어떤가?
:::

:::solution
**1.** [[total-progeny-of-a-branching-process|분기과정의 전체 자손 수]]의 (3)에 의해 $P_1(W = n) = \tfrac1n\,\rho^{*n}(n - 1)$이다. $\rho^{*n}(n - 1)$은 $n$명의 아이 수가 저마다 $0$이거나 $3$이고 합이 $n - 1$일 확률이다. 세 명을 낳는 사람이 $k$명이면 $3k = n - 1$이어야 하므로 $n = 3k + 1$일 때에만 양수이고, 그때 $k$명을 고르는 방법이 $C(n, k)$가지, 나머지는 $2k + 1$명이다. 따라서 $\rho^{*n}(n - 1) = C(3k+1, k)\,a^k (1 - a)^{2k+1}$이다.

**2.** $P_1(W = 1) = \tfrac12$, $P_1(W = 4) = \tfrac{4}{4} \cdot \tfrac12 \cdot \tfrac18 = \tfrac1{16}$이므로 $P_1(W \le 4) = \tfrac9{16}$이다. $a = \tfrac12$이면 $a^k(1 - a)^{2k+1} = 2^{-(3k+1)}$이므로 구하는 합은 모든 $n$에 걸친 $P_1(W = n)$의 합이고, 같은 항목의 (3)에 의해 멸종 확률 $q$이다. $\tfrac12 + \tfrac12 s^3 = s$는
$$
(s - 1)(s^2 + s - 1) = 0
$$
과 같고, $[0, 1]$의 가장 작은 해는 $\tfrac{\sqrt5 - 1}{2}$이다. 따라서 합은 $\tfrac{\sqrt5 - 1}{2} \approx 0.618$이다.

**3.** $a = \tfrac13$이면 $a^k(1 - a)^{2k+1} = \tfrac{2^{2k+1}}{3^{3k+1}}$이므로 이 합도 멸종 확률이다. $m_\rho = 3a = 1$이고 $\rho(1) = 0 < 1$이므로 [[extinction-criterion|멸종의 판정]]의 (1)에 의해 합은 $1$이다.

**4.** $a = \tfrac14$이면 $m_\rho = \tfrac34 < 1$이므로 분기과정의 전체 자손 수의 (4)에 의해 평균은 $\tfrac{1}{1 - 3/4} = 4$이다. $a = \tfrac13$이면 $W$는 거의 확실히 유한하지만 $m_\rho = 1$이므로 평균은 $\infty$이다.
:::

:::exercise[평균과 분산으로 살아남을 확률 누르기]
자손 분포 $\rho$가 $m = m_\rho > 1$이고 $\sum_{k \ge 0} k^2 \rho(k) < \infty$라 하자. $\sigma^2 = \sigma_\rho^2$, 멸종 확률을 $q$라 한다.

1. 모든 $n \ge 0$에서 다음이 성립함을 보여라.
   $$
   P_1(Z_n > 0) \ge \frac{m(m - 1)}{m(m - 1) + \sigma^2}
   $$
2. $1 - q$도 이 수 이상임을 보이고, $\sigma^2 = 0$일 때 무엇을 말하는지 적어라.
3. $\rho(0) = \rho(1) = \tfrac14$, $\rho(3) = \tfrac12$일 때 이 수와 $1 - q$를 견주어라.
:::

:::solution
**1.** $Z_n$과 $\chi_{\{Z_n > 0\}}$은 유한 시각의 함수이므로 이산 확률공간 위의 확률변수로 보고 [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (1)을 쓸 수 있다. $Z_n = Z_n\,\chi_{\{Z_n > 0\}}$이므로
$$
\mathbb{E}_1(Z_n)^2 \le \mathbb{E}_1(Z_n^2)\,P_1(Z_n > 0)
$$
이다. $\mathbb{E}_1(Z_n) = m^n$이므로([[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]]의 (2)) 양쪽을 $m^{2n}$으로 나누고 같은 항목의 (4)를 쓰면
$$
\begin{aligned}
1 &\le \mathbb{E}_1\bigl((Z_n/m^n)^2\bigr)\,P_1(Z_n > 0) \\
&\le \Bigl(1 + \frac{\sigma^2}{m(m-1)}\Bigr) P_1(Z_n > 0)
\end{aligned}
$$
이다. 괄호 안의 양수로 나누면 1이다.

**2.** [[extinction-probability|멸종 확률]]의 (1)에 의해 $P_1(Z_n > 0) = 1 - P_1(Z_n = 0)$은 $1 - q$로 수렴하고, 부등식은 극한에서도 성립한다. $\sigma^2 = 0$이면 아래 한계가 $1$이므로 $q = 0$이다. 아이의 수가 흔들리지 않고 평균이 $1$보다 크면 집안은 끊기지 않는다.

**3.** 문제 '아이가 없거나 하나이거나 셋인 집안'에서 $m = \tfrac74$, $\sigma^2 = \tfrac{27}{16}$, $q = \tfrac{\sqrt3 - 1}{2}$이다. $m(m - 1) = \tfrac{21}{16}$이므로 아래 한계는 $\tfrac{21}{48} = \tfrac7{16} \approx 0.438$이고, $1 - q = \tfrac{3 - \sqrt3}{2} \approx 0.634$이다. 평균과 분산만으로도 열에 넷은 살아남는다는 것을 알 수 있다.
:::

:::exercise[한 세대가 모두 같은 수의 아이를 낳을 때]
시각의 집합이 $\mathbb{N}$이고 좌표 $\xi_1, \xi_2, \dots$가 서로 독립이며 모두 $\mathbb{Z}_{\ge 0}$ 위의 분포 $\rho$를 따른다고 하자. $m = m_\rho < \infty$이다. $n$번째 걸음에 그 세대의 모든 사람이 똑같이 $\xi_n$명의 아이를 낳는다. 곧
$$
Y_0 = 1, \qquad Y_n = Y_{n-1}\,\xi_n
$$
이다.

1. $\mathbb{E}(Y_n) = m^n$이고 $P(Y_n = 0) = 1 - (1 - \rho(0))^n$임을 보여라.
2. $\rho(0) > 0$이면 $m$이 아무리 커도 거의 확실히 $Y_n = 0$인 $n$이 있음을 보여라.
3. $\rho(0) = \tfrac13$, $\rho(3) = \tfrac23$일 때, 사람마다 따로 아이의 수를 정하는 갈톤–왓슨 분기과정의 멸종 확률과 견주어라.
4. 3에서 $Y_n > 0$일 때의 $Y_n$의 값과 그 확률을 구하고, $\mathbb{E}(Y_n) = 2^n$을 다시 확인하여라.
:::

:::solution
**1.** $Y_n = \xi_1 \cdots \xi_n$이다($n = 0$이면 $1$). $\xi_1, \dots, \xi_n$은 서로 독립이고 평균이 $m$이므로 [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (3)에 의해 $\mathbb{E}(Y_n) = m^n$이다. $Y_n \ne 0$인 것은 정확히 $\xi_1, \dots, \xi_n$이 모두 $0$이 아닐 때이므로 그 확률은 $(1 - \rho(0))^n$이다.

**2.** 사건 $\{Y_n \ne 0\}$은 $n$이 커질 때 줄어들고 확률은 $(1 - \rho(0))^n$으로 $0$에 수렴한다. [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (ii)에 의해 모든 $n$에서 $Y_n \ne 0$일 확률은 $0$이다.

**3.** 분기과정에서는 $f(s) = \tfrac13 + \tfrac23 s^3$이고 $f(s) = s$는 $2s^3 - 3s + 1 = 0$이다. [[extinction-probability|멸종 확률]]의 (2)에 의해 멸종 확률은 $\tfrac{\sqrt3 - 1}{2} \approx 0.366$이고 $1$보다 작다. 한 사람의 아이 수의 분포와 세대의 평균 $2^n$은 두 과정에서 같은데, $(Y_n)$은 거의 확실히 언젠가 $0$이 된다. 분기과정에서는 사람이 많아지면 모두가 한꺼번에 아이를 낳지 않는 일이 드물지만, 여기서는 사람이 몇 명이든 다음 세대가 빌 확률이 $\tfrac13$이다.

**4.** $\xi_i$의 값은 확률 $1$로 $0$이나 $3$이므로 $Y_n > 0$이면 $Y_n = 3^n$이고, 그 확률은 $\bigl(\tfrac23\bigr)^n$이다. $3^n \cdot \bigl(\tfrac23\bigr)^n = 2^n$이다. 드물게 살아남은 큰 값 하나가 평균을 떠받친다.
:::
