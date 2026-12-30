---
title: 단면이 모두 부피 0 인 콤팩트 집합
title_en: Compact Sets All of Whose Slices Have Content Zero
aliases: [단면과 부피 0, slices of content zero]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "콤팩트 집합 A 를 첫째 좌표의 값 t 로 자른 단면이 모든 t 에서 부피가 0 이면 A 도 부피가 0 이다. 콤팩트 집합의 단면은 콤팩트이고, t 의 단면을 품는 열린집합은 t 에 가까운 단면도 모두 품는다."
requires: [euclidean-metric-on-rn, rn-identifications-and-concatenation, compact-space, set-of-content-zero, closed-box-in-rn, subboxes-and-covering-boxes, heine-borel-in-rn, sum-over-a-finite-set, continuity-criteria, closed-subset-of-compact, continuity-of-maps-into-rn, continuous-image-of-compact, compact-metric-closed-and-bounded, open-set-in-metric-space, open-sets-of-a-metric-space, closed-interval-is-compact, lebesgue-number-lemma, archimedean-property]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "5.10절, 사실 (vi) (p.115)"
    checked: original
    note: "Benedetti 는 사드의 정리 앞에 해석학에서 가져오는 사실을 증명 없이 늘어놓고, 그 (vi)에 'Fubini property'라는 이름으로 ℝ^h × ℝ^k 의 열린집합 U 의 부분집합 X 의 단면이 모두 negligible 이면 X 가 negligible 이라고 적는다. X 에 붙은 다른 조건은 없다. 이 항목은 첫째 좌표 하나로 자르는 경우(h = 1)만 다루고, X 를 콤팩트 집합으로 두며, negligible(르베그 측도 0) 대신 유한 개의 상자로 덮는 '부피가 0'을 쓴다. 증명은 이 사이트의 도구로 짠 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$q$는 자연수이다. $\mathbb{R}^q$와 $\mathbb{R}^{1+q}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 실수 $t$에 대한 $te_1 \in \mathbb{R}^1$과 이어 붙인 벡터 $te_1 \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. 곧 $y \in \mathbb{R}^q$이면 $te_1 \frown y$는 첫째 좌표가 $t$이고 그 뒤의 좌표가 차례로 $y_1, \dots, y_q$인 $\mathbb{R}^{1+q}$의 점이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이다.

**단면.** $A \subseteq \mathbb{R}^{1+q}$이고 $t$가 실수일 때
$$
A_t = \{y \in \mathbb{R}^q : te_1 \frown y \in A\}
$$
를 $A$의 $t$에서의 **단면**(slice of $A$ at $t$)이라 한다.

$A$가 $\mathbb{R}^{1+q}$의 콤팩트 부분집합이라 하자. 다음이 성립한다.

1. (단면) $t$가 실수라 하자.
   - (i) $A_t$는 $\mathbb{R}^q$의 콤팩트 부분집합이다.
   - (ii) $O$가 $\mathbb{R}^q$의 열린집합이고 $A_t \subseteq O$이면, $|s - t| < \delta$인 모든 실수 $s$에서 $A_s \subseteq O$인 양수 $\delta$가 있다.
2. (단면이 모두 부피 $0$이면) 모든 실수 $t$에서 $A_t$가 부피가 $0$이면, $A$는 부피가 $0$이다.
:::

:::english
Let $q$ be a natural number. For a real number $t$ and $y \in \mathbb{R}^q$, let $te_1 \frown y$ be the point of $\mathbb{R}^{1+q}$ whose first coordinate is $t$ and whose remaining coordinates are $y_1, \dots, y_q$.

**Slices.** For $A \subseteq \mathbb{R}^{1+q}$ and a real number $t$, the **slice** of $A$ at $t$ is
$$
A_t = \{y \in \mathbb{R}^q : te_1 \frown y \in A\}.
$$

Let $A$ be a compact subset of $\mathbb{R}^{1+q}$. Then the following hold.

1. (Slices) Let $t$ be a real number.
   - (i) $A_t$ is a compact subset of $\mathbb{R}^q$.
   - (ii) If $O$ is an open subset of $\mathbb{R}^q$ with $A_t \subseteq O$, then there is $\delta > 0$ such that $A_s \subseteq O$ for every real number $s$ with $|s - t| < \delta$.
2. (All slices of content zero) If $A_t$ has content zero for every real number $t$, then $A$ has content zero.
:::

## 직관

