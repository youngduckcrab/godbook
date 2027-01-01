---
title: 돌연변이와 선택의 균형
title_en: Mutation–Selection Balance
aliases: [돌연변이-선택 균형, 돌연변이–선택 평형, 유전적 부담, 야생형, 변이형, mutation-selection balance, genetic load, wild type, mutant]
kind: theorem
field: mathematical-biology
msc: ["92D15", "39A20"]
level: undergrad
summary: 반수체 집단에서 적합도가 낮은 유형이 돌연변이로 계속 생겨날 때 그 빈도를 명시적인 식으로 푼다. 돌연변이 확률이 적합도의 차이보다 작으면 두 확률의 비에서 균형을 이루고 그때의 평균 적합도는 적합도의 차이와 상관이 없다. 돌연변이 확률이 그 이상이면 본래의 유형이 사라진다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, mathematical-induction, sequence, limit-of-sequence, limit-of-sum-and-product, geometric-sequence-limit, matrix-game, iterates-of-a-map, first-order-linear-recurrence, hardy-weinberg-law, selection-equation, mean-fitness-increases, mutation-equation]
proof: full
sources:
  - ref: coop-population-genetics
    loc: "Mutation–Selection Balance 절과 그 안의 유전적 부담 문단 (Interaction_selection_mut_mig.tex:34–133)"
    checked: original
    note: "출처는 이배체 집단에서 이형접합의 적합도가 1 − hs, 동형접합의 적합도가 1 − s 일 때, 변이형이 드물고 μ 와 s 가 작다고 어림하여 균형 빈도를 μ/(hs) 로(79–85줄), h = 0 이면 √(μ/s) 로(98–103줄) 얻는다. 평균 적합도는 약 1 − 2μ 로 적고, 이형접합의 적합도와 상관없다고 설명한다(126–133줄). 이 항목은 어림 없이 풀리는 반수체 집단으로 좁혀 μ/s 와 1 − μ 를 정확한 값으로 얻는다. 반수체에는 이형접합이 없으므로 h 가 나오지 않는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
반수체, 대립유전자는 [[hardy-weinberg-law|하디–바인베르크 법칙]]의 것이고, 적합도, 반수체 선택 방정식과 그 평균 적합도는 [[selection-equation|선택 방정식]]의 것, 돌연변이는 [[mutation-equation|돌연변이 방정식]]의 것이다.

반수체 집단에 두 유형이 있고, **야생형**(wild type)의 적합도는 $1$, **변이형**(mutant)의 적합도는 $1 - s$라 하자. 여기서 $0 < s \le 1$이다. 한 세대마다 먼저 선택이 일어나고, 그다음에 야생형이 확률 $\mu$로 변이형이 된다고 하자. 여기서 $0 < \mu < 1$이고, 변이형이 야생형으로 돌아가는 일은 없다고 둔다. 변이형의 빈도를 $q$라 하면 평균 적합도는 $(1 - q) + (1 - s)q = 1 - sq$이다. $J$를 $0 \le q \le 1$이고 $sq \ne 1$인 실수 $q$ 전체의 집합이라 하자. 곧 $s < 1$이면 $J = [0, 1]$이고 $s = 1$이면 $J$는 $0 \le q < 1$인 $q$ 전체이다. $q \in J$에서
$$
T(q) = \frac{(1 - s)q + \mu(1 - q)}{1 - sq}
$$
로 정한다. 출발점 $q_0 \in J$에서 $q_{t+1} = T(q_t)$로 정한 $q_t$가 $t$세대 뒤의 변이형의 빈도이다.

1. (한 걸음) $q \in J$이면 $1 - sq > 0$이고 $T(q) \in J$이며
   $$
   1 - T(q) = \frac{(1 - \mu)(1 - q)}{1 - sq}
   $$
   이다. 특히 $q < 1$이면 $T(q) < 1$이다. 또
   $$
   T(q) - \frac{\mu}{s} = \frac{1 - s}{1 - sq}\Bigl(q - \frac{\mu}{s}\Bigr)
   $$
   이다.
2. (고정점) $T$의 고정점은, $s < 1$일 때의 $1$과 $\mu \le s$일 때의 $\frac{\mu}{s}$뿐이다.
3. (명시적인 해) $q_0 < 1$이라 하고 $y_t = \frac{q_t}{1 - q_t}$라 하자. $s \ne \mu$이면 $\hat y = \frac{\mu}{s - \mu}$로 쓴다. $0$ 이상인 모든 정수 $t$에서
   $$
   \begin{aligned}
   &s \ne \mu \text{이면} \\
   &\quad y_t = \hat y + \Bigl(\frac{1 - s}{1 - \mu}\Bigr)^t(y_0 - \hat y), \\
   &s = \mu \text{이면} \\
   &\quad y_t = y_0 + \frac{\mu}{1 - \mu}\,t
   \end{aligned}
   $$
   이고 $q_t = \frac{y_t}{1 + y_t}$이다.
