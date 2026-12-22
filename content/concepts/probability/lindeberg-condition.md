---
title: 삼각배열과 린데베르그 조건
title_en: Triangular Arrays and the Lindeberg Condition
aliases: [린데베르그 조건, 삼각배열, 표준화된 삼각배열, Lindeberg condition, triangular array]
kind: definition
field: probability
msc: ["60F05"]
level: undergrad
summary: "자연수 n 마다 서로 독립이고 분산이 있는 확률변수 r_n 개를 둔 것이 삼각배열이고, 기댓값이 모두 0, 분산의 합이 1 이면 표준화된 삼각배열이다. 크기가 ε 을 넘는 값이 둘째 적률의 합에서 차지하는 몫이 모든 양의 실수 ε 에서 0 으로 갈 때 린데베르그 조건을 만족한다고 한다. 이 조건에서는 항의 분산 가운데 가장 큰 것이 0 으로 간다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, finite-set, image-of-finite-set, maximum-of-finite-set, limit-of-sequence, limits-preserve-inequalities, finite-sum-of-reals, linearity-and-order-of-finite-sums, discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, variance-of-a-sum, cumulative-distribution-function, truncated-second-moment, central-limit-theorem]
sources:
  - ref: chin-clt-individual-swapping
    loc: "3. The Lindeberg–Feller CLT, Theorem 3 과 그 증명의 식 (8) 앞 (p.4–5)"
    checked: original
    note: "Theorem 3 의 가정이 이 항목의 표준화된 삼각배열과 린데베르그 조건이다. 출처는 n 마다 항의 개수를 m_n 으로, 큰 값의 몫을 E[X_{n,i}²; |X_{n,i}| > δ] 로 적는다. (2)의 부등식과 가장 큰 분산이 0 으로 간다는 것은 식 (8) 앞의 계산과 같다. 출처는 'triangular array' 라는 말을 쓰지 않는다."
  - ref: kahle-stump-inversions-descents
    loc: "6.1. Conditions for limit theorems, 'triangular array' 와 'Lindeberg condition' 의 정의 (p.21)"
    checked: original
    note: "두 이름의 근거이다. 출처의 삼각배열은 n 번째 줄의 항이 n 개이고 분산이 모두 양수이며, 사건을 |X^{(n,i)}| ≥ εs_n 으로 적고 s_n² 으로 나눈다. (4)에 의해 ≥ 와 > 는 같은 조건을 준다. 출처의 기댓값 안에는 X^{(n,i)} 가 평균을 빼지 않은 채로 적혀 있고, 이 항목의 (3)은 평균을 뺀 것으로 정한다. 출처는 가장 큰 분산과 s_n² 의 비가 0 으로 가는 것을 'maximum condition' 이라 부른다."
  - ref: ross-fundamentals-stein-method
    loc: "3.5.2 Lindeberg-Feller condition, 식 (3.34) (p.30)"
    checked: original
    note: "합의 분산이 1 인 배열에서 사건을 |X_{i,n}| > ε 으로 적은 같은 조건이다. 출처는 이 조건이 'ensures that no single term dominates in the sum' 이라고 설명한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이며, 분산이 있다는 것과 $\operatorname{Var}$는 [[variance|분산]]의 것이다. 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, 사건 $\{|X| > c\}$는 [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 것이다. $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$과, 어떤 자연수 이상인 $n$에서만 정해진 열에 관한 말은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 유한 합은 [[finite-sum-of-reals]]의 것이다.

**삼각배열.** 자연수 $n$마다 자연수 $r_n$과 이산 확률공간 $(\Omega_n, m_n)$, 그리고 그 위의 확률변수 $X_{n,1}, \dots, X_{n,r_n}$이 정해져 있고, 이 $r_n$개가 서로 독립이며 모두 분산이 있다고 하자. 이것을 **삼각배열**(triangular array)이라 하고 $(X_{n,k})$로 쓴다. $k$는 늘 $1 \le k \le r_n$인 정수이다. $n$이 다른 확률변수 사이에는 아무 관계도 가정하지 않는다. 어떤 자연수 $K$ 이상인 $n$에서만 이것들이 정해져 있어도 같은 말을 쓴다.

**표준화된 삼각배열.** 삼각배열 $(X_{n,k})$가 모든 $n$에서
$$
\begin{aligned}
&\mathbb{E}_n(X_{n,k}) = 0 \quad (1 \le k \le r_n), \\
&\sum_{k=1}^{r_n} \operatorname{Var}_n(X_{n,k}) = 1
\end{aligned}
$$
을 만족할 때 **표준화된 삼각배열**(standardized triangular array)이라 한다. 분산이 $0$인 항이 있어도 된다.

