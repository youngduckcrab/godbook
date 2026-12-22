---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.2절 Central Limit Theorem for Discrete Independent Trials, 연습문제 15번 (p.356) — 문제 '성공 횟수의 분산이 유계인 시행'과 같은 발상(고르게 유계이고 서로 독립인 확률변수로서 합의 분산이 ∞ 로 가지 않고 합이 'not asymptotically normally distributed'인 예를 찾는 문제). 이 문제는 성공 확률이 다른 베르누이 시행에서 분산의 합이 ∞ 로 발산하는 것이 필요충분조건임을 보인다"
added: 2026-12-22
---

:::exercise[크기가 다른 세 부호의 줄]
자연수 $n$마다 $\zeta_1, \zeta_2, \zeta_3$이 서로 독립인 공정한 부호이고 $r_n = 3$,
$$
\begin{gathered}
X_{n,1} = \tfrac13\zeta_1, \quad X_{n,2} = \tfrac23\zeta_2, \\
X_{n,3} = \tfrac23\zeta_3
\end{gathered}
$$
이라 하자.

1. $(X_{n,k})$가 표준화된 삼각배열임을 확인하고 $L_n(\tfrac14)$, $L_n(\tfrac12)$, $L_n(\tfrac23)$을 구하여라.
2. $(X_{n,k})$는 린데베르그 조건을 만족하는가?
3. $W_n = X_{n,1} + X_{n,2} + X_{n,3}$일 때 $P_n(W_n = \tfrac13)$을 구하고, $W_n$이 $\Phi$로 분포수렴하지 않음을 보여라.
:::

:::solution
1. 기댓값은 모두 $0$이고 분산의 합은 $\tfrac19 + \tfrac49 + \tfrac49 = 1$이므로 [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 표준화된 삼각배열이다. $|X_{n,1}|$은 늘 $\tfrac13$이고 $|X_{n,2}|$, $|X_{n,3}|$은 늘 $\tfrac23$이다. $\varepsilon = \tfrac14$이면 세 항이 모두 $\varepsilon$보다 크므로 $L_n(\tfrac14) = 1$이다. $\varepsilon = \tfrac12$이면 뒤의 두 항만 남아 $L_n(\tfrac12) = \tfrac89$이다. $\varepsilon = \tfrac23$이면 $|X_{n,k}| > \tfrac23$인 항이 없어 $L_n(\tfrac23) = 0$이다.

2. 만족하지 않는다. $L_n(\tfrac12) = \tfrac89$는 $n$에 따라 달라지지 않으므로 $0$으로 수렴하지 않는다. $L_n(\tfrac23) = 0$처럼 어떤 $\varepsilon$에서 $0$이라는 것으로는 모자라고, 모든 양의 실수 $\varepsilon$에서 $0$으로 수렴해야 한다.

3. $3W_n = \zeta_1 + 2\zeta_2 + 2\zeta_3$이다. 이 값이 $1$인 것은 정확히 $\zeta_1 = 1$이고 $\zeta_2$와 $\zeta_3$의 부호가 반대일 때이다($\zeta_2 = \zeta_3$이면 절댓값이 $3$ 이상이고, $\zeta_1 = -1$이면 값이 $-1$, $3$, $-5$ 가운데 하나이다). 따라서 $P_n(W_n = \tfrac13) = \tfrac12 \cdot \tfrac12 = \tfrac14$이다. 이 상수 수열은 $0$으로 수렴하지 않으므로 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)에 의해 $W_n$은 $\Phi$로 분포수렴하지 않는다.
:::

:::exercise[한 줄에서 가장 큰 항]
$(X_{n,k})$를 표준화된 삼각배열이라 하고, $n$마다 $M_n$을 $|X_{n,1}|, \dots, |X_{n,r_n}|$ 가운데 가장 큰 값인 확률변수라 하자.

