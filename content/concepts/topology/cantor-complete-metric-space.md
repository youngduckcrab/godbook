---
title: 칸토어 완비인 거리공간
title_en: Cantor Complete Metric Spaces
aliases: [칸토어 완비, 칸토어 완비 거리공간, Cantor complete, σ-complete metric space]
kind: definition
field: topology
msc: ["54E50", "03E25"]
level: undergrad
summary: 지름이 0 으로 수렴하는 유계 닫힌집합의 감소열이 늘 공집합이 아닌 교집합을 갖는 거리공간을 칸토어 완비라 부른다. 칸토어 완비이면 모든 코시 수열이 수렴하고, 거꾸로 완비인 공간에 조밀한 수열이나 선택함수가 있으면 칸토어 완비이다. 닫힌 부분집합, 콤팩트 공간, 유클리드 공간, 두 공간의 곱, 고르게 연속인 역을 갖는 전단사로 옮긴 공간에서 성립함을 증명한다.
requires: [closed-subset-of-compact, set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, inverse-function, family-of-sets, recursion-theorem, well-ordering-principle, archimedean-property, order-properties-of-reals, limit-of-sum-and-product, limit-of-sequence, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, topology-examples, open-ball-is-open, closed-set, interior-and-closure, closure-in-a-metric-space, dense-subset, subspace-topology, metric-subspace-topology, compact-space, compact-metric-closed-and-bounded, compact-metric-space-sequences, sequence-in-a-space, convergence-in-metric-spaces, closed-set-and-limits, continuity-criteria, cauchy-sequence-in-metric-space, cauchy-subsequence-and-limit, complete-metric-space, diameter, distance-to-a-set, cantor-intersection-theorem, uniformly-continuous-map, lipschitz-map, heine-borel-in-rn, euclidean-metric-on-rn, complex-plane-as-metric-space, compact-subsets-of-complex-plane, choice-function]
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "1절 Completeness and its Consequences, Definition 1.0.1 의 (i), (ii), Theorem 1.0.2 와 그 뒤 두 문단 (p.4); 4절 4.0.2 (p.9); 6절 6.0.6 (p.23)"
    checked: original
    note: "출처는 이 항목의 성질을 'σ-complete' 라 부르고, 다른 논문이 'Cantor complete' 라 부른다고 적는다(1.0.1 (ii)). 이 항목은 뒤의 이름을 따른다. 출처의 정의는 닫힌집합이 유계라는 말을 따로 적지 않고 diam(Aₙ) → 0 이라고만 적으며, 교집합이 한 점이라는 것((1))을 괄호 안에 적는다. Theorem 1.0.2 는 이 성질이 다른 세 성질과 같고 'Cauchy complete' 를 함의한다고 진술하며((2)), 증명은 다른 책으로 돌린다. 그 가운데 (i) 'absolutely closed' 가 (ii)에서 나온다는 것이 (5)의 (ii)와 같은 내용이다. 닫힌 부분집합((5)의 (i))과 콤팩트 거리공간((6))에 관한 말은 정리 뒤 문단이 증명 없이 적는다. 정리 앞의 문장은 가산 선택 공리를 받아들이면 코시 완비까지 모두 같다고 적는다. 4절 4.0.2 의 괄호 안의 문장도 콤팩트 거리공간이 이 성질을 갖는다는 것을 선택 없이 얻는다고 적는다((6)). 6.0.6 은 코시 완비이지만 이 성질을 갖지 않는 내적공간의 예이고, '역사와 맥락'이 그것을 말한다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, Theorem 8.1.19 (The Principle of Nested Sets) 와 증명, trench_real_analysis.tex:37400–37437; 8.2 Compact Sets in a Metric Space, 연습문제 8.2.9 (b), tex:38691–38700"
    checked: original
    note: "코시 수열의 뜻으로 완비인 것이, 지름이 0 으로 수렴하는 공집합이 아닌 닫힌집합의 감소열마다 교집합이 공집합이 아닌 것과 같다는 정리이다. 한쪽 증명은 자연수 n 마다 n 번째 집합의 점 하나를 골라 코시 수열을 얻는다. (4)의 증명이 이 길이고 고르는 일을 주어진 선택함수가 맡으며, (3)은 조밀한 수열의 가장 작은 번호로 그 일을 대신한다. 거꾸로 가는 쪽은 (2)와 같은 내용이고, 출처는 코시 수열의 항을 중심으로 한 닫힌 공의 감소열을, 이 항목은 수열의 꼬리의 폐포를 쓴다. 연습문제 8.2.9 (b)는 유계인 닫힌집합이 모두 콤팩트이면 완비라는 것이고 (6)의 둘째 문장과 가정이 같다."
  - ref: arcozzi-functional-analysis
    loc: "1.1.2 Complete metric spaces and Banach spaces (p.3)"
    checked: original
    note: "유리수 안에서 √2 로 다가가는 코시 수열로 ℚ 가 완비가 아님을 말한다. 반례 '유리수에서 좁혀 간 구간'이 같은 수를 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
