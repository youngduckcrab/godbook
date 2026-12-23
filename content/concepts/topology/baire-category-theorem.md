---
title: 베어 범주 정리
title_en: Baire Category Theorem
aliases: [베어 정리, 가분 완비 거리공간의 베어 정리, Baire category theorem, Baire theorem]
kind: theorem
field: topology
msc: ["54E52", "54E50", "46B26", "03E25"]
level: undergrad
summary: 가분인 완비 거리공간에서 조밀한 열린집합의 수열은 교집합도 조밀하다. 그래서 그런 공간을 닫힌집합의 수열로 덮으면 그 가운데 하나는 열린 공을 포함한다. 고립된 점이 없는 가분 완비 거리공간이 비가산이라는 것이 따라 나온다. 닫힌 공을 차례로 좁혀 가며 번호가 가장 작은 것을 쓰므로 선택 공리를 쓰지 않는다.
requires: [separable-normed-space, cantor-complete-metric-space, complete-metric-space, cantor-intersection-theorem, metric-space, metric-space-examples, topology-examples, open-ball, open-ball-is-open, open-set-in-metric-space, topological-space, closed-set, interior-and-closure, closure-in-a-metric-space, dense-subset, dense-subsets-of-the-reals, diameter, sequence-in-a-space, pairing-of-natural-numbers, recursion-theorem, well-ordering-principle, archimedean-property, rationals-are-countable, countably-infinite-set, reals-are-not-countably-infinite, family-of-sets, rational-and-irrational-numbers]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "2.1 Baire's Theorem, Definition 10–Theorem 13 (p.8); 2.3 Do we really need the axiom of choice?, Theorem 17 (p.10); 2.4 On consequences of the Baire Category Theorem, Theorem 18 (p.11)"
    checked: original
    note: "Theorem 17 은 가분인 완비 거리공간에서 조밀한 열린집합의 가산 교집합이 조밀하다는 것((1))을 선택 공리 없이 증명한다. 출처는 중심을 조밀한 부분집합의 번호가 가장 작은 원소로 정하고 그 다음에 반지름을 정하며, 중심들이 이루는 코시 수열의 극한을 쓴다. 이 항목은 중심과 반지름의 번호를 하나로 묶어 가장 작은 것을 쓰고, 닫힌 공들의 교집합을 쓴다. 출처의 증명은 조밀한 부분집합을 e_n 으로 놓고 그 다음 줄에서 d_k 라 적는데, 같은 점을 가리킨다. Theorem 12 는 공간이 내부가 공집합인 닫힌집합의 가산 합집합이 아니라는 것이고 (3)에 해당한다. 일반 완비 거리공간의 꼴인 Theorem 13 에는 선택 공리(AC)를 쓴다는 표시가 있고, Theorem 18(Blair)은 일반 꼴이 의존 선택 공리(DC)와 동치라고 적는다."
  - ref: arcozzi-functional-analysis
    loc: "3.5 Baire's Theorem and the uniform boundedness principle, 정의 (p.70), Theorem 3.12 (p.71)"
    checked: original
    note: "완비 거리공간이 폐포의 내부가 공집합인 집합(출처의 말로 nowhere dense)의 가산 합집합이 아니라는 정리이다. (3)의 뒤 문장이 이것이다. 출처의 증명은 공을 차례로 잡으며, 가분을 가정하지 않는다. 증명에서 n번째 닫힌 공과 n − 1번째 닫힌 공의 포함 기호는 방향이 바뀌어 적혔다(공은 점점 작아진다). 출처의 진술은 X 가 공집합인 경우를 빼지 않는데, 그때는 모든 A_n 이 공집합이고 합집합이 X 와 같다. 이 항목의 가분인 공간은 공집합이 아니다."
  - ref: fuglede-basic-topology
    loc: "Set #3 소절, 베어 범주 정리 연습문제와 그 다음 연습문제, content/exercises.tex:124–138"
    checked: original
    note: "출처는 국소 콤팩트 하우스도르프 공간에서 조밀한 열린집합의 수열의 교집합이 조밀함을 보이라고 하고 이것을 Baire category theorem 이라 부른다. 힌트는 폐포가 앞의 집합에 드는 열린집합을 차례로 잡고 콤팩트 집합의 칸토어 교집합 정리를 쓰라는 것이다. (1)은 공간의 가정이 다르고, 콤팩트성 자리에 칸토어 완비를 쓴다. 다음 연습문제는 내부가 공집합인 닫힌집합의 가산 합집합의 내부가 공집합이라는 것이다. (2)와 (3)에 해당한다."
  - ref: mathlib4-functional-analysis
    loc: "BaireSpace.of_completelyPseudoMetrizable, Topology/Baire/CompleteMetrizable.lean:27"
    checked: original
    note: "완비인 유사거리로 위상이 정해지는 공간에서 조밀한 열린집합의 수열의 교집합이 조밀하다는 형식 증명이다. 가분을 가정하지 않고, 중심과 반지름을 주는 두 함수를 선택으로 얻는다. (1)의 증명은 가분이라는 가정으로 그 선택을 없앤다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
