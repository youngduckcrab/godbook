---
title: 리 대수의 준동형 정리와 동형 정리
title_en: Homomorphism and Isomorphism Theorems for Lie Algebras
aliases: [리 대수의 제1 동형 정리, 리 대수의 제2 동형 정리, 리 대수의 제3 동형 정리, 리 대수의 대응 정리, isomorphism theorems for Lie algebras, correspondence theorem for Lie algebras, first isomorphism theorem for Lie algebras]
kind: theorem
field: lie-groups
msc: ["17B05"]
level: undergrad
summary: 리 대수 준동형 φ 가 몫 리 대수를 거친다는 것과 L/Ker φ ≅ Ran φ, (M + I)/I ≅ M/(M ∩ I), (L/I)/(J/I) ≅ L/J, I 를 포함하는 부분 리 대수와 아이디얼이 L/I 의 것과 하나씩 짝을 이룬다는 것, 준동형이 부분공간의 괄호와 중심을 옮기는 방법, L/Z(L) 이 딸림 표현의 상과 동형이라는 것을 보인다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, submodule, module-homomorphism, first-isomorphism-theorem-for-modules, second-and-third-isomorphism-theorems-for-modules, correspondence-theorem-for-modules, trace-over-a-field, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.1 Ideals and commutant 의 첫 문단, p.76–77; 16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.1 의 Proposition 16.1 의 증명, Theorem 16.6 의 증명, p.82; 17절의 Proposition 17.9 앞의 문단, p.88–89"
    checked: original
    note: "출처 15.1 의 첫 문단은 (2)를 진술하고 확인을 독자에게 맡긴다. Proposition 16.1 의 증명은 두 아이디얼 I, J 에서 (I + J)/I 와 J/(I ∩ J) 가 같다는 것을 까닭 없이 쓴다. (3)은 그것을 부분 리 대수 M 과 아이디얼 I 에서 진술한 것이다. Theorem 16.6 의 증명은 몫의 아이디얼의 역상이 아이디얼이라는 것((4)의 일부)을 쓴다. Proposition 17.9 앞의 문단은 중심이 0 인 리 대수에서 딸림 표현이 단사라는 것((6)의 따름)을 쓴다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.1 Non-associative algebras 의 보기 목록, p.2; 1.2 Matrix Lie algebras and derivations, Example 1.2.2, p.9; 1.3 Solvable and semisimple Lie algebras, Corollary 1.3.6 의 증명, p.17–18, Remark 1.3.8, p.18, Lemma 1.3.5 의 (a)의 증명, p.17; Exercise 1.3.3 의 힌트, p.16; 1.5 Lie's Theorem, Example 1.5.3, p.30"
    checked: original
    note: "출처 1.1 의 목록은 임의의 대수에서 핵이 아이디얼이고 상이 부분대수라는 것과 (2)를 적는다. Corollary 1.3.6 의 증명은 J 에서 (I + J)/I 로의 사상이 전사라는 것과, 몫의 아이디얼 J 의 역상을 핵으로 나눈 것이 J 와 동형이라는 것을 쓴다. Lemma 1.3.5 의 (a)의 증명이 (5)의 (i)의 계산을 두 부분공간이 같은 경우에 한다. Exercise 1.3.3 의 힌트에 (5)의 (iv)의 등식이 동형사상에 대하여 있다. Remark 1.3.8 은 중심이 {0} 이면 딸림 표현이 단사라는 것, 곧 (6)의 따름을 반단순 리 대수에서 적는다. 예 '대각합이 주는 동형' 의 대각합과 그 핵 sl_n 은 Example 1.2.2 에 있고, 예 '스칼라행렬을 더해도 달라지지 않는 몫' 의 분해는 Example 1.5.3 이 gl(V) 에서 적는 것과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $L$, $L'$이 $F$ 위의 [[lie-algebra|리 대수]]라 하자. 부분 리 대수, 리 대수의 아이디얼, 리 대수 준동형, 동형사상, 리 대수로서 동형, 가환, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이고, 이 항목에서 $\cong$은 리 대수로서 동형이라는 뜻이다. 부분 리 대수는 제한한 괄호로 리 대수로 본다. 몫 리 대수 $L/I$와 표준 준동형 $\pi_I$는 [[quotient-lie-algebra|몫 리 대수]]의 것이고, 부분공간의 괄호 $[U, W]$와 중심 $Z(L)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이다. $\varphi : L \to L'$은 리 대수 준동형이다. $\varphi$의 핵과 상을 $\operatorname{Ker} \varphi$, $\operatorname{Ran} \varphi$로 쓰고, $U \subseteq L$이면 $\varphi(U) = \{\varphi(x) : x \in U\}$, $T \subseteq L'$이면 $\varphi^{-1}(T) = \{x \in L : \varphi(x) \in T\}$로 쓴다.

