---
title: 열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다
title_en: Open or Closed Continuous Surjections Are Quotient Maps
aliases: [열린 연속 전사, 닫힌 연속 전사, 사영은 몫사상이다, 두 열린 사상의 곱, open continuous surjection, closed continuous surjection, product of open maps]
kind: theorem
field: topology
msc: ["54B15", "54C10"]
level: undergrad
summary: 연속인 전사가 열린 사상이거나 닫힌 사상이면 몫사상이다. 따라서 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전사와, 다른 인자가 공집합이 아닐 때의 사영은 몫사상이다. 두 열린 연속 전사를 성분마다 쓴 함수는 곱공간 사이의 열린 연속 전사이고 몫사상이다. 열린 사상도 닫힌 사상도 아닌 몫사상의 예를 본다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, image-and-preimage, function-composition, preimage-and-set-operations, family-of-sets, natural-numbers-are-infinite, equivalence-relation, operation-on-equivalence-classes, topological-space, topology-examples, closed-set, continuous-map, continuity-criteria, homeomorphism, composition-of-continuous-maps, product-topology, maps-into-a-product, compact-space, hausdorff-space, continuous-image-of-compact, quotient-topology, quotient-map]
proof: full
sources:
  - ref: stacks-project-topology
    loc: "Submersive maps 절, Lemma 02YB, topology.tex:553–581; Lemma 0AAU, topology.tex:583–609"
    checked: original
    note: "출처의 Lemma 02YB 는 전사이고 열린 연속사상 f 에 대하여 (1) f⁻¹(T 의 폐포) = f⁻¹(T) 의 폐포, (2) T 가 닫힌 것은 f⁻¹(T) 가 닫힌 것과 같다, (3) T 가 열린 것은 f⁻¹(T) 가 열린 것과 같다, (4) 국소적으로 닫힌 집합(locally closed)에 대한 같은 말을 진술하고 'In particular we see that f is submersive' 라고 맺는다. 증명에서 (3)은 'obvious from the fact that f is open and surjective' 라고만 적는다. Lemma 0AAU 는 전사이고 닫힌 연속사상 f 에 대하여 (1) T 의 폐포 = f(f⁻¹(T) 의 폐포)와 같은 (2)–(4)를 진술하고 같은 말로 맺으며, 증명에서 (2)는 'obvious from the fact that f is closed and surjective' 라고 적는다. 이 항목의 (1)과 (2)는 두 보조정리의 마지막 문장과 같은 내용이고, 증명은 출처가 'obvious' 라고 한 단계를 quotient-topology 의 (4)의 (ii)(전사이면 q(q⁻¹(V)) = V)로 적은 것이다. 폐포와 국소적으로 닫힌 집합에 관한 (1)과 (4)는 옮기지 않았다. 이 항목의 (3), (4), (5)는 이 절(413–610)에 진술로 나오지 않는다('compact', 'Hausdorff', 'product', 'projection' 으로 찾아 0건)."
  - ref: fuglede-basic-topology
    loc: "Compactness in ℝⁿ 절의 명제 closing-the-bag 과 그 증명, content/compactness.tex:243–274; 연습문제 3.8(a), content/exercises.tex:114–116"
    checked: original
    note: "출처의 명제 closing-the-bag 의 증명(248–250)은 콤팩트 공간의 몫공간이 콤팩트이고 S^n 이 하우스도르프라는 것을 들어, 몫공간에서 S^n 으로 가는 연속 전단사를 만들면 된다고 적는다. 콤팩트 공간에서 하우스도르프 공간으로 가는 연속함수를 쓴다는 점에서 이 항목의 (3)과 같은 발상이지만, 출처는 몫사상이라는 것을 따로 진술하지 않고 위상동형 판정(Theorem funcs-compact 의 마지막 부분)을 쓴다. 출처의 연습문제 3.8(a)는 Y 가 콤팩트이면 사영 X × Y → X 가 닫힌 사상임을 보이라고 한다. 이 항목의 (4)는 사영이 닫힌 사상이 아니어도 몫사상이라는 것이고, 같은 사영을 다룬다. (1), (2), (5)는 출처 전체(content/ 의 모든 .tex)를 'open map', 'closed map', 'quotient map', 'surjective' 로 찾아 본 범위에서 명제로 없다. (5)의 두 함수를 성분마다 쓴 함수는 출처에서 찾지 못했다('product of' 8건은 모두 공간의 곱에 관한 것이고, 출처가 곱으로 가는 함수를 다루는 Theorem(content/topological-spaces.tex:523–532)은 정의역이 하나인 함수의 성분을 다룬다). 출처의 Theorem funcs-compact 의 증명(content/compactness.tex:62)은 콤팩트 공간의 닫힌집합의 상이 콤팩트이고 하우스도르프 공간에서 닫혀 있다는 것을 쓴다. (3)이 q 가 닫힌 사상이라는 것을 얻는 단계와 같은 발상이다. 반례 '세 점 공간에서 열린 사상도 닫힌 사상도 아닌 몫사상'의 세 점 공간은 출처 연습문제 1.2(content/exercises.tex:13)가 위상을 모두 구하라고 하는 세 점 집합과 같은 대상이고, 확인 질문 '$q : X \\to Y$가 연속인 전사이고 $Y$가 밀착위상을 가지면 $q$는 몫사상인가?'의 항등함수는 출처 연습문제 1.3(content/exercises.tex:14)이 연속일 조건을 묻는 항등함수 (X, 𝒯₁) → (X, 𝒯₂)의 한 경우이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(한 구간을 모은 몫이 닫힌 사상이지만 열린 사상이 아닌 예, 공집합·한 점을 모을 때의 경계, 몫사상 판정의 두 방향). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 닫힌집합은 [[closed-set]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 열린 사상과 닫힌 사상은 [[homeomorphism|위상동형사상]]의 것이다. 콤팩트 공간은 [[compact-space]]의 것이고 하우스도르프 공간은 [[hausdorff-space]]의 것이다. 곱위상, 그 기저 $\mathcal{B}$, 사영 $\pi_1$, $\pi_2$는 [[product-topology|두 공간의 곱위상]]의 것이고, 두 위상공간의 곱집합에는 곱위상을 준다. 몫사상은 [[quotient-map|몫사상]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이고 $q : X \to Y$는 연속인 전사이다.

