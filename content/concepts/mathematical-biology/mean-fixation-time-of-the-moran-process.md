---
title: 중립 모런 과정의 평균 흡수 시간
title_en: Mean Absorption Time of the Neutral Moran Process
aliases: [모런 과정의 평균 정착 시간, 중립 모런 과정, mean absorption time, mean fixation time, neutral Moran process]
kind: theorem
field: mathematical-biology
msc: ["92D15", "60J10"]
level: undergrad
summary: 두 유형의 적합도가 같은 모런 과정에서 한 유형이 사라질 때까지 걸리는 단계 수의 평균을 유한 합으로 구하고, 처음의 두 유형의 수가 i 와 M − i 일 때 이 평균이 i(M − i) 의 2 배 이상이고 M²/(2(M − 1)) 배 이하라는 것을 보인다.
requires: [set, function, finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, finite-sum-of-reals, sum-of-integers-and-squares, first-hitting-path-space, absorbing-chain, fixation-in-birth-death-chains, moran-process, gamblers-ruin]
proof: full
sources:
  - ref: keller-ugurlu-moran-fixation
    loc: "1.1.1절 Symmetric case r = 1 (pp.2–3)"
    checked: original
    note: "출처는 r = 1 일 때 p+(j) = p−(j) = (j/n)((n − j)/n) 이라는 것을 적고(p.2), 흡수 시각 T 가 확률 1 로 유한하다는 것을 써서 정착 확률 i/n 을 구한다(p.3). 이 항목은 그 T 의 평균을 구한다. 평균의 식과 어림의 증명은 출생–사망 연쇄의 정착 확률의 (5)에 후보를 대입하는 계산이다."
  - ref: berestycki-coalescent
    loc: "2.2.4절 Theorem 2.8 의 식 (37)과 그 증명 (p.52)"
    checked: original
    note: "출처는 비율 p 에서 출발해 한 유형이 사라질 때까지의 시간의 평균을 −N(p log p + (1 − p) log(1 − p)) 로 어림한다. 식은 라이트–피셔 모형의 것으로 적혀 있지만, 증명에 나오는 2T_N/N 은 Theorem 2.3 에서 연속시간 모런 모형의 시간을 바꾸는 척도이다. 그 모형에서는 단위 시간에 교체가 평균 N 번 일어나므로, 단계 수로 세는 (1)을 M 으로 나눈 값이 이 어림과 견줄 것이다. (1)은 어림이 아니라 모든 M 에서 성립하는 식이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 요약의 과한 어림 표현, 흡수 상태 집합의 정의, 출처 메모의 절 번호를 고쳤다. 지휘자가 진술·증명과 반례의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
크기가 $M$인 모런 과정과 중립은 [[moran-process|모런 과정]]의 것이고, 흡수 상태의 집합 $A_P$는 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이다. 첫 도달 경로 공간의 기댓값 $\mathbb{E}_i^{A_P}$와 도달 시각 $T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이다. 유한 합 $\sum_{j=m}^{n}$과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 아래에서 $M$은 $2$ 이상인 정수이고 $P$는 크기가 $M$인 중립 모런 과정, 곧 상대 적합도가 $1$인 모런 과정의 전이행렬이다. $1 \le i \le M - 1$인 정수 $i$에 대하여
$$
t_i = \mathbb{E}_{i+1}^{A_P}(T)
$$
로 쓴다. 곧 변이형 $i$개에서 출발해 한 유형이 사라질 때까지 걸리는 단계 수의 평균이다.

다음이 성립한다. 아래에서 $1 \le i \le M - 1$이다.

1. (평균 흡수 시간)
   $$
   t_i = M \Bigl( \sum_{j=1}^{i} \frac{M - i}{M - j} + \sum_{j=i+1}^{M-1} \frac{i}{j} \Bigr)
   $$
   이다.
2. (대칭과 변이형 하나) $t_{M-i} = t_i$이고
   $$
   t_1 = M \sum_{j=1}^{M-1} \frac{1}{j}
   $$
   이다.
3. (어림)
   $$
   \begin{aligned}
   2i(M - i) &\le t_i \\
   &\le \frac{M^2}{2(M - 1)}\, i(M - i)
   \end{aligned}
   $$
   이다.
:::

