---
title: 가산집합의 상자 차원
title_en: Box Dimension of Countable Sets
aliases: [수열의 상자 차원, 역수의 집합의 상자 차원, box dimension of a sequence]
kind: proposition
field: measure-theory
msc: ["28A80"]
level: undergrad
summary: "0 과 자연수의 역수로 된 집합의 상자 차원이 1/2 이고, 0 과 1 사이의 유리수의 집합의 상자 차원이 1 이며, 한 점 집합들의 가산 합집합에서 상자 차원이 커질 수 있다는 것을 증명한다."
requires: [set, subset, set-operations, finite-set, floor-function, archimedean-property, bernoulli-inequality, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, rational-and-irrational-numbers, rationals-are-dense, sequence, limit-of-sequence, natural-logarithm, real-power, limits-of-exponential-logarithm-and-powers, limit-superior-and-inferior, convergence-iff-limsup-equals-liminf, interior-and-closure, open-and-closed-sets-of-reals, closure-in-a-metric-space, open-ball, diameter, covering-number-at-a-scale, box-dimension, properties-of-box-dimension]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "8절 끝의 유리수의 집합에 관한 예, (8.11)과 (8.12) (p.10)"
    checked: original
    note: "출처는 구간 [a, b] 의 유리수의 집합을 유한 덮개로 잰 1 차원의 양이 [a, b] 의 것과 같은 b − a 라는 것을 적는다. 이 항목의 (2)는 같은 현상을 상자 차원에서 본 것으로, 폐포를 거쳐 증명한다."
  - ref: nechba-hausdorff-measure-introduction
    loc: "Theorem 3 (p.23)"
    checked: original
    note: "출처는 ℝⁿ 의 가산 부분집합의 하우스도르프 차원이 0 임을 증명한다. 이 항목의 (1)과 (2)는 상자 차원에서는 그렇지 않음을 보인다. 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}$에는 보통 거리를 준다. $\mathbb{R}$의 공집합이 아닌 유계인 부분집합의 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이다.

1. (역수의 집합) $H = \{0\} \cup \{1/m : m \in \mathbb{N}\}$이면 $\dim_{\mathrm B} H = \dfrac{1}{2}$이다.
2. (유리수의 집합) $Q = \{q \in \mathbb{Q} : 0 \le q \le 1\}$이면 $\dim_{\mathrm B} Q = 1$이다.
3. (빨리 모이는 수열) $D = \{0\} \cup \{2^{-m} : m \in \mathbb{N}\}$이면 $\dim_{\mathrm B} D = 0$이다.
4. (가산 합집합) 한 점 집합 $\{0\}, \{1\}, \{1/2\}, \{1/3\}, \dots$의 상자 차원은 모두 $0$이지만 그 합집합 $H$의 상자 차원은 $1/2$이다. 따라서 [[properties-of-box-dimension|상자 차원의 성질]]의 (3)의 등식은 집합의 열 $E_1, E_2, \dots$의 합집합에서는 성립하지 않을 수 있다.
:::

:::english
$\mathbb{R}$ carries the usual metric. The box dimension $\dim_{\mathrm B}$ of a nonempty bounded subset of $\mathbb{R}$ is that of the entry on box dimension.

1. (The set of reciprocals) If $H = \{0\} \cup \{1/m : m \in \mathbb{N}\}$, then $\dim_{\mathrm B} H = \dfrac{1}{2}$.
2. (The set of rationals) If $Q = \{q \in \mathbb{Q} : 0 \le q \le 1\}$, then $\dim_{\mathrm B} Q = 1$.
3. (A rapidly converging sequence) If $D = \{0\} \cup \{2^{-m} : m \in \mathbb{N}\}$, then $\dim_{\mathrm B} D = 0$.
4. (Countable unions) The one-point sets $\{0\}, \{1\}, \{1/2\}, \{1/3\}, \dots$ all have box dimension $0$, but the box dimension of their union $H$ is $1/2$. Hence the equality in (3) of the entry on properties of box dimension can fail for the union of a sequence of sets $E_1, E_2, \dots$.
:::

## 직관

점 하나는 차원이 $0$입니다. 그런 점을 가산 개 모으면 어떻게 될까요? 눈금 $2^{-k}$으로 $H$를 볼 때 $1$ 가까이의 점들은 서로 멀리 떨어져 있어 하나씩 세어야 하고, $0$ 가까이의 점들은 눈금보다 촘촘해서 구간 하나를 통째로 덮는 편이 낫습니다. 이웃한 두 점의 간격 $\frac{1}{m} - \frac{1}{m + 1} = \frac{1}{m(m + 1)}$이 $2^{-k}$쯤 되는 곳, 곧 $m$이 $2^{k/2}$쯤인 곳이 경계입니다. 경계 바깥의 점이 약 $2^{k/2}$개이고 안쪽 구간의 길이도 약 $2^{-k/2}$이라 구간을 덮는 데 다시 약 $2^{k/2}$개가 듭니다. 그래서 지수가 $\frac{1}{2}$입니다.

