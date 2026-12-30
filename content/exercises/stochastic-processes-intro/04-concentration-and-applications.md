---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 연습문제 20 (p.152) — 문제 '빨간 공 둘과 파란 공 하나로 시작하는 항아리'와 같은 물음(항아리의 공의 비율이 오래 지나면 어떻게 되는가. 출처는 흰 공과 검은 공 하나씩으로 시작하는 모의실험이다)"
added: 2026-12-30
---

:::exercise[주사위 백 개의 합이 벗어날 확률]
공정한 주사위 $n$개를 던져 나온 눈의 합을 $S_n$이라 하자. 눈의 분산은 $\tfrac{35}{12}$이다.

1. $n = 100$일 때 $|S_n - 350| \ge 50$일 확률과 $|S_n - 350| \ge 100$일 확률의 상계를 회프딩 부등식과 체비쇼프 부등식으로 각각 구하여 견주어라.
2. $\varepsilon > 0$과 자연수 $n$이 $n\varepsilon^2 \ge 429$를 만족하면, $|S_n - \tfrac72 n| \ge \varepsilon n$일 확률에 대하여 회프딩 부등식의 상계가 체비쇼프 부등식의 상계보다 작음을 보여라.
:::

:::solution
**1.** 눈은 $1$ 이상 $6$ 이하이므로 [[hoeffding-inequality|회프딩 부등식]]의 (3)에서 $v = 100 \cdot 5^2 = 2500$이다. 분산은 $\tfrac{3500}{12} = \tfrac{875}{3}$이다([[variance-of-a-sum|합의 분산]]의 (3)). 회프딩 부등식의 상계는 $2\exp(-2\lambda^2/2500)$이고 체비쇼프 부등식의 상계는 $\tfrac{875}{3\lambda^2}$이다([[chebyshev-inequality|체비쇼프 부등식]]의 (1)).

- $\lambda = 50$이면 $2\exp(-2) \approx 0.271$과 $\tfrac{7}{60} \approx 0.117$이다.
- $\lambda = 100$이면 $2\exp(-8) \approx 0.00067$과 $\tfrac{7}{240} \approx 0.029$이다.

$50$에서는 체비쇼프 부등식이, $100$에서는 회프딩 부등식이 더 좋다.

**2.** $\lambda = \varepsilon n$이면 회프딩 부등식의 상계는 $2\exp\bigl(-\tfrac{2n\varepsilon^2}{25}\bigr)$이고 체비쇼프 부등식의 상계는 $\tfrac{35}{12n\varepsilon^2}$이다. $y = n\varepsilon^2$, $x = \tfrac{2y}{25}$로 두자. $x > 0$이므로 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)과 (4)에 의해
$$
\exp(x) = \exp\bigl(\tfrac x2\bigr)^2 \ge \bigl(1 + \tfrac x2\bigr)^2 > \frac{x^2}{4}
$$
이고
$$
2\exp(-x) < \frac{8}{x^2} = \frac{1250}{y^2}
$$
이다. $y \ge 429$이면 $12 \cdot 1250 = 15000 < 35 \cdot 429 = 15015$이므로 $\tfrac{1250}{y^2} < \tfrac{35}{12y}$이다. $\varepsilon$을 정하고 $n$을 키우면 회프딩 부등식이 언젠가부터 언제나 더 좋다.
:::

:::exercise[앞뒷면이 이어지는 토막의 수]
$n \ge 2$이고 공정한 동전을 $n$번 던진다. 결과의 열을 면이 바뀌는 자리마다 끊어 얻는 토막의 수를 $R$라 하자. 예를 들어 앞앞뒤앞이면 $R = 3$이다.

1. $\mathbb{E}(R)$를 구하고, 맥디아미드 부등식으로 $\lambda \ge 0$일 때 $|R - \mathbb{E}(R)| \ge \lambda$일 확률의 상계를 구하여라.
2. $1 \le i \le n - 1$에서 $i$번째와 $i + 1$번째 결과가 다르면 $D_i = 1$, 같으면 $D_i = 0$이라 하자. $D_1, \dots, D_{n-1}$이 서로 독립임을 보이고, 회프딩 부등식으로 더 좋은 상계를 구하여라.
:::

