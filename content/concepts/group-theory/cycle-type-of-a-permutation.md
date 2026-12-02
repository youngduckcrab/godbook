---
title: 치환의 순환형
title_en: Cycle Type of a Permutation
aliases: [순환형, 순환 구조, 순환형이 같다, 치환의 옮기기, cycle type, cycle structure, same cycle type]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: "유한집합 위의 치환 σ 에서 자연수 k 마다 원소가 k 개인 궤도의 개수를 대응시킨 함수를 σ 의 순환형이라 한다. 고정점도 원소가 하나인 궤도로 센다. k ≥ 2 에서 그 개수는 순환 분해의 길이 k 인 순환치환의 개수이고, 전단사 h 로 치환을 옮기는 Φ_h(f) = h⁻¹∘f∘h 와 켤레는 순환형, 홀짝, 위수를 바꾸지 않는다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, composition-is-associative, composition-preserves-injectivity-and-surjectivity, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, prime-number, well-ordering-principle, group, group-basic-properties, power-in-a-group, group-homomorphism, group-isomorphism, subgroup, normal-subgroup, symmetric-group, support-of-a-permutation, orbits-of-a-permutation, cycle-permutation, cycle-decomposition, transposition-changes-orbit-count, parity-of-a-permutation, sign-of-a-permutation, alternating-group, conjugate-of-a-cycle, least-common-multiple, adding-or-removing-an-element, bijective-iff-inverse-is-a-function, order-of-a-permutation]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "6.5절 Exercises, 연습문제 15 (p.79); 5.4절 Exercises, 연습문제 11 (p.71), 32 (p.73)과 부록 B 의 힌트 5.4.11 (p.322); 10.2절 Lemma 10.10 의 증명 첫 문장 (p.128); 14.2절 Example 14.14 (p.171); 9장 첫머리 (p.114)"
    checked: original
    note: "출처 연습문제 6.5.15(p.79)는 치환 σ 의 순환형(cycle structure)을 'σ 의 순환 분해에 나오는 순환치환의 크기들을 순서 없이 늘어놓은 목록' 으로 정의하고, 두 치환의 순환형이 같은 것은 정확히 켤레일 때임을 보이라고 한다. 출처의 예 σ = (1 2)(3 4 5)(7 8)(9) 의 순환형은 (2, 3, 2, 1) 이라 적는데, 길이 1 인 (9) 를 적으면서 같은 σ 가 고정하는 6 은 적지 않았다(PDF p.79 를 그림으로 대조). 이 항목은 고정점을 모두 원소가 하나인 궤도로 세고(σ 의 궤도는 출처 연습문제 5.4.32(p.73)의 O_{x,σ} 와 같다), '목록' 대신 자연수 k 마다 원소가 k 개인 궤도의 개수를 주는 함수로 정의한다. 출처의 '같은 순환형' 은 두 목록이 순서를 빼면 같다는 뜻이고, 이 항목의 정의는 모든 k 에서 그 개수가 같다는 뜻이다. (2)가 k ≥ 2 에서 그 개수가 순환 분해의 길이 k 인 순환치환의 개수임을 보인다. 출처 연습문제 5.4.11(p.71)은 A₅, A₆ 의 원소의 가능한 순환형을 묻고, 힌트(p.322)는 A₅ 에 (1), (a₁, a₂)(a₃, a₄), (a₁, a₂, a₃), (a₁, a₂, a₃, a₄, a₅) 꼴이 있다고 적는다. 출처 Lemma 10.10 의 증명(p.128)은 'There are several possible cycle structures for σ' 로 시작해 순환형으로 경우를 나눈다. 출처 Example 14.14(p.171)는 같은 길이의 순환 분해를 갖는 두 치환이 켤레라고 하고 켤레류의 개수를 n 의 분할의 개수라 하며, 그 3 = 1 + 1 + 1 이 항등치환에 해당하므로 고정점을 세는 이 항목의 정의와 맞는다. (3)의 옮기기 Φ_h 는 케일리 정리 항목의 (3)의 Φ_h 와 같은 식이고, 그 항목은 정의역이 군인 경우만 다룬다. 출처는 6.5.15 를 연습문제로 두고 부록 B 에 그 힌트는 없다. 증명은 이 사이트가 썼다. 출처 9장 첫머리(p.114)는 두 군이 '원소의 이름을 바꾸어' 같음을 보일 수 있을 때 동형이라 한다고 설명하고, (3)의 옮기기 Φ_h 는 집합의 원소의 이름을 h 로 바꾸는 것이다. 예시 '여덟 점 위의 치환의 순환형' 은 출처 연습문제 6.5.15 의 예 σ = (1 2)(3 4 5)(7 8)(9) 처럼 순환 분해에서 순환형을 읽는 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처 연습 6.5.15 의 예에 고정점 6 이 빠진 것을 원문으로 대조, Example 14.14 가 증명 없이 적는 것 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$X$가 [[finite-set|유한집합]]이고 $\sigma \in S_X$라 하자. $S_X$와 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]], 받침 $\operatorname{supp}$과 고정점은 [[support-of-a-permutation|치환의 받침]], 궤도 $O_\sigma(x)$는 [[orbits-of-a-permutation|치환의 궤도]], 궤도 전체의 집합 $\operatorname{Orb}(\sigma)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]], 서로 다른 두 원소를 갖는 궤도 전체의 집합 $\mathcal{O}(\sigma)$는 [[cycle-decomposition|순환 분해]], 순환치환과 그 길이는 [[cycle-permutation|순환치환]], 짝치환과 홀치환은 [[parity-of-a-permutation|치환의 홀짝]], 부호 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]], 교대군 $A_X$는 [[alternating-group|교대군]], 위수 $\operatorname{ord}$은 [[order-of-a-permutation|치환의 위수]]의 것이다. 역상 $h^{-1}(B)$와 상 $\pi(B)$는 [[image-and-preimage|상과 역상]]의 것이다.

