---
title: 닫힌집합에서 고르는 함수
title_en: Selecting Points from Closed Sets
aliases: [닫힌집합의 선택함수, 정렬 가분 공간의 완비와 칸토어 완비, 연속인 전사의 오른쪽 역함수, selection from closed sets, choice function for closed sets]
kind: theorem
field: functional-analysis
msc: ["54E50", "54C65", "03E25", "46B26"]
level: grad
summary: 완비인 정렬 가분 거리공간에는 공집합이 아닌 닫힌집합마다 그 안의 점을 하나씩 주는 함수가 있다. 정렬된 조밀한 집합을 하나 정하면 점이 식으로 정해지므로 선택 공리를 쓰지 않는다. 그래서 그런 공간은 칸토어 완비이고, 닫힌 부분집합도 정렬 가분이며, 연속인 전사에는 오른쪽 역함수가 있다.
requires: [well-orderably-separable-space, separable-normed-space, cantor-complete-metric-space, complete-metric-space, cauchy-sequence-in-metric-space, banach-space, normed-space, metric-space, metric-space-examples, open-ball, closed-set, dense-subset, diameter, distance-to-a-set, well-ordered-set, recursion-theorem, continuous-map, continuity-criteria, closed-set-and-limits, metric-space-is-hausdorff]
proof: full
sources:
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 증명 (6) (p.4), Proposition 2.0.3 (p.4)"
    checked: original
    note: "Proposition 2.0.3 은 가분 바나흐 공간의 닫힌 부분집합이 모두 가분이라는 것을 다른 책의 특수한 경우로 적고 증명하지 않는다. (3)은 가분 대신 정렬 가분으로 적은 꼴이고 증명은 이 항목의 것이다. 2.0.1 의 증명 (6)은 가분인 완비 거리공간의 베어 범주 정리에 선택이 필요 없고, 증명 안에서 잡는 점을 조밀한 열에서 차례로 고를 수 있다고 적는다. 이 항목의 증명도 조밀한 집합의 점을 차례로 잡는다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "4절 4.1.3 Theorem 의 (ii)와 증명 (p.10)"
    checked: original
    note: "정렬된 기수 크기의 조밀한 부분집합이 있는 힐베르트 공간의 닫힌 부분공간마다 크기가 그 기수 이하인 정규직교 기저가 있다는 것을, 조밀한 부분집합을 그 부분공간으로 사영한 상에서 시작하여 보인다. (3)은 사영이 없는 거리공간에서 조밀한 부분집합을 옮기는 꼴이고 증명이 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
정렬 가분과 정렬된 조밀한 집합은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이고, 완비는 모든 코시 수열이 수렴한다는 [[complete-metric-space|완비 거리공간]]의 뜻, 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 것이다. 바나흐 공간은 [[banach-space|바나흐 공간]], 열린 공 $B(x, r)$는 [[open-ball|열린 공]]의 것이다.

$(X, d)$가 완비인 정렬 가분 거리공간이고 $(D, \preceq)$가 $X$의 정렬된 조밀한 집합이라 하자. $X$의 공집합이 아닌 닫힌집합 전체의 집합을 $\mathcal{F}$라 한다. 다음이 성립한다.

1. (고르는 함수) 모든 $F \in \mathcal{F}$에서 $c(F) \in F$인 함수 $c : \mathcal{F} \to X$가 있다. $c$는 $(D, \preceq)$로 정해진다.
2. (가까운 점을 고르는 함수) 자연수 $n$, $a \in D$, $F \in \mathcal{F}$가 $F \cap B(a, 1/n) \ne \emptyset$을 만족하는 순서쌍 $(n, a, F)$마다 점 $c_{n,a}(F) \in F$가 정해져 있고
   $$
   d\bigl(a, c_{n,a}(F)\bigr) \le \frac{3}{n}
   $$
   이다. 이 대응도 $(D, \preceq)$로 정해진다.
3. (닫힌 부분집합) $X$의 모든 닫힌집합은 부분공간 거리로 완비이고 정렬 가분이다.
4. (칸토어 완비) $X$는 칸토어 완비이다. 따라서 정렬 가분인 거리공간이 칸토어 완비인 것은 정확히 완비일 때이고, 정렬 가분인 노름공간이 바나흐 공간인 것은 정확히 완비일 때이다. 정렬 가분인 바나흐 공간의 닫힌 부분공간은 정렬 가분인 바나흐 공간이다.
5. (오른쪽 역함수) $Y$가 거리공간이고 $f : X \to Y$가 연속인 전사이면, 모든 $y \in Y$에서 $f(g(y)) = y$인 함수 $g : Y \to X$가 있다. $g$가 연속이라고는 하지 않는다.
6. (가분인 경우) $X$가 완비이고 가분이면 (1)–(5)가 아무 가정 없이 성립한다.
:::

