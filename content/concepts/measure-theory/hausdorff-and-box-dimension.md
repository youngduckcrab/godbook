---
title: "하우스도르프 차원과 상자 차원의 비교"
title_en: Hausdorff Dimension versus Box Dimension
aliases: [하우스도르프 차원은 아래 상자 차원 이하, Hausdorff dimension is at most box dimension, comparison of dimensions]
kind: theorem
field: measure-theory
msc: ["28A78", "28A80"]
level: undergrad
summary: "크기가 같은 집합들로만 덮는 덮개 수는 하우스도르프 측도를 위에서 누른다. 그래서 하우스도르프 차원은 아래 상자 차원 이하이다. 하우스도르프 측도가 양수인 지수가 위 상자 차원 이상이면 두 차원이 같고, 가산인 유계 집합에서는 두 차원이 다를 수 있다."
requires: [well-ordering-principle, archimedean-property, geometric-sequence-limit, natural-logarithm, real-power, power-of-a-real-number, countably-infinite-set, rationals-are-countable, metric-space, totally-bounded, diameter, interval, euclidean-metric-on-rn, closure-in-a-metric-space, rationals-are-dense, limit-superior-and-inferior, extended-nonnegative-reals, series-in-extended-nonnegative-reals, covering-number-at-a-scale, box-dimension, hausdorff-measure, hausdorff-dimension, hausdorff-measure-and-volume]
proof: full
sources:
  - ref: allaart-kawamura-takagi
    loc: "6.3절 Theorem 6.10 (p.28)"
    checked: original
    note: "출처는 다카기 함수의 등위집합의 상자 차원이 1/2 이하이고, 따라서 하우스도르프 차원도 1/2 이하라고 이어 적는다. (2)의 (ii)가 거기에 쓰인 부등식이다. (1)–(4)의 증명은 이 사이트의 정의로 썼다."
  - ref: michelucci-hausdorff-examples
    loc: "3.1절 Step 1 (p.6–7), 3.3절 Step 1 (14)–(17) (p.10)"
    checked: original
    note: "출처는 덮개의 지름의 s제곱의 합이 0 으로 가는 덮개의 열을 찾아 하우스도르프 차원을 위에서 누른다. 칸토어의 삼분 집합에서 지름이 같은 2^n 개의 구간을 쓰는 (14)가 (1)의 계산과 같은 꼴이다."
  - ref: nechba-hausdorff-measure-introduction
    loc: "3.4절 Theorem 3 (p.23)"
    checked: original
    note: "ℝⁿ 의 가산 부분집합의 하우스도르프 차원이 0 임을 증명한다. (4)의 두 집합의 하우스도르프 차원이 0 인 것이 그 경우이다."
  - ref: semmes-hausdorff-measure
    loc: "8절 (8.9) (p.9), (8.11)–(8.13) (p.10)"
    checked: original
    note: "구간의 유리수 전체를 유한 덮개로 재면 구간의 길이가 나오고 가산 덮개로 재면 0 이라는 것을 적는다. (4)의 (ii)는 같은 집합에서 두 차원이 다르다는 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간은 [[metric-space]]의 것이고 완전유계는 [[totally-bounded]]의 것이다. 덮개 수 $\operatorname{cvn}(E, \delta)$와 $\operatorname{cvn}_k(E)$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 것이고, 아래 상자 차원 $\underline{\dim}_{\mathrm B}$, 위 상자 차원 $\overline{\dim}_{\mathrm B}$, 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이다. $\mathscr{H}^s_\delta$와 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고, 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$에는 유클리드 거리를 준다($n$은 자연수). $s$는 $0$ 이상인 실수이다.

1. (덮개 수로 누르기) $(X, d)$가 거리공간이고 $E \subseteq X$가 공집합이 아닌 완전유계 집합이며 $\delta$가 양의 실수이면
   $$
   \mathscr{H}^s_\delta(E) \le \operatorname{cvn}(E, \delta)\, \delta^s
   $$
   이다. 특히 $0$ 이상인 정수 $k$에서 $\mathscr{H}^s_{2^{-k}}(E) \le \operatorname{cvn}_k(E)\, 2^{-ks}$이다.