4. (균형과 상실) $q_0 < 1$이라 하자.
   - (i) $\mu < s$이면 $q_t$는 $\frac{\mu}{s}$로 수렴한다. 이 빈도를 **돌연변이와 선택의 균형**(mutation–selection balance)이라 한다.
   - (ii) $\mu \ge s$이면 $q_t$는 $1$로 수렴한다.
5. (평균 적합도) $q_0 < 1$이면 평균 적합도 $1 - sq_t$는 $1 - \mu$와 $1 - s$ 가운데 작지 않은 수로 수렴한다. 특히 $\mu < s$이면 극한은 $1 - \mu$이고 $s$와 상관없다.
:::

:::english
Haploid and allele are as in the entry on the Hardy–Weinberg law; fitness, the haploid selection equation and its mean fitness are as in the entry on the selection equation; and mutation is as in the entry on the mutation equation.

Suppose a haploid population has two types, the **wild type** with fitness $1$ and the **mutant** with fitness $1 - s$, where $0 < s \le 1$. In each generation selection takes place first, and then the wild type turns into the mutant with probability $\mu$, where $0 < \mu < 1$; we assume that the mutant never turns back into the wild type. If $q$ is the frequency of the mutant, the mean fitness is $(1 - q) + (1 - s)q = 1 - sq$. Let $J$ be the set of all real numbers $q$ with $0 \le q \le 1$ and $sq \ne 1$. That is, $J = [0, 1]$ if $s < 1$, and $J$ is the set of all $q$ with $0 \le q < 1$ if $s = 1$. For $q \in J$ define
$$
T(q) = \frac{(1 - s)q + \mu(1 - q)}{1 - sq}.
$$
For a starting point $q_0 \in J$, the numbers $q_t$ defined by $q_{t+1} = T(q_t)$ are the frequencies of the mutant after $t$ generations.

1. (One step) If $q \in J$, then $1 - sq > 0$, $T(q) \in J$ and
   $$
   1 - T(q) = \frac{(1 - \mu)(1 - q)}{1 - sq}.
   $$
   In particular, if $q < 1$ then $T(q) < 1$. Moreover
   $$
   T(q) - \frac{\mu}{s} = \frac{1 - s}{1 - sq}\Bigl(q - \frac{\mu}{s}\Bigr).
   $$
2. (Fixed points) The only fixed points of $T$ are $1$, when $s < 1$, and $\frac{\mu}{s}$, when $\mu \le s$.
3. (Explicit solution) Let $q_0 < 1$ and $y_t = \frac{q_t}{1 - q_t}$. If $s \ne \mu$, write $\hat y = \frac{\mu}{s - \mu}$. For every integer $t \ge 0$
   $$
   \begin{aligned}
   &\text{if } s \ne \mu, \\
   &\quad y_t = \hat y + \Bigl(\frac{1 - s}{1 - \mu}\Bigr)^t(y_0 - \hat y), \\
   &\text{if } s = \mu, \\
   &\quad y_t = y_0 + \frac{\mu}{1 - \mu}\,t,
   \end{aligned}
   $$
   and $q_t = \frac{y_t}{1 + y_t}$.
4. (Balance and loss) Let $q_0 < 1$.
   - (i) If $\mu < s$, then $q_t$ converges to $\frac{\mu}{s}$. This frequency is called the **mutation–selection balance**.
   - (ii) If $\mu \ge s$, then $q_t$ converges to $1$.
5. (Mean fitness) If $q_0 < 1$, the mean fitness $1 - sq_t$ converges to the larger of $1 - \mu$ and $1 - s$. In particular, if $\mu < s$ the limit is $1 - \mu$ and does not depend on $s$.
:::

## 직관

구멍 난 배를 떠올려 봅시다. 물이 새어 들어오는 것이 돌연변이이고, 물을 퍼내는 것이 선택입니다. 변이형은 덜 살아남으니 선택은 그 비율을 줄입니다. 하지만 야생형에서 변이형이 계속 새로 생기므로 아주 없어지지는 않습니다.

퍼내는 양은 물이 많을수록 큽니다. 그래서 적당한 높이에서 들어오는 양과 나가는 양이 같아집니다. 균형의 빈도 $\frac{\mu}{s}$는 돌연변이가 잦을수록 높고 선택이 강할수록 낮습니다.