자연수 $k$에 대하여
$$\operatorname{Orb}_k(\sigma) = \{O \in \operatorname{Orb}(\sigma) : |O| = k\}$$
로 둔다. $\operatorname{Orb}(\sigma)$가 유한집합이므로 $\operatorname{Orb}_k(\sigma)$는 유한집합이다. 각 자연수 $k$에 정수 $|\operatorname{Orb}_k(\sigma)|$, 곧 $\sigma$에서 원소가 $k$개인 궤도의 개수를 대응시키는 함수를 $\sigma$의 **순환형**(cycle type)이라 한다. 원소가 하나인 궤도(고정점의 궤도)도 센다. $Y$도 유한집합이고 $\rho \in S_Y$일 때, $\sigma$와 $\rho$의 **순환형이 같다**는 것은 정확히 모든 자연수 $k$에서 $|\operatorname{Orb}_k(\sigma)| = |\operatorname{Orb}_k(\rho)|$일 때이다. $Y = X$이어도, $Y \ne X$이어도 이 정의를 쓴다.

1. (큰 궤도와 고정점) $k > |X|$이면 $\operatorname{Orb}_k(\sigma) = \emptyset$이다. $\operatorname{Orb}_1(\sigma) = \{\{x\} : x \in X - \operatorname{supp} \sigma\}$이고 $|\operatorname{Orb}_1(\sigma)| = |X - \operatorname{supp} \sigma|$이다. 곧 원소가 하나인 궤도의 개수는 $\sigma$의 고정점의 개수이다.
2. (순환 분해와의 관계) $k \ge 2$이면 $\operatorname{Orb}_k(\sigma) = \{O \in \mathcal{O}(\sigma) : |O| = k\}$이다. $n \ge 0$이 정수이고 $\gamma_1, \dots, \gamma_n$이 서로 다른 자리의 두 항이 서로소인 순환치환의 열로서 $\gamma_1 \cdots \gamma_n = \sigma$이면, 모든 $k \ge 2$에서 $\gamma_i$의 길이가 $k$인 $i \in \{1, \dots, n\}$ 전체의 집합은 원소를 $|\operatorname{Orb}_k(\sigma)|$개 갖는다.
3. (옮기기) $Y$가 집합이고 $h : Y \to X$가 [[injective-surjective-bijective|전단사]]이며 $h^{-1}$이 그 [[inverse-function|역함수]]라 하자. 각 $f \in S_X$에 $h^{-1} \circ f \circ h$를 대응시키는 함수를 $\Phi_h : S_X \to S_Y$라 한다.
   - (i) $\Phi_h$는 군 $S_X$에서 군 $S_Y$로의 [[group-isomorphism|동형사상]]이다. $Y$는 유한집합이고 $|Y| = |X|$이다.
   - (ii) 모든 $y \in Y$에서 $O_{\Phi_h(\sigma)}(y) = h^{-1}(O_\sigma(h(y)))$이다. 각 $O \in \operatorname{Orb}(\sigma)$에 $h^{-1}(O)$를 대응시키는 함수 $\operatorname{Orb}(\sigma) \to \operatorname{Orb}(\Phi_h(\sigma))$는 전단사이고, 모든 $O \in \operatorname{Orb}(\sigma)$에서 $|h^{-1}(O)| = |O|$이다. 따라서 $\sigma$와 $\Phi_h(\sigma)$는 순환형이 같고, $|\operatorname{Orb}(\Phi_h(\sigma))| = |\operatorname{Orb}(\sigma)|$이다.
   - (iii) $k \ge 2$이고 $a_1, \dots, a_k$가 $X$의 서로 다른 원소이면 $h^{-1}(a_1), \dots, h^{-1}(a_k)$는 $Y$의 서로 다른 원소이고
     $$\begin{aligned} &\Phi_h\bigl((a_1\ a_2\ \cdots\ a_k)\bigr) \\ &\quad = \bigl(h^{-1}(a_1)\ h^{-1}(a_2) \\ &\qquad\ \cdots\ h^{-1}(a_k)\bigr) \end{aligned}$$
     이다. 따라서 $\Phi_h$는 길이 $k$인 순환치환을 길이 $k$인 순환치환으로, 호환을 호환으로 보낸다.
   - (iv) $\sigma$가 짝치환인 것은 정확히 $\Phi_h(\sigma)$가 짝치환일 때이고, $\operatorname{sgn} \Phi_h(\sigma) = \operatorname{sgn} \sigma$이다. $\Phi_h(A_X) = A_Y$이고, $\Phi_h$를 $A_X$로 제한해 $A_X \to A_Y$로 선언한 것은 군 $A_X$에서 군 $A_Y$로의 동형사상이다.
   - (v) $H$와 $K$가 $S_X$의 [[subgroup|부분군]]이고 $K \subseteq H$이며 $K$가 군 $H$의 [[normal-subgroup|정규부분군]]이면, $\Phi_h(K)$와 $\Phi_h(H)$는 $S_Y$의 부분군이고 $\Phi_h(K)$는 군 $\Phi_h(H)$의 정규부분군이다.