거리공간에는 거리위상([[topology-examples|위상의 예]])을 준다. 가분과 조밀한 수열은 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 것이고, "완비"는 모든 코시 수열이 수렴한다는 [[complete-metric-space|완비 거리공간]]의 뜻이다. 가분이면 완비인 것과 [[cantor-complete-metric-space|칸토어 완비]]인 것이 같다. 조밀한 부분집합은 [[dense-subset|조밀한 부분집합]], 내부와 폐포는 [[interior-and-closure|내부와 폐포]], 부분집합의 수열은 [[cantor-intersection-theorem|칸토어 교집합 정리]]의 것이다.

아래에서 $(X, d)$는 가분인 완비 거리공간이다. 가분이므로 $X \ne \emptyset$이다.

1. (**베어 범주 정리**, Baire category theorem) $(G_n)$이 $X$의 부분집합의 수열이고 모든 $G_n$이 열린집합이며 $X$에서 조밀하면, $\bigcap \{G_n : n \in \mathbb{N}\}$은 $X$에서 조밀하다. 특히 이 교집합은 공집합이 아니다.
2. (닫힌집합의 수열로 덮기) $(F_n)$이 $X$의 닫힌집합의 수열이고 $U$가 $X$의 공집합이 아닌 열린집합이며 $U \subseteq \bigcup \{F_n : n \in \mathbb{N}\}$이면, $B(x, r) \subseteq F_n \cap U$인 자연수 $n$과 $x \in X$와 실수 $r > 0$이 있다. 특히 $X = \bigcup \{F_n : n \in \mathbb{N}\}$이면 $\operatorname{Int} F_n \ne \emptyset$인 $n$이 있다.
3. (폐포의 내부가 공집합인 집합의 수열) $(A_n)$이 $X$의 부분집합의 수열이고 모든 $n$에서 $\operatorname{Int} \overline{A_n} = \emptyset$이면, $X - \bigcup \{A_n : n \in \mathbb{N}\}$은 $X$에서 조밀하다. 따라서 $\bigcup \{A_n : n \in \mathbb{N}\} \ne X$이다.
4. (고립된 점이 없는 공간) $\{x\}$가 $X$의 열린집합인 점 $x \in X$가 하나도 없다고 하자.
   - (i) $X$의 모든 수열 $(x_n)$에 대하여 $X - \{x_n : n \in \mathbb{N}\}$은 $X$에서 조밀하다. 따라서 $\mathbb{N}$에서 $X$로의 전사는 없고, $X$는 [[countably-infinite-set|비가산]]이다.
   - (ii) $(x_n)$이 $X$에서 조밀한 수열이면, $\{x_n : n \in \mathbb{N}\}$은 $X$의 열린집합의 어떤 수열의 교집합도 아니다.
:::

:::english
Metric spaces carry their metric topology (see the entry on examples of topologies). Separability and dense sequences are as in the entry on separable metric spaces, and "complete" is meant in the sense of the entry on complete metric spaces, that is, every Cauchy sequence converges. For a separable space, being complete and being Cantor complete are the same. Dense subsets are as in the entry on dense subsets, interior and closure as in the entry on interior and closure, and sequences of subsets as in the entry on Cantor's intersection theorem.

Below, $(X, d)$ is a separable complete metric space. Since it is separable, $X \ne \emptyset$.

