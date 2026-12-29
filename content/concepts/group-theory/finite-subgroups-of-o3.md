---
title: O(3)의 유한 부분군의 분류
title_en: Classification of the Finite Subgroups of O(3)
aliases: [공간의 유한한 대칭의 군, 점군의 분류, 섞인 군, 직교군 O(3)의 유한 부분군, finite subgroups of O(3), point groups in three dimensions, rotoreflection]
kind: theorem
field: group-theory
msc: ["20H15", "51F25"]
level: undergrad
summary: "O(3)의 유한한 부분군은 회전군이거나, 회전군에 −I를 더한 것이거나, 회전군과 그 지표 2인 부분군에서 만든 섞인 군이다. 회전군의 지표 2인 부분군을 모두 구하여 켤레를 빼고 무한한 계열 일곱과 낱개 일곱으로 빠짐없이, 겹침 없이 적는다."
requires: [rotation-group, cyclic-and-dihedral-rotation-groups, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-rotation-group, classification-of-finite-rotation-groups, lagrange-theorem, external-direct-product, group-isomorphism, euclidean-group, subgroup, internal-direct-product, index-two-subgroup-is-normal, icosahedral-group-is-a5, plane-isometries-in-matrix-form, finite-isometry-group-fixes-a-point]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Proposition 7.14, p.166; Theorem 7.17 의 증명 뒤의 문단, p.170; 7e. Exercises, Exercise 7.33, p.176"
    checked: original
    note: "출처의 명제는 O₃ 이 SO₃ 과 −SO₃ 의 서로소인 합집합이고 −1 을 가진 부분군이 회전 부분과 Z₂ 의 직곱이라는 것이다. O₃ 의 유한 부분군의 분류는 이 명제를 써서 할 수 있다고 적고 독자의 연습으로 남긴다. Exercise 7.33 도 O₃ 의 부분군을 살펴보라고 한다. 목록과 증명은 여기서 적은 것이다."
  - ref: buchweitz-faber-ingalls-magic-square
    loc: "3 The magic square of rotations and reflections, Theorem 3.4, p.5"
    checked: original
    note: "O(3)의 유한한 부분군 가운데 반사가 생성하는 것의 켤레류가, SO(3)과의 교집합을 취하는 것으로 SO(3)의 유한한 부분군의 켤레류와 하나씩 대응한다는 정리이다. 증명은 문헌에 맡긴다. 이 항목은 반사가 생성하지 않는 부분군까지 다룬다."
  - ref: martelli-geometric-topology
    loc: "12.7.2 Sol geometry, Exercise 12.7.3, p.397"
    checked: original
    note: "(±x, ±y, z)와 (±y, ±x, −z)로 보내는 여덟 사상이 원소가 여덟인 이면체군을 이루고 방향을 지키는 것이 Z₂×Z₂ 라는 연습문제이다. 직교행렬의 군으로 보면 (5)의 목록에서 Mx(Ds₄, Ds₂)와 켤레인 군이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{O}(3)$과 $\operatorname{SO}(3)$은 [[rotation-group|직교군과 회전군]], $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$은 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]], $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$는 [[tetrahedral-rotation-group|정사면체 회전군]], [[octahedral-rotation-group|정팔면체 회전군]], [[icosahedral-rotation-group|정이십면체 회전군]]이다. 표준 회전군과 $K^{\circ}$는 [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 것이고, [[lagrange-theorem|지표]], [[external-direct-product|직곱]], [[group-isomorphism|군의 동형]]의 말을 쓴다. $\operatorname{E}(3)$은 [[euclidean-group|유클리드 군]]이다. $S \subseteq \operatorname{O}(3)$에 대하여 $-S = \{-A : A \in S\}$로 쓴다. 부분군 $H, H' \subseteq \operatorname{O}(3)$이 $\operatorname{O}(3)$에서 **켤레**라는 것은 $QHQ^{-1} = H'$인 $Q \in \operatorname{O}(3)$이 있다는 뜻이다.

**두 가지 만들기.** $K$가 $\operatorname{SO}(3)$의 유한한 [[subgroup|부분군]]일 때
$$
K^{\pm} = K \cup -K
$$
로 두고 **$K$에 $-I$를 더한 군**이라 한다. $L$이 $K$의 지표가 $2$인 부분군일 때
$$
\operatorname{Mx}(K, L) = L \cup -(K - L)
$$
로 두고 $K$와 $L$의 **섞인 군**이라 한다.

다음이 성립한다. $K$는 $\operatorname{SO}(3)$의 유한한 부분군이다.