4. (켤레) $\pi \in S_X$이면 모든 $x \in X$에서 $O_{\pi\sigma\pi^{-1}}(\pi(x)) = \pi(O_\sigma(x))$이다. 각 $O \in \operatorname{Orb}(\sigma)$에 $\pi(O)$를 대응시키는 함수 $\operatorname{Orb}(\sigma) \to \operatorname{Orb}(\pi\sigma\pi^{-1})$는 전단사이고 $|\pi(O)| = |O|$이다. 따라서 $\sigma$와 $\pi\sigma\pi^{-1}$은 순환형이 같다.
5. (위수) $Y$가 유한집합이고 $\rho \in S_Y$가 $\sigma$와 순환형이 같으면 $\operatorname{ord}(\rho) = \operatorname{ord}(\sigma)$이다.
6. (예) $\operatorname{Orb}_1(i_X)$는 원소를 $|X|$개 갖고, $k \ge 2$이면 $\operatorname{Orb}_k(i_X) = \emptyset$이다. $k \ge 2$이고 $\sigma$가 길이 $k$인 순환치환이면 $\operatorname{Orb}_k(\sigma)$는 원소를 $1$개, $\operatorname{Orb}_1(\sigma)$는 원소를 $|X| - k$개 갖고, $j \notin \{1, k\}$인 자연수 $j$에서 $\operatorname{Orb}_j(\sigma) = \emptyset$이다.
:::

:::english
Let $X$ be a finite set and $\sigma \in S_X$. The group $S_X$ with its product (composition) and the identity permutation $i_X$ are as in the entry on the symmetric group, the support $\operatorname{supp}$ and fixed points as in the entry on the support of a permutation, the orbit $O_\sigma(x)$ as in the entry on orbits of a permutation, the set $\operatorname{Orb}(\sigma)$ of all orbits as in the entry on how multiplying by a transposition changes the number of orbits, the set $\mathcal{O}(\sigma)$ of orbits with two distinct elements as in the entry on the cycle decomposition, cycles and their lengths as in the entry on cycles, even and odd permutations as in the entry on the parity of a permutation, the sign $\operatorname{sgn}$ as in the entry on the sign of a permutation, the alternating group $A_X$ as in the entry on the alternating group, and the order $\operatorname{ord}$ as in the entry on the order of a permutation. Preimages $h^{-1}(B)$ and images $\pi(B)$ are as in the entry on images and preimages.

For a natural number $k$ put
$$\operatorname{Orb}_k(\sigma) = \{O \in \operatorname{Orb}(\sigma) : |O| = k\}.$$
Since $\operatorname{Orb}(\sigma)$ is finite, $\operatorname{Orb}_k(\sigma)$ is finite. The function assigning to each natural number $k$ the integer $|\operatorname{Orb}_k(\sigma)|$, that is, the number of orbits of $\sigma$ with $k$ elements, is called the **cycle type** of $\sigma$. Orbits with one element (orbits of fixed points) are counted too. If $Y$ is also a finite set and $\rho \in S_Y$, then $\sigma$ and $\rho$ **have the same cycle type** exactly when $|\operatorname{Orb}_k(\sigma)| = |\operatorname{Orb}_k(\rho)|$ for every natural number $k$. This definition is used both when $Y = X$ and when $Y \ne X$.

1. (Large orbits and fixed points) If $k > |X|$, then $\operatorname{Orb}_k(\sigma) = \emptyset$. Moreover $\operatorname{Orb}_1(\sigma) = \{\{x\} : x \in X - \operatorname{supp} \sigma\}$ and $|\operatorname{Orb}_1(\sigma)| = |X - \operatorname{supp} \sigma|$. That is, the number of orbits with one element is the number of fixed points of $\sigma$.
2. (Relation to the cycle decomposition) If $k \ge 2$, then $\operatorname{Orb}_k(\sigma) = \{O \in \mathcal{O}(\sigma) : |O| = k\}$. If $n \ge 0$ is an integer and $\gamma_1, \dots, \gamma_n$ is a sequence of cycles any two of which in different positions are disjoint, with $\gamma_1 \cdots \gamma_n = \sigma$, then for every $k \ge 2$ the set of all $i \in \{1, \dots, n\}$ such that $\gamma_i$ has length $k$ has $|\operatorname{Orb}_k(\sigma)|$ elements.
3. (Transfer) Let $Y$ be a set, let $h : Y \to X$ be a bijection, and let $h^{-1}$ be its inverse function. Let $\Phi_h : S_X \to S_Y$ be the function assigning $h^{-1} \circ f \circ h$ to each $f \in S_X$.
   - (i) $\Phi_h$ is an isomorphism from the group $S_X$ to the group $S_Y$. The set $Y$ is finite and $|Y| = |X|$.
   - (ii) For every $y \in Y$, $O_{\Phi_h(\sigma)}(y) = h^{-1}(O_\sigma(h(y)))$. The function $\operatorname{Orb}(\sigma) \to \operatorname{Orb}(\Phi_h(\sigma))$ assigning $h^{-1}(O)$ to each $O \in \operatorname{Orb}(\sigma)$ is a bijection, and $|h^{-1}(O)| = |O|$ for every $O \in \operatorname{Orb}(\sigma)$. Hence $\sigma$ and $\Phi_h(\sigma)$ have the same cycle type, and $|\operatorname{Orb}(\Phi_h(\sigma))| = |\operatorname{Orb}(\sigma)|$.
   - (iii) If $k \ge 2$ and $a_1, \dots, a_k$ are distinct elements of $X$, then $h^{-1}(a_1), \dots, h^{-1}(a_k)$ are distinct elements of $Y$ and
     $$\begin{aligned} &\Phi_h\bigl((a_1\ a_2\ \cdots\ a_k)\bigr) \\ &\quad = \bigl(h^{-1}(a_1)\ h^{-1}(a_2) \\ &\qquad\ \cdots\ h^{-1}(a_k)\bigr). \end{aligned}$$
     Hence $\Phi_h$ sends cycles of length $k$ to cycles of length $k$ and transpositions to transpositions.
   - (iv) $\sigma$ is even exactly when $\Phi_h(\sigma)$ is even, and $\operatorname{sgn} \Phi_h(\sigma) = \operatorname{sgn} \sigma$. Moreover $\Phi_h(A_X) = A_Y$, and the restriction of $\Phi_h$ to $A_X$, declared as a function $A_X \to A_Y$, is an isomorphism from the group $A_X$ to the group $A_Y$.
   - (v) If $H$ and $K$ are subgroups of $S_X$ with $K \subseteq H$ and $K$ is a normal subgroup of the group $H$, then $\Phi_h(K)$ and $\Phi_h(H)$ are subgroups of $S_Y$ and $\Phi_h(K)$ is a normal subgroup of the group $\Phi_h(H)$.
