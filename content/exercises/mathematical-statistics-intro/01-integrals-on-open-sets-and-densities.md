---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[꼬리가 두꺼운 밀도의 적률]
$c$를 실수라 하고, $x \in (0, \infty)$에서 $p(x) = c(1 + x)^{-4}$로 두자. $X(x) = x$이다.

1. $p$가 $(0, \infty)$ 위의 밀도가 되는 $c$를 구하고, 그때 $P(X > 1)$을 구하여라.
2. $\mathbb{E}(X)$와 $\operatorname{Var}(X)$를 구하여라.
3. $\mathbb{E}(X^3) = \infty$임을 보여라.
:::

:::solution
$r > 1$이라 하자. $x$를 $1 + x$로 보내는 평행이동은 $(0, \infty)$를 $(1, \infty)$로 옮기고, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 그 $J_g$는 $1$이다. 따라서 변수 바꾸기의 (3), [[integral-on-an-open-set|열린집합 위의 적분]]의 (9)의 (ii), [[p-integrals|p-적분]]의 (1)에 의해
$$
\begin{aligned}
\int_{(0,\infty)} (1 + x)^{-r}\,dx &= \int_1^\infty t^{-r}\,dt \\
&= \frac{1}{r - 1}
\end{aligned}
$$
이다. $r = 1$이면 같은 까닭으로 왼쪽은 $\infty$이다.

1. $p$는 연속이므로 상자마다 적분가능하다. $\int_{(0,\infty)} p = c/3$이므로 $p$가 밀도인 것은 정확히 $c = 3$일 때이다. 이때 $c > 0$이므로 $p$의 값은 모두 양수이다. 같은 치환으로
   $$
   P(X > 1) = 3\int_2^\infty t^{-4}\,dt = \frac{1}{8}
   $$
   이다.