책의 모든 쪽에 잉크가 거의 묻지 않았다면 책 전체의 잉크도 거의 없을 것입니다. 그런데 $A$의 단면은 실수 $t$마다 하나씩 있어서, 단면마다 작은 덮개를 찾아도 덮개의 개수가 끝이 없습니다. 유한 개의 상자로 $A$ 전체를 덮으려면 덮개 하나로 여러 단면을 한꺼번에 덮어야 합니다.

그 일을 해 주는 것이 콤팩트성입니다. $A$가 콤팩트이면 $t$를 조금 움직일 때 단면이 갑자기 밖으로 튀어나가지 못합니다. $t$에서의 단면을 덮는 상자들을 조금 넓혀 두면 가까운 $s$의 단면도 그 안에 머뭅니다. 그래서 $t$의 구간을 유한 개의 짧은 구간으로 나누고, 짧은 구간마다 덮개 하나를 쓸 수 있습니다. 덮개의 부피의 합이 $\varepsilon$보다 작으면, 여기에 구간의 길이를 곱해 모두 더한 값은 전체 구간의 길이의 $\varepsilon$배보다 작습니다.

## 증명

:::idea
단면 $A_t$의 덮개를 조금 넓혀 그 내부가 $A_t$를 품게 하면, (1)의 (ii)에 의해 같은 덮개가 $t$에 가까운 모든 단면을 덮습니다. 이런 $t$의 범위들이 닫힌구간을 덮으므로, 르베그 수를 써서 닫힌구간을 유한 개로 똑같이 나누면 조각마다 덮개 하나로 충분합니다.
:::

:::hint
(1)의 (ii)는 $A$의 점 가운데 뒤쪽 좌표가 $O$ 밖에 있는 것들을 모은 집합 $F$를 봅니다. $F$는 콤팩트이고, $F$의 첫째 좌표들의 집합은 $t$를 원소로 갖지 않는 닫힌집합입니다.
:::

:::hint
$\mathbb{R}^q$의 상자 $B$와 길이가 $w$인 구간을 이어 붙인 상자의 부피는 $w \operatorname{vol}(B)$입니다.
:::

:::proof
"부피 0 ($n$)"은 [[set-of-content-zero]], "상자 ($n$)"은 [[closed-box-in-rn]], "넓힌 상자 ($n$)"은 [[subboxes-and-covering-boxes]], "이어 붙이기 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], "하이네–보렐 ($n$)"은 [[heine-borel-in-rn]], "합 ($n$)"은 [[sum-over-a-finite-set]]의 번호이다. 이어 붙이기 (4)의 (i)에 의해 $\mathbb{R}^{1+q}$의 모든 점 $x$는 $x = x_1e_1 \frown y$ 꼴로 정확히 한 가지로 쓰이고, 이때 $y_k = x_{k+1}$이다. $x$에서의 값이 이 $y$인 함수를 $\beta : \mathbb{R}^{1+q} \to \mathbb{R}^q$라 하자. 이어 붙이기 (4)의 (ii)와 (iii)에 의해 $\beta$는 선형이고 $\lVert \beta(x) - \beta(x') \rVert \le \lVert x - x' \rVert$이므로 연속이다. 콤팩트 집합 $A$는 하이네–보렐 (3)에 의해 닫혀 있고 유계이며, 하이네–보렐 (2)에 의해 $A$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r$인 양수 $r$이 있다.

**1의 (i)의 증명.** $y$에서의 값이 $te_1 \frown y$인 함수 $\mathbb{R}^q \to \mathbb{R}^{1+q}$는 이어 붙이기 (4)의 (viii)에 의해 연속이고, $A_t$는 이 함수에 의한 닫힌집합 $A$의 역상이다. 그래서 [[continuity-criteria|연속의 판정]]의 (1)에 의해 $A_t$는 닫힌집합이다. $y \in A_t$이면 $y_k$는 $A$의 점 $te_1 \frown y$의 $k + 1$번째 좌표이므로 $|y_k| \le r$이고, 하이네–보렐 (2)에 의해 $A_t$는 유계이다. 하이네–보렐 (3)에 의해 $A_t$는 콤팩트이다.

**1의 (ii)의 증명.** $F = \{x \in A : \beta(x) \notin O\}$로 두자. $\mathbb{R}^q - O$는 닫힌집합이고 $\beta$는 연속이므로, 그 역상은 [[continuity-criteria|연속의 판정]]의 (1)에 의해 닫힌집합이다. $F$는 $A$와 이 역상의 교집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이다. 첫째 좌표 함수 $\mathbb{R}^{1+q} \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이므로, [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해 $P = \{x_1 : x \in F\}$는 $\mathbb{R}$의 콤팩트 부분집합이고, [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합에 관한 정리]]의 (3)에 의해 닫힌집합이다.