거리공간과 부분공간 거리는 [[metric-space|거리공간]], [[metric-space-examples|거리공간의 예]]의 것이고, 거리공간에는 늘 거리위상([[topology-examples|위상의 예]])을 준다. 유계인 부분집합은 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계라는 정리]]의 것, 지름 $\operatorname{diam}$은 [[diameter|지름]]의 것, 폐포 $\overline{A}$는 [[interior-and-closure|내부와 폐포]]의 것이다. $X$의 부분집합의 수열과 그것이 감소한다는 것, 교집합 $\bigcap \{K_n : n \in \mathbb{N}\}$은 [[cantor-intersection-theorem|칸토어 교집합 정리]]의 것이다. 코시 수열과 **완비**는 [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]과 [[complete-metric-space|완비 거리공간]]의 뜻이다. 아래에서 $(X, d)$는 거리공간이다.

**칸토어 완비.** $(X, d)$가 **칸토어 완비**(Cantor complete)인 것은 정확히, 모든 $K_n$이 공집합이 아니고 유계인 닫힌집합이며 실수열 $(\operatorname{diam} K_n)$이 $0$으로 수렴하는 $X$의 부분집합의 모든 감소하는 수열 $(K_n)$에 대하여
$$
\bigcap \{K_n : n \in \mathbb{N}\} \ne \emptyset
$$
일 때이다. $Y \subseteq X$에 대하여 "$Y$는 칸토어 완비이다"는 부분공간 거리를 준 $(Y, d_Y)$가 칸토어 완비라는 뜻이다. "완비"는 언제나 모든 코시 수열이 수렴한다는 뜻이고, 이 항목의 성질은 늘 "칸토어 완비"라고 다 쓴다.

다음이 성립한다.

1. (교집합은 한 점) $(X, d)$가 칸토어 완비이고 $(A_n)$이 $X$의 공집합이 아닌 부분집합들의 감소하는 수열이라 하자. 모든 양의 실수 $\varepsilon$에 대하여 $A_N$이 유계이고 $\operatorname{diam} A_N < \varepsilon$인 자연수 $N$이 있으면 다음이 성립한다.
   - (i) $\bigcap \{\overline{A_n} : n \in \mathbb{N}\} = \{p\}$인 점 $p \in X$가 있다. 특히 모든 $A_n$이 닫힌집합이면 $\bigcap \{A_n : n \in \mathbb{N}\} = \{p\}$이다.
   - (ii) $A_n$이 유계이고 $a \in A_n$이면 $d(a, p) \le \operatorname{diam} A_n$이다. 따라서 모든 자연수 $n$에서 $a_n \in A_n$인 $X$의 수열 $(a_n)$은 $p$로 수렴한다.
2. (완비와의 관계) $(X, d)$가 칸토어 완비이면 $(X, d)$는 완비이다.
3. (조밀한 수열이 있는 경우) $(X, d)$가 완비이고, 값 전체의 집합 $s(\mathbb{N})$이 $X$에서 조밀한 수열 $s : \mathbb{N} \to X$가 있으면 $(X, d)$는 칸토어 완비이다.
4. (선택함수가 있는 경우) $(X, d)$가 완비이고 $X$에 [[choice-function|선택함수]]가 있으면 $(X, d)$는 칸토어 완비이다.
5. (닫힌 부분집합)
   - (i) $(X, d)$가 칸토어 완비이고 $E$가 $X$의 닫힌집합이면 $E$는 칸토어 완비이다.
   - (ii) $(X, d)$가 아무 거리공간이고 $Y \subseteq X$가 칸토어 완비이면 $Y$는 $X$의 닫힌집합이다.
