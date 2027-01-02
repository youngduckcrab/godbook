---
title: 우도비 마팅게일
title_en: Likelihood Ratio Martingale
aliases: ["가능도비 마팅게일", "밀도의 마팅게일", "여과 위의 르베그 분해", "likelihood ratio process", "Lebesgue decomposition along a filtration"]
kind: theorem
field: probability
msc: ["60G42", "28A15", "60G30"]
level: grad
summary: "두 확률의 유한한 시각까지의 밀도가 마팅게일임을 보이고, 그 극한과 밀도가 유계가 아닌 사건이 전체 σ-대수에서의 르베그 분해를 준다는 것을 증명한다. 절대연속인지와 서로 특이한지를 이 극한으로 판정한다."
requires: [conditional-expectation-given-a-sigma-algebra, probability-space, independence-of-sigma-algebras, law-of-a-random-variable, generated-sigma-algebra, radon-nikodym-theorem, density-on-a-finite-subalgebra, pi-lambda-theorem, filtration-and-martingale, almost-sure-martingale-convergence, uniform-integrability, uniformly-integrable-martingales, optional-sampling-theorem, termwise-integration-of-nonnegative-series, dominated-convergence-theorem-for-integrals, operations-on-measurable-functions]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 3절 Remark 3.1 (p.86), Theorem 3.2, Remark 3.3 (p.87)"
    checked: original
    note: "절대연속, 서로 특이한 측도, 두 부분으로 나누는 정리의 출처이다. 출처의 증명은 힐베르트 공간의 표현 정리를 쓴다. 이 항목은 여과마다의 밀도가 주어진 확률 둘에서 같은 꼴의 분해를 마팅게일의 극한으로 얻는다. 증명은 두 확률의 평균에 대한 밀도가 유계인 마팅게일이라는 것을 쓴다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "1.7절 Theorem 1.7.1, Definition 1.7.2 (p.14), Definition 1.7.3 (p.15), 8.5절 Definition 8.5.1, Lemma 8.5.2 (p.136–137)"
    checked: original
    note: "밀도로 확률을 바꾸는 것과, 밀도의 조건부 기댓값으로 된 과정이 마팅게일이라는 것의 출처이다. 출처의 8.5절은 연속시간이고 마지막 시각의 밀도에서 출발한다. 이 항목은 이산 시각이고, 전체의 밀도가 있다는 것을 가정하지 않는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Laws/SequentialVarianceTest.lean, measure_varianceTestTime_ne_top_le (134행)"
    checked: original
    note: "분산이 다른 두 정규분포의 독립인 관측에서, 밀도의 비의 곱이 옛 분포 아래에서 평균 1 인 마팅게일이므로 그 곱이 1/α 에 이를 확률이 α 이하라고 한다. 우도비가 1000 을 넘을 확률을 묻는 확인 질문은 이 어림을 일반 우도비에서 쓴 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, $\mathbb{E}(X; A)$, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 여과와 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이고, 모든 $\mathcal{F}_n$의 합집합이 생성한 σ-대수 $\mathcal{F}_\infty$는 [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 것이다. 절대연속, 밀도, 르베그 분해는 [[radon-nikodym-theorem|라돈–니코딤 정리와 르베그 분해]]의 것이고, $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이다. 고르게 적분가능하다는 말은 [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 것이다. 사건의 유한열 $F$의 원자 $A_F(\omega)$와 $\sigma(F)$는 [[density-on-a-finite-subalgebra|유한 부분집합족에 대한 밀도와 에너지]]의 것이다.

아래에서 $P$와 $Q$는 가측공간 $(\Omega, \mathcal{F})$ 위의 확률이고, $\mathbb{E}$와 "거의 확실히"는 따로 적지 않으면 $P$에 대한 것이다. $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이고, $n$은 $0$ 이상인 정수이다.

