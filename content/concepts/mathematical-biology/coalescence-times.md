---
title: 병합 시간
title_en: Coalescence Times
aliases: [병합 시간, 공통 조상까지의 시간, 계통수의 가지 길이, 총 가지 길이, coalescence times, time to the most recent common ancestor, total branch length]
kind: theorem
field: mathematical-biology
msc: ["92D15", "60E05"]
level: undergrad
summary: 킹먼 병합 과정에서 계통이 k 개인 동안의 시간을 서로 독립인 지수분포로 정하고, 표본 전체의 공통 조상까지의 시간과 가지 길이의 합의 평균과 분산을 구한다. 라이트–피셔 모형에서 세대 수를 집단의 크기로 나누어 재면 병합이 아직 없을 확률이 같은 지수분포의 꼬리로 수렴한다는 것도 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sequence, limit-of-sequence, basic-limits, limit-of-sum-and-product, tail-of-a-sequence, squeeze-lemma, sequences-and-continuity, continuous-function, natural-logarithm, laws-of-logarithm, exponential-function, real-power, floor-function, binomial-coefficient, finite-product-of-reals, mathematical-induction, sum-over-a-finite-set, telescoping-sum, integral-on-an-open-set, expectation-with-respect-to-a-density, independence-and-samples-with-densities, gamma-and-beta-densities, ancestors-in-the-wright-fisher-model]
proof: full
sources:
  - ref: coop-population-genetics
    loc: "계통 i 개의 첫 병합까지의 시간과 그 연속시간 꼴 (Chapters/genetic_drift.tex:740–770), 공통 조상까지의 평균 시간 (같은 파일:811–834), 가지 길이의 합의 평균 (같은 파일:839–860)"
    checked: original
    note: "출처는 유전자 2N 개의 집단에서 세대를 단위로 재어 평균 4N(1 − 1/n) 과 1/i 의 합에 4N 을 곱한 값을 적는다. 이 항목의 시간은 집단의 크기로 나눈 것이므로 출처의 값을 2N 으로 나누면 (2)와 (3)의 평균이다. 반례 '표본을 두 배로 해도 시간이 두 배가 되지 않는 예'는 829–834줄과 857–859줄의 설명과 같은 발상이다. 출처는 표본이 커지면 공통 조상까지의 평균 시간이 4N 으로 다가가고, 가지 길이의 합의 평균은 아주 천천히 는다고 말한다."
  - ref: holsinger-population-genetics
    loc: "Mathematics of the coalescent: multiple alleles 절의 평균 시간 (coalescent.tex:225–254), A continuous time version of the coalescent 절 (같은 파일:273–306)"
    checked: original
    note: "225–254줄은 k 를 2 부터 m 까지 더해 평균 4N_e(1 − 1/m) 을 적는다. 273–306줄은 p 가 작을 때 (1 − p)^t 을 e 의 −pt 제곱으로 바꾸어 지수분포를 얻는다. 그 식 P(T = t) 에는 e 의 지수에 음의 부호가 빠져 있다. 바로 앞의 근사식에는 음의 부호가 있다. (4)는 이 근사를 극한으로 쓴 것이고, 한 세대에 병합이 둘 이상 일어날 확률도 넣어 센다."
  - ref: berestycki-coalescent
    loc: "2.1.1절 Definition (pp.32–33), Theorem 2.4 (pp.45–46)"
    checked: original
    note: "pp.32–33 은 조각 둘마다 비율 1 로 합쳐지는 과정을 정한다. 조각이 k 개이면 합쳐지는 비율은 k(k − 1)/2 이다. Theorem 2.4 는 시간을 N 배로 빠르게 한 라이트–피셔 모형의 조상 분할의 과정이 이 과정으로 분포수렴한다는 것이다. (4)는 그보다 약한 말로, 첫 병합이 아직 없을 확률의 극한만 말한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 유한한 표본공간에서 식을 전수 확인하고 설명의 거짓 문장 둘을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
밀도에 관한 확률 $P$, 기댓값 $\mathbb{E}$, 분산 $\operatorname{Var}$는 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이고, 곱밀도 $q_1 \otimes \cdots \otimes q_m$과 밀도의 뜻으로 독립은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이다. 비율이 $\lambda$인 지수밀도 $\gamma_{1,\lambda}$는 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이다. 이항계수 $C(k, 2)$는 [[binomial-coefficient|이항계수]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥함수]]의 것이며, 실수의 열의 곱(빈 곱은 $1$)은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. $C(k, 2) = \frac{k(k-1)}{2}$이다.

