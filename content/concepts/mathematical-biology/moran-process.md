---
title: 모런 과정
title_en: The Moran Process
aliases: [모란 과정, 모런 모형, 상대 적합도, 변이형의 정착 확률, Moran process, Moran model, relative fitness, fixation probability of a mutant]
kind: theorem
field: mathematical-biology
msc: ["92D15", "60J10"]
level: undergrad
summary: 한 번에 한 개체가 복제되고 한 개체가 사라지는 집단의 모형을 출생–사망 연쇄로 정하고, 상대 적합도가 r 인 변이형이 집단 전체를 차지할 확률을 구한다. 이 확률은 r 이 커지면 커지고, 집단이 클 때 r 이 1 보다 크면 양수인 극한을, 아니면 0 을 극한으로 갖는다.
requires: [set, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sequence, limit-of-sequence, basic-limits, limit-of-sum-and-product, geometric-sequence-limit, squeeze-lemma, sum-over-a-finite-set, discrete-probability-space, first-hitting-path-space, absorbing-chain, fixation-in-birth-death-chains]
proof: full
sources:
  - ref: keller-ugurlu-moran-fixation
    loc: "1.1절 The classic Moran Process, 식 (1)–(3) (p.2), 1.1.1절 Symmetric case (pp.2–3), 1.1.2절 Asymmetric case (p.3), 1.1.3절 Moran fixation probabilities, 식 (4) (p.4)"
    checked: original
    note: "p.2 는 변이형과 야생형의 수가 정해진 집단에서 적합도 r 에 따라 복제할 개체를, 고르게 없어질 개체를 골라 식 (3)의 p+(j), p−(j) 를 적는다. 그 분모 1 + (r − 1) j/n 에 n 을 곱하면 이 항목의 rj + n − j 이다. 출처는 집단의 크기를 n, 변이형의 수를 j 로 쓰고 이 항목은 M 과 i 로 쓴다. 출처는 r^(−M_k) 이 마팅게일이라는 것과 선택 정지 정리로 식 (4)를 얻고, 이 항목은 출생–사망 연쇄의 정착 확률에서 얻는다. 1.1.1절의 제목은 r = 1 인데 본문 첫 문장은 'For r = 0' 으로 적혀 있다. 식 (1)과 (2)가 그 아래의 p+(j) = p−(j) 가 되는 것은 r = 1 일 때이다."
  - ref: berestycki-coalescent
    loc: "2.2.2절 The Moran and the Wright-Fisher models (p.44), 3.2.2절 Selective sweeps (p.86 의 모형, p.87 의 정착 확률)"
    checked: original
    note: "p.44 의 모런 모형은 개체마다 비율 1 의 지수분포를 따르는 수명을 갖는 연속시간 모형이고, 죽은 개체는 다른 개체의 자손으로 바뀐다. 이 항목은 한 번의 복제와 교체를 한 단계로 세고, 복제하는 개체와 없어지는 개체가 같은 것을 허락한다. p.86 은 유리한 유형 a 가 A 로 바뀌는 일을 확률 s 로 물리는 모런 모형을 두고, p.87 은 그 모형에서 a 가 집단 전체로 퍼질 확률 s/(1 − (1 − s)^N) 을 적는다. 이 값은 (3)의 식에서 i = 1, 1/r = 1 − s, M = N 으로 둔 것과 같다. 출처는 이어서 이 값이 s 가 1/N 에 견주어 크면 거의 s 이고 작으면 거의 1/N 이라고 말한다. (5)는 상대 적합도를 고정하고 집단의 크기만 키운 극한이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 요약의 과한 어림 표현, 흡수 상태 집합의 정의, 출처 메모의 절 번호를 고쳤다. 지휘자가 진술·증명과 반례의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$(p_i)$, $(q_i)$의 출생–사망 연쇄와 정착 확률은 [[fixation-in-birth-death-chains|출생–사망 연쇄의 정착 확률]]의 것이고, 흡수 상태의 집합 $A_P$는 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이다. 첫 도달 경로 공간의 확률 $P_i^{A_P}$와 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이다. 아래에서 $M$은 자연수이고 $r$은 양의 실수이다.

