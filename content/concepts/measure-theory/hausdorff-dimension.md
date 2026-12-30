---
title: 하우스도르프 차원
title_en: Hausdorff Dimension
aliases: [Hausdorff dimension, 문턱값, critical exponent]
kind: definition
field: measure-theory
msc: ["28A78", "28A80"]
level: undergrad
summary: "하우스도르프 측도가 무한대에서 0 으로 바뀌는 지수를 그 집합의 하우스도르프 차원이라 한다. 측도의 값에서 차원을 읽는 판정, 부분집합과 합집합의 차원, 유클리드 공간의 집합의 차원이 공간의 차원 이하라는 것, 가산집합의 차원이 0 이라는 것을 보인다."
requires: [number-of-elements-is-unique, archimedean-property, real-power, natural-logarithm, power-of-a-real-number, countably-infinite-set, rationals-are-countable, strings-over-countable-alphabet-are-countable, metric-space, compact-space, diameter, closed-interval-is-compact, euclidean-metric-on-rn, closed-box-in-rn, partition-of-a-box, cantor-set-is-null, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, hausdorff-measure, hausdorff-measure-of-unions, hausdorff-measure-of-compact-sets]
sources:
  - ref: nechba-hausdorff-measure-introduction
    loc: "3.3절 Proposition 7 (p.20–21), Definition 5 (p.21); 3.4절 Proposition 8 i) (p.22–23), Theorem 3 (p.23), Proposition 9 (p.23–24); 4절 Theorem 4 의 증명 a) (p.26)"
    checked: original
    note: "출처 Definition 5 는 ℝⁿ 의 부분집합 A 의 차원을 sup{s ≥ 0 : H^s(A) = +∞} 이자 inf{s ≥ 0 : H^s(A) = 0} 으로 정한다. 이 항목은 하한 쪽을 정의로 삼고 거리공간 전체에서 정했다. 하한으로 정하면 공집합의 차원은 0 이다. (1)은 Proposition 7 ii), (3)의 (i)은 Proposition 8 i), (5)는 Theorem 3 이다. Proposition 9 는 ℝⁿ 의 임의의 집합열의 합집합에서 차원이 상한과 같다고 한다. 이 항목의 (4)는 유한 개의 집합, 콤팩트 집합열, 덮개의 족이 함수로 주어진 집합열로 좁힌 것이다. 예시 '칸토어의 삼분 집합의 차원을 위에서 누르기'의 계산은 Theorem 4 의 증명 a)와 같다."
  - ref: semmes-hausdorff-measure
    loc: "15절 (15.1)–(15.4)와 그 앞뒤 문단 (p.16)"
    checked: original
    note: "출처는 거리공간의 집합의 차원을 H^α 가 +∞ 인 α 의 상한 또는 H^β 가 0 인 β 의 하한으로 정한다. (3)의 (i)은 (15.1), (4)는 (15.2)를 좁힌 것, (2)의 (i)은 (15.4)이다. 출처의 (15.2)는 모든 집합열에 대한 것이다."
  - ref: michelucci-hausdorff-examples
    loc: "Lemma 2.3 의 2, Definition 2.4 (p.4), 3.1절 Step 1 (p.6–7), 3.2절 (12) (p.7), 3.3절 Step 1 (p.10)"
    checked: original
    note: "Definition 2.4 는 차원을 이 항목과 같은 하한으로 정하고 그것이 상한과 같다고 적는다. Lemma 2.3 의 2 는 s > n 이면 ℝⁿ 의 집합의 H^s 가 0 이라는 것이고, (3)의 (ii)의 증명에서 얻는 사실이다. 3절은 덮개의 지름의 거듭제곱의 합이 0 으로 가면 차원이 그 지수 이하라는 방법을 정사각형을 덮는 N² 개의 작은 정사각형과 칸토어의 삼분 집합을 덮는 2^n 개의 구간에 쓴다. (3)의 (ii)의 증명은 정사각형의 계산을 ℝⁿ 의 상자로 한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간은 [[metric-space]]의 것이고, 하우스도르프 측도 $\mathscr{H}^s$와 $s$-지름값 $\operatorname{dm}_s$는 [[hausdorff-measure]]의 것이다. $[0, \infty]$와 그 순서, 상한과 하한은 [[extended-nonnegative-reals]]의 것이고, 그 하한은 $\inf \emptyset = \infty$, 상한은 $\sup \emptyset = 0$이다. 유계 기저열은 [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 것이고, 콤팩트 부분집합은 [[compact-space]], 집합열은 [[sequence-of-sets|집합열]], 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. $n$은 자연수이고, $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 아래에서 $(X, d)$는 거리공간이고 $E$, $F$는 $X$의 부분집합이며, $s$는 $0$ 이상인 실수이다.