$t \notin P$이다. $t = x_1$인 $x \in F$가 있다면 $x = te_1 \frown \beta(x) \in A$이므로 $\beta(x) \in A_t \subseteq O$인데, 이것은 $F$의 정의와 어긋난다. $\mathbb{R} - P$는 열린집합이므로 [[open-set-in-metric-space]]의 정의에 의해, $|s - t| < \delta$인 모든 실수 $s$에서 $s \notin P$인 양수 $\delta$가 있다. 그런 $s$에서 $y \in A_s$라 하자. $y \notin O$라면 $x = se_1 \frown y$는 $A$의 점이고 $\beta(x) = y \notin O$이므로 $x \in F$이고 $s = x_1 \in P$가 되어 어긋난다. 따라서 $A_s \subseteq O$이다.

**2의 증명.** 모든 실수 $t$에서 $A_t$가 부피가 $0$이라 하고, 양수 $\varepsilon$이 주어졌다고 하자. $\mathbb{R}$의 열린집합 $U$가 *좋다*는 것은, 부피의 합이 $\varepsilon$보다 작은 $\mathbb{R}^q$의 닫힌 상자의 유한족 $(B_j)_{j \in J}$가 있어 모든 $s \in U$에서 $A_s \subseteq \bigcup_{j \in J} B_j$라는 것이라 하자.

*단계 1: 모든 실수 $t$는 어떤 좋은 열린집합의 원소이다.* $A_t$가 부피가 $0$이므로, 부피의 합 $\sigma$가 $\varepsilon$보다 작은 $A_t$의 유한 상자 덮개 $(C_j)_{j \in J}$가 있다. $J$가 유한집합이므로 모든 $C_j$의 모든 변의 길이 이상인 실수 $D \ge 0$이 있다($J = \emptyset$이면 $D = 0$으로 둔다). $\lambda = 2q(D + 2)^{q-1}$로 두고
$$
\eta = \min\Bigl\{1,\ \frac{\varepsilon - \sigma}{|J|\lambda + 1}\Bigr\}
$$
로 두면 $0 < \eta \le 1$이고 $|J|\lambda\eta < \varepsilon - \sigma$이다. $B_j$를 $C_j$를 $\eta$만큼 넓힌 상자 $C_j^{+\eta}$라 하자. 넓힌 상자 (4)의 (iii)과 합 (4)의 (i), (ii), (iv)에 의해
$$
\begin{aligned}
\sum_{j \in J} \operatorname{vol}(B_j) &\le \sum_{j \in J} \bigl(\operatorname{vol}(C_j) + \lambda\eta\bigr) \\
&= \sigma + |J|\lambda\eta < \varepsilon
\end{aligned}
$$
이다. 어떤 $j \in J$에서 $\operatorname{Int} B_j$에 드는 점 전체의 집합을 $O$라 하자. $O$는 열린집합들의 합집합이므로 [[open-sets-of-a-metric-space|거리공간의 열린집합의 성질]]의 (2)에 의해 열린집합이고, 넓힌 상자 (4)의 (ii)에 의해 $C_j \subseteq \operatorname{Int} B_j$이므로 $A_t \subseteq O$이다($J = \emptyset$이면 $A_t = O = \emptyset$이다). (1)의 (ii)에 의해 $|s - t| < \delta$인 모든 $s$에서 $A_s \subseteq O \subseteq \bigcup_{j \in J} B_j$인 양수 $\delta$가 있다. 그래서 $|s - t| < \delta$인 실수 $s$ 전체의 집합은 $t$를 원소로 갖는 좋은 열린집합이다.