4. (Conjugation) If $\pi \in S_X$, then $O_{\pi\sigma\pi^{-1}}(\pi(x)) = \pi(O_\sigma(x))$ for every $x \in X$. The function $\operatorname{Orb}(\sigma) \to \operatorname{Orb}(\pi\sigma\pi^{-1})$ assigning $\pi(O)$ to each $O \in \operatorname{Orb}(\sigma)$ is a bijection, and $|\pi(O)| = |O|$. Hence $\sigma$ and $\pi\sigma\pi^{-1}$ have the same cycle type.
5. (Order) If $Y$ is a finite set and $\rho \in S_Y$ has the same cycle type as $\sigma$, then $\operatorname{ord}(\rho) = \operatorname{ord}(\sigma)$.
6. (Examples) $\operatorname{Orb}_1(i_X)$ has $|X|$ elements, and $\operatorname{Orb}_k(i_X) = \emptyset$ for $k \ge 2$. If $k \ge 2$ and $\sigma$ is a cycle of length $k$, then $\operatorname{Orb}_k(\sigma)$ has $1$ element, $\operatorname{Orb}_1(\sigma)$ has $|X| - k$ elements, and $\operatorname{Orb}_j(\sigma) = \emptyset$ for every natural number $j \notin \{1, k\}$.
:::

## 직관

한 반의 학생들이 몇 개의 원탁에 나눠 앉아 있고, 신호가 울리면 모두 자기 원탁에서 오른쪽 자리로 옮긴다고 합시다. 이 자리 바꾸기가 치환이고, 원탁 하나가 궤도 하나입니다. 혼자 앉은 학생은 고정점입니다. 순환형은 "4인용 원탁 하나, 2인용 원탁 둘, 혼자 앉은 학생 셋"처럼 원탁의 크기마다 그 개수를 적은 것입니다. 누가 어느 자리에 앉았는지는 버리고 원탁의 모양만 남긴 것입니다. 비유와 다른 점은, 수학의 정의에서는 혼자 앉은 학생도 "1인용 원탁"으로 빠짐없이 센다는 것입니다.

학생들의 이름표를 모두 바꿔 붙여도 원탁의 모양은 그대로입니다. 이름표를 바꾸는 것이 (3)의 옮기기 $\Phi_h$이고($X$가 군 $G$의 원소 전체이고 $Y = \{1, \dots, n\}$인 경우는 [[cayley-theorem|케일리 정리]]의 (3)의 $\Phi_h$와 같은 식입니다), 같은 집합 안에서 이름표를 바꾸는 것이 (4)의 켤레 $\pi\sigma\pi^{-1}$입니다. $\pi\sigma\pi^{-1}$은 "$\pi$로 붙인 이름을 떼고, $\sigma$로 옮기고, 다시 $\pi$로 이름을 붙이는" 치환이므로, $x$가 $\sigma$로 $\sigma(x)$에 가면 $\pi(x)$는 $\pi\sigma\pi^{-1}$으로 $\pi(\sigma(x))$에 갑니다. 그래서 궤도가 통째로 $\pi$로 옮겨집니다.

위수는 원탁의 크기들의 최소공배수이고([[order-of-a-permutation|치환의 위수]]), 홀짝은 $|X|$에서 원탁의 개수를 뺀 수의 홀짝이므로([[parity-of-a-permutation|치환의 홀짝]]), 둘 다 원탁의 모양만으로 정해집니다. 거꾸로 위수와 홀짝이 같아도 순환형은 다를 수 있습니다(아래 반례).

## 증명

:::idea
모든 것은 (3)의 (ii) 하나로 모인다. $\Phi_h(\sigma)$의 거듭제곱은 $h^{-1} \circ \sigma^n \circ h$이므로 $\Phi_h(\sigma)$의 궤도는 $\sigma$의 궤도를 $h$로 거슬러 옮긴 것이고, $h$가 전단사이므로 원소의 개수가 바뀌지 않는다. 켤레 $\pi\sigma\pi^{-1}$은 $Y = X$, $h = \pi^{-1}$인 옮기기이다.
:::