1. (**군이다**) $K^{\pm}$은 $\operatorname{O}(3)$의 부분군이고 $K^{\pm} \cong K \times \mathbb{Z}_2$이다. $L$이 $K$의 지표가 $2$인 부분군이면 $\operatorname{Mx}(K, L)$은 $\operatorname{O}(3)$의 부분군이고 $\operatorname{Mx}(K, L) \cong K$이다. 이때 $\operatorname{Mx}(K, L)$은 $-I$를 갖지 않고, $\operatorname{SO}(3)$에 포함되지 않는다.
2. (**세 가지뿐이다**) $H$가 $\operatorname{O}(3)$의 유한한 부분군이면 다음 가운데 정확히 하나가 성립한다.
   - (가) $H \subseteq \operatorname{SO}(3)$이다.
   - (나) $\operatorname{SO}(3)$의 유한한 부분군 $K$가 있어 $H = K^{\pm}$이다.
   - (다) $\operatorname{SO}(3)$의 유한한 부분군 $K$와 그 지표가 $2$인 부분군 $L$이 있어 $H = \operatorname{Mx}(K, L)$이다.

   (가)에서 $K = H$로 두면, 세 경우 모두 $K = \{(\det A)A : A \in H\}$이고 (다)에서 $L = H \cap \operatorname{SO}(3)$이다. 이 $K$를 $H$에 **딸린 회전군**이라 한다.