1. 모든 $n$과 모든 양의 실수 $\varepsilon$에서 $P_n(M_n > \varepsilon) \le \dfrac{L_n(\varepsilon)}{\varepsilon^2}$임을 보여라. 따라서 린데베르그 조건을 만족하면 $M_n$은 $0$으로 확률수렴한다.
2. $c_{n,k}$가 실수이고 $\zeta_{n,1}, \dots, \zeta_{n,r_n}$이 서로 독립인 공정한 부호이며 $X_{n,k} = c_{n,k}\zeta_{n,k}$라 하자. $(X_{n,k})$가 린데베르그 조건을 만족하는 것은 정확히 $|c_{n,1}|, \dots, |c_{n,r_n}|$의 최댓값의 수열이 $0$으로 수렴할 때임을 보여라.
:::

:::solution
1. $M_n(\omega) > \varepsilon$이면 어떤 $k$에서 $|X_{n,k}(\omega)| > \varepsilon$이므로, [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해
   $$
   \begin{aligned}
   &P_n(M_n > \varepsilon) \\
   &\le \sum_{k=1}^{r_n} P_n(|X_{n,k}| > \varepsilon)
   \end{aligned}
   $$
   이다. $|X_{n,k}(\omega)| > \varepsilon$이면 $1 \le X_{n,k}(\omega)^2/\varepsilon^2$이므로
   $$
   \begin{aligned}
   &P_n(|X_{n,k}| > \varepsilon) \\
   &\le \frac{1}{\varepsilon^2}\mathbb{E}_n\bigl(X_{n,k}^2\chi_{\{|X_{n,k}| > \varepsilon\}}\bigr)
   \end{aligned}
   $$
   이다. $k$에 대해 더하면 오른쪽은 $L_n(\varepsilon)/\varepsilon^2$이 된다. 린데베르그 조건을 만족하면 모든 양의 실수 $\varepsilon$에서 이것이 $0$으로 수렴하므로 [[convergence-in-probability|확률수렴]]의 (1)의 (i)에 의해 $M_n$은 $0$으로 확률수렴한다.

2. $c_n$을 그 최댓값이라 하자. $\operatorname{Var}_n(X_{n,k}) = c_{n,k}^2$이므로 분산의 최댓값은 $c_n^2$이다. 린데베르그 조건을 만족하면 [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 (2)에 의해 $c_n^2$이 $0$으로 수렴하고, [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]의 (2)에 의해 $c_n$도 $0$으로 수렴한다.

   거꾸로 $c_n$이 $0$으로 수렴한다고 하고 $\varepsilon$을 양의 실수라 하자. 어떤 번호부터 $c_n \le \varepsilon$이다. 그런 $n$에서는 확률 $1$로 $|X_{n,k}| = |c_{n,k}| \le \varepsilon$이므로 $L_n(\varepsilon) = 0$이다. 따라서 $L_n(\varepsilon)$은 $0$으로 수렴한다.
:::

:::exercise[분산의 합이 수렴하는 항들]
자연수 $j$마다 $0$ 이상인 실수 $v_j$가 정해져 있고 $v_1 > 0$이라 하자. $(Y_{n,k})$는 $r_n = n$이고 모든 $n$, $k$에서 $\operatorname{Var}_n(Y_{n,k}) = v_k$인 삼각배열이다.

1. $n$번째 항이 $v_n$인 수열의 급수가 수렴하면 $(Y_{n,k})$는 린데베르그 조건을 만족하지 않음을 보여라.
2. $\zeta_{n,1}, \dots, \zeta_{n,n}$이 서로 독립인 공정한 부호일 때, $Y_{n,k} = \tfrac1k\zeta_{n,k}$인 배열과 $Y_{n,k} = \tfrac{1}{\sqrt{k}}\zeta_{n,k}$인 배열이 각각 린데베르그 조건을 만족하는지 판정하여라.
:::

:::solution
1. $s_n^2 = v_1 + \cdots + v_n \ge v_1 > 0$이다. $v_j \ge 0$이므로 [[comparison-test|비교 판정법]]의 (1)에 의해, 급수의 합을 $s$라 하면 모든 $n$에서 $s_n^2 \le s$이다. [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 (3)으로 표준화한 배열의 첫 항의 분산은 [[variance|분산]]의 (3)에 의해
   $$
   \frac{v_1}{s_n^2} \ge \frac{v_1}{s} > 0
   $$
   이다. 따라서 한 줄의 분산의 최댓값은 $0$으로 수렴하지 않고, 그 항목의 (2)에 의해 린데베르그 조건을 만족하지 않는다.

2. $Y_{n,k} = \tfrac1k\zeta_{n,k}$이면 $v_k = \tfrac{1}{k^2}$이고, 비교 판정법의 (6)에 의해 이 수열의 급수는 수렴한다. 1에 의해 린데베르그 조건을 만족하지 않는다.

   $Y_{n,k} = \tfrac{1}{\sqrt{k}}\zeta_{n,k}$이면 $s_n^2 = 1 + \tfrac12 + \cdots + \tfrac1n$이고, 이것은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (11)의 (ii)에 의해 $\infty$로 발산한다. 따라서 $(s_n)$도 $\infty$로 발산한다. 모든 $n$, $k$에서 $P_n(|Y_{n,k}| \le 1) = 1$이므로 [[central-limit-theorem-for-bounded-summands|고르게 유계인 항의 중심극한정리]]의 (1)에 의해 린데베르그 조건을 만족한다. 두 배열 모두 $k$가 커질수록 항이 $0$으로 가지만, 가르는 것은 분산의 합이 한없이 커지는가이다.
:::

:::exercise[셋째 적률 어림이 주는 시행 횟수]
$Y_1, \dots, Y_n$이 서로 독립이고 모두 성공 확률이 $\tfrac15$인 베르누이 분포를 따른다고 하자. $S_n = Y_1 + \cdots + Y_n$이다.

1. $\sigma^2 = \operatorname{Var}(Y_1)$, $\rho = \mathbb{E}(|Y_1 - \tfrac15|^3)$과 $\rho/\sigma^3$을 구하여라.
2. [[explicit-smoothing-error-in-central-limit-theorem|셋째 적률로 쓴 첫 어림]]의 (2)의 오른쪽이 $\tfrac1{10}$ 이하가 되는 가장 작은 $n$을 구하여라.
3. 같은 오른쪽이 $1$보다 작아지는 가장 작은 $n$을 구하여라. 그보다 작은 $n$에서 이 어림은 무엇을 말하는가?
:::

:::solution
1. [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\sigma^2 = \tfrac15 \cdot \tfrac45 = \tfrac{4}{25}$이고 $\sigma = \tfrac25$이다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해
   $$
   \begin{aligned}
   \rho &= \frac15\Bigl(\frac45\Bigr)^3 + \frac45\Bigl(\frac15\Bigr)^3 \\
   &= \frac{64 + 4}{625} = \frac{68}{625}
   \end{aligned}
   $$
   이다. $\sigma^3 = \tfrac{8}{125}$이므로 $\tfrac{\rho}{\sigma^3} = \tfrac{68}{625} \cdot \tfrac{125}{8} = \tfrac{17}{10}$이다.

2. 조건은 $\tfrac65\sqrt{\sqrt{\tfrac{17}{10\sqrt{n}}}} \le \tfrac1{10}$이다. 양쪽이 $0$ 이상이므로 네제곱하면
   $$
   \begin{gathered}
   \frac{1296}{625} \cdot \frac{17}{10\sqrt{n}} \le \frac{1}{10000}, \\
   \sqrt{n} \ge \frac{1296 \cdot 17 \cdot 1000}{625} \\
   = \frac{176256}{5}
   \end{gathered}
   $$
   이다. 곧 $n \ge \bigl(\tfrac{176256}{5}\bigr)^2 = \tfrac{31066177536}{25}$이고, 이 수는 $1242647101$과 $1242647102$ 사이에 있다. 가장 작은 $n$은 $1242647102$이다.

3. 같은 계산으로 오른쪽이 $1$보다 작은 것은 정확히
   $$
   \sqrt{n} > \frac{1296 \cdot 17}{6250} = \frac{11016}{3125}
   $$
   일 때이다. $\bigl(\tfrac{11016}{3125}\bigr)^2 = \tfrac{121352256}{9765625}$는 $12$와 $13$ 사이에 있으므로 가장 작은 $n$은 $13$이다. $n \le 12$이면 오른쪽이 $1$ 이상이다. 두 누적분포함수의 값은 모두 $0$과 $1$ 사이여서 차의 절댓값은 언제나 $1$ 이하이므로, 그런 $n$에서 이 어림은 새로 말하는 것이 없다. 2의 $n$이 큰 것은 이 어림의 $n$에 대한 차수가 낮아서이며, 실제의 차가 그만큼 크다는 뜻은 아니다.
:::

:::exercise[무게를 붙인 합]
$(T, \nu)$는 이산 확률공간이고 $T \subseteq \mathbb{R}$이며, $(T, \nu)$를 따르는 확률변수의 기댓값이 $0$, 분산이 $1$이라 하자. 자연수 $n$마다 서로 독립이고 모두 $(T, \nu)$를 따르는 확률변수 $X_{n,1}, \dots, X_{n,n}$과, $c_{n,1}^2 + \cdots + c_{n,n}^2 = 1$인 실수 $c_{n,1}, \dots, c_{n,n}$이 정해져 있다. $c_n$을 $|c_{n,1}|, \dots, |c_{n,n}|$의 최댓값이라 하고, $(c_n)$이 $0$으로 수렴한다고 하자.

1. $X = X_{1,1}$로 두자. $c_{n,k}X_{n,k}$로 이루어진 배열이 표준화된 삼각배열이고
   $$
   L_n(\varepsilon) \le \mathbb{E}_1\bigl(X^2\chi_{\{|X| > \varepsilon/c_n\}}\bigr)
   $$
   임을 보여라.
2. $c_{n,1}X_{n,1} + \cdots + c_{n,n}X_{n,n}$이 $\Phi$로 분포수렴함을 보여라.
3. $c_{n,k} = \tfrac{1}{\sqrt{n}}$이면 2는 무엇이 되는가? $(c_n)$이 $0$으로 수렴한다는 가정을 빼면 2가 성립하지 않을 수 있음을 보여라.
:::

:::solution
1. $c_{n,k}^2$의 합이 $1$이므로 $c_n > 0$이다. [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 한 줄의 확률변수들은 서로 독립이고, 기댓값은 $0$이며 분산은 $c_{n,k}^2$이어서 그 합이 $1$이다. $|c_{n,k}X_{n,k}(\omega)| > \varepsilon$이면 $c_n|X_{n,k}(\omega)| > \varepsilon$이므로 $|X_{n,k}(\omega)| > \varepsilon/c_n$이다. 따라서
   $$
   \begin{aligned}
   &L_n(\varepsilon) \le \sum_{k=1}^{n} c_{n,k}^2 \\
   &\quad \cdot \mathbb{E}_n\bigl(X_{n,k}^2\chi_{\{|X_{n,k}| > \varepsilon/c_n\}}\bigr)
   \end{aligned}
   $$
   이다. [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 (1)의 (ii)에 의해 오른쪽의 기댓값은 모두 $\mathbb{E}_1(X^2\chi_{\{|X| > \varepsilon/c_n\}})$과 같고, $c_{n,k}^2$의 합은 $1$이다.

2. $\varepsilon$이 양의 실수이면 $c_n > 0$이고 $(c_n)$이 $0$으로 수렴하므로 $\varepsilon/c_n$은 $\infty$로 발산한다. $X$의 분산이 있으므로 큰 값의 둘째 적률은 작다의 (5)에 의해 1의 오른쪽은 $0$으로 수렴한다. 곧 린데베르그 조건을 만족하고, [[lindeberg-central-limit-theorem|린데베르그의 중심극한정리]]의 (2)에 의해 결론이 성립한다.

3. $c_{n,k} = \tfrac{1}{\sqrt{n}}$이면 $c_n = \tfrac{1}{\sqrt{n}}$은 $0$으로 수렴하고, 2는 기댓값이 $0$, 분산이 $1$인 분포에 대한 [[central-limit-theorem|중심극한정리]]의 (1)이 된다.

   $X_{n,k}$가 공정한 부호이고 $c_{n,1} = 1$, $k \ge 2$이면 $c_{n,k} = 0$이라 하자. $c_{n,k}^2$의 합은 $1$이지만 $c_n = 1$이다. 무게를 붙인 합은 $X_{n,1}$이고 모든 $n$에서 $P_n(X_{n,1} \le 0) = \tfrac12$, $P_n(X_{n,1} \le \tfrac12) = \tfrac12$이다. [[standard-normal-cumulative-function|표준정규 누적함수]]는 순증가여서 $\Phi(\tfrac12) > \Phi(0) = \tfrac12$이므로 $\Phi$로 분포수렴하지 않는다.
:::

:::exercise[성공 횟수의 분산이 유계인 시행]
자연수 $j$마다 $0 \le p_j \le 1$인 실수 $p_j$가 정해져 있고 $0 < p_1 < 1$이라 하자. 자연수 $n$마다 $Y_{n,1}, \dots, Y_{n,n}$은 서로 독립이고 $Y_{n,j}$는 성공 확률이 $p_j$인 베르누이 분포를 따르며 그 값은 $0$이나 $1$이다. $S_n = Y_{n,1} + \cdots + Y_{n,n}$, $s_n^2 = \sum_{j=1}^{n} p_j(1 - p_j)$($s_n > 0$)이고 $W_n = (S_n - \mathbb{E}_n(S_n))/s_n$이다.

1. 실수 $s > 0$이 있어 모든 $n$에서 $s_n \le s$라 하자. 길이가 $\tfrac1s$보다 작은 구간에는 $W_n$의 서로 다른 두 값이 함께 들 수 없음을 보여라.
2. 1의 가정 아래 $W_n$은 $\Phi$로 분포수렴하지 않음을 보여라.
3. $W_n$이 $\Phi$로 분포수렴하는 것은 정확히 $(s_n^2)$이 $\infty$로 발산할 때임을 보여라. $p_j = \tfrac{1}{(j + 1)^2}$이면 어떤가?
:::

:::solution
1. $S_n$의 값은 정수이므로 $W_n$의 서로 다른 두 값의 차의 절댓값은 $\tfrac{1}{s_n}$ 이상이고, 이것은 $\tfrac1s$ 이상이다.

2. $x_1 = \tfrac{1}{3s}$, $x_2 = \tfrac{2}{3s}$로 두자. 구간 $\{x \in \mathbb{R} : 0 < x \le x_2\}$의 길이는 $\tfrac1s$보다 작으므로 1에 의해 $W_n$의 값은 여기에 많아야 하나 든다. 따라서 모든 $n$에서
   $$
   \begin{gathered}
   P_n(0 < W_n \le x_1), \\
   P_n(x_1 < W_n \le x_2)
   \end{gathered}
   $$
   가운데 적어도 하나는 $0$이다. $W_n$이 $\Phi$로 분포수렴한다고 하자. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (ii)에 의해 두 수열은 각각 $\Phi(x_1) - \Phi(0)$, $\Phi(x_2) - \Phi(x_1)$로 수렴하고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)에 의해 두 극한은 양수이다. 그러면 어떤 번호부터 두 확률이 모두 양수이다. 모순이다.

3. $(s_n^2)$이 $\infty$로 발산하면 [[central-limit-theorem-for-bounded-summands|고르게 유계인 항의 중심극한정리]]의 (3)에 의해 $W_n$은 $\Phi$로 분포수렴한다. $(s_n^2)$이 $\infty$로 발산하지 않는다고 하자. 이 수열은 단조증가이므로 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (5)에 의해 위로 유계이고, 모든 $n$에서 $s_n \le s$인 양의 실수 $s$가 있다. 2에 의해 $W_n$은 $\Phi$로 분포수렴하지 않는다.

   $p_j = \tfrac{1}{(j+1)^2}$이면 $p_1 = \tfrac14$이어서 가정을 만족하고, $p_j(1 - p_j) \le \tfrac{1}{(j+1)^2} \le \tfrac{1}{j^2}$이다. [[comparison-test|비교 판정법]]의 (2)와 (6)에 의해 $s_n^2$을 부분합으로 갖는 급수가 수렴하므로 $(s_n^2)$은 $\infty$로 발산하지 않고, $W_n$은 $\Phi$로 분포수렴하지 않는다.
:::

:::exercise[분산은 고르지만 점점 드물어지는 큰 값]
자연수 $n$마다 $X_{n,1}, \dots, X_{n,n}$이 서로 독립이고, $1 \le k \le n$인 $k$에서 $X_{n,k}$가 값 $k$와 $-k$를 확률 $\tfrac{1}{2k^2}$씩으로, 값 $0$을 확률 $1 - \tfrac{1}{k^2}$로 갖는다고 하자. $S_n = X_{n,1} + \cdots + X_{n,n}$이다.

1. $\operatorname{Var}_n(X_{n,k}) = 1$이고 $\operatorname{Var}_n(S_n) = n$임을 보여라. $(X_{n,k})$를 표준화한 배열의 $L_n(\varepsilon)$이 $0 < \varepsilon$인 모든 $\varepsilon$에서 $1 - \tfrac{\varepsilon}{\sqrt{n}}$ 이상임을 보여라.
2. $K < n$인 자연수 $K$, $n$에 대하여, $K < k \le n$인 어떤 $k$에서 $X_{n,k} \ne 0$일 확률이 $\tfrac1K$ 이하임을 보여라.
3. $S_n/\sqrt{n}$이 $0$으로 확률수렴함을 보이고, $\Phi$로 분포수렴하지 않음을 보여라.
:::

:::solution
1. $\mathbb{E}_n(X_{n,k}) = 0$이고 $\mathbb{E}_n(X_{n,k}^2) = k^2 \cdot \tfrac{1}{k^2} = 1$이므로 분산은 $1$이다. 서로 독립이므로 [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $\operatorname{Var}_n(S_n) = n$이고, 표준화한 배열은 $X_{n,k}/\sqrt{n}$이다. $k > \varepsilon\sqrt{n}$이면 $X_{n,k}$의 $0$이 아닌 값은 모두 절댓값이 $\varepsilon\sqrt{n}$보다 크므로 그 항의 몫은 $\tfrac1n\mathbb{E}_n(X_{n,k}^2) = \tfrac1n$이다. $k \le \varepsilon\sqrt{n}$인 자연수 $k$는 많아야 $\varepsilon\sqrt{n}$개이므로, [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 (3)에 의해
   $$
   L_n(\varepsilon) \ge \frac{n - \varepsilon\sqrt{n}}{n} = 1 - \frac{\varepsilon}{\sqrt{n}}
   $$
   이다. 따라서 $L_n(\varepsilon)$은 $1$로 수렴하고, 린데베르그 조건은 깨진다.

2. [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 그 확률은 $\tfrac{1}{k^2}$을 $K < k \le n$에서 더한 것 이하이다. $k \ge 2$이면 $\tfrac{1}{k^2} \le \tfrac{1}{k-1} - \tfrac1k$이므로 [[telescoping-sum|망원 합]]의 (2)에 의해
   $$
   \sum_{k=K+1}^{n} \frac{1}{k^2} \le \frac1K - \frac1n \le \frac1K
   $$
   이다.

3. $\varepsilon$과 $\eta$를 양의 실수라 하고 $\tfrac1K < \eta$인 자연수 $K$를 잡자. $K < k \le n$인 모든 $k$에서 $X_{n,k}(\omega) = 0$이면 $|S_n(\omega)| \le 1 + 2 + \cdots + K \le K^2$이다. (값이 $k$, $-k$, $0$이 아닌 결과는 확률이 $0$이므로 셈에 넣지 않는다.) $n$이 $K$보다 크고 $\varepsilon\sqrt{n} > K^2$이면, $|S_n| \ge \varepsilon\sqrt{n}$인 사건의 확률은 2에 의해 $\tfrac1K < \eta$ 이하이다. $\eta$는 임의의 양수이므로 $S_n/\sqrt{n}$은 $0$으로 확률수렴한다.

   따라서 $P_n(S_n/\sqrt{n} \le -1)$은 $0$으로 수렴한다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $\Phi(-1) > 0$이므로 $S_n/\sqrt{n}$은 $\Phi$로 분포수렴하지 않는다. 모든 $n$에서 분산은 $1$이지만, 그 분산은 확률이 작은 큰 값에서 나온다.
:::
