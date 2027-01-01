---
title: 이형접합도의 감소
title_en: Decay of Heterozygosity
aliases: [이형접합도, 이형접합성의 감소, 유전적 다양성의 감소, heterozygosity, loss of heterozygosity]
kind: theorem
field: mathematical-biology
msc: ["92D10", "60J10"]
level: undergrad
summary: 라이트–피셔 모형에서 무작위로 고른 두 개체의 유형이 다를 확률인 이형접합도를 정하고, 그 평균이 한 세대마다 1 − 1/M 배가 된다는 것을 보인다. 이것으로 두 유형이 아직 남아 있을 확률과 한 유형이 사라질 때까지의 평균 세대 수를 위와 아래에서 어림한다.
requires: [set, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, mathematical-induction, sum-over-a-finite-set, series-indexed-from-zero, stochastic-matrix, power-of-linear-map, path-space-of-a-transition-matrix, properties-of-probability, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, binomial-distribution, expectation, expectation-from-distribution, expectations-of-standard-distributions, linearity-of-expectation, variance, variances-of-standard-distributions, first-hitting-path-space, hitting-time-distribution, absorbing-chain, absorption-is-certain, expected-time-to-absorption, wright-fisher-chain]
proof: full
sources:
  - ref: coop-population-genetics
    loc: "Loss of heterozygosity due to drift 절 (Chapters/genetic_drift.tex:26–113), 이항 표본이라는 말 (같은 파일:150–154), 반수체에서의 뜻 (같은 파일:321)"
    checked: original
    note: "출처는 이배체 개체 N 개, 곧 유전자 2N 개의 집단에서 두 유전자의 부모가 같을 확률 1/(2N) 로 나누어 H 가 한 세대마다 1 − 1/(2N) 배가 된다는 것을 보인다(65–95줄). 이 항목의 M 이 그 2N 이다. 직관의 부모로 나누는 설명이 그 방법이고, 증명은 이항분포의 평균과 분산으로 한다. 110줄의 반수체 식은 가운데에 1 − 1/(2N) 을, 오른쪽에 e 의 −t/N 제곱을 적어 두 쪽의 비율이 맞지 않는다. 반수체 개체가 N 개이면 1 − 1/N 이 맞고, 이 항목의 식에서 M = N 으로 둔 것이다. 321줄은 반수체에서 이형접합도를 무작위로 짝지은 두 대립유전자가 다를 확률로 읽는다."
  - ref: holsinger-population-genetics
    loc: "Variance of allele frequencies between generations 절의 평균 시간의 근사식 (drift.tex:293–309), Analogy to inbreeding 절 (drift.tex:311–341)"
    checked: original
    note: "311–341줄은 무작위로 고른 두 대립유전자가 한 조상에서 온 것일 확률 f 에 대해 같은 꼴의 점화식을 적는다. 일반식의 왼쪽은 t + 1 번째 f 인데 오른쪽의 지수는 t 로 적혀 있다. 점화식을 t 번 쓴 값은 t 번째 f 이다. 302줄은 한 유형이 정착할 때까지의 평균 시간의 근사식 −4N(p log p + (1 − p) log(1 − p)) 를 적고, 이것을 얻는 데에는 더 높은 수학이 필요하다고 말한다(295줄). 이 항목의 (4)는 근사가 아니라 모든 M 에서 성립하는 위와 아래의 어림이다."
  - ref: berestycki-coalescent
    loc: "2.2.4절 Theorem 2.8 의 식 (37)과 그 증명 (p.52), p = 1/2 일 때의 값 (p.53)"
    checked: original
    note: "비율 p 에서 출발한 라이트–피셔 모형에서 한 유형이 사라질 때까지의 시간의 평균을 확산 근사로 어림한다. 식 (37)은 그것을 −N(p log p + (1 − p) log(1 − p)) 로 적고, p.53 은 p = 1/2 일 때 1.38N 으로 적는다. 뒤의 값은 (37)에 p = 1/2 을 넣은 값의 두 배이다. (4)의 아래쪽 값은 i = M/2 일 때 M 이므로 1.38N 과는 맞고, (37)에 p = 1/2 을 넣은 약 0.69N 보다는 크다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 요약의 과한 어림 표현, 흡수 상태 집합의 정의, 출처 메모의 절 번호를 고쳤다. 지휘자가 진술·증명과 반례의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