**병합 시간.** $n \ge 2$인 정수 $n$을 표본의 크기라 한다. $(0, \infty)^{n-1}$ 위의 곱밀도
$$
\gamma_{1,C(2,2)} \otimes \gamma_{1,C(3,2)} \otimes \cdots \otimes \gamma_{1,C(n,2)}
$$
에 관한 확률을 $P$로 쓴다. $2 \le k \le n$인 정수 $k$에 대하여 $(0, \infty)^{n-1}$의 점을 그 $k - 1$번째 성분으로 보내는 함수를 $T_k$라 하고, 계통이 $k$개인 동안의 **병합 시간**(coalescence time)이라 한다.
$$
\begin{aligned}
\tau_n &= T_2 + T_3 + \cdots + T_n, \\
L_n &= 2T_2 + 3T_3 + \cdots + nT_n
\end{aligned}
$$
으로 두고, $\tau_n$을 표본의 **공통 조상까지의 시간**(time to the most recent common ancestor), $L_n$을 **가지 길이의 합**(total branch length)이라 한다.

다음이 성립한다.

1. (병합 시간 하나하나) $T_2, \dots, T_n$은 밀도의 뜻으로 독립이고, $2 \le k \le n$이면 $T_k$는 지수밀도 $\gamma_{1,C(k,2)}$를 밀도로 가진다. 또
   $$
   \begin{aligned}
   \mathbb{E}(T_k) &= \frac{2}{k(k-1)}, \\
   \operatorname{Var}(T_k) &= \frac{4}{k^2(k-1)^2}
   \end{aligned}
   $$
   이고, $t \ge 0$이면 $P(T_k > t) = e^{-C(k,2)\,t}$이다.
2. (공통 조상까지의 시간)
   $$
   \begin{aligned}
   \mathbb{E}(\tau_n) &= 2\Bigl(1 - \frac{1}{n}\Bigr), \\
   \operatorname{Var}(\tau_n) &= \sum_{k=2}^{n} \frac{4}{k^2(k-1)^2}
   \end{aligned}
   $$
   이다.
3. (가지 길이의 합)
   $$
   \begin{aligned}
   \mathbb{E}(L_n) &= 2 \sum_{k=1}^{n-1} \frac{1}{k}, \\
   \operatorname{Var}(L_n) &= 4 \sum_{k=1}^{n-1} \frac{1}{k^2}
   \end{aligned}
   $$
   이다.
4. (라이트–피셔 모형과의 연결) $k$는 자연수이고 $t \ge 0$은 실수라 하자. 자연수 $M$에 대하여 $i$번째 항이 $1 - i/M$인 길이 $k - 1$인 열의 곱을 $\rho_{k,M}$으로 쓴다. $M \ge k$이면 $\rho_{k,M}^{\lfloor Mt \rfloor}$은 크기가 $M$인 라이트–피셔 모형에서 정해진 개체 $k$개의 $\lfloor Mt \rfloor$세대 전 조상이 모두 다를 확률이고([[ancestors-in-the-wright-fisher-model|라이트–피셔 모형의 조상]]),
   $$
   \lim_{M \to \infty} \rho_{k,M}^{\lfloor Mt \rfloor} = e^{-C(k,2)\,t}
   $$
   이다. $2 \le k \le n$이면 오른쪽은 (1)의 $P(T_k > t)$이다.
:::

:::english
The probability $P$, the expectation $\mathbb{E}$ and the variance $\operatorname{Var}$ with respect to a density are those of the entry on expectation and variance with respect to a density, and the product density $q_1 \otimes \cdots \otimes q_m$ and independence with densities are those of the entry on statistics independent with densities. The exponential density $\gamma_{1,\lambda}$ with rate $\lambda$ is that of the entry on gamma and beta densities. The binomial coefficient $C(k, 2)$ is that of the entry on binomial coefficients, the floor $\lfloor x \rfloor$ is that of the entry on the floor function, and the product of a list of real numbers (the empty product being $1$) is that of the entry on finite products of real numbers. We have $C(k, 2) = \frac{k(k-1)}{2}$.

**Coalescence times.** An integer $n \ge 2$ is called the sample size. Write $P$ for the probability with respect to the product density
$$
\gamma_{1,C(2,2)} \otimes \gamma_{1,C(3,2)} \otimes \cdots \otimes \gamma_{1,C(n,2)}
$$
on $(0, \infty)^{n-1}$. For an integer $k$ with $2 \le k \le n$, let $T_k$ be the function sending a point of $(0, \infty)^{n-1}$ to its $(k-1)$th component, and call it the **coalescence time** during which there are $k$ lineages. Put
$$
\begin{aligned}
\tau_n &= T_2 + T_3 + \cdots + T_n, \\
L_n &= 2T_2 + 3T_3 + \cdots + nT_n
\end{aligned}
$$
and call $\tau_n$ the **time to the most recent common ancestor** of the sample and $L_n$ the **total branch length**.

