---
title: 콜모고로프의 강법칙과 크로네커 보조정리
title_en: "Kolmogorov's Strong Law and Kronecker's Lemma"
aliases: ["크로네커 보조정리", "체사로 평균의 수렴", "가중 평균의 수렴", "분산 조건의 강법칙", "Kronecker's lemma", "Cesàro lemma", "Kolmogorov's strong law of large numbers"]
kind: theorem
field: probability
msc: ["60F15", "40A05", "60G50"]
level: grad
summary: "수렴하는 수열의 가중 평균이 같은 극한으로 간다는 것과, 급수의 수렴에서 평균의 수렴을 끌어내는 크로네커 보조정리를 증명한다. 이것을 독립인 항의 급수에 써서, 분산을 나누는 수의 제곱으로 나눈 합이 유한하면 기댓값을 뺀 합의 평균이 거의 확실히 0으로 간다는 강법칙을 얻는다."
requires: [probability-space, independence-of-sigma-algebras, series-and-partial-sums, series-in-extended-nonnegative-reals, real-power, telescoping-sum, summation-by-parts, convergence-of-random-series, p-series, alternating-series-test, finite-sum-of-reals, limit-of-sequence]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 8절 Lemma 8.15 (p.123), Lemma 8.16, Proposition 8.17 (p.124)"
    checked: original
    note: "Lemma 8.15 와 Lemma 8.16 이 (1), (2)이고 증명의 길도 같다. Proposition 8.17 은 기댓값이 0 이고 Var(wₙ)/n² 의 합이 유한한 열의 평균이 거의 확실히 0 으로 간다는 진술이며, 그 가정에는 독립이 적혀 있지 않고 증명은 크로네커 보조정리를 쓰라는 안내와 함께 연습문제로 남긴다. 이 항목의 (3)은 독립을 가정하고, n 대신 끝없이 커지는 단조증가인 양수 bₙ 으로 나눈다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 기댓값 $\mathbb{E}$, 분산, 거의 확실한 수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 급수의 수렴은 [[series-and-partial-sums|급수와 부분합]]의 것이고, 항이 $0$ 이상인 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다. 아래에서 $(b_n)$은 모든 항이 양수인 단조증가 수열이고 $1/b_n$은 $0$으로 수렴한다. $b_0 = 0$으로 둔다.

다음이 성립한다.

1. (가중 평균의 수렴) $(v_n)$이 실수 $v$로 수렴하는 수열이면, $n$번째 항이
   $$
   \frac{1}{b_n}\sum_{k=1}^{n} (b_k - b_{k-1})\,v_k
   $$
   인 수열은 $v$로 수렴한다. 특히 $b_n = n$이면 $n$번째 항이 $\frac{1}{n}\sum_{k=1}^{n} v_k$인 수열은 $v$로 수렴한다.
2. (크로네커 보조정리) $(x_n)$이 실수열이고 $n$번째 항이 $x_n/b_n$인 급수가 수렴하면, $n$번째 항이 $\frac{1}{b_n}\sum_{k=1}^{n} x_k$인 수열은 $0$으로 수렴한다.
3. (콜모고로프의 강법칙) $(X_n)$이 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 독립인 확률변수열이고 모든 $X_n$의 분산이 있으며
   $$
   \sum_{n=1}^{\infty} \frac{\operatorname{Var}(X_n)}{b_n^2} < \infty
   $$
   라 하자. $S_n = X_1 + \dots + X_n$으로 두면 $\bigl(S_n - \mathbb{E}(S_n)\bigr)/b_n$은 $0$으로 거의 확실히 수렴한다.
4. (분산이 고르게 막혀 있을 때) $(X_n)$이 독립인 확률변수열이고, 실수 $K$가 있어 모든 $n$에서 $X_n$의 분산이 있고 $\operatorname{Var}(X_n) \le K$라 하자. 그러면 모든 실수 $\delta > 0$에서
   $$
   \frac{S_n - \mathbb{E}(S_n)}{n^{1/2 + \delta}}
   $$
   은 $0$으로 거의 확실히 수렴한다. 특히 $\bigl(S_n - \mathbb{E}(S_n)\bigr)/n$은 $0$으로 거의 확실히 수렴한다.
:::

:::english
Let $(b_n)$ be a nondecreasing sequence of positive reals with $1/b_n \to 0$, and put $b_0 = 0$.