(2)와 (3)에서 $E$는 $\mathbb{R}^n$이나 $\mathbb{R}$의 공집합이 아닌 유계인 부분집합이다.

2. (아래 상자 차원과의 비교)
   - (i) 양의 실수 $C$가 있어, 모든 자연수 $K$에 대하여 $K \le k$이고 $\operatorname{cvn}_k(E) \le C\, 2^{ks}$인 자연수 $k$가 있으면 $\mathscr{H}^s(E) \le C$이다.
   - (ii) $\dim_{\mathrm H} E \le \underline{\dim}_{\mathrm B} E \le \overline{\dim}_{\mathrm B} E$이다.
3. (두 차원이 같을 충분조건) $0 < \mathscr{H}^s(E)$이고 $\overline{\dim}_{\mathrm B} E \le s$이면 $E$의 상자 차원이 있고 $\dim_{\mathrm H} E = \dim_{\mathrm B} E = s$이다.
4. (두 차원이 다른 유계 집합) 다음 두 집합은 $\mathbb{R}$의 가산인 유계 집합이고 하우스도르프 차원이 $0$이다.
   - (i) $P = \{0\} \cup \{1/i : i \in \mathbb{N}\}$은 $\mathbb{R}$의 콤팩트 부분집합이고 $\frac12 \le \underline{\dim}_{\mathrm B} P$이다.
   - (ii) $Q = \mathbb{Q} \cap [0, 1]$은 상자 차원이 있고 $\dim_{\mathrm B} Q = 1$이다.
:::

:::english
Metric spaces are as in the entry on metric spaces, and totally bounded sets are as in the entry on total boundedness. The covering numbers $\operatorname{cvn}(E, \delta)$ and $\operatorname{cvn}_k(E)$ are as in the entry on covering numbers at a scale, and the lower box dimension $\underline{\dim}_{\mathrm B}$, the upper box dimension $\overline{\dim}_{\mathrm B}$ and the box dimension $\dim_{\mathrm B}$ are as in the entry on box dimension. The quantities $\mathscr{H}^s_\delta$ and the Hausdorff measure $\mathscr{H}^s$ are as in the entry on Hausdorff measure, and the Hausdorff dimension $\dim_{\mathrm H}$ is as in its own entry. We give $\mathbb{R}$ the standard metric and $\mathbb{R}^n$ the Euclidean metric ($n$ a natural number). The number $s$ is real and $\ge 0$.

1. (Bounding by covering numbers) If $(X, d)$ is a metric space, $E \subseteq X$ is a nonempty totally bounded set and $\delta$ is a positive real number, then
   $$
   \mathscr{H}^s_\delta(E) \le \operatorname{cvn}(E, \delta)\, \delta^s.
   $$
   In particular, $\mathscr{H}^s_{2^{-k}}(E) \le \operatorname{cvn}_k(E)\, 2^{-ks}$ for every integer $k \ge 0$.

In (2) and (3), $E$ is a nonempty bounded subset of $\mathbb{R}^n$ or of $\mathbb{R}$.

2. (Comparison with the lower box dimension)
   - (i) If there is a positive real number $C$ such that for every natural number $K$ there is a natural number $k$ with $K \le k$ and $\operatorname{cvn}_k(E) \le C\, 2^{ks}$, then $\mathscr{H}^s(E) \le C$.
   - (ii) $\dim_{\mathrm H} E \le \underline{\dim}_{\mathrm B} E \le \overline{\dim}_{\mathrm B} E$.
3. (A sufficient condition for equality) If $0 < \mathscr{H}^s(E)$ and $\overline{\dim}_{\mathrm B} E \le s$, then $E$ has a box dimension and $\dim_{\mathrm H} E = \dim_{\mathrm B} E = s$.
4. (Bounded sets for which the dimensions differ) The following two sets are countable bounded subsets of $\mathbb{R}$ of Hausdorff dimension $0$.
   - (i) $P = \{0\} \cup \{1/i : i \in \mathbb{N}\}$ is a compact subset of $\mathbb{R}$, and $\frac12 \le \underline{\dim}_{\mathrm B} P$.
   - (ii) $Q = \mathbb{Q} \cap [0, 1]$ has a box dimension, and $\dim_{\mathrm B} Q = 1$.
