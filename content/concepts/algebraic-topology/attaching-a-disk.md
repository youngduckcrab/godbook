---
title: 원판을 붙인 공간의 기본군
title_en: Fundamental Group after Attaching a Disk
aliases: [원판 붙이기, 2차원 세포 붙이기, 세포를 붙인 공간의 기본군, attaching a disk, attaching a 2-cell, fundamental group of a cellular extension]
kind: theorem
field: algebraic-topology
msc: ["57M05", "55Q05", "54B17"]
level: undergrad
summary: 경로연결인 닫힌집합 A 에 원판 하나를 테두리를 따라 붙이면, 전체의 기본군은 A 의 기본군을 테두리가 도는 경로류의 정규닫힘으로 나눈 몫이다. A 의 기본군이 표시로 주어져 있으면 관계 하나를 더하는 것과 같다. 원판의 중심을 뺀 공간이 A 로 변형 수축된다는 것과 판 카펜 정리로 증명한다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, function-composition, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, interval, topological-space, closed-set, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, homeomorphism, hausdorff-space, hausdorff-subspace-and-product, compact-space, continuous-image-of-compact, product-of-compact-spaces, closed-interval-is-compact, quotient-map, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, pasting-lemma, continuous-path, path-connected-space, continuous-image-of-path-connected, union-of-path-connected-sets, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, compact-subsets-of-complex-plane, continuity-of-complex-operations, unit-circle-parametrization, circle-from-interval, homotopy-of-maps, path-homotopy, groupoid-laws-for-paths, fundamental-group, change-of-base-point, induced-homomorphism, homotopic-maps-and-induced-homomorphisms, simply-connected-space, deformation-retraction, fundamental-group-of-circle, fundamental-group-of-a-wedge-of-circles, wedge-of-spaces, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, subgroup-generated-by-a-subset, normal-closure, free-group, universal-property-of-free-groups, free-basis-of-a-group, group-presentation, first-isomorphism-theorem, presentations-of-abelian-group-examples, van-kampen-theorem, van-kampen-consequences]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Corollary 4.8 과 그 증명, p. 13"
    checked: original
    note: "출처의 Corollary 4.8 은 경로연결 공간 X 에 n차원 세포들을 한꺼번에 붙인 공간의 기본군을 말하고, (3)은 거기서 n = 2 이고 세포가 하나인 경우이다. 출처는 붙인 공간을 기호 X ∪ ∐Dⁿ_α 로만 적고, 이 항목은 하우스도르프 공간 Y 안에 A 와 원판의 상이 놓인 모양을 조건으로 적는다. 증명의 길도 다르다. 출처는 밑점과 세포를 잇는 띠를 더 붙인 공간 Z 를 만들어 판 카펜 정리를 쓰고, 이 항목은 띠를 붙이지 않고 원판 안의 점을 밑점으로 잡아 판 카펜 정리를 쓴 다음 반지름을 따라 밑점을 A 로 옮긴다. 출처의 진술은 π₁(X) 를 경로류 γ_α f_α γ_α⁻ 들을 꺾쇠괄호로 묶은 것으로 나눈 몫이라고 적고, 증명은 나누는 것이 'the smallest normal subgroup containing the image of π₁(A ∩ B) → π₁(A)' 라고 적는다. (5)의 켤레 [σ][q ∘ e₀][σ⁻] 가 출처의 γ_α f_α γ_α⁻ 에 해당한다. 확인 질문 '$A = \\mathbb{T}$, $q \\circ e_0 = \\eta_6$이면 $\\pi_1(Y, q(1))$은 어떤 군인가? 여기에 테두리가 $\\eta_4$인 원판을 하나 더 붙이면 어떻게 되는가?'의 첫째 공간은 같은 쪽 Corollary 4.11 뒤의 문단이 드는 C_m = S¹ ∪_m D² 의 m = 6 인 경우이다."
  - ref: chen-napkin
    loc: "Some topological constructions 장, CW complexes 절의 정의와 예, topology/constructions.tex:296–371"
    checked: original
    note: "출처는 k차원 세포의 경계를 X^{k−1} 로 보내는 함수를 attaching map 이라 하고, 세포와 X^{k−1} 을 나란히 놓은 것에서 경계점을 그 상과 같게 본 몫공간으로 세포를 붙인 공간을 정의한다. 이 항목의 q 를 원 위로 제한한 것이 그 함수에 해당한다. 예시 '테두리를 한 점으로 모은 원판'은 출처의 예 Sⁿ as a CW complex 의 (a)(342–361줄)에서 n = 2 인 경우와 같은 발상이다. 출처는 원판의 테두리 전체를 한 점에 붙여 구면을 얻는다. 예시 '두 원 가운데 하나를 메우기'에서 원 하나를 원판으로 메우는 부분은 D² 를 세포 셋으로 만드는 예의 (b)(309–314줄)와 같은 발상이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]], 위상은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 닫힌 원판, 열린 원판, 원을