:::solution
$R = 1 + D_1 + \dots + D_{n-1}$이다.

**1.** $P(D_i = 1) = \tfrac12$이므로 $\mathbb{E}(R) = 1 + \tfrac{n-1}{2} = \tfrac{n+1}{2}$이다. 첫째나 마지막 결과 하나를 바꾸면 $D_i$ 하나만 바뀌므로 $R$는 $1$만큼 변한다. 그 사이의 결과 하나를 바꾸면 이웃한 $D_i$ 둘이 바뀌므로 $R$는 $2$ 이하로 변한다. [[mcdiarmid-inequality|맥디아미드 부등식]]에서 $c_1 = c_n = 1$이고 나머지 $c_i$는 $2$이므로 $v = 2 + 4(n - 2) = 4n - 6$이고, (1)에 의해
$$
\begin{aligned}
&P(|R - \mathbb{E}(R)| \ge \lambda) \\
&\quad \le 2\exp\Bigl(-\frac{\lambda^2}{2n - 3}\Bigr)
\end{aligned}
$$
이다.

**2.** $d_1, \dots, d_{n-1} \in \{0, 1\}$을 정하면, 첫 결과를 고를 때마다 모든 $D_i = d_i$인 결과의 열이 하나씩 정해진다. 따라서 그 확률은 $\tfrac{2}{2^n} = \bigl(\tfrac12\bigr)^{n-1}$이고, 이것은 $P(D_i = d_i) = \tfrac12$들의 곱이다. 곧 $D_1, \dots, D_{n-1}$은 서로 독립이다. $D_i$는 $0$ 이상 $1$ 이하이므로 [[hoeffding-inequality|회프딩 부등식]]의 (3)에서 $v = n - 1$이고
$$
\begin{aligned}
&P(|R - \mathbb{E}(R)| \ge \lambda) \\
&\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{n - 1}\Bigr)
\end{aligned}
$$
이다. $n \ge 2$이면 $2(2n - 3) \ge n - 1$이고, 두 지수의 크기의 비는 $\tfrac{2(2n-3)}{n-1} = 4 - \tfrac{2}{n-1}$로 $2$ 이상이다. 결과 하나가 미치는 영향만 보는 것보다 숨은 독립을 찾는 쪽이 낫다.
:::

:::exercise[무작위 그래프에서 가장 큰 매칭의 크기]
$n \ge 2$, $0 \le p \le 1$이고 $V = \{1, \dots, n\}$ 위의 변의 확률이 $p$인 무작위 그래프 $G_E$를 생각하자. $G_E$의 매칭 가운데 변이 가장 많은 것의 변의 수를 $\nu(E)$라 한다.

1. $\nu$가 꼭짓점마다 $1$ 이하로 변함을 보여라.
2. $n = 1001$이면 $p$가 무엇이든 $|\nu - \mathbb{E}(\nu)| \ge 100$일 확률이 $2\exp(-20)$ 이하임을 보여라.
3. $\nu$는 변마다 $1$ 이하로 변하기도 한다. 이 사실만 써서 2와 같은 확률을 누르면 어떤 수를 얻는가?
:::

:::solution
**1.** $E$, $E'$이 꼭짓점 $v$를 원소로 갖지 않는 쌍을 똑같이 가진다고 하자. $G_E$의 매칭 $M$ 가운데 변이 $\nu(E)$개인 것을 잡는다. [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (1)의 (iii)에 의해 $M$의 변 가운데 $v$를 원소로 갖는 것은 많아야 하나이다. 그것을 빼면 남은 변은 모두 $E'$에도 들고 여전히 서로 만나지 않으므로 $G_{E'}$의 매칭이다. 따라서 $\nu(E') \ge \nu(E) - 1$이다. $E$와 $E'$을 바꾸어도 같으므로 $|\nu(E) - \nu(E')| \le 1$이다.

**2.** [[concentration-of-the-chromatic-number|무작위 그래프의 채색수의 집중]]의 (3)에서 $c = 1$, $\sqrt{n - 1} = \sqrt{1000}$이고 $\lambda = \tfrac{100}{\sqrt{1000}}$으로 두면 $\lambda^2 = 10$이므로 확률은 $2\exp(-20) \approx 4.1 \times 10^{-9}$ 이하이다.