:::

## 직관

두 차원은 모두 집합을 작은 것들로 덮어 정합니다. 차이는 덮는 집합의 크기에 있습니다. 상자 차원은 모든 조각의 크기를 하나로 맞추고 개수를 셉니다. 하우스도르프 측도는 크기가 제각각인 조각을 허락하고 저마다의 지름에 값을 매깁니다. 선택의 폭이 넓은 쪽이 더 아낄 수 있으므로 하우스도르프 차원은 상자 차원보다 클 수 없습니다. 눈금 $2^{-k}$에서 $\operatorname{cvn}_k(E)$개로 덮은 덮개도 하우스도르프 측도의 덮개 가운데 하나이고, 그 비용이 $\operatorname{cvn}_k(E) \cdot 2^{-ks}$입니다. 이것이 (1)입니다.

하한을 재는 데에는 좋은 눈금이 끝없이 많이 있기만 하면 됩니다. 모든 눈금에서 좋을 필요는 없습니다. 그래서 위 상자 차원이 아니라 아래 상자 차원과 견줍니다.

두 차원이 벌어지는 대표적인 까닭은 점들이 한곳에 몰려 있는 것입니다. $1/i$들은 가산 개의 점이므로 하우스도르프 쪽에서는 점마다 아주 작은 집합을 하나씩 주어 비용을 $0$으로 만들 수 있습니다. 상자 차원은 크기를 똑같이 맞추어야 하므로 $0$ 근처에 몰린 점들까지 고르게 덮느라 개수가 많이 듭니다.

(3)은 실제로 차원을 구할 때 쓰는 꼴입니다. 위 상자 차원은 덮개를 세어 위에서 누르기 쉽고, $\mathscr{H}^s(E)$가 양수라는 것은 아래에서 받칩니다. 두 지수가 만나면 그 사이의 모든 차원이 한 값이 됩니다.

## 증명

:::idea
(1)은 덮개 수를 이루는 덮개를 하우스도르프 측도의 정의에 넣은 것이다. (2)는 $\operatorname{cvn}_k(E) < 2^{kt}$인 $k$가 끝없이 많을 때 (1)을 쓴다.
:::

:::hint
(2)의 (i)에서 $\delta$가 주어지면 $2^{-k} \le \delta$이고 가정의 부등식이 성립하는 $k$를 잡는다.
:::

:::hint
(4)의 (i)에서 $i \le m$인 점 $1/i$들은 서로 $\frac{1}{m(m+1)}$ 이상 떨어져 있다. 이것을 눈금과 견주어 덮개 수를 아래에서 센다.
:::

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "차원 (n)"은 [[hausdorff-dimension]]의 번호, "덮개 수 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 번호, "상자 차원 (n)"은 [[box-dimension]]의 번호이다.

**(1).** $N = \operatorname{cvn}(E, \delta)$라 하자. 덮개 수의 정의에 의해 $E$를 덮고 공집합이 아니며 지름이 $\delta$ 이하인 유계 집합 $A_1, \dots, A_N$이 있다. 뒤에 $\emptyset$을 이어 붙인 집합열은 $E$의 $\delta$-덮개열이고, 측도 (1)의 (iii)에 의해 지름값의 합은 $N\delta^s$ 이하이다. $\delta = 2^{-k}$이면 $\delta^s = 2^{-ks}$이다([[real-power]]의 (4)의 (iii)).

**(2).** (i) $\delta$를 양의 실수라 하자. [[geometric-sequence-limit|등비수열의 극한]]의 1에 의해 자연수 $K$가 있어 $K \le k$인 모든 자연수 $k$에서 $2^{-k} \le \delta$이다. 가정의 $k$를 이 $K$에 대하여 잡으면 측도 (2)의 (i)과 (1)에 의해
$$
\begin{aligned}
\mathscr{H}^s_\delta(E) &\le \mathscr{H}^s_{2^{-k}}(E) \\
&\le \operatorname{cvn}_k(E)\, 2^{-ks} \le C
\end{aligned}
$$
이다. $\delta$가 임의이므로 $\mathscr{H}^s(E) \le C$이다.

