---
title: 독립인 항의 급수의 수렴
title_en: "Convergence of Series of Independent Random Variables"
aliases: ["콜모고로프의 최대 부등식", "에테마디의 최대 부등식", "독립인 확률변수의 급수", "Kolmogorov maximal inequality", "Etemadi inequality", "convergence of random series"]
kind: theorem
field: probability
msc: ["60G50", "60F15", "60E15"]
level: grad
summary: "독립인 확률변수의 부분합이 도중에 크게 벗어날 확률을 마지막 합의 분산으로 어림하고, 분산의 합이 유한하면 기댓값을 뺀 급수가 거의 확실히 수렴한다는 것을 증명한다. 분산을 가정하지 않는 최대 부등식으로 확률수렴에서 거의 확실한 수렴을 끌어내고, 잘라 낸 항으로 수렴을 판정하는 충분조건을 얻는다."
requires: [probability-space, independence-of-sigma-algebras, lp-seminorm-on-a-probability-space, series-and-partial-sums, sum-of-a-series, series-in-extended-nonnegative-reals, indicator-function, discrete-probability-space, cauchy-iff-convergent, expectation-of-independent-products, properties-of-measures, fatou-lemma-for-integrals, markov-inequality-and-null-integral, borel-cantelli-lemma, operations-on-countable-sets, finite-sum-of-reals, measure, cauchy-sequence, limit-of-sequence]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 3절 Proposition 3.3 (p.106), 4장 8절 Theorem 8.10, Theorem 8.11 (p.122), Theorem 8.14 (p.123)"
    checked: original
    note: "Proposition 3.3 은 마팅게일의 최대 부등식이고 Theorem 8.11 의 (i)은 기댓값이 0 인 독립인 항의 급수의 수렴이다. 출처는 L² 에서 유계인 마팅게일의 수렴으로 (i)을 얻는다. 이 항목의 (1)과 (3)은 마팅게일을 쓰지 않고, 처음 벗어난 번호로 나누어 최대 부등식을 직접 증명한다. Theorem 8.11 의 (ii)와 Theorem 8.14 의 필요조건 쪽은 이 항목에서 다루지 않는다. (4)는 Theorem 8.14 의 충분조건 쪽이며, 항을 자른 뒤 첫째 보렐–칸텔리 보조정리를 쓰는 길도 같다. (2), (5), (6)은 이 항목에서 직접 증명한다. 부호가 무작위인 ξₙ/n 의 급수를 묻는 확인 질문은 Example 8.12 (p.122)에서 계수가 1/n 인 경우이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "6.7절 Theorem 6.7.4 (p.94–95), Theorem 6.7.5 (p.95–96)"
    checked: original
    note: "출처의 Doob-Kolmogorov inequality 는 마팅게일에 대한 것이고, 처음으로 ε 이상이 되는 번호로 공간을 나누어 교차항이 0 이라는 것을 쓴다. 이 항목의 (1)의 (i)은 같은 나누기를 독립인 항의 합에서 하며, 교차항은 독립으로 없앤다. Theorem 6.7.5 는 제곱의 기댓값이 유계인 마팅게일이 거의 확실히, 또 L² 수렴한다는 정리이고, 코시 수열이 아닌 점의 확률을 최대 부등식으로 어림한다. (3)의 첫 주장을 평균을 뺀 부분합의 마팅게일에서 얻는 길이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 사건, 확률변수, 기댓값 $\mathbb{E}$, 분산과 두 가지 수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. Lᵖ 수렴은 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이다. 급수의 수렴과 합은 [[series-and-partial-sums|급수와 부분합]], [[sum-of-a-series|급수의 합의 기호]]의 것이고, 항이 $0$ 이상이면 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 뜻으로도 읽는다. 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. 아래에서 $(X_n)$은 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 독립인 확률변수열이고 $S_0 = 0$, $S_n = X_1 + \dots + X_n$이다. 모든 $X_n$의 분산이 있으면 $T_n = S_n - \mathbb{E}(S_n)$, $T_0 = 0$으로 둔다.