크기가 $M$인 라이트–피셔 모형과 그 전이행렬 $P$, 시각 $n$에 유형 $1$인 개체의 수 $Y_n$은 [[wright-fisher-chain|라이트–피셔 모형]]의 것이고, $A_P = \{1, M + 1\}$이다. 경로 공간의 기댓값 $\mathbb{E}_{i,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 첫 도달 경로 공간의 확률 $P_i^{A_P}$와 기댓값 $\mathbb{E}_i^{A_P}$, 도달 시각 $T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, $P_i^{A_P}(T > n)$은 [[hitting-time-distribution|첫 도달 시각의 분포]]의 것이다. 아래에서 $M$은 자연수이고 $n$은 $0$ 이상인 정수이다.

**이형접합도.** $j \in \{0, \dots, M\}$에 대하여
$$
h(j) = 2 \cdot \frac{j}{M} \Bigl(1 - \frac{j}{M}\Bigr)
$$
로 두고, 유형 $1$인 개체가 $j$개인 집단의 **이형접합도**(heterozygosity)라 한다.

다음이 성립한다.

1. (뜻과 범위) $j \in \{0, \dots, M\}$이고 $S$는 원소를 $j$개 갖는 $\{1, \dots, M\}$의 부분집합이라 하자.
   - (i) $Z$, $Z'$이 이산 확률공간 위의 독립인 함수이고 둘 다 $\{1, \dots, M\}$ 위의 균등 분포를 따르면, $Z$와 $Z'$ 가운데 꼭 하나만 $S$에 들 확률은 $h(j)$이다.
   - (ii) $M \ge 2$이면, $x \ne y$인 순서쌍 $(x, y)$ 전체의 집합($x, y \in \{1, \dots, M\}$) 위의 균등 확률공간에서 $x$와 $y$ 가운데 꼭 하나만 $S$에 들 확률은 $\dfrac{M}{M - 1}\, h(j)$이다.
   - (iii) $0 \le h(j) \le \frac{1}{2}$이고, $h(j) = 0$인 것은 정확히 $j = 0$이거나 $j = M$일 때이다. $1 \le j \le M - 1$이면 $h(j) \ge \dfrac{2(M - 1)}{M^2}$이다.
2. (평균의 감소) 모든 $i \in \{0, \dots, M\}$에서
   $$
   \mathbb{E}_{i+1,n}(h(Y_n)) = \Bigl(1 - \frac{1}{M}\Bigr)^{n} h(i)
   $$
   이다.
3. (두 유형이 남아 있을 확률) $M \ge 2$이고 $1 \le i \le M - 1$이면
   $$
   \begin{aligned}
   &2\, h(i) \Bigl(1 - \frac{1}{M}\Bigr)^{n} \\
   &\ \le P_{i+1}^{A_P}(T > n) \\
   &\ \le \frac{M^2}{2(M - 1)}\, h(i) \Bigl(1 - \frac{1}{M}\Bigr)^{n}
   \end{aligned}
   $$
   이다.
4. (한 유형이 사라질 때까지의 평균 세대 수) $M \ge 2$이고 $1 \le i \le M - 1$이면
   $$
   \begin{aligned}
   \frac{4i(M - i)}{M} &\le \mathbb{E}_{i+1}^{A_P}(T) \\
   &\le \frac{M\, i(M - i)}{M - 1}
   \end{aligned}
   $$
   이다.
:::

:::english
The Wright–Fisher model of size $M$, its transition matrix $P$ and the number $Y_n$ of individuals of type $1$ at time $n$ are as in the entry on the Wright–Fisher model, and $A_P = \{1, M + 1\}$. The expectation $\mathbb{E}_{i,n}$ on path spaces is that of the entry on path spaces over finitely many times. The probability $P_i^{A_P}$ and expectation $\mathbb{E}_i^{A_P}$ on the first-hitting path space and the hitting time $T$ are as in the entry on first-hitting path spaces, and $P_i^{A_P}(T > n)$ is as in the entry on the distribution of the hitting time. Below, $M$ is a natural number and $n$ is an integer $\ge 0$.

**Heterozygosity.** For $j \in \{0, \dots, M\}$ put
$$
h(j) = 2 \cdot \frac{j}{M} \Bigl(1 - \frac{j}{M}\Bigr)
$$
and call it the **heterozygosity** of a population with $j$ individuals of type $1$.

The following hold.

1. (Meaning and range) Let $j \in \{0, \dots, M\}$ and let $S$ be a subset of $\{1, \dots, M\}$ with $j$ elements.
   - (i) If $Z$ and $Z'$ are independent functions on a discrete probability space, both following the uniform distribution on $\{1, \dots, M\}$, then the probability that exactly one of $Z$ and $Z'$ lies in $S$ is $h(j)$.
   - (ii) If $M \ge 2$, then in the uniform probability space on the set of all ordered pairs $(x, y)$ with $x \ne y$ ($x, y \in \{1, \dots, M\}$) the probability that exactly one of $x$ and $y$ lies in $S$ is $\dfrac{M}{M - 1}\, h(j)$.
   - (iii) $0 \le h(j) \le \frac{1}{2}$, and $h(j) = 0$ if and only if $j = 0$ or $j = M$. If $1 \le j \le M - 1$, then $h(j) \ge \dfrac{2(M - 1)}{M^2}$.
2. (Decay of the mean) For every $i \in \{0, \dots, M\}$,
   $$
   \mathbb{E}_{i+1,n}(h(Y_n)) = \Bigl(1 - \frac{1}{M}\Bigr)^{n} h(i).
   $$
3. (Probability that both types remain) If $M \ge 2$ and $1 \le i \le M - 1$, then
   $$
   \begin{aligned}
   &2\, h(i) \Bigl(1 - \frac{1}{M}\Bigr)^{n} \\
   &\ \le P_{i+1}^{A_P}(T > n) \\
   &\ \le \frac{M^2}{2(M - 1)}\, h(i) \Bigl(1 - \frac{1}{M}\Bigr)^{n}.
   \end{aligned}
   $$
4. (Mean number of generations until one type is lost) If $M \ge 2$ and $1 \le i \le M - 1$, then
   $$
   \begin{aligned}
   \frac{4i(M - i)}{M} &\le \mathbb{E}_{i+1}^{A_P}(T) \\
   &\le \frac{M\, i(M - i)}{M - 1}.
   \end{aligned}
   $$
:::

## 직관

이형접합도는 집단이 얼마나 섞여 있는지를 재는 수입니다. 두 번 무작위로 골랐을 때 유형이 서로 다를 확률이고, 한 유형만 있으면 $0$, 반반이면 가장 큰 $\frac{1}{2}$입니다. 이름은 유전자를 둘씩 갖는 개체에서 두 유전자가 서로 다른 것을 이형접합이라 부르는 데에 맞춘 것입니다. 이 모형의 개체는 유형을 하나만 가지므로, 여기서는 두 번 고른 결과가 다를 확률로 읽습니다.

왜 한 세대마다 $1 - \frac{1}{M}$배가 될까요? 개체가 둘 이상이라고 하고, 새 세대에서 서로 다른 두 개체를 골라 부모를 물어봅시다. 확률 $\frac{1}{M}$로 부모가 같고, 그러면 유형도 같습니다. 나머지 확률 $1 - \frac{1}{M}$로 부모가 다르고, 그러면 앞 세대에서 서로 다른 두 개체를 고른 것과 같습니다. 그래서 유형이 다를 확률은 앞 세대의 $1 - \frac{1}{M}$배입니다. 아래 증명은 이 생각 대신 이항분포의 평균과 분산으로 계산합니다.

(3)과 (4)는 (2)를 확률과 시간으로 옮긴 것입니다. 두 유형이 모두 있는 동안 이형접합도는 $\frac{2(M-1)}{M^2}$과 $\frac{1}{2}$ 사이에 있으므로, 이형접합도의 평균을 알면 두 유형이 남아 있을 확률을 위아래로 누를 수 있습니다.

## 증명

:::idea
이항분포의 평균과 분산으로 $j(M - j)$의 한 세대 뒤 평균을 계산하면 $\left(1 - \frac{1}{M}\right)$배가 된다. 한편 $h(Y_n)$의 평균에는 두 유형이 모두 있는 상태만 들어가고, 거기에서 $h$의 값은 두 양수 사이에 있다.
:::

:::hint
$X$가 $b_{M,p}$를 따를 때 $\mathbb{E}(X(M - X))$를 $\mathbb{E}(X)$와 $\operatorname{Var}(X)$로 나타내 보세요.
:::

:::hint
$\sum_{j=1}^{M-1} (P^n)_{i+1,j+1}$은 시각 $n$까지 흡수되지 않았을 확률입니다. 여기에 $h(j)$를 끼워 넣으면 무엇과 무엇 사이에 있나요?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "유한 합 항목"이라 한다. $h(j) = \frac{2}{M^2}\, j(M - j)$이다.

**(1)의 증명.** (i) 꼭 하나만 $S$에 드는 사건은 "$Z \in S$이고 $Z' \notin S$"와 "$Z \notin S$이고 $Z' \in S$"의 서로소인 합집합이다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (4)의 (ii)에 의해 $S$에 들 확률은 둘 다 $j/M$, 들지 않을 확률은 둘 다 $(M - j)/M$이므로, [[independent-random-variables|독립인 확률변수]]의 (2)의 (i)과 [[properties-of-probability|확률의 기본 성질]]의 (3)에 의해 구하는 확률은 $2 \cdot \frac{j}{M} \cdot \frac{M - j}{M} = h(j)$이다.

(ii) $x = y$인 순서쌍은 $M$개이므로 $x \ne y$인 순서쌍은 유한 합 항목의 (7)과 (5)의 (i)에 의해 $M^2 - M = M(M - 1)$개이다. $x \in S$, $y \notin S$인 것과 $x \notin S$, $y \in S$인 것은 저마다 $j(M - j)$개이고 모두 $x \ne y$를 만족한다. [[uniform-distribution|균등 분포]]의 (2)에 의해 확률은
$$
\frac{2j(M - j)}{M(M - 1)} = \frac{M}{M - 1}\, h(j)
$$
이다.

(iii) $0 \le j \le M$이므로 $h(j) \ge 0$이고, $j(M - j) = 0$인 것은 정확히 $j = 0$이거나 $j = M$일 때이다. $x = j/M$으로 두면
$$
\frac{1}{2} - 2x(1 - x) = \frac{(1 - 2x)^2}{2} \ge 0
$$
이므로 $h(j) \le \frac{1}{2}$이다. $1 \le j \le M - 1$이면
$$
\begin{aligned}
&j(M - j) - (M - 1) \\
&\quad = (j - 1)(M - 1 - j) \ge 0
\end{aligned}
$$
이므로 $h(j) \ge \frac{2(M - 1)}{M^2}$이다.

**(2)의 증명.** $l \in \{0, \dots, M\}$이라 하고 $x = l/M$으로 두자. $\{0, \dots, M\}$ 위에 $b_{M,x}$를 준 이산 확률공간에서 $j$에서의 값이 $j$인 확률변수를 $X$라 하면 $X$는 이항분포 $b_{M,x}$를 따른다. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)에 의해 $\mathbb{E}(X) = Mx$이고, [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)과 [[variance|분산]]의 (2)에 의해 $\mathbb{E}(X^2) = Mx(1 - x) + M^2x^2$이다. 따라서 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해
$$
\begin{aligned}
&\mathbb{E}(X(M - X)) \\
&\ = M^2x - Mx(1 - x) - M^2x^2 \\
&\ = (M^2 - M)\, x(1 - x) \\
&\ = \Bigl(1 - \frac{1}{M}\Bigr)\, l(M - l)
\end{aligned}
$$
이다. 양변에 $\frac{2}{M^2}$를 곱하고 왼쪽을 [[expectation|기댓값]]의 (3)의 (iii)으로 쓰면
$$
\begin{aligned}
&\sum_{j=0}^{M} p_{l+1,j+1}\, h(j) \\
&\quad = \Bigl(1 - \frac{1}{M}\Bigr) h(l)
\end{aligned}
$$
이다. 그러므로 [[wright-fisher-chain|라이트–피셔 모형]]의 (3)의 (ii)와 (i)에 의해 $0$ 이상인 모든 $n$에서
$$
\begin{aligned}
&\mathbb{E}_{i+1,n+1}(h(Y_{n+1})) \\
&\quad = \Bigl(1 - \frac{1}{M}\Bigr)\, \mathbb{E}_{i+1,n}(h(Y_n))
\end{aligned}
$$
이다. $P^0 = I_{M+1}$이므로 라이트–피셔 모형의 (3)의 (i)에 의해 $n = 0$에서의 값은 $h(i)$이고, [[mathematical-induction|수학적 귀납법]]에 의해 진술의 식이 성립한다($M = 1$이면 $h(i) = 0$이고 양변은 모두 $0$이다).