1. (몫을 거치는 준동형) $I$가 $L$의 아이디얼이고 $I \subseteq \operatorname{Ker} \varphi$라 하자. 함수 $\psi : L/I \to L'$으로서 모든 $x \in L$에서 $\psi(x + I) = \varphi(x)$인 것이 정확히 하나 있고, $\psi$는 리 대수 준동형이다. $\operatorname{Ran} \psi = \operatorname{Ran} \varphi$이고 $\operatorname{Ker} \psi = \pi_I(\operatorname{Ker} \varphi)$이며, $\psi$가 단사인 것은 정확히 $I = \operatorname{Ker} \varphi$일 때이다.
2. (제1 동형 정리) 모든 $x \in L$에서 $\eta(x + \operatorname{Ker} \varphi) = \varphi(x)$인 함수 $\eta : L/\operatorname{Ker} \varphi \to \operatorname{Ran} \varphi$가 정확히 하나 있고, $\eta$는 리 대수의 동형사상이다. 따라서
   $$
   L/\operatorname{Ker} \varphi \cong \operatorname{Ran} \varphi
   $$
   이다. 특히 $\varphi$가 전사이면 $L/\operatorname{Ker} \varphi \cong L'$이다.
3. (제2 동형 정리) $M$이 $L$의 부분 리 대수이고 $I$가 $L$의 아이디얼이라 하자. $I$는 리 대수 $M + I$의 아이디얼이고 $M \cap I$는 리 대수 $M$의 아이디얼이다. 모든 $x \in M$에서 $\sigma(x + (M \cap I)) = x + I$인 함수 $\sigma : M/(M \cap I) \to (M + I)/I$가 정확히 하나 있고, $\sigma$는 리 대수의 동형사상이다. 따라서
   $$
   M/(M \cap I) \cong (M + I)/I
   $$
   이다. 또 $(M + I)/I = \pi_I(M)$이다.
4. (대응 정리와 제3 동형 정리) $I$가 $L$의 아이디얼이라 하자.
   - (i) $L$의 부분공간 $P$로서 $I \subseteq P$인 것을 $\pi_I(P)$로 보내는 것은, $I$를 포함하는 $L$의 부분공간 전체에서 $L/I$의 부분공간 전체로의 전단사함수이고, 그 역함수는 $T$를 $\pi_I^{-1}(T)$로 보낸다. $I \subseteq P$이고 $I \subseteq P'$이면, $P \subseteq P'$인 것은 정확히 $\pi_I(P) \subseteq \pi_I(P')$일 때이다.
   - (ii) $P$가 $I$를 포함하는 부분공간일 때, $P$가 $L$의 부분 리 대수인 것은 정확히 $\pi_I(P)$가 $L/I$의 부분 리 대수일 때이고, $P$가 $L$의 아이디얼인 것은 정확히 $\pi_I(P)$가 $L/I$의 아이디얼일 때이다. $P$가 부분 리 대수이면 $\pi_I(P)$는 몫 리 대수 $P/I$와 같은 리 대수이다.
   - (iii) $J$가 $I$를 포함하는 $L$의 아이디얼이면, 모든 $x \in L$에서 $\tau\bigl((x + I) + J/I\bigr) = x + J$인 함수 $\tau : (L/I)/(J/I) \to L/J$가 정확히 하나 있고, $\tau$는 리 대수의 동형사상이다. 따라서
     $$
     (L/I)/(J/I) \cong L/J
     $$
     이다.
5. (준동형으로 옮기기)
   - (i) $U$, $W$가 $L$의 부분공간이면 $\varphi([U, W]) = [\varphi(U), \varphi(W)]$이다. $U$가 $L$의 부분 리 대수이면 $\varphi(U)$는 $L'$의 부분 리 대수이다.
   - (ii) $T$가 $L'$의 부분 리 대수(아이디얼)이면 $\varphi^{-1}(T)$는 $L$의 부분 리 대수(아이디얼)이다.
   - (iii) $\varphi$가 전사라 하자. $I$가 $L$의 아이디얼이면 $\varphi(I)$는 $L'$의 아이디얼이고, $\varphi(Z(L)) \subseteq Z(L')$이며, $\varphi([L, L]) = [L', L']$이다. $L$이 가환이면 $L'$도 가환이다.
   - (iv) 모든 $x \in L$에서 $\varphi \circ \operatorname{ad}(x) = \operatorname{ad}(\varphi(x)) \circ \varphi$이다. 왼쪽의 $\operatorname{ad}$는 $L$의 것, 오른쪽의 것은 $L'$의 것이다.
   - (v) $\varphi$가 동형사상이라 하자. $L$의 부분공간 $U$가 $L$의 부분 리 대수(아이디얼)인 것은 정확히 $\varphi(U)$가 $L'$의 부분 리 대수(아이디얼)일 때이다. $\varphi(Z(L)) = Z(L')$이고, $L$이 가환인 것은 정확히 $L'$이 가환일 때이다. $I$가 $L$의 아이디얼이면 $L/I \cong L'/\varphi(I)$이다.