$D$의 점들은 훨씬 빨리 $0$으로 갑니다. 눈금 $2^{-k}$보다 큰 점이 약 $k$개뿐이고, $k$는 $2^{kt}$ 꼴의 어떤 양의 지수보다도 천천히 자랍니다. 유리수의 집합은 반대쪽 끝입니다. 어떤 눈금에서도 빈틈이 보이지 않아 구간 전체와 구별되지 않습니다.

세 집합은 모두 가산입니다. 상자 차원은 점이 얼마나 많은지가 아니라 점이 어떻게 놓여 있는지를 잽니다.

## 증명

:::idea
(1)은 $q = \lfloor 2^{k/2} \rfloor$로 두고 앞의 점 $q$개를 떨어진 점으로, 나머지를 짧은 구간으로 봅니다. (2)는 폐포로, (3)은 직접 세어 구합니다.
:::

:::hint
$q = \lfloor 2^{k/2} \rfloor$이면 $1, \frac{1}{2}, \dots, \frac{1}{q}$의 이웃한 간격 가운데 가장 작은 것은 얼마입니까? $2^{-k}$과 견주십시오.
:::

:::hint
$\frac{1}{q + 1} < 2^{-k/2}$입니다. $H$에서 앞의 점 $q$개를 뺀 나머지는 어떤 구간에 듭니까?
:::

:::proof
"덮개 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]], "차원 (n)"은 [[box-dimension]]의 번호이다. 구간 $[a, b]$의 지름은 $b - a$이다([[diameter]]의 (7)). 세 집합은 모두 $[0, 1]$에 포함되므로 유계이다.

**1의 증명.** $k$를 자연수라 하고 $q = \lfloor 2^{k/2} \rfloor$로 두자. $2^{k/2} \ge 1$이므로 $q \ge 1$이고
$$
q \le 2^{k/2} < q + 1 \le 2q
$$
이다.

*아래.* $1 \le i < j \le q$이면
$$
\frac{1}{i} - \frac{1}{j} = \frac{j - i}{ij} \ge \frac{1}{ij} > \frac{1}{q^2} \ge 2^{-k}
$$
이다. $i < q$이고 $j \le q$이므로 $ij < q^2$이기 때문이다. 따라서 $\{1, 1/2, \dots, 1/q\}$은 서로 다른 두 점의 거리가 $2^{-k}$보다 큰 $H$의 부분집합이고, 덮개 (1)의 (v)에 의해 $\operatorname{cvn}_k(H) \ge q > \frac{1}{2} 2^{k/2}$이다.

*위.* $m \ge q + 1$이면 $0 < 1/m \le 1/(q + 1) < 2^{-k/2}$이므로, $H$에서 $1, 1/2, \dots, 1/q$를 뺀 나머지는 $[0, 2^{-k/2}]$에 포함된다. $0 \le j \le q$인 정수 $j$에 대한 구간 $[j2^{-k}, (j + 1)2^{-k}]$ $q + 1$개의 합집합은 $[0, (q + 1)2^{-k}]$이고, $(q + 1)2^{-k} > 2^{k/2} 2^{-k} = 2^{-k/2}$이므로 이 나머지를 덮는다. 한 점 집합 $q$개와 합치면
$$
\operatorname{cvn}_k(H) \le 2q + 1 \le 3q \le 3 \cdot 2^{k/2}
$$
이다.

모든 자연수 $k$에서 $\frac{1}{2} 2^{k/2} \le \operatorname{cvn}_k(H) \le 3 \cdot 2^{k/2}$이므로, 차원 (1)의 (v)를 $b = 2$, $t = \frac{1}{2}$로 쓰면 아래 상자 차원은 $\frac{1}{2}$ 이상이고 위 상자 차원은 $\frac{1}{2}$ 이하이다.

**2의 증명.** $\overline{Q} = [0, 1]$이다. $[0, 1]$은 $Q$를 포함하는 닫힌집합이므로 $\overline{Q} \subseteq [0, 1]$이다. $x \in [0, 1]$이고 $r > 0$이라 하자. $\max\{x - r, 0\} < \min\{x + r, 1\}$이므로 [[rationals-are-dense]]의 (2)에 의해 두 수 사이에 유리수 $q$가 있고, $q \in Q$이며 $|q - x| < r$이다. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $x \in \overline{Q}$이다.

