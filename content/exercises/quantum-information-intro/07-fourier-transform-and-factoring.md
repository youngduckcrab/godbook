---
written_by: Claude
status: reviewed
sources:
  - ref: watrous-quantum-information
    loc: "7.2절 Phase estimation procedure, Warm-up: approximating phases with low precision, p.192 — 문제 '눈금이 둘인 위상 추정'의 1과 같은 결과(출처는 제어 큐비트가 하나일 때 0과 1이 나올 확률 cos²(πθ), sin²(πθ)를 구한다)"
added: 2026-12-29
---

:::exercise[일정한 간격으로 놓인 벡터의 푸리에 변환]
$d$, $L$이 자연수이고 $N = dL$, $s$가 정수이다. $\mathbb{Z}_N$의 상태벡터
$$
\psi = \frac{1}{\sqrt{L}} \sum_{j=0}^{L-1} e_{jd + s}
$$
를 생각하자. $\mathsf{F}_N\psi$를 기준 측정으로 잴 때 결과 $[k]$의 확률을 모두 구하여라. 그 확률이 $s$에 달려 있는가?
:::

:::solution
$0 \le j \le L - 1$에서 $jd + s$들은 $N$을 법으로 서로 합동이 아니므로 $\psi$는 상태벡터이다. $\mathsf{F}_Ne_{jd+s} = \tfrac{1}{\sqrt{N}}\sum_k \omega_N^{(jd+s)k}e_k$이고 $\omega_N^d = \omega_L$이므로 $\mathsf{F}_N\psi$의 $[k]$에서의 값은
$$
\frac{\omega_N^{sk}}{\sqrt{NL}} \sum_{j=0}^{L-1} \omega_L^{jk}
$$
이다. $L \mid k$이면 합은 $L$이다. $L \nmid k$이면 $\omega_L^k \ne 1$이고 $(\omega_L^k - 1)\sum_{j=0}^{L-1}\omega_L^{jk} = \omega_L^{kL} - 1 = 0$이므로 합은 $0$이다. $|\omega_N^{sk}| = 1$이므로 [[quantum-fourier-transform|양자 푸리에 변환]]의 (6)의 확률은
$$
\begin{aligned}
L \mid k &: \quad \frac{L^2}{NL} = \frac{1}{d}, \\
L \nmid k &: \quad 0
\end{aligned}
$$
이다. 곧 $L = N/d$의 배수 $0, L, 2L, \dots, (d-1)L$이 확률 $\tfrac{1}{d}$씩 나온다. $s$는 절댓값이 $1$인 인자에만 들어 있으므로 확률은 $s$에 달려 있지 않다.
:::

:::exercise[양자 푸리에 변환의 고윳값]
$N$이 자연수이다.

1. $\mathsf{F}_N$의 고윳값은 $1$, $-1$, $i$, $-i$ 가운데 있음을 보여라.
2. $e_0 + \mathsf{F}_Ne_0$과 $e_0 - \mathsf{F}_Ne_0$을 써서, $1$은 언제나 고윳값이고 $N \ge 2$이면 $-1$도 고윳값임을 보여라.
3. $\mathsf{F}_N$의 $1$에 속하는 고유공간과 $-1$에 속하는 고유공간의 차원의 합이 $\lfloor N/2 \rfloor + 1$임을 보여라.
4. $N = 4$일 때 고윳값과 그 고유공간의 차원을 모두 구하여라.
:::

:::solution
[[quantum-fourier-transform|양자 푸리에 변환]]의 (2)에 의해 $\mathsf{F}_N^2e_j = e_{-j}$이고 $\mathsf{F}_N^4 = \mathsf{I}$이다.

**1.** $\mathsf{F}_Nv = \lambda v$이고 $v \ne 0$이면 $v = \mathsf{F}_N^4v = \lambda^4v$이므로 $\lambda^4 = 1$이다. $\lambda^4 - 1 = (\lambda - 1)(\lambda + 1)(\lambda - i)(\lambda + i)$이므로 $\lambda$는 넷 가운데 하나이다.