**모런 과정.** 개체 $M$개로 이루어진 집단에서 개체마다 **변이형**(mutant)이거나 **야생형**(wild type)이다. 개체마다 양수인 **적합도**(fitness)를 주는데, 변이형은 $r$, 야생형은 $1$이다. $r$을 변이형의 **상대 적합도**(relative fitness)라 하고, $r = 1$이면 **중립**(neutral)이라 한다. 한 단계에 개체 하나를 적합도에 비례하는 확률로 골라 복제하고, 그와 독립으로 개체 하나를 고르게 골라 그 자리를 복제된 개체로 바꾼다. 같은 개체가 두 번 골라질 수도 있고, 그러면 집단은 그대로이다.

$0 \le i \le M$인 정수 $i$에 대하여 $F_i = ri + M - i$로 두면 $F_i > 0$이다.
$$
\begin{aligned}
p_i &= \frac{ri}{F_i} \cdot \frac{M - i}{M}, \\
q_i &= \frac{M - i}{F_i} \cdot \frac{i}{M}
\end{aligned}
$$
로 정한다. $1 \le i \le M - 1$에서의 $(p_i)$, $(q_i)$의 출생–사망 연쇄를 크기가 $M$이고 상대 적합도가 $r$인 **모런 과정**(Moran process)이라 한다. 상태 $i + 1$은 변이형이 $i$개인 것을 뜻한다. 그 전이행렬을 $P$로 쓰고, 변이형 $i$개에서 출발할 때의 정착 확률 $P_{i+1}^{A_P}(X_T = M + 1)$을 $w_i^{(M)}(r)$로 쓴다.

다음이 성립한다.

1. (모형) $0 \le i \le M$이고 $S$가 원소를 $i$개 갖는 $\{1, \dots, M\}$의 부분집합이라 하자($S$는 변이형인 개체의 집합이다). $x \in S$이면 $f(x) = r$, $x \in \{1, \dots, M\} - S$이면 $f(x) = 1$로 두고, $\{1, \dots, M\} \times \{1, \dots, M\}$ 위에서
   $$
   m(x, y) = \frac{f(x)}{F_i} \cdot \frac{1}{M}
   $$
   로 정하면 $m$은 확률 질량 함수이다. 결과 $(x, y)$에서 개체 $y$의 유형을 개체 $x$의 유형으로 바꾼 뒤의 변이형의 수는, 확률 $p_i$로 $i + 1$, 확률 $q_i$로 $i - 1$, 확률 $1 - p_i - q_i$로 $i$이다.
2. (출생–사망 연쇄의 조건) $1 \le i \le M - 1$이면 $p_i > 0$, $q_i > 0$, $p_i + q_i < 1$이고 $\dfrac{q_i}{p_i} = \dfrac{1}{r}$이다.
3. (정착 확률) $\rho = \dfrac{1}{r}$로 두면 $0 \le i \le M$에서
   $$
   w_i^{(M)}(r) = \begin{cases} \dfrac{i}{M} & (r = 1), \\[1ex] \dfrac{1 - \rho^i}{1 - \rho^M} & (r \ne 1) \end{cases}
   $$
   이다.
4. (적합도에 대한 증가) $1 \le i \le M - 1$이고 $0 < r < r'$이면 $w_i^{(M)}(r) < w_i^{(M)}(r')$이다. 따라서 $1 \le i \le M - 1$일 때 $r > 1$이면 $w_i^{(M)}(r) > \dfrac{i}{M}$이고, $r < 1$이면 $w_i^{(M)}(r) < \dfrac{i}{M}$이다.
5. (큰 집단) 자연수 $i$를 고정하자. $n$번째 항이 $w_i^{(i+n)}(r)$인 수열은 $r > 1$이면 $1 - \dfrac{1}{r^i}$로, $r \le 1$이면 $0$으로 수렴한다. 특히 변이형 하나에서 출발할 때의 정착 확률은 집단의 크기가 커지면 $r > 1$일 때 $1 - \dfrac{1}{r}$로 다가간다.
:::

:::english
The birth–death chain of $(p_i)$, $(q_i)$ and fixation probabilities are as in the entry on fixation in birth–death chains, and the set $A_P$ of absorbing states is as in the entry on absorbing states and absorbing chains. The probability $P_i^{A_P}$ on the first-hitting path space and the state reached $X_T$ are as in the entry on first-hitting path spaces. Below, $M$ is a natural number and $r$ is a positive real number.