**하우스도르프 차원.**
$$
\begin{aligned}
&\dim_{\mathrm H} E = \inf\{s \in \mathbb{R} : \\
&\quad 0 \le s,\ \mathscr{H}^s(E) = 0\}
\end{aligned}
$$
를 $E$의 **하우스도르프 차원**(Hausdorff dimension)이라 한다. 오른쪽은 $[0, \infty]$의 부분집합의 하한이므로 $\dim_{\mathrm H} E$는 $[0, \infty]$의 원소 하나로 정해진다. $\mathscr{H}^s(E) = 0$인 $s$가 없으면 $\dim_{\mathrm H} E = \infty$이다. $\mathscr{H}^0(\emptyset) = 0$이므로 $\dim_{\mathrm H} \emptyset = 0$이다.

다음이 성립한다.

1. (문턱값) $\dim_{\mathrm H} E < s$이면 $\mathscr{H}^s(E) = 0$이다. $s < \dim_{\mathrm H} E$이면 $\mathscr{H}^s(E) = \infty$이다.
2. (측도의 값으로 판정)
   - (i) $0 < \mathscr{H}^s(E) < \infty$이면 $\dim_{\mathrm H} E = s$이다.
   - (ii) $\mathscr{H}^s(E) < \infty$이면 $\dim_{\mathrm H} E \le s$이다. 특히 $\mathscr{H}^s(E) = 0$이면 그렇다.
   - (iii) $0 < \mathscr{H}^s(E)$이면 $s \le \dim_{\mathrm H} E$이다.
3. (단조성과 공간의 차원)
   - (i) $E \subseteq F$이면 $\dim_{\mathrm H} E \le \dim_{\mathrm H} F$이다.
   - (ii) $n < s$이면 $\mathscr{H}^s(\mathbb{R}^n) = 0$이고, $1 < s$이면 $\mathscr{H}^s(\mathbb{R}) = 0$이다. 따라서 $\mathbb{R}^n$의 모든 부분집합의 하우스도르프 차원은 $n$ 이하이고, $\mathbb{R}$의 모든 부분집합의 하우스도르프 차원은 $1$ 이하이다.
4. (합집합)
   - (i) (유한 개) $N$이 $0$ 이상인 정수이고 $E_1, \dots, E_N$이 $X$의 부분집합이면, $E_1 \cup \dots \cup E_N$의 하우스도르프 차원은 $\{\dim_{\mathrm H} E_j : 1 \le j \le N\}$의 상한이다. 특히 $\dim_{\mathrm H}(E \cup F) = \max\{\dim_{\mathrm H} E, \dim_{\mathrm H} F\}$이다.
   - (ii) (콤팩트 집합열) $X$가 유계 기저열을 갖고(예컨대 $X$가 $\mathbb{R}$이거나 $\mathbb{R}^n$이고) $(K_j)$가 모든 항이 $X$의 콤팩트 부분집합인 집합열이면
     $$
     \begin{aligned}
     &\dim_{\mathrm H} \bigcup_{j=1}^{\infty} K_j \\
     &\quad = \sup\{\dim_{\mathrm H} K_j : j \in \mathbb{N}\}
     \end{aligned}
     $$
     이다.
   - (iii) (덮개의 족이 주어진 집합열) $X$의 집합열 $(E_j)$와 $s$가 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (2)의 (ii)의 가정을 만족하면 $\dim_{\mathrm H} \bigcup_{j=1}^{\infty} E_j \le s$이다.
5. (가산집합) $E$가 가산이면 $\dim_{\mathrm H} E = 0$이다.
:::

:::english
Metric spaces are as in the entry on metric spaces, and the Hausdorff measure $\mathscr{H}^s$ and the $s$-diameter value $\operatorname{dm}_s$ are as in the entry on Hausdorff measure. The set $[0, \infty]$ with its order, suprema and infima is as in the entry on extended nonnegative real numbers; there $\inf \emptyset = \infty$ and $\sup \emptyset = 0$. Sequences of bounded basic open sets are as in the theorem on Hausdorff measure of compact sets, and compact subsets, sequences of sets and countable sets are as in the entries on compact spaces, sequences of sets and countably infinite sets. The letter $n$ denotes a natural number, and we give $\mathbb{R}$ the standard metric and $\mathbb{R}^n$ the Euclidean metric. Below, $(X, d)$ is a metric space, $E$ and $F$ are subsets of $X$, and $s$ is a real number $\ge 0$.

