---
written_by: Claude
status: reviewed
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 8절 Example 8.4 (p.54) — 문제 '번호의 거듭제곱으로 나눈 항'과 발상이 겹친다(같은 분포를 갖는 독립인 열의 항을 번호로 나눈 것이 0 으로 확률수렴하지만 거의 확실히 수렴하지 않는 예); 4장 8.2절 Example 8.12 (p.122) — 문제 '부호가 무작위인 급수의 꼬리'와 소재가 겹친다(독립인 부호에 수를 곱한 급수의 수렴)"
added: 2027-01-02
---

:::exercise[주사위 눈의 기하평균]
$(X_n)$이 쌍마다 독립인 확률변수열이고, 모든 $n$에서 $X_n$은 $1, 2, 3, 4, 5, 6$을 확률 $1/6$씩으로 갖는다고 하자. 다음 열이 거의 확실히 어떤 수로 수렴하는지 각각 구하라.

1. $\dfrac{1}{n}\displaystyle\sum_{i=1}^{n} (X_i - 3)^2$
2. $i \le n$이고 $X_i \ge 5$인 $i$의 개수를 $n$으로 나눈 것
3. 처음 $n$개의 눈의 기하평균 $G_n = (X_1 X_2 \cdots X_n)^{1/n}$
:::

:::solution
$X_1$의 값은 유한 개이므로 $X_1$의 보렐 가측함수는 모두 적분가능하다. 따라서 [[etemadi-strong-law|에테마디의 강법칙]]의 (4)를 쓸 수 있다.

**1.** $g(x) = (x - 3)^2$으로 두면 극한은
$$
\begin{aligned}
&\mathbb{E}\bigl((X_1 - 3)^2\bigr) \\
&\quad = \frac{4 + 1 + 0 + 1 + 4 + 9}{6} = \frac{19}{6}
\end{aligned}
$$
이다.

**2.** 같은 정리의 (4)의 마지막 문장을 $B = \{x \in \mathbb{R} : x \ge 5\}$에 쓰면 극한은 $P(X_1 \ge 5) = \frac{1}{3}$이다.

**3.** $x > 0$이면 $g(x) = \ln x$, $x \le 0$이면 $g(x) = 0$으로 두자. $g$는 보렐 가측이다. [[laws-of-logarithm|로그의 성질]]의 (1)과 (3)에 의해
$$
\mathbb{E}(g(X_1)) = \frac{1}{6}\sum_{k=1}^{6} \ln k = \frac{\ln 720}{6}
$$
이므로 $\ln G_n = \frac{1}{n}\sum_{i=1}^{n} g(X_i)$는 거의 확실히 $\frac{1}{6}\ln 720$으로 수렴한다. 지수함수가 연속이므로 $G_n$은 거의 확실히 $720^{1/6}$으로 수렴한다. 이 수는 약 $2.99$이고, 산술평균의 극한 $7/2$보다 작다.
:::

:::exercise[부호가 무작위인 급수의 꼬리]
$(\xi_n)$이 독립이고 모든 $n$에서 $P(\xi_n = 1) = P(\xi_n = -1) = 1/2$인 확률변수열로 주어졌다고 하자.
$$
\begin{aligned}
&X_n = \frac{\xi_n}{\sqrt{n(n+1)}}, \\
&S_n = X_1 + \dots + X_n
\end{aligned}
$$
으로 둔다.

1. $(S_n)$이 거의 확실히 수렴함을 보여라. 수렴하지 않는 점에서 값을 $0$으로 둔 극한을 $Y$라 할 때 $\mathbb{E}(Y)$와 $\operatorname{Var}(Y)$를 구하라.
2. $m$이 자연수일 때 $\mathbb{E}\bigl((Y - S_m)^2\bigr)$을 구하라.
3. $m$이 자연수이고 $\lambda > 0$일 때, 어떤 $k \in \mathbb{N}$에서 $|S_{m+k} - S_m| > \lambda$일 확률이 $\dfrac{1}{(m+1)\lambda^2}$ 이하임을 보여라. 이것이 보장하는 것만으로, "모든 $n \ge m$에서 $|S_n - S_m| \le \frac{1}{10}$"의 확률이 $\frac{99}{100}$ 이상이 되려면 $m$을 얼마로 잡으면 되는가?
:::