**우도비.** 모든 $n$에서 $Z_n$이 $0$ 이상인 $\mathcal{F}_n$-가측 확률변수이고 모든 $A \in \mathcal{F}_n$에서
$$
Q(A) = \mathbb{E}(Z_n; A)
$$
이면, 곧 $Z_n$이 $\mathcal{F}_n$ 위에서 $P$에 대한 $Q$의 밀도이면, $(Z_n)_{n \ge 0}$을 $P$에 대한 $Q$의 **우도비 마팅게일**(likelihood ratio martingale)이라 한다. (1)–(4)에서 이런 열이 하나 주어져 있다고 하자. $(Z_n(\omega))$가 실수로 수렴하면 그 극한, 아니면 $0$을 값으로 하는 함수를 $Z_\infty$로 쓰고
$$
\begin{aligned}
N = \{&\omega \in \Omega : \\
&\{Z_n(\omega) : n \ge 0\} \text{이} \\
&\text{위로 유계가 아니다}\}
\end{aligned}
$$
로 둔다.

**서로 특이.** $\mathcal{G}$가 $\mathcal{F}$의 부분 σ-대수일 때, $P(S) = 0$이고 $Q(S) = 1$인 $S \in \mathcal{G}$가 있으면 $P$와 $Q$가 $\mathcal{G}$ 위에서 **서로 특이하다**(mutually singular)고 한다.

다음이 성립한다.

1. (마팅게일) $(Z_n)$은 $P$에 대한 마팅게일이고 $\mathbb{E}(Z_n) = 1$이다. $(Z_n)$은 $Z_\infty$로 거의 확실히 수렴하고 $\mathbb{E}(Z_\infty) \le 1$이다. $Z_\infty$는 $\mathcal{F}_\infty$-가측이고 $N \in \mathcal{F}_\infty$이며 $P(N) = 0$이다.
2. (극한이 주는 르베그 분해) 모든 $A \in \mathcal{F}_\infty$에서
   $$
   Q(A) = \mathbb{E}(Z_\infty; A) + Q(A \cap N)
   $$
   이다. 곧 $(Z_\infty, N)$은 $\mathcal{F}_\infty$ 위에서 $P$에 대한 $Q$의 르베그 분해이다. 또 $Q$의 확률 $1$로, $(Z_n(\omega))$는 양의 실수로 수렴하거나 $\infty$로 발산한다.
3. (절대연속인 경우) 다음은 서로 같은 말이다.
   - (a) $\mathcal{F}_\infty$ 위에서 $Q$는 $P$에 대하여 절대연속이다.
   - (b) $Q(N) = 0$이다.
   - (c) $\mathbb{E}(Z_\infty) = 1$이다.
   - (d) $(Z_n)$은 고르게 적분가능하다.
   - (e) 모든 $n$에서 $Z_n$은 $Z_\infty$의 $\mathcal{F}_n$-판이다.

   이때 $Z_\infty$는 $\mathcal{F}_\infty$ 위에서 $P$에 대한 $Q$의 밀도이고 $(Z_n)$은 $Z_\infty$로 L¹ 수렴한다.
4. (서로 특이한 경우) 다음은 서로 같은 말이다.
   - (a) $P$와 $Q$는 $\mathcal{F}_\infty$ 위에서 서로 특이하다.
   - (b) $Q(N) = 1$이다.
   - (c) 거의 확실히 $Z_\infty = 0$이다.
5. (사건의 열로 만든 우도비) $(C_k)_{k \ge 1}$이 사건의 열이고 $F_n = (C_1, \dots, C_n)$, $\mathcal{F}_n = \sigma(F_n)$이며, $P(A) = 0$인 $F_n$의 원자 $A$에서는 늘 $Q(A) = 0$이라 하자. $P(A_{F_n}(\omega)) > 0$이면
   $$
   Z_n(\omega) = \frac{Q(A_{F_n}(\omega))}{P(A_{F_n}(\omega))},
   $$
   $P(A_{F_n}(\omega)) = 0$이면 $Z_n(\omega) = 0$으로 정한 $(Z_n)$은 $P$에 대한 $Q$의 우도비 마팅게일이다. 특히 $\sigma(\{C_k : k \ge 1\})$ 위에서 $Q$가 $P$에 대하여 절대연속이면 이 비는 그 σ-대수 위의 밀도 하나로 거의 확실히, 그리고 L¹ 수렴한다.