**2.** $\mathsf{F}_N^2e_0 = e_0$이므로
$$
\begin{aligned}
\mathsf{F}_N(e_0 + \mathsf{F}_Ne_0) &= \mathsf{F}_Ne_0 + e_0, \\
\mathsf{F}_N(e_0 - \mathsf{F}_Ne_0) &= -(e_0 - \mathsf{F}_Ne_0)
\end{aligned}
$$
이다. $(\mathsf{F}_Ne_0)([0]) = \tfrac{1}{\sqrt{N}}$이므로 두 벡터의 $[0]$에서의 값은 $1 + \tfrac{1}{\sqrt{N}}$과 $1 - \tfrac{1}{\sqrt{N}}$이다. 앞의 것은 언제나 $0$이 아니고, 뒤의 것은 $N \ge 2$이면 $0$이 아니다. $N = 1$이면 $\mathsf{F}_1 = \mathsf{I}$이고 뒤의 벡터는 $0$이다.

**3.** $E_1$, $E_{-1}$을 두 고유공간, $K = \operatorname{Ker}(\mathsf{F}_N^2 - \mathsf{I})$라 하자. $E_1$과 $E_{-1}$은 $K$에 들어 있다. $v \in K$이면
$$
v = \tfrac{1}{2}(v + \mathsf{F}_Nv) + \tfrac{1}{2}(v - \mathsf{F}_Nv)
$$
이고, $\mathsf{F}_N^2v = v$이므로 앞의 것은 $E_1$에, 뒤의 것은 $E_{-1}$에 속한다. 따라서 $E_1$의 기저와 $E_{-1}$의 기저를 이은 열은 $K$를 생성한다. 이 열은 일차독립이다. 그 일차결합이 $0$이면 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (i)에 의해 $E_1$ 쪽의 합과 $E_{-1}$ 쪽의 합이 각각 $0$이기 때문이다. 곧 두 차원의 합은 $\dim K$이다.

$(\mathsf{F}_N^2v)([j]) = v([-j])$이므로 $v \in K$인 것은 정확히 모든 $j$에서 $v([j]) = v([-j])$일 때이다. 이런 $v$는 $0 \le j \le N/2$인 정수 $j$에서의 값으로 정해지고 그 값은 자유롭게 고를 수 있다. $0 \le j \le N - 1$인 $j$는 $j$와 $N - j$를 짝지으면 이 범위의 수 하나와 꼭 한 번씩 만나기 때문이다($j = 0$은 자신과, $N$이 짝수이면 $N/2$도 자신과 짝이다). 그 개수는 $\lfloor N/2 \rfloor + 1$이다.

**4.** 벡터를 $[0], [1], [2], [3]$에서의 값으로 적어
$$
\begin{aligned}
v_1 &= (1, 0, 1, 0), \\
v_2 &= (1, 1, -1, 1), \\
v_3 &= (1, -1, -1, -1), \\
v_4 &= (0, 1, 0, -1)
\end{aligned}
$$
로 두고 양자 푸리에 변환의 정의로 계산하면
$$
\begin{aligned}
\mathsf{F}_4v_1 &= v_1, & \mathsf{F}_4v_2 &= v_2, \\
\mathsf{F}_4v_3 &= -v_3, & \mathsf{F}_4v_4 &= i\,v_4
\end{aligned}
$$
이다. 예컨대 마지막 식은 $\tfrac{1}{2}(i^k - i^{-k})$가 $k = 0, 1, 2, 3$에서 $0, i, 0, -i$라는 것이다. 네 벡터는 $0$이 아니고 서로 직교하므로 일차독립이고, $4$차원 공간의 기저이다. 고유공간의 차원은 $1$에서 $2$ 이상, $-1$에서 $1$ 이상, $i$에서 $1$ 이상이다. 서로 다른 고윳값의 고유공간의 기저를 모두 이은 열은 3에서와 같이 일차독립이므로 차원의 합은 $4$ 이하이다. 따라서 $1$은 $2$차원, $-1$은 $1$차원, $i$는 $1$차원이고, $-i$는 고윳값이 아니다. 3의 식과도 맞는다. $2 + 1 = \lfloor 4/2 \rfloor + 1$이다.
:::