6. (딸림 표현의 상) $\operatorname{Ran} \operatorname{ad}$는 리 대수 $L(L, L)$의 부분 리 대수이고
   $$
   L/Z(L) \cong \operatorname{Ran} \operatorname{ad}
   $$
   이다. $Z(L) = \{0_L\}$인 것은 정확히 $\operatorname{ad} : L \to L(L, L)$이 단사일 때이고, 이때 $L \cong \operatorname{Ran} \operatorname{ad}$이다.
:::

:::english
Let $F$ be a field and let $L$, $L'$ be Lie algebras over $F$. Lie subalgebras, ideals of a Lie algebra, Lie algebra homomorphisms, isomorphisms, isomorphic as Lie algebras, abelian and the adjoint representation $\operatorname{ad}$ are those of that entry, and in this entry $\cong$ means isomorphic as Lie algebras. A Lie subalgebra is regarded as a Lie algebra with the restricted bracket. The quotient Lie algebra $L/I$ and the canonical homomorphism $\pi_I$ are those of the entry on quotient Lie algebras, and the bracket $[U, W]$ of subspaces and the center $Z(L)$ are those of the entry on operations on ideals, centralizers and normalizers. $\varphi : L \to L'$ is a Lie algebra homomorphism. We write $\operatorname{Ker} \varphi$, $\operatorname{Ran} \varphi$ for its kernel and range, $\varphi(U) = \{\varphi(x) : x \in U\}$ for $U \subseteq L$, and $\varphi^{-1}(T) = \{x \in L : \varphi(x) \in T\}$ for $T \subseteq L'$.

1. (Homomorphisms through a quotient) Let $I$ be an ideal of $L$ with $I \subseteq \operatorname{Ker} \varphi$. There is exactly one function $\psi : L/I \to L'$ with $\psi(x + I) = \varphi(x)$ for every $x \in L$, and $\psi$ is a Lie algebra homomorphism. We have $\operatorname{Ran} \psi = \operatorname{Ran} \varphi$ and $\operatorname{Ker} \psi = \pi_I(\operatorname{Ker} \varphi)$, and $\psi$ is injective exactly when $I = \operatorname{Ker} \varphi$.
2. (First isomorphism theorem) There is exactly one function $\eta : L/\operatorname{Ker} \varphi \to \operatorname{Ran} \varphi$ with $\eta(x + \operatorname{Ker} \varphi) = \varphi(x)$ for every $x \in L$, and $\eta$ is an isomorphism of Lie algebras. Hence
   $$
   L/\operatorname{Ker} \varphi \cong \operatorname{Ran} \varphi.
   $$
   In particular, if $\varphi$ is surjective then $L/\operatorname{Ker} \varphi \cong L'$.
3. (Second isomorphism theorem) Let $M$ be a Lie subalgebra of $L$ and let $I$ be an ideal of $L$. $I$ is an ideal of the Lie algebra $M + I$ and $M \cap I$ is an ideal of the Lie algebra $M$. There is exactly one function $\sigma : M/(M \cap I) \to (M + I)/I$ with $\sigma(x + (M \cap I)) = x + I$ for every $x \in M$, and $\sigma$ is an isomorphism of Lie algebras. Hence
   $$
   M/(M \cap I) \cong (M + I)/I.
   $$
   Also $(M + I)/I = \pi_I(M)$.