2. $1 + X$의 거듭제곱으로 계산하는 것이 편하다.
   $$
   \begin{aligned}
   &\mathbb{E}(1 + X) \\
   &\quad = 3\int_{(0,\infty)} (1 + x)^{-3}\,dx = \frac{3}{2}, \\
   &\mathbb{E}\bigl((1 + X)^2\bigr) \\
   &\quad = 3\int_{(0,\infty)} (1 + x)^{-2}\,dx = 3
   \end{aligned}
   $$
   이다. $\mathbb{E}((1 + X)^2) < \infty$이므로 $1 + X$의 분산이 있고, [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (1)의 (iii)과 (3)에 의해 $\mathbb{E}(X) = \tfrac32 - 1 = \tfrac12$이고
   $$
   \begin{aligned}
   \operatorname{Var}(X) &= \operatorname{Var}(1 + X) \\
   &= 3 - \frac{9}{4} = \frac{3}{4}
   \end{aligned}
   $$
   이다.

3. $x \ge 1$이면 $x \ge \tfrac12(1 + x)$이므로 $x^3p(x) \ge \tfrac38(1 + x)^{-1}$이다. $(1, \infty)$는 $(0, \infty)$의 열린 부분집합이므로 열린집합 위의 적분의 (5)의 (i)과 (4)의 (i)에 의해
   $$
   \begin{aligned}
   \mathbb{E}(X^3) &\ge \int_{(1,\infty)} x^3p(x)\,dx \\
   &\ge \frac{3}{8}\int_{(1,\infty)} (1 + x)^{-1}\,dx
   \end{aligned}
   $$
   이다. 마지막 적분은 $\int_2^\infty t^{-1}\,dt$이고 이것은 $\infty$이다.
:::

:::exercise[끝점이 한 점에 모이는 구간들의 합집합]
$U = (0, 1)$ 위에 값이 $1$인 밀도를 주고, 자연수 $m$마다 $A_m = \bigl(\tfrac{1}{2m+1}, \tfrac{1}{2m}\bigr)$이라 하자. $A$는 모든 $A_m$의 합집합이다.

1. $\partial A \cap U \subseteq \{1/k : k \in \mathbb{N},\ k \ge 2\}$임을 보여라.
2. $A$가 $U$의 사건임을 보여라.
3. $P(A) = 1 - \ln 2$임을 보여라.
:::

:::solution
1. $x \in U$가 어느 자연수 $k$에 대해서도 $1/k$과 같지 않다고 하자. $1/x > 1$이고 $1/x$는 자연수가 아니므로 $k < 1/x < k + 1$인 자연수 $k$가 있고, $x$는 열린구간 $I = \bigl(\tfrac{1}{k+1}, \tfrac1k\bigr)$에 속한다. $k$가 짝수이면 $I$는 $A_m$ 가운데 하나이므로 $I \subseteq A$이고, $k$가 홀수이면 $I$는 어느 $A_m$과도 만나지 않으므로 $I \cap A = \emptyset$이다. 어느 경우에나 $x$는 $A$의 경계점이 아니다. $x = 1/1$은 $U$의 점이 아니므로 $\partial A \cap U$의 점은 $k \ge 2$인 $1/k$ 꼴이다.

2. $[a, b] \subseteq U$를 비퇴화 닫힌 상자라 하자. $a > 0$이고, $1/k \in [a, b]$이면 $k \le 1/a$이다. 따라서 1에 의해 $\partial A \cap [a, b]$는 유한집합이다. 유한집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (i)에 의해 부피가 $0$이고, [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)에 의해 영집합이다. 곧 $\partial A \cap U$는 $U$의 상자마다 영집합이고, [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (2)에 의해 $A$는 사건이다.

3. $A_m$들은 서로 만나지 않고, 확률밀도와 사건의 (9)의 (i)에 의해 $P(A_m) = \tfrac{1}{2m} - \tfrac{1}{2m+1}$이다. $A$가 사건이므로 확률밀도와 사건의 (6)의 (iii)에 의해 $P(A)$는 $m$번째 항이 $P(A_m)$인 급수의 합이다. 그 부분합은
   $$
   \begin{aligned}
   &\sum_{m=1}^{M} \Bigl(\frac{1}{2m} - \frac{1}{2m+1}\Bigr) \\
   &\quad = 1 - \sum_{n=1}^{2M+1} \frac{(-1)^{n+1}}{n}
   \end{aligned}
   $$
   이고, [[logarithm-power-series|로그함수의 멱급수]]의 (2)에 의해 $M$이 커질 때 $1 - \ln 2$로 수렴한다.

사건을 무한히 많이 합하면 사건이 아닐 수도 있으므로 3에서 $A$가 사건이라는 2의 결론이 꼭 필요하다.
:::

:::exercise[주변밀도가 균등한 두 좌표]
$a$는 $-1 \le a \le 1$인 실수이고, $(0, 1) \frown (0, 1)$의 점 $(x, y)$에서
$$
p(x, y) = 1 + a(2x - 1)(2y - 1)
$$
이라 하자. $X(x, y) = x$, $Y(x, y) = y$이다.

1. $p$가 밀도이고, 값이 $1$인 $(0, 1)$ 위의 상수함수가 $X$의 밀도이면서 $Y$의 밀도임을 보여라.
2. $\operatorname{Cov}(X, Y) = a/36$임을 보여라.
3. $X$와 $Y$가 밀도의 뜻으로 독립인 것은 정확히 $a = 0$일 때임을 보여라.
:::

:::solution
1. $|2x - 1| < 1$, $|2y - 1| < 1$이므로 $0 \le p \le 2$이다. $p$는 연속이고 상수 $2$는 $(0, 1)$에서 적분이 유한하므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)에 의해 단면 조건을 만족한다. $\int_0^1 (2y - 1)\,dy = 0$이므로 모든 $x$에서 $\int_0^1 p(x, y)\,dy = 1$이고, 반복적분의 (2)의 (ii)에 의해 $\int p = 1$이다. 따라서 $p$는 밀도이고, [[density-of-a-statistic|연속인 통계량의 밀도]]의 (5)의 (i)에 의해 상수함수 $1$은 $X$의 밀도이다. $p(x, y) = p(y, x)$이므로 (5)의 (ii)에 의해 $Y$에 대해서도 같다.

2. $X$, $Y$는 유계이므로 분산이 있다. 1과 통계량의 밀도의 (2)의 (ii)에 의해 $\mathbb{E}(X) = \mathbb{E}(Y) = \int_0^1 t\,dt = \tfrac12$이다. $|xy\,p(x, y)| \le 2$이고 이 함수도 연속이므로 1에서처럼 반복적분으로 계산할 수 있다. $\int_0^1 y(2y - 1)\,dy = \tfrac23 - \tfrac12 = \tfrac16$이므로
   $$
   \begin{aligned}
   &\mathbb{E}(XY) \\
   &\quad = \int_0^1 x\Bigl(\frac12 + \frac{a(2x - 1)}{6}\Bigr)dx \\
   &\quad = \frac14 + \frac{a}{36}
   \end{aligned}
   $$
   이다. [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (5)의 (i)에 의해 $\operatorname{Cov}(X, Y) = a/36$이다.

3. $a = 0$이면 $p$는 상수 $1$이고, 이것은 두 상수함수 $1$의 곱밀도이므로 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (5)의 (i)에 의해 $X$와 $Y$는 독립이다.

   거꾸로 $X$와 $Y$가 독립이라 하자. 두 통계량의 밀도로 1의 상수함수 $1$을 고를 수 있으므로, 밀도의 뜻으로 독립인 통계량의 (2)의 (i)에 의해 값이 $1$인 함수는 $(X, Y)$의 밀도이다. $(X, Y)$는 항등사상이므로 $p$도 $(X, Y)$의 밀도이다. 두 함수가 모두 연속이므로 통계량의 밀도의 (3)에 의해 모든 점에서 $p(x, y) = 1$이다. $x = y = \tfrac34$를 넣으면 $1 + \tfrac{a}{4} = 1$이므로 $a = 0$이다.

이 모형에서는 2와 3에 의해 상관없는 것과 독립인 것이 같은 말이다. 다음 문제에서는 그렇지 않다.
:::

:::exercise[원판에서 고른 점의 두 좌표]
$U = \{(x, y) \in \mathbb{R}^2 : x^2 + y^2 < 1\}$, $c = \int_U 1$이라 하고, $X(x, y) = x$, $Y(x, y) = y$를 $U$에서 $(-1, 1)$로 가는 함수로 본다.

1. $\tfrac14 \le c \le 4$임을 보여라. 따라서 값이 $1/c$인 상수함수는 $U$ 위의 밀도이다. 아래에서 이 밀도를 쓴다.
2. $X$와 $Y$가 상관없음을 보여라.
3. $X$와 $Y$가 밀도의 뜻으로 독립이 아님을 보여라.
:::

:::solution
1. $K = [0, \tfrac12] \times [0, \tfrac12]$의 점에서 $x^2 + y^2 \le \tfrac12$이므로 $K \subseteq U$이고, 적분의 정의에 의해 $c \ge \int_K 1 = \tfrac14$이다. 또 $U$는 $(-1, 1) \frown (-1, 1)$의 열린 부분집합이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (i)과 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 $c \le 2 \cdot 2 = 4$이다.

2. $X$, $Y$, $XY$는 유계인 연속함수이므로 $X$, $Y$의 분산과 $XY$의 기댓값이 있다. $g(x, y) = (-x, y)$는 $U$에서 $U$로의 전단사이고 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 $J_g = 1$이다. 변수 바꾸기의 (3)에 의해
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \int_U \frac{x}{c} = \int_U \frac{-x}{c} \\
   &= -\mathbb{E}(X), \\
   \mathbb{E}(XY) &= \int_U \frac{xy}{c} = \int_U \frac{-xy}{c} \\
   &= -\mathbb{E}(XY)
   \end{aligned}
   $$
   이므로 두 값은 모두 $0$이다. 따라서 $\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y) = 0$이다.

3. $R = [\tfrac34, \tfrac45]$라 하자. $X$와 $Y$가 모두 $R$에 속하는 점에서는 $x^2 + y^2 \ge \tfrac98 > 1$이어야 하므로 그런 점은 $U$에 없고, $P(X \in R,\ Y \in R) = 0$이다. 한편 닫힌 상자 $L = R \times [-\tfrac{1}{10}, \tfrac{1}{10}]$의 점에서 $x^2 + y^2 \le \tfrac{16}{25} + \tfrac{1}{100} = \tfrac{13}{20}$이므로 $L \subseteq U$이다. 따라서
   $$
   \begin{aligned}
   P(X \in R) &\ge P(L) \\
   &= \frac1c \cdot \frac{1}{20} \cdot \frac15 > 0
   \end{aligned}
   $$
   이다. $\{X \in R\}$은 닫힌 상자 $R \times [-1, 1]$과 $U$의 교집합이므로 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (3)의 (ii)에 의해 사건이다. $x$와 $y$를 바꾸면 $P(Y \in R) > 0$도 나온다.

   $X$와 $Y$가 밀도의 뜻으로 독립이라면 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (2)의 (i), (ii)에 의해 $P(X \in R,\ Y \in R) = P(X \in R)\,P(Y \in R)$이다. 왼쪽은 $0$이고 오른쪽은 양수이므로 모순이다.
:::

:::exercise[밀도가 유계이면 분산이 너무 작을 수 없다]
$p$를 $\mathbb{R}$ 위의 밀도, $M$을 양의 실수라 하고 모든 $x$에서 $p(x) \le M$이라 하자. $X(x) = x$의 분산이 있다고 하고 $\mu = \mathbb{E}(X)$, $h = \tfrac{1}{2M}$로 둔다. $r$는 $[\mu - h, \mu + h]$에서 $M$이고 그 밖에서 $0$인 함수이다.

1. 모든 실수 $x$에서 $\bigl((x - \mu)^2 - h^2\bigr)\bigl(p(x) - r(x)\bigr) \ge 0$임을 보여라.
2. $\operatorname{Var}(X) \ge \dfrac{1}{12M^2}$임을 보여라.
3. $M = 1$일 때 등호가 성립하는 $p$를 하나 찾아라.
:::

:::solution
1. $|x - \mu| \le h$이면 첫 인수는 $0$ 이하이고 $p(x) - r(x) = p(x) - M \le 0$이므로 곱은 $0$ 이상이다. $|x - \mu| > h$이면 첫 인수는 양수이고 $p(x) - r(x) = p(x) \ge 0$이므로 곱은 $0$ 이상이다.

2. $w(x) = (x - \mu)^2 - h^2$으로 두자. $X$의 분산이 있으므로 $wp$는 절대적분가능하고 $\int_{\mathbb{R}} wp = \operatorname{Var}(X) - h^2$이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (ii)에 의해 $wr$도 절대적분가능하고, $2Mh = 1$이므로
   $$
   \begin{aligned}
   \int_{\mathbb{R}} wr &= M\int_{-h}^{h} (s^2 - h^2)\,ds \\
   &= M\Bigl(\frac{2h^3}{3} - 2h^3\Bigr) \\
   &= -\frac{2h^2}{3}
   \end{aligned}
   $$
   이다. 1에 의해 $w(p - r) \ge 0$이므로 열린집합 위의 적분의 (4)의 (ii)에 의해 $\int wp \ge \int wr$이다. 곧
   $$
   \begin{aligned}
   \operatorname{Var}(X) &\ge h^2 - \frac{2h^2}{3} \\
   &= \frac{h^2}{3} = \frac{1}{12M^2}
   \end{aligned}
   $$
   이다.

3. $(0, 1)$에서 $1$이고 그 밖에서 $0$인 함수를 $p$라 하자. $p$는 밀도이고 $p \le 1$이다. $\mathbb{E}(X) = \tfrac12$, $\mathbb{E}(X^2) = \tfrac13$이므로 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (3)의 (i)에 의해 $\operatorname{Var}(X) = \tfrac13 - \tfrac14 = \tfrac{1}{12}$이다.
:::

:::exercise[사건이 일어난 비율로 확률 어림하기]
$U \subseteq \mathbb{R}^k$는 공집합이 아닌 열린집합, $p$는 $U$ 위의 밀도, $A$는 $U$의 사건이고 $\theta = P_p(A)$라 하자. $p$에서 뽑은 크기 $n$인 표본에서, 관측 가운데 $A$에 속하는 것의 비율을
$$
F_n = \frac1n\bigl(\chi_A(X_1) + \cdots + \chi_A(X_n)\bigr)
$$
이라 하자. $\varepsilon$은 양수이다.

1. $\mathbb{E}_n(F_n) = \theta$이고 $\operatorname{Var}_n(F_n) = \theta(1 - \theta)/n$임을 보여라.
2. $\{|F_n - \theta| \ge \varepsilon\}$이 $U^n$의 사건이고 그 확률이 $\dfrac{1}{4n\varepsilon^2}$ 이하임을 보여라.
3. $\theta$를 모를 때, 2의 부등식으로 $|F_n - \theta| \ge \tfrac{1}{20}$일 확률이 $\tfrac{1}{20}$ 이하라고 말할 수 있는 가장 작은 $n$을 구하여라.
:::

:::solution
1. $A$가 사건이므로 $\chi_A$는 상자마다 적분가능하고 유계이다. $\mathbb{E}_p(\chi_A) = \theta$이고 $\chi_A^2 = \chi_A$이므로 $\operatorname{Var}_p(\chi_A) = \theta - \theta^2$이다. [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (6)의 (i)을 $h = \chi_A$에 쓰면 된다.

2. 밀도의 뜻으로 독립인 통계량의 (5)의 (ii)에 의해 $\{X_i \in A\}$는 모두 $U^n$의 사건이다. $\{1, \dots, n\}$의 부분집합 $I$마다, $i \in I$이면 $X_i \in A$이고 $i \notin I$이면 $X_i \notin A$인 점 전체의 집합을 $B_I$라 하자. [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (3)의 (i)에 의해 $B_I$는 사건이다. $B_I$ 위에서 $F_n$의 값은 $|I|/n$이므로, $\{|F_n - \theta| \ge \varepsilon\}$은 $\bigl||I|/n - \theta\bigr| \ge \varepsilon$인 유한 개의 $B_I$의 합집합이고 따라서 사건이다. 밀도의 뜻으로 독립인 통계량의 (6)의 (ii)에 의해 그 확률은 $\theta(1 - \theta)/(n\varepsilon^2)$ 이하이고, $\theta(1 - \theta) = \tfrac14 - (\theta - \tfrac12)^2 \le \tfrac14$이다.

3. $\varepsilon = \tfrac{1}{20}$이면 2의 상한은 $\tfrac{400}{4n} = \tfrac{100}{n}$이다. 이것이 $\tfrac{1}{20}$ 이하인 것은 정확히 $n \ge 2000$일 때이므로 답은 $n = 2000$이다. 이것은 이 부등식으로 보장되는 크기이고, 실제로는 더 작은 $n$으로 충분할 수 있다.
:::

:::exercise[두 균등한 수의 곱]
값이 $1$인 $(0, 1)$ 위의 밀도에서 뽑은 크기 $2$인 표본을 $X$, $Y$라 하고, $(0, 1) \frown (0, 1)$에서 $(0, 1)$로 가는 함수 $T = XY$를 생각하자. $0 < c < 1$이다.

1. $\{T \le c\}$와 $\{T < c\}$가 사건임을 보여라.
2. $P(T \le c) = c - c\ln c$임을 보여라.
3. $q(t) = -\ln t$로 정한 $q : (0, 1) \to \mathbb{R}$가 $T$의 밀도임을 보여라.
4. $\mathbb{E}(T)$를 독립을 써서 한 번, $q$를 써서 한 번 구하여라.
:::

:::solution
1. $T$는 연속이다. $[a, b] \times [a', b']$이 $(0, 1) \frown (0, 1)$에 포함되는 비퇴화 닫힌 상자이면, 그 안에서 $xy = c$인 점은 모두, $x$에서의 값이 $c/x$인 $[a, b]$ 위의 연속함수의 그래프에 있다. [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프]]의 (3)에 의해 이 그래프는 부피가 $0$이고, [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)에 의해 영집합이다. 따라서 $\{T = c\}$는 상자마다 영집합이고, [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (4)의 (i)에 의해 두 집합은 사건이다.

2. $f = \chi_{\{T \le c\}}$로 두자. $x \le c$이면 모든 $y \in (0, 1)$에서 $xy < c$이므로 단면 $f_x$는 상수 $1$이고, $x > c$이면 $f_x$는 $(0, c/x]$에서 $1$, 그 밖에서 $0$이다. 따라서 $\int_0^1 f_x = \min(1, c/x)$이고, 이것은 $x$의 연속함수이다. $f$는 1에 의해 상자마다 적분가능하므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 단면 조건을 만족한다. 반복적분의 (2)의 (ii)에 의해
   $$
   \begin{aligned}
   P(T \le c) &= \int_0^c 1\,dx + \int_c^1 \frac{c}{x}\,dx \\
   &= c - c\ln c
   \end{aligned}
   $$
   이다.

3. $q$는 연속이고 값이 모두 양수이며, [[p-integrals|p-적분]]의 (5)와 [[integral-on-an-open-set|열린집합 위의 적분]]의 (9)의 (ii)에 의해 $\int_{(0,1)} q = 1$이다. 곧 $q$는 밀도이다. $F(c)$를 $(0, 1)$의 점 가운데 $c$ 이하인 것 전체의 $q$에 관한 확률이라 하자. $t - t\ln t$의 도함수는 $-\ln t$이므로, $c < b < 1$이면 확률밀도와 사건의 (9)의 (i)에 의해
   $$
   \begin{aligned}
   F(b) - F(c) = {}&(b - b\ln b) \\
   &- (c - c\ln c)
   \end{aligned}
   $$
   이다. $b$가 $1$로 갈 때 확률밀도와 사건의 (9)의 (ii)에 의해 $F(b)$는 $1$로 수렴하고 $b - b\ln b$도 $1$로 수렴하므로 $F(c) = c - c\ln c$이다. 1과 2, 그리고 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (ii)에 의해 $q$는 $T$의 밀도이다.

4. $X$와 $Y$는 밀도의 뜻으로 독립이고 유계이므로 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (4)의 (i)에 의해 $\mathbb{E}(T) = \tfrac12 \cdot \tfrac12 = \tfrac14$이다.

   $q$로 구하면 통계량의 밀도의 (2)의 (ii)에 의해 $\mathbb{E}(T) = \int_{(0,1)} -t\ln t\,dt$이다. $G(t) = \tfrac{t^2}{4} - \tfrac{t^2\ln t}{2}$의 도함수가 $-t\ln t$이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $0 < t < 1$에서 $1 - t^{-1} \le \ln t \le 0$이므로 $|t^2\ln t| \le t(1 - t) \le t$이고, $t$가 $0$으로 갈 때 $G(t)$는 $0$으로 수렴한다. $G(1) = \tfrac14$이므로 적분은 $\tfrac14$이다. 두 값이 같다.
:::