:::exercise[눈금이 둘인 위상 추정]
$U$가 $Y$의 유니터리 사상이고 $w$가 $Uw = \exp(2\pi i\theta)w$인 상태벡터이며 $0 \le \theta < 1$이다. $N = 2$로 위상 추정을 한다.

1. 결과 $0$의 확률이 $(\cos(\pi\theta))^2$임을 보여라. $\theta = \tfrac{1}{4}$과 $\theta = \tfrac{3}{4}$을 이 확률로 가를 수 있는가?
2. $\Lambda_2(U)$를 쓴 뒤 $\mathsf{F}_2^*$를 쓰기 전에 첫째 큐비트에 $\mathsf{P}(-\pi/2)$를 쓴다. 결과 $0$의 확률이 $\tfrac{1}{2}(1 + \sin(2\pi\theta))$임을 보여라.
3. 1과 2의 두 확률을 모두 알면 $\theta$가 정해짐을 보여라.
:::

:::solution
**1.** $N = 2$이면 $h_\theta([0]) = \tfrac{1}{2}(1 + \exp(2\pi i\theta)) = \exp(\pi i\theta)\cos(\pi\theta)$이다. [[phase-estimation|위상 추정]]의 (2)에 의해 결과 $0$의 확률은 그 절댓값의 제곱 $(\cos(\pi\theta))^2$이다. $(\cos(\pi/4))^2 = (\cos(3\pi/4))^2 = \tfrac{1}{2}$이므로 두 경우를 가르지 못한다. 일반적으로 $\theta$와 $1 - \theta$에서 확률이 같다($0 < \theta < 1$).

**2.** $\mathsf{F}_2e_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이므로 $\Lambda_2(U)$를 쓴 뒤의 상태벡터는 $\tfrac{1}{\sqrt{2}}(e_0 + \exp(2\pi i\theta)e_1) \otimes w$이다. $\mathsf{P}(-\pi/2)$를 쓰면 $e_1$의 계수에 $\exp(-i\pi/2)$가 곱해져 $\exp(2\pi i(\theta - \tfrac{1}{4}))$이 된다. 이것은 $\theta$를 $\theta - \tfrac{1}{4}$로 바꾼 것과 같으므로 1의 계산에 의해 결과 $0$의 확률은 $(\cos(\pi\theta - \pi/4))^2$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)과 (2)에 의해 이것은
$$
\begin{aligned}
&\tfrac{1}{2}\bigl(1 + \cos(2\pi\theta - \pi/2)\bigr) \\
&\quad = \tfrac{1}{2}\bigl(1 + \sin(2\pi\theta)\bigr)
\end{aligned}
$$
이다.

**3.** 1의 확률은 $\tfrac{1}{2}(1 + \cos(2\pi\theta))$이므로 두 확률은 $\cos(2\pi\theta)$와 $\sin(2\pi\theta)$를 정한다. $0 \le \theta, \theta' < 1$에서 두 값이 같으면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\theta - \theta'$은 정수이고, $|\theta - \theta'| < 1$이므로 $\theta = \theta'$이다. 다만 한 번 재어 얻는 것은 $0$이나 $1$이고 확률 자체가 아니다. 확률을 어림하려면 여러 번 되풀이해야 한다.
:::

:::exercise[위상 추정이 크게 빗나갈 확률]
$N$이 자연수, $\theta$가 실수, $l \ge 2$가 정수이고 $w$가 $Uw = \exp(2\pi i\theta)w$인 상태벡터이다. $w$로 하는 위상 추정에서, 결과 $k$가 "모든 정수 $z$에서 $\bigl|\theta - \tfrac{k}{N} - z\bigr| \ge \tfrac{l}{N}$"을 만족하면 빗나갔다고 하자.