1. (열린 사상) $q$가 열린 사상이면 $q$는 몫사상이다.
2. (닫힌 사상) $q$가 닫힌 사상이면 $q$는 몫사상이다.
3. (콤팩트에서 하우스도르프로) $X$가 콤팩트이고 $Y$가 하우스도르프 공간이면 $q$는 몫사상이다.
4. (사영) $(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$가 위상공간이라 하자. $X_2 \ne \emptyset$이면 사영 $\pi_1 : X_1 \times X_2 \to X_1$은 몫사상이고, $X_1 \ne \emptyset$이면 사영 $\pi_2 : X_1 \times X_2 \to X_2$는 몫사상이다. 특히 [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (iii)의 사영 $\pi_1 : \mathbb{R} \times \mathbb{N} \to \mathbb{R}$($\mathbb{N}$에는 이산위상)는 몫사상이지만 닫힌 사상이 아니다.
5. (두 열린 연속 전사를 성분마다 쓴 함수) $(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$, $(Y_1, \mathcal{S}_1)$, $(Y_2, \mathcal{S}_2)$가 위상공간이고 $q_1 : X_1 \to Y_1$, $q_2 : X_2 \to Y_2$가 함수라 하자. 모든 $(x, y) \in X_1 \times X_2$에서
   $$
   h(x, y) = (q_1(x), q_2(y))
   $$
   인 함수 $h : X_1 \times X_2 \to Y_1 \times Y_2$가 있다.
   - (i) $A \subseteq X_1$, $B \subseteq X_2$이면 $h(A \times B) = q_1(A) \times q_2(B)$이다. $C \subseteq Y_1$, $D \subseteq Y_2$이면 $h^{-1}(C \times D) = q_1^{-1}(C) \times q_2^{-1}(D)$이다.
   - (ii) $q_1$과 $q_2$가 연속이면 $h$는 연속이다. $q_1 : X_1 \to Y_1$과 $q_2 : X_2 \to Y_2$가 전사이면 $h : X_1 \times X_2 \to Y_1 \times Y_2$는 전사이다.
   - (iii) $q_1$과 $q_2$가 열린 사상이면 $h$는 열린 사상이다.
   - (iv) 따라서 $q_1$과 $q_2$가 열린 사상인 연속 전사이면 $h$는 열린 사상인 연속 전사이고, (1)에 의해 몫사상이다.
:::

:::english
Topological spaces, open sets, closed sets, continuity, open maps, closed maps, compact spaces and Hausdorff spaces are as in the corresponding entries. The product topology, its basis $\mathcal{B}$ and the projections $\pi_1$, $\pi_2$ are as in the entry on the product topology of two spaces, and products of two topological spaces carry the product topology. Quotient maps are as in the entry on quotient maps. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces and $q : X \to Y$ is a continuous surjection.

1. (Open maps) If $q$ is an open map, then $q$ is a quotient map.
2. (Closed maps) If $q$ is a closed map, then $q$ is a quotient map.
3. (From compact to Hausdorff) If $X$ is compact and $Y$ is Hausdorff, then $q$ is a quotient map.
4. (Projections) Let $(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$ be topological spaces. If $X_2 \ne \emptyset$, the projection $\pi_1 : X_1 \times X_2 \to X_1$ is a quotient map, and if $X_1 \ne \emptyset$, the projection $\pi_2 : X_1 \times X_2 \to X_2$ is a quotient map. In particular, the projection $\pi_1 : \mathbb{R} \times \mathbb{N} \to \mathbb{R}$ of (1)(iii) in the entry on maps into a product (with the discrete topology on $\mathbb{N}$) is a quotient map but not a closed map.
5. (Two open continuous surjections applied componentwise) Let $(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$, $(Y_1, \mathcal{S}_1)$, $(Y_2, \mathcal{S}_2)$ be topological spaces and $q_1 : X_1 \to Y_1$, $q_2 : X_2 \to Y_2$ functions. There is a function $h : X_1 \times X_2 \to Y_1 \times Y_2$ with
   $$
   h(x, y) = (q_1(x), q_2(y))
   $$
   for all $(x, y) \in X_1 \times X_2$.
   - (i) If $A \subseteq X_1$ and $B \subseteq X_2$, then $h(A \times B) = q_1(A) \times q_2(B)$. If $C \subseteq Y_1$ and $D \subseteq Y_2$, then $h^{-1}(C \times D) = q_1^{-1}(C) \times q_2^{-1}(D)$.
   - (ii) If $q_1$ and $q_2$ are continuous, then $h$ is continuous. If $q_1 : X_1 \to Y_1$ and $q_2 : X_2 \to Y_2$ are surjective, then $h : X_1 \times X_2 \to Y_1 \times Y_2$ is surjective.
   - (iii) If $q_1$ and $q_2$ are open maps, then $h$ is an open map.
   - (iv) Hence, if $q_1$ and $q_2$ are continuous surjections that are open maps, then $h$ is a continuous surjection that is an open map, and by (1) it is a quotient map.
:::

## 직관

몫사상이 되려면 "역상이 열려 있으면 그 집합도 열려 있다"를 보여야 합니다. 전사에서는 집합 $V$가 그 역상의 상 $q(q^{-1}(V))$와 같으므로, 열린집합의 상이 열려 있다는 것을 알면 이 한 단계로 끝납니다. 이것이 (1)이고, 닫힌집합으로 같은 일을 한 것이 (2)입니다. 연속과 전사는 둘 다 쓰입니다. 연속은 몫사상의 정의의 한 방향이고, 전사는 $q(q^{-1}(V)) = V$에서 쓰입니다.

비유하자면 접은 지도에서 "펴 놓은 지도의 열린 영역을 접으면 늘 열린 영역이 된다"는 것을 미리 알고 있으면, 접은 지도의 어느 영역 $V$를 펴 보아 열린 영역이 나왔을 때, 그것을 다시 접어 $V$ 자신을 얻으므로 $V$가 열린 영역임을 압니다. 다시 접어 $V$ 전체를 얻는다는 것이 전사에 맞습니다.

(1)과 (2)의 거꾸로는 성립하지 않을 수 있습니다. 사영 $\pi_1 : \mathbb{R} \times \mathbb{N} \to \mathbb{R}$은 닫힌 사상이 아닌 몫사상이고((4)), 아래 반례는 열린 사상도 닫힌 사상도 아닌 몫사상입니다. 몫사상인지는 결국 정의대로 역상을 따져야 하고, (1)–(3)은 그 수고를 덜어 주는 충분조건입니다.

## 증명

:::idea
전사이면 $q(q^{-1}(V)) = V$이므로, 역상 $q^{-1}(V)$가 열려(닫혀) 있을 때 열린(닫힌) 사상이 그 상 $V$를 열린(닫힌) 집합으로 만든다. (5)는 곱위상의 기저 원소 $U \times V$의 상이 $q_1(U) \times q_2(V)$라는 것과 상이 합집합과 맞물린다는 것으로 보인다.
:::

:::hint
(1): [[quotient-map|몫사상]]의 (1)의 (b)를 확인합니다. $q^{-1}(V)$가 열려 있으면 그 상은 무엇입니까?
:::

:::hint
(5)의 (iii): $X_1 \times X_2$의 열린집합은 기저 원소의 합집합이고([[product-topology|두 공간의 곱위상]]의 (3)), 상은 합집합과 맞물립니다.
:::

:::proof
아래에서 "역상 (1)"처럼 쓴 것은 [[preimage-and-set-operations|역상과 집합의 연산]]의 번호이고, "몫위상 (1)"처럼 쓴 것은 [[quotient-topology|몫위상]]의 번호이며, "몫사상 (1)"처럼 쓴 것은 [[quotient-map|몫사상]]의 번호이다.

**(1).** 몫사상 (1)의 (b)를 확인한다. $q$는 연속이다. $V \subseteq Y$이고 $q^{-1}(V)$가 $X$에서 열린집합이라 하자. $q$가 열린 사상이므로 $q(q^{-1}(V))$는 $Y$에서 열린집합이고, $q : X \to Y$가 전사이므로 몫위상 (4)의 (ii)에 의해 $q(q^{-1}(V)) = V$이다. 따라서 $V$는 $Y$에서 열린집합이고, 몫사상 (1)에 의해 $q$는 몫사상이다.

**(2).** 몫사상 (1)의 (c)를 확인한다. $F \subseteq Y$라 하자. $F$가 $Y$에서 닫힌집합이면 $q$가 연속이므로 [[continuity-criteria|연속의 판정]]의 (1)에 의해 $q^{-1}(F)$는 $X$에서 닫힌집합이다. 거꾸로 $q^{-1}(F)$가 $X$에서 닫힌집합이면 $q$가 닫힌 사상이므로 $q(q^{-1}(F))$는 $Y$에서 닫힌집합이고, 몫위상 (4)의 (ii)에 의해 $q(q^{-1}(F)) = F$이다. 따라서 몫사상 (1)에 의해 $q$는 몫사상이다.

**(3).** [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (2)에 의해 콤팩트 공간에서 하우스도르프 공간으로 가는 연속함수 $q$는 닫힌 사상이고, (2)에 의해 $q$는 몫사상이다.

**(4).** [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)과 (ii)에 의해 $\pi_1$과 $\pi_2$는 연속이고 열린 사상이다. $X_2 \ne \emptyset$이면 [[product-topology|두 공간의 곱위상]]의 (6)의 (c)에 의해 $\pi_1 : X_1 \times X_2 \to X_1$은 전사이므로, (1)에 의해 $\pi_1$은 몫사상이다. $X_1 \ne \emptyset$이면 같은 항목의 (6)의 (c)에 의해 $\pi_2 : X_1 \times X_2 \to X_2$는 전사이므로, (1)에 의해 $\pi_2$는 몫사상이다. [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 진술에 의해 $\mathbb{N} = \{1, 2, 3, \dots\}$이므로 $1 \in \mathbb{N}$이고 $\mathbb{N} \ne \emptyset$이다. 따라서 $\pi_1 : \mathbb{R} \times \mathbb{N} \to \mathbb{R}$은 몫사상이고, [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (iii)에 의해 닫힌 사상이 아니다.

**(5).** 함수 $g_1 = q_1 \circ \pi_1 : X_1 \times X_2 \to Y_1$과 $g_2 = q_2 \circ \pi_2 : X_1 \times X_2 \to Y_2$를 둔다([[function-composition|함수의 합성]]). [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (i)에 의해 $h(z) = (g_1(z), g_2(z))$로 정한 함수 $h : X_1 \times X_2 \to Y_1 \times Y_2$가 있고, $z = (x, y)$이면 $g_1(z) = q_1(\pi_1(x, y)) = q_1(x)$, $g_2(z) = q_2(y)$이므로 $h(x, y) = (q_1(x), q_2(y))$이다.

(i) $(c, d) \in h(A \times B)$라 하자. [[image-and-preimage|상]]의 정의에 의해 $(c, d) = h(a, b)$인 $(a, b) \in A \times B$가 있고, 순서쌍이 같으므로 $c = q_1(a) \in q_1(A)$, $d = q_2(b) \in q_2(B)$이다. 거꾸로 $c \in q_1(A)$, $d \in q_2(B)$이면 $c = q_1(a)$인 $a \in A$와 $d = q_2(b)$인 $b \in B$가 있고, $(c, d) = h(a, b) \in h(A \times B)$이다. 따라서 $h(A \times B) = q_1(A) \times q_2(B)$이다. $(x, y) \in X_1 \times X_2$이면, [[image-and-preimage|역상]]의 정의와 [[cartesian-product|곱집합]]의 정의에 의해 $(x, y) \in h^{-1}(C \times D)$인 것은 정확히 $(q_1(x), q_2(y)) \in C \times D$일 때, 곧 $q_1(x) \in C$이고 $q_2(y) \in D$일 때, 곧 $x \in q_1^{-1}(C)$이고 $y \in q_2^{-1}(D)$일 때이다. 따라서 $h^{-1}(C \times D) = q_1^{-1}(C) \times q_2^{-1}(D)$이다.

(ii) [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 $\pi_1$과 $\pi_2$는 연속이다. $q_1$과 $q_2$가 연속이면 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $g_1$과 $g_2$는 연속이고, [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (i)에 의해 $h$는 연속이다. $q_1$, $q_2$가 전사이면 $q_1(X_1) = Y_1$, $q_2(X_2) = Y_2$이고, (i)을 $A = X_1$, $B = X_2$에 쓰면 $h(X_1 \times X_2) = Y_1 \times Y_2$이므로 $h$는 전사이다.

(iii) $W$가 $X_1 \times X_2$의 열린집합이라 하자. [[product-topology|두 공간의 곱위상]]의 (3)의 (a)에서 (c)로 $W = \bigcup \mathcal{D}$인 부분족 $\mathcal{D} \subseteq \mathcal{B}$가 있다. 역상 (5)에 의해 $\{h(D) : D \in \mathcal{D}\}$는 $Y_1 \times Y_2$의 집합족이고 $h(W) = \bigcup \{h(D) : D \in \mathcal{D}\}$이다. 이 집합족의 원소는 어떤 $D \in \mathcal{D}$에 대한 $h(D)$이고, $D \in \mathcal{B}$이므로 곱위상의 정의에 의해 $D = U \times V$인 $U \in \mathcal{T}_1$과 $V \in \mathcal{T}_2$가 있다. (i)에 의해 $h(D) = q_1(U) \times q_2(V)$이고, $q_1$, $q_2$가 열린 사상이므로 $q_1(U) \in \mathcal{S}_1$, $q_2(V) \in \mathcal{S}_2$이며, [[product-topology|두 공간의 곱위상]]의 (4)에 의해 $h(D)$는 $Y_1 \times Y_2$에서 열린집합이다. 따라서 이 집합족은 열린집합들의 집합족이고, 위상의 조건 (ii)에 의해 그 합집합 $h(W)$는 열린집합이다. $\mathcal{D} = \emptyset$이면 $h(W) = \emptyset$이고 이것도 열린집합이다. 곧 $h$는 열린 사상이다.

(iv) (ii)와 (iii)에 의해 $h$는 열린 사상인 연속 전사이고, (1)에 의해 몫사상이다.
:::

## 예시와 반례

:::example[곱공간에서 한쪽 인자만 붙이기]
$X_1$이 위상공간이고 $\sim$이 그 위의 동치관계이며 $p : X_1 \to X_1/{\sim}$가 표준 몫사상이라 합시다. [[quotient-map|몫사상]]의 (3)과 (2)의 (i)에 의해 $p$는 연속인 전사입니다. 위상공간 $X_2$의 항등함수 $i_{X_2}$와 함께 (5)의 함수 $h(x, y) = (p(x), y)$를 생각합니다. $i_{X_2}$는 [[homeomorphism|위상동형사상]]의 (3)의 (i)에 의해 위상동형사상이므로 열린 사상인 연속 전사입니다. 그래서 $p$가 열린 사상이면 (5)의 (iv)에 의해 $h : X_1 \times X_2 \to (X_1/{\sim}) \times X_2$는 몫사상입니다. 곧 $(X_1/{\sim}) \times X_2$의 곱위상은 $h$가 정하는 몫위상과 같습니다. $p$가 열린 사상이 아닐 때 $h$가 몫사상인지는 (5)가 말해 주지 않습니다.
:::

:::counterexample[세 점 공간에서 열린 사상도 닫힌 사상도 아닌 몫사상]
$X = \{1, 2, 3\}$에 [[topology-examples]]의 (8)의 (i)의 위상 $\mathcal{T}_X = \{\emptyset, \{1\}, \{1, 2\}, X\}$를 주고, 동치류가 $P = \{1, 3\}$과 $Q = \{2\}$인 동치관계 $\sim$을 생각합니다(곧 $x \sim y$는 $x = y$이거나 $\{x, y\} = \{1, 3\}$일 때입니다). [[quotient-topology|몫위상]]의 (5)의 (ii)로 $X/{\sim} = \{P, Q\}$의 부분집합을 따지면, $\{P\}$는 합집합 $\{1, 3\}$이, $\{Q\}$는 합집합 $\{2\}$가 $\mathcal{T}_X$의 원소가 아니므로 열려 있지 않습니다. 몫위상은 $\{\emptyset, \{P, Q\}\}$, 곧 밀착위상입니다. 표준 몫사상 $q$는 [[quotient-map|몫사상]]의 (3)에 의해 몫사상입니다.

$\{1\}$은 $X$에서 열려 있지만 $q(\{1\}) = \{P\}$는 열려 있지 않으므로 $q$는 열린 사상이 아닙니다. $X - \{1, 2\} = \{3\}$이므로 $\{3\}$은 $X$에서 닫힌집합인데, $q(\{3\}) = \{P\}$의 여집합 $\{Q\}$가 열려 있지 않으므로 $\{P\}$는 닫힌집합이 아니고, $q$는 닫힌 사상도 아닙니다. 따라서 "몫사상이면 열린 사상이거나 닫힌 사상이다"는 이 $q$에서 거짓입니다.
:::

## 확인 질문

:::check[(4)에서 $X_2 = \emptyset$이고 $X_1 \ne \emptyset$이면 $\pi_1$은 몫사상인가?]
아닙니다. [[product-topology|두 공간의 곱위상]]의 (1)의 (b)에 의해 $X_1 \times X_2 = \emptyset$이므로 $\pi_1$의 상은 공집합이고, $X_1 \ne \emptyset$이므로 $\pi_1 : X_1 \times X_2 \to X_1$은 전사가 아닙니다. 몫사상은 전사여야 하므로 $\pi_1$은 몫사상이 아닙니다. (4)의 가정 $X_2 \ne \emptyset$은 전사를 얻는 데 쓰입니다.
:::

:::check[$q : X \to Y$가 연속인 전사이고 $Y$가 밀착위상을 가지면 $q$는 몫사상인가?]
늘 그렇지는 않습니다. 몫사상이려면 $Y$의 위상이 $\mathcal{T}_q$와 같아야 합니다. 예컨대 $a \ne b$인 $X = Y = \{a, b\}$에서 $X$에 이산위상, $Y$에 밀착위상을 주면 항등함수는 연속인 전사이지만 [[quotient-map|몫사상]]의 (6)의 (i)에 의해 몫사상이 아닙니다. 이 함수는 열린 사상이 아니므로((1)을 쓸 수 없습니다) 모순이 없습니다. $\{a\}$의 상 $\{a\}$가 밀착위상에서 열려 있지 않기 때문입니다.
:::