**(3)의 증명.** $a_n = \sum_{j=1}^{M-1} (P^n)_{i+1,j+1}$로 두고 $P_{i+1}^{A_P}(T > n) = a_n$임을 보인다. $n = 0$이면 [[hitting-time-distribution|첫 도달 시각의 분포]]의 (2)에 의해 왼쪽은 $1$이고, $P^0 = I_{M+1}$이고 $1 \le i \le M - 1$이므로 $a_0 = 1$이다. $n \ge 1$이면 [[absorption-is-certain|흡수는 확실하다]]의 (3)의 (i)에 의해 왼쪽은 $1 - (P^n)_{i+1,1} - (P^n)_{i+1,M+1}$이고, $P^n$의 행의 합이 $1$이므로([[stochastic-matrix|확률벡터와 전이행렬]]의 (2)) 이것은 $a_n$이다.

(1)의 (iii)에 의해 $h(0) = h(M) = 0$이므로, 라이트–피셔 모형의 (3)의 (i)과 이 항목의 (2)에 의해
$$
\begin{aligned}
&\sum_{j=1}^{M-1} h(j)\, (P^n)_{i+1,j+1} \\
&\quad = \Bigl(1 - \frac{1}{M}\Bigr)^{n} h(i)
\end{aligned}
$$
이다. $1 \le j \le M - 1$에서 $\frac{2(M-1)}{M^2} \le h(j) \le \frac{1}{2}$이고 $(P^n)_{i+1,j+1} \ge 0$이므로 유한 합 항목의 (4)에 의해
$$
\begin{aligned}
\frac{2(M - 1)}{M^2}\, a_n &\le \Bigl(1 - \frac{1}{M}\Bigr)^{n} h(i) \\
&\le \frac{1}{2}\, a_n
\end{aligned}
$$
이다. 오른쪽 부등식에 $2$를, 왼쪽 부등식에 $\frac{M^2}{2(M-1)}$을 곱하면 진술의 두 부등식이다.