:::english
Well-orderable separability and well-ordered dense sets are as in the entry on well-orderably separable spaces. "Complete" means that every Cauchy sequence converges, and Cantor completeness is as in the entry on Cantor complete metric spaces. Banach spaces and open balls $B(x, r)$ are as in their entries.

Let $(X, d)$ be a complete, well-orderably separable metric space and let $(D, \preceq)$ be a well-ordered dense set of $X$. Let $\mathcal{F}$ be the set of all nonempty closed sets of $X$. The following hold.

1. (Selection function) There is a function $c : \mathcal{F} \to X$ with $c(F) \in F$ for all $F \in \mathcal{F}$. It is determined by $(D, \preceq)$.
2. (Selecting nearby points) To every triple $(n, a, F)$ of a natural number $n$, $a \in D$ and $F \in \mathcal{F}$ with $F \cap B(a, 1/n) \ne \emptyset$ there is assigned a point $c_{n,a}(F) \in F$ with
   $$
   d\bigl(a, c_{n,a}(F)\bigr) \le \frac{3}{n}.
   $$
   This assignment, too, is determined by $(D, \preceq)$.
3. (Closed subsets) Every closed set of $X$ is complete and well-orderably separable with the subspace metric.
4. (Cantor completeness) $X$ is Cantor complete. Hence a well-orderably separable metric space is Cantor complete exactly when it is complete, and a well-orderably separable normed space is a Banach space exactly when it is complete. A closed subspace of a well-orderably separable Banach space is a well-orderably separable Banach space.
5. (Right inverses) If $Y$ is a metric space and $f : X \to Y$ is a continuous surjection, then there is a function $g : Y \to X$ with $f(g(y)) = y$ for all $y \in Y$. No continuity of $g$ is claimed.
6. (The separable case) If $X$ is complete and separable, then (1)–(5) hold without any further assumption.
:::

## 직관

함수해석의 증명에는 "이 집합은 공집합이 아니므로 점을 하나 잡는다"를 끝없이 되풀이하는 자리가 많습니다. 한두 번이면 문제가 없지만 번호마다, 또는 벡터마다 잡으려면 잡는 규칙이 있어야 합니다. 이 정리는 집합이 닫혀 있을 때 쓸 수 있는 규칙 하나를 줍니다.

규칙은 숨은 사람을 점점 가까이에서 부르며 찾아가는 것과 비슷합니다. 조밀한 집합의 점 가운데 $F$에서 가까운 것을 고르고, 그 점의 근처에서 $F$에 두 배로 더 가까운 것을 다시 고릅니다. 고를 때마다 줄의 맨 앞에 있는 점을 쓰므로 정할 것이 없습니다. 이렇게 얻은 점들은 코시 수열을 이루고, 완비이므로 어떤 점으로 수렴합니다. $F$까지의 거리가 $0$으로 가는데 $F$가 닫혀 있으니 그 점은 $F$에 듭니다.

조밀한 점들 자체는 $F$에 하나도 들지 않을 수 있습니다. 그래서 완비와 닫힘이 둘 다 필요합니다. 완비는 극한이 있게 하고, 닫힘은 그 극한이 $F$를 벗어나지 않게 합니다.

(4)는 앞 강의의 두 결과를 하나로 묶습니다. 거기서는 조밀한 수열이 있을 때와 선택함수가 있을 때 완비에서 칸토어 완비가 나온다는 것을 따로 보였습니다. 정렬 가분은 두 경우를 함께 담는 가정입니다.

## 증명

:::idea
반지름을 절반씩 줄이면서, $F$와 만나는 공의 중심을 $D$의 가장 작은 원소로 거듭 정한다. 중심들의 극한이 $F$의 점이다.
:::

:::hint
$F$의 점 $y$가 $B(a, r)$에 들면, $y$에 아주 가까운 $D$의 점 $b$를 잡을 수 있다. $a$와 $b$의 거리는 얼마 이하인가?
:::

:::proof
**(2).** $(n, a, F)$가 진술의 순서쌍이라 하자. 자연수 $k$에 대하여 $r_k = 2^{1-k}/n$으로 두면 $r_1 = 1/n$이다. 다음을 만족하는 $D$의 수열 $(a_k)$를 정한다. $a_1 = a$이고, $a_{k+1}$은
$$
\begin{aligned}
&F \cap B(b, r_{k+1}) \ne \emptyset, \\
&d(a_k, b) < r_k + r_{k+1}
\end{aligned}
$$
인 $b \in D$ 가운데 $\preceq$로 가장 작은 것이다.