6. (콤팩트 공간) $(X, d)$가 콤팩트이면 $(X, d)$는 칸토어 완비이다. 더 일반적으로, $X$의 닫혀 있고 유계인 부분집합이 모두 콤팩트이면 $(X, d)$는 칸토어 완비이다.
7. (수의 공간) 보통 거리를 준 $\mathbb{R}$, 복소평면의 거리를 준 $\mathbb{C}$, 자연수 $n$에 대하여 유클리드 거리를 준 $\mathbb{R}^n$은 칸토어 완비이다.
8. (전단사로 옮기기) $(X, d_X)$와 $(Y, d_Y)$가 거리공간이고 $f : X \to Y$가 전단사이며, $f$가 연속이고 역함수 $f^{-1} : Y \to X$가 고르게 연속이라 하자. $(X, d_X)$가 칸토어 완비이면 $(Y, d_Y)$도 칸토어 완비이다. 특히 $f$와 $f^{-1}$이 모두 [[lipschitz-map|립시츠 사상]]이면, $(X, d_X)$가 칸토어 완비인 것은 정확히 $(Y, d_Y)$가 칸토어 완비일 때이다.
9. (두 공간의 곱) $(X_1, d_1)$과 $(X_2, d_2)$가 칸토어 완비이면 최대 거리를 준 $(X_1 \times X_2, d_{\max})$는 칸토어 완비이다.
10. (작은 경우) 거리공간 $\emptyset$과 한 점으로 된 거리공간은 칸토어 완비이다. $d$가 $X$ 위의 이산 거리이면 $(X, d)$는 칸토어 완비이다.
:::

:::english
Metric spaces and subspace metrics are as in the entries on metric spaces and examples of metric spaces, and a metric space always carries its metric topology (see the entry on examples of topologies). Bounded subsets are as in the entry on compact sets in metric spaces being closed and bounded, the diameter $\operatorname{diam}$ as in the entry on diameter, and the closure $\overline{A}$ as in the entry on interior and closure. Sequences of subsets of $X$, their being decreasing, and the intersection $\bigcap \{K_n : n \in \mathbb{N}\}$ are as in the entry on the Cantor intersection theorem. Cauchy sequences and **completeness** are meant in the sense of the entries on Cauchy sequences in metric spaces and complete metric spaces. Below, $(X, d)$ is a metric space.

**Cantor completeness.** $(X, d)$ is **Cantor complete** exactly when, for every decreasing sequence $(K_n)$ of subsets of $X$ such that all $K_n$ are nonempty bounded closed sets and the real sequence $(\operatorname{diam} K_n)$ converges to $0$, we have
$$
\bigcap \{K_n : n \in \mathbb{N}\} \ne \emptyset.
$$
For $Y \subseteq X$, "$Y$ is Cantor complete" means that $(Y, d_Y)$ with the subspace metric is Cantor complete. "Complete" always means that every Cauchy sequence converges, and the property of this entry is always written out in full as "Cantor complete".

The following hold.

1. (The intersection is a point) Let $(X, d)$ be Cantor complete and let $(A_n)$ be a decreasing sequence of nonempty subsets of $X$. If for every positive real number $\varepsilon$ there is a natural number $N$ such that $A_N$ is bounded and $\operatorname{diam} A_N < \varepsilon$, then the following hold.
   - (i) There is a point $p \in X$ with $\bigcap \{\overline{A_n} : n \in \mathbb{N}\} = \{p\}$. In particular, if all $A_n$ are closed, then $\bigcap \{A_n : n \in \mathbb{N}\} = \{p\}$.
   - (ii) If $A_n$ is bounded and $a \in A_n$, then $d(a, p) \le \operatorname{diam} A_n$. Hence every sequence $(a_n)$ in $X$ with $a_n \in A_n$ for all natural numbers $n$ converges to $p$.
2. (Relation to completeness) If $(X, d)$ is Cantor complete, then $(X, d)$ is complete.
3. (When there is a dense sequence) If $(X, d)$ is complete and there is a sequence $s : \mathbb{N} \to X$ whose set of values $s(\mathbb{N})$ is dense in $X$, then $(X, d)$ is Cantor complete.
4. (When there is a choice function) If $(X, d)$ is complete and $X$ has a choice function, then $(X, d)$ is Cantor complete.
5. (Closed subsets)
   - (i) If $(X, d)$ is Cantor complete and $E$ is a closed set of $X$, then $E$ is Cantor complete.
   - (ii) If $(X, d)$ is any metric space and $Y \subseteq X$ is Cantor complete, then $Y$ is a closed set of $X$.