다음이 성립한다. $n$은 자연수이고 $\lambda$는 양의 실수이다.

1. (콜모고로프의 최대 부등식) 모든 $X_i$의 분산이 있다고 하자.
   - (i) $\lambda^2\,P\bigl(\max_{1 \le k \le n} |T_k| \ge \lambda\bigr) \le \operatorname{Var}(S_n) = \sum_{i=1}^{n} \operatorname{Var}(X_i)$이다.
   - (ii) $m$이 $0$ 이상인 정수이면 $[0, \infty]$에서
     $$
     \begin{aligned}
     &\lambda^2\,P\bigl(\text{어떤 } k \in \mathbb{N} \text{에서 } \\
     &\qquad |T_{m+k} - T_m| > \lambda\bigr) \\
     &\quad \le \sum_{i=m+1}^{\infty} \operatorname{Var}(X_i)
     \end{aligned}
     $$
     이다.
2. (에테마디의 최대 부등식) 기댓값이나 분산을 가정하지 않아도
   $$
   \begin{aligned}
   &P\Bigl(\max_{1 \le k \le n} |S_k| \ge 3\lambda\Bigr) \\
   &\quad \le 3\max_{1 \le k \le n} P(|S_k| \ge \lambda)
   \end{aligned}
   $$
   이다.
3. (분산의 합) 모든 $X_n$의 분산이 있고 $\sum_{n=1}^{\infty} \operatorname{Var}(X_n) < \infty$이면, $n$번째 항이 $X_n - \mathbb{E}(X_n)$인 급수는 거의 확실히 수렴한다. 수렴하지 않는 점에서 값을 $0$으로 둔 그 합을 $Y$라 하면 $Y$는 분산이 있는 확률변수이고 $(T_n)$은 $Y$로 L² 수렴하며
   $$
   \begin{aligned}
   &\mathbb{E}(Y) = 0, \\
   &\operatorname{Var}(Y) = \sum_{n=1}^{\infty} \operatorname{Var}(X_n)
   \end{aligned}
   $$
   이다. 이에 더해 $n$번째 항이 $\mathbb{E}(X_n)$인 급수가 수렴하면 $(X_n)$의 급수도 거의 확실히 수렴한다.
4. (잘라 낸 항으로 판정하기) $c$가 양의 실수이고 $Y_n = X_n\chi_{\{|X_n| \le c\}}$라 하자. 다음 셋이 성립하면 $(X_n)$의 급수는 거의 확실히 수렴한다. $X_n$의 기댓값이나 분산은 가정하지 않는다.
   - (i) $\sum_{n=1}^{\infty} P(|X_n| > c) < \infty$이다.
   - (ii) $n$번째 항이 $\mathbb{E}(Y_n)$인 급수가 수렴한다.
   - (iii) $\sum_{n=1}^{\infty} \operatorname{Var}(Y_n) < \infty$이다.
5. (확률수렴이면 거의 확실히 수렴한다) $(S_n)$이 어떤 확률변수 $S$로 확률수렴하면 $(S_n)$은 $S$로 거의 확실히 수렴한다. 기댓값이나 분산은 가정하지 않는다.
6. (가산 집합 위의 독립인 사건열) $\mathbb{N}$의 유한 부분집합 전체를 $\Omega_0$이라 하고, $F = \{n_1, \dots, n_r\}$($n_1 < \dots < n_r$)에서 $u_n = 1/(n(n+2))$으로
   $$
   m(F) = \frac{1}{2}\,u_{n_1} \cdots u_{n_r}
   $$
   이라 하자. $F = \emptyset$이면 $m(F) = 1/2$이다. 그러면 $(\Omega_0, m)$은 [[discrete-probability-space|이산 확률공간]]이다. 그 위에서 $A_n = \{F \in \Omega_0 : n \in F\}$으로 두면 $(A_n)$은 독립인 사건열이고 $P(A_n) = 1/(n+1)^2$이다. 실수 $a_n$을 어떻게 잡아도 $n$번째 항이 $a_n\chi_{A_n}$인 열은 독립인 확률변수열이고, $F \in \Omega_0$마다 $a_n\chi_{A_n}(F) \ne 0$인 $n$은 유한 개이다.
