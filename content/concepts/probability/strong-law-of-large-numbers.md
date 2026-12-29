---
title: 큰 수의 강법칙
title_en: The Strong Law of Large Numbers
aliases: [강한 큰 수의 법칙, 큰 수의 강한 법칙, strong law of large numbers, SLLN, Kolmogorov's strong law]
kind: theorem
field: probability
msc: ["60F15", "37A30", "37A50"]
level: undergrad
summary: "같은 분포로 서로 상관없이 끝없이 고른 글자에 수를 대응시키면, 기댓값이 있을 때 처음 여러 개의 평균이 거의 모든 열에서 기댓값으로 수렴한다는 것을 버코프의 에르고딕 정리로 증명한다. 값이 음수가 아니고 기댓값이 무한이면 평균이 한없이 커진다는 것도 보인다."
requires: [bernoulli-shift-is-mixing, time-average-equals-space-average, ergodic-map, measure-preserving-map, stationary-measure-on-sequences, probability-on-infinite-sequences, integral-on-a-set-algebra, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, expectation, discrete-probability-space, weak-law-of-large-numbers, no-infinite-independent-family-on-discrete-space]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "3절 식 (3.37)–(3.38)과 Theorem 3.8 (p.36), 5절 식 (3.40)의 증명 (p.44), 부록 C 식 (C.33)과 그 뒤 문단 (p.233), 식 (C.38)과 (C.39) (p.234)"
    checked: original
    note: "출처는 글자가 유한 개일 때 거의 모든 열에서 평균이 기댓값으로 간다는 것을 식 (3.38)로 적고, 부록 C 에서 이것이 점마다의 에르고딕 정리와 베르누이 시프트의 에르고딕성에서 나온다고 설명한다. 234쪽의 (C.38)은 글자가 유한 개라는 제한을 풀어, 확률공간에서 되풀이해 뽑을 때 평균이 유한한 가측함수의 평균이 거의 어디서나 그 기댓값으로 간다고 적는다. 증명은 줄거리만 말한다. (2)는 이산 확률공간에서의 경우이다. Theorem 3.8 은 약한 큰 수의 법칙으로 (3)에 해당한다. 44쪽에는 에르고딕 정리 대신 큰 편차의 어림과 보렐–칸텔리 보조정리를 쓰는 다른 증명이 있다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "2.2절 (p.70), 6.1절 상트페테르부르크의 역설 (p.227), 8.1절 소절 Law of Averages (p.307), 연습문제 15 (p.314), 16 (pp.314–315)"
    checked: original
    note: "70쪽은 동전을 끝없이 던질 때 앞면의 비율이 1/2 로 가는 이진열 전체의 확률이 1 이라는 것을 큰 수의 강법칙으로 소개하고, 011 이 되풀이되는 열은 이 사건에 들지 않는다고 적는다. 반례 '모든 열에서 수렴하는 것은 아니다'와 같은 발상이다. 연습문제 15 는 강법칙을 증명 없이 적고 그것을 말할 표본공간을 물으며, 16 은 분포가 번호마다 다르면 약한 법칙은 성립하고 강법칙은 깨질 수 있음을 보이게 한다. 확인 질문 '(2)와 (3)은 무엇이 다른가?'와 이어진다. 227쪽의 상트페테르부르크의 역설은 기댓값이 무한인 예로, (4)의 가정을 만족하는 다른 함수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 기댓값 $\mathbb{E}(F)$와 기댓값이 있다는 것은 [[expectation|기댓값]]의 것이다. $S^{\mathbb{N}}$, $\mathcal{C}_S$, $[u]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]], 베르누이 확률 $\mu_\rho$와 $\operatorname{shift}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이고, 적분가능한 함수는 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]], $\mu_\rho$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다.

$S$는 자연수 $N$에 대한 $\{1, \dots, N\}$이거나 $\mathbb{N}$이고, $(S, \rho)$는 이산 확률공간이며 $F : S \to \mathbb{R}$는 함수, 곧 $(S, \rho)$ 위의 확률변수이다. $x \in S^{\mathbb{N}}$과 자연수 $n$에 대하여
$$
\overline{F}_n(x) = \frac{1}{n} \sum_{i=1}^{n} F(x_i)
$$
로 쓴다. 다음이 성립한다. (1)–(3)에서는 $F$의 기댓값이 있다고 하자.

1. (첫 글자의 함수) $x$에서의 값이 $F(x_1)$인 $S^{\mathbb{N}}$ 위의 함수는 $\mu_\rho$에 대하여 적분가능하고 그 적분은 $\mathbb{E}(F)$이다.
2. (큰 수의 강법칙) $\mu_\rho$-거의 모든 $x$에서 $\overline{F}_n(x)$는 $n$이 커질 때 $\mathbb{E}(F)$로 수렴한다.
3. (약한 꼴) $\varepsilon$이 양의 실수이면 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &\{x \in S^{\mathbb{N}} : \\
   &\quad |\overline{F}_n(x) - \mathbb{E}(F)| \ge \varepsilon\}
   \end{aligned}
   $$
   은 $\mathcal{C}_S$의 원소이고, 그 확률은 $n$이 커질 때 $0$으로 수렴한다.
4. (기댓값이 무한일 때) $F$의 값이 모두 $0$ 이상이고 $\mathbb{E}(F) = \infty$이면, $\mu_\rho$-거의 모든 $x$에서 $\overline{F}_n(x)$는 한없이 커진다. 곧 $\mu_\rho$-거의 모든 $x$에서, 모든 실수 $c$에 대하여 충분히 큰 모든 $n$에서 $\overline{F}_n(x) > c$이다.
:::

:::english
Discrete probability spaces are as in the entry on discrete probability spaces, and the expected value $\mathbb{E}(F)$ and the existence of an expected value as in the entry on expected values. $S^{\mathbb{N}}$, $\mathcal{C}_S$ and $[u]$ are as in the entry on probabilities on spaces of infinite sequences, the Bernoulli probability $\mu_\rho$ and $\operatorname{shift}$ as in the entry on stationary probabilities on sequences and the shift, integrable functions as in the entry on integrable functions on an algebra of sets, and "$\mu_\rho$-almost everywhere" as in the entry on null sets for a set-algebra probability space.

$S$ is $\{1, \dots, N\}$ for a natural number $N$, or $\mathbb{N}$; $(S, \rho)$ is a discrete probability space and $F : S \to \mathbb{R}$ is a function, that is, a random variable on $(S, \rho)$. For $x \in S^{\mathbb{N}}$ and a natural number $n$ write
$$
\overline{F}_n(x) = \frac{1}{n} \sum_{i=1}^{n} F(x_i).
$$
The following hold. In (1)–(3) assume that $F$ has an expected value.

1. (A function of the first letter) The function on $S^{\mathbb{N}}$ with value $F(x_1)$ at $x$ is integrable with respect to $\mu_\rho$, and its integral is $\mathbb{E}(F)$.
2. (Strong law of large numbers) For $\mu_\rho$-almost every $x$, $\overline{F}_n(x)$ converges to $\mathbb{E}(F)$ as $n$ grows.
3. (Weak form) If $\varepsilon$ is a positive real number, then for every natural number $n$ the set
   $$
   \begin{aligned}
   &\{x \in S^{\mathbb{N}} : \\
   &\quad |\overline{F}_n(x) - \mathbb{E}(F)| \ge \varepsilon\}
   \end{aligned}
   $$
   is an element of $\mathcal{C}_S$, and its probability converges to $0$ as $n$ grows.
4. (Infinite expected value) If all values of $F$ are $\ge 0$ and $\mathbb{E}(F) = \infty$, then for $\mu_\rho$-almost every $x$, $\overline{F}_n(x)$ grows without bound. That is, for $\mu_\rho$-almost every $x$ and every real number $c$, $\overline{F}_n(x) > c$ for all sufficiently large $n$.
:::

## 직관

주사위를 계속 던지며 나온 눈의 평균을 적어 나가면 $3.5$에 다가갑니다. [[weak-law-of-large-numbers|약한 큰 수의 법칙]]은 이것을 $n$마다 따로 말합니다. $n$이 크면, $n$번 던진 평균이 $3.5$에서 먼 일의 확률이 작습니다. 그러나 이 말만으로는 한 사람이 끝없이 던질 때 평균이 $3.5$로 수렴한다고 할 수 없습니다. $n$마다 확률이 작더라도, 한 기록 안에서 평균이 멀어지는 $n$이 무한히 많을 수 있기 때문입니다. 강법칙은 끝없는 기록 하나하나를 봅니다. 평균이 기댓값으로 수렴하지 않는 기록들은 모두 모아도 영집합입니다.

이 문장을 적으려면 끝없는 기록 전체의 공간과 그 위의 확률이 필요합니다. 이산 확률공간에는 같은 분포를 갖는 서로 독립인 확률변수의 무한열이, 확률 $1$로 상수인 경우 말고는 없습니다([[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]의 (4)). $S^{\mathbb{N}}$과 $\mu_\rho$가 그 자리를 채웁니다.

증명할 일은 거의 남아 있지 않습니다. $F(x_1), F(x_2), \dots$는 시프트로 옮겨 가며 첫 글자를 읽은 값이므로 $\overline{F}_n$은 시간 평균입니다. 시프트는 에르고딕이므로 시간 평균은 공간 평균, 곧 기댓값으로 갑니다.

## 증명

:::idea
$f(x) = F(x_1)$의 시간 평균이 $\overline{F}_n$이다. [[bernoulli-shift-is-mixing|베르누이 시프트는 섞임]]이므로 에르고딕이고, 에르고딕이면 시간 평균은 적분으로 간다.
:::

:::hint
$S = \mathbb{N}$이면 $f$의 값이 무한히 많을 수 있다. $f$를 $F(j)\,\chi_{[j]}$들의 급수로 적는다.
:::

:::hint
(4)에서는 $F$를 $M$ 이하의 글자에서만 남긴 함수와 비교한다. 이런 함수는 단순함수이고 $M$은 가산 개이다.
:::

:::proof
$f(x) = F(x_1)$이라 하고 $S^{\mathbb{N}}$의 보측변환 $\operatorname{shift}$의 시간 평균을 $\operatorname{Av}_n$으로 쓴다. $\operatorname{shift}^k(x)$의 첫 글자는 $x_{k+1}$이므로 모든 $x$에서 $\operatorname{Av}_n f(x) = \overline{F}_n(x)$이다. 또 $j \in S$이면 $\mu_\rho([j]) = \rho(j)$이다. $\operatorname{shift}$는 에르고딕이다([[bernoulli-shift-is-mixing|베르누이 시프트는 섞임]]의 (2)).

**(1)** $S = \{1, \dots, N\}$이면 $f = \sum_{j=1}^{N} F(j)\,\chi_{[j]}$는 단순함수이고 적분은 $\sum_{j=1}^{N} F(j)\,\rho(j) = \mathbb{E}(F)$이다. $S = \mathbb{N}$이면 $\varphi_j = F(j)\,\chi_{[j]}$로 둔다. 이것은 [[simple-functions-on-a-set-algebra|단순함수]]이고
$$
\begin{aligned}
\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 &= \sum_{j=1}^{\infty} |F(j)|\,\rho(j) \\
&= \mathbb{E}(|F|) < \infty
\end{aligned}
$$
이다([[expectation|기댓값]]의 (3)의 (i)). 모든 $x$에서 $\varphi_j(x) \ne 0$인 $j$는 $x_1$ 말고는 없으므로 $f(x) = \sum_{j=1}^{\infty} \varphi_j(x)$이다. 곧 $(\varphi_j)$는 $f$의 급수 표현이고, $f$는 적분가능하며 적분은 $\sum_{j=1}^{\infty} F(j)\,\rho(j) = \mathbb{E}(F)$이다(기댓값의 (3)의 (ii)).

**(2)** [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)의 (a) ⇒ (c)를 $f$에 쓴다.

**(3)** $\overline{F}_n(x)$는 $x$의 앞 $n$자리로 정해지므로 그 집합 $E_n$도 앞 $n$자리로 정해지고 $\mathcal{C}_S$의 원소이다. [[ergodic-map|에르고딕 보측변환]]의 (4)의 (i)에 의해 $\lVert \operatorname{Av}_n f - \mathbb{E}(F) \rVert_1$은 $0$으로 수렴하고, 마르코프 부등식([[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (4)의 (ii))에 의해 $\mu_\rho(E_n)$은 이 수의 $\tfrac{1}{\varepsilon}$배 이하이다.

**(4)** $S$가 유한집합이면 기댓값이 유한하므로 $S = \mathbb{N}$이다. 자연수 $M$에 대하여 $f_M = \sum_{j=1}^{M} F(j)\,\chi_{[j]}$로 둔다. 이것은 단순함수이고 모든 점에서 $f_M \le f$이며 $\int f_M\,d\mu_\rho = \sum_{j=1}^{M} F(j)\,\rho(j)$이다. 에르고딕이면 시간 평균은 공간 평균의 (3)에 의해 $\mu_\rho$-거의 모든 $x$에서, 모든 $M$에 대하여 $\operatorname{Av}_n f_M(x)$가 $\int f_M\,d\mu_\rho$로 수렴한다. 이런 $x$와 실수 $c$가 주어졌다고 하자. $\mathbb{E}(F) = \infty$이므로 $\int f_M\,d\mu_\rho > c$인 $M$이 있고, 충분히 큰 모든 $n$에서
$$
\overline{F}_n(x) \ge \operatorname{Av}_n f_M(x) > c
$$
이다. 첫 부등식은 [[measure-preserving-map|보측변환]]의 (6)의 (i)이다.
:::

## 예시와 반례

:::example[주사위]
$S = \{1, \dots, 6\}$이고 $\rho$의 값이 모두 $\tfrac{1}{6}$, $F(a) = a$이면 $\mathbb{E}(F) = \tfrac{7}{2}$입니다. 거의 모든 열에서 눈의 평균이 $\tfrac{7}{2}$로 갑니다. $F$를 $6$에서만 $1$이고 나머지에서 $0$인 함수로 바꾸면, 거의 모든 열에서 $6$이 나온 비율이 $\tfrac{1}{6}$로 간다는 말이 됩니다.
:::

:::example[기댓값이 무한인 경우]
$S = \mathbb{N}$이고 $\rho(j) = \tfrac{1}{j(j+1)} = \tfrac{1}{j} - \tfrac{1}{j+1}$이면 합은 $1$입니다. $F(j) = j$이면 $\mathbb{E}(F) = \sum_{j=1}^{\infty} \tfrac{1}{j+1} = \infty$입니다. (4)에 의해 거의 모든 열에서 $x_1, \dots, x_n$의 평균이 한없이 커집니다. $x_1$은 절반의 확률로 $1$이고 큰 값은 드물게 나오지만, 드물게 나오는 큰 값이 평균을 끌어올립니다.
:::

:::counterexample[모든 열에서 수렴하는 것은 아니다]
주사위에서 $6$만 이어지는 열의 평균은 $6$입니다. 이 열 하나의 집합은 $\mu_\rho$-영집합입니다. 앞의 유한 개를 아무렇게나 정하고 그 뒤를 모두 $6$으로 채운 열도 평균이 $6$으로 갑니다. 그러므로 어떤 낱말로 시작하더라도 예외인 열이 있습니다. 기록의 처음 몇 개를 보고 그 기록이 예외인지 알 수는 없습니다.
:::

## 확인 질문

:::check[공정한 동전으로 앞면이면 $1$을 얻고 뒷면이면 $1$을 잃는다. 거의 모든 열에서 얻은 돈의 합도 $0$으로 수렴하는가?]
아닙니다. 강법칙은 합을 $n$으로 나눈 것이 $0$으로 간다고 말합니다. 홀수 번 던진 뒤의 합은 홀수이므로 절댓값이 $1$ 이상이고, 따라서 어떤 열에서도 합은 $0$으로 수렴하지 않습니다.
:::

:::check[(2)와 (3)은 무엇이 다른가?]
(3)은 $n$마다 집합 하나를 정하고 그 확률이 $0$으로 간다고 말합니다. $n$이 바뀌면 집합도 바뀌므로, 열 하나가 이런 집합에 무한히 자주 들지 않는다는 말은 아닙니다. (2)는 열 하나를 고정하고 $n$을 키울 때의 수렴을 말합니다. 그래서 (3)과 같은 결론은 $n$마다 다른 확률공간을 써도 적을 수 있지만, (2)를 적으려면 모든 $n$을 한꺼번에 담은 공간이 있어야 합니다.
:::