6. (Compact spaces) If $(X, d)$ is compact, then $(X, d)$ is Cantor complete. More generally, if every closed and bounded subset of $X$ is compact, then $(X, d)$ is Cantor complete.
7. (Spaces of numbers) $\mathbb{R}$ with the standard metric, $\mathbb{C}$ with the metric of the complex plane, and $\mathbb{R}^n$ with the Euclidean metric for a natural number $n$ are Cantor complete.
8. (Transport by a bijection) Let $(X, d_X)$ and $(Y, d_Y)$ be metric spaces and let $f : X \to Y$ be a bijection such that $f$ is continuous and the inverse $f^{-1} : Y \to X$ is uniformly continuous. If $(X, d_X)$ is Cantor complete, then so is $(Y, d_Y)$. In particular, if $f$ and $f^{-1}$ are both Lipschitz maps, then $(X, d_X)$ is Cantor complete exactly when $(Y, d_Y)$ is Cantor complete.
9. (Product of two spaces) If $(X_1, d_1)$ and $(X_2, d_2)$ are Cantor complete, then $(X_1 \times X_2, d_{\max})$ with the max metric is Cantor complete.
10. (Small cases) The metric space $\emptyset$ and metric spaces consisting of one point are Cantor complete. If $d$ is the discrete metric on $X$, then $(X, d)$ is Cantor complete.
:::

## 직관

지도에서 숨은 보물의 자리를 좁혀 간다고 생각해 봅시다. 첫 단서는 마을 하나를, 다음 단서는 그 안의 골목 하나를, 그다음 단서는 마당 하나를 가리킵니다. 단서가 가리키는 곳은 갈수록 작아지고 언제나 앞의 것 안에 있습니다. 칸토어 완비라는 것은 이렇게 한없이 좁혀 가면 정말로 점 하나가 남는다는 뜻입니다. 공간에 구멍이 있으면 단서가 모두 그 구멍 둘레를 가리켜 아무 점도 남지 않을 수 있습니다.

코시 수열로 정한 완비도 구멍이 없다는 말입니다. 다른 점은 무엇을 재료로 삼느냐입니다. 코시 수열은 점을 하나씩 늘어놓은 것이고, 여기서는 점이 아니라 범위를 늘어놓습니다. 코시 수열이 있으면 "$n$번째부터의 항이 있는 범위"를 단서로 삼을 수 있으므로 칸토어 완비이면 완비입니다. 거꾸로 가려면 범위마다 점을 하나씩 집어 수열을 만들어야 하는데, 집는 방법이 정해져 있지 않으면 한없이 많은 번호에서 한꺼번에 점을 고르는 일이 됩니다.

(3)과 (4)는 집는 방법이 정해지는 두 경우입니다. 공간 전체에 촘촘히 놓인 번호 붙은 점들이 있으면, 범위에 충분히 가까운 점 가운데 번호가 가장 작은 것을 집으면 됩니다. 그 점은 범위 안에 있지 않을 수도 있지만, 가까운 정도를 갈수록 줄이면 극한은 범위 안에 듭니다. 선택함수가 있으면 그 함수가 바로 집는 방법입니다.

이 성질의 좋은 점은 닫힌 부분집합과 꼭 맞물린다는 것입니다. (5)의 (ii)에서 칸토어 완비인 부분집합이 닫혀 있다는 것은, 둘레의 점 $y$에 다가가는 범위로 $y$를 중심으로 하는 작은 공들과의 교집합을 쓰면 되어 아무것도 고르지 않습니다.

## 증명

:::proof
"지름 (n)"은 [[diameter|지름]]의 번호이다. 자연수 $n$에 대하여 $1/n$은 양수이고, 양의 실수 $\varepsilon$마다 $1/N < \varepsilon$인 자연수 $N$이 있다([[archimedean-property|아르키메데스 성질]]).