:::hint
$y' \in O_{\Phi_h(\sigma)}(y)$인 것은 $y' = h^{-1}(\sigma^n(h(y)))$인 정수 $n$이 있을 때이고, 이것은 $h(y') = \sigma^n(h(y))$와 같습니다.
:::

:::hint
(4)는 (3)을 $Y = X$, $h = \pi^{-1}$로 두고 씁니다. $(\pi^{-1})^{-1} = \pi$이고, $\{z \in X : \pi^{-1}(z) \in O\} = \pi(O)$입니다.
:::

:::proof
궤도 $O_\sigma(x)$에 관한 사실은 [[orbits-of-a-permutation|치환의 궤도]]를 "궤도 항목"이라 부르고 그 번호로 인용한다. $X$가 유한집합이므로 궤도 항목의 (5)에 의해 $\sigma$의 궤도는 모두 유한집합이고, 그 (1)에 의해 $x \in O_\sigma(x)$이므로 공집합이 아니다. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 진술에 의해 $\operatorname{Orb}(\sigma)$는 유한집합이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그 부분집합 $\operatorname{Orb}_k(\sigma)$도 유한집합이다. 유한집합 사이에 전단사가 있으면 원소의 개수가 같다는 것은 [[number-of-elements-is-unique|원소의 개수]]의 (2)이고, 이것을 "(개수)"라 부른다.

**(1)** $O \in \operatorname{Orb}(\sigma)$이면 $O \subseteq X$이므로 유한집합의 부분집합의 (1)에 의해 $|O| \le |X|$이다. 따라서 $k > |X|$이면 원소가 $k$개인 궤도는 없다.

궤도 항목의 (4)에 의해 $x \in X$에서 $O_\sigma(x) = \{x\}$인 것은 정확히 $x \notin \operatorname{supp} \sigma$일 때이다. $O \in \operatorname{Orb}_1(\sigma)$이면 $O = \{x\}$인 $x$가 있고, $x \in O$이므로 궤도 항목의 (2)에 의해 $O_\sigma(x) = O = \{x\}$, 곧 $x \in X - \operatorname{supp} \sigma$이다. 거꾸로 $x \in X - \operatorname{supp} \sigma$이면 $\{x\} = O_\sigma(x)$는 원소가 하나인 궤도이다. 따라서 $\operatorname{Orb}_1(\sigma) = \{\{x\} : x \in X - \operatorname{supp} \sigma\}$이다. 각 $x \in X - \operatorname{supp} \sigma$에 $\{x\}$를 대응시키는 함수 $X - \operatorname{supp} \sigma \to \operatorname{Orb}_1(\sigma)$는 방금 본 것에 의해 전사이고, $\{x\} = \{x'\}$이면 $x = x'$이므로 단사이다. (개수)에 의해 $|\operatorname{Orb}_1(\sigma)| = |X - \operatorname{supp} \sigma|$이다.

**(2)** $k \ge 2$이고 $O \in \operatorname{Orb}(\sigma)$, $|O| = k$이면 $O$는 서로 다른 두 원소를 가지므로($|O| \ge 2$) $O \in \mathcal{O}(\sigma)$이다. 거꾸로 $\mathcal{O}(\sigma) \subseteq \operatorname{Orb}(\sigma)$이다. 따라서 첫 등식이 성립한다.

$\gamma_1, \dots, \gamma_n$이 진술의 열이라 하자. [[cycle-decomposition|순환 분해]]의 (3)에 의해 $i \ne j$이면 $\gamma_i \ne \gamma_j$이고, 각 $\operatorname{supp} \gamma_i$는 $\mathcal{O}(\sigma)$의 원소이며 $\gamma_i = \sigma_{\operatorname{supp} \gamma_i}$이고, $\{\gamma_1, \dots, \gamma_n\} = \{\sigma_O : O \in \mathcal{O}(\sigma)\}$이다. 각 $i$에 $\operatorname{supp} \gamma_i$를 대응시키는 함수 $g : \{1, \dots, n\} \to \mathcal{O}(\sigma)$를 생각한다. $g(i) = g(j)$이면 $\gamma_i = \sigma_{g(i)} = \sigma_{g(j)} = \gamma_j$이므로 $i = j$이고, $g$는 단사이다. $O \in \mathcal{O}(\sigma)$이면 어떤 $i$에서 $\sigma_O = \gamma_i$이고, 순환 분해의 (1)에 의해 $\operatorname{supp} \sigma_O = O$이므로 $g(i) = O$이다. 따라서 $g$는 전단사이다. [[cycle-permutation|순환치환]]의 (2)에 의해 $\gamma_i$의 길이는 $|\operatorname{supp} \gamma_i| = |g(i)|$이므로, $g$를 $\{i : \gamma_i \text{의 길이가 } k\}$로 제한한 함수는 이 집합에서 $\{O \in \mathcal{O}(\sigma) : |O| = k\} = \operatorname{Orb}_k(\sigma)$로의 전단사이다. (개수)에 의해 두 집합의 원소의 개수는 같다.

**(3)** (i) [[inverse-function|역함수]]의 등식 $h^{-1} \circ h = i_Y$, $h \circ h^{-1} = i_X$와 [[composition-is-associative|합성의 결합법칙]]을 아래에서 말없이 쓴다. $h^{-1}$은 역함수이므로 [[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 전단사이고, $f \in S_X$이면 [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]의 (3)에 의해 $h^{-1} \circ f \circ h : Y \to Y$는 전단사, 곧 $S_Y$의 원소이다. $f, g \in S_X$이면
$$\begin{aligned} &\Phi_h(f)\Phi_h(g) \\ &\quad = h^{-1} \circ f \circ (h \circ h^{-1}) \circ g \circ h \\ &\quad = h^{-1} \circ (f \circ g) \circ h \\ &\quad = \Phi_h(fg) \end{aligned}$$
이므로 $\Phi_h$는 [[group-homomorphism|군 준동형]]이다. $\Phi_h(f) = \Phi_h(g)$이면 양쪽에 왼쪽에서 $h$를, 오른쪽에서 $h^{-1}$을 합성해 $f = g$를 얻으므로 $\Phi_h$는 단사이다. $f' \in S_Y$이면 $f = h \circ f' \circ h^{-1}$은 같은 이유로 $S_X$의 원소이고 $\Phi_h(f) = f'$이므로 $\Phi_h$는 전사이다. 따라서 $\Phi_h$는 동형사상이다. $|X| = n$이면 전단사 $\{1, \dots, n\} \to X$와 $h^{-1}$의 합성은 전단사 $\{1, \dots, n\} \to Y$이므로 $Y$는 원소를 $n$개 갖는다.

(ii) $\rho = \Phi_h(\sigma)$로 둔다. 군 준동형의 (3)에 의해 모든 정수 $n$에서 $\rho^n = \Phi_h(\sigma^n) = h^{-1} \circ \sigma^n \circ h$이다. $y, y' \in Y$라 하자. 궤도 항목의 정의에 의해 $y' \in O_\rho(y)$인 것은 정확히 $y' = h^{-1}(\sigma^n(h(y)))$인 정수 $n$이 있을 때이다. 양쪽에 $h$를 적용하면 이것은 $h(y') = \sigma^n(h(y))$인 정수 $n$이 있을 때, 곧 $h(y') \in O_\sigma(h(y))$일 때와 같고, [[image-and-preimage|상과 역상]]의 (2)에 의해 $y' \in h^{-1}(O_\sigma(h(y)))$일 때와 같다. 따라서 $O_\rho(y) = h^{-1}(O_\sigma(h(y)))$이다.

이제 $O \in \operatorname{Orb}(\sigma)$에 $h^{-1}(O)$를 대응시키는 대응 $\beta$를 본다. $O = O_\sigma(x)$이면 $y = h^{-1}(x)$에서 $h(y) = x$이므로 $h^{-1}(O) = O_\rho(y) \in \operatorname{Orb}(\rho)$이다. 따라서 $\beta$는 $\operatorname{Orb}(\sigma)$에서 $\operatorname{Orb}(\rho)$로의 함수이다. 모든 $y \in Y$에서 $O_\rho(y) = \beta(O_\sigma(h(y)))$이므로 $\beta$는 전사이다. $\beta(O) = \beta(O')$이고 $x \in O$이면 $h(h^{-1}(x)) = x \in O$이므로 $h^{-1}(x) \in h^{-1}(O) = h^{-1}(O')$, 곧 $x \in O'$이다. 같은 이유로 $O' \subseteq O$이므로 $O = O'$이고 $\beta$는 단사이다. 또 $h$를 $h^{-1}(O)$로 [[adding-or-removing-an-element|제한]]한 함수는 $h^{-1}(O)$에서 $O$로의 함수이고, 단사이며($h$가 단사), 전사이다($x \in O$이면 $h^{-1}(x) \in h^{-1}(O)$). (개수)에 의해 $|h^{-1}(O)| = |O|$이다.

자연수 $k$에서 $\beta$를 $\operatorname{Orb}_k(\sigma)$로 제한하면, 방금 본 것에 의해 그 값은 $\operatorname{Orb}_k(\rho)$에 있고, $O'' \in \operatorname{Orb}_k(\rho)$이면 $O'' = \beta(O)$인 $O$에서 $|O| = |O''| = k$이므로 $\operatorname{Orb}_k(\sigma) \to \operatorname{Orb}_k(\rho)$의 전단사이다. (개수)에 의해 $|\operatorname{Orb}_k(\sigma)| = |\operatorname{Orb}_k(\rho)|$이고, $\beta$ 자체에 (개수)를 쓰면 $|\operatorname{Orb}(\rho)| = |\operatorname{Orb}(\sigma)|$이다.

(iii) $h^{-1}$이 단사이므로 $b_i = h^{-1}(a_i)$는 서로 다르다. $A = \{a_1, \dots, a_k\}$, $B = \{b_1, \dots, b_k\}$, $c = (a_1\ \cdots\ a_k)$로 두고 $y \in Y$에서 $\Phi_h(c)(y) = h^{-1}(c(h(y)))$를 [[cycle-permutation|순환치환]]의 표기의 정의와 맞춘다. $y = b_i$이고 $i \le k - 1$이면 $h(y) = a_i$이므로 값은 $h^{-1}(a_{i+1}) = b_{i+1}$이다. $y = b_k$이면 값은 $h^{-1}(a_1) = b_1$이다. $y \notin B$이면 $h(y) \notin A$이고(만일 $h(y) = a_i$이면 $y = h^{-1}(a_i) = b_i$), $c(h(y)) = h(y)$이므로 값은 $y$이다. 이것은 $(b_1\ \cdots\ b_k)$의 값과 모든 $y$에서 같다. 순환치환의 (2)에 의해 길이는 $k$이고, $k = 2$이면 호환이다.

(iv) [[parity-of-a-permutation|치환의 홀짝]]의 (2)에 의해 $\sigma$가 짝치환인 것은 정확히 $|X| - |\operatorname{Orb}(\sigma)|$가 짝수일 때이고, $\Phi_h(\sigma)$가 짝치환인 것은 정확히 $|Y| - |\operatorname{Orb}(\Phi_h(\sigma))|$가 짝수일 때이다. (i)과 (ii)에 의해 이 두 정수는 같다. 따라서 둘은 함께 짝치환이거나 함께 짝치환이 아니고, [[sign-of-a-permutation|치환의 부호]]의 (2)와 부호의 정의에 의해 부호가 같다. [[alternating-group|교대군]]의 정의에 의해 $\sigma \in A_X$이면 $\Phi_h(\sigma) \in A_Y$이다. 거꾸로 $\rho \in A_Y$이면 $\Phi_h$가 전사이므로 $\rho = \Phi_h(\sigma)$인 $\sigma \in S_X$가 있고, 방금 본 것에 의해 $\sigma$는 짝치환이다. 따라서 $\Phi_h(A_X) = A_Y$이다. 교대군의 (1)에 의해 $A_X$는 $S_X$의 부분군이므로, [[group-isomorphism|군의 동형]]의 (3)의 (iv)에 의해 제한한 함수 $A_X \to \Phi_h(A_X) = A_Y$는 동형사상이다.

(v) 군의 동형의 (3)의 (iv)에 의해 $\Phi_h(K)$와 $\Phi_h(H)$는 $S_Y$의 부분군이고, $K \subseteq H$이므로 $\Phi_h(K) \subseteq \Phi_h(H)$이다. $g \in \Phi_h(H)$, $k' \in \Phi_h(K)$이면 $g = \Phi_h(f)$, $k' = \Phi_h(k)$인 $f \in H$, $k \in K$가 있다. 군 준동형의 정의와 (2)에 의해 $gk'g^{-1} = \Phi_h(fkf^{-1})$이고, $K$가 $H$의 정규부분군이므로 [[normal-subgroup|정규부분군]]의 정의에 의해 $fkf^{-1} \in K$이다. 따라서 $gk'g^{-1} \in \Phi_h(K)$이고, $\Phi_h(K)$는 $\Phi_h(H)$의 정규부분군이다.

**(4)** $h = \pi^{-1} : X \to X$는 전단사이고 그 역함수는 $\pi$이므로(역함수의 두 등식), (3)을 $Y = X$, 이 $h$로 쓰면 $\Phi_h(\sigma) = \pi \circ \sigma \circ \pi^{-1} = \pi\sigma\pi^{-1}$이다. $B \subseteq X$이면 $h^{-1}(B) = \{z \in X : \pi^{-1}(z) \in B\}$이고, 이것은 $\pi(B)$와 같다. 실제로 $\pi^{-1}(z) \in B$이면 $z = \pi(\pi^{-1}(z)) \in \pi(B)$이고, $z = \pi(b)$($b \in B$)이면 $\pi^{-1}(z) = b \in B$이다. (3)의 (ii)에서 $y = \pi(x)$로 두면 $h(y) = x$이므로 $O_{\pi\sigma\pi^{-1}}(\pi(x)) = \pi(O_\sigma(x))$이고, 나머지도 (3)의 (ii)이다.

**(5)** $X = \emptyset$이라 하자. $y \in Y$가 있으면 $O_\rho(y)$는 공집합이 아닌 유한집합이므로 $k = |O_\rho(y)|$는 자연수이고 $\operatorname{Orb}_k(\rho) \ne \emptyset$인데, $\operatorname{Orb}(\sigma) = \emptyset$이므로 $|\operatorname{Orb}_k(\sigma)| = 0$이어서 순환형이 같다는 가정에 어긋난다. 따라서 $Y = \emptyset$이고, [[order-of-a-permutation|치환의 위수]]의 (2)에 의해 두 위수는 모두 $1$이다. 같은 이유로 $Y = \emptyset$이면 $X = \emptyset$이다.

$X \ne \emptyset$, $Y \ne \emptyset$이라 하자. 자연수 $k$에 대하여 $k \in \{|O| : O \in \operatorname{Orb}(\sigma)\}$인 것은 정확히 $\operatorname{Orb}_k(\sigma) \ne \emptyset$일 때, 곧 $|\operatorname{Orb}_k(\sigma)| \ne 0$일 때이다. $\rho$에도 같고, 가정에 의해 $|\operatorname{Orb}_k(\sigma)| = |\operatorname{Orb}_k(\rho)|$이므로 두 집합 $\{|O| : O \in \operatorname{Orb}(\sigma)\}$와 $\{|O| : O \in \operatorname{Orb}(\rho)\}$는 같다. 이 집합의 원소는 자연수이다(궤도는 공집합이 아니다). 치환의 위수의 (2)에 의해 두 위수는 같은 집합의 최소공배수로 같다.

**(6)** 궤도 항목의 (4)에 의해 $i_X$의 궤도는 모두 $\{x\}$($x \in X$) 꼴이므로 원소가 둘 이상인 궤도가 없고, (1)에 의해 $|\operatorname{Orb}_1(i_X)| = |X - \operatorname{supp} i_X| = |X - \emptyset| = |X|$이다([[support-of-a-permutation|치환의 받침]]의 (1)).

$\sigma = (a_1\ \cdots\ a_k)$, $A = \{a_1, \dots, a_k\}$라 하자. 순환치환의 (4)에 의해 $a \in A$이면 $O_\sigma(a) = A$이고 $y \notin A$이면 $O_\sigma(y) = \{y\}$이다. 따라서 $\operatorname{Orb}(\sigma) = \{A\} \cup \{\{y\} : y \in X - A\}$이고, 순환치환의 (2)에 의해 $|A| = k \ge 2$이다. 원소가 $k$개인 궤도는 $A$뿐이고, 원소가 하나인 궤도는 $\{y\}$($y \in X - A$)이며, 그 밖의 크기의 궤도는 없다. 순환치환의 (2)에 의해 $\operatorname{supp} \sigma = A$이므로 (1)과 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|\operatorname{Orb}_1(\sigma)| = |X - A| = |X| - k$이다.
:::

## 예시와 반례

:::example[여덟 점 위의 치환의 순환형]
$X = \{1, 2, \dots, 8\}$에서 $\sigma$가 $1, 2, 3, 4, 5, 6, 7, 8$을 차례로 $4, 6, 3, 1, 2, 5, 8, 7$로 보낸다고 합시다. $1 \to 4 \to 1$, $2 \to 6 \to 5 \to 2$, $3 \to 3$, $7 \to 8 \to 7$이므로 궤도는
$$\{1, 4\}, \quad \{2, 5, 6\}, \quad \{3\}, \quad \{7, 8\}$$
이고, 이 넷이 $X$를 덮으므로 궤도는 이것뿐입니다. 순환형은
$$\begin{gathered} |\operatorname{Orb}_1(\sigma)| = 1, \quad |\operatorname{Orb}_2(\sigma)| = 2, \\ |\operatorname{Orb}_3(\sigma)| = 1 \end{gathered}$$
이고, 나머지 $k$에서는 $0$입니다. 순환 분해 $\sigma = (1\ 4)(2\ 6\ 5)(7\ 8)$에는 길이 $2$인 순환치환이 둘, 길이 $3$인 것이 하나 있어 (2)와 맞고, 고정점 $3$은 순환 분해에 나타나지 않지만 (1)에 의해 순환형에는 $|\operatorname{Orb}_1(\sigma)| = 1$로 나타납니다. [[order-of-a-permutation|치환의 위수]]의 (2)에 의해 $\operatorname{ord}(\sigma) = \operatorname{lcm}\{1, 2, 3\} = 6$입니다.
:::

:::example[짝수 네 개 위로 옮기기]
$X = \{1, 2, 3, 4\}$, $Y = \{2, 4, 6, 8\}$이고 $h : Y \to X$가 $h(y) = y/2$라 합시다. $h$는 전단사이고 $h^{-1}(x) = 2x$입니다. (3)의 (iii)에 의해
$$\begin{aligned} \Phi_h\bigl((1\ 2\ 3)\bigr) &= (2\ 4\ 6), \\ \Phi_h\bigl((1\ 3)(2\ 4)\bigr) &= (2\ 6)(4\ 8) \end{aligned}$$
입니다. 둘째 줄은 $\Phi_h$가 준동형이므로 $\Phi_h((1\ 3))\Phi_h((2\ 4))$와 같습니다. 옮긴 치환들도 각각 원래 치환과 순환형이 같고((3)의 (ii)), 짝치환입니다((3)의 (iv)).
:::

:::counterexample[위수와 홀짝이 같지만 순환형이 다른 S₆의 두 치환]
$X = \{1, \dots, 6\}$에서 $\sigma = (1\ 2\ 3)$과 $\rho = (1\ 2\ 3)(4\ 5\ 6)$을 봅시다. 두 순환치환 $(1\ 2\ 3)$, $(4\ 5\ 6)$은 서로소입니다. [[order-of-a-permutation|치환의 위수]]의 (3)에 의해 $\operatorname{ord}(\sigma) = \operatorname{lcm}\{3\} = 3$이고 $\operatorname{ord}(\rho) = \operatorname{lcm}\{3, 3\} = 3$입니다. [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 길이 $3$인 순환치환은 짝치환이고 그 (4)에 의해 짝치환 둘의 곱은 짝치환이므로, 둘 다 짝치환입니다. 그러나 (2)에 의해 $|\operatorname{Orb}_3(\sigma)| = 1$이고 $|\operatorname{Orb}_3(\rho)| = 2$이므로 순환형이 다릅니다. 위수와 홀짝만으로는 순환형이 정해지지 않습니다.
:::

## 확인 질문

:::check[원소가 $5$개인 집합 $X$ 위의 치환 $\sigma$에서 $\operatorname{Orb}_2(\sigma)$가 원소를 $2$개 가지면 $\sigma$의 고정점은 몇 개인가?]
$1$개입니다. 원소가 $2$개인 두 궤도는 서로 다르므로 [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 서로소이고, 그 합집합은 원소가 $4$개입니다. 남은 한 원소 $x$의 궤도는 이 두 궤도와 다르므로(그 원소를 품지 않는다) 그 둘과 서로소이고, $X$에서 그 넷을 뺀 $\{x\}$에 들어가므로 $O_\sigma(x) = \{x\}$입니다. 따라서 $x$는 고정점이고, (1)에 의해 원소가 하나인 궤도의 개수 $1$이 고정점의 개수입니다.
:::

:::check[$X = \{1, 2, 3, 4\}$에서 $\pi = (1\ 2)$, $\sigma = (1\ 3\ 4)$일 때 $\pi\sigma\pi^{-1}$의 궤도는 무엇인가?]
$\{2, 3, 4\}$와 $\{1\}$입니다. (4)에 의해 $\pi\sigma\pi^{-1}$의 궤도는 $\sigma$의 궤도 $\{1, 3, 4\}$, $\{2\}$를 $\pi$로 옮긴 $\pi(\{1, 3, 4\}) = \{2, 3, 4\}$와 $\pi(\{2\}) = \{1\}$입니다. 실제로 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $\pi\sigma\pi^{-1} = (2\ 3\ 4)$입니다.
:::