**린데베르그 조건.** 표준화된 삼각배열 $(X_{n,k})$와 양의 실수 $\varepsilon$에 대하여
$$
L_n(\varepsilon) = \sum_{k=1}^{r_n} \mathbb{E}_n\bigl(X_{n,k}^2\,\chi_{\{|X_{n,k}| > \varepsilon\}}\bigr)
$$
으로 둔다. 모든 양의 실수 $\varepsilon$에서 $n$번째 항이 $L_n(\varepsilon)$인 수열이 $0$으로 수렴할 때 $(X_{n,k})$가 **린데베르그 조건**(Lindeberg condition)을 만족한다고 한다.

다음이 성립한다. (1), (2), (4)에서 $(X_{n,k})$는 표준화된 삼각배열이다.

1. (기본 성질) $0 \le L_n(\varepsilon) \le 1$이고, $0 < \varepsilon \le \varepsilon'$이면 $L_n(\varepsilon') \le L_n(\varepsilon)$이다. $L_n(\varepsilon)$은 $X_{n,1}, \dots, X_{n,r_n}$ 각각의 분포만으로 정해진다.
2. (한 항의 분산) 모든 $n$, $k$와 모든 양의 실수 $\varepsilon$에서
   $$
   \operatorname{Var}_n(X_{n,k}) \le \varepsilon^2 + L_n(\varepsilon)
   $$
   이다. 따라서 린데베르그 조건을 만족하면, $n$번째 항이 $\max\{\operatorname{Var}_n(X_{n,k}) : 1 \le k \le r_n\}$인 수열은 $0$으로 수렴한다.
3. (표준화) $(Y_{n,k})$가 삼각배열이고 모든 $n$에서 $s_n^2 = \sum_{k=1}^{r_n} \operatorname{Var}_n(Y_{n,k}) > 0$이라 하자($s_n > 0$으로 둔다). 그러면
   $$
   X_{n,k} = \frac{Y_{n,k} - \mathbb{E}_n(Y_{n,k})}{s_n}
   $$
   로 정한 $(X_{n,k})$는 표준화된 삼각배열이다. 이것을 $(Y_{n,k})$를 **표준화한** 삼각배열이라 하고, 이것이 린데베르그 조건을 만족할 때 $(Y_{n,k})$가 린데베르그 조건을 만족한다고 한다. $\mu_{n,k} = \mathbb{E}_n(Y_{n,k})$로 두고 $E_{n,k} = \{|Y_{n,k} - \mu_{n,k}| > \varepsilon s_n\}$이라 하면
   $$
   \begin{aligned}
   L_n(\varepsilon) &= \frac{1}{s_n^2} \sum_{k=1}^{r_n} \\
   &\quad \mathbb{E}_n\bigl((Y_{n,k} - \mu_{n,k})^2\,\chi_{E_{n,k}}\bigr)
   \end{aligned}
   $$
   이다. $(Y_{n,k})$가 이미 표준화된 삼각배열이면 $X_{n,k} = Y_{n,k}$이므로 두 뜻은 같다.
4. (등호를 넣은 꼴) $L_n(\varepsilon)$의 사건 $\{|X_{n,k}| > \varepsilon\}$을 $\{|X_{n,k}| \ge \varepsilon\}$으로 바꾼 합을 $L_n^{\ge}(\varepsilon)$이라 하면 $L_n(\varepsilon) \le L_n^{\ge}(\varepsilon) \le L_n(\varepsilon/2)$이다. 따라서 조건을 $L_n^{\ge}(\varepsilon)$으로 적어도 같은 조건이다.
5. (같은 분포의 합) [[central-limit-theorem|중심극한정리]]의 $(T, \nu)$, $v > 0$, $X_{n,1}, \dots, X_{n,n}$은 $r_n = n$인 삼각배열이고 린데베르그 조건을 만족한다.
:::

:::english
Discrete probability spaces, mutual independence, variance, indicator random variables, the events $\{|X| > c\}$, and the language of sequences of probability spaces are those of the corresponding entries.

**Triangular array.** For each natural number $n$ let a natural number $r_n$, a discrete probability space $(\Omega_n, m_n)$ and random variables $X_{n,1}, \dots, X_{n,r_n}$ on it be given, mutually independent and each having a variance. This is called a **triangular array** and written $(X_{n,k})$; here $k$ is always an integer with $1 \le k \le r_n$. No relation is assumed between random variables with different $n$. The same words are used when these are given only for $n$ at least some natural number $K$.