:::

:::english
Let $P$, $Q$ be probabilities on $(\Omega, \mathcal{F})$ and $(\mathcal{F}_n)_{n \ge 0}$ a filtration; $\mathbb{E}$ and "almost surely" refer to $P$ unless stated otherwise. A sequence $(Z_n)_{n \ge 0}$ of nonnegative random variables, $Z_n$ being $\mathcal{F}_n$-measurable, with $Q(A) = \mathbb{E}(Z_n; A)$ for all $A \in \mathcal{F}_n$ is the **likelihood ratio martingale** of $Q$ with respect to $P$. In (1)–(4) such a sequence is given. Let $Z_\infty$ be its limit where that exists in the reals and $0$ elsewhere, and let $N$ be the set where $(Z_n)$ is not bounded above. $P$ and $Q$ are **mutually singular** on a sub-σ-algebra $\mathcal{G}$ if some $S \in \mathcal{G}$ has $P(S) = 0$ and $Q(S) = 1$.

1. $(Z_n)$ is a $P$-martingale with $\mathbb{E}(Z_n) = 1$; $Z_n \to Z_\infty$ almost surely, $\mathbb{E}(Z_\infty) \le 1$; $Z_\infty$ is $\mathcal{F}_\infty$-measurable, $N \in \mathcal{F}_\infty$ and $P(N) = 0$.
2. $Q(A) = \mathbb{E}(Z_\infty; A) + Q(A \cap N)$ for all $A \in \mathcal{F}_\infty$; that is, $(Z_\infty, N)$ is a Lebesgue decomposition of $Q$ with respect to $P$ on $\mathcal{F}_\infty$. With $Q$-probability $1$, $(Z_n)$ converges to a positive real number or diverges to $\infty$.
3. Equivalent: (a) $Q$ is absolutely continuous with respect to $P$ on $\mathcal{F}_\infty$; (b) $Q(N) = 0$; (c) $\mathbb{E}(Z_\infty) = 1$; (d) $(Z_n)$ is uniformly integrable; (e) each $Z_n$ is an $\mathcal{F}_n$-version of $Z_\infty$. In that case $Z_\infty$ is a density of $Q$ with respect to $P$ on $\mathcal{F}_\infty$ and $Z_n \to Z_\infty$ in L¹.
4. Equivalent: (a) $P$ and $Q$ are mutually singular on $\mathcal{F}_\infty$; (b) $Q(N) = 1$; (c) $Z_\infty = 0$ almost surely.
5. Let $(C_k)_{k \ge 1}$ be events, $F_n = (C_1, \dots, C_n)$, $\mathcal{F}_n = \sigma(F_n)$, and suppose $Q(A) = 0$ for every atom $A$ of $F_n$ with $P(A) = 0$. Then $Z_n(\omega) = Q(A_{F_n}(\omega))/P(A_{F_n}(\omega))$, read as $0$ when the denominator is $0$, defines a likelihood ratio martingale. In particular, if $Q$ is absolutely continuous with respect to $P$ on $\sigma(\{C_k : k \ge 1\})$, these ratios converge almost surely and in L¹ to a density on that σ-algebra.
:::

## 직관