*수열이 정해진다.* $b \in D$이고 $F \cap B(b, r_k) \ne \emptyset$인 순서쌍 $(k, b)$ 전체의 집합을 $A$라 하자. $(1, a) \in A$이다. $(k, b) \in A$이면 $y \in F \cap B(b, r_k)$가 있고, $D$가 조밀하므로 $d(y, b') < r_{k+1}$인 $b' \in D$가 있다. 그러면 $y \in F \cap B(b', r_{k+1})$이고 $d(b, b') \le d(b, y) + d(y, b') < r_k + r_{k+1}$이다. 따라서 그런 $b'$ 전체의 집합은 $D$의 공집합이 아닌 부분집합이고, 그 최소 원소를 $b^{+}$라 하면 $(k+1, b^{+}) \in A$이다. $(k, b)$를 $(k+1, b^{+})$로 보내는 함수 $A \to A$에 [[recursion-theorem|재귀 정리]]를 쓰면 첫째 성분이 $k$인 수열 $((k, a_k))$가 정해진다.

*극한.* $d(a_k, a_{k+1}) < r_k + r_{k+1} = 3 \cdot 2^{-k}/n$이므로 $k < l$이면
$$
\begin{aligned}
d(a_k, a_l) &\le \sum_{j=k}^{l-1} d(a_j, a_{j+1}) \\
&< \frac{3}{n} \sum_{j=k}^{l-1} 2^{-j} \\
&< \frac{3}{n}\, 2^{1-k}
\end{aligned}
$$
이다. 따라서 $(a_k)$는 코시 수열이고, $X$가 완비이므로 어떤 점 $x$로 수렴한다. 위의 어림에서 $k = 1$로 두고 $l$을 키우면 $d(a, x) \le 3/n$이다.

*극한은 $F$에 든다.* $F$와 $B(a_k, r_k)$가 만나므로 $\operatorname{dist}(a_k, F) < r_k$이다. [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)에 의해 $\operatorname{dist}(x, F) \le d(x, a_k) + r_k$이고, 오른쪽은 $k$가 커질 때 $0$으로 간다. 따라서 $\operatorname{dist}(x, F) = 0$이고, $F$가 닫힌집합이므로 같은 항목의 (5)에 의해 $x \in F$이다. $x$는 $n$, $a$, $F$와 $(D, \preceq)$로 정해졌다. 이것을 $c_{n,a}(F)$라 한다.

**(1).** $F \in \mathcal{F}$이면 $y \in F$가 있고 $d(y, a) < 1$인 $a \in D$가 있으므로 $F \cap B(a, 1) \ne \emptyset$이다. 그런 $a \in D$ 가운데 가장 작은 것을 $a_F$라 하고 $c(F) = c_{1,a_F}(F)$로 둔다.

**(3).** $F$가 $X$의 닫힌집합이라 하자. $F = \emptyset$이면 완비이고 정렬 가분이다. $F \ne \emptyset$이라 하자. $F$의 코시 수열은 $X$의 점으로 수렴하고 그 점은 $F$에 들므로([[closed-set-and-limits|닫힌집합은 수렴하는 수열의 극한을 포함한다]]의 (3)) $F$는 완비이다. $F \cap B(a, 1/n) \ne \emptyset$인 $(n, a) \in \mathbb{N} \times D$ 전체의 집합을 $P$라 하자. 정렬 가분 공간의 (4)에 의해 $\mathbb{N} \times D$를 정렬할 수 있으므로 $P$도 정렬할 수 있다. $(n, a)$를 $c_{n,a}(F)$로 보내는 함수 $P \to F$의 상이 $F$에서 조밀함을 보이면 정렬 가분 공간의 (3)의 (i)에 의해 끝난다. $y \in F$이고 $\varepsilon > 0$이라 하자. $4/n < \varepsilon$인 $n$과 $d(y, a) < 1/n$인 $a \in D$를 잡으면 $(n, a) \in P$이고
$$
\begin{aligned}
&d\bigl(y, c_{n,a}(F)\bigr) \\
&\quad \le d(y, a) + d\bigl(a, c_{n,a}(F)\bigr) \\
&\quad < \frac{1}{n} + \frac{3}{n} < \varepsilon
\end{aligned}
$$
이다.

**(4).** $(K_n)$이 $X$의 공집합이 아니고 유계인 닫힌집합들의 감소하는 수열이고 $(\operatorname{diam} K_n)$이 $0$으로 수렴한다고 하자. $x_n = c(K_n)$으로 두면 $(x_n)$은 수열이다. $m \ge n$이면 $x_m, x_n \in K_n$이므로 $d(x_m, x_n) \le \operatorname{diam} K_n$이다. 따라서 $(x_n)$은 코시 수열이고 어떤 점 $x$로 수렴한다. $n$마다 $x_n, x_{n+1}, \dots$이 모두 닫힌집합 $K_n$에 들므로 같은 항목의 (1)과 (3)에 의해 $x \in K_n$이다. 곧 $x \in \bigcap \{K_n : n \in \mathbb{N}\}$이고 $X$는 칸토어 완비이다.

거꾸로 칸토어 완비이면 완비라는 것은 칸토어 완비인 거리공간의 (2)이다. 노름공간에 대한 문장은 바나흐 공간의 정의이다. 정렬 가분인 바나흐 공간 $X$의 닫힌 부분공간은 바나흐 공간의 (3)의 (i)에 의해 바나흐 공간이고 (3)에 의해 정렬 가분이다.

**(5).** $y \in Y$이면 $\{y\}$가 $Y$의 닫힌집합이므로([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)) 역상 $f^{-1}(\{y\})$은 [[continuity-criteria|연속의 판정]]의 (1)에 의해 $X$의 닫힌집합이고, $f$가 전사이므로 공집합이 아니다. $g(y) = c(f^{-1}(\{y\}))$로 둔다.

**(6).** $X$가 가분이면 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이다.
:::

## 예시와 반례

:::example[실수의 닫힌집합에서 점을 고르기]
$X = \mathbb{R}$, $D = \mathbb{Q}$로 두고 $\mathbb{Q}$의 정렬 순서를 하나 정합시다. (1)은 공집합이 아닌 닫힌집합 $F \subseteq \mathbb{R}$마다 점을 하나 줍니다. 같은 일을 더 짧은 식으로도 할 수 있습니다. $F \cap [-n, n] \ne \emptyset$인 가장 작은 자연수 $n$을 잡으면 $F \cap [-n, n]$은 유계인 닫힌집합이므로 최솟값이 있습니다. 이 식은 실수의 크기 순서에 기댑니다. 정리의 방법은 크기 순서가 없는 공간, 이를테면 함수의 공간에서도 그대로 통합니다.
:::

:::counterexample[유리수에서의 닫힌집합]
$X = \mathbb{Q}$는 가분이지만 완비가 아닙니다. $X$의 닫힌집합 $K_n = \{q \in \mathbb{Q} : |q - \sqrt{2}| \le 1/n\}$은 공집합이 아니고 감소하며 지름이 $2/n$ 이하입니다. 그러나 모든 $K_n$에 드는 유리수는 없습니다. 이 공간은 칸토어 완비가 아니므로, (4)에서 완비라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)의 상수 $3/n$은 어디서 오는가? $F$의 점 가운데 $a$에서 $1/n$보다 가까운 것이 있는데도 왜 그 안의 점을 얻는다고 말하지 못하는가?]
중심이 움직이는 거리의 합은 $\sum_{k} (r_k + r_{k+1})$ 이하이고 $r_1 = 1/n$, $r_2 + r_3 + \cdots = 1/n$이므로 $r_1 + 2(r_2 + r_3 + \cdots) = 3/n$입니다. 중심을 옮길 때 처음의 공 안에 머물라는 조건을 두지 않았으므로 극한은 처음의 공을 벗어날 수 있습니다. 상수의 크기는 중요하지 않습니다. $n$이 커질 때 $0$으로 가기만 하면 (3)이 나옵니다.
:::

:::check[$X$가 정렬 가분인 바나흐 공간이고 $T : X \to Y$가 노름공간 $Y$로의 전사인 유계 작용소라 하자. 벡터 $y$마다 $Tx = y$인 $x$를 한꺼번에 정할 수 있는가? 그 대응을 선형으로 잡을 수 있다고 말할 수 있는가?]
유계 작용소는 연속이므로 (5)에 의해 $T(g(y)) = y$인 함수 $g : Y \to X$가 있습니다. (5)는 $g$가 선형이라고 말하지 않습니다. 유계이고 선형인 오른쪽 역함수 $R$이 있으면 $P = RT$는 $P^2 = P$이고 핵이 $\operatorname{Ker} T$인 유계 작용소입니다. 곧 그런 $R$을 얻으려면 $T$의 핵에 이만한 조건이 더 있어야 합니다.
:::