4. (Correspondence theorem and third isomorphism theorem) Let $I$ be an ideal of $L$.
   - (i) Sending a subspace $P$ of $L$ with $I \subseteq P$ to $\pi_I(P)$ is a bijection from the set of all subspaces of $L$ containing $I$ to the set of all subspaces of $L/I$, and its inverse sends $T$ to $\pi_I^{-1}(T)$. If $I \subseteq P$ and $I \subseteq P'$, then $P \subseteq P'$ exactly when $\pi_I(P) \subseteq \pi_I(P')$.
   - (ii) For a subspace $P$ containing $I$, $P$ is a Lie subalgebra of $L$ exactly when $\pi_I(P)$ is a Lie subalgebra of $L/I$, and $P$ is an ideal of $L$ exactly when $\pi_I(P)$ is an ideal of $L/I$. If $P$ is a Lie subalgebra, then $\pi_I(P)$ is the same Lie algebra as the quotient Lie algebra $P/I$.
   - (iii) If $J$ is an ideal of $L$ containing $I$, there is exactly one function $\tau : (L/I)/(J/I) \to L/J$ with $\tau\bigl((x + I) + J/I\bigr) = x + J$ for every $x \in L$, and $\tau$ is an isomorphism of Lie algebras. Hence
     $$
     (L/I)/(J/I) \cong L/J.
     $$
5. (Transport by homomorphisms)
   - (i) If $U$, $W$ are subspaces of $L$, then $\varphi([U, W]) = [\varphi(U), \varphi(W)]$. If $U$ is a Lie subalgebra of $L$, then $\varphi(U)$ is a Lie subalgebra of $L'$.
   - (ii) If $T$ is a Lie subalgebra (an ideal) of $L'$, then $\varphi^{-1}(T)$ is a Lie subalgebra (an ideal) of $L$.
   - (iii) Suppose $\varphi$ is surjective. If $I$ is an ideal of $L$ then $\varphi(I)$ is an ideal of $L'$; moreover $\varphi(Z(L)) \subseteq Z(L')$ and $\varphi([L, L]) = [L', L']$. If $L$ is abelian, so is $L'$.
   - (iv) For every $x \in L$, $\varphi \circ \operatorname{ad}(x) = \operatorname{ad}(\varphi(x)) \circ \varphi$. The $\operatorname{ad}$ on the left is that of $L$ and the one on the right is that of $L'$.
   - (v) Suppose $\varphi$ is an isomorphism. A subspace $U$ of $L$ is a Lie subalgebra (an ideal) of $L$ exactly when $\varphi(U)$ is a Lie subalgebra (an ideal) of $L'$. We have $\varphi(Z(L)) = Z(L')$, and $L$ is abelian exactly when $L'$ is abelian. If $I$ is an ideal of $L$, then $L/I \cong L'/\varphi(I)$.
6. (The range of the adjoint representation) $\operatorname{Ran} \operatorname{ad}$ is a Lie subalgebra of the Lie algebra $L(L, L)$ and
   $$
   L/Z(L) \cong \operatorname{Ran} \operatorname{ad}.
   $$
   $Z(L) = \{0_L\}$ exactly when $\operatorname{ad} : L \to L(L, L)$ is injective, and in that case $L \cong \operatorname{Ran} \operatorname{ad}$.
:::

## 직관

준동형 $\varphi$는 $\operatorname{Ker} \varphi$의 원소를 모두 $0$으로 보냅니다. 그래서 $\operatorname{Ker} \varphi$만큼 차이 나는 두 원소를 구별하지 못합니다. 구별하지 못하는 것끼리 미리 묶어 놓으면, 곧 $L/\operatorname{Ker} \varphi$로 바꾸어 놓으면, 남은 것은 상 $\operatorname{Ran} \varphi$와 똑같습니다. 이것이 (2)입니다.

우편물 분류에 비유할 수 있습니다. 주소 전체 대신 우편번호만 읽는 기계는 우편번호가 같은 편지를 구별하지 못합니다. 편지를 우편번호마다 한 자루에 담으면, 자루와 우편번호는 하나씩 짝을 이룹니다. 편지가 $L$의 원소, 자루가 잉여류, 우편번호가 $\varphi$의 값입니다. 비유에 없는 것은 연산입니다. 여기서는 자루끼리 괄호를 취할 수 있고, 그 답이 우편번호끼리의 괄호와 맞습니다.