:::

:::english
Let $(X_n)$ be an independent sequence of random variables on a probability space $(\Omega, \mathcal{F}, P)$, and put $S_0 = 0$, $S_n = X_1 + \dots + X_n$. When every $X_n$ has a variance, put $T_n = S_n - \mathbb{E}(S_n)$ and $T_0 = 0$. Let $\lambda > 0$.

1. (Kolmogorov's maximal inequality) Suppose every $X_i$ has a variance. Then $\lambda^2 P(\max_{1 \le k \le n} |T_k| \ge \lambda) \le \operatorname{Var}(S_n) = \sum_{i=1}^{n} \operatorname{Var}(X_i)$. For every integer $m \ge 0$, $\lambda^2 P(|T_{m+k} - T_m| > \lambda \text{ for some } k \in \mathbb{N}) \le \sum_{i=m+1}^{\infty} \operatorname{Var}(X_i)$ in $[0, \infty]$.
2. (Etemadi's maximal inequality) With no assumption on means or variances, $P(\max_{1 \le k \le n} |S_k| \ge 3\lambda) \le 3 \max_{1 \le k \le n} P(|S_k| \ge \lambda)$.
3. If every $X_n$ has a variance and $\sum \operatorname{Var}(X_n) < \infty$, then $\sum (X_n - \mathbb{E}(X_n))$ converges almost surely. Its sum $Y$, set to $0$ where the series diverges, has a variance, $T_n \to Y$ in $L^2$, $\mathbb{E}(Y) = 0$ and $\operatorname{Var}(Y) = \sum \operatorname{Var}(X_n)$. If moreover $\sum \mathbb{E}(X_n)$ converges, then $\sum X_n$ converges almost surely.
4. Let $c > 0$ and $Y_n = X_n\chi_{\{|X_n| \le c\}}$. If $\sum P(|X_n| > c) < \infty$, $\sum \mathbb{E}(Y_n)$ converges and $\sum \operatorname{Var}(Y_n) < \infty$, then $\sum X_n$ converges almost surely.
5. If $(S_n)$ converges in probability to a random variable $S$, then it converges to $S$ almost surely.
6. Let $\Omega_0$ be the set of finite subsets of $\mathbb{N}$, let $u_n = 1/(n(n+2))$, and let $m(F)$ be $1/2$ times the product of the $u_n$ with $n \in F$. Then $(\Omega_0, m)$ is a discrete probability space, the events $A_n = \{F : n \in F\}$ are independent, and $P(A_n) = 1/(n+1)^2$. For any reals $a_n$ the random variables $a_n\chi_{A_n}$ are independent, and for each $F$ only finitely many of them are nonzero.
:::

## 직관

길을 따라 걷는 사람이 한 걸음마다 앞이나 뒤로 조금씩 움직입니다. 걸음이 서로 독립이고 평균이 $0$이면, $n$걸음 뒤의 자리가 얼마나 흩어지는지는 분산의 합이 말해 줍니다. 그런데 급수가 수렴하는지 보려면 마지막 자리만이 아니라 도중에 얼마나 멀리 갔는지를 알아야 합니다. 콜모고로프의 최대 부등식은 도중의 가장 먼 거리도 마지막 자리의 분산으로 똑같이 어림된다고 말합니다. 한번 멀리 간 사람이 그 뒤의 걸음으로 출발점에 되돌아오려고 애쓰지는 않기 때문입니다. 뒤의 걸음은 앞의 일을 모르고, 평균으로 보면 그 자리에 머뭅니다.

분산의 합이 유한하면 남은 분산의 합이 $0$으로 줄어듭니다. 그러면 먼 뒤에서 부분합이 정해진 크기만큼 움직일 확률도 $0$으로 줄고, 부분합은 거의 확실히 한 수로 모입니다.

분산이 없는 항에도 같은 생각이 통합니다. 부분합이 도중에 멀리 갔는데 마지막 자리가 가깝다면 남은 걸음의 합이 커야 합니다. 이 생각을 적은 것이 에테마디의 최대 부등식입니다. 독립인 항의 합에서는 이것 때문에 확률수렴과 거의 확실한 수렴이 같은 말이 됩니다. 독립이 아닌 열에서는 [[probability-space|확률수렴하는 열]]에서 부분수열만 거의 확실히 수렴한다고 말할 수 있었습니다.

## 증명

:::idea
부분합이 처음으로 크게 벗어난 번호 $k$로 사건을 나눈다. 번호가 $k$라는 것은 $X_1, \dots, X_k$만으로 정해지므로 남은 합과 독립이다. (1)은 이 독립으로 교차항을 없애고, (2)는 남은 합이 클 확률을 곱해 어림한다. 급수의 수렴은 부분합이 코시 수열이라는 것이고, 코시 수열이 아닌 점은 먼 뒤에서도 크게 움직이는 점이다.
:::

:::hint
$A_k$를 $|T_k| \ge \lambda$이고 $i < k$에서 $|T_i| < \lambda$인 사건이라 하고 $\mathbb{E}(T_n^2;\,A_k)$를 아래에서 어림하라. $T_n = T_k + (T_n - T_k)$이다.
:::

:::hint
(2)에서 $|S_k| \ge 3\lambda$이고 $|S_n| < \lambda$이면 $|S_n - S_k| > 2\lambda$이다.
:::

:::hint
(6)에서 $I \subseteq F \subseteq \{1, \dots, M\}$인 $F$만 더한 값을 $M$에 대한 귀납법으로 구하라.
:::

:::proof
**(가) 묶기.** $1 \le k < n$이라 하자. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (5)와 (1)에 의해 $\mathcal{G} = \sigma(X_1, \dots, X_k)$와 $\mathcal{H} = \sigma(X_{k+1}, \dots, X_n)$은 독립이다. $S_1, \dots, S_k$는 그 항목의 (6)의 (ii)에 의해 $\mathcal{G}$-가측이고, 같은 까닭으로 $S_n - S_k$는 $\mathcal{H}$-가측이다. 상수를 빼도 그러므로 분산이 있을 때 $T_1, \dots, T_k$는 $\mathcal{G}$-가측, $T_n - T_k$는 $\mathcal{H}$-가측이다.

**(나) 거의 확실한 수렴의 판정.** $(Z_n)$이 확률변수열이고 $Z_0 = 0$이라 하자. 자연수 $j$와 정수 $m \ge 0$에 대하여 $E_{m,j}$를 어떤 자연수 $k$에서 $|Z_{m+k} - Z_m| > 1/j$인 사건이라 하자. 모든 $j$에서 $\inf\{P(E_{m,j}) : m \ge 0\} = 0$이면 $(Z_n)$은 거의 확실히 수렴한다. 실제로 실수열 $(Z_n(\omega))$가 수렴하지 않으면 [[cauchy-iff-convergent|코시 수열]]이 아니므로, 어떤 $\varepsilon > 0$이 있어 모든 $m$에서 $|Z_n(\omega) - Z_k(\omega)| \ge \varepsilon$인 $n, k > m$이 있다. 그러면 $|Z_n(\omega) - Z_m(\omega)|$와 $|Z_k(\omega) - Z_m(\omega)|$ 가운데 하나는 $\varepsilon/2$ 이상이다. $1/j < \varepsilon/2$인 $j$를 잡으면 $\omega$는 모든 $E_{m,j}$에 든다. 곧 수렴하지 않는 점의 집합은 사건 $\bigcup_{j=1}^{\infty} \bigcap_{m=0}^{\infty} E_{m,j}$에 포함되고, 안쪽의 교집합은 확률이 $0$이다.

**(1)** (i) 분산의 등식은 [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (4)의 (ii)이다. $1 \le k \le n$에서 $A_k$를 $|T_k| \ge \lambda$이고 $1 \le i < k$인 모든 $i$에서 $|T_i| < \lambda$인 사건이라 하자. $A_1, \dots, A_n$은 서로 겹치지 않고 그 합집합은 $\{\max_{1 \le k \le n} |T_k| \ge \lambda\}$이다. $k < n$이면
$$
\begin{aligned}
T_n^2 &= T_k^2 + 2T_k(T_n - T_k) \\
&\quad + (T_n - T_k)^2 \\
&\ge T_k^2 + 2T_k(T_n - T_k)
\end{aligned}
$$
이다. (가)에서 $T_k\chi_{A_k}$는 $\mathcal{G}$-가측, $T_n - T_k$는 $\mathcal{H}$-가측이고 둘 다 적분가능하며 $\mathbb{E}(T_n - T_k) = 0$이므로, [[expectation-of-independent-products|독립과 곱의 기댓값]]의 (2)에 의해 $\mathbb{E}\bigl(T_k\chi_{A_k}(T_n - T_k)\bigr) = 0$이다. 따라서
$$
\mathbb{E}(T_n^2;\,A_k) \ge \mathbb{E}(T_k^2;\,A_k) \ge \lambda^2\,P(A_k)
$$
이고, $k = n$이면 이 부등식은 바로 성립한다. $k$에 대하여 더하면 $\operatorname{Var}(S_n) = \mathbb{E}(T_n^2) \ge \lambda^2\,P\bigl(\bigcup_{k=1}^{n} A_k\bigr)$이다.

(ii) 자연수 $K$에서 $B_K$를 $\max_{1 \le k \le K} |T_{m+k} - T_m| > \lambda$인 사건이라 하자. $X_{m+1}, \dots, X_{m+K}$에 (i)을 쓰면 $\lambda^2\,P(B_K) \le \sum_{i=m+1}^{m+K} \operatorname{Var}(X_i)$이고, 이것은 (ii)의 오른쪽 이하이다. $(B_K)$는 증가하고 그 합집합이 (ii)의 사건이므로 [[properties-of-measures|측도의 연속성]]의 (1)의 (i)에 의해 부등식이 나온다.

**(2)** $M = \max_{1 \le k \le n} P(|S_k| \ge \lambda)$라 하자. $A_k$를 $|S_k| \ge 3\lambda$이고 $1 \le i < k$인 모든 $i$에서 $|S_i| < 3\lambda$인 사건이라 하면 $A_1, \dots, A_n$은 서로 겹치지 않고 그 합집합 $A$는 왼쪽의 사건이다. 그러므로
$$
\begin{aligned}
P(A) &\le P(|S_n| \ge \lambda) \\
&\quad + \sum_{k=1}^{n} P\bigl(A_k \cap \{|S_n| < \lambda\}\bigr)
\end{aligned}
$$
이다. $k = n$인 항은 $0$이다. $k < n$이면 $A_k \cap \{|S_n| < \lambda\}$에서 $|S_n - S_k| > 2\lambda$이므로 (가)의 독립에 의해 그 확률은 $P(A_k)\,P(|S_n - S_k| > 2\lambda)$ 이하이다. $|S_n - S_k| > 2\lambda$이면 $|S_n| > \lambda$이거나 $|S_k| > \lambda$이므로 둘째 인수는 $2M$ 이하이다. 따라서
$$
P(A) \le M + 2M\sum_{k=1}^{n} P(A_k) \le 3M
$$
이다.

**(3)** $V_m = \sum_{i=m+1}^{\infty} \operatorname{Var}(X_i)$로 두면 $(V_m)$은 $0$으로 수렴한다. (1)의 (ii)에 의해 $Z_n = T_n$일 때 $P(E_{m,j}) \le j^2V_m$이므로 (나)에 의해 $(T_n)$은 거의 확실히 수렴한다. [[probability-space|확률공간과 확률변수]]의 (3)에 의해 $Y$는 확률변수이고 $(T_n)$은 $Y$로 거의 확실히 수렴한다.

정수 $m \ge 0$을 정하자. 측도가 $0$인 집합 밖에서 $(Y - T_m)^2$은 $n$번째 항이 $(T_n - T_m)^2$인 열의 극한이므로, [[fatou-lemma-for-integrals|적분의 파투 보조정리]]의 (1)과 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (4)에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl((Y - T_m)^2\bigr) \\
&\quad \le \liminf_{n \to \infty} \mathbb{E}\bigl((T_n - T_m)^2\bigr) \\
&\quad = V_m
\end{aligned}
$$
이다. 마지막 등호에는 $n > m$일 때 $\mathbb{E}\bigl((T_n - T_m)^2\bigr) = \sum_{i=m+1}^{n} \operatorname{Var}(X_i)$라는 것을 썼다. $m = 0$이면 $\mathbb{E}(Y^2) < \infty$이고, $m$을 키우면 $(T_m)$이 $Y$로 L² 수렴한다. [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (4)의 (ii)에 의해 L¹ 수렴도 하므로 $\mathbb{E}(Y) = \lim_{n \to \infty} \mathbb{E}(T_n) = 0$이고, $\operatorname{Var}(Y) = \mathbb{E}(Y^2) = \lim_{n \to \infty} \mathbb{E}(T_n^2) = V_0$이다.

$\mathbb{E}(X_n)$의 급수가 수렴하면 $S_n = T_n + \sum_{i=1}^{n} \mathbb{E}(X_i)$는 $(T_n)$이 수렴하는 점마다 수렴한다.

**(4)** 모든 실수 $b$에서 $\{Y_n \le b\}$는 $X_n$의 값이 어떤 보렐 집합에 드는 사건이므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (i)에 의해 $\sigma(Y_n) \subseteq \sigma(X_n)$이고, $(Y_n)$은 독립이다. $|Y_n| \le c$이므로 분산이 있다. (ii)와 (iii)이 있으므로 (3)에 의해 $(Y_n)$의 급수는 거의 확실히 수렴한다. (i)과 [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)에 의해 거의 확실히 유한 개를 뺀 모든 $n$에서 $X_n = Y_n$이다. 두 급수는 유한 개의 항만 다르므로 $(X_n)$의 급수도 거의 확실히 수렴한다.

**(5)** $\lambda > 0$을 정하고 $\delta_n = P(|S_n - S| > \lambda/3)$이라 하면 $(\delta_n)$은 $0$으로 수렴한다. $|S_{m+k} - S_m| \ge \lambda$이면 $|S_{m+k} - S|$와 $|S_m - S|$ 가운데 하나는 $\lambda/2$ 이상이므로 $\lambda/3$보다 크다. $\eta > 0$이 주어지면 $m$을 크게 잡아 $m$ 이상인 모든 $n$에서 $\delta_n \le \eta$이게 할 수 있고, 그러면 모든 $k$에서 $P(|S_{m+k} - S_m| \ge \lambda) \le 2\eta$이다. $X_{m+1}, \dots, X_{m+K}$에 (2)를 쓰고 $K$를 키우면, (1)의 (ii)에서처럼
$$
\begin{aligned}
&P\bigl(\text{어떤 } k \in \mathbb{N} \text{에서 } \\
&\qquad |S_{m+k} - S_m| \ge 3\lambda\bigr) \le 6\eta
\end{aligned}
$$
이다. $\lambda = 1/(3j)$로 두면 $Z_n = S_n$에서 (나)의 가정이 성립하므로 $(S_n)$은 어떤 확률변수 $S'$으로 거의 확실히 수렴한다. 그러면 $S'$으로 확률수렴하므로 [[probability-space|확률공간과 확률변수]]의 (4)의 (iv)에 의해 거의 확실히 $S = S'$이다.

**(6)** $F \in \Omega_0$에 $F$의 원소 $n$마다의 $2^n$을 모두 더한 정수를 짝지으면 단사이다. $F \ne G$이면 둘 가운데 하나에만 드는 가장 작은 수를 $k$라 할 때 두 합의 차는 $2^k$이나 $-2^k$에 $2^{k+1}$의 배수를 더한 것이라 $0$이 아니기 때문이다. 그러므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에 의해 $\Omega_0$은 가산이다.

정수 $M \ge 0$과 $I \subseteq \{1, \dots, M\}$에 대하여 $I \subseteq F \subseteq \{1, \dots, M\}$인 모든 $F$에서 $m(F)$를 더한 것을 $s_M(I)$라 하자. $w_n = 1/(n+1)^2$이라 하고, $i$가 $I$를 움직일 때의 $w_i$의 곱을 $w(I)$라 하면($w(\emptyset) = 1$)
$$
s_M(I) = \frac{M+1}{M+2}\,w(I)
$$
이다. $M$에 대한 귀납법으로 보인다. $M = 0$이면 $I = \emptyset$이고 두 쪽이 $1/2$이다. $M \ge 1$이라 하자. $M \in I$이면 더하는 $F$가 모두 $M$을 가지므로 $s_M(I) = u_Ms_{M-1}(I - \{M\})$이고,
$$
\begin{aligned}
u_M \cdot \frac{M}{M+1} &= \frac{1}{(M+1)(M+2)} \\
&= \frac{M+1}{M+2}\,w_M
\end{aligned}
$$
이다. $M \notin I$이면 $F$가 $M$을 갖는지로 나누어 $s_M(I) = (1 + u_M)s_{M-1}(I)$이고,
$$
\begin{aligned}
&(1 + u_M)\frac{M}{M+1} \\
&\quad = \frac{(M+1)^2}{M(M+2)} \cdot \frac{M}{M+1} \\
&\quad = \frac{M+1}{M+2}
\end{aligned}
$$
이다. 두 경우 모두 $M$에서의 등식이 나온다.

$\mathbb{N}$의 유한 부분집합 $I$를 정하자. $I$를 포함하는 $F$의 유한 개의 모임은 어떤 $M$에서 모두 $\{1, \dots, M\}$의 부분집합이므로, $I \subseteq F$인 모든 $F$에서 $m(F)$를 더한 합은 $s_M(I)$들의 상한 $w(I)$이다. $I = \emptyset$이면 전체의 합이 $1$이므로 $(\Omega_0, m)$은 이산 확률공간이고, $I = \{n\}$이면 $P(A_n) = w_n$이다. $I$가 공집합이 아니면 $i \in I$인 $A_i$들의 교집합의 확률이 $w(I)$, 곧 $P(A_i)$들의 곱이다. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (4)에 의해 $(A_n)$은 독립이다. $\{a_n\chi_{A_n} \le b\}$는 $\emptyset$, $A_n$, $\Omega_0 - A_n$, $\Omega_0$ 가운데 하나이므로 그 항목의 (1)에 의해 $(a_n\chi_{A_n})$도 독립이다. $a_n\chi_{A_n}(F) \ne 0$이면 $n \in F$이고 $F$는 유한집합이다.
:::

## 예시와 반례

:::example[동전 세 개에서 최대 부등식]
공정한 동전 세 개를 던지는 확률공간에서 $X_1, X_2, X_3$이 앞면이면 $1$, 뒷면이면 $-1$이라 합시다. 네 번째부터는 $X_n = 0$으로 둡니다. $\operatorname{Var}(S_3) = 3$이므로 (1)의 (i)에 $\lambda = 2$를 넣으면 $|S_1|, |S_2|, |S_3|$의 최댓값이 $2$ 이상일 확률이 $3/4$ 이하입니다. 실제로는 첫 두 동전이 같으면 $|S_2| = 2$이고, 다르면 $|S_1| = 1$, $S_2 = 0$, $|S_3| = 1$이므로 확률이 $1/2$입니다. 마지막 합만 보면 $|S_3| \ge 2$일 확률은 $1/4$입니다. 도중에 벗어났다가 돌아온 경우가 그만큼 더 있습니다.
:::

:::counterexample[독립이 아니면 최대 부등식이 틀릴 수 있다]
공정한 동전 하나를 던져 $X_1$이 앞면이면 $1$, 뒷면이면 $-1$이라 하고 $X_2 = -X_1$이라 합시다. $S_2 = 0$이므로 $\operatorname{Var}(S_2) = 0$인데 $|S_1| = 1$이므로 $|S_1|, |S_2|$의 최댓값이 $1$ 이상일 확률은 $1$입니다. 둘째 걸음이 첫째 걸음을 알고 되돌아왔습니다.
:::

:::counterexample[기댓값의 급수가 발산할 때]
$X_n$이 값이 $1/n$인 상수함수이면 $(X_n)$은 독립이고 분산이 모두 $0$입니다. 기댓값을 뺀 급수는 모든 항이 $0$이지만 $(X_n)$의 급수는 어느 점에서나 발산합니다. (3)의 마지막 문장에는 기댓값의 급수가 수렴한다는 가정이 필요합니다.
:::

:::example[분산의 합이 무한인데 수렴하는 급수]
(6)의 확률공간에서 $X_n = (n+1)\chi_{A_n}$이라 합시다. $\mathbb{E}(X_n^2) = 1$이고 $\mathbb{E}(X_n) = 1/(n+1)$이므로 $\operatorname{Var}(X_n) = 1 - 1/(n+1)^2 \ge 3/4$이고 분산의 합은 $\infty$입니다. 그래도 점 $F$마다 $0$이 아닌 항이 유한 개라서 $(X_n)$의 급수는 모든 점에서 수렴합니다. 이때 (3)은 쓸 수 없지만 (4)는 쓸 수 있습니다. $c = 1$로 자르면 $Y_n$은 모두 $0$이고 $P(|X_n| > 1) = 1/(n+1)^2$의 합이 유한합니다.
:::

## 확인 질문

:::check[$(\xi_n)$이 독립이고 모든 $n$에서 $P(\xi_n = 1) = P(\xi_n = -1) = 1/2$인 열이 주어졌다고 하자. $n$번째 항이 $\xi_n/n$인 급수는 수렴하는가?]
거의 확실히 수렴합니다. 기댓값이 $0$이고 분산이 $1/n^2$이므로 분산의 합이 유한하고 (3)을 쓸 수 있습니다. 부호를 모두 $1$로 바꾼 급수는 발산하므로, 수렴은 부호가 서로 지워 주는 데에서 나옵니다.
:::

:::check[(5)에서 독립을 빼면 증명의 어느 곳이 막히는가?]
(2)를 쓰는 곳입니다. (2)의 증명은 처음 벗어난 번호가 $k$라는 사건과 남은 합 $S_n - S_k$가 독립이라는 것을 썼습니다. 독립이 없으면 $|S_{m+k} - S_m|$이 클 확률이 $k$마다 작더라도, 그 가운데 하나가 클 확률은 작지 않을 수 있습니다.
:::