1. (**Baire category theorem**) If $(G_n)$ is a sequence of subsets of $X$ and every $G_n$ is open and dense in $X$, then $\bigcap \{G_n : n \in \mathbb{N}\}$ is dense in $X$. In particular this intersection is not empty.
2. (Covering by a sequence of closed sets) If $(F_n)$ is a sequence of closed sets of $X$, $U$ is a nonempty open set of $X$ and $U \subseteq \bigcup \{F_n : n \in \mathbb{N}\}$, then there are a natural number $n$, a point $x \in X$ and a real number $r > 0$ with $B(x, r) \subseteq F_n \cap U$. In particular, if $X = \bigcup \{F_n : n \in \mathbb{N}\}$, then there is an $n$ with $\operatorname{Int} F_n \ne \emptyset$.
3. (Sequences of sets whose closures have empty interior) If $(A_n)$ is a sequence of subsets of $X$ and $\operatorname{Int} \overline{A_n} = \emptyset$ for every $n$, then $X - \bigcup \{A_n : n \in \mathbb{N}\}$ is dense in $X$. Hence $\bigcup \{A_n : n \in \mathbb{N}\} \ne X$.
4. (Spaces without isolated points) Suppose that there is no point $x \in X$ for which $\{x\}$ is an open set of $X$.
   - (i) For every sequence $(x_n)$ in $X$, the set $X - \{x_n : n \in \mathbb{N}\}$ is dense in $X$. Hence there is no surjection from $\mathbb{N}$ to $X$, and $X$ is uncountable.
   - (ii) If $(x_n)$ is a dense sequence in $X$, then $\{x_n : n \in \mathbb{N}\}$ is not the intersection of any sequence of open sets of $X$.
:::

## 직관

조밀한 열린집합은 "거의 모든 곳에서 조금씩 여유가 있는" 집합입니다. 어느 공을 가져와도 그 안에 이 집합의 점이 있고, 그 점의 둘레에는 통째로 이 집합에 드는 작은 공이 있습니다. 그러니 공 하나에서 출발해 $G_1$ 안의 더 작은 공으로, 다시 $G_2$ 안의 더 작은 공으로 내려갈 수 있습니다. 공들은 점점 작아지고, 칸토어 완비이므로 모든 공에 드는 점이 남습니다. 그 점은 모든 $G_n$에 듭니다.

(2)는 같은 말을 뒤집은 것입니다. 닫힌집합의 여집합은 열린집합이고, 닫힌집합이 공을 하나도 포함하지 않는다는 것은 여집합이 조밀하다는 것입니다. 그런 "얇은" 닫힌집합은 수열로 모아도 공간을 덮지 못합니다. 함수해석에서는 이 꼴을 주로 씁니다. 공간을 닫힌집합들로 덮은 다음 "어느 하나는 공을 포함한다"는 결론을 얻고, 그 공에서 양적인 어림을 끌어냅니다.

내려가는 단계마다 공을 하나 골라야 한다는 데 주의할 만합니다. 이 항목에서는 공간이 가분이므로 중심을 조밀한 수열의 항으로, 반지름을 $1$, $1/2$, $1/3$, … 가운데 하나로 잡을 수 있습니다. 그런 공에는 자연수 번호가 붙으므로 조건에 맞는 것 가운데 번호가 가장 작은 공을 쓰면 됩니다. Asaf Karagila 의 강의록은 가분을 가정하지 않은 꼴이 의존 선택 공리와 동치라고 적습니다.

## 증명

:::idea
닫힌 공을 차례로 줄여 가되, $n$번째 공은 $G_n$에 들고 앞의 열린 공에 들게 한다. 칸토어 완비이므로 모든 공에 드는 점이 있다. (2)–(4)는 여집합을 취해 (1)로 옮긴다.
:::

:::hint
공은 조밀한 수열의 항을 중심으로, 자연수의 역수를 반지름으로 하는 것만 쓴다. 중심의 번호와 반지름의 번호를 한 번호로 묶으면 조건에 맞는 공 가운데 하나를 정할 수 있다.
:::

:::proof
$s$를 $X$에서 조밀한 수열이라 하고, $\kappa_1$, $\kappa_2$를 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)의 것이라 하자. 자연수 $m$에 대하여
$$
\begin{aligned}
O_m &= B\bigl(s(\kappa_1(m)),\ 1/\kappa_2(m)\bigr), \\
C_m &= C\bigl(s(\kappa_1(m)),\ 1/\kappa_2(m)\bigr)
\end{aligned}
$$
로 둔다. $O_m \subseteq C_m$이고, [[open-ball-is-open|열린 공과 닫힌 공에 관한 정리]]에 의해 $O_m$은 열린집합, $C_m$은 닫힌집합이다. 둘 다 중심을 원소로 가지므로 공집합이 아니다.