**(1).** $N_0$을 $A_{N_0}$이 유계인 자연수라 하자. $K_n = \overline{A_{N_0 + n}}$으로 두면 $K_n$은 닫힌집합이고, 감소열이라는 가정과 [[interior-and-closure|내부와 폐포]]의 (4)에 의해 $(K_n)$은 감소한다. 유계인 집합의 부분집합은 유계이므로 지름 (6)에 의해 $K_n$은 공집합이 아니고 유계이며 $\operatorname{diam} K_n = \operatorname{diam} A_{N_0 + n}$이다. 양의 실수 $\varepsilon$에 대하여 가정의 $N$을 잡으면 $n \ge N$인 모든 $n$에서 $A_{N_0 + n} \subseteq A_N$이므로 지름 (4)에 의해 $\operatorname{diam} K_n < \varepsilon$이다. 따라서 $(\operatorname{diam} K_n)$은 $0$으로 수렴하고, 칸토어 완비의 정의에 의해 모든 $K_n$에 드는 점 $p$가 있다. $n$이 자연수이면 $p \in K_n = \overline{A_{N_0 + n}} \subseteq \overline{A_n}$이므로 $p$는 $\bigcap \{\overline{A_n} : n \in \mathbb{N}\}$의 원소이다.

$A_n$이 유계이고 $a \in \overline{A_n}$이면 $p \in \overline{A_n}$이므로 지름 (2)의 (ii)와 (6)에 의해 $d(a, p) \le \operatorname{diam} \overline{A_n} = \operatorname{diam} A_n$이다. 이것이 (ii)의 첫 문장을 준다. $q$도 교집합의 원소이면 모든 양의 실수 $\varepsilon$에 대하여 가정의 $N$에서 $d(q, p) \le \operatorname{diam} A_N < \varepsilon$이므로 $q = p$이다. 모든 $A_n$이 닫힌집합이면 $\overline{A_n} = A_n$이다.

모든 $n$에서 $a_n \in A_n$이라 하자. 양의 실수 $\varepsilon$에 대하여 가정의 $N$을 잡으면 $n \ge N$인 모든 $n$에서 $a_n \in A_n \subseteq A_N$이므로 $d(a_n, p) \le \operatorname{diam} A_N < \varepsilon$이다. 따라서 $(a_n)$은 $p$로 수렴한다.

**(2).** $(x_n)$을 $(X, d)$의 코시 수열이라 하고 $T_n = \{x_k : k \ge n\}$으로 두자. [[cauchy-subsequence-and-limit|코시 수열의 부분수열과 극한]]의 (3)에 의해 $T_n$은 $x_n$을 원소로 갖고, $T_{n+1} \subseteq T_n$이며, 모든 양의 실수 $\varepsilon$에 대하여 $T_N$이 유계이고 $\operatorname{diam} T_N < \varepsilon$인 $N$이 있다. (1)을 $A_n = T_n$에 쓰면 $(x_n)$은 그 점 $p$로 수렴한다.

**(3).** $(K_n)$을 정의의 조건을 만족하는 $X$의 부분집합의 감소열이라 하고 $\delta_n = \operatorname{diam} K_n$으로 둔다.

*수열을 정한다.* 자연수 $n$마다 $\operatorname{dist}(s(k), K_n) < 1/n$인 자연수 $k$가 있다. $K_n$의 점 $a$를 하나 잡으면 $s(\mathbb{N})$이 조밀하므로 $d(s(k), a) < 1/n$인 $k$가 있고, [[distance-to-a-set|점과 집합 사이의 거리]]의 (1)에 의해 $\operatorname{dist}(s(k), K_n) \le d(s(k), a)$이기 때문이다. [[well-ordering-principle|정렬 원리]]에 의해 그런 $k$ 가운데 가장 작은 것이 하나 있고, 그것을 $k_n$이라 하자. $k_n$은 $s$와 $K_n$으로 정해지므로 $y_n = s(k_n)$은 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $X$의 수열이다.

*코시 수열이다.* $n \le m$이라 하자. $\operatorname{dist}(y_n, K_n) < 1/n$이므로 점과 집합 사이의 거리의 (2)에 의해 $d(y_n, a) < 1/n$인 $a \in K_n$이 있고, 같은 방식으로 $d(y_m, b) < 1/m \le 1/n$인 $b \in K_m \subseteq K_n$이 있다. $a, b \in K_n$이므로
$$
\begin{aligned}
&d(y_n, y_m) \\
&\quad \le d(y_n, a) + d(a, b) + d(b, y_m) \\
&\quad < \frac{2}{n} + \delta_n
\end{aligned}
$$
이다. 오른쪽은 $n$이 커질 때 $0$으로 수렴한다. $n, m \ge N$이면 둘 가운데 작은 쪽을 $n$으로 하여 $d(y_n, y_m) < 2/n + \delta_n \le 2/N + \delta_N$이므로(지름 (4)에 의해 $\delta_n \le \delta_N$), $(y_n)$은 코시 수열이다.