:::english
The Moran process of size $M$ and the word neutral are as in the entry on the Moran process, and the set $A_P$ of absorbing states is as in the entry on absorbing states and absorbing chains. The expectation $\mathbb{E}_i^{A_P}$ on the first-hitting path space and the hitting time $T$ are as in the entry on first-hitting path spaces. Finite sums $\sum_{j=m}^{n}$ and empty sums are as in the entry on finite sums of real numbers. Below, $M$ is an integer $\ge 2$ and $P$ is the transition matrix of the neutral Moran process of size $M$, that is, of the Moran process with relative fitness $1$. For an integer $i$ with $1 \le i \le M - 1$ write
$$
t_i = \mathbb{E}_{i+1}^{A_P}(T),
$$
the mean number of steps until one of the types is lost, starting from $i$ mutants.

The following hold, where $1 \le i \le M - 1$.

1. (Mean absorption time)
   $$
   t_i = M \Bigl( \sum_{j=1}^{i} \frac{M - i}{M - j} + \sum_{j=i+1}^{M-1} \frac{i}{j} \Bigr).
   $$
2. (Symmetry, and one mutant) $t_{M-i} = t_i$, and
   $$
   t_1 = M \sum_{j=1}^{M-1} \frac{1}{j}.
   $$
3. (Bounds)
   $$
   \begin{aligned}
   2i(M - i) &\le t_i \\
   &\le \frac{M^2}{2(M - 1)}\, i(M - i)
   \end{aligned}.
   $$
:::

## 직관

중립 모런 과정은 공정한 걸음입니다. 위로 갈 확률과 아래로 갈 확률이 같으므로 정착 확률은 [[gamblers-ruin|공정한 도박]]의 $\frac{i}{M}$과 같습니다. 그런데 걸리는 시간은 다릅니다. 변이형이 $i$개일 때 수가 바뀔 확률은 $\frac{2i(M - i)}{M^2}$이고, 이것은 가장 클 때도 $\frac{1}{2}$이므로 평균으로 적어도 절반의 단계는 헛걸음입니다. 변이형이 하나뿐이면 수가 바뀔 확률은 $\frac{2(M-1)}{M^2}$으로, $M$이 크면 아주 작습니다.

이 걸음은 양 끝에 가까울수록 느려집니다. 끈적끈적한 바닥 위를 걷는데 벽 가까이가 더 끈적거리는 셈입니다. (1)의 합은 칸 $j$마다 그곳을 떠날 때까지의 시간을 얼마나 자주 들르는지로 가중해 더한 것입니다.

(3)은 이 평균이 $i(M - i)$의 $2$배와 $\frac{M^2}{2(M - 1)}$배 사이에 있음을 말합니다. $M$이 크면 뒤의 수는 $\frac{M}{2}$에 가깝습니다. 처음에 반반이면 평균이 적어도 $\frac{M^2}{2}$단계입니다. 한 단계에 한 자리만 바뀌므로 $M$단계를 한 세대쯤으로 여기면 적어도 $\frac{M}{2}$세대입니다. 세대 수로 세면 $M$에 비례하는 크기이고, 이것은 [[decay-of-heterozygosity|이형접합도의 감소]]의 (4)에서 라이트–피셔 모형이 반반에서 출발할 때의 아래쪽 어림 $M$과 같은 꼴입니다.

## 증명

:::idea
후보를 식으로 두고 이웃한 값의 차를 계산하면 차의 차가 $-\frac{M^2}{i(M - i)}$이 된다. 출생–사망 연쇄의 평균 시간을 정하는 식이 바로 이것이다. (3)은 (1)의 항마다 $\frac{M^2}{j(M - j)}$을 묶어 내고 그 값을 위아래로 누른다.
:::

:::hint
$r = 1$이면 $p_i = q_i = \frac{i(M-i)}{M^2}$입니다. [[fixation-in-birth-death-chains|출생–사망 연쇄의 정착 확률]]의 (5)의 식을 $e(i+1) - 2e(i) + e(i-1)$로 적어 보세요.
:::

:::hint
$1 \le j \le M - 1$에서 $j(M - j)$의 가장 작은 값과 위에서 누르는 값은 무엇인가요?
:::

:::proof
$r = 1$이면 [[moran-process|모런 과정]]의 $F_i$는 $M$이므로 $1 \le i \le M - 1$에서 $p_i = q_i = \frac{i(M - i)}{M^2}$이다.