1. If $v_n \to v$, then $\frac{1}{b_n}\sum_{k=1}^{n} (b_k - b_{k-1}) v_k \to v$. In particular $\frac{1}{n}\sum_{k=1}^{n} v_k \to v$.
2. (Kronecker's lemma) If $\sum x_n/b_n$ converges, then $\frac{1}{b_n}\sum_{k=1}^{n} x_k \to 0$.
3. (Kolmogorov's strong law) Let $(X_n)$ be an independent sequence of random variables with variances such that $\sum \operatorname{Var}(X_n)/b_n^2 < \infty$, and let $S_n = X_1 + \dots + X_n$. Then $(S_n - \mathbb{E}(S_n))/b_n \to 0$ almost surely.
4. If $(X_n)$ is independent and $\operatorname{Var}(X_n) \le K$ for every $n$, then $(S_n - \mathbb{E}(S_n))/n^{1/2+\delta} \to 0$ almost surely for every $\delta > 0$; in particular $(S_n - \mathbb{E}(S_n))/n \to 0$ almost surely.
:::

## 직관

동전을 거듭 던질 때 앞면의 비율이 $1/2$로 간다는 것을 확률수렴으로 말하면, 정해진 시각마다 비율이 $1/2$에서 멀 확률이 작다는 뜻입니다. 강법칙은 더 많은 것을 말합니다. 던지기를 끝없이 이어 가는 한 번의 실험을 지켜볼 때, 그 실험의 비율이 거의 확실히 $1/2$로 모인다는 것입니다.

평균의 수렴을 급수의 수렴으로 바꾸는 것이 크로네커 보조정리입니다. 돈을 낼 때마다 그때의 총예산으로 나눈 비율만 적는다고 합시다. 적은 비율을 모두 더한 것이 한 수로 모이면, 뒤쪽의 지출은 그때의 예산에 비해 보잘것없습니다. 앞쪽의 지출은 정해진 액수인데 예산은 끝없이 커집니다. 그래서 지금까지 낸 돈의 합도 지금의 예산에 비하면 사라집니다.

독립인 확률변수에서 기댓값을 빼고 $b_n$으로 나눈 것의 급수는, 나눈 뒤의 분산의 합이 유한하면 거의 확실히 수렴합니다. 수렴하는 점마다 크로네커 보조정리를 쓰면 강법칙이 됩니다. 분산이 고르게 막혀 있을 때에는 $n$으로 나누지 않고 $\sqrt{n}$보다 조금 큰 수로 나누어도 충분합니다.

## 증명

:::idea
가중 평균에서 무게 $b_k - b_{k-1}$의 합은 $b_n$이다. 앞쪽 유한 개의 항은 $b_n$이 커지면 사라지고 뒤쪽 항은 모두 $v$에 가깝다. 크로네커 보조정리는 $x_k = (x_k/b_k)\,b_k$를 부분합으로 바꾸어 더해 얻은 가중 평균에 이것을 쓴 것이다.
:::

:::hint
(2)에서 $x_k/b_k$의 부분합을 $A_k$라 하고 $\sum_{k=1}^{n} x_k$를 $A_k$와 $b_k$로 적어라.
:::

:::hint
(3)에서 $X_n/b_n$의 분산은 $\operatorname{Var}(X_n)/b_n^2$이다.
:::

:::proof
**(1)** $b_0 = 0$이고 $(b_n)$이 단조증가이며 $b_1 > 0$이므로 $b_k - b_{k-1} \ge 0$이고, [[telescoping-sum|망원 합]]의 (1)에 의해 $\sum_{k=1}^{n} (b_k - b_{k-1}) = b_n$이다. $\varepsilon > 0$이라 하자. $N$보다 큰 모든 $k$에서 $|v_k - v| \le \varepsilon$인 자연수 $N$을 잡고 $C = \sum_{k=1}^{N} (b_k - b_{k-1})|v_k - v|$로 두면, $n > N$일 때
$$
\begin{aligned}
&\Bigl|\frac{1}{b_n}\sum_{k=1}^{n} (b_k - b_{k-1})v_k - v\Bigr| \\
&\quad \le \frac{1}{b_n}\sum_{k=1}^{n} (b_k - b_{k-1})|v_k - v| \\
&\quad \le \frac{C}{b_n} + \varepsilon
\end{aligned}
$$
이다. $1/b_n$이 $0$으로 수렴하므로 충분히 큰 $n$에서 이것은 $2\varepsilon$ 이하이다.

**(2)** $A_k = \sum_{i=1}^{k} x_i/b_i$, $A_0 = 0$이라 하고 $(A_k)$의 극한을 $A$라 하자. [[summation-by-parts|부분합으로 바꾸어 더하기]]의 (2)를 $x_k/b_k$와 $b_k$에 쓰면
$$
\begin{aligned}
\sum_{k=1}^{n} x_k &= A_nb_n - \sum_{k=1}^{n-1} A_k(b_{k+1} - b_k) \\
&= A_nb_n - \sum_{k=1}^{n} (b_k - b_{k-1})A_{k-1}
\end{aligned}
$$
이다. 둘째 줄에서는 번호를 하나 옮겼고, $k = 1$인 항은 $A_0 = 0$이라 $0$이다. $k$번째 항이 $A_{k-1}$인 수열도 $A$로 수렴하므로, $b_n$으로 나누면 (1)에 의해 오른쪽은 $A - A = 0$으로 수렴한다.

**(3)** $X_n/b_n$의 분산은 [[probability-space|확률공간과 확률변수]]의 (5)의 (iii)에 의해 $\operatorname{Var}(X_n)/b_n^2$이다. 모든 실수 $c$에서 $\{X_n/b_n \le c\} = \{X_n \le b_nc\}$이므로 $(X_n/b_n)$은 독립이다. [[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (3)에 의해 $n$번째 항이 $\bigl(X_n - \mathbb{E}(X_n)\bigr)/b_n$인 급수는 거의 확실히 수렴한다. 이 급수가 수렴하는 점마다 $x_n = X_n - \mathbb{E}(X_n)$의 값에 (2)를 쓰면 된다.

**(4)** $b_n = n^{1/2 + \delta}$로 두면 모든 $b_n$은 양수이고, [[p-series|p-급수]]의 (5)에 의해 $1/b_n$은 단조감소이며 $0$으로 수렴한다. 따라서 $(b_n)$은 단조증가이다. $b_n^2 = n^{1 + 2\delta}$이고 $1 + 2\delta > 1$이므로 [[p-series|p-급수]]의 (1)에 의해 $\sum_{n=1}^{\infty} K/b_n^2 < \infty$이다. (3)을 쓴다. 마지막 문장은 $\delta = 1/2$인 경우이다.
:::

## 예시와 반례

:::example[부호가 번갈아 바뀌며 커지는 수열의 평균]
$x_n = (-1)^n\sqrt{n}$은 유계가 아니지만 $x_n/n = (-1)^n/\sqrt{n}$의 급수는 [[alternating-series-test|교대급수 판정법]]의 (1)에 의해 수렴합니다. $b_n = n$으로 (2)를 쓰면 $\frac{1}{n}\sum_{k=1}^{n} (-1)^k\sqrt{k}$는 $0$으로 수렴합니다. $n = 4$에서 합은 $-1 + 1.414 - 1.732 + 2 = 0.682$이고 평균은 약 $0.17$입니다.
:::

:::example[크로네커 보조정리의 역은 성립하지 않는다]
$j \ge 1$이고 $2^j \le n < 2^{j+1}$이면 $x_n = 1/j$, $x_1 = 0$이라 합시다. $(x_n)$이 $0$으로 수렴하므로 (1)에 의해 처음 $n$개의 평균도 $0$으로 수렴합니다. 그러나 $2^j \le n < 2^{j+1}$인 $2^j$개의 $n$에서 $x_n/n > 1/(j\,2^{j+1})$이라 이 구간의 합은 $1/(2j)$보다 크고, $n$번째 항이 $x_n/n$인 급수는 발산합니다.
:::

:::counterexample[나누는 수가 단조증가가 아닐 때의 크로네커 보조정리]
$b_{2k-1} = k^2$, $b_{2k} = k$라 하고 홀수 $n$에서 $x_n = 1$, 짝수 $n$에서 $x_n = 0$이라 합시다. $b_n$은 양수이고 $1/b_n$은 $0$으로 수렴하며, $x_n/b_n$의 급수는 $1/k^2$을 더한 것이라 수렴합니다. 그런데 $\frac{1}{b_{2k}}\sum_{i=1}^{2k} x_i = k/k = 1$입니다.
:::

:::counterexample[모든 항이 같은 동전 하나일 때]
공정한 동전 하나를 던져 앞면이면 $1$, 뒷면이면 $-1$인 확률변수를 $X$라 하고 모든 $n$에서 $X_n = X$라 합시다. 분산이 모두 $1$이므로 $\operatorname{Var}(X_n)/n^2$의 합은 유한하지만, $S_n/n = X$는 모든 점에서 절댓값이 $1$입니다. (3)에서 독립을 빼면 결론이 틀립니다.
:::

:::counterexample[독립인데 분산의 합이 무한일 때]
[[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (6)의 확률공간에서 $X_n = (n+1)^2\chi_{A_n}$이라 합시다. $(X_n)$은 독립이고 $\mathbb{E}(X_n) = 1$이므로 $\mathbb{E}(S_n)/n = 1$입니다. 그러나 점마다 $0$이 아닌 항이 유한 개라서 $S_n/n$은 모든 점에서 $0$으로 수렴하고, $\bigl(S_n - \mathbb{E}(S_n)\bigr)/n$은 $-1$로 수렴합니다. $\operatorname{Var}(X_n) = (n+1)^2 - 1 = n(n+2)$이므로 $\operatorname{Var}(X_n)/n^2 > 1$이고 그 합은 $\infty$입니다.
:::

## 확인 질문

:::check[$(b_n)$이 모두 $1$이면 (2)는 왜 성립하지 않는가?]
$x_1 = 1$이고 나머지가 $0$이면 $x_n/b_n$의 급수는 수렴하지만 $\frac{1}{b_n}\sum_{k=1}^{n} x_k = 1$입니다. 앞쪽의 항이 사라지려면 $1/b_n$이 $0$으로 수렴해야 합니다.
:::

:::check[독립이고 $\operatorname{Var}(X_n) = n$인 열이 주어졌다고 하자. (3)에 $b_n = n$을 넣을 수 있는가? $b_n = n^2$은 어떤가?]
$b_n = n$이면 더할 항이 $n/n^2 = 1/n$이라 합이 $\infty$이므로 가정이 성립하지 않습니다. $b_n = n^2$이면 항이 $1/n^3$이라 합이 유한하고, $\bigl(S_n - \mathbb{E}(S_n)\bigr)/n^2$은 거의 확실히 $0$으로 수렴합니다.
:::