The following hold.

1. (Each coalescence time) $T_2, \dots, T_n$ are independent with densities, and for $2 \le k \le n$ the function $T_k$ has the exponential density $\gamma_{1,C(k,2)}$ as a density. Moreover
   $$
   \begin{aligned}
   \mathbb{E}(T_k) &= \frac{2}{k(k-1)}, \\
   \operatorname{Var}(T_k) &= \frac{4}{k^2(k-1)^2},
   \end{aligned}
   $$
   and $P(T_k > t) = e^{-C(k,2)\,t}$ for $t \ge 0$.
2. (Time to the most recent common ancestor)
   $$
   \begin{aligned}
   \mathbb{E}(\tau_n) &= 2\Bigl(1 - \frac{1}{n}\Bigr), \\
   \operatorname{Var}(\tau_n) &= \sum_{k=2}^{n} \frac{4}{k^2(k-1)^2}.
   \end{aligned}
   $$
3. (Total branch length)
   $$
   \begin{aligned}
   \mathbb{E}(L_n) &= 2 \sum_{k=1}^{n-1} \frac{1}{k}, \\
   \operatorname{Var}(L_n) &= 4 \sum_{k=1}^{n-1} \frac{1}{k^2}.
   \end{aligned}
   $$
4. (Connection with the Wright–Fisher model) Let $k$ be a natural number and $t \ge 0$ a real number. For a natural number $M$ write $\rho_{k,M}$ for the product of the list of length $k - 1$ whose $i$th term is $1 - i/M$. If $M \ge k$, then $\rho_{k,M}^{\lfloor Mt \rfloor}$ is the probability that in the Wright–Fisher model of size $M$ the ancestors of $k$ fixed individuals $\lfloor Mt \rfloor$ generations ago are all different (see the entry on ancestors in the Wright–Fisher model), and
   $$
   \lim_{M \to \infty} \rho_{k,M}^{\lfloor Mt \rfloor} = e^{-C(k,2)\,t}.
   $$
   If $2 \le k \le n$, then the right-hand side is $P(T_k > t)$ of (1).
:::

## 직관

[[coalescent-partition-chain|킹먼 병합 과정의 분할 연쇄]]는 표본의 계통이 합쳐지는 순서만 정합니다. 이 항목은 거기에 시간을 붙입니다. 계통이 $k$개이면 짝이 $C(k, 2)$개 있고, 짝마다 비율 $1$로 합쳐지려고 기다립니다. 그래서 가장 먼저 합쳐지는 짝을 기다리는 시간은 비율이 $C(k, 2)$인 지수분포로 둡니다. 계통이 많으면 금방 합쳐지고, 둘만 남으면 오래 기다립니다.

시간의 단위는 집단의 크기만큼의 세대입니다. (4)가 그 까닭을 말합니다. 크기가 $M$인 집단에서 $Mt$세대쯤 거슬러 갔을 때 아직 아무도 합쳐지지 않았을 확률은, $M$이 크면 $e^{-C(k,2)\,t}$에 가깝습니다. 여기서 보이는 것은 이 확률 하나의 극한입니다. 병합의 순서와 시간을 모두 담은 과정 전체가 수렴한다는 더 강한 정리는 이 항목에서 말하지 않습니다.

(2)와 (3)은 표본을 늘릴 때의 모습이 다릅니다. 공통 조상까지의 평균 시간은 표본이 아무리 커도 $2$를 넘지 않고, 그 가운데 $1$은 마지막 둘이 합쳐지는 $T_2$의 몫입니다. 가지 길이의 합의 평균은 표본이 커지면 계속 늘지만, 늘어나는 몫은 점점 작아집니다.

## 증명

:::idea
독립인 지수밀도의 평균과 분산을 더하면 (2)와 (3)이 나온다. (4)에서는 로그를 취해 $\lfloor Mt \rfloor \ln(1 - i/M)$을 위아래에서 누른다. 양쪽 모두 $-it$로 가고, $i$를 $1$부터 $k - 1$까지 더하면 $C(k, 2)$가 된다.
:::

:::hint
$\frac{1}{k(k-1)}$을 두 분수의 차로 써 보세요.
:::

