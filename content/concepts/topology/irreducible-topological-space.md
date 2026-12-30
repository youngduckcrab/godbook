---
title: 기약인 위상공간
title_en: Irreducible Topological Spaces
aliases: [기약인 위상공간, 기약 공간, 기약 부분집합, 기약인 닫힌집합, irreducible space, irreducible subset, irreducible topological space, hyperconnected space]
kind: definition
field: topology
msc: ["54D05", "14A10"]
level: undergrad
summary: 공집합이 아니고 더 작은 두 닫힌집합의 합집합이 되지 않는 위상공간을 기약이라 한다. 공집합이 아닌 두 열린집합이 언제나 만난다는 것과 같은 말임을 보이고, 폐포, 열린 부분집합, 연속함수의 상, 열린집합으로 이어 붙이기에서 어떻게 유지되는지 다룬다.
requires: [family-of-sets, mathematical-induction, function, image-and-preimage, topological-space, topology-examples, closed-set, neighborhood, interior-and-closure, dense-subset, closure-by-neighborhoods, subspace-topology, hausdorff-space, continuous-map, homeomorphism, connected-space]
sources:
  - ref: stacks-project-topology
    loc: "절 Irreducible components, Definition 004V 와 그 뒤 문장, topology.tex:854–866; Lemma 0379, topology.tex:868–883; Lemma 004W 의 (1), topology.tex:885–904; example-Hausdorff, topology.tex:1103–1112"
    checked: original
    note: "정의는 Definition 004V 의 (1)이고 출처도 공집합을 기약으로 치지 않는다. (5)는 Lemma 0379, (3)의 폐포에 대한 문장은 Lemma 004W 의 (1)이다. (7)의 연결에 대한 문장은 Definition 004V 바로 뒤에, 하우스도르프 공간의 기약 부분집합이 한 점 집합이라는 (7)의 (iii)은 example-Hausdorff 에 증명 없이 있다. 출처의 증명은 닫힌집합으로 쓰고, 이 항목은 (2)의 (c)를 써서 열린집합으로 쓴다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절 Irreducible components. Dimension theory. Projective spaces. Algebraic varieties, Definition 3.1 과 그 뒤의 문단 (p.7)"
    checked: original
    note: "출처는 공집합이 아닌 대수적 집합 Z(I) 에 대하여, 더 작은 두 닫힌집합의 합집합이면 reducible, 아니면 irreducible 이라 한다. 이 항목은 같은 조건을 위상공간에 쓴다. 연결이 아닌 대수적 집합은 기약이 아니고 그 역은 성립하지 않는다는 말도 그 뒤에 있다."
  - ref: chen-napkin
    loc: "Affine varieties 장, Prime ideals correspond to irreducible affine varieties 절의 정의와 𝔸¹ 의 예 (tex/alg-geom/affine-var.tex:337–354)"
    checked: original
    note: "출처는 공집합도 기약인 것으로 센다(349줄). 이 항목은 공집합을 기약에서 뺀다. 출처의 예는 𝔸¹ 에서 기약인 것이 한 점과 𝔸¹ 전체(와 공집합)뿐이라는 것이다. 𝔸¹ 의 위상은 여유한 위상이고, 예 '무한집합 위의 여유한 위상'이 이것과 관련된다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절 Definition 1.3 (p.3), 1.2절 Remark 1.18 (p.6)"
    checked: original
    note: "출처는 복소수체 위의 준사영 다양체에서, 만나지 않는 두 열린집합이 없다는 것으로 기약을 정하고, 기약인 다양체의 공집합이 아닌 열린집합이 조밀하다고 적는다. (1)의 (b)와 (c)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