1. 빗나갈 확률이 $\dfrac{1}{2(l - 1)}$ 이하임을 보여라.
2. 확률 $0.9$ 이상으로 $\bigl|\theta - \tfrac{k}{N} - z\bigr| < \tfrac{1}{1000}$인 정수 $z$가 있게 하려면 $N$을 $2$의 어떤 거듭제곱으로 잡으면 충분한가?
:::

:::solution
**1.** 빗나간 결과 $k$마다 $\bigl|\theta - \tfrac{k}{N} - z_k\bigr| \le \tfrac{1}{2}$인 정수 $z_k$를 하나 고르고 $m_k = k + z_kN$으로 두면
$$
\Bigl|\theta - \frac{k}{N} - z_k\Bigr| = \frac{|N\theta - m_k|}{N}
$$
이고, 빗나갔다는 가정에서 $|N\theta - m_k| \ge l > 0$이다. [[phase-estimation|위상 추정]]의 (5)에 의해 이 결과의 확률은
$$
q_\theta(k) \le \frac{1}{4(N\theta - m_k)^2}
$$
이다. $0 \le k \le N - 1$이므로 서로 다른 $k$의 $m_k$는 서로 다르다.

$m_k > N\theta$인 $m_k$들을 작은 것부터 늘어놓으면 $j$번째($j \ge 1$) 것은 $N\theta + l + (j - 1)$ 이상이다. 따라서 이들이 주는 $(N\theta - m_k)^{-2}$의 합은, 개수를 $J$라 할 때
$$
\begin{aligned}
&\sum_{j=1}^{J} \frac{1}{(l + j - 1)^2} \\
&\quad \le \sum_{j=1}^{J} \Bigl(\frac{1}{l + j - 2} - \frac{1}{l + j - 1}\Bigr) \\
&\quad = \frac{1}{l - 1} - \frac{1}{l + J - 1} \le \frac{1}{l - 1}
\end{aligned}
$$
이하이다. $a \ge 2$이면 $\tfrac{1}{a^2} \le \tfrac{1}{(a - 1)a}$이라는 것과 [[telescoping-sum|망원 합]]의 (2)를 썼다. $m_k < N\theta$인 것들의 합도 큰 것부터 늘어놓으면 같은 상한을 갖는다. 그러므로 빗나갈 확률은 $\tfrac{1}{4} \cdot \tfrac{2}{l - 1} = \tfrac{1}{2(l - 1)}$ 이하이다.

**2.** $l = 6$이면 빗나갈 확률이 $\tfrac{1}{10}$ 이하이다. 빗나가지 않으면 $\bigl|\theta - \tfrac{k}{N} - z\bigr| < \tfrac{6}{N}$인 정수 $z$가 있으므로 $N \ge 6000$이면 충분하다. $2^{12} = 4096 < 6000 \le 8192 = 2^{13}$이므로 $N = 2^{13}$으로 잡는다.
:::

:::exercise[n = 33, a = 5 에서 측정 결과로 약수 찾기]
$n = 33$, $a = 5$로 양자 위수 찾기를 한다.

1. $N$을 구하고, 결과 $k = 410$, $k' = 1024$의 어림 분모 $D(410)$, $D(1024)$와 그 최소공배수 $R$을 구하여라.
2. $R$이 확인을 통과함을 보이고, 이것으로 $33$의 약수를 찾아라. $R$은 정말로 위수인가?
3. $k = 614$ 하나만 얻었다면 어떤가?
:::

:::solution
**1.** $33^2 = 1089$이고 $1089 \le 2048 < 2178$이므로 $N = 2^{11} = 2048$이다. 가까운 분수의 조건은 분모가 $33$보다 작고 차가 $\tfrac{1}{2178}$ 이하인 것이다.

