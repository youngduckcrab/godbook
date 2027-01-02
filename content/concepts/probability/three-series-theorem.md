---
title: 콜모고로프의 세 급수 정리
title_en: "Kolmogorov's Three-Series Theorem"
aliases: ["세 급수 정리", "독립인 항의 급수가 수렴할 조건", "Kolmogorov's three-series theorem", "three-series theorem"]
kind: theorem
field: probability
msc: ["60F15", "60G50"]
level: grad
summary: "독립인 확률변수의 급수가 거의 확실히 수렴하는 것은, 항을 한 높이에서 잘라 만든 세 급수가 모두 수렴할 때와 같다는 것을 증명한다. 높이는 어떤 양수로 잡아도 되고, 수렴하지 않으면 거의 확실히 발산한다. 필요조건은 린데베르그–펠러 정리로 얻는다."
requires: [probability-space, independence-of-sigma-algebras, convergence-of-random-series, second-borel-cantelli-lemma, kolmogorov-zero-one-law, lindeberg-feller-theorem, weak-convergence-of-distribution-functions, standard-normal-cumulative-function, indicator-function, series-and-partial-sums, series-in-extended-nonnegative-reals, linearity-of-the-measure-integral, law-of-a-random-variable]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 8절 Theorem 8.11 (p.122), Example 8.12 (p.122), Lemma 8.13, Theorem 8.14 (p.123)"
    checked: original
    note: "(1)의 (a), (b), (c)의 동치가 출처 Theorem 8.14 이다. 출처는 필요조건에서 항이 유계인 경우(Lemma 8.13)를 특성함수의 곱이 0 으로 간다는 것에서 얻고, 이 항목은 린데베르그–펠러 정리와 분포함수의 약한 수렴에서 얻는다. 유계가 아닌 항을 잘라서 그 경우로 옮기는 길은 같다. 부호가 무작위인 급수의 예시는 출처 Example 8.12 와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률변수, 기댓값 $\mathbb{E}$, 분산, 거의 확실한 수렴과 확률수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 급수의 수렴과 발산은 [[series-and-partial-sums|급수와 부분합]]의 것이며, 항이 $0$ 이상인 급수의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 뜻으로도 읽는다. 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. 아래에서 $(X_n)$은 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 독립인 확률변수열이고 $S_n = X_1 + \dots + X_n$이다. $X_n$의 기댓값이나 분산은 가정하지 않는다.

**세 급수의 조건.** $c > 0$에 대하여 $Y_n^{(c)} = X_n\chi_{\{|X_n| \le c\}}$으로 둔다. 이것은 절댓값이 $c$ 이하인 확률변수이므로 분산이 있다. 다음 셋이 모두 성립할 때 $(X_n)$이 **$c$에서 세 급수의 조건**을 만족한다고 한다.

- (가) $\sum_{n=1}^{\infty} P(|X_n| > c) < \infty$이다.
- (나) $n$번째 항이 $\mathbb{E}(Y_n^{(c)})$인 급수가 수렴한다.
- (다) $\sum_{n=1}^{\infty} \operatorname{Var}(Y_n^{(c)}) < \infty$이다.

다음이 성립한다.

1. (세 급수 정리) 다음은 서로 같은 말이다.
   - (a) $(X_n)$의 급수가 거의 확실히 수렴한다.
   - (b) 모든 $c > 0$에서 세 급수의 조건을 만족한다.
   - (c) 어떤 $c > 0$에서 세 급수의 조건을 만족한다.
   - (d) $(S_n)$이 어떤 확률변수로 확률수렴한다.
2. (둘로 갈린다) $(X_n)$의 급수는 거의 확실히 수렴하거나 거의 확실히 발산한다. 어떤 $c > 0$에서 (가), (나), (다) 가운데 하나라도 성립하지 않으면 거의 확실히 발산한다.
3. (유계인 항) 실수 $C > 0$이 있어 모든 $n$에서 거의 확실히 $|X_n| \le C$라 하자. $(X_n)$의 급수가 거의 확실히 수렴하는 것은 정확히, $n$번째 항이 $\mathbb{E}(X_n)$인 급수가 수렴하고 $\sum_{n=1}^{\infty} \operatorname{Var}(X_n) < \infty$일 때이다. 특히 모든 $n$에서 $\mathbb{E}(X_n) = 0$이면 $\sum_{n=1}^{\infty} \operatorname{Var}(X_n) < \infty$일 때이다.
:::