**3.** 같은 항목의 (4)에서 $N = C(1001, 2) = 500500$이다. $\lambda\sqrt{N} = 100$이면 $2\lambda^2 = \tfrac{20000}{500500} < 0.04$이므로 얻는 상계는 $2\exp(-0.04) > 1.9$보다 크다. 확률은 언제나 $1$ 이하이므로 아무것도 말해 주지 않는다. 독립인 변수의 수가 $n - 1$에서 $C(n, 2)$로 늘어나는데 변수 하나의 한도는 줄지 않기 때문이다.
:::

:::exercise[빨간 공 둘과 파란 공 하나로 시작하는 항아리]
[[polya-urn|폴리아 항아리]]에서 $a = 2$, $b = 1$이라 하고, 비율의 극한을 $U$라 하자.

1. $0 \le k \le n$일 때 $P(R_n = 2 + k) = \dfrac{2(k+1)}{(n+1)(n+2)}$임을 보여라.
2. $0 \le y \le 1$일 때 $P(M_n \le y)$가 $y^2$으로 수렴함을 보여라.
3. $0 \le x \le 1$이면 $\{U \le x\}$의 확률이 정해지고 $P(U \le x) = x^2$임을 보여라.
4. 오래 뒤에 빨간 공이 절반보다 많을 확률, 곧 $P(U > \tfrac12)$을 구하여라.
:::

:::solution
**1.** 폴리아 항아리의 (2)에서 $\prod_{i=0}^{k-1} (2 + i) = (k + 1)!$, $\prod_{i=0}^{n-k-1} (1 + i) = (n - k)!$, $\prod_{i=0}^{n-1} (3 + i) = \tfrac{(n+2)!}{2}$이므로
$$
\begin{aligned}
&P(R_n = 2 + k) \\
&= C(n, k)\,\frac{2\,(k+1)!\,(n-k)!}{(n+2)!} \\
&= \frac{2(k+1)}{(n+1)(n+2)}
\end{aligned}
$$
이다. $n = 0$이면 $k = 0$이고 값은 $1$이다.

**2.** 거의 확실히 $M_n = \tfrac{R_n}{n+3}$이다. $y = 1$이면 $P(M_n \le 1) = 1$이므로 $y < 1$이라 하고, $y(n + 3)$ 이하인 가장 큰 정수를 $g$라 하자. $0 \le g \le n + 2$이다. $M_n \le y$인 것은 $R_n \le g$일 때이고, $g \ge 2$이면 $k = 0, \dots, g - 2$에 걸쳐 더해
$$
\begin{aligned}
P(M_n \le y) &= \sum_{k=0}^{g-2} \frac{2(k+1)}{(n+1)(n+2)} \\
&= \frac{(g - 1)g}{(n+1)(n+2)}
\end{aligned}
$$
이다. $g$가 $0$이나 $1$이면 확률이 $0$이고 식의 값도 $0$이다. $y(n+3) - 1 < g \le y(n + 3)$이므로 $\tfrac gn$은 $y$로 수렴하고, 확률은 $y^2$으로 수렴한다.