:::hint
$1 - \frac{1}{x} \le \ln x \le x - 1$에 $x = 1 - \frac{i}{M}$을 넣으면 무엇이 나오나요?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "유한 합 항목", [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]을 "독립 항목", [[gamma-and-beta-densities|감마밀도와 베타밀도]]를 "감마 항목"이라 한다. $k \ge 1$이면 [[binomial-coefficient|이항계수]]의 (4)와 (2)에 의해 $2\,C(k, 2) = k\,C(k - 1, 1) = k(k - 1)$이다. $k \ge 2$이면 이것은 양수이다.

**(1)의 증명.** 감마 항목의 (3)에 의해 $\gamma_{1,C(k,2)}$는 $(0, \infty)$ 위의 밀도이므로 독립 항목의 (1)에 의해 곱밀도는 밀도이다. 독립 항목의 (5)의 (i)에 의해 $T_2, \dots, T_n$은 밀도의 뜻으로 독립이고 $T_k$는 $\gamma_{1,C(k,2)}$를 밀도로 가진다. 감마 항목의 (4)에서 $a = 1$, $\lambda = C(k, 2)$로 두면 기댓값 $1/\lambda$과 분산 $1/\lambda^2$을 얻고, 같은 항목의 (5)에 의해 $P(T_k > t) = e^{-\lambda t}$이다.

**(2)의 증명.** [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (1)의 (iii)과 (1)에 의해
$$
\begin{aligned}
\mathbb{E}(\tau_n) &= \sum_{k=2}^{n} \frac{2}{k(k-1)} \\
&= 2 \sum_{k=2}^{n} \Bigl(\frac{1}{k-1} - \frac{1}{k}\Bigr)
\end{aligned}
$$
이고, [[telescoping-sum|망원 합]]의 (2)에 의해 이것은 $2\bigl(1 - \frac{1}{n}\bigr)$이다. $(0, \infty)$ 위의 항등함수와 $T_k$는 연속이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii)에 의해 상자마다 적분가능하다. 따라서 독립 항목의 (4)의 (ii)에 의해 $\operatorname{Var}(\tau_n)$은 $T_k$의 분산의 합이다.

**(3)의 증명.** 같은 까닭으로
$$
\mathbb{E}(L_n) = \sum_{k=2}^{n} \frac{2k}{k(k-1)} = 2 \sum_{k=2}^{n} \frac{1}{k-1}
$$
이다. $h_k(u) = ku$로 정한 함수 $h_k : (0, \infty) \to \mathbb{R}$와 $kT_k$도 연속이고, 밀도에 관한 기댓값과 분산의 (3)의 (ii)에 의해 $\operatorname{Var}(kT_k) = k^2 \operatorname{Var}(T_k) = \frac{4}{(k-1)^2}$이다. 독립 항목의 (4)의 (ii)에 의해 $\operatorname{Var}(L_n) = \sum_{k=2}^{n} \frac{4}{(k-1)^2}$이다. 두 합에서 번호를 하나 당기면(유한 합 항목의 (3)과 (2)의 (i)) 진술의 식이다.

**(4)의 증명.** $M \ge k$라 하자. $\lfloor Mt \rfloor$는 $0$ 이상인 정수이므로 그 이상인 자연수 $r$을 잡을 수 있고, [[ancestors-in-the-wright-fisher-model|라이트–피셔 모형의 조상]]의 (2)의 (i)을 $s = \lfloor Mt \rfloor$로 쓰면 확률의 뜻이 나온다.

극한을 보인다. $1 \le i \le k - 1$이면 $0 < 1 - \frac{i}{M} < 1$이므로 $\rho_{k,M} > 0$이고, [[laws-of-logarithm|로그의 성질]]의 (1)과 (3), [[natural-logarithm|자연로그]]의 (1), [[mathematical-induction|수학적 귀납법]]에 의해
$$
\begin{aligned}
&\ln\bigl(\rho_{k,M}^{\lfloor Mt \rfloor}\bigr) \\
&\quad = \sum_{i=1}^{k-1} \lfloor Mt \rfloor \ln\Bigl(1 - \frac{i}{M}\Bigr)
\end{aligned}
$$
이다. 자연로그의 (6)에 의해
$$
-\frac{i}{M-i} \le \ln\Bigl(1 - \frac{i}{M}\Bigr) \le -\frac{i}{M}
$$
이고, [[floor-function|바닥함수]]의 (1)에 의해 $Mt - 1 < \lfloor Mt \rfloor \le Mt$이다. 따라서
$$
\begin{aligned}
-\frac{it}{1 - i/M} &\le \lfloor Mt \rfloor \ln\Bigl(1 - \frac{i}{M}\Bigr) \\
&\le -it + \frac{i}{M}
\end{aligned}
$$
이다. [[basic-limits|기본적인 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 사칙연산]]의 (4), (5)에 의해 $M \to \infty$일 때 양끝은 모두 $-it$로 수렴한다. $M \ge k$인 항만 보아도 된다는 것은 [[tail-of-a-sequence|수열의 꼬리]]의 (1)이다. [[squeeze-lemma|조임 정리]]의 (2)에 의해 가운데도 $-it$로 수렴하고, 극한의 사칙연산의 (1)을 되풀이하면 $i$에 대한 합은 $-t \sum_{i=1}^{k-1} i$로 수렴한다.