들어오는 것이 더 세면 배는 가라앉습니다. $\mu \ge s$이면 야생형이 더 잘 살아남아도 변이형으로 바뀌는 만큼을 메우지 못해 사라집니다. 두 경우를 가르는 것은 야생형의 몫입니다. 야생형이 한 세대에 $1$만큼 남기고 그 가운데 $1 - \mu$만 야생형으로 남는데, 이 수가 변이형의 $1 - s$보다 커야 버팁니다.

(5)는 뜻밖입니다. 변이형이 얼마나 불리한지가 균형에서의 평균 적합도에 나타나지 않습니다. 변이형이 많이 불리하면 드물고, 조금 불리하면 흔해서, $\mu < s$인 동안 균형에서 둘의 곱이 늘 $\mu$입니다.

이것은 여기 적은 식의 성질입니다. 실제 집단에서 돌연변이의 확률이나 불리함이 이렇게 두 수로 정해진다고 주장하는 것은 아닙니다.

## 증명

:::idea
빈도 $q$ 대신 두 유형의 비 $y = \frac{q}{1 - q}$를 쓰면 나누기가 사라지고 일계 선형 점화식이 된다. 그것을 풀어 극한을 읽고 다시 $q$로 돌아온다.
:::

:::hint
선택과 돌연변이 뒤의 두 유형의 몫은 $(1 - s)q + \mu(1 - q)$와 $(1 - \mu)(1 - q)$이다. 둘의 비를 $y$로 적어 본다.
:::

:::proof
**(1)** $q \in J$이면 $sq \le 1$이고 $sq \ne 1$이므로 $1 - sq > 0$이다. $T(q)$의 분자는 $0$ 이상이므로 $T(q) \ge 0$이고,
$$
\begin{aligned}
&(1 - sq) - (1 - s)q - \mu(1 - q) \\
&\quad = (1 - q) - \mu(1 - q) \\
&\quad = (1 - \mu)(1 - q)
\end{aligned}
$$
이므로 첫째 식을 얻는다. 이 값은 $0$ 이상이므로 $T(q) \le 1$이고, $q < 1$이면 양수이므로 $T(q) < 1$이다. $s < 1$이면 $J = [0, 1]$이므로 $T(q) \in J$이고, $s = 1$이면 $q \in J$가 $1$보다 작으므로 $T(q) < 1$이고 $T(q) \in J$이다. 또
$$
\begin{aligned}
&s(1 - s)q + s\mu(1 - q) - \mu(1 - sq) \\
&\quad = s(1 - s)q - \mu(1 - s) \\
&\quad = (1 - s)(sq - \mu)
\end{aligned}
$$
를 $s(1 - sq)$로 나누면 둘째 식을 얻는다.

**(2)** 첫째 식에 의해
$$
\begin{aligned}
q - T(q) &= \frac{(1 - \mu)(1 - q)}{1 - sq} - (1 - q) \\
&= \frac{(1 - q)(sq - \mu)}{1 - sq}
\end{aligned}
$$
이다. 이것이 $0$인 것은 정확히 $q = 1$이거나 $q = \frac{\mu}{s}$일 때이다. $1 \in J$인 것은 정확히 $s < 1$일 때이다. $\frac{\mu}{s} \in J$인 것은 정확히 $\mu \le s$일 때이다. $s < 1$이면 $J = [0, 1]$이기 때문이고, $s = 1$이면 $\frac{\mu}{s} = \mu < 1 = s$로 늘 성립하기 때문이다.

**(3)** (1)에 의해 모든 $t$에서 $q_t < 1$이므로 $y_t$가 정해지고 $y_t \ge 0$이다. $q_t$의 분자와 (1)의 첫째 식을 쓰면
$$
\begin{aligned}
y_{t+1} &= \frac{(1 - s)q_t + \mu(1 - q_t)}{(1 - \mu)(1 - q_t)} \\
&= \frac{1 - s}{1 - \mu}\,y_t + \frac{\mu}{1 - \mu}
\end{aligned}
$$
이다. $c = \frac{1 - s}{1 - \mu}$, $d = \frac{\mu}{1 - \mu}$라 하자. $s \ne \mu$이면 $c \ne 1$이고 $1 - c = \frac{s - \mu}{1 - \mu}$이므로 $\frac{d}{1 - c} = \frac{\mu}{s - \mu} = \hat y$이다. [[first-order-linear-recurrence|일계 선형 점화식]]의 (4)에서 첫째 식을 얻는다. $s = \mu$이면 $c = 1$이므로 그 항목의 (3)에서 둘째 식을 얻는다. $y_t(1 - q_t) = q_t$를 $q_t$에 대해 풀면 마지막 식이 나온다.