*극한은 모든 $K_n$에 든다.* 완비이므로 $(y_n)$은 어떤 점 $y \in X$로 수렴한다. $n$을 고정하자. $m \ge n$이면 $K_m \subseteq K_n$이므로 $\operatorname{dist}(y_m, K_n) \le \operatorname{dist}(y_m, K_m) < 1/m$이고, 점과 집합 사이의 거리의 (3)에 의해
$$
\operatorname{dist}(y, K_n) \le d(y, y_m) + \frac{1}{m}
$$
이다. $m$이 커질 때 오른쪽은 $0$으로 수렴하므로 $\operatorname{dist}(y, K_n) = 0$이고, $K_n$은 닫힌집합이므로 같은 항목의 (5)에 의해 $y \in K_n$이다. 따라서 교집합은 공집합이 아니다.

**(4).** $c$를 $X$의 선택함수라 하고 $(K_n)$을 정의의 조건을 만족하는 감소열이라 하자. $y_n = c(K_n) \in K_n$은 $X$의 수열이다. $n, m \ge N$이면 $y_n, y_m \in K_N$이므로 $d(y_n, y_m) \le \operatorname{diam} K_N$이고, $(\operatorname{diam} K_n)$이 $0$으로 수렴하므로 $(y_n)$은 코시 수열이다. 그 극한을 $y$라 하자. $n$을 고정하면 $m \ge n$인 모든 $m$에서 $y_m \in K_n$이므로 [[closed-set-and-limits|닫힌집합은 수렴하는 수열의 극한을 포함한다]]의 (3)에 의해 $y \in K_n$이다.

**(5).** (i) $(K_n)$을 $(E, d_E)$에서 정의의 조건을 만족하는 $E$의 부분집합의 감소열이라 하자. $E$가 $X$의 닫힌집합이므로 [[metric-subspace-topology|거리 부분공간의 위상]]의 (1)과 [[subspace-topology|부분공간 위상]]의 (3)의 (iii)에 의해 $K_n$은 $X$의 닫힌집합이다. $E$의 두 점의 거리는 $X$에서 재어도 같으므로 유계라는 것과 지름도 $X$에서 같다(지름 (1)). $(X, d)$가 칸토어 완비이므로 교집합은 공집합이 아니다.

(ii) $Y = \emptyset$이면 닫힌집합이다. $Y \ne \emptyset$이라 하고 $y \in \overline{Y}$를 잡자. 자연수 $n$에 대하여 $K_n = Y \cap C(y, 1/n)$으로 둔다. [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $Y \cap B(y, 1/n) \ne \emptyset$이므로 $K_n$은 공집합이 아니다. $C(y, 1/n)$은 $X$의 닫힌집합이므로([[open-ball-is-open|열린 공은 열린집합이다]]의 (2)) $K_n$은 $(Y, d_Y)$의 닫힌집합이고, 유계이며, 지름 (4), (5)에 의해 $\operatorname{diam} K_n \le 2/n$이다. $1/(n+1) < 1/n$이므로 $(K_n)$은 감소한다. $Y$가 칸토어 완비이므로 모든 $K_n$에 드는 $q \in Y$가 있다. 모든 $n$에서 $d(y, q) \le 1/n$이므로 $y = q \in Y$이다. 따라서 $\overline{Y} \subseteq Y$이고 $Y$는 닫힌집합이다.

**(6).** 정의의 조건을 만족하는 $(K_n)$에서 $K_1$은 닫혀 있고 유계이다. $X$의 닫혀 있고 유계인 부분집합이 모두 콤팩트이면 $K_1$은 콤팩트이고, 칸토어 교집합 정리의 (2)에 의해 교집합은 공집합이 아니다. $(X, d)$가 콤팩트이면 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]은 콤팩트이므로 앞의 경우이다.