**Hausdorff dimension.** The element
$$
\begin{aligned}
&\dim_{\mathrm H} E = \inf\{s \in \mathbb{R} : \\
&\quad 0 \le s,\ \mathscr{H}^s(E) = 0\}
\end{aligned}
$$
is called the **Hausdorff dimension** of $E$. The right-hand side is the infimum of a subset of $[0, \infty]$, so $\dim_{\mathrm H} E$ is a single well-defined element of $[0, \infty]$. If there is no $s$ with $\mathscr{H}^s(E) = 0$, then $\dim_{\mathrm H} E = \infty$. Since $\mathscr{H}^0(\emptyset) = 0$, we have $\dim_{\mathrm H} \emptyset = 0$.

The following hold.

1. (The threshold) If $\dim_{\mathrm H} E < s$, then $\mathscr{H}^s(E) = 0$. If $s < \dim_{\mathrm H} E$, then $\mathscr{H}^s(E) = \infty$.
2. (Criteria from the value of the measure)
   - (i) If $0 < \mathscr{H}^s(E) < \infty$, then $\dim_{\mathrm H} E = s$.
   - (ii) If $\mathscr{H}^s(E) < \infty$, then $\dim_{\mathrm H} E \le s$. In particular this holds if $\mathscr{H}^s(E) = 0$.
   - (iii) If $0 < \mathscr{H}^s(E)$, then $s \le \dim_{\mathrm H} E$.
3. (Monotonicity and the dimension of the space)
   - (i) If $E \subseteq F$, then $\dim_{\mathrm H} E \le \dim_{\mathrm H} F$.
   - (ii) If $n < s$, then $\mathscr{H}^s(\mathbb{R}^n) = 0$; if $1 < s$, then $\mathscr{H}^s(\mathbb{R}) = 0$. Hence every subset of $\mathbb{R}^n$ has Hausdorff dimension at most $n$, and every subset of $\mathbb{R}$ has Hausdorff dimension at most $1$.
4. (Unions)
   - (i) (Finitely many sets) If $N$ is an integer $\ge 0$ and $E_1, \dots, E_N$ are subsets of $X$, then the Hausdorff dimension of $E_1 \cup \dots \cup E_N$ is the supremum of $\{\dim_{\mathrm H} E_j : 1 \le j \le N\}$. In particular, $\dim_{\mathrm H}(E \cup F) = \max\{\dim_{\mathrm H} E, \dim_{\mathrm H} F\}$.
   - (ii) (Sequences of compact sets) If $X$ has a sequence of bounded basic open sets (for example, if $X$ is $\mathbb{R}$ or $\mathbb{R}^n$) and $(K_j)$ is a sequence of sets all of whose terms are compact subsets of $X$, then
     $$
     \begin{aligned}
     &\dim_{\mathrm H} \bigcup_{j=1}^{\infty} K_j \\
     &\quad = \sup\{\dim_{\mathrm H} K_j : j \in \mathbb{N}\}.
     \end{aligned}
     $$
   - (iii) (Sequences with a given family of covers) If a sequence $(E_j)$ of subsets of $X$ and $s$ satisfy the hypothesis of (2)(ii) of the theorem on Hausdorff measure of unions, then $\dim_{\mathrm H} \bigcup_{j=1}^{\infty} E_j \le s$.
5. (Countable sets) If $E$ is countable, then $\dim_{\mathrm H} E = 0$.
:::

## 직관

집합 하나를 정해 두고 지수 $s$를 $0$에서부터 키워 가며 $\mathscr{H}^s(E)$를 봅시다. 많은 집합에서 그 값은 처음에 $\infty$이다가 어느 지수를 지나면 갑자기 $0$이 됩니다. 두 값 사이를 천천히 내려오는 일은 없습니다. 그 바뀌는 자리가 하우스도르프 차원입니다. 선분을 재는 데 알맞은 지수는 $1$이고 판을 재는 데 알맞은 지수는 $2$인데, 알맞은 지수가 정수가 아닌 집합도 있습니다.

문턱에서의 값, 곧 $s = \dim_{\mathrm H} E$일 때의 $\mathscr{H}^s(E)$에 대해서는 정의가 아무 말도 하지 않습니다. $0$일 수도, 양의 실수일 수도, $\infty$일 수도 있습니다. 다만 그 값이 양의 실수인 지수를 하나라도 찾으면 그 지수가 차원입니다((2)의 (i)).