벡터공간으로서의 동형과 대응은 가군의 정리에서 이미 증명되어 있습니다. 새로 볼 것은 그 사상들이 괄호를 보존한다는 것뿐인데, 몫의 괄호를 대표로 계산하도록 정했으므로 한 줄로 끝납니다.

(6)은 리 대수를 선형사상으로 구체적으로 보는 방법입니다. $x$를 "$x$와 괄호 취하기"라는 사상 $\operatorname{ad}(x)$로 바꾸면 잃는 것은 중심뿐입니다. 중심이 $\{0_L\}$이면 $L$은 자기 자신 위의 선형사상으로 된 리 대수와 같습니다.

## 증명

:::idea
함수의 존재와 유일성, 선형성, 전단사성은 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]], [[second-and-third-isomorphism-theorems-for-modules|제2·제3 동형 정리]], [[correspondence-theorem-for-modules|대응 정리]]에서 받는다. 남는 것은 괄호의 보존이고, 몫의 괄호의 식 $[x + I, y + I] = [x, y] + I$를 대입하면 된다.
:::

:::hint
(1)에서 $\psi([x + I, y + I])$와 $[\psi(x + I), \psi(y + I)]$를 각각 $\varphi$로 써 본다.
:::

:::hint
(4)의 (ii)에서는 $\pi_I$가 전사 준동형이라는 것과 $\pi_I^{-1}(\pi_I(P)) = P$를 쓴다. 상에 관한 말은 (5)의 (i), (iii)에서, 역상에 관한 말은 (5)의 (ii)에서 나온다.
:::

:::proof
**쓰는 사실.** 체 $F$ 위의 벡터공간의 부분가군은 부분공간이고 $F$-준동형은 선형사상이다([[submodule|부분가군]]의 (7), [[module-homomorphism|가군 준동형]]의 (6)). "제1의 (n)"은 가군의 제1 동형 정리, "제2·3의 (n)"은 가군의 제2·제3 동형 정리, "대응의 (n)"은 가군의 대응 정리의 (n)이다. "LA의 (n)"은 [[lie-algebra|리 대수]], "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "몫의 (n)"은 [[quotient-lie-algebra|몫 리 대수]]의 (n)이다. (5)를 먼저 증명한다. (5)의 증명은 (5)의 (v)의 마지막 문장에서만 (2)를 쓰고, (1)과 (2)의 증명은 (5)를 쓰지 않는다.

**5의 증명.** (i) $\varphi$는 선형이고 괄호를 보존하므로 $\varphi\bigl(\sum_{i} [u_i, w_i]\bigr) = \sum_{i} [\varphi(u_i), \varphi(w_i)]$이다. $\varphi(U)$와 $\varphi(W)$는 $L'$의 부분공간이고, 왼쪽은 $\varphi([U, W])$의 원소 전체를, 오른쪽은 $[\varphi(U), \varphi(W)]$의 원소 전체를 움직인다. $[U, U] \subseteq U$이면 $[\varphi(U), \varphi(U)] = \varphi([U, U]) \subseteq \varphi(U)$이므로 괄호의 (2)의 (vi)에 의해 $\varphi(U)$는 부분 리 대수이다.

(ii) $\varphi^{-1}(T)$는 부분공간이다($\varphi$가 선형이고 $T$가 부분공간이므로 $0_L$을 포함하고 합과 스칼라배에 닫혀 있다). $T$가 부분 리 대수이고 $\varphi(x), \varphi(y) \in T$이면 $\varphi([x, y]) = [\varphi(x), \varphi(y)] \in T$이다. $T$가 아이디얼이면 $\varphi(y) \in T$만으로 같은 결론이 나온다.

(iii) $L' = \varphi(L)$이므로 (i)에 의해 $[L', \varphi(I)] = \varphi([L, I]) \subseteq \varphi(I)$이고, $\varphi(I)$는 아이디얼이다. $z \in Z(L)$이고 $x' \in L'$이면 $x' = \varphi(x)$인 $x$가 있어 $[\varphi(z), x'] = \varphi([z, x]) = 0_{L'}$이다. $\varphi([L, L]) = [\varphi(L), \varphi(L)] = [L', L']$이다. $[L, L] = \{0_L\}$이면 $[L', L'] = \{0_{L'}\}$이다.