**The Moran process.** In a population of $M$ individuals each individual is either a **mutant** or of **wild type**. Each individual is given a positive **fitness**: $r$ for a mutant and $1$ for the wild type. The number $r$ is called the **relative fitness** of the mutants, and the case $r = 1$ is called **neutral**. In one step an individual is chosen with probability proportional to fitness and copied, and, independently, an individual is chosen uniformly and its place is taken by the copy. The same individual may be chosen both times, and then the population does not change.

For an integer $i$ with $0 \le i \le M$ put $F_i = ri + M - i$; then $F_i > 0$. Define
$$
\begin{aligned}
p_i &= \frac{ri}{F_i} \cdot \frac{M - i}{M}, \\
q_i &= \frac{M - i}{F_i} \cdot \frac{i}{M}.
\end{aligned}
$$
The birth–death chain of $(p_i)$, $(q_i)$, $1 \le i \le M - 1$, is called the **Moran process** of size $M$ and relative fitness $r$. State $i + 1$ means that there are $i$ mutants. Write $P$ for its transition matrix and $w_i^{(M)}(r)$ for the fixation probability $P_{i+1}^{A_P}(X_T = M + 1)$ starting from $i$ mutants.

The following hold.

1. (The model) Let $0 \le i \le M$ and let $S$ be a subset of $\{1, \dots, M\}$ with $i$ elements (the set of mutants). Put $f(x) = r$ if $x \in S$ and $f(x) = 1$ if $x \in \{1, \dots, M\} - S$, and define
   $$
   m(x, y) = \frac{f(x)}{F_i} \cdot \frac{1}{M}
   $$
   on $\{1, \dots, M\} \times \{1, \dots, M\}$. Then $m$ is a probability mass function. After changing the type of individual $y$ to the type of individual $x$ at the outcome $(x, y)$, the number of mutants is $i + 1$ with probability $p_i$, $i - 1$ with probability $q_i$, and $i$ with probability $1 - p_i - q_i$.
2. (Conditions for a birth–death chain) If $1 \le i \le M - 1$, then $p_i > 0$, $q_i > 0$, $p_i + q_i < 1$ and $\dfrac{q_i}{p_i} = \dfrac{1}{r}$.
3. (Fixation probability) With $\rho = \dfrac{1}{r}$, for $0 \le i \le M$
   $$
   w_i^{(M)}(r) = \begin{cases} \dfrac{i}{M} & (r = 1), \\[1ex] \dfrac{1 - \rho^i}{1 - \rho^M} & (r \ne 1). \end{cases}
   $$
4. (Monotonicity in the fitness) If $1 \le i \le M - 1$ and $0 < r < r'$, then $w_i^{(M)}(r) < w_i^{(M)}(r')$. Hence, for $1 \le i \le M - 1$, $w_i^{(M)}(r) > \dfrac{i}{M}$ if $r > 1$, and $w_i^{(M)}(r) < \dfrac{i}{M}$ if $r < 1$.
5. (Large populations) Fix a natural number $i$. The sequence whose $n$th term is $w_i^{(i+n)}(r)$ converges to $1 - \dfrac{1}{r^i}$ if $r > 1$ and to $0$ if $r \le 1$. In particular, if $r > 1$, the fixation probability starting from one mutant approaches $1 - \dfrac{1}{r}$ as the size of the population grows.
:::

## 직관

[[wright-fisher-chain|라이트–피셔 모형]]에서는 한 세대가 한꺼번에 바뀝니다. 모런 과정에서는 한 번에 한 자리만 바뀝니다. 의자가 $M$개인 방에서 한 사람이 자기와 같은 편을 하나 불러들이고, 무작위로 고른 한 자리의 사람이 그에게 자리를 내주는 것과 같습니다. 불러들일 사람을 고를 때 변이형에게 가중치 $r$을 주는 것이 적합도입니다. 여기서 적합도는 복제할 개체로 골라질 확률을 정하는 가중치일 뿐이고, 그 밖의 뜻은 없습니다.

변이형이 늘려면 변이형이 복제되고 야생형이 사라져야 하고, 줄려면 그 반대여야 합니다. 두 경우에 모두 변이형 하나와 야생형 하나가 나오므로, 늘 확률과 줄 확률의 비는 가중치의 비 $r : 1$이고 지금 몇 개인지에 달려 있지 않습니다. 그래서 정착 확률은 한 판에 이길 확률과 질 확률의 비가 $r : 1$인 도박과 같은 식입니다.