**(4)의 증명.** $i + 1$은 일시 상태이고, [[expected-time-to-absorption|흡수까지 걸리는 시간의 기댓값]]의 (4)에 의해 $\mathbb{E}_{i+1}^{A_P}(T) = \sum_{n=0}^{\infty} P_{i+1}^{A_P}(T > n)$이다. $0 \le 1 - \frac{1}{M} < 1$이므로 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)의 (ii)에 의해 실수 $c$마다 $\sum_{n=0}^{\infty} c \left(1 - \frac{1}{M}\right)^n = cM$이다. 따라서 (3)의 부등식을 같은 항목의 (10)의 (i)로 더하면
$$
\begin{aligned}
2M\, h(i) &\le \mathbb{E}_{i+1}^{A_P}(T) \\
&\le \frac{M^3}{2(M - 1)}\, h(i)
\end{aligned}
$$
이고, $h(i) = \frac{2i(M - i)}{M^2}$를 넣으면 진술의 식이다.
:::

## 예시와 반례

:::example[개체가 열이고 다섯씩일 때]
$M = 10$, $i = 5$이면 $h(5) = \frac{1}{2}$이고, (2)에 의해 이형접합도의 평균은 차례로 $0.5$, $0.45$, $0.405$로 줄어듭니다. $0.9^6 \approx 0.531$이고 $0.9^7 \approx 0.478$이므로 처음의 절반 아래로 처음 내려가는 것은 일곱 세대 뒤입니다. (4)에 의하면 한 유형이 사라질 때까지의 평균 세대 수는 $\frac{4 \cdot 25}{10} = 10$과 $\frac{10 \cdot 25}{9} = \frac{250}{9} \approx 27.8$ 사이입니다. 한 단계 방정식을 풀어 구한 값은 약 $12.6$입니다.
:::