동전이 공정한지($P$) 치우쳤는지($Q$) 모른 채 결과를 하나씩 본다고 합시다. $n$번까지 본 결과가 $Q$에서는 $P$에서보다 몇 배나 잘 일어나는지를 적은 수가 $Z_n$입니다. 통계에서는 이런 비를 [[neyman-pearson-lemma|우도비]]라 부릅니다. 세상이 정말 $P$를 따르면 이 배율은 공평한 도박의 밑천처럼 움직입니다. 한 번 더 보았을 때의 배율을 $P$로 평균하면 앞의 배율이 됩니다.

끝없이 보면 어떻게 될까요? $P$가 참이면 배율은 $0$ 이상인 마팅게일이므로 거의 확실히 유한한 값에 이릅니다. $Q$가 참이면 배율은 $0$이 아닌 값에 이르거나 한없이 커집니다. 한없이 커진다는 것은 $P$로는 도저히 설명할 수 없는 일이 일어났다는 뜻입니다. 그런 결과의 모임이 $N$이고, $P$는 여기에 확률을 주지 않습니다.

그래서 $Q$는 두 조각으로 나뉩니다. 극한 $Z_\infty$를 밀도로 갖는 조각과 $N$에 몰린 조각입니다. 뒤의 조각이 없으면 절대연속이고, 앞의 조각이 없으면 서로 특이합니다. 유한한 시각마다 밀도가 있어도 끝에 가서는 아무것도 남지 않을 수 있다는 것이 이 정리의 요점입니다.

증명에서는 두 확률을 반씩 섞은 $R$을 씁니다. $R$에 대한 밀도는 늘 $2$ 이하이므로 극한과 적분을 바꾸는 데 걸림이 없습니다.

## 증명

:::idea
$R = (P + Q)/2$로 두면 $R$에 대한 $Q$의 밀도는 $U_n = 2Z_n/(1 + Z_n)$이고 $2$보다 작다. 이 유계인 마팅게일의 극한 $U_\infty$가 $\mathcal{F}_\infty$ 위의 $Q$의 밀도이고, $2 - U_\infty$가 $P$의 밀도이다. $U_\infty < 2$인 곳과 $U_\infty = 2$인 곳을 나누어 $Z_n$의 말로 옮긴다.
:::

:::hint
$A \in \mathcal{F}_n$에서 $R(A)$를 $\mathbb{E}$로 적으라. $\mathcal{F}_n$ 위에서 $P$에 대한 $R$의 밀도를 알면 $R$에 대한 $Q$의 밀도도 안다.
:::

:::hint
$U_n$이 수렴하는 점에서 $Z_n = U_n/(2 - U_n)$이다. 극한이 $2$보다 작을 때와 $2$일 때 $Z_n$은 각각 어떻게 되는가?
:::