*단계 2: 구간을 똑같이 나누기.* 닫힌구간 $[-r, r]$는 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $\mathbb{R}$의 콤팩트 부분집합이고, 단계 1에 의해 좋은 열린집합 전체의 집합족의 합집합에 포함된다. [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 $[-r, r]$에 대한 이 집합족의 르베그 수 $\delta_0 > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $2r/\delta_0 < N$인 자연수 $N$이 있다. $w = 2r/N$으로 두면 $0 < w < \delta_0$이다. $0 \le i \le N$인 정수 $i$에 대하여 $t_i = -r + iw$로 두면 $t_0 = -r$이고 $t_N = r$이다.

$i \in \{1, \dots, N\}$이라 하자. $t_{i-1} \in [-r, r]$이므로 르베그 수의 정의에 의해, $|s - t_{i-1}| < \delta_0$인 실수 $s$를 모두 원소로 갖는 좋은 열린집합 $U$가 있다. $t_{i-1} \le s \le t_i$이면 $|s - t_{i-1}| \le w < \delta_0$이므로 $s \in U$이다. 따라서 다음이 성립한다.

(가) 모든 $i \in \{1, \dots, N\}$에 대하여, 부피의 합이 $\varepsilon$보다 작은 $\mathbb{R}^q$의 닫힌 상자의 유한족 $(B_j)_{j \in J}$가 있어 $t_{i-1} \le s \le t_i$인 모든 실수 $s$에서 $A_s \subseteq \bigcup_{j \in J} B_j$이다.

*단계 3: 조각마다 덮고 모으기.* $i \in \{1, \dots, N\}$에 대하여, 집합 $\{x \in A : x_1 \le t_i\}$에 부피의 합이 $iw\varepsilon$보다 작은 유한 상자 덮개가 있음을 $i$에 대한 귀납으로 보인다.

먼저 $i \in \{1, \dots, N\}$에 대하여 $H_i = \{x \in A : t_{i-1} \le x_1 \le t_i\}$에 부피의 합이 $w\varepsilon$보다 작은 유한 상자 덮개가 있음을 보인다. (가)의 유한족 $(B_j)_{j \in J}$를 잡고 $I = \{se_1 : t_{i-1} \le s \le t_i\}$로 두자. 상자 (7)의 (i)에 의해 $I$는 부피가 $w$인 $\mathbb{R}^1$의 닫힌 상자이고, 상자 (8)에 의해 $I \frown B_j$는 부피가 $w\operatorname{vol}(B_j)$인 $\mathbb{R}^{1+q}$의 닫힌 상자이다. $x \in H_i$이면 $\beta(x) \in A_{x_1}$이므로 $\beta(x) \in B_j$인 $j \in J$가 있고, $x = x_1e_1 \frown \beta(x) \in I \frown B_j$이다. 그래서 $(I \frown B_j)_{j \in J}$는 $H_i$의 유한 상자 덮개이고, 그 부피의 합은 합 (4)의 (i)에 의해 $w \sum_{j \in J} \operatorname{vol}(B_j) < w\varepsilon$이다.

$i = 1$일 때, $x \in A$이면 $-r \le x_1$이므로 $\{x \in A : x_1 \le t_1\} = H_1$이고 방금 보인 것이 귀납의 시작이다. $i < N$이고 $i$에서 성립한다고 하자. $\{x \in A : x_1 \le t_{i+1}\}$의 점은 $\{x \in A : x_1 \le t_i\}$에 들거나 $H_{i+1}$에 든다. 두 집합의 유한 상자 덮개를 첨수의 집합이 서로소가 되게 잡아 하나로 모으면, 합 (5)의 (i)에 의해 부피의 합이 $iw\varepsilon + w\varepsilon = (i + 1)w\varepsilon$보다 작은 유한 상자 덮개를 얻는다.

$i = N$에서 $\{x \in A : x_1 \le t_N\} = A$이고 $Nw = 2r$이므로, $A$에는 부피의 합이 $2r\varepsilon$보다 작은 유한 상자 덮개가 있다. $r$은 $\varepsilon$과 관계없이 정한 양수이고 $\varepsilon$은 아무 양수였으므로, 양수 $\varepsilon_0$이 주어지면 $\varepsilon = \varepsilon_0/(2r)$에 이것을 써서 부피의 합이 $\varepsilon_0$보다 작은 덮개를 얻는다. 따라서 $A$는 부피가 $0$이다.
:::

## 예시와 반례

:::example[구면은 부피가 0 이다]
$n$이 자연수이고 $\rho \ge 0$일 때 $S = \{x \in \mathbb{R}^n : \lVert x \rVert = \rho\}$가 부피가 $0$이라는 것을 $n$에 대한 귀납으로 보입시다. $n = 1$이면 $S$의 점은 $\rho e_1$과 $-\rho e_1$뿐이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iii)에 의해 부피가 $0$입니다.

$n$에서 성립한다고 하고 $\mathbb{R}^{1+n}$의 $S$를 봅시다. 노름은 연속이므로 $S$는 닫힌집합이고, 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트입니다. $\lVert te_1 \frown y \rVert^2 = t^2 + \lVert y \rVert^2$이므로, $|t| \le \rho$이면 단면 $S_t$는 $\lVert y \rVert = \sqrt{\rho^2 - t^2}$인 $y \in \mathbb{R}^n$ 전체의 집합이고, $|t| > \rho$이면 $S_t = \emptyset$입니다. 귀납 가정에 의해 모든 단면이 부피가 $0$이므로, (2)에 의해 $S$는 부피가 $0$입니다.
:::