:::solution
$\mathbb{E}(X_n) = 0$이고 $\operatorname{Var}(X_n) = \dfrac{1}{n(n+1)} = \dfrac{1}{n} - \dfrac{1}{n+1}$이다. 그러므로 $0$ 이상인 정수 $m$마다
$$
\sum_{i=m+1}^{\infty} \operatorname{Var}(X_i) = \frac{1}{m+1}
$$
이다.

**1.** $m = 0$에서 분산의 합은 $1$이다. [[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (3)에 의해 $(S_n)$은 거의 확실히 수렴하고 $\mathbb{E}(Y) = 0$, $\operatorname{Var}(Y) = 1$이다.

**2.** $n$번째 항이 $X_{m+n}$인 열도 독립이다. 처음 $n$개의 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (1)에서 나온다. 이 열의 부분합은 $S_{m+n} - S_m$이고 거의 확실히 $Y - S_m$으로 수렴한다. 독립인 항의 급수의 수렴의 (3)을 이 열에 쓰면 $Y - S_m$은 거의 확실히 그 정리의 합과 같으므로, 기댓값은 $0$이고
$$
\mathbb{E}\bigl((Y - S_m)^2\bigr) = \frac{1}{m+1}
$$
이다.

**3.** $\mathbb{E}(X_i) = 0$이므로 독립인 항의 급수의 수렴의 (1)의 (ii)에서 $T_{m+k} - T_m = S_{m+k} - S_m$이다. 오른쪽의 분산의 합이 $\frac{1}{m+1}$이므로 양변을 $\lambda^2$으로 나누면 주장이 나온다. $\lambda = \frac{1}{10}$이면 이 어림은 $\frac{100}{m+1}$이고, 이것이 $\frac{1}{100}$ 이하인 것은 $m \ge 9999$일 때이다. 따라서 $m = 9999$로 잡으면 된다.
:::

:::exercise[대칭인 항의 최대 부등식]
$X_1, \dots, X_n$이 독립이고 모든 $i$에서 $X_i$와 $-X_i$가 같은 분포를 갖는다고 하자. 기댓값이 있다고는 하지 않는다. $S_k = X_1 + \dots + X_k$이고 $\lambda > 0$이다.

1. $1 \le k \le n$이면 $P(S_n - S_k \ge 0) \ge \frac{1}{2}$임을 보여라.
2. 다음 부등식을 보여라.
   $$
   \begin{aligned}
   &P\Bigl(\max_{1 \le k \le n} S_k \ge \lambda\Bigr) \\
   &\quad \le 2P(S_n \ge \lambda)
   \end{aligned}
   $$
3. $P(\max_{1 \le k \le n} |S_k| \ge \lambda) \le 2P(|S_n| \ge \lambda)$를 보여라.
4. 모든 $X_i$가 $1$과 $-1$을 확률 $1/2$씩으로 갖고 $n = 3$, $\lambda = 2$일 때 2의 양변을 구하라.
5. $X_i$와 $-X_i$가 같은 분포를 갖는다는 가정을 빼면 2가 성립하지 않는 예를 들어라.
:::

:::solution
**1.** $k = n$이면 $S_n - S_k = 0$이므로 확률은 $1$이다. $k < n$이라 하자. $-X_{k+1}, \dots, -X_n$도 독립이고([[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (iii)) 각각 $X_{k+1}, \dots, X_n$과 같은 분포를 갖는다. 같은 항목의 (3)의 (c)에 의해 두 열에서 "모든 $i$에서 $i$번째 값이 $c_i$ 이하"일 확률이 같고, [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (5)의 (iv)에 의해 $(X_{k+1}, \dots, X_n)$과 $(-X_{k+1}, \dots, -X_n)$의 분포가 같다. 좌표의 합은 연속함수이므로 $D = S_n - S_k$와 $-D$도 같은 분포를 갖는다. 그래서 $P(D \ge 0) = P(D \le 0)$이고, 두 사건의 합집합이 $\Omega$이므로 $2P(D \ge 0) \ge 1$이다.

**2.** $1 \le k \le n$에서
$$
\begin{aligned}
A_k = \{&S_j < \lambda \ (1 \le j < k), \\
&S_k \ge \lambda\}
\end{aligned}
$$
라 하자. 이들은 서로소이고 합집합은 $\{\max_k S_k \ge \lambda\}$이다. $A_k \in \sigma(X_1, \dots, X_k)$이고 $S_n - S_k$는 $k < n$이면 $\sigma(X_{k+1}, \dots, X_n)$-가측, $k = n$이면 상수이므로, $X_n$ 뒤에 상수 $0$을 덧붙여 독립인 열로 보면 (5)와 (1)에 의해 $A_k$와 $\{S_n - S_k \ge 0\}$은 독립이다. $A_k$에서 $S_n - S_k \ge 0$이면 $S_n \ge \lambda$이다. 따라서 1에 의해
$$
\begin{aligned}
&P(S_n \ge \lambda) \\
&\quad \ge \sum_{k=1}^{n} P(A_k,\ S_n - S_k \ge 0) \\
&\quad = \sum_{k=1}^{n} P(A_k)\,P(S_n - S_k \ge 0) \\
&\quad \ge \frac{1}{2}\sum_{k=1}^{n} P(A_k) \\
&\quad = \frac{1}{2}P\Bigl(\max_{1 \le k \le n} S_k \ge \lambda\Bigr)
\end{aligned}
$$
이다.

**3.** $-X_1, \dots, -X_n$도 가정을 만족하므로 2에 의해 $P(\max_k (-S_k) \ge \lambda) \le 2P(-S_n \ge \lambda)$이다. $\max_k |S_k| \ge \lambda$이면 $\max_k S_k \ge \lambda$이거나 $\max_k (-S_k) \ge \lambda$이므로, 두 부등식을 더하면
$$
\begin{aligned}
&P\Bigl(\max_{1 \le k \le n} |S_k| \ge \lambda\Bigr) \\
&\quad \le 2P(S_n \ge \lambda) + 2P(S_n \le -\lambda) \\
&\quad = 2P(|S_n| \ge \lambda)
\end{aligned}
$$
이다. 마지막 등호는 $\lambda > 0$이어서 두 사건이 서로소이기 때문이다.

**4.** $S_1 \le 1$이고, $S_2 = 2$이면 처음 두 항이 모두 $1$이며, $S_3 \ge 2$이면 세 항이 모두 $1$이다. 그러므로 왼쪽은 처음 두 항이 모두 $1$일 확률 $\frac{1}{4}$이다. 오른쪽은 $2 \cdot \frac{1}{8} = \frac{1}{4}$이다. 등호가 성립하므로 2의 상수 $2$를 더 작은 수로 바꿀 수 없다.

**5.** $n = 2$, $\lambda = 1$이고 $X_1$은 값이 $1$인 상수, $X_2$는 값이 $-1$인 상수라 하자. 상수함수들은 독립이다. $S_1 = 1$이므로 왼쪽은 $1$이고, $S_2 = 0$이므로 오른쪽은 $0$이다.
:::

:::exercise[번호의 거듭제곱으로 나눈 항]
$(X_n)$이 쌍마다 독립이고 모두 $X_1$과 같은 분포를 갖는 확률변수열이며 $p > 0$은 실수라 하자. 실수 $r > 0$에 대하여 $0^r = 0$으로 둔다. 다음 세 조건이 서로 같은 말임을 보여라.

- (a) $\mathbb{E}(|X_1|^p) < \infty$이다.
- (b) $n^{-1/p}X_n$은 $0$으로 거의 확실히 수렴한다.
- (c) $n^{-1/p}\max_{1 \le k \le n} |X_k|$는 $0$으로 거의 확실히 수렴한다.
:::

:::solution
$Z_n = |X_n|^p$으로 두자. $x$에서의 값이 $|x|^p$인 함수는 연속이므로, [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (iii)을 두 항씩 쓰면 $(Z_n)$은 쌍마다 독립이고, 모든 $Z_n$은 $Z_1$과 같은 분포를 갖는다. 또
$$
\frac{Z_n}{n} = \bigl(n^{-1/p}|X_n|\bigr)^p
$$
이므로 (b)는 "$Z_n/n$이 $0$으로 거의 확실히 수렴한다"와 같은 말이다.

*(a)이면 (b)이다.* $U_n = Z_1 + \dots + Z_n$, $U_0 = 0$으로 두자. [[etemadi-strong-law|에테마디의 강법칙]]의 (2)에 의해 거의 확실히 $U_n/n$은 $\mathbb{E}(Z_1)$로 수렴한다. $n \ge 2$에서
$$
\frac{Z_n}{n} = \frac{U_n}{n} - \frac{n-1}{n} \cdot \frac{U_{n-1}}{n-1}
$$
이므로 그런 점에서 $Z_n/n$은 $\mathbb{E}(Z_1) - \mathbb{E}(Z_1) = 0$으로 수렴한다.

*(b)이면 (a)이다.* (a)가 성립하지 않으면 $\mathbb{E}(Z_1) = \infty$이다. [[strong-law-without-a-mean|평균이 없을 때의 강법칙]]의 (1)을 $(Z_n)$과 $K = 1$에 쓰면 거의 확실히 $Z_n > n$인 $n$이 끝없이 많다. 그런 점에서 $Z_n/n$은 $0$으로 수렴하지 않으므로 (b)도 성립하지 않는다.

*(b)와 (c)는 같은 말이다.* $|X_n| \le \max_{k \le n} |X_k|$이므로 (c)이면 (b)이다. 거꾸로 점 $\omega$에서 $n^{-1/p}X_n(\omega)$가 $0$으로 수렴한다고 하고 $\varepsilon > 0$이라 하자. $k > N$인 모든 $k$에서 $|X_k(\omega)| \le \varepsilon k^{1/p}$인 $N$을 잡고 $M = \max_{k \le N} |X_k(\omega)|$로 두면, $n > N$인 모든 $n$에서
$$
\begin{aligned}
&n^{-1/p}\max_{1 \le k \le n} |X_k(\omega)| \\
&\quad \le \max\{n^{-1/p}M,\ \varepsilon\}
\end{aligned}
$$
이다. 오른쪽은 어떤 번호부터 $\varepsilon$이므로 왼쪽은 $0$으로 수렴한다. 따라서 (b)이면 (c)이다.
:::

:::exercise[약한 법칙만 성립하는 독립인 열]
$X_1 = 0$이고 $n \ge 2$에서
$$
\begin{aligned}
&P(X_n = n) = P(X_n = -n) \\
&\quad = \frac{1}{2n\ln n}, \\
&P(X_n = 0) = 1 - \frac{1}{n\ln n}
\end{aligned}
$$
인 독립인 확률변수열 $(X_n)$이 주어졌다고 하자. $S_n = X_1 + \dots + X_n$이다.

1. $S_n/n$이 $0$으로 확률수렴함을 보여라.
2. 거의 확실히 $(S_n/n)$은 수렴하지 않음을 보여라.
3. $n \ge 2$에서 $\dfrac{S_n}{n\ln n}$은 $0$으로 거의 확실히 수렴함을 보여라.
:::

:::solution
$2\ln 2 = \ln 4 > 1$이므로 $n \ge 2$에서 $n\ln n > 1$이고, 주어진 세 수는 $0$ 이상이며 합이 $1$이다. $\mathbb{E}(X_n) = 0$이고 $n \ge 2$에서 $\operatorname{Var}(X_n) = \dfrac{n^2}{n\ln n} = \dfrac{n}{\ln n}$이다.

**1.** $v_1 = 0$, $k \ge 2$에서 $v_k = 1/\ln k$로 두면 $(v_k)$는 $0$으로 수렴한다. [[expectation-of-independent-products|독립인 확률변수의 곱의 기댓값]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{Var}\Bigl(\frac{S_n}{n}\Bigr) &= \frac{1}{n^2}\sum_{k=2}^{n} \frac{k}{\ln k} \\
&\le \frac{1}{n}\sum_{k=1}^{n} v_k
\end{aligned}
$$
이고, [[strong-law-with-summable-variances|콜모고로프의 강법칙과 크로네커 보조정리]]의 (1)에 의해 오른쪽은 $0$으로 수렴한다. [[probability-space|확률공간과 확률변수]]의 (5)의 (iv)에 의해 $S_n/n$은 $0$으로 확률수렴한다.

**2.** $n \ge 2$에서 $P(|X_n| = n) = \dfrac{1}{n\ln n}$이다. 이 수는 $n \ge 2$에서 단조감소이고
$$
2^k \cdot \frac{1}{2^k\ln(2^k)} = \frac{1}{k\ln 2}
$$
의 급수가 발산하므로, [[cauchy-condensation-test|코시 응축 판정법]]의 (4)에 의해(첫 항은 둘째 항과 같은 수로 둔다) $\sum_{n=2}^{\infty} P(|X_n| = n) = \infty$이다. 사건 $\{|X_n| = n\}$은 독립이므로 [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]의 (3)에 의해 거의 확실히 끝없이 많은 $n$에서 $|X_n|/n = 1$이다. 그런데 $n \ge 2$에서
$$
\frac{X_n}{n} = \frac{S_n}{n} - \frac{n-1}{n} \cdot \frac{S_{n-1}}{n-1}
$$
이므로, $(S_n/n)$이 수렴하는 점에서는 $X_n/n$이 $0$으로 수렴한다. 따라서 거의 확실히 $(S_n/n)$은 수렴하지 않는다.

**3.** $b_1 = 1$, $n \ge 2$에서 $b_n = n\ln n$으로 두면 $(b_n)$은 모든 항이 양수이고 단조증가이며 $1/b_n$은 $0$으로 수렴한다. $n \ge 2$에서
$$
\frac{\operatorname{Var}(X_n)}{b_n^2} = \frac{1}{n(\ln n)^3}
$$
이다. 이것도 단조감소이고 $2^k \cdot \dfrac{1}{2^k(k\ln 2)^3} = \dfrac{1}{k^3(\ln 2)^3}$의 급수가 수렴하므로 같은 판정법에 의해 합이 유한하다. 콜모고로프의 강법칙과 크로네커 보조정리의 (3)에 의해 $S_n/b_n$은 $0$으로 거의 확실히 수렴한다.

2와 견주면 $b_n = n$에서는 $\operatorname{Var}(X_n)/b_n^2 = 1/(n\ln n)$의 합이 $\infty$이다. 1은 이 합이 무한이어도 약한 법칙은 성립할 수 있음을 보여 준다.
:::

:::exercise[모든 보렐 집합에서 견준 빈도]
$(X_n)$이 쌍마다 독립이고 모두 $X_1$과 같은 분포를 갖는 확률변수열이라 하자. 보렐 집합 $B$에 대하여 $i \le n$이고 $X_i(\omega) \in B$인 $i$의 개수를 $n$으로 나눈 것을 $\widehat{\mu}_n(B)(\omega)$라 하고
$$
\begin{aligned}
&\Delta_n(\omega) \\
&\ = \sup\{|\widehat{\mu}_n(B)(\omega) - P(X_1 \in B)| : \\
&\qquad\quad B \in \mathscr{B}(\mathbb{R})\}
\end{aligned}
$$
로 둔다.

1. $X_1$의 분포함수가 연속이면 모든 $n$과 모든 $\omega$에서 $\Delta_n(\omega) = 1$임을 보여라.
2. 모든 $X_n$의 값이 자연수이면, 확률이 $1$인 사건이 있어 그 사건의 모든 $\omega$에서 $\Delta_n(\omega)$가 $0$으로 수렴함을 보여라.
:::

:::solution
**1.** $\widehat{\mu}_n(B)(\omega)$와 $P(X_1 \in B)$는 모두 $0$ 이상 $1$ 이하이므로 $\Delta_n(\omega) \le 1$이다. $B = \{X_1(\omega), \dots, X_n(\omega)\}$로 두자. $B$는 유한집합이므로 보렐 집합이고 $\widehat{\mu}_n(B)(\omega) = 1$이다. 분포함수가 연속이므로 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (iii)에 의해 한 점의 확률은 모두 $0$이고, 따라서 $P(X_1 \in B) = 0$이다. 그러므로 $\Delta_n(\omega) \ge 1$이다.

**2.** 자연수 $k$마다 $p_k = P(X_1 = k)$, $\widehat{p}_n(k) = \widehat{\mu}_n(\{k\})$로 쓰자. $\sum_{k=1}^{\infty} p_k = 1$이고 모든 점에서 $\sum_{k=1}^{\infty} \widehat{p}_n(k) = 1$이다. [[etemadi-strong-law|에테마디의 강법칙]]의 (4)에 의해 $k$마다 거의 확실히 $\widehat{p}_n(k)$는 $p_k$로 수렴한다. 이 일이 모든 $k$에서 일어나는 사건을 $\Omega_0$이라 하면 [[probability-space|확률공간과 확률변수]]의 (1)의 (ii)에 의해 $P(\Omega_0) = 1$이다.

$\omega \in \Omega_0$을 고정하고 적지 않는다. $K$가 자연수일 때 $r_K = \sum_{k=K+1}^{\infty} p_k$, $d_n = \sum_{k=1}^{K} |\widehat{p}_n(k) - p_k|$로 두면
$$
\begin{aligned}
\sum_{k=K+1}^{\infty} \widehat{p}_n(k) &= 1 - \sum_{k=1}^{K} \widehat{p}_n(k) \\
&\le 1 - \sum_{k=1}^{K} p_k + d_n \\
&= r_K + d_n
\end{aligned}
$$
이다. 따라서 모든 보렐 집합 $B$에서
$$
\begin{aligned}
&|\widehat{\mu}_n(B) - P(X_1 \in B)| \\
&\quad \le \sum_{k=1}^{\infty} |\widehat{p}_n(k) - p_k| \\
&\quad \le d_n + (r_K + d_n) + r_K \\
&\quad = 2d_n + 2r_K
\end{aligned}
$$
이고, 오른쪽은 $B$와 관계없으므로 $\Delta_n \le 2d_n + 2r_K$이다.

$\varepsilon > 0$이라 하자. $r_K$는 수렴하는 급수의 꼬리이므로 $2r_K < \varepsilon/2$인 $K$가 있다. 이 $K$에서 $d_n$은 $0$으로 수렴하는 유한 개의 수열의 합이므로 어떤 번호부터 $2d_n < \varepsilon/2$이고, 그때 $\Delta_n < \varepsilon$이다.

[[glivenko-cantelli-almost-surely|경험분포의 거의 확실한 고른 수렴]]은 $B$를 $x$ 이하인 수 전체의 집합으로만 움직일 때의 정리이다. 모든 보렐 집합을 움직이면 1처럼 고른 수렴이 전혀 없을 수 있다.
:::