:::example[개체가 셋이면 어림이 등식이 되는 쪽]
$M = 3$이면 $h(1) = h(2) = \frac{4}{9}$이고, 이것은 (1)의 (iii)의 아래쪽 값 $\frac{2 \cdot 2}{9}$와 같습니다. 그래서 (3)의 오른쪽 부등식은 등식이 되어 두 유형이 $n$세대 뒤에도 남아 있을 확률이 꼭 $\left(\frac{2}{3}\right)^n$입니다. 평균 세대 수는 (4)의 오른쪽 값 $\frac{3 \cdot 2}{2} = 3$입니다.
:::

:::counterexample[평균은 줄어도 이형접합도 자체는 늘 수 있는 예]
$M = 4$이고 유형 $1$이 하나이면 $h(1) = \frac{3}{8}$입니다. 다음 세대에 유형 $1$이 둘이 되면 이형접합도는 $h(2) = \frac{1}{2}$로 커집니다. 그 확률은 $C(4, 2) \left(\frac{1}{4}\right)^2 \left(\frac{3}{4}\right)^2 = \frac{27}{128}$로 $0$이 아닙니다. (2)가 말하는 것은 평균이 $\frac{3}{4} \cdot \frac{3}{8} = \frac{9}{32}$가 된다는 것뿐입니다.
:::