(iv) $y \in L$에서 두 쪽의 값은 $\varphi([x, y])$와 $[\varphi(x), \varphi(y)]$이다.

(v) 앞의 두 문장은 (i), (iii)을 $\varphi$와, 리 대수의 동형사상인 $\varphi^{-1}$(LA의 (7)의 (i))에 쓴 것이다. 예컨대 $\varphi^{-1}(Z(L')) \subseteq Z(L)$이므로 $Z(L') \subseteq \varphi(Z(L))$이다. 마지막 문장: $\pi_{\varphi(I)} \circ \varphi : L \to L'/\varphi(I)$는 전사 준동형이고, $x$가 그 핵에 속하는 것은 $\varphi(x) \in \varphi(I)$, 곧 ($\varphi$가 단사이므로) $x \in I$라는 것이다. 아래에서 증명할 (2)를 쓰면 된다.

**1의 증명.** 제1의 (1)의 (i)과 (iii)에 의해 이런 함수 $\psi$는 정확히 하나 있고, 선형이며, 상과 핵과 단사에 관한 말이 성립한다. 괄호는
$$
\begin{aligned}
&\psi([x + I, y + I]) = \psi([x, y] + I) \\
&= \varphi([x, y]) = [\varphi(x), \varphi(y)] \\
&= [\psi(x + I), \psi(y + I)]
\end{aligned}
$$
로 보존된다.

**2의 증명.** $\operatorname{Ker} \varphi$는 $L$의 아이디얼이고 $\operatorname{Ran} \varphi$는 $L'$의 부분 리 대수이다(LA의 (7)의 (ii)). 제1의 (2)에 의해 $\eta$는 정확히 하나 있고 전단사 선형사상이다. $\eta(x + \operatorname{Ker} \varphi) = \varphi(x)$이므로 괄호는 (1)의 계산과 같이 보존된다. 전사이면 $\operatorname{Ran} \varphi = L'$이다.

**3의 증명.** 첫 문장은 괄호의 (1)의 (iii)이다. $\pi_I$를 $M$으로 제한한 함수 $\rho : M \to L/I$는 리 대수 준동형이고, 핵은 $M \cap I$이며 상은 $\pi_I(M)$이다. 제2·3의 (1)에 의해 $\pi_I(M) = (M + I)/I$이고, 두 쪽의 괄호는 모두 $[x + I, y + I] = [x, y] + I$이므로 같은 리 대수이다. $\rho$에 (2)를 쓰면 $\sigma$가 정확히 하나 있고 리 대수의 동형사상이다.

**4의 증명.** (i) 대응의 (1)이다.

(ii) $\pi_I$는 전사 준동형이다(몫의 (2)의 (i)). $P$가 부분 리 대수(아이디얼)이면 (5)의 (i)((iii))에 의해 $\pi_I(P)$도 그러하다. 거꾸로 $\pi_I(P)$가 부분 리 대수(아이디얼)이면 (5)의 (ii)에 의해 $\pi_I^{-1}(\pi_I(P))$도 그러하고, (i)에 의해 이것은 $P$이다. $P$가 부분 리 대수이면 $I$는 $P$의 아이디얼이고, 제1의 (5)의 (i)에 의해 벡터공간 $P/I$는 $\pi_I(P)$와 같으며, 두 쪽의 괄호는 모두 $[x, y] + I$이다.

(iii) (ii)에 의해 $J/I = \pi_I(J)$는 $L/I$의 아이디얼이다. 제2·3의 (3)에 의해 이런 함수 $\tau$는 정확히 하나 있고 전단사 선형사상이다. $x, y \in L$에서 $(x + I) + J/I$와 $(y + I) + J/I$의 괄호는 $([x, y] + I) + J/I$이고, $\tau$는 이것을 $[x, y] + J = [x + J, y + J]$로 보낸다.

**6의 증명.** $\operatorname{ad} : L \to L(L, L)$은 리 대수 준동형이고(LA의 (9)의 (ii)), 핵은 $Z(L)$이다(괄호의 (3)의 (ii)). 상은 LA의 (7)의 (ii)에 의해 부분 리 대수이고, (2)에 의해 $L/Z(L) \cong \operatorname{Ran} \operatorname{ad}$이다. 선형사상이 단사인 것은 정확히 핵이 영벡터뿐일 때이고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)), 이때 $\operatorname{ad} : L \to \operatorname{Ran} \operatorname{ad}$는 전단사 준동형이다.
:::