(ii) 둘째 부등식은 상자 차원 (2)이다. $t$를 $\underline{\dim}_{\mathrm B} E < t$인 실수라 하자. 상자 차원 (2)에 의해 $0 \le \underline{\dim}_{\mathrm B} E$이므로 $0 < t$이다. $a_k = \operatorname{cvn}_k(E)$, $b = 2$로 상자 차원 (1)의 (iv)를 쓰면 모든 자연수 $K$에 대하여 $K \le k$이고 $\operatorname{cvn}_k(E) < 2^{kt}$인 자연수 $k$가 있다. (i)을 $C = 1$과 지수 $t$로 쓰면 $\mathscr{H}^t(E) \le 1$이고, 차원 (2)의 (ii)에 의해 $\dim_{\mathrm H} E \le t$이다. $\underline{\dim}_{\mathrm B} E$보다 큰 모든 실수 $t$에서 성립하므로 첫째 부등식이 성립한다.

**(3).** 차원 (2)의 (iii)과 이 정리의 (2)에 의해
$$
\begin{aligned}
s &\le \dim_{\mathrm H} E \le \underline{\dim}_{\mathrm B} E \\
&\le \overline{\dim}_{\mathrm B} E \le s
\end{aligned}
$$
이므로 모두 같다. 아래와 위 상자 차원이 같으므로 상자 차원이 있다.

**(4).** 두 집합은 $[0, 1]$에 포함되므로 유계이다. $1$을 $0$으로, $2$ 이상인 자연수 $i$를 $1/(i-1)$로 보내는 함수는 $\mathbb{N}$에서 $P$로의 전사이므로 $P$는 [[rationals-are-countable|유리수의 가산성]]의 (1)의 (iv)에 의해 가산이고, $Q$는 그 항목의 (5)와 (3)에 의해 가산이다. 차원 (5)에 의해 두 집합의 하우스도르프 차원은 $0$이다.

(i) $P$가 콤팩트인 것을 보인다. $\mathcal{U}$가 $\mathbb{R}$의 열린집합들의 집합족이고 $P$를 덮는다고 하자. $0 \in U_0$인 $U_0 \in \mathcal{U}$가 있고, 양의 실수 $r$이 있어 $|x| < r$인 모든 실수 $x$가 $U_0$에 든다. $1/r < N$인 자연수 $N$을 잡으면 $N \le i$인 모든 $1/i$이 $U_0$에 든다. $i < N$인 $1/i$은 유한 개이고 저마다 $\mathcal{U}$의 어떤 원소에 들므로, $\mathcal{U}$의 유한 부분족이 $P$를 덮는다.

$j$를 $0$ 이상인 정수라 하고 $m = 2^j$로 두자. $i < l \le m$인 자연수 $i$, $l$에서
$$
\begin{aligned}
\frac1i - \frac1l &\ge \frac1i - \frac{1}{i+1} \\
&= \frac{1}{i(i+1)} > \frac{1}{m(m+1)}
\end{aligned}
$$
이다. 첫 부등식은 $i + 1 \le l$에서 나오고, 마지막은 $i < m$에서 나온다. $m(m+1) \le 2m^2 = 2^{2j+1}$이므로 이 거리는 $2^{-(2j+1)}$보다 크다. 따라서 $\{1/i : 1 \le i \le m\}$은 $P$의 원소를 $m$개 갖는 유한 부분집합이고, 서로 다른 두 점의 거리가 $2^{-(2j+1)}$보다 크다. 덮개 수 (1)의 (v)와 (2)에 의해
$$
2^j \le \operatorname{cvn}_{2j+1}(P) \le \operatorname{cvn}_{2j+2}(P)
$$
이다. 자연수 $k$는 $0$ 이상인 정수 $j$에 대하여 $2j + 1$이거나 $2j + 2$이고 어느 경우에나 $j \ge \frac{k}{2} - 1$이므로, 모든 자연수 $k$에서 $\operatorname{cvn}_k(P) \ge \frac12 \cdot 2^{k/2}$이다. 상자 차원 (1)의 (v)를 $C = t = \frac12$로 쓰면 $\frac12 \le \underline{\dim}_{\mathrm B} P$이다.