## 확인 질문

:::check[개체가 둘이고 유형이 하나씩이면 (3)과 (4)는 무엇을 말하는가?]
$M = 2$, $i = 1$이면 $h(1) = \frac{1}{2}$이고 (3)의 왼쪽은 $\left(\frac{1}{2}\right)^n$, 오른쪽도 $\frac{4}{2} \cdot \frac{1}{2} \left(\frac{1}{2}\right)^n = \left(\frac{1}{2}\right)^n$입니다. 그래서 두 유형이 남아 있을 확률이 꼭 $\left(\frac{1}{2}\right)^n$입니다. (4)의 양쪽도 $\frac{4}{2} = 2$와 $\frac{2}{1} = 2$로 같아서 평균 세대 수는 $2$입니다.
:::

:::check[개체가 다섯이고 유형 1이 둘일 때, 세 세대 뒤에 서로 다른 두 개체를 고르면 유형이 다를 확률은?]
세 세대 뒤의 집단에서 서로 다른 두 개체의 유형이 다를 확률은 (1)의 (ii)에 의해 $\frac{5}{4} h(Y_3)$이고, 그 평균은 (2)에 의해 $\frac{5}{4} \left(\frac{4}{5}\right)^3 h(2)$입니다. $h(2) = 2 \cdot \frac{2}{5} \cdot \frac{3}{5} = \frac{12}{25}$이므로 답은 $\frac{5}{4} \cdot \frac{64}{125} \cdot \frac{12}{25} = \frac{192}{625}$입니다.
:::