$1 \le i \le k - 1$에서 $i = C(i+1, 2) - C(i, 2)$이므로 망원 합의 (1)에 의해 $\sum_{i=1}^{k-1} i = C(k, 2) - C(1, 2) = C(k, 2)$이다($k = 1$이면 양쪽이 $0$이다). [[exponential-function|지수함수]]의 (2)에 의해 $\exp$는 연속이므로 [[sequences-and-continuity|수열과 연속]]의 (2)와 지수함수의 (1)에 의해 $\rho_{k,M}^{\lfloor Mt \rfloor}$은 $\exp(-C(k,2)\,t)$로 수렴한다. [[real-power|실수 지수의 거듭제곱]]의 (5)에 의해 이것은 $e^{-C(k,2)\,t}$이다.
:::

## 예시와 반례

:::example[표본이 다섯일 때]
$n = 5$이면 병합 시간의 평균은 $T_5$, $T_4$, $T_3$, $T_2$의 차례로 $\frac{1}{10}$, $\frac{1}{6}$, $\frac{1}{3}$, $1$입니다. 공통 조상까지의 평균 시간은 $2 \cdot \frac{4}{5} = \frac{8}{5}$이고, 이 가운데 $1$이 둘만 남은 뒤의 시간입니다. 가지 길이의 합의 평균은 $2\left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4}\right) = \frac{25}{6}$입니다.
:::

:::example[집단의 크기가 백일 때의 어림]
$M = 100$, $k = 4$, $t = 0.1$이라 합시다. $\lfloor Mt \rfloor = 10$이고 $\rho_{4,100} = 0.99 \cdot 0.98 \cdot 0.97 = 0.941094$이므로, 네 개체의 열 세대 전 조상이 모두 다를 확률은 $0.941094^{10} \approx 0.5449$입니다. $C(4, 2) = 6$이므로 (4)의 극한은 $e^{-0.6} \approx 0.5488$입니다.
:::

:::counterexample[세대 수를 집단의 크기에 맞추지 않으면 극한에 시간이 남지 않는 예]
세대 수를 $10$으로 못박고 $M$만 키워 봅시다. $\rho_{4,M}$은 $1$로 수렴하므로 $\rho_{4,M}^{10}$도 $1$로 수렴합니다. 집단이 크면 열 세대 안에는 거의 아무것도 합쳐지지 않는다는 말일 뿐입니다. 지수함수가 나오려면 세대 수도 $M$에 비례해 늘려야 합니다.
:::

:::counterexample[표본을 두 배로 해도 시간이 두 배가 되지 않는 예]
표본이 $10$이면 $\mathbb{E}(\tau_{10}) = 1.8$이고, $20$이면 $\mathbb{E}(\tau_{20}) = 1.9$입니다. 가지 길이의 합의 평균은 약 $5.66$에서 약 $7.10$으로 늡니다. 둘 다 두 배에 한참 못 미칩니다. 늘어난 표본은 대부분 금방 다른 계통과 합쳐지기 때문입니다.
:::

## 확인 질문

:::check[표본이 셋이면 공통 조상까지의 시간과 가지 길이의 합의 평균과 분산은?]
$T_3$의 평균은 $\frac{1}{3}$, $T_2$의 평균은 $1$이므로 $\mathbb{E}(\tau_3) = \frac{4}{3}$이고 $\mathbb{E}(L_3) = 2\left(1 + \frac{1}{2}\right) = 3$입니다. 분산은 $\operatorname{Var}(\tau_3) = 1 + \frac{1}{9} = \frac{10}{9}$, $\operatorname{Var}(L_3) = 4\left(1 + \frac{1}{4}\right) = 5$입니다.
:::

:::check[두 개체만 볼 때 (4)는 앞에서 구한 평균 세대 수와 맞는가?]
$k = 2$이면 극한은 $e^{-t}$이고, 이것은 평균이 $1$인 지수분포의 꼬리입니다. 시간 $1$은 $M$세대에 해당하므로 평균 $M$세대라는 [[ancestors-in-the-wright-fisher-model|라이트–피셔 모형의 조상]]의 (3)의 값과 맞습니다.
:::