위상공간과 열린집합은 [[topological-space]], 닫힌집합은 [[closed-set]], 폐포 $\overline{A}$는 [[interior-and-closure]], 조밀한 부분집합은 [[dense-subset]], 부분공간 위상 $\mathcal{T}|_A$는 [[subspace-topology]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**기약.** $(X, \mathcal{T})$가 **기약**(irreducible)인 것은 정확히 $X \ne \emptyset$이고, $X = Z_1 \cup Z_2$인 모든 닫힌집합 $Z_1$, $Z_2$에 대하여 $Z_1 = X$이거나 $Z_2 = X$일 때이다. $A \subseteq X$가 $X$의 **기약 부분집합**(irreducible subset)인 것은 정확히 부분공간 위상을 준 $(A, \mathcal{T}|_A)$가 기약일 때이다. 이것을 "$A$는 기약이다"라고도 한다. $A \subseteq Y \subseteq X$이면 $(\mathcal{T}|_Y)|_A = \mathcal{T}|_A$이므로, $A$가 $Y$의 기약 부분집합인 것과 $X$의 기약 부분집합인 것은 같다. 공집합은 기약이 아니다.

다음이 성립한다. 아래에서 $A, B \subseteq X$이고, 집합족은 $X$의 [[family-of-sets|집합족]]이다.

1. (같은 말) $X \ne \emptyset$이면 다음 셋은 서로 같은 말이다.
   - (a) $X$는 기약이다.
   - (b) 공집합이 아닌 두 열린집합은 언제나 만난다.
   - (c) 공집합이 아닌 열린집합은 모두 $X$에서 조밀하다.
2. (부분집합의 판정) $A \ne \emptyset$이면 다음 셋은 서로 같은 말이다.
   - (a) $A$는 기약이다.
   - (b) $A \subseteq Z_1 \cup Z_2$인 $X$의 닫힌집합 $Z_1$, $Z_2$마다 $A \subseteq Z_1$이거나 $A \subseteq Z_2$이다.
   - (c) $A$와 만나는 $X$의 열린집합 $U$, $U'$마다 $U \cap U' \cap A \ne \emptyset$이다.
   
   또 $A$가 기약이고 $r \ge 1$이며 $Z_1, \dots, Z_r$이 $A \subseteq Z_1 \cup \cdots \cup Z_r$인 $X$의 닫힌집합이면, $A \subseteq Z_i$인 $i$가 있다.
3. (폐포) $A \subseteq B \subseteq \overline{A}$이면, $A$가 기약인 것은 정확히 $B$가 기약일 때이다. 특히 $A$가 기약인 것은 정확히 $\overline{A}$가 기약일 때이다.
4. (열린집합과의 교집합) $A$가 기약이고 $U$가 $U \cap A \ne \emptyset$인 $X$의 열린집합이면, $U \cap A$는 기약이고 $\overline{U \cap A} = \overline{A}$이다. 특히 $X$가 기약이면 공집합이 아닌 열린집합은 모두 기약이고 조밀하다.
5. (연속함수의 상) $Y$가 위상공간이고 $f : X \to Y$가 [[continuous-map|연속]]이며 $A$가 기약이면, $f(A)$는 $Y$의 기약 부분집합이다. 따라서 위상동형인 두 공간은 하나가 기약이면 다른 하나도 기약이다.
6. (이어 붙이기) $\mathcal{U}$가 공집합이 아닌 집합족이고, $\mathcal{U}$의 원소가 모두 기약인 열린집합이며, $\bigcup \mathcal{U} = X$이고, $U, U' \in \mathcal{U}$이면 $U \cap U' \ne \emptyset$이라 하자. 그러면 $X$는 기약이다.
7. (한 점, 연결, 하우스도르프)
   - (i) 한 점 집합은 기약이다.
   - (ii) $X$가 기약이면 $X$는 [[connected-space|연결공간]]이다.
   - (iii) $X$가 [[hausdorff-space|하우스도르프 공간]]이면, $X$의 기약 부분집합은 정확히 한 점 집합이다.
:::

:::english
Topological spaces and open sets, closed sets, the closure $\overline{A}$, dense subsets, and the subspace topology $\mathcal{T}|_A$ are those of the respective items. Below, $(X, \mathcal{T})$ is a topological space.

**Irreducible.** $(X, \mathcal{T})$ is **irreducible** if and only if $X \ne \emptyset$ and, for all closed sets $Z_1$, $Z_2$ with $X = Z_1 \cup Z_2$, we have $Z_1 = X$ or $Z_2 = X$. A subset $A \subseteq X$ is an **irreducible subset** of $X$ if and only if $(A, \mathcal{T}|_A)$ with the subspace topology is irreducible. We also say that $A$ is irreducible. If $A \subseteq Y \subseteq X$, then $(\mathcal{T}|_Y)|_A = \mathcal{T}|_A$, so $A$ is an irreducible subset of $Y$ if and only if it is an irreducible subset of $X$. The empty set is not irreducible.

The following hold. Below, $A, B \subseteq X$, and families are families of subsets of $X$.

1. (Equivalent conditions) If $X \ne \emptyset$, the following three are equivalent.
   - (a) $X$ is irreducible.
   - (b) Any two nonempty open sets meet.
   - (c) Every nonempty open set is dense in $X$.
2. (Criterion for subsets) If $A \ne \emptyset$, the following three are equivalent.
   - (a) $A$ is irreducible.
   - (b) For all closed subsets $Z_1$, $Z_2$ of $X$ with $A \subseteq Z_1 \cup Z_2$, we have $A \subseteq Z_1$ or $A \subseteq Z_2$.
   - (c) For all open subsets $U$, $U'$ of $X$ that meet $A$, we have $U \cap U' \cap A \ne \emptyset$.
   
   Moreover, if $A$ is irreducible, $r \ge 1$, and $Z_1, \dots, Z_r$ are closed subsets of $X$ with $A \subseteq Z_1 \cup \cdots \cup Z_r$, then $A \subseteq Z_i$ for some $i$.
3. (Closure) If $A \subseteq B \subseteq \overline{A}$, then $A$ is irreducible if and only if $B$ is irreducible. In particular, $A$ is irreducible if and only if $\overline{A}$ is irreducible.
4. (Intersection with an open set) If $A$ is irreducible and $U$ is an open subset of $X$ with $U \cap A \ne \emptyset$, then $U \cap A$ is irreducible and $\overline{U \cap A} = \overline{A}$. In particular, if $X$ is irreducible, every nonempty open set is irreducible and dense.
5. (Continuous image) If $Y$ is a topological space, $f : X \to Y$ is continuous and $A$ is irreducible, then $f(A)$ is an irreducible subset of $Y$. Hence, of two homeomorphic spaces, if one is irreducible then so is the other.
6. (Gluing) Let $\mathcal{U}$ be a nonempty family all of whose members are irreducible open sets, with $\bigcup \mathcal{U} = X$ and $U \cap U' \ne \emptyset$ for all $U, U' \in \mathcal{U}$. Then $X$ is irreducible.
7. (Points, connectedness, Hausdorff spaces)
   - (i) A one-point set is irreducible.
   - (ii) If $X$ is irreducible, then $X$ is a connected space.
   - (iii) If $X$ is a Hausdorff space, the irreducible subsets of $X$ are exactly the one-point sets.
:::

## 직관

십자 모양의 도형은 가로선과 세로선으로 나눌 수 있습니다. 두 선은 가운데에서 만나므로 십자는 한 덩어리로 이어져 있지만, 저마다 닫혀 있는 더 작은 두 부분을 합친 것입니다. 기약이란 이렇게도 나뉘지 않는다는 뜻입니다. 겹치는 것을 허락해도 나눌 수 없으므로 연결보다 강한 조건입니다.

실수 직선은 보통 위상에서 $0$ 이하와 $0$ 이상의 두 닫힌집합으로 나뉘므로 기약이 아닙니다. (7)의 (iii)이 말하듯이 두 점을 떼어 놓을 수 있는 공간에서는 점 하나만 기약입니다. 그래서 거리공간만 볼 때에는 이 개념을 만날 일이 없습니다. 닫힌집합이 드문 공간에서 비로소 쓸모가 생깁니다.

(1)의 (b)가 가장 자주 쓰이는 꼴입니다. 기약인 공간에서 공집합이 아닌 열린집합은 모두 "거의 전부"와 같습니다. 두 조건이 저마다 공집합이 아닌 열린집합에서 성립하면 둘이 함께 성립하는 점이 있고, 유한 개의 조건에서도 그렇습니다.

## 성질의 증명

:::proof
**2의 증명.** (a)에서 (b). $A \subseteq Z_1 \cup Z_2$이면 $A = (Z_1 \cap A) \cup (Z_2 \cap A)$이고 두 집합은 $A$에서 닫혀 있다([[subspace-topology|부분공간 위상]]의 (2)). $A$가 기약이므로 $Z_i \cap A = A$, 곧 $A \subseteq Z_i$인 $i$가 있다.

(b)에서 (c). $U \cap U' \cap A = \emptyset$이라 하자. 그러면 $A \subseteq (X - U) \cup (X - U')$이고 두 집합은 닫힌집합이므로 $A \subseteq X - U$이거나 $A \subseteq X - U'$이다. 곧 $U$와 $U'$ 가운데 하나는 $A$와 만나지 않는다.