:::counterexample[단면마다 점이 유한 개인데 정사각형에 조밀한 집합]
$A$가 콤팩트가 아니면 유계여도 (2)가 성립하지 않을 수 있습니다. $k$가 자연수, $a$가 $1 \le a < 2^k$인 홀수, $c$가 $0 \le c \le 2^k$인 정수일 때의 점 $(a/2^k,\ c/2^k)$ 전체의 집합을 $A \subseteq \mathbb{R}^2$라 합시다. $A$는 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자 $Q$에 포함됩니다.

실수 $t$를 하나 정합시다. $t = a/2^k$인 자연수 $k$와 홀수 $a$는 많아야 한 쌍입니다. $k < l$이고 $a/2^k = b/2^l$이면 $b = 2^{l-k}a$가 짝수가 되고, $k = l$이면 $a = b$이기 때문입니다. 그래서 단면 $A_t$는 공집합이거나 점이 $2^k + 1$개인 집합이고, [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (ii), (iii)에 의해 부피가 $0$입니다.

그런데 $A$는 $Q$의 모든 점에 한없이 가깝습니다. $x \in Q$와 자연수 $k$를 잡읍시다. $1$ 이상 $2^k$ 미만인 홀수 $a$마다 $a - 1$ 이상 $a + 1$ 이하인 수들을 모으면 $0$ 이상 $2^k$ 이하인 수가 모두 나오므로, $|2^kx_1 - a| \le 1$인 홀수 $a$가 있습니다. 또 $|2^kx_2 - c| \le 1$인 정수 $0 \le c \le 2^k$도 있습니다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (iii)에 의해 $x$와 $(a/2^k,\ c/2^k)$의 거리는 $2/2^k$ 이하이고, 이 값은 $k$를 크게 잡으면 얼마든지 작아집니다. 따라서 $Q \subseteq \overline{A}$입니다. $Q$는 비퇴화 닫힌 상자이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 $\overline{A}$는 부피가 $0$이 아니고, 같은 항목의 (3)의 (ii)에 의해 $A$도 부피가 $0$이 아닙니다.
:::

:::counterexample[닫혀 있지만 유계가 아닌 직선]
$A = \{(t, 0) : t \in \mathbb{R}\} \subseteq \mathbb{R}^2$는 닫힌집합이고, 모든 단면 $A_t$는 한 점 $0_{\mathbb{R}^1}$로 이루어져 부피가 $0$입니다. 그러나 $A$는 유계가 아니므로 [[set-of-content-zero|부피가 0 인 집합]]의 (3)의 (i)에 의해 부피가 $0$이 아닙니다. 콤팩트라는 가정에서 유계라는 쪽만 빠져도 (2)는 성립하지 않습니다.
:::

## 확인 질문

:::check[콤팩트 집합 A 가 부피가 0 이면 A 의 모든 단면도 부피가 0 인가?]
그렇지 않습니다. $A = \{(0, u) : 0 \le u \le 1\} \subseteq \mathbb{R}^2$는 퇴화 닫힌 상자이므로 콤팩트이고 부피가 $0$입니다. 그런데 $t = 0$에서의 단면은 $\{ue_1 : 0 \le u \le 1\}$이고, 이것은 부피가 $1$인 $\mathbb{R}^1$의 닫힌 상자이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 부피가 $0$인 집합이 아닙니다. (2)의 역은 성립하지 않습니다.
:::

:::check[콤팩트 집합 A 의 단면이 t = 0 하나를 뺀 모든 t 에서 부피가 0 이면, A 는 부피가 0 인가?]
그렇습니다. $A$의 모든 점의 좌표의 절댓값이 $r$ 이하라 하고, $0 < \delta$인 $\delta$를 잡읍시다. $A$의 점 가운데 $|x_1| \ge \delta$인 것들의 집합은 콤팩트 집합과 닫힌집합의 교집합이라 콤팩트이고, 그 단면은 $A_t$이거나 공집합이므로 (2)에 의해 부피가 $0$입니다. 나머지 점들은 첫째 변의 길이가 $2\delta$이고 다른 변의 길이가 $2r$인 상자 하나에 들고, 그 부피는 $2\delta(2r)^q$입니다. $\delta$를 작게 잡으면 이 부피도 얼마든지 작아지므로 $A$는 부피가 $0$입니다.
:::