$\tfrac{410}{2048} = \tfrac{205}{1024} = [0; 4, 1, 204]$이고 수렴분수는 $\tfrac{0}{1}, \tfrac{1}{4}, \tfrac{1}{5}, \tfrac{205}{1024}$이다. $\tfrac{205}{1024} - \tfrac{1}{5} = \tfrac{1}{5120} \le \tfrac{1}{2178}$이므로 $D(410) = 5$이다. [[quantum-order-finding|양자 위수 찾기]]의 정의에 적힌 대로 조건에 맞는 수렴분수를 하나 찾으면 다른 것은 볼 필요가 없다.

$\tfrac{1024}{2048} = \tfrac{1}{2} = [0; 2]$이고 수렴분수 $\tfrac{1}{2}$이 조건에 맞으므로 $D(1024) = 2$이다. 따라서 $R = \operatorname{lcm}(5, 2) = 10$이다.

**2.** $33$을 법으로 $5^2 = 25 \equiv -8$, $5^4 \equiv 64 \equiv -2$, $5^5 \equiv -10 \equiv 23$이고 $5^{10} \equiv 100 \equiv 1$이다. 확인을 통과하고 $R = 2 \cdot 5$이다. $5^5 - 1 \equiv 22$이므로 $\gcd(5^5 - 1, 33) = \gcd(22, 33) = 11$이고, $33 = 3 \cdot 11$이다.