(c)에서 (a). $A = F_1 \cup F_2$이고 $F_1$, $F_2$가 $A$에서 닫혀 있으며 둘 다 $A$가 아니라고 하자. $F_i = Z_i \cap A$인 $X$의 닫힌집합 $Z_i$를 잡으면 $U_i = X - Z_i$는 $A$와 만나는 열린집합이다. (c)에 의해 $a \in U_1 \cap U_2 \cap A$가 있고, $a$는 $F_1$에도 $F_2$에도 속하지 않으므로 $A = F_1 \cup F_2$에 어긋난다. 따라서 $A$는 기약이다.

마지막 문장은 $r$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $r = 1$이면 분명하다. $A \subseteq Z_1 \cup \cdots \cup Z_{r+1}$이면 닫힌집합 $Z_1 \cup \cdots \cup Z_r$과 $Z_{r+1}$에 (b)를 써서, $A \subseteq Z_{r+1}$이거나 귀납 가정에 의해 $A \subseteq Z_i$인 $i \le r$이 있다.

**1의 증명.** $A = X$로 두면 (a)와 (b)의 동치는 (2)의 (a)와 (c)의 동치이다. 열린집합 $U$가 조밀한 것은 정확히 공집합이 아닌 모든 열린집합과 만날 때이므로([[closure-by-neighborhoods]]의 (4)) (b)와 (c)는 같은 말이다.