차원을 재는 일은 두 쪽으로 나뉩니다. 위에서 누르려면 좋은 덮개를 보여 주면 됩니다. 얼마든지 잘게 덮으면서도 지름의 $s$제곱의 합을 정해진 수 아래로 묶을 수 있으면 차원은 $s$ 이하입니다. 아래에서 받치려면 $\mathscr{H}^s(E)$가 $0$이 아님을 보여야 하고, 그러려면 모든 덮개를 상대해야 합니다. 뒤쪽이 훨씬 어렵습니다.

유한 개의 조각을 합친 집합의 차원은 가장 큰 조각의 차원입니다. 조각을 더한다고 지수가 커지지 않습니다. 점은 끝없이 많이 모아도 가산 개이면 차원이 $0$입니다((5)).

## 성질의 증명

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "합집합 (n)"은 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 번호, "콤팩트 (n)"은 [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 번호, "확장 (n)"은 [[extended-nonnegative-reals]]의 번호이다.

**(1).** $\dim_{\mathrm H} E < s$이면 확장 (5)의 (v)에 의해 $\mathscr{H}^t(E) = 0$이고 $t < s$인 실수 $t \ge 0$이 있고, 측도 (4)의 (ii)에 의해 $\mathscr{H}^s(E) = 0$이다. $s < \dim_{\mathrm H} E$라 하자. $s < t < \dim_{\mathrm H} E$인 실수 $t$를 잡으면 $t$는 $\mathscr{H}^t(E) = 0$인 지수가 아니므로 $0 < \mathscr{H}^t(E)$이고, 측도 (4)의 (iii)에 의해 $\mathscr{H}^s(E) = \infty$이다.

**(2).** (ii) $s < \dim_{\mathrm H} E$이면 (1)에 의해 $\mathscr{H}^s(E) = \infty$이다. 그 대우이다. (iii) $\dim_{\mathrm H} E < s$이면 (1)에 의해 $\mathscr{H}^s(E) = 0$이다. 그 대우이다. (i)은 (ii)와 (iii)을 합친 것이다.

**(3).** (i) 측도 (3)에 의해 $\mathscr{H}^s(F) = 0$이면 $\mathscr{H}^s(E) = 0$이므로, 확장 (5)의 (vi)에 의해 하한이 비교된다.

(ii) $n < s$라 하자. 자연수 $j$에 대하여 $K_j$를 모든 자리의 값이 $-j$인 점과 $j$인 점이 정하는 $\mathbb{R}^n$의 닫힌 상자라 하자. $m$이 자연수이면 $K_j$의 $m$등분 균등 분할의 작은 상자는 $m^n$개이고([[partition-of-a-box|상자의 분할]]의 (1)의 (iv)와 (7)) $K_j$를 덮으며((3)), 변의 길이가 모두 $2j/m$이므로 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (4)에 의해 지름이 $c/m$ 이하이다($c = 2j\sqrt{n}$). 측도 (1)의 (iii)에 의해 지름값의 합은
$$
m^n \left(\frac{c}{m}\right)^s = \frac{c^s}{m^{s-n}}
$$
이하이다. $\varepsilon$이 양의 실수이면 $(c^s/\varepsilon)^{1/(s-n)} < m$인 자연수 $m$이 있고([[archimedean-property]]) 그때 이 수는 $\varepsilon$보다 작다. $K_j$는 콤팩트이므로 콤팩트 (2)의 (iii)에 의해 $\mathscr{H}^s(K_j) = 0$이다. $\mathbb{R}^n = \bigcup_{j=1}^{\infty} K_j$이므로 콤팩트 (3)에 의해 $\mathscr{H}^s(\mathbb{R}^n) = 0$이다. $\mathbb{R}$에서는 $K_j = [-j, j]$를 길이 $2j/m$인 닫힌구간 $m$개로 덮으면 같은 계산이 $n = 1$로 성립한다($[-j, j]$는 [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 1에 의해 콤팩트이다).

따라서 $n < s$인 모든 $s$가 $\mathscr{H}^s(\mathbb{R}^n) = 0$을 만족하여 $\dim_{\mathrm H} \mathbb{R}^n \le n$이고, (i)에 의해 부분집합의 차원도 $n$ 이하이다. $\mathbb{R}$도 같다.

**(4).** 합집합을 $A$, 조각의 차원의 상한을 $\sigma$라 하자. (i)과 (ii)에서는 (3)의 (i)에 의해 $\sigma \le \dim_{\mathrm H} A$이다. $\sigma = \infty$이면 끝났다. $\sigma$가 실수이고 $\sigma < s$이면 (1)에 의해 모든 조각의 $\mathscr{H}^s$가 $0$이고, (i)에서는 합집합 (1), (ii)에서는 콤팩트 (3)의 (ii)에 의해 $\mathscr{H}^s(A) = 0$이다. 따라서 $\dim_{\mathrm H} A \le s$이고, $\sigma$보다 큰 모든 실수 $s$에서 그러하므로 $\dim_{\mathrm H} A \le \sigma$이다. $\mathbb{R}$과 $\mathbb{R}^n$이 유계 기저열을 갖는 것은 콤팩트 (3)의 (i)이다. (iii)은 합집합 (2)의 (ii)와 이 항목의 (2)의 (ii)이다.

**(5).** 합집합 (3)에 의해 $0 < s$인 모든 $s$에서 $\mathscr{H}^s(E) = 0$이므로 하한은 $0$이다.
:::

## 예시와 반례

:::example[칸토어의 삼분 집합의 차원을 위에서 누르기]
[[cantor-set-is-null|칸토어의 삼분 집합]] $C$는 자연수 $k$마다 길이가 $(1/3)^k$인 닫힌구간 $2^k$개로 덮입니다. $s = \frac{\ln 2}{\ln 3}$이면 $3^s = 2$이므로 지름값의 합은 $2^k (1/3)^{ks} = 2^k \cdot 2^{-k} = 1$입니다. $k$를 키우면 지름은 얼마든지 작아지고 합은 그대로 $1$이므로 모든 $\delta$에서 $\mathscr{H}^s_\delta(C) \le 1$이고, $\mathscr{H}^s(C) \le 1$입니다. (2)의 (ii)에 의해 $\dim_{\mathrm H} C \le \frac{\ln 2}{\ln 3}$입니다. 덮개 하나의 종류만 본 것이므로 이 계산은 위쪽 부등식만 줍니다.
:::

:::example[유리점 전체]
$\mathbb{Q} \subseteq \mathbb{R}$은 가산이므로([[rationals-are-countable|유리수의 가산성]]의 (5)) $\dim_{\mathrm H} \mathbb{Q} = 0$입니다. $\mathbb{R}^n$에서 모든 성분이 유리수인 점 전체의 집합도, $\mathbb{Q}$ 위의 길이 $n$인 기호열의 집합이므로 가산이고([[strings-over-countable-alphabet-are-countable|기호열의 가산성]]의 (2)) 차원이 $0$입니다. 이 집합은 $\mathbb{R}^n$의 어느 공과도 만날 만큼 빽빽하지만 차원에는 그것이 나타나지 않습니다.
:::

:::counterexample[문턱에서의 측도가 양의 실수라는 추측]
$\dim_{\mathrm H} E = s$라고 해서 $0 < \mathscr{H}^s(E) < \infty$인 것은 아닙니다. $\mathbb{R}$에서 $E = \mathbb{N}$이면 가산이므로 $\dim_{\mathrm H} \mathbb{N} = 0$인데 무한집합이므로 $\mathscr{H}^0(\mathbb{N}) = \infty$입니다. $E = \emptyset$이면 차원이 $0$인데 $\mathscr{H}^0(\emptyset) = 0$입니다([[hausdorff-measure]]의 (5)). 그래서 (2)의 (i)은 거꾸로 읽을 수 없습니다.
:::

## 확인 질문

:::check[$\mathscr{H}^{1/2}(E) = \infty$이고 $\mathscr{H}^{2/3}(E) = 0$이면 $\dim_{\mathrm H} E$에 대해 무엇을 알 수 있는가?]
$\frac12 \le \dim_{\mathrm H} E \le \frac23$입니다. 왼쪽은 (2)의 (iii), 오른쪽은 (2)의 (ii)입니다. 이 두 값만으로는 어느 지수인지 더 좁힐 수 없습니다.
:::

:::check[$\mathbb{R}^2$의 집합 $E$를 차원이 각각 $1$, $\frac12$, $0$인 세 집합으로 나누었다. $E$의 차원은 얼마인가?]
$1$입니다. (4)의 (i)에 의해 합집합의 차원은 세 수의 최댓값입니다. 차원을 더하지 않습니다.
:::