$$
\begin{aligned}
D &= C(0, 1) = \{z \in \mathbb{C} : |z| \le 1\}, \\
D^{\circ} &= B(0, 1) = \{z \in \mathbb{C} : |z| < 1\}, \\
\mathbb{T} &= \{z \in \mathbb{C} : |z| = 1\}
\end{aligned}
$$
로 쓴다. 하우스도르프 공간은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]], 닫힌집합은 [[closed-set|위상공간의 닫힌집합]], 경로연결은 [[path-connected-space|경로연결 공간]]의 것이다. $e_0 : [0, 1] \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수 $e_0(s) = \exp(2\pi i s)$이다. 기본군과 유도 준동형은 [[fundamental-group|기본군]]과 [[induced-homomorphism|연속사상이 유도하는 준동형]], 변형 수축은 [[deformation-retraction|변형 수축]], 단일연결은 [[simply-connected-space|단일연결 공간]], $\operatorname{Ncl}$은 [[normal-closure|정규닫힘]], 표시는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다.

**원판을 붙인 공간.** $Y$가 하우스도르프 공간이고, $A$가 $Y$의 닫힌집합이며 경로연결이고, $q : D \to Y$가 연속이라 하자. 다음 두 조건이 성립하면 $Y$를 **$q$를 따라 $A$에 원판을 붙인 공간**(space obtained by attaching a disk to $A$ along $q$)이라 한다.

- (가) $q(\mathbb{T}) \subseteq A$이다.
- (나) $q$를 $D^{\circ}$로 제한한 것은 $D^{\circ}$에서 $Y - A$로의 전단사이다.

(가)에 의해 $A$는 공집합이 아니다. $q$는 $\mathbb{T}$ 위에서 단사가 아니어도 된다. $q \circ e_0$은 $q(1)$에서의 $A$의 닫힌 연속 경로이다. $j : A \to Y$는 포함함수이다.

$Y$가 $q$를 따라 $A$에 원판을 붙인 공간이라 하자. 다음이 성립한다.

1. (위상)
   - (i) $Y = A \cup q(D)$이고 $q$는 닫힌 사상이다. $Y - A$는 $Y$의 열린집합이고, $q$를 $D^{\circ}$에서 $Y - A$로의 함수로 본 것은 [[homeomorphism|위상동형사상]]이다.
   - (ii) $F \subseteq Y$가 $Y$의 닫힌집합인 것은 정확히 $F \cap A$가 $A$의 닫힌집합이고 $q^{-1}(F)$가 $D$의 닫힌집합일 때이다.
   - (iii) $Z$가 위상공간이고 $f : A \to Z$와 $g : D \to Z$가 연속이며 모든 $z \in \mathbb{T}$에서 $f(q(z)) = g(z)$이면, $h|_A = f$이고 $h \circ q = g$인 함수 $h : Y \to Z$가 정확히 하나 있고 $h$는 연속이다.
   - (iv) $A$가 콤팩트이면 $Y$도 콤팩트이다.
2. (모양)
   - (i) $Y$는 경로연결이다.
   - (ii) $Y - \{q(0)\}$은 $A$로 변형 수축된다.
3. (기본군) $a = q(1)$이라 하자. $a$에서의 $j_* : \pi_1(A, a) \to \pi_1(Y, a)$는 전사이고 그 핵은 $\operatorname{Ncl}(\{[q \circ e_0]\})$이다. 따라서
   $$
   \begin{aligned}
   &\pi_1(Y, a) \\
   &\ \cong \pi_1(A, a)/\operatorname{Ncl}(\{[q \circ e_0]\})
   \end{aligned}
   $$
   이다.
4. (표시) $a = q(1)$이라 하고, $\pi_1(A, a)$가 $\varphi : S \to \pi_1(A, a)$로 표시 $\langle S \mid R \rangle$을 갖는다고 하자. $w \in F(S)$가 $\widehat{\varphi}(w) = [q \circ e_0]$을 만족하면, $\pi_1(Y, a)$는 $j_* \circ \varphi$로 표시 $\langle S \mid R \cup \{w\} \rangle$을 갖는다.
5. (다른 밑점) $b \in A$이고 $\sigma$가 $b$에서 $q(1)$로 가는 $A$의 연속 경로라 하고, $\pi_1(A, b)$의 원소
   $$
   c = [\sigma][q \circ e_0][\sigma^-]
   $$
   를 두자. $b$에서의 $j_* : \pi_1(A, b) \to \pi_1(Y, b)$는 전사이고 그 핵은 $\operatorname{Ncl}(\{c\})$이다. $\pi_1(A, b)$가 $\varphi$로 표시 $\langle S \mid R \rangle$을 갖고 $\widehat{\varphi}(w) = c$이면, $\pi_1(Y, b)$는 $j_* \circ \varphi$로 표시 $\langle S \mid R \cup \{w\} \rangle$을 갖는다.
6. (테두리가 한 점으로 줄어드는 경우) $[q \circ e_0]$이 $\pi_1(A, q(1))$의 항등원이면 모든 $b \in A$에서 $j_* : \pi_1(A, b) \to \pi_1(Y, b)$는 동형사상이다. $A$가 단일연결이면 $Y$도 단일연결이다.
:::