**Standardized triangular array.** A triangular array $(X_{n,k})$ is **standardized** if for every $n$
$$
\begin{aligned}
&\mathbb{E}_n(X_{n,k}) = 0 \quad (1 \le k \le r_n), \\
&\sum_{k=1}^{r_n} \operatorname{Var}_n(X_{n,k}) = 1.
\end{aligned}
$$
Summands of variance $0$ are allowed.

**Lindeberg condition.** For a standardized triangular array $(X_{n,k})$ and a positive real $\varepsilon$ put
$$
L_n(\varepsilon) = \sum_{k=1}^{r_n} \mathbb{E}_n\bigl(X_{n,k}^2\,\chi_{\{|X_{n,k}| > \varepsilon\}}\bigr).
$$
The array satisfies the **Lindeberg condition** if for every positive real $\varepsilon$ the sequence with $n$th term $L_n(\varepsilon)$ converges to $0$.

The following hold. In (1), (2), (4), $(X_{n,k})$ is a standardized triangular array.

1. (Basic properties) $0 \le L_n(\varepsilon) \le 1$, and $L_n(\varepsilon') \le L_n(\varepsilon)$ if $0 < \varepsilon \le \varepsilon'$. The number $L_n(\varepsilon)$ is determined by the individual distributions of $X_{n,1}, \dots, X_{n,r_n}$.
2. (Variance of one summand) For all $n$, $k$ and every positive real $\varepsilon$,
   $$
   \operatorname{Var}_n(X_{n,k}) \le \varepsilon^2 + L_n(\varepsilon).
   $$
   Hence under the Lindeberg condition the sequence with $n$th term $\max\{\operatorname{Var}_n(X_{n,k}) : 1 \le k \le r_n\}$ converges to $0$.
3. (Standardization) Let $(Y_{n,k})$ be a triangular array with $s_n^2 = \sum_{k=1}^{r_n} \operatorname{Var}_n(Y_{n,k}) > 0$ for every $n$ (and $s_n > 0$). Then
   $$
   X_{n,k} = \frac{Y_{n,k} - \mathbb{E}_n(Y_{n,k})}{s_n}
   $$
   defines a standardized triangular array, called the **standardization** of $(Y_{n,k})$; we say that $(Y_{n,k})$ satisfies the Lindeberg condition when its standardization does. With $\mu_{n,k} = \mathbb{E}_n(Y_{n,k})$ and $E_{n,k} = \{|Y_{n,k} - \mu_{n,k}| > \varepsilon s_n\}$,
   $$
   \begin{aligned}
   L_n(\varepsilon) &= \frac{1}{s_n^2} \sum_{k=1}^{r_n} \\
   &\quad \mathbb{E}_n\bigl((Y_{n,k} - \mu_{n,k})^2\,\chi_{E_{n,k}}\bigr).
   \end{aligned}
   $$
   If $(Y_{n,k})$ is already standardized then $X_{n,k} = Y_{n,k}$, so the two meanings agree.
4. (Form with equality) Let $L_n^{\ge}(\varepsilon)$ be the sum obtained from $L_n(\varepsilon)$ by replacing $\{|X_{n,k}| > \varepsilon\}$ with $\{|X_{n,k}| \ge \varepsilon\}$. Then $L_n(\varepsilon) \le L_n^{\ge}(\varepsilon) \le L_n(\varepsilon/2)$. Hence the condition written with $L_n^{\ge}(\varepsilon)$ is the same condition.
5. (Identically distributed summands) The $X_{n,1}, \dots, X_{n,n}$ of the central limit theorem, with its $(T, \nu)$ and $v > 0$, form a triangular array with $r_n = n$ and satisfy the Lindeberg condition.
:::

## 직관

합의 분산을 $1$로 맞추어 놓고 항마다 자기 몫을 냈다고 봅시다. $n$번째 줄의 항들은 전체 $1$을 나누어 냅니다. 린데베르그 조건은 그 $1$ 가운데 "한 번에 $\varepsilon$보다 크게 움직여서" 나온 부분이 $n$이 커지면 사라진다는 말입니다. 회비를 모으는데 큰돈 한 장이 아니라 잔돈으로만 채워진다는 것과 비슷합니다.

(2)는 여기서 나오는 첫 결과입니다. 잔돈만 낼 수 있다면 혼자서 많이 낼 수 없으므로, 한 항의 분산이 차지하는 몫은 고르게 작습니다. 거꾸로 가장 큰 분산이 $0$으로 간다고 해서 린데베르그 조건이 따라오지는 않습니다. 드물게 한 번 크게 움직이는 항은 분산이 작아도 그 분산을 모두 큰 값에서 냅니다(아래 예).

$n$마다 확률공간을 새로 두는 까닭은 두 가지입니다. 표준화하면 $n$이 바뀔 때 모든 항이 함께 바뀝니다. 또 이산 확률공간 하나 위에는, 같은 분포를 갖고 확률 $1$로 상수인 것도 아니며 서로 독립인 확률변수의 무한열이 없습니다([[no-infinite-independent-family-on-discrete-space]]의 (4)). $n$번째 줄만 따로 놓으면 유한 개만 있으면 됩니다.

## 성질의 증명

:::proof
[[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 번호를 "자르기의 (1)"처럼 쓴다. 그 항목의 $g$는 $x$에서의 값이 $x^2$인 함수로 둔다. 기댓값이 $0$인 확률변수 $X$에서는 [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(X) = \mathbb{E}(X^2)$이다.

**1의 증명.** 자르기의 (1)의 (i)에 의해 $L_n(\varepsilon)$의 각 항은 $0$ 이상이고 $\mathbb{E}_n(X_{n,k}^2) = \operatorname{Var}_n(X_{n,k})$ 이하이며, $\varepsilon$을 $\varepsilon'$으로 키우면 커지지 않는다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)과 (3)에 의해 $k$에 대하여 더하면 앞의 두 문장이 나온다. 마지막 문장은 자르기의 (1)의 (ii)이다.

**2의 증명.** 자르기의 (1)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{Var}_n(X_{n,k}) \\
&= \mathbb{E}_n\bigl(X_{n,k}^2\,\chi_{\{|X_{n,k}| \le \varepsilon\}}\bigr) \\
&\quad + \mathbb{E}_n\bigl(X_{n,k}^2\,\chi_{\{|X_{n,k}| > \varepsilon\}}\bigr)
\end{aligned}
$$
이다. 첫 항에서 확률변수의 값은 모두 $\varepsilon^2$ 이하이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)에 의해 첫 항은 $\varepsilon^2$ 이하이다. 둘째 항은 $L_n(\varepsilon)$의 한 항이고 나머지 항이 $0$ 이상이므로 $L_n(\varepsilon)$ 이하이다.

$\{\operatorname{Var}_n(X_{n,k}) : 1 \le k \le r_n\}$은 공집합이 아닌 유한집합이므로([[image-of-finite-set|유한집합의 상]]) 최댓값 $d_n$이 있고([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)), 방금 보인 것과 그 (5)에 의해 모든 양의 실수 $\varepsilon$에서 $0 \le d_n \le \varepsilon^2 + L_n(\varepsilon)$이다. 린데베르그 조건을 가정하고 양의 실수 $\eta$가 주어졌다고 하자. $\varepsilon = \sqrt{\eta/2}$로 두면 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 $L_n(\varepsilon) < \eta/2$이고, 그런 $n$에서 $0 \le d_n < \eta$이다.

**3의 증명.** [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $X_{n,1}, \dots, X_{n,r_n}$은 서로 독립이다. $X_{n,k} = \frac{1}{s_n}Y_{n,k} + \bigl(-\frac{\mu_{n,k}}{s_n}\bigr)$이므로 분산의 (1)의 (iii)과 (3), 기댓값의 선형성의 (2)에 의해 $X_{n,k}$의 분산이 있고 $\mathbb{E}_n(X_{n,k}) = 0$, $\operatorname{Var}_n(X_{n,k}) = \operatorname{Var}_n(Y_{n,k})/s_n^2$이다. $k$에 대하여 더하면 분산의 합은 $1$이다. $s_n > 0$이므로 $\{|X_{n,k}| > \varepsilon\} = E_{n,k}$이고 $X_{n,k}^2 = (Y_{n,k} - \mu_{n,k})^2/s_n^2$이다. 기댓값과 유한 합에서 $1/s_n^2$을 앞으로 빼면 식이 나온다. $(Y_{n,k})$가 표준화된 삼각배열이면 $s_n = 1$이고 $\mu_{n,k} = 0$이다.

**4의 증명.** $\varepsilon/2 < \varepsilon$이므로 $\{|X_{n,k}| > \varepsilon\} \subseteq \{|X_{n,k}| \ge \varepsilon\} \subseteq \{|X_{n,k}| > \varepsilon/2\}$이다. $X_{n,k}^2 \ge 0$이므로 기댓값의 선형성의 (3)의 (ii)와 유한 합의 항별 비교에 의해 부등식이 성립한다. 모든 양의 실수 $\varepsilon$에서 $L_n(\varepsilon)$의 수열이 $0$으로 수렴하면 $\varepsilon/2$에서도 그러하므로 $L_n^{\ge}(\varepsilon)$의 수열도 $0$으로 수렴한다. 거꾸로는 왼쪽 부등식에서 나온다.

**5의 증명.** 중심극한정리의 가정에 의해 $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고 모두 $(T, \nu)$를 따르며, 분산의 (5)에 의해 분산이 있고 기댓값은 $\mu$, 분산은 $v$이다. 따라서 삼각배열이고 $s_n^2 = nv > 0$, $s_n = \sigma\sqrt{n}$이다. $X = (X_{1,1} - \mu)/\sigma$로 두면 $\mathbb{E}_1(X^2) = 1$이다. (3)의 식의 $n$개의 항은, 모든 $X_{n,k}$가 $X_{1,1}$과 같은 분포를 가지므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해 서로 같다. 따라서
$$
\begin{aligned}
L_n(\varepsilon) &= \frac{n}{nv}\,\mathbb{E}_1\bigl(\sigma^2X^2\,\chi_{\{|\sigma X| > \varepsilon\sigma\sqrt{n}\}}\bigr) \\
&= \mathbb{E}_1\bigl(X^2\,\chi_{\{|X| > \varepsilon\sqrt{n}\}}\bigr)
\end{aligned}
$$
이고, 자르기의 (5)에 의해 이 수열은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[크기가 모두 같은 부호]
$r_n = n$이고 $X_{n,k}$가 서로 독립인 공정한 부호를 $\sqrt{n}$으로 나눈 것이면 표준화된 삼각배열입니다. 모든 값의 크기가 $1/\sqrt{n}$이므로 $1/\sqrt{n} \le \varepsilon$이면, 곧 $n \ge 1/\varepsilon^2$이면 $L_n(\varepsilon) = 0$입니다. $\varepsilon = 1/10$이면 $n < 100$에서 $L_n(\varepsilon) = 1$이고 $n \ge 100$에서 $0$입니다.
:::

:::example[분산이 0 인 항을 덧붙인 배열]
표준화된 삼각배열의 각 줄에 값이 $0$인 상수 확률변수를 몇 개든 덧붙여도 서로 독립이고 $\operatorname{Var}$의 합도 $L_n(\varepsilon)$도 그대로입니다. 그래서 $r_n$의 크기는 이 조건에 아무 구실을 하지 않습니다. $r_n = 1$이어도 정의에 맞습니다. 그때는 $\operatorname{Var}_n(X_{n,1}) = 1$이므로 (2)에 의해 린데베르그 조건을 만족하지 않습니다.
:::

:::counterexample[드물고 큰 값만 갖는 항]
$r_n = n$이고 $X_{n,1}, \dots, X_{n,n}$이 서로 독립이며 각각 확률 $\frac{1}{2n}$로 $1$, 확률 $\frac{1}{2n}$로 $-1$, 나머지 확률로 $0$이라 합시다. 기댓값은 $0$이고 분산은 $1/n$이어서 표준화된 삼각배열이고, 가장 큰 분산 $1/n$은 $0$으로 갑니다. 그런데 $0$이 아닌 값의 크기가 모두 $1$이므로 $\varepsilon < 1$이면 모든 $n$에서 $L_n(\varepsilon) = 1$입니다. (2)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[모든 n 에서 L_n(ε) = 0 이 되는 ε 이 하나 있으면 조건을 만족하는가?]
그렇지 않습니다. 위의 드물고 큰 값의 배열에서 $\varepsilon = 1$이면 $|X_{n,k}| > 1$인 결과가 없어 $L_n(1) = 0$이지만 $L_n(1/2) = 1$입니다. (1)에 의해 $\varepsilon$이 작을수록 어려운 요구이므로, 작은 $\varepsilon$에서 확인해야 합니다.
:::

:::check[기댓값을 빼지 않으면 (3)의 식은 무엇이 달라지는가?]
큰 값이 아니라 한쪽으로 치우친 위치를 재게 됩니다. $Y_{n,k}$가 서로 독립인 공정한 부호에 $n$을 더한 것이면 $s_n = \sqrt{n}$이고 $|Y_{n,k}| \ge n - 1$이어서, 빼지 않고 계산한 합은 $n$이 크면 $\frac{1}{n}\sum_{k=1}^{n}\mathbb{E}_n(Y_{n,k}^2) = n^2 + 1$입니다. 빼고 계산하면 $|Y_{n,k} - n| = 1$이므로 $n \ge 1/\varepsilon^2$에서 $0$입니다. 합을 표준화할 때 빼는 것이 $\mathbb{E}_n(Y_{n,k})$의 합이므로 항에서도 빼야 맞습니다.
:::