**(7).** 닫혀 있고 유계인 부분집합은 $\mathbb{R}^n$에서 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), $\mathbb{C}$에서 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 콤팩트이므로 (6)에서 나온다. $\mathbb{R}$은 $\mathbb{R}^1$에서 옮긴다. $x$를 $x_1$로 보내는 전단사 $\mathbb{R}^1 \to \mathbb{R}$는 [[euclidean-metric-on-rn|유클리드 거리]]의 (4)에 의해 거리를 지키므로 아래 (8)을 쓴다. (8)의 증명은 이 (7)을 쓰지 않는다.

**(8).** $g = f^{-1}$로 두고 $(K_n)$을 $(Y, d_Y)$에서 정의의 조건을 만족하는 감소열이라 하자. $A_n = g(K_n)$은 $f$에 의한 $K_n$의 역상이므로 $f$의 연속과 [[continuity-criteria|연속의 여러 판정]]에 의해 $X$의 닫힌집합이고, 공집합이 아니며 감소한다. 양의 실수 $\varepsilon$에 대하여, $g$가 고르게 연속이므로 $d_Y(u, v) < \rho$이면 $d_X(g(u), g(v)) < \varepsilon/2$인 실수 $\rho > 0$이 있다. $\operatorname{diam} K_N < \rho$인 $N$을 잡으면 $A_N$의 두 점의 거리는 모두 $\varepsilon/2$보다 작으므로 지름 (1)과 (2)의 (iii)에 의해 $A_N$은 유계이고 $\operatorname{diam} A_N \le \varepsilon/2 < \varepsilon$이다. (1)의 (i)에 의해 모든 $A_n$에 드는 $p \in X$가 있고, $f(p)$는 모든 $K_n$에 든다. 뒤 문장은 립시츠 사상이 고르게 연속이고 연속이므로([[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)) $f$와 $f^{-1}$에 각각 쓴 것이다.

**(9).** $(K_n)$을 $(X_1 \times X_2, d_{\max})$에서 정의의 조건을 만족하는 감소열이라 하고, $i \in \{1, 2\}$에 대하여 $A^i_n = \pi_i(K_n)$을 사영에 의한 상이라 하자. $(A^i_n)$은 $X_i$의 공집합이 아닌 부분집합들의 감소열이고, $x, x' \in K_n$이면 $d_i(x_i, x'_i) \le d_{\max}(x, x') \le \operatorname{diam} K_n$이므로 $A^i_n$은 유계이고 $\operatorname{diam} A^i_n \le \operatorname{diam} K_n$이다. (1)에 의해 점 $p_i \in X_i$가 있어 모든 $n$과 모든 $a \in A^i_n$에서 $d_i(a, p_i) \le \operatorname{diam} A^i_n$이다. $p = (p_1, p_2)$로 두면 모든 $m$과 모든 $x \in K_m$에서
$$
d_{\max}(x, p) \le \operatorname{diam} K_m
$$
이다. $n$을 고정하고 양의 실수 $\varepsilon$을 잡자. $m \ge n$이고 $\operatorname{diam} K_m < \varepsilon$인 $m$이 있고, $K_m$의 점 $x$는 $K_n$의 점이면서 $B(p, \varepsilon)$에 든다. 따라서 $p \in \overline{K_n} = K_n$이다.

**(10).** 공집합에는 공집합이 아닌 부분집합이 없으므로 정의의 조건을 만족하는 수열이 없다. $d$가 이산 거리이고 $(K_n)$이 정의의 조건을 만족하면 $\operatorname{diam} K_N < 1$인 $N$이 있다. 이산 거리에서 서로 다른 두 점의 거리는 $1$이므로 $K_N = \{p\}$인 $p$가 있다. $n \ge N$이면 $\emptyset \ne K_n \subseteq \{p\}$이고 $n < N$이면 $p \in K_N \subseteq K_n$이므로 $p$는 교집합의 원소이다. 한 점으로 된 거리공간의 거리는 이산 거리이다.
:::

## 예시와 반례

:::example[소수 자리로 좁혀 가는 구간]
$\mathbb{R}$에서 $K_n = [\sqrt{2} - 10^{-n},\ \sqrt{2} + 10^{-n}]$은 공집합이 아니고 유계인 닫힌집합의 감소열이고 지름 $2 \cdot 10^{-n}$은 $0$으로 수렴합니다. (1)에 의해 교집합은 한 점이고, 그 점은 $\sqrt{2}$입니다. $K_n$에서 하나씩 잡은 수열은 어떻게 잡아도 $\sqrt{2}$로 수렴합니다.
:::

:::counterexample[유리수에서 좁혀 간 구간]
$\mathbb{Q}$에 보통 거리의 부분공간 거리를 주고 $L_n = \{q \in \mathbb{Q} : |q - \sqrt{2}| \le 10^{-n}\}$으로 둡시다. $L_n$은 $\mathbb{Q}$의 닫힌집합이고, 두 실수 사이에는 유리수가 있으므로 공집합이 아니며, 지름은 $2 \cdot 10^{-n}$ 이하입니다. 모든 $L_n$에 드는 수는 $\sqrt{2}$뿐인데 $\sqrt{2}$는 유리수가 아니므로 교집합은 공집합입니다. 따라서 $\mathbb{Q}$는 칸토어 완비가 아닙니다. $\mathbb{Q}$가 $\mathbb{R}$의 닫힌집합이 아니라는 사실과 (5)의 (ii)로도 같은 결론을 얻습니다.
:::

:::counterexample[지름이 0으로 가지 않는 감소열]
$\mathbb{R}$에서 $K_n = \{x \in \mathbb{R} : x \ge n\}$은 공집합이 아닌 닫힌집합의 감소열이지만 교집합은 공집합입니다. $K_n$이 유계가 아니어서 정의의 조건을 만족하지 않습니다. 유계라도 지름이 $0$으로 가지 않으면 마찬가지입니다. $\mathbb{N}$에 이산 거리를 주면 $K_n = \{k \in \mathbb{N} : k \ge n\}$은 모두 지름이 $1$인 유계 닫힌집합이고 교집합은 공집합입니다. 이 공간은 (10)에 의해 칸토어 완비이므로 지름에 관한 조건을 정의에서 뺄 수 없습니다.
:::

## 역사와 맥락

Blackadar, Farah, Karagila 의 논문은 가산 선택 공리 없이 힐베르트 공간을 다루면서, 그때에는 코시 수열로 정한 완비가 쓸모 있지 않으므로 이 항목의 성질을 대신 써야 한다고 적습니다. 가산 선택 공리를 받아들이면 두 성질이 같다고 적으며, 'Cohen-finite' 라는 조건을 만족하는 무한집합이 있을 때에는 완비이지만 칸토어 완비가 아닌 내적공간이 있다는 예를 듭니다.

## 확인 질문

:::check[완비 거리공간 $(X, d)$의 유계 닫힌집합의 감소열 $(K_n)$에서 지름이 $0$으로 수렴하고, 모든 $n$에서 $x_n \in K_n$인 수열 $(x_n)$이 이미 하나 주어져 있다. $X$에 조밀한 수열이 있는지 모를 때에도 교집합이 공집합이 아니라고 할 수 있는가?]
그렇습니다. $n, m \ge N$이면 $x_n, x_m \in K_N$이므로 $(x_n)$은 코시 수열이고, 완비이므로 어떤 $x$로 수렴합니다. $K_n$은 닫혀 있고 $m \ge n$인 모든 $m$에서 $x_m \in K_n$이므로 $x \in K_n$입니다. (3)과 (4)의 가정은 이런 수열을 만들어 내는 데에만 쓰입니다.
:::

:::check[거리공간 $X$의 두 부분집합 $Y$, $Z$가 칸토어 완비이면 $Y \cup Z$와 $Y \cap Z$도 칸토어 완비인가?]
그렇습니다. (5)의 (ii)에 의해 $Y$와 $Z$는 $X$의 닫힌집합이므로 $Y \cap Z$는 $Y$의 닫힌 부분집합이고, (5)의 (i)에 의해 칸토어 완비입니다. 합집합에서는 감소열 $(K_n)$을 잡고, 모든 $n$에서 $K_n \cap Y \ne \emptyset$이면 $(K_n \cap Y)$를 $Y$에서 씁니다. 그렇지 않으면 어떤 $N$에서 $K_N \cap Y = \emptyset$이고, $n \ge N$이면 $K_n \subseteq Z$이므로 $(K_{N+n})$을 $Z$에서 씁니다. 어느 쪽이든 모든 $K_n$에 드는 점이 나옵니다.
:::