$R$은 위수이다. [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 위수는 $10$의 약수인데, $5^1$, $5^2$, $5^5$은 모두 $1$과 합동이 아니기 때문이다. 약수를 찾는 데에는 이 확인이 필요하지 않다. $11$이 $33$을 나누는지만 보면 된다.

**3.** $\tfrac{614}{2048} = \tfrac{307}{1024} = [0; 3, 2, 1, 50, 2]$이고 수렴분수는 $\tfrac{0}{1}, \tfrac{1}{3}, \tfrac{2}{7}, \tfrac{3}{10}, \dots$이다. $\tfrac{3}{10} - \tfrac{307}{1024} = \tfrac{1}{5120}$이므로 $D(614) = 10$이고, 한 번의 결과로 위수 $10$을 얻는다. $\tfrac{3}{10}$은 기약분수이고 $\tfrac{2}{10}$와 $\tfrac{5}{10}$는 약분된다는 것이 1과의 차이이다.
:::

:::exercise[다른 기준벡터로 시작한 위수 찾기]
$n \ge 2$, $\gcd(a, n) = 1$, $0 \le y \le n - 1$이고 $N$은 위수 찾기의 것이다. $e_1$ 대신 $e_y$로 $M_a$의 위상 추정을 한다. $n' = n/\gcd(y, n)$, $r' = \operatorname{ord}_{n'}(a)$라 하자($y = 0$이면 $\gcd(0, n) = n$이고 $n' = 1$, $r' = 1$이다).

1. $J \in L(\mathbb{C}^{\mathbb{Z}_{r'}}, \mathbb{C}^{\mathbb{Z}_n})$을 $0 \le j \le r' - 1$에서 $Je_j = e_{ya^j}$로 정하자. $J$는 유니터리 사상이고, $\mathbb{Z}_{r'}$의 $U_\tau$에 대하여 $M_aJ = JU_\tau$임을 보여라.
2. 결과 $k$의 확률이 $\tfrac{1}{r'}\sum_{c=0}^{r'-1} q_{c/r'}(k)$임을 보여라.
3. $\gcd(y, n) = 1$이면 확률이 $e_1$로 할 때와 같음을 보이고, $n = 21$, $a = 2$, $y = 7$이면 무엇이 나오는지 구하여라.
:::

:::solution
**1.** $g = \gcd(y, n)$, $y = gy'$, $n = gn'$으로 두면 $\gcd(y', n') = 1$이다. [[order-modulo-n|법 n에서의 위수]]의 (7)에 의해 $\gcd(a, n') = 1$이므로 $r'$이 정해진다. $j, l \ge 0$일 때 $n \mid ya^j - ya^l$인 것은 정확히 $n' \mid y'(a^j - a^l)$일 때이고, $\gcd(y', n') = 1$이므로 정확히 $n' \mid a^j - a^l$일 때이다. 그 항목의 (3)에 의해 이것은 정확히 $r' \mid j - l$일 때이다. 따라서 $0 \le j \le r' - 1$에서 $e_{ya^j}$들은 서로 다른 기준벡터이고, [[quantum-register|레지스터와 상태공간]]의 (3)의 (i)에 의해 $J$는 유니터리 사상이다. 또 모든 정수 $j \ge 0$에서 $Je_j = e_{ya^j}$이다. $M_aJe_j = e_{ya^{j+1}} = Je_{j+1} = JU_\tau e_j$이므로 $M_aJ = JU_\tau$이다.

**2.** [[quantum-fourier-transform|양자 푸리에 변환]]의 (5)의 $\mathsf{F}_{r'}U_\tau = D\mathsf{F}_{r'}$에서 $U_\tau\mathsf{F}_{r'}^* = \mathsf{F}_{r'}^*D$이다. $v_c = J\mathsf{F}_{r'}^*e_c$($0 \le c \le r' - 1$)로 두면
$$
\begin{aligned}
M_av_c &= JU_\tau\mathsf{F}_{r'}^*e_c \\
&= J\mathsf{F}_{r'}^*De_c \\
&= \exp(2\pi ic/r')\,v_c
\end{aligned}
$$
이다. $J$와 $\mathsf{F}_{r'}^*$가 유니터리 사상이므로 $(v_c)$는 정규직교 족이다. $\mathsf{F}_{r'}e_0 = \tfrac{1}{\sqrt{r'}}\sum_c e_c$이므로
$$
e_y = J\mathsf{F}_{r'}^*\mathsf{F}_{r'}e_0 = \frac{1}{\sqrt{r'}}\sum_{c=0}^{r'-1} v_c
$$
이다. [[phase-estimation|위상 추정]]의 (6)의 (i)에 의해 결과 $k$의 확률은 $\sum_c \tfrac{1}{r'}q_{c/r'}(k)$이다.

**3.** $\gcd(y, n) = 1$이면 $n' = n$이고 $r' = \operatorname{ord}_n(a)$이므로, 2의 식은 [[quantum-order-finding|양자 위수 찾기]]의 (1)의 $p_a(k)$이다.

$n = 21$, $y = 7$이면 $n' = 3$이고 $2^2 \equiv 1 \pmod 3$이므로 $r' = 2$이다. $N = 512$이고 위상 $\tfrac{0}{2}$, $\tfrac{1}{2} = \tfrac{256}{512}$이 모두 눈금 위에 있으므로 위상 추정의 (3)의 (i)에 의해 결과는 $0$과 $256$이 확률 $\tfrac{1}{2}$씩이다. 어림 분모는 $1$과 $2$이고, 아무리 되풀이해도 $21$을 법으로 한 $2$의 위수 $6$은 나오지 않는다.
:::

:::exercise[n = 85 에서 한 번의 시행이 성공할 확률]
$n = 85 = 5 \cdot 17$로 쇼어의 알고리즘을 한 번 시행한다.

1. $N$을 구하고, $\gcd(a, 85) = 1$인 모든 $a$의 위수가 $N$의 약수임을 보여라.
2. $\gcd(a, 85) = 1$이고 $r = \operatorname{ord}_{85}(a) \ge 2$이면 두 번의 위수 찾기로 $R = r$을 얻을 확률이 정확히 $\tfrac{3}{4}$임을 보여라.
3. $W_{85}$의 원소가 $6$개임을 보여라.
4. 한 번의 시행에서 약수가 나올 확률을 구하고, $\tfrac{4}{\pi^4}$과 견주어라.
:::

:::solution
**1.** $85^2 = 7225 \le 8192 < 14450$이므로 $N = 8192 = 2^{13}$이다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\varphi(85) = 4 \cdot 16 = 64 = 2^6$이고, [[order-modulo-n|법 n에서의 위수]]의 (4)에 의해 위수는 $64$의 약수이다. 따라서 $N$의 약수이다.

**2.** $r \mid N$이므로 $0 \le c \le r - 1$마다 $\tfrac{c}{r} = \tfrac{cN/r}{N}$이 눈금 위에 있다. [[phase-estimation|위상 추정]]의 (3)의 (i)과 [[quantum-order-finding|양자 위수 찾기]]의 (1)에 의해 결과는 $k_c = \tfrac{cN}{r}$들이 확률 $\tfrac{1}{r}$씩이고, 그 항목의 (2)의 (i)에 의해 $D(k_c) = r/\gcd(c, r)$이다. $r$은 $2$ 이상인 $2$의 거듭제곱이므로, $c$가 홀수이면 $D(k_c) = r$이고 $c$가 짝수이면 $D(k_c)$는 $r/2$의 약수이다. 그러므로 $R = \operatorname{lcm}(D(k_c), D(k_{c'}))$이 $r$인 것은 정확히 $c$, $c'$ 가운데 하나 이상이 홀수일 때이다. $0, \dots, r - 1$의 절반이 홀수이므로 확률은 $1 - \tfrac{1}{4} = \tfrac{3}{4}$이다.

**3.** $\varphi(85) = 2^6 \cdot 1$이므로 [[factoring-from-the-order|위수에서 인수 찾기]]의 (3)에서 $K = 6$, $u = 1$이다. $a$가 위수에서 실패하는 밑인 것은 정확히 $a \equiv 1$이거나 $0 \le i \le 5$인 어떤 $i$에서 $a^{2^i} \equiv -1 \pmod{85}$일 때이다.

- $a \equiv 1$과, $i = 0$인 $a \equiv -1$이 하나씩이다.
- $i = 1$이면 $a^2 \equiv -1$이 $5$와 $17$을 법으로 모두 성립해야 한다. $5 \mid (a - 2)(a + 2)$이고 $17 \mid (a - 4)(a + 4)$인 것과 같으므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $a \equiv \pm 2 \pmod 5$이고 $a \equiv \pm 4 \pmod{17}$이다. [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (4)에 의해 $a$는 $4$개이다.
- $i \ge 2$이면 $\varphi(5) = 4$에서 $a^4 \equiv 1 \pmod 5$이므로 $a^{2^i} \equiv 1 \not\equiv -1 \pmod 5$이고, 이런 $a$는 없다.

따라서 $|W_{85}| = 1 + 1 + 4 = 6$이다.

**4.** $a$는 $84$개 가운데서 고르게 뽑힌다.

- $\gcd(a, 85) > 1$인 $a$는 $84 - 64 = 20$개이고, 이때는 2단계에서 약수가 나온다.
- $a \in W_{85}$인 $6$개에서는 언제나 실패한다. 2에서 $D(k)$는 늘 $r$의 약수이므로 $R \mid r$이고($r = 1$이면 $R = 1$이다), $a^R \equiv 1$이면 $R = r$이다. $r$이 홀수이면 4단계에서 끝나고, $r = 2h$이면 위수에서 인수 찾기의 (2)의 (ii)에 의해 $\gcd(a^h - 1, 85) = 1$이다.
- 나머지 $64 - 6 = 58$개에서는 $r \ge 2$이다. $R = r$이면 위수에서 인수 찾기의 (2)의 (i)에 의해 약수가 나오고, $R \ne r$이면 $R$이 $r$보다 작은 약수여서 $a^R \not\equiv 1$이므로 실패한다. 2에 의해 성공할 확률은 $\tfrac{3}{4}$이다.

구하는 확률은
$$
\frac{1}{84}\Bigl(20 + 58 \cdot \frac{3}{4}\Bigr) = \frac{127}{168}
$$
이고 약 $0.756$이다. [[shor-factoring-algorithm|쇼어 알고리즘]]의 (나)의 하한 $\tfrac{4}{\pi^4}$은 약 $0.041$이다. 하한은 모든 $n$에 통하는 것이고, $n = 85$에서는 모든 위수가 $N$의 약수여서 위상 추정에 오차가 없다.
:::