## 예시와 반례

:::example[대각합이 주는 동형]
$n$이 자연수일 때 [[trace-over-a-field|대각합]] $\operatorname{tr} : \mathfrak{gl}_n(F) \to F$는 $F$를 괄호가 $0$인 리 대수로 볼 때 전사 리 대수 준동형이고($\operatorname{tr}[A, B] = 0$), 핵은 $\mathfrak{sl}_n(F)$입니다. (2)에 의해 $\mathfrak{gl}_n(F)/\mathfrak{sl}_n(F) \cong F$입니다. 두 행렬을 "대각합이 같으면 같다"고 묶은 것이 대각합의 값과 짝을 이룬다는 말입니다.
:::

:::example[스칼라행렬을 더해도 달라지지 않는 몫]
$L = \mathfrak{gl}_2(\mathbb{C})$에서 $M = \mathfrak{sl}_2(\mathbb{C})$, $I = \operatorname{span}_{\mathbb{C}}(I_2)$라 합시다. $I_2$는 모든 행렬과 교환하므로 $I$는 아이디얼입니다. 모든 $A \in L$은 대각합이 $0$인 행렬과 $I_2$의 스칼라배의 합 $\bigl(A - \frac{\operatorname{tr} A}{2} I_2\bigr) + \frac{\operatorname{tr} A}{2} I_2$이므로 $M + I = L$이고, $\operatorname{tr}(cI_2) = 2c$이므로 $M \cap I = \{O\}$입니다. (3)에 의해

$$
L/I \cong M/\{O\} \cong \mathfrak{sl}_2(\mathbb{C})
$$

입니다. $I$는 $\mathfrak{gl}_2(\mathbb{C})$의 중심이므로, (6)에 의해 $\operatorname{ad}$의 상도 $\mathfrak{sl}_2(\mathbb{C})$와 동형입니다.
:::

:::counterexample[전사가 아닌 준동형에서 아이디얼의 상]
$\operatorname{span}_{\mathbb{C}}(X)$를 괄호를 제한한 리 대수로 보고, $\mathfrak{sl}_2(\mathbb{C})$로의 포함 $\varphi$를 생각합시다. $\varphi$는 준동형이고 정의역 전체는 정의역의 아이디얼이지만, 그 상 $\operatorname{span}_{\mathbb{C}}(X)$는 $[Y, X] = -H$ 때문에 $\mathfrak{sl}_2(\mathbb{C})$의 아이디얼이 아닙니다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)). (5)의 (iii)에서 전사라는 가정을 뺄 수 없습니다. 상은 부분 리 대수일 뿐입니다.
:::

:::counterexample[중심이 더 커지는 전사]
위삼각인 $2 \times 2$ 행렬 전체 $L$과, 오른쪽 위 성분만 있는 행렬 전체 $I$를 생각합시다. $\pi_I : L \to L/I$는 전사이고 $L/I$는 가환이므로 $Z(L/I) = L/I$는 $2$차원입니다. 그러나 $L$의 중심은 단위행렬의 스칼라배뿐이므로 $\pi_I(Z(L))$은 $1$차원입니다. (5)의 (iii)의 포함 $\varphi(Z(L)) \subseteq Z(L')$은 등식이 아닐 수 있습니다.
:::

## 확인 질문

:::check[$L/I \cong L/J$이면 $I = J$인가?]
아닙니다. $L$이 $2$차원 가환 리 대수이면 $1$차원 부분공간 $I$, $J$는 모두 아이디얼이고, 두 몫은 모두 $1$차원 가환 리 대수여서 동형입니다. $I$와 $J$는 서로 다르게 잡을 수 있습니다.
:::

:::check[$\varphi : L \to L'$이 준동형이고 $L$의 아이디얼이 $\{0_L\}$과 $L$뿐이면 $\varphi$는 어떤 것인가?]
$\operatorname{Ker} \varphi$는 $L$의 아이디얼이므로 $\{0_L\}$이거나 $L$입니다. 앞의 경우 $\varphi$는 단사이고 $L$은 상과 동형입니다. 뒤의 경우 $\varphi$는 모든 원소를 $0_{L'}$으로 보냅니다.
:::