**준비.** $V$가 $X$의 공집합이 아닌 열린집합이고 $n$이 자연수이면, $C_m \subseteq V$이고 $\kappa_2(m) \ge n$인 자연수 $m$이 있다. 실제로 가분 거리공간과 가분 노름공간의 (4)에 의해 $s(k) \in V$인 $k$가 있고, $B(s(k), r) \subseteq V$인 실수 $r > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $l \ge n$이고 $1/l < r$인 자연수 $l$이 있다. $\kappa_1(m) = k$, $\kappa_2(m) = l$인 $m$에 대하여 [[open-ball|열린 공]]의 (2)에 의해 $C_m \subseteq B(s(k), r) \subseteq V$이다.

**(1).** 공집합이 아닌 열린집합 $U$를 하나 잡고 $U$가 교집합과 만남을 보인다. $G$가 조밀한 열린집합이고 $V$가 공집합이 아닌 열린집합이면 $V \cap G$는 공집합이 아닌 열린집합이다. $V$의 점의 둘레의 열린 공으로서 $V$에 포함되는 것이 $G$와 만나기 때문이다([[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)).

자연수의 수열 $(m_n)$을 다음과 같이 정한다. $m_1$은 $C_m \subseteq U \cap G_1$인 가장 작은 자연수 $m$이다. $m_{n+1}$은
$$
C_m \subseteq O_{m_n} \cap G_{n+1}, \quad \kappa_2(m) \ge n + 1
$$
인 가장 작은 자연수 $m$이다. $U \cap G_1$과, 모든 자연수 $j$에 대한 $O_j \cap G_{n+1}$은 공집합이 아닌 열린집합이므로 준비에 의해 그런 $m$이 있다. 따라서 [[well-ordering-principle|정렬 원리]]에 의해 오른쪽은 자연수 $n$과 $m_n$의 값만으로 정해지고, [[recursion-theorem|재귀 정리]]에 의해 $(m_n)$이 정해진다.

$K_n = C_{m_n}$이라 하자. $K_{n+1} \subseteq O_{m_n} \subseteq K_n$이므로 $(K_n)$은 공집합이 아닌 닫힌집합의 감소하는 수열이다. 모든 $n$에서 $\kappa_2(m_n) \ge n$이므로 [[diameter|지름]]의 (5)에 의해 $K_n$은 유계이고 $\operatorname{diam} K_n \le 2/n$이다. $X$는 가분이고 완비이므로 가분 거리공간과 가분 노름공간의 (2)에 의해 칸토어 완비이다. 칸토어 완비인 거리공간의 (1)의 (i)에 의해 모든 $K_n$에 드는 점 $p$가 있다. $p \in K_1 \subseteq U$이고, 모든 $n$에서 $p \in K_n \subseteq G_n$이다.

$x \in X$이고 $r > 0$일 때 이것을 $U = B(x, r)$에 쓰면 $B(x, r)$가 교집합과 만난다. 따라서 교집합은 조밀하다. $X \ne \emptyset$이므로 조밀한 부분집합의 (1)에 의해 교집합은 공집합이 아니다.

**(2).** 결론이 거짓이라 하고 $H_n = F_n \cap \overline{U}$라 하자. $H_n$은 닫힌집합이다. $\operatorname{Int} H_n \ne \emptyset$이면 $B(x, r) \subseteq H_n$인 $x$와 $r > 0$이 있다. $x \in \overline{U}$이므로 $B(x, r)$에 $U$의 점 $y$가 있고, $B(x, r) \cap U$는 열린집합이므로 $B(y, \rho) \subseteq B(x, r) \cap U \subseteq F_n \cap U$인 $\rho > 0$이 있다. 이것은 가정에 어긋난다. 따라서 모든 $n$에서 $\operatorname{Int} H_n = \emptyset$이고, 내부와 폐포의 (6)에 의해 $\overline{X - H_n} = X - \operatorname{Int} H_n = X$이다. 곧 $X - H_n$은 조밀한 열린집합이다.

(1)에 의해 모든 $X - H_n$에 드는 $U$의 점 $u$가 있다. $u \in \overline{U}$이고 $u \notin H_n$이므로 모든 $n$에서 $u \notin F_n$이다. 이것은 $U \subseteq \bigcup \{F_n : n \in \mathbb{N}\}$에 어긋난다. 뒤 문장은 $U = X$인 경우이다. $B(x, r) \subseteq F_n$이면 $x \in \operatorname{Int} F_n$이다.

**(3).** 내부와 폐포의 (6)에 의해 $X - \overline{A_n}$은 조밀한 열린집합이다. (1)에 의해 그 교집합은 조밀하고, 이 교집합은 $X - \bigcup \{A_n : n \in \mathbb{N}\}$에 포함된다. 조밀한 집합을 포함하는 집합은 조밀하다(내부와 폐포의 (4)). $X \ne \emptyset$이므로 조밀한 집합은 공집합이 아니고, 합집합은 $X$가 아니다.

**(4).** (i) 한 점 집합 $\{x_n\}$은 닫힌집합이고([[open-set-in-metric-space|거리공간의 열린집합]]의 (5)), 그 내부는 $\{x_n\}$에 포함되는 열린집합이므로 가정에 의해 공집합이다. $A_n = \{x_n\}$에 (3)을 쓴다. 따라서 $\{x_n : n \in \mathbb{N}\} = X$인 수열은 없다. 공집합이 아닌 가산집합으로는 $\mathbb{N}$에서 오는 전사가 있으므로([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (2)) $X$는 비가산이다.

(ii) $D = \{x_n : n \in \mathbb{N}\}$이 열린집합의 수열 $(G_n)$의 교집합이라 하자. 모든 $G_n$은 조밀한 집합 $D$를 포함하므로 조밀하다. $X - \{x_n\}$은 (i)의 증명에서와 같이 조밀한 열린집합이다. $L_{2n-1} = G_n$, $L_{2n} = X - \{x_n\}$으로 정한 수열 $(L_m)$에 (1)을 쓰면 교집합은 공집합이 아니다. 그런데 이 교집합은 $D \cap (X - D) = \emptyset$이다. 모순이다.
:::

## 예시와 반례

:::example[무리수 전체의 집합과 실수의 비가산성]
$\mathbb{R}$은 가분이고 완비이며, 한 점 집합은 열린집합이 아닙니다. (4)의 (i)에 의해 $\mathbb{R}$은 비가산입니다. 수학의 언어 강의는 [[reals-are-not-countably-infinite|같은 사실]]을 소수 전개로 증명했습니다. 여기서는 자릿수 대신 줄어드는 구간을 썼습니다.

$(r_n)$이 [[rationals-are-countable|유리수의 열거]]이면 무리수 전체의 집합은 조밀한 열린집합 $\mathbb{R} - \{r_n\}$의 교집합입니다. 그런데 (4)의 (ii)에 의해 $\mathbb{Q}$는 열린집합의 어떤 수열의 교집합도 아닙니다. 둘 다 조밀하고 내부가 공집합이지만([[dense-subsets-of-the-reals|실수의 조밀한 부분집합]]의 (2), (3)) 성질이 다릅니다.
:::

:::counterexample[완비가 아닌 공간 ℚ]
$\mathbb{Q}$에 보통 거리의 부분공간 거리를 줍시다. $\mathbb{Q}$는 가분입니다. 유리수의 열거 $(r_n)$에 대하여 $G_n = \mathbb{Q} - \{r_n\}$은 $\mathbb{Q}$의 조밀한 열린집합이지만 그 교집합은 공집합입니다. 또 $\mathbb{Q}$는 한 점 집합 $\{r_n\}$의 합집합이고 어느 $\{r_n\}$도 $\mathbb{Q}$의 열린 공을 포함하지 않습니다. (1)과 (2)에서 완비라는 가정을 그냥 뺄 수는 없습니다.
:::

:::counterexample[열린집합이 아닌 조밀한 집합 둘]
$\mathbb{R}$에서 유리수 전체의 집합과 무리수 전체의 집합은 둘 다 조밀하지만 교집합은 공집합입니다. (1)에서 $G_n$이 열린집합이라는 가정이 필요한 까닭입니다. 열린집합이 아니면 점 하나를 찾은 다음 그 둘레의 공으로 옮겨 갈 수 없습니다.
:::

## 확인 질문

:::check[보통 거리를 준 $\mathbb{N}$은 한 점 집합 $\{n\}$의 합집합인데, 이것은 (2)에 어긋나지 않는가?]
어긋나지 않습니다. $\mathbb{N}$에서 $B(n, 1) = \{n\}$이므로 $\{n\}$은 열린 공을 포함합니다. (2)의 결론이 그대로 성립합니다. $\mathbb{N}$은 가분이고 완비이며, (4)의 가정은 만족하지 않습니다.
:::

:::check[평면 $\mathbb{R}^2$를 직선의 수열로 덮을 수 있는가?]
없습니다. $\mathbb{R}^2$는 가분이고 완비입니다. 직선은 닫힌집합이고, 직선 위의 점의 둘레의 어느 열린 공에도 그 직선 밖의 점이 있으므로 내부가 공집합입니다. (3)에 의해 직선의 수열의 합집합은 평면 전체가 아닙니다.
:::