:::english
Let $(X_n)$ be an independent sequence of random variables on a probability space $(\Omega, \mathcal{F}, P)$ and $S_n = X_1 + \dots + X_n$. No expectation or variance of $X_n$ is assumed. For $c > 0$ put $Y_n^{(c)} = X_n\chi_{\{|X_n| \le c\}}$; being bounded by $c$, it has a variance. The sequence $(X_n)$ satisfies the **three-series condition at $c$** if (가) $\sum_{n=1}^{\infty} P(|X_n| > c) < \infty$, (나) the series with terms $\mathbb{E}(Y_n^{(c)})$ converges, and (다) $\sum_{n=1}^{\infty} \operatorname{Var}(Y_n^{(c)}) < \infty$.

1. (Three-series theorem) The following are equivalent: (a) the series of $(X_n)$ converges almost surely; (b) the three-series condition holds at every $c > 0$; (c) it holds at some $c > 0$; (d) $(S_n)$ converges in probability to some random variable.
2. The series of $(X_n)$ either converges almost surely or diverges almost surely. If one of (가), (나), (다) fails for some $c > 0$, it diverges almost surely.
3. Suppose there is a real $C > 0$ with $|X_n| \le C$ almost surely for every $n$. The series of $(X_n)$ converges almost surely if and only if the series with terms $\mathbb{E}(X_n)$ converges and $\sum_{n=1}^{\infty} \operatorname{Var}(X_n) < \infty$. In particular, if $\mathbb{E}(X_n) = 0$ for all $n$, this happens if and only if $\sum_{n=1}^{\infty} \operatorname{Var}(X_n) < \infty$.
:::

## 직관

독립인 항을 끝없이 더한 합이 수렴하려면 무엇이 필요할까요? 항이 $0$으로 가야 하므로 절댓값이 $c$를 넘는 큰 값은 유한 번만 나와야 합니다. 그것이 (가)입니다. 큰 값을 버리고 남은 항은 유계입니다. 이 항들의 합은 평균들의 합과 평균을 중심으로 한 흔들림의 합으로 나뉩니다. 앞의 것이 (나), 뒤의 것이 (다)입니다.

세 조건이 충분하다는 것은 [[convergence-of-random-series|독립인 항의 급수의 수렴]]에서 보았습니다. 이 항목에서 새로운 것은 세 조건이 모두 필요하다는 쪽입니다. 특히 흔들림의 분산의 합이 무한인데도 평균들의 합이 그것을 지워 합이 수렴하는 일은 없을까요? 중심극한정리가 그런 일을 막습니다. 유계인 항에서 분산의 합이 무한이면 부분합은 그 표준편차 크기의 폭으로 정규분포처럼 퍼집니다. 평균들의 합은 모든 점에서 같은 수이므로, 그것을 더하거나 빼도 퍼진 것이 한곳에 모이지 않습니다.

자르는 높이 $c$를 어떻게 잡아도 되는 까닭도 여기에 있습니다. 급수가 수렴한다는 말에는 $c$가 나오지 않으므로, 한 $c$에서 조건이 성립하면 수렴을 거쳐 다른 모든 $c$에서도 성립합니다.

## 증명

:::idea
필요조건의 중심은 항이 유계인 경우이다. 분산의 합이 무한이라 하면 표준화한 부분합은 $\Phi$로 분포수렴한다. 그런데 부분합 자체가 수렴하므로 그것을 표준편차로 나눈 것은 $0$으로 가고, 남는 것은 실수열뿐이다. 실수열은 $\Phi$로 분포수렴할 수 없다.
:::

:::hint
급수가 수렴하면 항은 $0$으로 간다. 둘째 보렐–칸텔리 보조정리로 (가)를 얻고, $X_n$과 $Y_n^{(c)}$가 유한 개의 $n$에서만 다르다는 것을 쓰라.
:::

:::hint
(다)를 얻은 뒤에는 이미 아는 수렴 정리를 평균을 뺀 항에 쓰라. 수렴하는 두 급수의 차도 수렴한다.
:::

:::proof
"급수 항목"은 [[convergence-of-random-series|독립인 항의 급수의 수렴]]이다.

**(유계인 경우의 필요조건)** 먼저 다음을 보인다. $(Z_n)$이 독립인 확률변수열이고 모든 $n$에서 $|Z_n| \le C$이며 $(Z_n)$의 급수가 거의 확실히 수렴하면, $\sum_{n=1}^{\infty} \operatorname{Var}(Z_n) < \infty$이고 $n$번째 항이 $\mathbb{E}(Z_n)$인 급수는 수렴한다. 이것을 $(\dagger)$라 한다.

$R_n = Z_1 + \dots + Z_n$, $e_n = \mathbb{E}(R_n)$이라 하고, $s_n \ge 0$을 $s_n^2 = \operatorname{Var}(Z_1) + \dots + \operatorname{Var}(Z_n)$으로 정한다. $(s_n)$은 단조증가이다. $\sum_{n=1}^{\infty} \operatorname{Var}(Z_n) = \infty$라 하면 $(s_n)$은 $\infty$로 발산하므로 $s_{n_0} > 0$인 가장 작은 $n_0$이 있고, $n \ge n_0$이면 $s_n > 0$이다. 앞으로 $n \ge n_0$만 생각한다.