**(1)의 증명.** $0 \le i \le M - 1$인 정수 $i$에 대하여
$$
\begin{gathered}
a_i = \sum_{j=1}^{i} \frac{1}{M - j}, \qquad b_i = \sum_{j=i+1}^{M-1} \frac{1}{j}, \\
e(i) = M \bigl( (M - i)\, a_i + i\, b_i \bigr)
\end{gathered}
$$
로 두고 $e(M) = 0$으로 둔다. $a_0$과 $b_{M-1}$은 빈 합 $0$이고, $e(0) = 0$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해 $1 \le i \le M - 1$에서 $e(i)$는 진술의 오른쪽이다.

$0 \le i \le M - 1$이면
$$
e(i + 1) - e(i) = M (b_i - a_i)
$$
임을 보인다. $i \le M - 2$이면 합의 한 항을 떼어 $a_{i+1} = a_i + \frac{1}{M - i - 1}$, $b_{i+1} = b_i - \frac{1}{i + 1}$이므로
$$
\begin{aligned}
\frac{e(i + 1)}{M} &= (M - i - 1)\, a_i + 1 \\
&\qquad + (i + 1)\, b_i - 1
\end{aligned}
$$
이고, 여기서 $\frac{e(i)}{M} = (M - i)\, a_i + i\, b_i$를 빼면 $b_i - a_i$이다. $i = M - 1$이면 $b_{M-1} = 0$이고 $e(M - 1) = M a_{M-1}$이므로 $e(M) - e(M - 1) = -M a_{M-1} = M(b_{M-1} - a_{M-1})$이다.

따라서 $1 \le i \le M - 1$이면
$$
\begin{aligned}
&\bigl(e(i + 1) - e(i)\bigr) - \bigl(e(i) - e(i - 1)\bigr) \\
&\ = M \bigl( (b_i - b_{i-1}) - (a_i - a_{i-1}) \bigr) \\
&\ = -M \Bigl( \frac{1}{i} + \frac{1}{M - i} \Bigr) \\
&\ = -\frac{M^2}{i(M - i)}
\end{aligned}
$$
이다. 양변에 $-p_i = -q_i = -\frac{i(M - i)}{M^2}$을 곱하면
$$
\begin{aligned}
&p_i \bigl(e(i) - e(i + 1)\bigr) \\
&\quad + q_i \bigl(e(i) - e(i - 1)\bigr) = 1
\end{aligned}
$$
이다. $e(0) = e(M) = 0$이므로 [[fixation-in-birth-death-chains|출생–사망 연쇄의 정착 확률]]의 (5)에 의해 $t_i = e(i)$이다.

**(2)의 증명.** (1)의 식에서 $i$를 $M - i$로 바꾸면
$$
\begin{aligned}
t_{M-i} &= M \Bigl( \sum_{j=1}^{M-i} \frac{i}{M - j} \\
&\qquad + \sum_{j=M-i+1}^{M-1} \frac{M - i}{j} \Bigr)
\end{aligned}
$$
이다. 유한집합 위의 합의 (3)으로 $j$를 $M - j$로 바꾸면 첫 합은 $\sum_{j=i}^{M-1} \frac{i}{j}$, 둘째 합은 $\sum_{j=1}^{i-1} \frac{M - i}{M - j}$이다. 첫 합의 $j = i$인 항은 $1$이고, 이것은 (1)의 첫 합의 $j = i$인 항 $\frac{M - i}{M - i}$와 같다. 그 항을 둘째 합으로 옮기면 $t_i$의 식이다.

(1)에서 $i = 1$로 두면 첫 합은 $\frac{M - 1}{M - 1} = 1 = \frac{1}{1}$이고 둘째 합은 $\sum_{j=2}^{M-1} \frac{1}{j}$이므로 $t_1 = M \sum_{j=1}^{M-1} \frac{1}{j}$이다.