:::english
Write $D = C(0, 1)$ for the closed disk, $D^{\circ} = B(0, 1)$ for the open disk and $\mathbb{T}$ for the unit circle in $\mathbb{C}$, and let $e_0 : [0, 1] \to \mathbb{T}$, $e_0(s) = \exp(2\pi i s)$.

**Attaching a disk.** Let $Y$ be a Hausdorff space, let $A$ be a closed subset of $Y$ that is path-connected, and let $q : D \to Y$ be continuous. We call $Y$ the **space obtained by attaching a disk to $A$ along $q$** if (a) $q(\mathbb{T}) \subseteq A$, and (b) $q$ restricts to a bijection from $D^{\circ}$ to $Y - A$. By (a), $A$ is not empty. The map $q$ need not be injective on $\mathbb{T}$. The path $q \circ e_0$ is a closed continuous path in $A$ at $q(1)$. Let $j : A \to Y$ be the inclusion map.

Let $Y$ be obtained by attaching a disk to $A$ along $q$. Then the following hold.

1. (Topology)
   - (i) $Y = A \cup q(D)$ and $q$ is a closed map. The set $Y - A$ is open in $Y$, and $q$ regarded as a map from $D^{\circ}$ to $Y - A$ is a homeomorphism.
   - (ii) A set $F \subseteq Y$ is closed in $Y$ if and only if $F \cap A$ is closed in $A$ and $q^{-1}(F)$ is closed in $D$.
   - (iii) If $Z$ is a topological space and $f : A \to Z$ and $g : D \to Z$ are continuous with $f(q(z)) = g(z)$ for all $z \in \mathbb{T}$, then there is exactly one function $h : Y \to Z$ with $h|_A = f$ and $h \circ q = g$, and $h$ is continuous.
   - (iv) If $A$ is compact, then so is $Y$.
2. (Shape)
   - (i) $Y$ is path-connected.
   - (ii) $Y - \{q(0)\}$ deformation retracts onto $A$.
3. (Fundamental group) Let $a = q(1)$. Then $j_* : \pi_1(A, a) \to \pi_1(Y, a)$ is surjective with kernel $\operatorname{Ncl}(\{[q \circ e_0]\})$. Hence $\pi_1(Y, a) \cong \pi_1(A, a)/\operatorname{Ncl}(\{[q \circ e_0]\})$.
4. (Presentation) Let $a = q(1)$ and let $\pi_1(A, a)$ have the presentation $\langle S \mid R \rangle$ via $\varphi : S \to \pi_1(A, a)$. If $w \in F(S)$ satisfies $\widehat{\varphi}(w) = [q \circ e_0]$, then $\pi_1(Y, a)$ has the presentation $\langle S \mid R \cup \{w\} \rangle$ via $j_* \circ \varphi$.
5. (Other base points) Let $b \in A$, let $\sigma$ be a continuous path in $A$ from $b$ to $q(1)$, and let $c = [\sigma][q \circ e_0][\sigma^-] \in \pi_1(A, b)$. Then $j_* : \pi_1(A, b) \to \pi_1(Y, b)$ is surjective with kernel $\operatorname{Ncl}(\{c\})$. If $\pi_1(A, b)$ has the presentation $\langle S \mid R \rangle$ via $\varphi$ and $\widehat{\varphi}(w) = c$, then $\pi_1(Y, b)$ has the presentation $\langle S \mid R \cup \{w\} \rangle$ via $j_* \circ \varphi$.
6. (When the boundary contracts) If $[q \circ e_0]$ is the identity of $\pi_1(A, q(1))$, then $j_* : \pi_1(A, b) \to \pi_1(Y, b)$ is an isomorphism for every $b \in A$. If $A$ is simply connected, then so is $Y$.
:::

## 직관

철사로 만든 틀 $A$에 비누막 한 장을 치는 일을 생각해 봅시다. 막의 테두리는 틀을 따라 놓입니다. 테두리가 틀의 같은 곳을 여러 번 지나가도 되고, 한 점에만 머물러도 됩니다. 막의 안쪽은 틀과도, 자기 자신과도 겹치지 않아야 합니다. 조건 (가)와 (나)가 이것입니다.

막을 치기 전에는 테두리를 따라 도는 경로가 줄어들지 않을 수 있습니다. 막을 치고 나면 그 경로를 막 위로 밀어 한 점으로 모을 수 있습니다. 그래서 $[q \circ e_0]$은 $\pi_1(Y, a)$에서 항등원이 됩니다. (3)은 그 밖에 새로 생기는 등식이 없다고 말합니다. 정확히는 이 등식에서 군의 규칙만으로 따라 나오는 것들만 생기고, 그것이 정규닫힘입니다. 표시로 말하면 생성원은 그대로이고 관계가 하나 늘어납니다.

새 경로류가 생기지 않는다는 것은 막 한가운데에 바늘구멍을 뚫어 보면 보입니다. 구멍이 난 막은 구멍을 넓혀 가며 테두리로 밀어 낼 수 있습니다. 이것이 (2)의 (ii)입니다. 증명은 구멍 난 막과 틀을 합친 부분을 $U$, 막의 안쪽을 $V$로 놓고 판 카펜 정리를 씁니다. $V$는 단일연결이고, $U \cap V$는 구멍 둘레의 띠라서 그 안의 닫힌 경로의 경로류는 띠를 몇 바퀴 도는지로 정해집니다. 띠를 한 바퀴 도는 경로를 $U$ 안에서 바깥으로 밀면 테두리가 됩니다.