$n$번째 줄이 $Z_1, \dots, Z_n$인 삼각배열을 생각하자. $|\mathbb{E}(Z_k)| \le C$이므로 $|Z_k - \mathbb{E}(Z_k)| \le 2C$이다. $\varepsilon > 0$이면 $\varepsilon s_n > 2C$인 모든 $n$에서 사건 $\{|Z_k - \mathbb{E}(Z_k)| > \varepsilon s_n\}$이 공집합이므로, [[lindeberg-feller-theorem|린데베르그–펠러 정리]]의 (4)의 (i)의 식에서 $L_n(\varepsilon) = 0$이다. 따라서 표준화한 배열은 린데베르그 조건을 만족하고
$$
W_n = \frac{R_n - e_n}{s_n}
$$
은 $\Phi$로 분포수렴한다.

$(R_n(\omega))$가 수렴하는 $\omega$에서 이 수열은 유계이므로 $R_n(\omega)/s_n$은 $0$으로 수렴한다. 곧 $(R_n/s_n)$은 거의 확실히 $0$으로 수렴하고, [[probability-space|확률공간과 확률변수]]의 (4)의 (i)에 의해 $0$으로 확률수렴한다. $a_n = -e_n/s_n$을 상수 확률변수로 보면 $W_n - a_n = R_n/s_n$이므로, [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]의 (6)의 (i)에 의해 $(a_n)$도 $\Phi$로 분포수렴한다. 그런데 상수 $a_n$의 분포함수의 $0$에서의 값은 $0$이거나 $1$이고, $\Phi$는 $0$에서 연속이며 $\Phi(0) = 1/2$이므로([[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)) 이 값들은 $\Phi(0)$으로 수렴할 수 없다. 모순이므로 $\sum_{n=1}^{\infty} \operatorname{Var}(Z_n) < \infty$이다.

이제 급수 항목의 (3)에 의해 $n$번째 항이 $Z_n - \mathbb{E}(Z_n)$인 급수는 거의 확실히 수렴한다. 이 급수와 $(Z_n)$의 급수가 모두 수렴하는 사건은 확률이 $1$이어서 공집합이 아니다. 그 원소 $\omega$ 하나에서 두 급수의 차를 보면 $n$번째 항이 $\mathbb{E}(Z_n)$인 급수가 수렴한다.

**(1)** (a)이면 (b)이다. $c > 0$이라 하고 $A_n = \{|X_n| > c\}$라 하자. $A_n \in \sigma(X_n)$이므로 $(A_n)$은 독립인 사건열이고, 따라서 쌍마다 독립이다. 급수가 수렴하는 $\omega$에서는 $(X_n(\omega))$가 $0$으로 수렴하므로 $\omega \in A_n$인 $n$은 유한 개이다. 그러므로 $P(\limsup_{n \to \infty} A_n) = 0$이고, [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]의 (4)에 의해 (가)가 성립한다.

$Y_n^{(c)}$는 $\sigma(X_n)$-가측이므로 $(Y_n^{(c)})$는 독립이다([[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)). 거의 모든 $\omega$에서 $Y_n^{(c)}(\omega) \ne X_n(\omega)$인 $n$은 유한 개이므로 $(Y_n^{(c)})$의 급수도 거의 확실히 수렴한다. $|Y_n^{(c)}| \le c$이므로 $(\dagger)$에 의해 (나)와 (다)가 성립한다.

(b)이면 (c)인 것은 분명하고, (c)이면 (a)인 것은 급수 항목의 (4)이다.

(a)이면 [[probability-space|확률공간과 확률변수]]의 (3)에 의해 $(S_n)$은 어떤 확률변수로 거의 확실히 수렴하고, 그 (4)의 (i)에 의해 확률수렴하므로 (d)이다. (d)이면 급수 항목의 (5)에 의해 (a)이다.

**(2)** 급수가 수렴하는 $\omega$ 전체의 확률은 [[kolmogorov-zero-one-law|콜모고로프의 0–1 법칙]]의 (3)에 의해 $0$이거나 $1$이다. 어떤 $c$에서 세 조건 가운데 하나가 성립하지 않으면 (1)의 (b)가 성립하지 않으므로 (a)도 성립하지 않고, 따라서 그 확률은 $0$이다.

**(3)** $c = C$라 하자. 모든 $n$에서 $P(|X_n| > C) = 0$이므로 (가)는 성립하고, 거의 확실히 $Y_n^{(C)} = X_n$이므로 둘의 기댓값과 분산이 같다. 따라서 $C$에서 세 급수의 조건은 주어진 두 조건과 같은 말이고, (1)을 쓰면 된다. 마지막 문장에서는 기댓값의 급수의 항이 모두 $0$이다.
:::

## 예시와 반례

:::example[부호가 무작위인 급수]
$(\xi_n)$이 독립이고 $P(\xi_n = 1) = P(\xi_n = -1) = 1/2$인 열로 주어졌다고 하고, $(a_n)$을 실수열이라 합시다. $n$번째 항이 $a_n\xi_n$인 급수는 $\sum_{n=1}^{\infty} a_n^2 < \infty$이면 거의 확실히 수렴하고, 그 합이 $\infty$이면 거의 확실히 발산합니다. $(a_n)$이 유계이면 $\mathbb{E}(a_n\xi_n) = 0$이고 $\operatorname{Var}(a_n\xi_n) = a_n^2$이므로 (2)와 (3)입니다. $(a_n)$이 유계가 아니면 $\sum_{n=1}^{\infty} a_n^2 = \infty$이고, 거의 확실히 $|a_n\xi_n| = |a_n|$이 모든 $n$에서 성립하고 이 수열이 $0$으로 가지 않으므로 거의 확실히 발산합니다. 그래서 $a_n = n^{-3/4}$이면 수렴하고 $a_n = n^{-1/2}$이면 발산합니다.
:::

:::example[항이 $0$ 이상이면 조건은 하나로 줄어든다]
모든 $n$에서 $X_n \ge 0$이라 하고 $c = 1$로 둡시다. $0 \le Y_n^{(1)} \le 1$이므로 $\operatorname{Var}(Y_n^{(1)}) \le \mathbb{E}((Y_n^{(1)})^2) \le \mathbb{E}(Y_n^{(1)})$이고, (나)가 성립하면 (다)도 성립합니다. 또
$$
\begin{aligned}
&\mathbb{E}(\min\{X_n, 1\}) \\
&\quad = \mathbb{E}(Y_n^{(1)}) + P(X_n > 1)
\end{aligned}
$$
입니다. 따라서 급수가 거의 확실히 수렴하는 것은 정확히 $\sum_{n=1}^{\infty} \mathbb{E}(\min\{X_n, 1\}) < \infty$일 때입니다.
:::

:::counterexample[세 조건 가운데 둘만 성립하는 열]
$c = 1$에서 봅시다. 세 열의 급수는 모두 거의 확실히 발산합니다.

- $X_n$이 상수 $2$이면 $Y_n^{(1)} = 0$이므로 (나)와 (다)는 성립하고 (가)만 성립하지 않습니다.
- $X_n$이 상수 $1/n$이면 (가)와 (다)는 성립하고 (나)만 성립하지 않습니다.
- 위의 $(\xi_n)$으로 $X_n = \xi_n/\sqrt{n}$이라 하면 (가)와 (나)는 성립하고 (다)만 성립하지 않습니다.

어느 조건도 나머지 둘에서 나오지 않습니다.
:::

:::counterexample[독립이 아니면 분산의 합이 무한이어도 수렴할 수 있다]
$P(\xi = 1) = P(\xi = -1) = 1/2$인 확률변수 $\xi$ 하나로 $X_n = (-1)^n\xi/\sqrt{n}$이라 합시다. 거의 확실히 $|X_n| \le 1$이고, $\mathbb{E}(X_n) = 0$이며 $\operatorname{Var}(X_n) = 1/n$의 합은 $\infty$입니다. 그러나 부호가 번갈아 바뀌고 크기가 $0$으로 줄어드는 실수의 급수에 $\xi$의 값을 곱한 것이므로 모든 점에서 수렴합니다. (3)에서 독립을 뺄 수 없습니다.
:::

## 확인 질문

:::check[조건 (나) 하나만 보면 $c$를 어떻게 잡는지에 따라 성립 여부가 달라질 수 있는가?]
달라질 수 있습니다. $X_n$이 상수 $2$이면 $c = 1$에서는 $Y_n^{(1)} = 0$이어서 (나)가 성립하지만, $c = 2$에서는 $Y_n^{(2)} = 2$이어서 성립하지 않습니다. (1)은 세 조건을 한꺼번에 볼 때 $c$에 관계없다는 말입니다.
:::

:::check[급수가 거의 확실히 수렴하면 $n$번째 항이 $\mathbb{E}(X_n)$인 급수도 수렴하는가?]
그렇지 않을 수 있습니다. [[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (6)의 독립인 사건열 $(A_n)$에서는 $P(A_n) = 1/(n+1)^2$이고 $X_n = (n+1)^2\chi_{A_n}$은 점마다 유한 개의 $n$에서만 $0$이 아니므로 급수가 모든 점에서 수렴합니다. 그러나 $\mathbb{E}(X_n) = 1$입니다. (나)가 말하는 것은 잘라 낸 항의 기댓값입니다.
:::