(5)는 집단이 아주 클 때를 말합니다. 중립이면 하나뿐인 변이형이 정착할 확률 $\frac{1}{M}$은 $0$으로 가지만, $r$이 $1$보다 크면 $1 - \frac{1}{r}$ 아래로 내려가지 않습니다. 그래도 이 값은 $1$보다 작습니다. 수가 적을 때 우연히 사라질 위험이 남기 때문입니다.

## 증명

:::idea
비 $q_i/p_i$가 $i$와 상관없이 $1/r$이므로 출생–사망 연쇄의 정착 확률의 (3)을 쓴다. (4)는 그 항목의 비교에서, (5)는 등비수열의 극한에서 나온다.
:::

:::hint
$p_i$와 $q_i$를 나누어 보면 무엇이 지워지나요?
:::

:::hint
$r < 1$일 때의 극한은 분자와 분모에 $r^M$을 곱하면 잘 보입니다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "유한 합 항목"이라 한다. $0 \le i \le M$이면 $ri \ge 0$, $M - i \ge 0$이고 둘이 함께 $0$일 수는 없으므로 $F_i > 0$이다.

**(1)의 증명.** 유한 합 항목의 (5)의 (ii)와 (4)의 (iv)에 의해 $\sum_{x=1}^{M} f(x) = ri + (M - i) = F_i$이다. 부분집합 $B, C \subseteq \{1, \dots, M\}$에 대하여 같은 항목의 (8)과 (4)에 의해
$$
\begin{aligned}
&\sum_{(x, y) \in B \times C} m(x, y) \\
&\quad = \frac{1}{F_i} \Bigl( \sum_{x \in B} f(x) \Bigr) \frac{|C|}{M}
\end{aligned}
$$
이다. $B = C = \{1, \dots, M\}$으로 두면 합이 $1$이고 $m$의 값은 양수이므로, [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $m$은 확률 질량 함수이다.

$S^c = \{1, \dots, M\} - S$로 쓰자. $y$의 유형을 $x$의 유형으로 바꾸면, $(x, y) \in S \times S^c$일 때 변이형이 하나 늘고, $(x, y) \in S^c \times S$일 때 하나 줄며, $x$와 $y$의 유형이 같으면 그대로이다. 위의 식에서 첫째 경우의 확률은 $\frac{ri}{F_i} \cdot \frac{M - i}{M} = p_i$, 둘째 경우의 확률은 $\frac{M - i}{F_i} \cdot \frac{i}{M} = q_i$이고, 세 경우는 서로소이며 전체를 덮으므로 나머지 확률은 $1 - p_i - q_i$이다.

**(2)의 증명.** $1 \le i \le M - 1$이면 $i > 0$, $M - i > 0$이므로 $p_i > 0$, $q_i > 0$이다. (1)의 공간에서 $S \ne \emptyset$이므로 $S \times S$의 확률은 양수이고, 따라서 $1 - p_i - q_i > 0$이다. 또 $p_i = r\, q_i$이므로 $\frac{q_i}{p_i} = \frac{1}{r}$이다.

**(3)의 증명.** (2)에 의해 비가 모두 $\rho = \frac{1}{r} > 0$이고, $\rho = 1$인 것은 정확히 $r = 1$일 때이다. [[fixation-in-birth-death-chains|출생–사망 연쇄의 정착 확률]]의 (3)이 진술의 식이다.

**(4)의 증명.** $0 < r < r'$이면 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해 $\frac{1}{r'} < \frac{1}{r}$이다. $1 \le i \le M - 1$인 $i$가 있으므로 $M \ge 2$이고, 비를 견줄 $k$가 적어도 하나 있다. (2)와 출생–사망 연쇄의 정착 확률의 (4)에 의해 $w_i^{(M)}(r) < w_i^{(M)}(r')$이다. 둘째 문장은 (3)의 $w_i^{(M)}(1) = \frac{i}{M}$과 견준 것이다.

**(5)의 증명.** $r > 1$이면 $0 < \rho < 1$이고, [[geometric-sequence-limit|등비수열의 극한]]의 (1)과 [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 $\rho^{i+n} = \rho^i \rho^n$은 $0$으로 수렴한다. $1 - \rho^{i+n}$은 $0$이 아니고 $1$로 수렴하므로, 극한의 사칙연산의 (4)에 의해 $\frac{1 - \rho^i}{1 - \rho^{i+n}}$은 $1 - \rho^i$으로 수렴한다. [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $\rho^i = \frac{1}{r^i}$이다.

$r = 1$이면 $0 \le \frac{i}{i + n} \le \frac{i}{n}$이고, [[basic-limits|기본적인 극한]]의 (2)와 극한의 사칙연산의 (5)에 의해 $\frac{i}{n}$은 $0$으로 수렴하므로 [[squeeze-lemma|조임 정리]]의 (1)에 의해 $\frac{i}{i + n}$도 $0$으로 수렴한다.

$r < 1$이라 하자. $M = i + n$으로 두고 (3)의 분자와 분모에 $r^M$을 곱하면 $\rho^i r^M = r^{M - i} = r^n$, $\rho^M r^M = 1$이므로
$$
\begin{aligned}
w_i^{(i+n)}(r) &= \frac{r^{i+n} - r^n}{r^{i+n} - 1} \\
&= r^n \cdot \frac{1 - r^i}{1 - r^{i+n}}
\end{aligned}
$$
이다. $0 < r < 1$이므로 $r^n$은 $0$으로, $1 - r^{i+n}$은 $1$로 수렴하고, 극한의 사칙연산의 (4)와 (3)에 의해 오른쪽은 $0 \cdot (1 - r^i) = 0$으로 수렴한다.
:::

## 예시와 반례

:::example[크기 6, 상대 적합도 3/2]
$\rho = \frac{2}{3}$이고 $1 - \rho^6 = 1 - \frac{64}{729} = \frac{665}{729}$입니다. 변이형 하나에서 출발하면
$$
w_1^{(6)}\bigl(\tfrac{3}{2}\bigr) = \frac{1/3}{665/729} = \frac{243}{665} \approx 0.365
$$
입니다. 중립일 때의 $\frac{1}{6} \approx 0.167$보다 크고, (5)의 극한 $1 - \frac{2}{3} = \frac{1}{3}$보다도 조금 큽니다. 분모 $1 - \rho^M$이 $1$보다 작기 때문입니다.
:::

:::counterexample[두 배로 유리한 변이형이 사라지는 일]
$r = 2$이면 변이형은 야생형보다 두 배의 가중치로 복제됩니다. 그래도 $M = 10$인 집단에서 변이형 하나가 정착할 확률은
$$
w_1^{(10)}(2) = \frac{1/2}{1 - 1/1024} = \frac{512}{1023}
$$
입니다. 절반을 겨우 넘으므로, 거의 절반의 확률($\frac{511}{1023}$)로 사라집니다. "유리한 유형은 반드시 퍼진다"는 이 모형에서 참이 아닙니다.
:::

## 확인 질문

:::check[상대 적합도 3 인 변이형과 야생형이 하나씩 있을 때, 정의에서 바로 정착 확률을 구하면?]
$M = 2$, $i = 1$이고 $F_1 = 3 + 1 = 4$이므로 $p_1 = \frac{3}{4} \cdot \frac{1}{2} = \frac{3}{8}$, $q_1 = \frac{1}{4} \cdot \frac{1}{2} = \frac{1}{8}$입니다. 처음 떠날 때 위로 갈 확률은 $\frac{3/8}{3/8 + 1/8} = \frac{3}{4}$입니다. (3)의 식도 $\frac{1 - 1/3}{1 - 1/9} = \frac{2/3}{8/9} = \frac{3}{4}$로 같습니다.
:::

:::check[두 유형의 이름을 맞바꾸면 정착 확률의 식은 어떻게 되는가?]
야생형 쪽에서 보면 가중치의 비는 $\frac{1}{r}$이고 처음 수는 $M - i$입니다. 야생형이 집단 전체를 차지하는 것은 변이형이 사라지는 것이므로 $1 - w_i^{(M)}(r) = w_{M-i}^{(M)}\left(\frac{1}{r}\right)$이어야 합니다. $r \ne 1$일 때 (3)으로 확인하면 왼쪽은 $\frac{\rho^i - \rho^M}{1 - \rho^M}$이고, 분자와 분모에 $r^M$을 곱하면 $\frac{r^{M-i} - 1}{r^M - 1}$입니다. 이것이 오른쪽입니다. $r = 1$이면 $1 - \frac{i}{M} = \frac{M - i}{M}$입니다.
:::