**3.** 자연수 $m$에 대하여
$$
\begin{aligned}
&\psi_m^+(z) \\
&\ = \min\{1, \max\{0,\, 1 - m(z - x)\}\}, \\
&\psi_m^-(z) \\
&\ = \min\{1, \max\{0,\, m(x - z)\}\}
\end{aligned}
$$
로 두자. $\psi_m^+$는 $z \le x$에서 $1$, $z \ge x + \tfrac1m$에서 $0$이고, $\psi_m^-$는 $z \le x - \tfrac1m$에서 $1$, $z \ge x$에서 $0$이다. 따라서 모든 경로에서
$$
\psi_m^-(U) \le \chi_{\{U \le x\}} \le \psi_m^+(U)
$$
이다. 두 함수는 $|\psi(z) - \psi(z')| \le m|z - z'|$을 만족하므로 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (ii)에 의해, $U$의 급수 표현 하나를 정하면 모든 $m$에 걸친 $\psi_m^{\pm}(U)$의 급수 표현의 족이 정해진다.

$y_m = \min\{1, x + \tfrac1m\}$, $z_m = \max\{0, x - \tfrac1m\}$으로 두자. 거의 확실히 $\psi_m^{\pm}(M_n) \to \psi_m^{\pm}(U)$이고 값이 $0$ 이상 $1$ 이하이므로 [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 (5)의 (ii)에 의해 기댓값도 수렴한다. 거의 확실히 $M_n \le 1$이므로 $\mathbb{E}(\psi_m^+(M_n)) \le P(M_n \le y_m)$이고, $M_n > 0$이므로 $\mathbb{E}(\psi_m^-(M_n)) \ge P(M_n \le z_m)$이다($z_m = 0$이면 오른쪽이 $0$이다). 2에 의해
$$
\begin{gathered}
\mathbb{E}(\psi_m^+(U)) \le y_m^2, \\
\mathbb{E}(\psi_m^-(U)) \ge z_m^2
\end{gathered}
$$
이다. $m$이 커지면 $y_m^2$과 $z_m^2$은 모두 $x^2$으로 수렴하므로 $\mathbb{E}(\psi_m^+(U) - \psi_m^-(U))$의 하한은 $0$이다. [[events-with-determined-probability|확률이 정해지는 사건]]의 (5)의 (i)에 의해 $\{U \le x\}$의 확률이 정해지고 모든 $m$에서 $z_m^2 \le P(U \le x) \le y_m^2$이다. 따라서 $P(U \le x) = x^2$이다.

**4.** $1 - \bigl(\tfrac12\bigr)^2 = \tfrac34$이다. 처음에 빨간 공이 하나 많은 것만으로 네 번에 세 번은 빨강이 끝내 많은 쪽이 된다. 하나씩 넣고 시작하면 이 확률은 $\tfrac12$이다.
:::

:::exercise[한 칸 오르거나 두 칸 내리는 걷기의 가장 높은 곳]
상태의 집합이 $\{1, -2\}$이고 좌표 $X_0, X_1, X_2, \dots$는 서로 독립이며 저마다 $1$과 $-2$를 $\tfrac12$씩의 확률로 갖는다고 하자. $S_0 = 0$, $S_n = X_1 + \dots + X_n$이고 $\varphi = \tfrac{1 + \sqrt5}{2}$이다.

1. $M_n = \varphi^{S_n}$이 마팅게일임을 보여라.
2. $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &P\bigl(\text{어떤 } n \ge 0 \text{에서 } S_n \ge k\bigr) \\
   &\quad = \varphi^{-k}
   \end{aligned}
   $$
   임을 보여라.
3. 거의 확실히 $S_0, S_1, S_2, \dots$에 가장 큰 값 $H$가 있음을 보이고, $\mathbb{E}(H) = \varphi$임을 보여라.
:::

:::solution
**1.** $\varphi^2 = \varphi + 1$이므로 $\varphi^{-1} = \varphi - 1$이고 $\varphi^{-2} = 1 - \varphi^{-1} = 2 - \varphi$이다. 따라서
$$
\frac12\,\varphi + \frac12\,\varphi^{-2} = \frac{\varphi + 2 - \varphi}{2} = 1
$$
이다. $\varphi > 1$이므로 $\theta = \ln \varphi > 0$으로 두면 [[exponential-martingale-bound|지수 마팅게일과 걷기의 최댓값]]의 (1)에서 등호가 성립하는 경우이고, $M_n = \exp(\theta S_n)$은 마팅게일이다.

**2.** $k = 0$이면 $S_0 = 0$이므로 확률은 $1$이다. $k \ge 1$이라 하고, $S_n \ge k$인 가장 작은 $n$을 $\tau$라 하자(없으면 $\infty$). 한 번에 많아야 한 칸 오르므로 $\tau < \infty$이면 $S_\tau = k$이다. 멈춘 과정 $M_{\min\{\tau, n\}}$은 [[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]의 (2)에 의해 마팅게일이고 값이 $0$보다 크고 $\varphi^k$ 이하이다. [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 (3)에 의해 거의 확실히 수렴하고 그 극한의 평균은 $M_0 = 1$이다.

걸음의 평균은 $\tfrac{1 - 2}{2} = -\tfrac12$이다. [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (4)의 (i)에 의해 거의 확실히 $\tfrac{S_n}{n}$은 $-\tfrac12$로 수렴하므로 $S_n$은 한없이 작아지고 $\varphi^{S_n}$은 $0$으로 수렴한다. 그러므로 거의 확실히, 멈춘 과정의 극한은 $\tau < \infty$이면 $\varphi^k$이고 $\tau = \infty$이면 $0$이다. 평균을 구하면 $1 = \varphi^k\,P(\tau < \infty)$이다.

**3.** 거의 확실히 $S_n$이 한없이 작아지므로 $S_n \ge 0$인 $n$은 유한 개이고, $S_0 = 0$이므로 그 가운데 가장 큰 값 $H \ge 0$이 있다. $S_n \ge k$인 $n \ge 0$이 있다는 사건을 $E_k$라 하면, 그런 경로에서 $H = \sum_{k=1}^{\infty} \chi_{E_k}$이다. $E_k$는 유한 시각으로 정해지는 사건들의 합집합이므로 [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iv)에 의해 $(E_k)$의 급수 표현의 족이 정해진다. $\sum_{k=1}^{\infty} P(E_k) = \sum_{k=1}^{\infty} \varphi^{-k} < \infty$이므로 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (iii)에 의해 $H$는 적분가능하고
$$
\mathbb{E}(H) = \sum_{k=1}^{\infty} \varphi^{-k} = \frac{1}{\varphi - 1} = \varphi
$$
이다. 마지막 등식은 $\varphi^{-1} = \varphi - 1$이다.
:::

:::exercise[한 명이나 두 명을 낳는 집안의 자라는 빠르기]
자손 분포가 $\rho(1) = \rho(2) = \tfrac12$이고 한 명에서 시작하는 분기과정을 생각하자. $M_n = Z_n / m_\rho^n$이고 $M_\infty$는 그 극한이다.

1. $\mathbb{E}_1(M_\infty^2)$과 $\mathbb{E}_1\bigl((M_\infty - M_n)^2\bigr)$을 구하여라.
2. $n \ge 21$이면 $P_1\bigl(|M_\infty - M_n| > \tfrac1{10}\bigr) \le \tfrac1{100}$임을 보여라.
3. 거의 확실히 $\dfrac{Z_{n+1}}{Z_n}$이 $\tfrac32$로 수렴함을 보여라.
:::

:::solution
$m_\rho = \tfrac32$이고 $\sigma_\rho^2 = \tfrac{1 + 4}{2} - \tfrac94 = \tfrac14$이다.

**1.** [[limit-of-the-normalized-generation-size|정규화한 세대의 크기의 극한]]의 (5)의 (i)에 의해
$$
\begin{gathered}
\mathbb{E}_1(M_\infty^2) = 1 + \frac{1/4}{(3/2)(1/2)} = \frac43, \\
\begin{aligned}
&\mathbb{E}_1\bigl((M_\infty - M_n)^2\bigr) \\
&\quad = \frac{1/4}{(3/2)^{n+1}(1/2)} = \frac13 \Bigl(\frac23\Bigr)^n
\end{aligned}
\end{gathered}
$$
이다.

**2.** $E = \{|M_\infty - M_n| > \tfrac1{10}\}$이라 하자. $M_n$들은 유한 시각의 함수이고 거의 확실히 $M_\infty$로 수렴하므로 [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 (2)에 의해 $E$의 확률이 정해진다. 언제나 $\tfrac1{100}\,\chi_E \le (M_\infty - M_n)^2$이므로 기댓값을 견주면
$$
P_1(E) \le \frac{100}{3} \Bigl(\frac23\Bigr)^n
$$
이다. 오른쪽이 $\tfrac1{100}$ 이하인 것은 $\bigl(\tfrac32\bigr)^n \ge \tfrac{10000}{3}$일 때이고, $\bigl(\tfrac32\bigr)^{21} \approx 4988$이므로 $n \ge 21$이면 성립한다. $n = 20$이면 약 $3325$로 조금 모자란다.

**3.** $\rho(0) = 0$이므로 멸종 확률은 $0$이다([[extinction-probability|멸종 확률]]의 (4)). 따라서 거의 확실히 모든 $n$에서 $Z_n > 0$이고, 정규화한 세대의 크기의 극한의 (5)의 (ii)에 의해 $M_n$은 양수 $M_\infty$로 수렴한다. 그런 경로에서
$$
\frac{Z_{n+1}}{Z_n} = \frac32 \cdot \frac{M_{n+1}}{M_n}
$$
은 $\tfrac32$로 수렴한다. 세대의 크기는 우연히 정해지지만, 세대마다 늘어나는 비율은 거의 확실히 평균에 가까워진다.
:::

:::exercise[아주마–회프딩 부등식의 한도와 증분의 한도]
상태의 집합이 $\{1, -1\}$이고 좌표 $X_0, X_1, X_2, \dots$가 서로 독립이며 저마다 $1$과 $-1$을 $\tfrac12$씩의 확률로 갖는다고 하자. [[azuma-hoeffding-inequality|아주마–회프딩 부등식]]의 (4)는 증분의 크기가 $c$ 이하인 마팅게일이 거의 확실히 어떤 번호부터 $2c\sqrt{n \ln n}$ 안에 머문다고 말한다.

1. $S_n = X_1 + \dots + X_n$이라 하자. $K$가 양의 실수이면 "어떤 번호부터 모든 $n$에서 $|S_n| < K\sqrt{n}$이다"는 거의 확실히 성립하지 않음을 보여라. 곧 $\sqrt{n \ln n}$을 $\sqrt n$의 상수배로 바꿀 수 없다.
2. $M_n = \sum_{k=1}^{n} k X_k$는 마팅게일이지만 어떤 경로에서도 $\tfrac{M_n}{n}$이 $0$으로 수렴하지 않음을 보여라. (4)의 어느 가정이 빠졌는가?
:::

:::solution
**1.** $n \ge 1$에서 $A_n$을 "$l \ge n$인 모든 $l$에서 $|S_l| < K\sqrt l$"인 사건이라 하자. $A_n$은 유한 시각으로 정해지는 집합들의 교집합이므로 [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iv)에 의해 $(A_n)$의 급수 표현의 족이 정해진다. $(A_n)$은 늘어나고 문제의 조건은 $\bigcup_{n=1}^{\infty} A_n$이다. 이 조건이 거의 확실히 성립한다고 하면 (4)의 (i)에 의해 $P(A_n)$은 $1$로 수렴하고, $P(|S_n| < K\sqrt n) \ge P(A_n)$이므로 $P(|S_n| < K\sqrt n)$도 $1$로 수렴한다.

$X_l = 1$인 $l \le n$의 개수를 $k$라 하면 $S_n = 2k - n$이므로
$$
\frac{S_n}{\sqrt n} = \frac{k - n/2}{\sqrt{n/4}}
$$
이다. [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (3)과 (5)에 의해 $P(-K\sqrt n < S_n < K\sqrt n)$은 $\Phi(K) - \Phi(-K)$로 수렴한다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $\Phi(K) < 1$이고 $\Phi(-K) > 0$이므로 이 수는 $1$보다 작다. 모순이다.

**2.** $\mathbb{E}(kX_k) = 0$이므로 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (7)의 (ii)에 의해 $(M_n)$은 마팅게일이다. 어떤 경로에서 $\tfrac{M_n}{n}$이 $0$으로 수렴한다고 하자. $n \ge 2$에서
$$
\begin{aligned}
X_n &= \frac{M_n - M_{n-1}}{n} \\
&= \frac{M_n}{n} - \frac{n-1}{n} \cdot \frac{M_{n-1}}{n-1}
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. 그러나 $X_n$은 $1$이거나 $-1$이므로 모순이다. 증분의 크기 $|M_n - M_{n-1}| = n$이 한없이 커지므로, 모든 증분의 크기가 한 수 $c$ 이하라는 가정이 빠졌다.
:::