$[0, 1]$의 상자 차원은 차원 (5)와 차원 (4)의 (ii)에 의해 $1$이다. $\{te_1 : 0 \le t \le 1\}$은 $\mathbb{R}^1$의 비퇴화 닫힌 상자이기 때문이다. [[properties-of-box-dimension|상자 차원의 성질]]의 (2)에 의해 $Q$의 상자 차원도 $1$이다.

**3의 증명.** $k$를 자연수라 하자. $m \ge k$이면 $0 < 2^{-m} \le 2^{-k}$이므로 $D$에서 $m < k$인 점 $2^{-m}$ $k - 1$개를 뺀 나머지는 $[0, 2^{-k}]$에 포함된다. 따라서 $1 \le \operatorname{cvn}_k(D) \le (k - 1) + 1 = k$이고, [[limits-of-exponential-logarithm-and-powers|로그의 어림]]의 (4)를 지수 $\frac{1}{2}$로 쓰면
$$
0 \le \frac{\ln \operatorname{cvn}_k(D)}{k \ln 2} \le \frac{\ln k}{k \ln 2} < \frac{2}{\sqrt{k}\,\ln 2}
$$
이다. $\varepsilon > 0$이면 $k > \left(\dfrac{2}{\varepsilon \ln 2}\right)^2$인 모든 $k$에서 오른쪽이 $\varepsilon$보다 작으므로 가운데 수열은 $0$으로 수렴한다. 곧 $\dim_{\mathrm B} D = 0$이다.

**4의 증명.** 한 점 집합의 상자 차원은 차원 (4)의 (i)에 의해 $0$이고, $H$는 이 집합들의 합집합이다. $H$의 상자 차원은 (1)이다.
:::

## 예시와 반례

:::example[눈금 1/16 에서 H 를 덮기]
$k = 4$이면 $q = \lfloor 2^2 \rfloor = 4$입니다. $1, \frac{1}{2}, \frac{1}{3}, \frac{1}{4}$의 가장 작은 간격은 $\frac{1}{12} > \frac{1}{16}$이므로 $\operatorname{cvn}_4(H) \ge 4$입니다. 증명의 덮개는 $2q + 1 = 9$개를 씁니다. 실제로는 $1, \frac{1}{2}, \frac{1}{3}$을 하나씩 덮고, $[\frac{3}{16}, \frac{1}{4}]$로 $\frac{1}{4}$과 $\frac{1}{5}$을, $[\frac{1}{8}, \frac{3}{16}]$으로 $\frac{1}{6}, \frac{1}{7}, \frac{1}{8}$을, $[\frac{1}{16}, \frac{1}{8}]$과 $[0, \frac{1}{16}]$으로 나머지를 덮으면 $7$개로 됩니다.
:::

:::counterexample[닫혀 있어도 0 이 아닌 상자 차원]
$Q$의 상자 차원이 $0$이 아닌 것은 폐포가 구간 $[0, 1]$로 크게 불어나기 때문이라고 말할 수 있습니다. 그러나 $H$는 $0$에만 모이는 수열에 그 극한을 더한 집합이라 폐포를 취해도 $H$ 그대로인데 상자 차원이 $\frac{1}{2}$입니다. 닫혀 있고 유계인 가산집합이라고 해서 상자 차원이 $0$인 것은 아닙니다.
:::

## 확인 질문

:::check[$\{1/m : m \in \mathbb{N}\}$에서 $0$을 빼면 상자 차원이 달라지는가?]
달라지지 않습니다. $0$은 $\{1/m : m \in \mathbb{N}\}$의 폐포의 점이므로 이 집합의 폐포가 $H$이고, [[properties-of-box-dimension|상자 차원의 성질]]의 (2)에 의해 상자 차원은 $\frac{1}{2}$입니다.
:::

:::check[$H$에서 $1, 1/2, \dots, 1/1000$을 빼면 상자 차원은 얼마인가?]
$\frac{1}{2}$입니다. 남은 집합을 $H'$이라 하면 $H$는 $H'$과 유한집합의 합집합이고, 유한집합의 상자 차원은 $0$입니다. [[properties-of-box-dimension|상자 차원의 성질]]의 (3)에 의해 $\frac{1}{2} = \max\{\overline{\dim}_{\mathrm B} H', 0\}$이므로 위 상자 차원은 $\frac{1}{2}$입니다. 아래 상자 차원도 $\frac{1}{2}$입니다. $k$가 크면 유한집합은 많아야 $1000$개로 덮이므로 $\operatorname{cvn}_k(H') \ge \operatorname{cvn}_k(H) - 1000$이고, $\operatorname{cvn}_k(H) \ge \frac{1}{2}2^{k/2}$이기 때문입니다.
:::