$q(1)$은 $U \cap V$에 들지 않으므로 판 카펜 정리의 밑점으로 쓸 수 없습니다. 밑점을 막 안의 점 $q(\tfrac{1}{2})$에 두고 정리를 쓴 다음, 반지름을 따라 $q(1)$로 옮깁니다. 옮기는 동안 반지름 $\tfrac{1}{2}$인 원도 함께 커져서 테두리가 됩니다.

## 증명

:::idea
$U = Y - \{q(0)\}$, $V = Y - A$에 [[van-kampen-consequences|판 카펜 정리의 따름정리]]의 (2)의 (i)을 쓴다. $q$는 콤팩트 공간에서 하우스도르프 공간으로 가므로 닫힌 사상이고, $D \times [0, 1]$에서도 그렇다. 이것으로 $V$가 열린 원판과 위상동형이라는 것과 $U$를 $A$로 미는 함수가 연속이라는 것을 얻는다.
:::

:::hint
$W \subseteq D^{\circ}$가 열린집합일 때 $q(D - W)$는 어떤 집합인가?
:::

:::hint
$z \ne 0$인 원판의 점을 반지름을 따라 테두리로 미는 식은 무엇인가? 두 점 $z, z' \in \mathbb{T}$에서 $q(z) = q(z')$이어도 이 식이 $Y$에서 뜻을 갖는가?
:::

:::hint
$s$에서의 값이 $q(\tfrac{1}{2}e_0(s))$인 경로와 $q \circ e_0$은 밑점이 다르다. 두 경로를 잇는 호모토피에서 $s = 0$인 점은 어떤 경로를 그리는가?
:::