**3의 증명.** $U$가 $X$의 열린집합이면, $U \cap \overline{A} \ne \emptyset$인 것은 정확히 $U \cap A \ne \emptyset$일 때이다. $x \in U \cap \overline{A}$이면 $U$는 $x$의 근방이므로 $A$와 만나기 때문이다([[closure-by-neighborhoods]]의 (1)). $A \subseteq B \subseteq \overline{A}$이므로 $U$가 $B$와 만나는 것과 $A$와 만나는 것도 같은 말이다. 이것을 $U$, $U'$과 열린집합 $U \cap U'$에 쓰면, (2)의 (c)가 $A$에서 성립하는 것과 $B$에서 성립하는 것은 같은 말이다. $\overline{\emptyset} = \emptyset$이므로 $A \ne \emptyset$인 것과 $B \ne \emptyset$인 것도 같은 말이다.

**4의 증명.** $U'$, $U''$이 $U \cap A$와 만나는 열린집합이면 $U \cap U'$과 $U \cap U''$은 $A$와 만나는 열린집합이므로, (2)의 (c)에 의해 $U \cap U' \cap U'' \cap A \ne \emptyset$이다. 따라서 $U \cap A$는 기약이다. $x \in A$이고 $U'$이 $x$의 근방이면 $U$와 $U'$이 모두 $A$와 만나므로 $U' \cap (U \cap A) \ne \emptyset$이다. 곧 $A \subseteq \overline{U \cap A}$이고 $\overline{A} \subseteq \overline{U \cap A} \subseteq \overline{A}$이다([[interior-and-closure]]의 (2), (4)). $A = X$로 두면 둘째 문장이다.