**(3)의 증명.** $1 \le j \le M - 1$인 정수 $j$에 대하여
$$
g_j = \begin{cases} \dfrac{j(M - i)}{M} & (j \le i), \\[1ex] \dfrac{i(M - j)}{M} & (j > i) \end{cases}
$$
로 두면 $g_j > 0$이고, $j \le i$이면 $M \cdot \frac{M - i}{M - j} = g_j \cdot \frac{M^2}{j(M - j)}$, $j > i$이면 $M \cdot \frac{i}{j} = g_j \cdot \frac{M^2}{j(M - j)}$이다. 따라서 (1)에 의해
$$
t_i = \sum_{j=1}^{M-1} g_j \cdot \frac{M^2}{j(M - j)}
$$
이다.

$M^2 - 4j(M - j) = (M - 2j)^2 \ge 0$이고 $j(M - j) - (M - 1) = (j - 1)(M - 1 - j) \ge 0$이므로 $M - 1 \le j(M - j) \le \frac{M^2}{4}$이고,
$$
4 \le \frac{M^2}{j(M - j)} \le \frac{M^2}{M - 1}
$$
이다. 또 [[sum-of-integers-and-squares|정수의 합과 제곱의 합]]의 (1)에 의해 $\sum_{j=1}^{i} j = \frac{i(i + 1)}{2}$이고, $j$를 $M - j$로 바꾸면 $\sum_{j=i+1}^{M-1} (M - j) = \sum_{j=1}^{M-1-i} j = \frac{(M - 1 - i)(M - i)}{2}$이므로
$$
\begin{aligned}
\sum_{j=1}^{M-1} g_j &= \frac{i(M - i)}{2M} \bigl( (i + 1) \\
&\qquad + (M - 1 - i) \bigr) \\
&= \frac{i(M - i)}{2}
\end{aligned}
$$
이다. 유한집합 위의 합의 (4)에 의해 $t_i$는 $4 \cdot \frac{i(M - i)}{2}$ 이상이고 $\frac{M^2}{M - 1} \cdot \frac{i(M - i)}{2}$ 이하이다.
:::

## 예시와 반례

:::example[개체가 여섯인 집단]
$M = 6$이면 (2)에 의해
$$
\begin{aligned}
t_1 = t_5 &= 6 \Bigl( 1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5} \Bigr) \\
&= \frac{137}{10}
\end{aligned}
$$
이고, (1)에 의해 $t_2 = t_4 = \frac{101}{5}$, $t_3 = \frac{111}{5}$입니다. 예를 들어 $t_3 = 6\left(\frac{3}{5} + \frac{3}{4} + 1 + \frac{3}{4} + \frac{3}{5}\right) = 6 \cdot \frac{37}{10}$입니다. (3)의 어림은 $i = 3$에서 $18 \le 22.2 \le 32.4$이고, $i = 1$에서 $10 \le 13.7 \le 18$입니다.
:::

:::counterexample[정착 확률이 같아도 걸리는 시간은 다른 예]
$M = 6$에서 공정한 도박과 중립 모런 과정은 $1$에서 출발할 때의 정착 확률이 모두 $\frac{1}{6}$입니다. 그런데 공정한 도박이 끝날 때까지의 평균은 [[gamblers-ruin|도박꾼의 파산]]의 (3)에 의해 $1 \cdot 5 = 5$이고, 중립 모런 과정의 평균은 $13.7$입니다. 가운데 $3$에서 출발하면 $9$와 $22.2$입니다.
:::

## 확인 질문

:::check[개체가 둘뿐이면 평균은 얼마인가?]
$M = 2$, $i = 1$이면 (2)에 의해 $t_1 = 2 \cdot 1 = 2$입니다. 직접 보아도 그렇습니다. 한 단계에 수가 바뀔 확률이 $\frac{2 \cdot 1 \cdot 1}{4} = \frac{1}{2}$이고 바뀌면 바로 끝나므로, 처음 바뀔 때까지의 시행 횟수의 평균은 $2$입니다. (3)의 양쪽도 $2 \le 2 \le 2$입니다.
:::

:::check[개체가 다섯일 때 변이형 하나에서와 둘에서의 평균은 얼마나 다른가?]
$t_1 = 5\left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4}\right) = \frac{125}{12}$이고, $t_2 = 5\left(\frac{3}{4} + 1 + \frac{2}{3} + \frac{2}{4}\right) = \frac{175}{12}$입니다. 차이는 $\frac{50}{12} = \frac{25}{6}$단계입니다. (2)에 의해 셋과 넷에서 출발할 때의 값은 둘과 하나에서의 값과 같습니다.
:::