**(4)** $q_t = 1 - \frac{1}{1 + y_t}$이다. $\mu < s$이면 $0 \le c < 1$이므로 [[geometric-sequence-limit|거듭제곱 수열의 극한]]의 (1)에 의해 $y_t$는 $\frac{\mu}{s - \mu}$로 수렴하고, $1 + y_t$는 $\frac{s}{s - \mu}$로 수렴한다. 따라서 $q_t$의 극한은 $1 - \frac{s - \mu}{s} = \frac{\mu}{s}$이다.

$\mu \ge s$라 하자. $\frac{1}{1 + y_t}$이 $0$으로 수렴하는 것을 보이면 된다. $\mu > s$이면 $c > 1$이고 $b = y_0 - \hat y = y_0 + \frac{\mu}{\mu - s} > 0$이며
$$
1 + y_t = c^t b - \frac{s}{\mu - s}
$$
이다. 양변을 $c^t$으로 나누면 $(1 + y_t)c^{-t}$은 $b$로 수렴하고, $c^{-t}$은 $0$으로 수렴하므로, 둘의 몫 $\frac{1}{1 + y_t} = \frac{c^{-t}}{(1 + y_t)c^{-t}}$은 $0$으로 수렴한다. $\mu = s$이면 $1 + y_t \ge \frac{\mu}{1 - \mu}t$이므로 $t \ge 1$에서 $0 < \frac{1}{1 + y_t} \le \frac{1 - \mu}{\mu t}$이고, 역시 $0$으로 수렴한다.

**(5)** $\mu < s$이면 극한은 $1 - s \cdot \frac{\mu}{s} = 1 - \mu$이고 $1 - \mu > 1 - s$이다. $\mu \ge s$이면 극한은 $1 - s$이고 $1 - s \ge 1 - \mu$이다.
:::

## 예시와 반례

:::example[균형을 이루는 경우]
만든 수 $s = \frac1{10}$, $\mu = \frac1{50}$을 봅시다. $\mu < s$이므로 변이형의 빈도는 $\frac{1/50}{1/10} = \frac15$로 가고 평균 적합도는 $\frac{49}{50}$로 갑니다. 변이형이 더 불리하여 $s = \frac12$이면 균형 빈도는 $\frac1{25}$로 낮아지지만 평균 적합도의 극한은 그대로 $\frac{49}{50}$입니다.
:::

:::example[변이형이 전혀 살아남지 못하는 경우]
$s = 1$이면 (1)의 둘째 식에서 모든 $q \in J$에 대하여 $T(q) = \mu$입니다. 선택이 변이형을 모두 없애고, 남은 야생형의 $\mu$만큼이 새로 변이형이 되기 때문입니다. 한 세대 만에 균형에 이릅니다.
:::

:::example[적합도의 차이가 돌연변이 확률과 같은 경우]
$s = \mu = \frac1{10}$이고 $q_0 = 0$이면 $y_t = \frac{t}{9}$이므로 $q_t = \frac{t}{t + 9}$입니다. 야생형의 빈도 $\frac{9}{t + 9}$는 $0$으로 가지만 거듭제곱의 꼴보다 훨씬 천천히 갑니다.
:::

:::counterexample[돌연변이가 있으면 평균 적합도가 줄 수 있다]
첫째 예의 수로 $q_0 = 0$에서 출발하면 평균 적합도는 처음에 $1$입니다. 한 세대 뒤에는 $q_1 = \frac1{50}$이므로 $1 - \frac1{500}$로 줄고, 계속 줄어 $\frac{49}{50}$로 갑니다. 반수체 선택만 있을 때는 줄지 않는다는 [[mean-fitness-increases|평균 적합도의 증가]]의 (5)가 여기서는 성립하지 않습니다. 한 걸음에 돌연변이가 끼어 있어 그 정리의 가정을 벗어나기 때문입니다.
:::

## 확인 질문

:::check[변이형만 있는 집단에서 출발하면 어떻게 될까요?]
$s < 1$이면 $q_0 = 1$은 고정점이므로 그대로 있습니다. 야생형으로 돌아가는 돌연변이가 없기 때문입니다. $\mu < s$이면 야생형이 조금이라도 있을 때와 전혀 없을 때의 결과가 다릅니다. $s = 1$이면 아무도 살아남지 않아 식이 정해지지 않습니다.
:::

:::check[μ < s 일 때 빈도는 균형을 넘나들며 다가갈까요?]
아닙니다. (1)의 둘째 식에서 $\frac{1 - s}{1 - sq}$는 $0$ 이상이므로 $q_t$가 $\frac{\mu}{s}$의 한쪽에 있으면 다음에도 그쪽에 있거나 바로 $\frac{\mu}{s}$가 됩니다. 바로 이르는 것은 $s = 1$이거나 이미 $\frac{\mu}{s}$에 있을 때입니다.
:::