:::proof
$\mathcal{G}$가 $\mathcal{F}$의 부분 σ-대수이고 $g$가 $0$ 이상인 $\mathcal{G}$-가측 함수이면, $P$를 $\mathcal{G}$로 제한한 측도로 한 $g$의 적분은 $P$로 한 적분과 같다. [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (2)를 $(\Omega, \mathcal{F})$에서 $(\Omega, \mathcal{G})$로 가는 항등함수에 쓴 것이다. 그러므로 라돈–니코딤 정리와 르베그 분해의 사실을 가측공간 $(\Omega, \mathcal{F}_n)$과 $(\Omega, \mathcal{F}_\infty)$에서 그대로 쓸 수 있다.

**(1)** $\mathbb{E}(Z_n) = Q(\Omega) = 1$이므로 $Z_n$은 적분가능하다. $A \in \mathcal{F}_n$이면 $A \in \mathcal{F}_{n+1}$이기도 하므로 $\mathbb{E}(Z_{n+1}; A) = Q(A) = \mathbb{E}(Z_n; A)$이다. 그러므로 $(Z_n)$은 마팅게일이다. $0$ 이상이므로 마팅게일의 거의 확실한 수렴의 (2)와 (3)에 의해 $(Z_n)$은 $Z_\infty$로 거의 확실히 수렴하고, $Z_\infty$는 $\mathcal{F}_\infty$-가측이며 $\mathbb{E}(Z_\infty) \le \mathbb{E}(Z_0) = 1$이다. 모든 자연수 $k$에 대하여 $Z_n(\omega) > k$인 $n$이 있다는 것이 $\omega \in N$이라는 것이므로 $N \in \mathcal{F}_\infty$이다. 수렴하는 수열은 유계이므로 $P(N) = 0$이다.

**(2)** (반씩 섞은 확률) $A \in \mathcal{F}$에서 $R(A) = (P(A) + Q(A))/2$로 두면 $R$은 $(\Omega, \mathcal{F})$ 위의 확률이다. $R$에 대한 기댓값을 $\mathbb{E}_R$로 쓴다.
$$
U_n = \frac{2Z_n}{1 + Z_n}
$$
으로 두면 $U_n$은 $\mathcal{F}_n$-가측이고 모든 점에서 $0 \le U_n < 2$이다. $A \in \mathcal{F}_n$이면
$$
R(A) = \mathbb{E}\Bigl(\frac{1 + Z_n}{2}; A\Bigr)
$$
이므로 $(1 + Z_n)/2$는 $\mathcal{F}_n$ 위에서 $P$에 대한 $R$의 밀도이다. [[radon-nikodym-theorem|라돈–니코딤 정리와 르베그 분해]]의 (4)에 의해 $A \in \mathcal{F}_n$에서
$$
\begin{aligned}
\mathbb{E}_R(U_n; A) &= \mathbb{E}\Bigl(U_n\,\frac{1 + Z_n}{2}; A\Bigr) \\
&= \mathbb{E}(Z_n; A) = Q(A)
\end{aligned}
$$
이다. 곧 $(U_n)$은 $R$에 대한 $Q$의 우도비 마팅게일이다.

(극한) $(U_n(\omega))$가 수렴하는 $\omega$ 전체를 $W$라 하고, $W$에서는 그 극한, 나머지에서는 $0$을 값으로 하는 함수를 $U_\infty$라 하자. $R$과 $(U_n)$에 (1)을 쓰면 $R(W) = 1$이고 $U_\infty$는 $\mathcal{F}_\infty$-가측이며 $0 \le U_\infty \le 2$이다. $R(\Omega - W) = 0$이므로 $P(W) = Q(W) = 1$이다. $A$가 어떤 $\mathcal{F}_m$의 원소이면 모든 $n \ge m$에서 $\mathbb{E}_R(U_n; A) = Q(A)$이고, [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해 $\mathbb{E}_R(U_\infty; A) = Q(A)$이다. $B$에서의 값이 $\mathbb{E}_R(U_\infty; B)$인 함수는 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (2)에 의해 측도이고 전체의 값이 $1$이며, 모든 $\mathcal{F}_m$의 합집합은 $\mathcal{F}_\infty$를 생성하는 π-계이다. [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 모든 $A \in \mathcal{F}_\infty$에서
$$
\begin{aligned}
Q(A) &= \mathbb{E}_R(U_\infty; A), \\
P(A) &= \mathbb{E}_R(2 - U_\infty; A)
\end{aligned}
$$
이다. 둘째 등식은 $P = 2R - Q$에서 나온다.

($Z_n$의 말로 옮기기) $\omega \in W$라 하자. $Z_n(\omega) = U_n(\omega)/(2 - U_n(\omega))$이다. $U_\infty(\omega) < 2$이면 $(Z_n(\omega))$는 실수로 수렴하므로 $\omega \notin N$이고
$$
Z_\infty(\omega) = \frac{U_\infty(\omega)}{2 - U_\infty(\omega)}
$$
이다. $U_\infty(\omega) = 2$이면 분자는 $2$로, 양수인 분모는 $0$으로 수렴하므로 $(Z_n(\omega))$는 $\infty$로 발산하고 $\omega \in N$이다. 따라서 $W - N$에서 $U_\infty = (2 - U_\infty)Z_\infty$이다.

$A \in \mathcal{F}_\infty$라 하고 $A' = (A \cap W) - N$으로 두자. $2 - U_\infty$는 $\mathcal{F}_\infty$ 위에서 $R$에 대한 $P$의 밀도이므로, 라돈–니코딤 정리와 르베그 분해의 (4)에 의해
$$
\begin{aligned}
Q(A') &= \mathbb{E}_R(U_\infty; A') \\
&= \mathbb{E}_R\bigl((2 - U_\infty)Z_\infty; A'\bigr) \\
&= \mathbb{E}(Z_\infty; A')
\end{aligned}
$$
이다. $Q(\Omega - W) = 0$이므로 왼쪽은 $Q(A - N)$이고, $P(\Omega - W) = P(N) = 0$이므로 오른쪽은 $\mathbb{E}(Z_\infty; A)$이다. 여기에 $Q(A \cap N)$을 더하면 구하는 등식이다. $P(N) = 0$이므로 $(Z_\infty, N)$은 르베그 분해이다.

위에서 $W$의 점에서는 $(Z_n(\omega))$가 실수로 수렴하거나 $\infty$로 발산한다는 것을 보았다. 실수로 수렴하고 극한이 $0$인 $W$의 점 전체를 $A_0$이라 하면 $A_0 \in \mathcal{F}_\infty$이고 $A_0 \cap N = \emptyset$이므로 $Q(A_0) = \mathbb{E}(Z_\infty; A_0) = 0$이다.

**(3)** (2)와 라돈–니코딤 정리와 르베그 분해의 (3)에 의해 (a)와 (b)는 같은 말이고, 이때 $Z_\infty$는 밀도이다. (2)에서 $A = \Omega$로 두면 $1 = \mathbb{E}(Z_\infty) + Q(N)$이므로 (b)와 (c)는 같은 말이다. $(Z_n)$은 $Z_\infty$로 확률수렴하고 모든 $Z_n \ge 0$이며 $\mathbb{E}(Z_n) = 1$이므로, 고르게 적분가능한 확률변수와 비탈리의 정리의 (4)에 의해 (c)와 (d)는 같은 말이고 이때 $(Z_n)$은 $Z_\infty$로 L¹ 수렴한다. (d)이면 [[uniformly-integrable-martingales|고르게 적분가능한 마팅게일]]의 (1)에 의해 (e)이다. (e)이면 $\mathbb{E}(Z_\infty) = \mathbb{E}(Z_0) = 1$이므로 (c)이다.

**(4)** $1 = \mathbb{E}(Z_\infty) + Q(N)$이고 $Z_\infty \ge 0$이므로 (b)와 (c)는 같은 말이다. (b)이면 $S = N$으로 두어 (a)를 얻는다. (a)의 $S$가 있으면 $P(S) = 0$이므로 $\mathbb{E}(Z_\infty; S) = 0$이고, (2)에 의해 $1 = Q(S) = Q(S \cap N) \le Q(N)$이다.

**(5)** $F_n$의 원자를 $A$라 하자. $Z_n$은 $A$ 위에서 상수이고, $P(A) > 0$이면 $\mathbb{E}(Z_n; A) = Q(A)$이다. $P(A) = 0$이면 가정에 의해 두 쪽이 모두 $0$이다. 유한 부분집합족에 대한 밀도와 에너지의 (1)에 의해 $Z_n$은 $\mathcal{F}_n$-가측이고 $\mathcal{F}_n$의 원소는 서로소인 원자 유한 개의 합집합이므로, 모든 $A \in \mathcal{F}_n$에서 $Q(A) = \mathbb{E}(Z_n; A)$이다. $\mathcal{F}_n \subseteq \mathcal{F}_{n+1}$이므로 $(Z_n)$은 우도비 마팅게일이다. $\mathcal{F}_\infty = \sigma(\{C_k : k \ge 1\})$이다. 이 위에서 $Q$가 절대연속이면 원자에 관한 가정은 저절로 성립하고, 나머지는 (3)이다.
:::

## 예시와 반례

:::example[밀도를 한 점씩 알아 가기]
$\Omega = \mathbb{N}$이고 $P(\{j\}) = 2^{-j}$, $Q(\{j\}) = 2 \cdot 3^{-j}$이라 합시다. $C_k = \{k\}$로 두면 $F_n$의 원자는 $\{1\}, \dots, \{n\}$과 $\{j : j > n\}$입니다. 마지막 원자의 확률은 $P$로 $2^{-n}$, $Q$로 $3^{-n}$이므로
$$
\begin{aligned}
&Z_n(j) = 2\bigl(\tfrac{2}{3}\bigr)^{j} \quad (j \le n), \\
&Z_n(j) = \bigl(\tfrac{2}{3}\bigr)^{n} \quad (j > n)
\end{aligned}
$$
입니다. 점 $j$를 고정하면 $n \ge j$부터 $Z_n(j)$는 두 점확률의 비이고 더 변하지 않습니다. $N$은 공집합이고 $Q$는 $P$에 대하여 절대연속입니다.
:::

:::counterexample[유한한 시각마다 밀도가 있지만 끝에서는 서로 특이하다]
$\Omega = \mathbb{N} \cup \{\infty\}$에 모든 부분집합을 사건으로 하고, $P(\{j\}) = 2^{-j}$, $P(\{\infty\}) = 0$이라 합시다. $Q$는 점 $\infty$에 확률 $1$을 줍니다. $C_k = \{k\}$이면 $F_n$의 원자 가운데 $\infty$를 품은 것은 $\{j : j > n\} \cup \{\infty\}$이고 그 $P$-확률은 $2^{-n}$입니다. 이 원자에서 $Z_n = 2^n$, 나머지에서 $Z_n = 0$입니다.

$P$의 확률 $1$로 $Z_n$은 $0$으로 수렴하지만 $\mathbb{E}(Z_n)$은 늘 $1$입니다. $N = \{\infty\}$이고 $Q(N) = 1$입니다. 모든 $\mathcal{F}_n$ 위에서 절대연속이라는 것에서 $\mathcal{F}_\infty$ 위에서 절대연속이라는 것이 나오지 않습니다.
:::

:::example[두 확률이 같을 때]
$Q = P$이면 모든 $Z_n$을 값이 $1$인 상수함수로 둘 수 있습니다. $Z_\infty = 1$이고 $N$은 공집합입니다.
:::

## 확인 질문

:::check[반례 '유한한 시각마다 밀도가 있지만 끝에서는 서로 특이하다'의 $P$와 $Q$를 반씩 섞은 확률을 $Q'$이라 하면 $P$에 대한 $Q'$의 르베그 분해는?]
우도비는 $Z_n' = (1 + Z_n)/2$입니다. $P$의 확률 $1$로 $1/2$로 수렴하고 점 $\infty$에서는 한없이 커집니다. 그래서 밀도를 갖는 조각은 $P$의 절반이고, 나머지 절반은 $N = \{\infty\}$에 몰려 있습니다. $Q'$은 $P$에 대하여 절대연속도 아니고 서로 특이하지도 않습니다.
:::

:::check[$P$가 참일 때 우도비가 $1000$을 넘는 시각이 있을 확률은 얼마나 클 수 있는가?]
$0$ 이상이고 기댓값이 $1$인 마팅게일이므로 [[optional-sampling-theorem|임의 표본 정리]]의 (5)에 의해 $1/1000$을 넘지 않습니다. 아무 때나 멈추어 보아도 $P$를 잘못 버릴 확률이 이만큼으로 막힌다는 뜻입니다.
:::