:::proof
[[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)에 의해 $D$는 콤팩트이다. "경로"는 연속 경로이다.

**(1)의 증명.** (i) (나)에 의해 $Y - A = q(D^{\circ})$이므로 $Y = A \cup q(D)$이다. $D$는 콤팩트이고 $Y$는 하우스도르프 공간이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (2)에 의해 $q$는 닫힌 사상이다. $A$가 닫힌집합이므로 $Y - A$는 열린집합이다.

$q$를 $D^{\circ}$에서 $Y - A$로의 함수로 본 것을 $q^{\circ}$라 하자. $q^{\circ}$는 연속인 전단사이므로([[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)), 열린 사상임을 보이면 위상동형사상이다(위상동형사상의 (1)). $W$가 $D^{\circ}$의 열린집합이라 하자. $D^{\circ}$는 $D$의 열린집합이므로 $W$도 $D$의 열린집합이고([[subspace-topology|부분공간 위상]]의 (3)의 (ii)), $q(D - W)$는 $Y$의 닫힌집합이다. 이제
$$
q(W) = (Y - A) - q(D - W)
$$
임을 보인다. $y \in q(W)$이면 $y \in Y - A$이다. $y = q(z) = q(z')$이고 $z \in W$, $z' \in D - W$이면, $y \notin A$이므로 (가)에 의해 $z' \in D^{\circ}$이고, (나)의 단사에 의해 $z = z'$이 되어 어긋난다. 거꾸로 오른쪽의 원소는 $q(D^{\circ})$의 원소이면서 $q(D - W)$의 원소가 아니므로 $q(W)$에 든다. 따라서 $q(W)$는 $Y - A$에서 열린집합이다.

(ii) $F$가 닫힌집합이면 $F \cap A$는 $A$의 닫힌집합이고 $q$가 연속이므로 $q^{-1}(F)$는 $D$의 닫힌집합이다. 거꾸로 두 조건이 성립한다고 하자. $A$가 $Y$의 닫힌집합이므로 $F \cap A$는 $Y$의 닫힌집합이고, $q$가 닫힌 사상이므로 $q(q^{-1}(F)) = F \cap q(D)$도 $Y$의 닫힌집합이다. (i)에 의해 $F$는 이 둘의 합집합이다.

(iii) $Y$의 원소는 $A$에 들거나 $q(D^{\circ})$에 든다. $y \in A$이면 $h(y) = f(y)$, $y = q(z)$이고 $z \in D^{\circ}$이면 $h(y) = g(z)$여야 하므로 $h$는 많아야 하나이다. 두 경우는 겹치지 않고 $z$는 하나뿐이므로 이 식은 함수 $h$를 정한다. $h|_A = f$이다. $z \in D^{\circ}$이면 $h(q(z)) = g(z)$이고, $z \in \mathbb{T}$이면 $h(q(z)) = f(q(z)) = g(z)$이다. $E$가 $Z$의 닫힌집합이면 $h^{-1}(E) \cap A = f^{-1}(E)$는 $A$의 닫힌집합이고 $q^{-1}(h^{-1}(E)) = g^{-1}(E)$는 $D$의 닫힌집합이다. (ii)에 의해 $h^{-1}(E)$는 닫힌집합이다. 따라서 $h$는 연속이다.

(iv) $q(D)$는 콤팩트이고(콤팩트 공간의 연속 상과 위상동형 판정의 (1)), 두 콤팩트 부분집합의 합집합은 콤팩트이다([[compact-space|열린 덮개와 콤팩트 공간]]의 (6)).

**(2)의 증명.** (i) $z \in D$이면 $t$를 $(1 - t)z$로 보내는 것은 $z$에서 $0$으로 가는 $D$의 경로이므로 $D$는 경로연결이고, [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 $q(D)$도 경로연결이다. $q(1) \in A \cap q(D)$이므로 [[union-of-path-connected-sets|경로연결 집합의 합집합]]의 (2)에 의해 $Y$는 경로연결이다.

(ii) $U = Y - \{q(0)\}$, $D^{*} = D - \{0\}$으로 두자. (나)에 의해 $q(0) \notin A$이고, $z \in D$이고 $q(z) = q(0)$이면 $q(z) \notin A$이므로 $z \in D^{\circ}$이고 $z = 0$이다. 따라서
$$
\begin{aligned}
&A \subseteq U, \quad q^{-1}(U) = D^{*}, \\
&U = A \cup q(D^{*})
\end{aligned}
$$
이다. $z \in D^{*}$, $t \in [0, 1]$에 대하여
$$
G(z, t) = (1 - t)z + t\,\frac{z}{|z|}
$$
로 두자. 이것은 변형 수축의 (4)의 (iii)의 함수를 $D^{*} \times [0, 1]$로 제한한 것이므로 연속이고,
$$
|G(z, t)| = (1 - t)|z| + t
$$
이다. 이 값은 $0$보다 크고 $1$ 이하이므로 $G(z, t) \in D^{*}$이다. $G(z, 0) = z$이고 $G(z, 1) \in \mathbb{T}$이며, $z \in \mathbb{T}$이면 모든 $t$에서 $G(z, t) = z$이다.

*함수 $H$.* $y \in U$, $t \in [0, 1]$에 대하여, $y \in A$이면 $H(y, t) = y$로, $y = q(z)$이고 $z \in D^{*}$이면 $H(y, t) = q(G(z, t))$로 정한다. $y \notin A$이면 그런 $z$는 하나뿐이다. $y \in A$이고 $y = q(z)$이면 $z \in \mathbb{T}$이므로 $q(G(z, t)) = q(z) = y$이다. 두 식의 값이 같으므로 $H : U \times [0, 1] \to U$가 정해지고, 모든 $z \in D^{*}$와 $t$에서
$$
H(q(z), t) = q(G(z, t))
$$
이다. 이 식을 (★)이라 하자.

*$H$는 연속이다.* $E = q(D^{*}) = q(D) \cap U$라 하자. $A$와 $E$는 $U$의 닫힌집합이고 $U = A \cup E$이므로, $A \times [0, 1]$과 $E \times [0, 1]$은 합집합이 $U \times [0, 1]$인 닫힌집합이다([[product-topology|두 공간의 곱위상]]의 (4)). [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 $H$를 두 집합으로 제한한 것이 연속임을 보이면 된다. $A \times [0, 1]$에서 $H$는 사영이므로 연속이다. $E \times [0, 1]$에서는 다음 함수를 쓴다.
$$
\begin{aligned}
&p : D \times [0, 1] \to Y \times [0, 1], \\
&p(z, t) = (q(z), t)
\end{aligned}
$$
$p$는 연속이고([[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (i)), $D \times [0, 1]$은 콤팩트이며([[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)과 [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)), $Y \times [0, 1]$은 하우스도르프 공간이다([[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (2)의 (i)). 따라서 $p$는 닫힌 사상이다. $p$를 $D^{*} \times [0, 1]$에서 $E \times [0, 1]$로의 함수로 본 것을 $p^{*}$라 하자. $p^{*}$는 연속인 전사이다. $p^{*}$도 닫힌 사상임을 보인다. $D^{*} \times [0, 1]$의 닫힌집합은 $D \times [0, 1]$의 닫힌집합 $F$에 대한 $F \cap (D^{*} \times [0, 1])$ 꼴이고,
$$
\begin{aligned}
&p\bigl(F \cap (D^{*} \times [0, 1])\bigr) \\
&\quad = p(F) \cap (E \times [0, 1])
\end{aligned}
$$
이다. 왼쪽이 오른쪽에 포함되는 것은 분명하다. $(q(z), t)$가 오른쪽의 원소이고 $(z, t) \in F$이면 $q(z) \in E \subseteq U$이므로 $z \in q^{-1}(U) = D^{*}$이다. $p(F)$가 닫힌집합이므로 오른쪽은 $E \times [0, 1]$의 닫힌집합이다. 그러므로 $p^{*}$는 닫힌 사상인 연속 전사이고 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (2)에 의해 몫사상이다. (★)에 의해 $H \circ p^{*}$는 $(z, t)$를 $q(G(z, t))$로 보내는 연속함수이므로, [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (1)에 의해 $H$를 $E \times [0, 1]$로 제한한 것은 연속이다.

*$H$는 변형 수축이다.* $H(y, 0) = y$이고, $G(z, 1) \in \mathbb{T}$이므로 $H(y, 1) \in A$이며, $y \in A$이면 $H(y, t) = y$이다.

**(3)의 증명.** $U = Y - \{q(0)\}$, $V = Y - A = q(D^{\circ})$로 두자.

*판 카펜 정리의 가정.* $Y$가 하우스도르프 공간이므로 $\{q(0)\}$은 닫힌집합이고 $U$는 열린집합이다. $V$는 (1)의 (i)에 의해 열린집합이다. $q(0) \in V$이므로 $U \cup V = Y$이다. $U$는 (2)의 (ii)와 변형 수축의 (3)의 (ii)에 의해 경로연결이다. $q^{\circ} : D^{\circ} \to V$는 위상동형사상이고 열린 공 $D^{\circ}$는 단일연결이므로(단일연결 공간의 (4)의 (iii)) $V$는 단일연결이다(그 항목의 (3)). $U \cap V$는 $q^{\circ}$에 의한 $D^{\circ} - \{0\}$의 상이다. $K = \{z \in \mathbb{C} : |z| = \tfrac{1}{2}\}$이라 하고, $z \in D^{\circ} - \{0\}$, $t \in [0, 1]$에 대하여
$$
L(z, t) = (1 - t)z + t\,\frac{z}{2|z|}
$$
로 두자. $|L(z, t)| = (1 - t)|z| + \tfrac{t}{2}$는 $0$보다 크고 $1$보다 작으며, $L$은 [[continuity-of-complex-operations|복소수 연산의 연속]]에 의해 연속이고, $L(z, 0) = z$, $L(z, 1) \in K$이며, $z \in K$이면 $L(z, t) = z$이다. 따라서 $D^{\circ} - \{0\}$은 $K$로 변형 수축된다. $w$를 $\tfrac{1}{2}w$로 보내는 함수는 $\mathbb{T}$에서 $K$로의 위상동형사상이므로 $K$는 경로연결이고, $D^{\circ} - \{0\}$과 $U \cap V$도 경로연결이다.

*교집합의 생성원.* $s \in [0, 1]$에서의 값이 $\tfrac{1}{2}e_0(s)$인 닫힌 경로를 $\kappa$라 하자. $e_0 = \eta_1$이고 $\pi_1(\mathbb{T}, 1)$은 $[\eta_1]$로 생성된다([[fundamental-group-of-circle|원의 기본군]]의 (1)과 (4)). 위상동형사상과 변형 수축의 포함함수는 기본군에 동형사상을 유도하므로(연속사상이 유도하는 준동형의 (4), 변형 수축의 (2)), $\pi_1(D^{\circ} - \{0\}, \tfrac{1}{2})$은 $[\kappa]$로 생성된다. $y_1 = q(\tfrac{1}{2})$이라 하면 $\pi_1(U \cap V, y_1)$은 $[q \circ \kappa]$로 생성된다.

*밑점 $y_1$에서.* $j_U : U \to Y$를 포함함수라 하자. 판 카펜 정리의 따름정리의 (2)의 (i)에 의해 $y_1$에서의
$$
(j_U)_* : \pi_1(U, y_1) \to \pi_1(Y, y_1)
$$
은 전사이고, 그 핵은 $\pi_1(U, y_1)$에서의 $\operatorname{Ncl}(\{[q \circ \kappa]\})$이다.

*밑점을 $a$로 옮기기.* $t \in [0, 1]$에서의 값이 $\sigma_0(t) = q(\tfrac{1 + t}{2})$인 함수는 $y_1$에서 $a$로 가는 $U$의 경로이다. $(s, t) \in [0, 1] \times [0, 1]$에 대하여
$$
F(s, t) = q\Bigl(\frac{1 + t}{2}\,e_0(s)\Bigr)
$$
로 두면 $F$는 $U$로 가는 연속함수이고, $q \circ \kappa$에서 $q \circ e_0$으로의 호모토피이다. $s = 0$과 $s = 1$에서의 자취는 둘 다 $\sigma_0$이다. [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (1)을 $X = [0, 1]$과 그 항등함수인 경로에 쓰면, $U$에서의 경로류에 대하여
$$
[q \circ \kappa][\sigma_0] = [\sigma_0][q \circ e_0]
$$
이다. 왼쪽에 $[\sigma_0^-]$를 곱하면 [[change-of-base-point|밑점 바꾸기]]의 사상으로
$$
\begin{aligned}
&\beta_{\sigma_0}([q \circ \kappa]) \\
&\quad = [\sigma_0^-][q \circ \kappa][\sigma_0] \\
&\quad = [q \circ e_0]
\end{aligned}
$$
이다. $\beta_{\sigma_0}$은 $U$에서도 $Y$에서도 동형사상이고, 포함함수가 유도하는 준동형과 바꿔 쓸 수 있다(연속사상이 유도하는 준동형의 (5)). 따라서 $a$에서의 $(j_U)_* : \pi_1(U, a) \to \pi_1(Y, a)$는 전사이고, 그 핵은 $y_1$에서의 핵을 $\beta_{\sigma_0}$으로 옮긴 것이다. 동형사상은 정규닫힘을 정규닫힘으로 옮기므로(정규닫힘의 (4)), 이 핵은 $\pi_1(U, a)$에서의 $\operatorname{Ncl}(\{[q \circ e_0]\})$이다.

*$A$로 옮기기.* $k : A \to U$를 포함함수라 하면 (2)의 (ii)와 변형 수축의 (2)에 의해 $k_* : \pi_1(A, a) \to \pi_1(U, a)$는 동형사상이고, $A$에서의 경로류 $[q \circ e_0]$을 $U$에서의 경로류 $[q \circ e_0]$으로 보낸다. $j = j_U \circ k$이므로 $j_* = (j_U)_* \circ k_*$는 전사이고, 그 핵은 $k_*$에 의한 $(j_U)_*$의 핵의 역상, 곧 $\pi_1(A, a)$에서의 $\operatorname{Ncl}(\{[q \circ e_0]\})$이다. 끝의 동형은 [[first-isomorphism-theorem|제1 동형 정리]]이다.

**(4)의 증명.** 더 일반적으로, 군 $P$가 $\varphi : S \to P$로 표시 $\langle S \mid R \rangle$을 갖고 $w \in F(S)$이며 $f : P \to P'$이 핵이 $\operatorname{Ncl}_P(\{\widehat{\varphi}(w)\})$인 전사 준동형이면, $P'$은 $f \circ \varphi$로 표시 $\langle S \mid R \cup \{w\} \rangle$을 갖는다는 것을 보인다. $f \circ \varphi$가 정하는 준동형은 $f \circ \widehat{\varphi}$이고, 이것은 전사이므로 $(f \circ \varphi)(S)$는 $P'$을 생성한다. $N = \operatorname{Ncl}_{F(S)}(R \cup \{w\})$라 하자. 생성원과 관계로 정한 군의 (6)의 (ii)에 의해 $\widehat{\varphi}$는 전사이고 $\operatorname{Ker} \widehat{\varphi} = \operatorname{Ncl}_{F(S)}(R) \subseteq N$이다. 정규닫힘의 (4)에 의해
$$
\begin{aligned}
\widehat{\varphi}(N) &= \operatorname{Ncl}_P(\widehat{\varphi}(R \cup \{w\})) \\
&= \operatorname{Ncl}_P(\{\widehat{\varphi}(w)\})
\end{aligned}
$$
이다. 뒤의 등호는 $\widehat{\varphi}(R)$의 원소가 모두 항등원이기 때문이다. $g \in F(S)$이고 $f(\widehat{\varphi}(g))$가 항등원이면 $\widehat{\varphi}(g) = \widehat{\varphi}(n)$인 $n \in N$이 있고, $gn^{-1} \in \operatorname{Ker} \widehat{\varphi} \subseteq N$이므로 $g \in N$이다. 거꾸로 $g \in N$이면 $\widehat{\varphi}(g)$는 $f$의 핵에 든다. 따라서 $\operatorname{Ker}(f \circ \widehat{\varphi}) = N$이고, 같은 (6)에 의해 주장이 성립한다. $P = \pi_1(A, a)$, $f = j_*$에 쓰면 (3)에 의해 (4)이다.

**(5)의 증명.** $\beta_{\sigma^-} : \pi_1(A, a) \to \pi_1(A, b)$는 동형사상이고 $x$를 $[\sigma]\,x\,[\sigma^-]$로 보낸다. 특히 $[q \circ e_0]$을 $c$로 보낸다. $Y$에서 $\sigma$를 따라 밑점을 바꾸는 사상 $\beta_{\sigma^-} : \pi_1(Y, a) \to \pi_1(Y, b)$도 동형사상이고 $j_* \circ \beta_{\sigma^-} = \beta_{\sigma^-} \circ j_*$이다. 따라서 (3)에 의해 $b$에서의 $j_*$는 전사이고 핵은 $\operatorname{Ncl}(\{c\})$이다. 표시에 관한 주장은 (4)의 증명에서 보인 것을 $P = \pi_1(A, b)$, $f = j_*$에 쓴 것이다.

**(6)의 증명.** $A$가 경로연결이므로 $b$에서 $q(1)$로 가는 $A$의 경로 $\sigma$가 있다. $[q \circ e_0]$이 항등원이면 (5)의 $c$는 $[\sigma][\sigma^-]$, 곧 항등원이고, 핵은 정규닫힘의 (8)에 의해 항등원만으로 이루어진다. 따라서 $j_*$는 동형사상이다. $A$가 단일연결이면 $[q \circ e_0]$은 항등원이므로 $\pi_1(Y, q(1))$의 원소는 하나뿐이고, $Y$는 (2)의 (i)에 의해 경로연결이므로 단일연결이다(단일연결 공간의 (1)).
:::

## 예시와 반례

:::example[두 원 가운데 하나를 메우기]
$1$과 $1$에서 붙인 쐐기공간 $A = \mathbb{T} \vee \mathbb{T}$([[wedge-of-spaces|쐐기공간과 그 기본군]])를 $\mathbb{C} \times \mathbb{C}$의 부분집합
$$
(\mathbb{T} \times \{1\}) \cup (\{1\} \times \mathbb{T})
$$
로 보고, $Y = (D \times \{1\}) \cup (\{1\} \times \mathbb{T})$, $q(z) = (z, 1)$이라 합시다. $q$는 $\mathbb{T}$를 $A$ 안으로 보내고, $|z| < 1$인 $(z, 1)$은 $A$의 점이 아니며, $Y - A$는 이런 점 전체입니다. 따라서 $Y$는 $q$를 따라 $A$에 원판을 붙인 공간입니다.

[[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 (6)의 (ii)에 의해 $\pi_1(A, (1, 1))$은 첫째 원을 도는 $a$와 둘째 원을 도는 $b$로 이루어진 자유 기저를 갖고, $[q \circ e_0] = a$입니다. (4)에 의해 $\pi_1(Y, (1, 1))$은 표시 $\langle a, b \mid a \rangle$를 갖습니다. $a$가 항등원이 되고 $b$에는 조건이 없으므로 이 군은 $\mathbb{Z}$와 동형입니다.

여기서 $j_*$의 핵은 $a$의 거듭제곱 전체보다 큽니다. 둘째 원을 돌고, 첫째 원을 돌고, 둘째 원을 거꾸로 도는 $bab^{-1}$도 $Y$에서 줄어듭니다. $\{a, b\}$가 자유 기저이므로 $bab^{-1}$은 $a$의 거듭제곱이 아닙니다. (3)에서 생성한 부분군이 아니라 정규닫힘을 쓰는 까닭입니다.
:::

:::example[테두리를 한 점으로 모은 원판]
$\mathbb{C} \times \mathbb{R}$에서 $z \in D$를
$$
q(z) = \bigl((1 - |z|)z,\ |z|\bigr)
$$
로 보내고 $Y = q(D)$, $A = \{(0, 1)\}$이라 합시다. $|z| = 1$이면 $q(z) = (0, 1)$이고, $|z| < 1$이면 둘째 성분에서 $|z|$를, 첫째 성분을 $1 - |z|$로 나누어 $z$를 되찾을 수 있습니다. 그래서 $Y$는 $q$를 따라 한 점 $A$에 원판을 붙인 공간이고, 양 끝이 뾰족한 물방울 모양의 곡면입니다. 한 점은 단일연결이므로 (6)에 의해 $Y$는 단일연결입니다.
:::

:::counterexample[안쪽에서 두 번 겹치는 원판]
$Y = D$, $A = \mathbb{T}$이고 $q(z) = z^2$이라 합시다. $q$는 연속이고 $q(\mathbb{T}) = \mathbb{T}$, $q(D^{\circ}) = D^{\circ} = Y - A$이지만, $q(\tfrac{1}{2}) = q(-\tfrac{1}{2})$이므로 (나)의 단사가 성립하지 않습니다. $[q \circ e_0]$은 원을 두 바퀴 도는 $[\eta_2]$이고, $\pi_1(\mathbb{T}, 1)$을 그 정규닫힘으로 나눈 몫은 $\mathbb{Z}_2$와 동형입니다. 그러나 $\pi_1(D, 1)$은 자명군입니다. (나)에서 단사를 빼면 (3)이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$A = \mathbb{T}$, $q \circ e_0 = \eta_6$이면 $\pi_1(Y, q(1))$은 어떤 군인가? 여기에 테두리가 $\eta_4$인 원판을 하나 더 붙이면 어떻게 되는가?]
$\pi_1(\mathbb{T}, 1)$은 $a = [\eta_1]$로 표시 $\langle a \mid \ \rangle$을 갖고 $[\eta_6] = a^6$이므로, (4)에 의해 $\pi_1(Y, q(1))$은 $\langle a \mid a^6 \rangle$을 갖고 $\mathbb{Z}_6$과 동형입니다. $Y$는 하우스도르프 공간이고 경로연결이므로 여기에 다시 원판을 붙일 수 있습니다. 테두리가 $\eta_4$이면 표시는 $\langle a \mid a^6, a^4 \rangle$이 되고, $a^2 = a^6(a^4)^{-1}$이므로 $\langle a \mid a^2 \rangle$과 같은 군입니다. 답은 $\mathbb{Z}_2$와 동형인 군입니다.
:::

:::check[증명에서 $H$의 연속을 보일 때 $q$가 몫사상이라는 것만 쓰지 않고 $D \times [0, 1]$이 콤팩트라는 것을 쓴 까닭은 무엇인가?]
필요한 것은 $q$ 자체가 아니라 $(z, t)$를 $(q(z), t)$로 보내는 함수가 몫사상이라는 것입니다. 몫사상에 시간 $t$를 곱한 것이 다시 몫사상이라는 사실은 여기서 따로 증명해야 합니다. $D \times [0, 1]$이 콤팩트이고 $Y \times [0, 1]$이 하우스도르프이면 이 함수가 닫힌 사상이 되므로, 몫사상이라는 것이 바로 나옵니다.
:::