**5의 증명.** $A \ne \emptyset$이므로 $f(A) \ne \emptyset$이다. $V$, $V'$이 $f(A)$와 만나는 $Y$의 열린집합이면 $f^{-1}(V)$와 $f^{-1}(V')$은 $A$와 만나는 $X$의 열린집합이다. (2)의 (c)에 의해 $a \in f^{-1}(V) \cap f^{-1}(V') \cap A$가 있고 $f(a) \in V \cap V' \cap f(A)$이다. 따라서 $f(A)$는 기약이다. 위상동형사상은 연속인 전사이므로 둘째 문장이 나온다.

**6의 증명.** $\mathcal{U} \ne \emptyset$이고 그 원소는 공집합이 아니므로 $X \ne \emptyset$이다. $W$, $W'$이 공집합이 아닌 열린집합이라 하자. $\bigcup \mathcal{U} = X$이므로 $W \cap U \ne \emptyset$, $W' \cap U' \ne \emptyset$인 $U, U' \in \mathcal{U}$가 있다. 열린집합 $W$와 $U'$은 모두 기약인 $U$와 만나므로 (2)의 (c)에 의해 $W \cap U' \cap U \ne \emptyset$이고, 특히 $W \cap U' \ne \emptyset$이다. 이제 $W$와 $W'$이 모두 기약인 $U'$과 만나므로 $W \cap W' \cap U' \ne \emptyset$이다. (1)에 의해 $X$는 기약이다.

**7의 증명.** (i) $\{p\} = Z_1 \cup Z_2$이면 $p$를 품는 $Z_i$가 $\{p\}$이다. (ii) $X$의 분리 $(U, U')$이 있으면 $U$와 $U'$은 공집합이 아니고 만나지 않는 열린집합이므로 (1)에 어긋난다. (iii) 한 점 집합은 (i)에 의해 기약이다. $A \subseteq X$에 서로 다른 두 점 $x$, $y$가 있으면 $U \cap U' = \emptyset$인 $x$의 근방 $U$와 $y$의 근방 $U'$이 있고, 둘 다 $A$와 만나므로 (2)의 (c)에 의해 $A$는 기약이 아니다.
:::

## 예시와 반례

:::example[무한집합 위의 여유한 위상]
$X$가 무한집합이고 [[hausdorff-space]]의 (5)의 여유한 위상을 주면 $X$는 기약입니다. $X$가 아닌 닫힌집합은 유한집합이고, 유한집합 둘을 합쳐도 $X$가 되지 않습니다. $X$의 부분집합 가운데 기약인 것은 무한집합과 한 점 집합입니다. 원소가 둘 이상인 유한 부분집합은 한 점과 나머지로 나뉩니다.
:::

:::example[밀착위상]
공집합이 아닌 집합에 밀착위상을 주면 공집합이 아닌 열린집합은 전체 하나뿐이므로 (1)의 (b)에 의해 기약입니다.
:::

:::counterexample[연결이지만 기약이 아닌 구간]
보통 위상을 준 $[0, 1]$은 연결공간이지만, $\bigl[0, \frac{1}{2}\bigr]$과 $\bigl[\frac{1}{2}, 1\bigr]$의 합집합이므로 기약이 아닙니다. (7)의 (ii)의 역은 성립하지 않습니다.
:::

:::counterexample[만나지 않는 두 열린집합의 합집합]
점이 둘인 이산공간은 기약인 열린집합인 한 점 집합 둘의 합집합이지만 기약이 아닙니다. 두 한 점 집합이 만나지 않습니다. (6)에서 어느 두 원소도 만난다는 가정을 뺄 수 없습니다.
:::

:::counterexample[닫힌집합과의 교집합]
$\mathbb{N}$에 여유한 위상을 주면 $\mathbb{N}$은 기약이지만, 닫힌집합 $\{1, 2\}$와의 교집합 $\{1, 2\}$는 기약이 아닙니다. (4)는 열린집합과의 교집합에 대한 것입니다.
:::

## 확인 질문

:::check[기약인 부분집합 A 가 닫힌집합 셋의 합집합에 포함되면 그 가운데 둘의 합집합에 포함되는가?]
그렇습니다. (2)에 의해 셋 가운데 하나에 이미 포함됩니다.
:::

:::check[두 기약 부분집합의 합집합이 기약이 아닌 예는?]
$\mathbb{N}$의 여유한 위상에서 $\{1\}$과 $\{2\}$입니다. 저마다 기약이지만 $\{1, 2\}$는 두 닫힌집합 $\{1\}$, $\{2\}$로 나뉩니다.
:::