(ii) $[0, 1]$의 모든 점은 $Q$의 폐포에 든다. $x \in [0, 1]$이고 $r$이 양의 실수이면, $\max\{0, x - r\} < \min\{1, x + r\}$이고 이 둘 사이에 유리수가 있기 때문이다([[rationals-are-dense]]의 2, [[closure-in-a-metric-space|거리공간의 폐포와 내부]]의 (1)). $[0, 1]$은 닫힌집합이므로 $\overline{Q} = [0, 1]$이고, 덮개 수 (3)의 (iii)에 의해 모든 $k$에서 $\operatorname{cvn}_k(Q) = \operatorname{cvn}_k([0, 1])$이다. $k$가 자연수이면 $i\,2^{-(k-1)}$($0 \le i \le 2^{k-1}$)은 서로 다른 두 점의 거리가 $2^{-k}$보다 큰 $[0, 1]$의 점이므로 덮개 수 (1)의 (v)에 의해 $\frac12 \cdot 2^k \le \operatorname{cvn}_k([0, 1])$이다. 상자 차원 (1)의 (v)에 의해 $1 \le \underline{\dim}_{\mathrm B} Q$이고, 상자 차원 (2)에 의해 $\overline{\dim}_{\mathrm B} Q \le 1$이다.
:::

## 예시와 반례

:::example[단위 구간에서 두 차원이 같음을 (3)으로 보기]
$E = [0, 1]$이면 [[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (1)에 의해 $\mathscr{H}^1(E) = 1$이고, [[box-dimension]]의 (2)에 의해 $\overline{\dim}_{\mathrm B} E \le 1$입니다. (3)에 의해 $\dim_{\mathrm H} E = \dim_{\mathrm B} E = 1$입니다.
:::

:::counterexample[콤팩트 집합에서는 두 차원이 같다는 추측]
(4)의 (i)의 $P$는 콤팩트이고 하우스도르프 차원이 $0$이지만 아래 상자 차원은 $\frac12$ 이상입니다. 실제로 눈금 $2^{-k}$에서 $k = 5$이면 $j = 2$이고, $1, \frac12, \frac13, \frac14$가 서로 $\frac{1}{12}$ 이상 떨어져 있어 지름이 $\frac{1}{32}$ 이하인 집합 하나가 두 점을 덮지 못합니다. 그래서 적어도 네 집합이 필요합니다.
:::

:::counterexample[(3)에서 측도가 양수라는 가정을 뺀 진술]
(3)에서 $0 < \mathscr{H}^s(E)$를 빼면 거짓입니다. (4)의 (ii)의 $Q$는 $\overline{\dim}_{\mathrm B} Q \le 1$이지만 하우스도르프 차원은 $1$이 아니라 $0$입니다.
:::

## 확인 질문

:::check[$\operatorname{cvn}_k(E) \le 5 \cdot 2^{k/3}$이 모든 자연수 $k$에서 성립하면 $\mathscr{H}^{1/3}(E)$와 $\dim_{\mathrm H} E$에 대해 무엇을 말할 수 있는가?]
(2)의 (i)을 $s = \frac13$, $C = 5$로 쓰면 $\mathscr{H}^{1/3}(E) \le 5$이고, 따라서 $\dim_{\mathrm H} E \le \frac13$입니다. 아래쪽 부등식은 이것만으로 나오지 않습니다.
:::

:::check[$Q = \mathbb{Q} \cap [0, 1]$의 하우스도르프 차원과 폐포의 하우스도르프 차원은 같은가?]
다릅니다. $\dim_{\mathrm H} Q = 0$이고 $\overline{Q} = [0, 1]$의 하우스도르프 차원은 $1$입니다. 덮개 수는 폐포를 잡아도 그대로이므로 상자 차원은 둘이 같지만, 하우스도르프 차원은 그렇지 않습니다.
:::