3. (**켤레의 판정**) $\operatorname{O}(3)$의 유한한 두 부분군이 $\operatorname{O}(3)$에서 켤레인 것은 정확히 (2)의 같은 경우에 들고, (가)와 (나)에서는 $QKQ^{-1} = K'$인 $Q \in \operatorname{SO}(3)$이, (다)에서는 $QKQ^{-1} = K'$이고 $QLQ^{-1} = L'$인 $Q \in \operatorname{SO}(3)$이 있을 때이다. 여기서 $K$, $L$과 $K'$, $L'$은 두 군에 (2)로 정해지는 것이다.
4. (**지표가 2인 부분군**) $L$이 $K$의 지표가 $2$인 부분군이면 $(QKQ^{-1}, QLQ^{-1})$이 다음 짝 가운데 하나인 $Q \in \operatorname{SO}(3)$이 있다. 그런 짝은 $(K, L)$에 대하여 하나뿐이고, 표의 짝에서 둘째 군은 첫째 군의 지표가 $2$인 부분군이다.
   - $(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$, $n \ge 1$
   - $(\mathrm{Ds}_n, \mathrm{Cs}_n)$, $n \ge 2$
   - $(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$, $n \ge 2$
   - $(\mathrm{Os}, \mathrm{Ts})$
5. (**분류**) $\operatorname{O}(3)$의 유한한 부분군은 모두 다음 목록의 군 가운데 정확히 하나와 $\operatorname{O}(3)$에서 켤레이다.

   | | 계열 | 낱개 |
   |---|---|---|
   | (가) | $\mathrm{Cs}_n$ ($n \ge 1$), $\mathrm{Ds}_n$ ($n \ge 2$) | $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ |
   | (나) | $\mathrm{Cs}_n^{\pm}$ ($n \ge 1$), $\mathrm{Ds}_n^{\pm}$ ($n \ge 2$) | $\mathrm{Ts}^{\pm}$, $\mathrm{Os}^{\pm}$, $\mathrm{Is}^{\pm}$ |
   | (다) | $\operatorname{Mx}(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$ ($n \ge 1$), $\operatorname{Mx}(\mathrm{Ds}_n, \mathrm{Cs}_n)$ ($n \ge 2$), $\operatorname{Mx}(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$ ($n \ge 2$) | $\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})$ |

   곧 계열이 일곱, 낱개가 일곱이다. $\operatorname{E}(3)$의 유한한 부분군은 모두 이 목록의 군 $H$ 가운데 정확히 하나의 $H^{\circ}$와 $\operatorname{E}(3)$에서 켤레이다.
6. (**목록의 군 읽기**)
   - (i) $\operatorname{Mx}(\mathrm{Cs}_2, \mathrm{Cs}_1) = \{I, \operatorname{diag}(1, 1, -1)\}$은 평면 $x_3 = 0$에 대한 반사가 생성하고, $\mathrm{Cs}_1^{\pm} = \{I, -I\}$이다.
   - (ii) $\operatorname{diag}(1, 1, -1)$이 $\mathrm{Cs}_n^{\pm}$에 드는 것은 정확히 $n$이 짝수일 때이고, $\operatorname{Mx}(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$에 드는 것은 정확히 $n$이 홀수일 때이다.
   - (iii) $n \ge 2$이면 $\operatorname{Mx}(\mathrm{Ds}_n, \mathrm{Cs}_n)$은 $\mathrm{Cs}_n$과, $e_3$을 품는 평면에 대한 반사 $n$개로 이루어진다.
   - (iv) $\{A \in \operatorname{O}(3) : AX_T = X_T\} = \operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})$이다. $\{A \in \operatorname{O}(3) : AX_C = X_C\} = \mathrm{Os}^{\pm}$이고 $\{A \in \operatorname{O}(3) : AX_I = X_I\} = \mathrm{Is}^{\pm}$이다. $X_T$, $X_C$, $X_I$는 각각 정사면체, 정팔면체, 정이십면체 회전군의 점집합이다.
:::

:::english
$\operatorname{O}(3)$ and $\operatorname{SO}(3)$ are the orthogonal and rotation groups, $\mathrm{Cs}_n$ and $\mathrm{Ds}_n$ the cyclic and dihedral rotation groups in space, and $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ the tetrahedral, octahedral and icosahedral rotation groups. Standard rotation groups and $K^{\circ}$ are as in the classification of finite rotation groups, and we use the words index, direct product and isomorphism of groups. $\operatorname{E}(3)$ is the Euclidean group. For $S \subseteq \operatorname{O}(3)$ write $-S = \{-A : A \in S\}$. Subgroups $H, H' \subseteq \operatorname{O}(3)$ are **conjugate** in $\operatorname{O}(3)$ if there is $Q \in \operatorname{O}(3)$ with $QHQ^{-1} = H'$.

**Two constructions.** For a finite subgroup $K$ of $\operatorname{SO}(3)$ put $K^{\pm} = K \cup -K$; it is called **$K$ with $-I$ added**. For a subgroup $L$ of index $2$ in $K$ put $\operatorname{Mx}(K, L) = L \cup -(K - L)$; it is called the **mixed group** of $K$ and $L$.

The following hold. $K$ is a finite subgroup of $\operatorname{SO}(3)$.

1. (**They are groups**) $K^{\pm}$ is a subgroup of $\operatorname{O}(3)$ and $K^{\pm} \cong K \times \mathbb{Z}_2$. If $L$ is a subgroup of index $2$ in $K$, then $\operatorname{Mx}(K, L)$ is a subgroup of $\operatorname{O}(3)$ and $\operatorname{Mx}(K, L) \cong K$. In this case $\operatorname{Mx}(K, L)$ does not contain $-I$ and is not contained in $\operatorname{SO}(3)$.
2. (**Only three kinds**) If $H$ is a finite subgroup of $\operatorname{O}(3)$, exactly one of the following holds.
   - (a) $H \subseteq \operatorname{SO}(3)$.
   - (b) There is a finite subgroup $K$ of $\operatorname{SO}(3)$ with $H = K^{\pm}$.
   - (c) There are a finite subgroup $K$ of $\operatorname{SO}(3)$ and a subgroup $L$ of index $2$ in $K$ with $H = \operatorname{Mx}(K, L)$.

   With $K = H$ in (a), in all three cases $K = \{(\det A)A : A \in H\}$, and in (c) $L = H \cap \operatorname{SO}(3)$. This $K$ is called the rotation group **associated** with $H$.
3. (**Conjugacy**) Two finite subgroups of $\operatorname{O}(3)$ are conjugate in $\operatorname{O}(3)$ if and only if they fall under the same case of (2) and there is $Q \in \operatorname{SO}(3)$ with $QKQ^{-1} = K'$ in cases (a) and (b), and with $QKQ^{-1} = K'$ and $QLQ^{-1} = L'$ in case (c). Here $K$, $L$ and $K'$, $L'$ are those determined by (2) for the two groups.
4. (**Subgroups of index 2**) If $L$ is a subgroup of index $2$ in $K$, there is $Q \in \operatorname{SO}(3)$ such that $(QKQ^{-1}, QLQ^{-1})$ is one of the following pairs. The pair is unique for $(K, L)$, and in each pair the second group is a subgroup of index $2$ in the first: $(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$ with $n \ge 1$; $(\mathrm{Ds}_n, \mathrm{Cs}_n)$ with $n \ge 2$; $(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$ with $n \ge 2$; $(\mathrm{Os}, \mathrm{Ts})$.
5. (**Classification**) Every finite subgroup of $\operatorname{O}(3)$ is conjugate in $\operatorname{O}(3)$ to exactly one group of the following list. (a) $\mathrm{Cs}_n$ ($n \ge 1$), $\mathrm{Ds}_n$ ($n \ge 2$), $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$. (b) $\mathrm{Cs}_n^{\pm}$ ($n \ge 1$), $\mathrm{Ds}_n^{\pm}$ ($n \ge 2$), $\mathrm{Ts}^{\pm}$, $\mathrm{Os}^{\pm}$, $\mathrm{Is}^{\pm}$. (c) $\operatorname{Mx}(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$ ($n \ge 1$), $\operatorname{Mx}(\mathrm{Ds}_n, \mathrm{Cs}_n)$ ($n \ge 2$), $\operatorname{Mx}(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$ ($n \ge 2$), $\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})$. Thus there are seven series and seven single groups. Every finite subgroup of $\operatorname{E}(3)$ is conjugate in $\operatorname{E}(3)$ to $H^{\circ}$ for exactly one group $H$ of this list.
6. (**Reading the list**)
   - (i) $\operatorname{Mx}(\mathrm{Cs}_2, \mathrm{Cs}_1) = \{I, \operatorname{diag}(1, 1, -1)\}$ is generated by the reflection in the plane $x_3 = 0$, and $\mathrm{Cs}_1^{\pm} = \{I, -I\}$.
   - (ii) $\operatorname{diag}(1, 1, -1)$ belongs to $\mathrm{Cs}_n^{\pm}$ if and only if $n$ is even, and to $\operatorname{Mx}(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$ if and only if $n$ is odd.
   - (iii) For $n \ge 2$ the group $\operatorname{Mx}(\mathrm{Ds}_n, \mathrm{Cs}_n)$ consists of $\mathrm{Cs}_n$ and $n$ reflections in planes containing $e_3$.
   - (iv) $\{A \in \operatorname{O}(3) : AX_T = X_T\} = \operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})$, $\{A \in \operatorname{O}(3) : AX_C = X_C\} = \mathrm{Os}^{\pm}$ and $\{A \in \operatorname{O}(3) : AX_I = X_I\} = \mathrm{Is}^{\pm}$. Here $X_T$, $X_C$, $X_I$ are the point sets of the tetrahedral, octahedral and icosahedral rotation groups.
:::

## 직관

공간의 직교행렬은 회전이거나 회전에 $-1$을 곱한 것입니다. 그러니 부분군 $H$의 원소마다 부호를 떼고 회전만 남길 수 있습니다. 부호를 떼면 회전군 $K$가 남고, 이것은 앞에서 모두 분류했습니다. 남은 물음은 $K$의 원소에 부호를 어떻게 붙였느냐입니다.

붙이는 방법은 세 가지뿐입니다. 아무 데도 붙이지 않거나, 모든 원소를 두 부호로 다 쓰거나, 원소마다 부호를 하나씩 정하는 것입니다. 셋째 경우에 부호는 곱을 지켜야 하므로, $+$가 붙은 원소들이 절반짜리 부분군 $L$이 됩니다. 그래서 문제는 회전군의 지표 $2$인 부분군을 찾는 것으로 줄어듭니다.

정사면체를 보면 셋째 경우가 어떻게 생기는지 알 수 있습니다. 정육면체의 회전 $24$개 가운데 절반은 안에 든 정사면체를 지키고, 나머지 절반은 반대쪽 정사면체로 보냅니다. 뒤의 것에 $-1$을 곱하면 다시 제자리로 옵니다. 이렇게 회전 $12$개와 $-1$을 곱한 회전 $12$개가 섞여서 정사면체의 대칭 $24$개가 됩니다.

## 증명

:::idea
$r(A) = (\det A)A$는 $\operatorname{O}(3)$에서 $\operatorname{SO}(3)$으로의 준동형이고 핵은 $\{I, -I\}$이다. $H$가 $-I$를 갖지 않으면 $r$는 $H$에서 단사이다. 지표가 $2$인 부분군은 모든 제곱을 품는다는 것으로 $L$을 찾는다.
:::

:::hint[(4)의 이면체군]
$m = 2n$이면 $L$과 $\mathrm{Cs}_m$의 교집합은 무엇인가? $L$이 $\operatorname{Rot}(a_k, \pi)$를 하나 품으면 어떤 것을 더 품는가?
:::

:::hint[(4)의 Ts 와 Is]
홀수 위수의 원소는 자기의 거듭제곱의 제곱이다. 위수가 홀수인 원소의 개수를 세어 보라.
:::

:::proof
크기가 $3$이므로 $\det(-A) = -\det A$이다. $r(A) = (\det A)A$라 하면 $r(A) \in \operatorname{SO}(3)$이고 $r(AB) = r(A)r(B)$이다. $r$의 핵은 $\{I, -I\}$이다.

**1의 증명.** $-I$는 모든 행렬과 교환하므로 $K^{\pm} = K\{I, -I\}$는 부분군이다. $\det(-I) = -1$이므로 $K \cap \{I, -I\} = \{I\}$이고 $K^{\pm}$은 $K$와 $\{I, -I\}$의 [[internal-direct-product|내부 직곱]]이다. 따라서 $K^{\pm} \cong K \times \mathbb{Z}_2$이다.

$L$이 $K$의 지표가 $2$인 부분군이라 하자. $L$은 정규부분군이고 $K/L$의 원소는 둘이므로([[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (1), (3)), $L$에서 $1$, $K - L$에서 $-1$인 함수 $\chi : K \to \{1, -1\}$은 준동형이다. $A$를 $\chi(A)A$로 보내는 함수는 $K$에서 $\operatorname{O}(3)$으로의 준동형이고, $r(\chi(A)A) = A$이므로 단사이다. 그 상이 $\operatorname{Mx}(K, L)$이므로 부분군이고 $K$와 동형이다. $-I = \chi(A)A$이면 $r$를 취하여 $A = I$인데 $\chi(I)I = I$이므로 모순이다. $K - L \ne \emptyset$이므로 행렬식이 $-1$인 원소가 있다.

**2의 증명.** $K = r(H)$, $L = H \cap \operatorname{SO}(3)$라 하자. $K$는 $\operatorname{SO}(3)$의 유한한 부분군이고 $L = r(L) \subseteq K$이다. $H \subseteq \operatorname{SO}(3)$이면 (가)이고 $K = H$이다. $H$가 행렬식이 $-1$인 원소를 가진다고 하자.

$-I \in H$이면 $A \in H$일 때 $-A \in H$이므로 $K \subseteq H$이고 $-K \subseteq H$이다. $H$의 원소는 $r(A)$이거나 $-r(A)$이므로 $H = K^{\pm}$이다. 거꾸로 $H = K_1^{\pm}$이면 $r(H) = K_1$이므로 $K$는 $H$로 정해진다.

$-I \notin H$라 하자. $r$는 $H$에서 단사이다. $\det$의 $H$에서의 핵이 $L$이고 $\det$의 값이 둘이므로 $L$은 $H$의 지표가 $2$인 부분군이고, $r$로 옮기면 $L$은 $K$의 지표가 $2$인 부분군이다. $A \in H - L$이면 $\det A = -1$이고 $A = -r(A)$이며, $r$가 단사이고 $r(L) = L$이므로 $r(A) \in K - L$이다. 따라서 $H \subseteq L \cup -(K - L) = \operatorname{Mx}(K, L)$이고, 원소의 개수가 $|K|$로 같으므로 $H = \operatorname{Mx}(K, L)$이다. 거꾸로 $H = \operatorname{Mx}(K_1, L_1)$이면 $r(H) = K_1$, $H \cap \operatorname{SO}(3) = L_1$이므로 $K$와 $L$은 $H$로 정해진다.

(가)는 행렬식이 $-1$인 원소가 없는 것이고, (나)와 (다)는 그런 원소가 있으면서 $-I$를 갖는 것과 갖지 않는 것이므로 정확히 하나가 성립한다.

**3의 증명.** $Q \in \operatorname{O}(3)$이면 $\det(QAQ^{-1}) = \det A$이고 $r(QAQ^{-1}) = Qr(A)Q^{-1}$이다. 따라서 $H' = QHQ^{-1}$이면 두 군은 같은 경우에 들고 $K' = QKQ^{-1}$, $L' = QLQ^{-1}$이다. $\det Q = -1$이면 $Q$를 $-Q \in \operatorname{SO}(3)$으로 바꾸어도 켤레는 같다. 거꾸로 $K' = QKQ^{-1}$, (다)에서는 $L' = QLQ^{-1}$이기도 하면 $Q(-A)Q^{-1} = -QAQ^{-1}$이므로 $H' = QHQ^{-1}$이다.

**4의 증명.** 유한 회전군의 분류의 (1)에 의해 $K$가 표준 회전군이라 해도 된다. $K/L$의 원소가 둘이므로 모든 $g \in K$에서 $g^2 \in L$이다. 특히 $g$의 위수가 홀수 $2l + 1$이면 $g = (g^{l+1})^2 \in L$이다. 곧 $L$은 $K$의 위수가 홀수인 원소를 모두 갖는다.

*$\mathrm{Ts}$와 $\mathrm{Is}$.* $\mathrm{Ts}$에는 위수가 $3$인 원소가 $8$개 있다(정사면체 회전군의 (3)). 여기에 $I$를 더하면 $|L| \ge 9 > 6$이므로 그런 $L$은 없다. $\mathrm{Is}$에는 위수가 $3$이거나 $5$인 원소가 $44$개 있으므로([[icosahedral-group-is-a5|정이십면체 회전군과 A₅]]의 (2)) $|L| \ge 45 > 30$이 되어 역시 없다.

*$\mathrm{Os}$.* $\mathrm{Ts}$는 지표가 $2$인 부분군이다(정팔면체 회전군의 (3)). $L$이 지표가 $2$인 부분군이면 $L$은 $\mathrm{Ts}$의 위수가 $3$인 원소 $8$개와 $I$를 갖는다. 따라서 $|L \cap \mathrm{Ts}| \ge 9$이고 이 수는 $12$를 나누므로 $L \cap \mathrm{Ts} = \mathrm{Ts}$이다. $|L| = 12$이므로 $L = \mathrm{Ts}$이다.

*$\mathrm{Cs}_m$.* $|L| = m/2$이므로 $m = 2n$이다. $c = \operatorname{Rot}(e_3, 2\pi/m)$이 생성원이고 $c^2 = \operatorname{Rot}(e_3, 2\pi/n) \in L$이므로 $\mathrm{Cs}_n \subseteq L$이며, 원소의 개수가 같아 $L = \mathrm{Cs}_n$이다. 거꾸로 $\mathrm{Cs}_n$은 $\mathrm{Cs}_{2n}$의 지표가 $2$인 부분군이다.

*$\mathrm{Ds}_m$, $m \ge 2$.* $\mathrm{Cs}_m$은 지표가 $2$인 부분군이다. $L \ne \mathrm{Cs}_m$이라 하자. $|L| = m = |\mathrm{Cs}_m|$이므로 $L$은 $\mathrm{Cs}_m$을 포함하지 않는다. $L$의 $\chi$를 $\mathrm{Cs}_m$으로 제한하면 자명하지 않으므로 $L \cap \mathrm{Cs}_m$은 $\mathrm{Cs}_m$의 지표가 $2$인 부분군이고, 앞의 경우에 의해 $m = 2n$이고 $L \cap \mathrm{Cs}_m = \mathrm{Cs}_n$이다. $|L| = 2n$이므로 $L$은 $\operatorname{Rot}(a_k, \pi)$ 꼴의 원소를 정확히 $n$개 갖는다. 여기서 $a_k = (\cos\tfrac{\pi k}{m}, \sin\tfrac{\pi k}{m}, 0)$이다. 모든 정수 $j$, $k$에서
$$
\begin{aligned}
&\operatorname{Rot}(e_3, 2\pi j/m)\operatorname{Rot}(a_k, \pi) \\
&\quad = \operatorname{Rot}(a_{k+j}, \pi)
\end{aligned}
$$
이다. 공간의 순환 회전군과 이면체 회전군의 (1)에 의해 이것은 $\operatorname{Rt}(\theta)\operatorname{Rf}(\varphi) = \operatorname{Rf}(\varphi + \theta)$([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]])를 $\theta = 2\pi j/m$, $\varphi = 2\pi k/m$에서 세운 것이다. $L$이 $\operatorname{Rot}(a_k, \pi)$를 품으면 $c^2 \in L$을 거듭 곱하여 $l \equiv k \pmod 2$인 모든 $\operatorname{Rot}(a_l, \pi)$를 품는다. $a_{l+m} = -a_l$이고 $m$이 짝수이므로 $\operatorname{Rot}(a_l, \pi)$는 $l$을 $m$으로 나눈 나머지로 정해지고, 홀짝마다 서로 다른 것이 $n$개이다. 따라서 $L$은
$$
\begin{aligned}
L_0 &= \mathrm{Cs}_n \cup \{\operatorname{Rot}(a_l, \pi) : l\text{은 짝수}\}, \\
L_1 &= \mathrm{Cs}_n \cup \{\operatorname{Rot}(a_l, \pi) : l\text{은 홀수}\}
\end{aligned}
$$
가운데 하나이다. $R = \operatorname{Rot}(e_3, \pi/m)$이라 하면 공간의 순환 회전군과 이면체 회전군의 (6)에 의해 $R\,\mathrm{Ds}_mR^{-1} = \mathrm{Ds}_m$이고 $RL_0R^{-1} = L_1$이므로, 짝 $(\mathrm{Ds}_m, L_1)$은 $(\mathrm{Ds}_m, L_0)$으로 옮겨진다.

$n \ge 2$이면 $l = 2i$일 때 $a_{2i} = (\cos\tfrac{\pi i}{n}, \sin\tfrac{\pi i}{n}, 0)$이므로 $L_0 = \mathrm{Ds}_n$이고, 이것은 $\mathrm{Ds}_{2n}$의 지표가 $2$인 부분군이다. $n = 1$이면 $m = 2$이고 $L_0 = \{I, \operatorname{Rot}(e_1, \pi)\}$이다. 정사면체 회전군의 $P$는 $Pe_1 = e_2$, $Pe_2 = e_3$, $Pe_3 = e_1$이므로 $\mathrm{Ds}_2 = \{I, \operatorname{Rot}(e_1, \pi), \operatorname{Rot}(e_2, \pi), \operatorname{Rot}(e_3, \pi)\}$를 켤레로 지키고, $P^2L_0P^{-2} = \{I, \operatorname{Rot}(e_3, \pi)\} = \mathrm{Cs}_2$이다. 따라서 $(\mathrm{Ds}_2, L_0)$은 $(\mathrm{Ds}_2, \mathrm{Cs}_2)$로 옮겨진다.

*하나뿐이다.* 표의 두 짝이 $\operatorname{SO}(3)$의 원소로 함께 켤레라 하자. 유한 회전군의 분류의 (2)에 의해 첫째 군이 같고 둘째 군도 같다. 표의 짝은 두 군으로 정해지므로 두 짝은 같다. $\mathrm{Ds}_{2n}$이 첫째 군인 두 짝 $(\mathrm{Ds}_{2n}, \mathrm{Cs}_{2n})$과 $(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$($n \ge 2$)은 둘째 군이 동형이 아니어서 갈라진다.

**5의 증명.** $H$가 $\operatorname{O}(3)$의 유한한 부분군이라 하자. (2)의 (가)나 (나)이면 유한 회전군의 분류의 (1)과 (3)에 의해 $H$는 표준 회전군 $K_0$이나 $K_0^{\pm}$과 켤레이고, (다)이면 (4)와 (3)에 의해 표의 짝의 섞인 군과 켤레이다. 목록의 서로 다른 두 군은 켤레가 아니다. 경우가 다르면 (3)에 의해 그렇고, 같은 경우이면 유한 회전군의 분류의 (2)와 (4)의 유일성에 의해 그렇다.

$\operatorname{E}(3)$의 유한한 부분군은 [[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (3), (4)에 의해 $\operatorname{O}(3)$의 유한한 부분군 $H_1$의 $H_1^{\circ}$와 켤레이고, $(Q, 0)H_1^{\circ}(Q, 0)^{-1} = (QH_1Q^{-1})^{\circ}$이므로 목록의 $H^{\circ}$와 켤레이다. $f \in \operatorname{E}(3)$이 $fH^{\circ}f^{-1} = H'^{\circ}$를 만족하면 $Q = \operatorname{lin}(f)$에 대하여 $QHQ^{-1} = H'$이므로 $H$는 하나뿐이다.

**6의 증명.** 단위벡터 $u$에 수직이고 $0$을 지나는 평면에 대한 반사는 $u$를 $-u$로 보내고 $u$와 수직인 벡터를 고정하므로 $-\operatorname{Rot}(u, \pi)$이다. 특히 $\operatorname{diag}(1, 1, -1) = -\operatorname{Rot}(e_3, \pi)$이다.

(i) $\mathrm{Cs}_2 - \mathrm{Cs}_1 = \{\operatorname{Rot}(e_3, \pi)\}$이다. (ii) $\operatorname{Rot}(e_3, \pi) \in \mathrm{Cs}_n$인 것은 정확히 $n$이 짝수일 때이다. $\operatorname{Rot}(e_3, \pi)$는 늘 $\mathrm{Cs}_{2n}$에 들므로 $\mathrm{Cs}_{2n} - \mathrm{Cs}_n$에 드는 것은 정확히 $n$이 홀수일 때이다. (iii) $\mathrm{Ds}_n - \mathrm{Cs}_n$의 원소는 $\operatorname{Rot}(a_k, \pi)$의 $n$개이고, $-\operatorname{Rot}(a_k, \pi)$는 $a_k$에 수직인 평면에 대한 반사이다. $\langle a_k, e_3 \rangle = 0$이므로 그 평면은 $e_3$을 품는다.

(iv) $H = \{A \in \operatorname{O}(3) : AX_T = X_T\}$는 원소가 $24$개이고 $H \cap \operatorname{SO}(3) = \mathrm{Ts}$이다(정사면체 회전군의 (2), (3)). $g \in \mathrm{Os} - \mathrm{Ts}$이면 $gX_T = -X_T$이므로(정팔면체 회전군의 (3)) $-g \in H$이다. 따라서 $\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts}) \subseteq H$이고 원소의 개수가 $24$로 같다. $-X_C = X_C$, $-X_I = X_I$이므로 나머지 두 군은 $-I$를 갖고, 그 가운데 행렬식이 $1$인 원소는 $\mathrm{Os}$와 $\mathrm{Is}$이다. (2)의 증명에 의해 $\mathrm{Os}^{\pm}$, $\mathrm{Is}^{\pm}$이다.
:::

## 예시와 반례

:::example[원소가 둘인 군]
$\operatorname{O}(3)$의 부분군 가운데 원소가 둘인 것은 켤레를 빼면 셋입니다. $\mathrm{Cs}_2$는 180도 회전, $\operatorname{Mx}(\mathrm{Cs}_2, \mathrm{Cs}_1)$은 거울, $\mathrm{Cs}_1^{\pm}$은 점대칭이 생성합니다. 셋은 모두 $\mathbb{Z}_2$와 동형이지만 공간에서 하는 일은 다릅니다. 고정하는 점이 차례로 직선, 평면, 한 점입니다.
:::

:::example[돌면서 뒤집는 군]
$\operatorname{Mx}(\mathrm{Cs}_4, \mathrm{Cs}_2)$는 $-\operatorname{Rot}(e_3, \tfrac{\pi}{2})$가 생성하는 원소가 넷인 순환군입니다. 정사면체 $\operatorname{conv} X_T$는 이 원소를 대칭으로 갖습니다. 축 둘레로 90도 돌리면 반대쪽 정사면체가 되고, 거기에 $-1$을 곱하면 제자리로 옵니다. 90도 회전도 점대칭도 따로는 정사면체의 대칭이 아닙니다.
:::

:::example[정각뿔과 정각기둥]
정$n$각뿔의 대칭의 군은 $e_3$ 축의 회전과 $e_3$을 품는 거울 $n$개로 이루어진 $\operatorname{Mx}(\mathrm{Ds}_n, \mathrm{Cs}_n)$의 켤레입니다($n \ge 4$). 정$n$각기둥은 거기에 수평 거울이 더해지고, $n$이 짝수이면 $\mathrm{Ds}_n^{\pm}$, 홀수이면 $\operatorname{Mx}(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$의 켤레입니다(높이가 특별하여 정육면체가 되는 경우를 빼고). 홀수각기둥은 중심에 대하여 뒤집으면 자기 자신이 되지 않기 때문입니다.
:::

:::counterexample[동형이면 켤레라는 말은 거짓]
$\operatorname{SO}(3)$의 유한한 부분군은 동형이면 켤레이지만, $\operatorname{O}(3)$에서는 그렇지 않습니다. $\mathrm{Os} \cong S_4$와 $\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts}) \cong S_4$는 동형이지만, 앞의 것은 회전만으로 이루어져 있고 뒤의 것은 그렇지 않으므로 켤레가 아닙니다.
:::

:::counterexample[$n = 1$일 때의 이면체 계열]
$\operatorname{Mx}(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$에 $n = 1$을 넣어 $\mathrm{Ds}_2$의 부분군 $\{I, \operatorname{Rot}(e_1, \pi)\}$로 만든 군을 새 줄로 세면 겹칩니다. $\mathrm{Ds}_2$의 세 반바퀴 회전은 회전으로 서로 옮길 수 있어서 $\operatorname{Mx}(\mathrm{Ds}_2, \mathrm{Cs}_2)$와 켤레입니다. 그래서 목록에서 $n \ge 2$로 제한합니다.
:::

## 확인 질문

:::check[$\operatorname{Mx}(\mathrm{Cs}_6, \mathrm{Cs}_3)$은 어떤 군인가?]
$\mathrm{Cs}_3$에 수평 거울 $\operatorname{diag}(1, 1, -1)$을 더한 군입니다. $n = 3$이 홀수이므로 (6)의 (ii)에 의해 수평 거울이 들어 있고, 원소가 $6$개이므로 $\mathrm{Cs}_3$과 그것에 수평 거울을 곱한 것이 전부입니다. 군으로는 $\mathbb{Z}_6$과 동형입니다.
:::

:::check[원소의 개수가 $8$인 $\operatorname{O}(3)$의 부분군은 켤레를 빼고 몇 가지인가?]
일곱입니다. (가) $\mathrm{Cs}_8$, $\mathrm{Ds}_4$, (나) $\mathrm{Cs}_4^{\pm}$, $\mathrm{Ds}_2^{\pm}$, (다) $\operatorname{Mx}(\mathrm{Cs}_8, \mathrm{Cs}_4)$, $\operatorname{Mx}(\mathrm{Ds}_4, \mathrm{Cs}_4)$, $\operatorname{Mx}(\mathrm{Ds}_4, \mathrm{Ds}_2)$입니다.
:::
