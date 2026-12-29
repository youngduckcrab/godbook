---
title: 프라티니 논법
title_en: The Frattini Argument
aliases: [프라티니 보조정리, 프라티니 논증, Frattini argument, Frattini lemma, "Frattini's argument"]
kind: lemma
field: group-theory
msc: ["20D20", "20D25"]
level: undergrad
summary: 유한군 G 의 정규부분군 N 과 N 의 실로우 p-부분군 P 가 있으면, G 는 N 과 P 의 정규화 부분군의 곱이다. N 의 실로우 부분군들이 N 안에서 이미 모두 켤레이기 때문이다. 따라서 실로우 부분군의 정규화 부분군을 품는 부분군은 자기 자신이 자기의 정규화 부분군이다.
requires: [group, subgroup, normal-subgroup, lagrange-theorem, quotient-group, group-action-examples, product-of-subsets-of-a-group, second-isomorphism-theorem, centralizer-and-normalizer, sylow-subgroup, second-sylow-theorem, prime-number, subgroup-examples, symmetric-group, alternating-group, cycle-permutation, conjugate-of-a-cycle]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.4절 Exercises, 연습문제 21 The Frattini Lemma (p.188), 연습문제 4 (p.187)"
    checked: original
    note: "출처 연습문제 21 은 (1)을 증명하라는 문제이다. 연습문제 4 는 유한군 G 의 실로우 p-부분군 H 가 N(H) 안의 하나뿐인 실로우 p-부분군임을 보이게 한다."
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, Lemma (lem:Frattini_argument), schur_zassenhaus.tex:54–70, 정리 (thm:Frattini)의 증명 218–227"
    checked: original
    note: "(1)의 진술과 증명은 이것과 같은 길이다. 출처는 이것을 써서 프라티니 부분군이 멱영군임을 보인다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, June 2020, Section I: Group Theory, Problem 3, main.ptx:26240–26297"
    checked: original
    note: "출처는 실로우 p-부분군 P 에 대하여 P 의 정규화 부분군의 정규화 부분군이 다시 P 의 정규화 부분군임을 보이게 한다. (2)의 마지막 등식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이며 $p$가 [[prime-number|소수]]라 하자. 실로우 $p$-부분군과 $\operatorname{Syl}_p(G)$는 [[sylow-subgroup|실로우 p-부분군]], 정규화 부분군 $N_G(P)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]], 부분집합의 곱은 [[product-of-subsets-of-a-group|부분집합의 곱]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다. $N$이 $G$의 부분군이고 $P$가 $N$의 부분군이면 $N_N(P) = N \cap N_G(P)$이다. $p$가 $|N|$을 나누지 않아도 되며, 그때 $\operatorname{Syl}_p(N) = \{\{e\}\}$이다.

1. (프라티니 논법) $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 $P \in \operatorname{Syl}_p(N)$이면
   $$G = N \cdot N_G(P)$$
   이다. 곧 모든 $g \in G$는 $n \in N$과 $h \in N_G(P)$의 곱 $g = nh$로 쓸 수 있다.
2. (실로우 부분군의 정규화 부분군을 품는 부분군) $P \in \operatorname{Syl}_p(G)$이고 $H$가 $N_G(P) \subseteq H$인 $G$의 부분군이면 $N_G(H) = H$이다. 특히 $N_G(N_G(P)) = N_G(P)$이다.
3. (지표) (1)의 조건에서 $[G : N] = [N_G(P) : N_N(P)]$이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and let $p$ be a prime. Sylow $p$-subgroups and $\operatorname{Syl}_p(G)$, the normalizer $N_G(P)$, the product of subsets and the index are those of the corresponding entries. If $N$ is a subgroup of $G$ and $P$ is a subgroup of $N$, then $N_N(P) = N \cap N_G(P)$. The prime $p$ need not divide $|N|$, and in that case $\operatorname{Syl}_p(N) = \{\{e\}\}$.

1. (Frattini argument) If $N$ is a normal subgroup of $G$ and $P \in \operatorname{Syl}_p(N)$, then $G = N \cdot N_G(P)$. That is, every $g \in G$ can be written as a product $g = nh$ with $n \in N$ and $h \in N_G(P)$.
2. (Subgroups containing the normalizer of a Sylow subgroup) If $P \in \operatorname{Syl}_p(G)$ and $H$ is a subgroup of $G$ with $N_G(P) \subseteq H$, then $N_G(H) = H$. In particular $N_G(N_G(P)) = N_G(P)$.
3. (Index) Under the hypotheses of (1), $[G : N] = [N_G(P) : N_N(P)]$.
:::

## 직관

$g \in G$로 $P$를 옮기면 $gPg^{-1}$이 됩니다. $N$이 정규이므로 이것은 여전히 $N$ 안의 실로우 $p$-부분군입니다. 그런데 $N$의 실로우 $p$-부분군들은 $N$의 원소만으로도 서로 옮겨집니다. 그러니 $g$가 한 일을 $N$의 원소 $n$이 대신할 수 있고, 둘의 차이 $n^{-1}g$는 $P$를 제자리에 둡니다. 이것이 (1)의 전부입니다.

이 논법은 "$G$가 어떤 집합에 작용하고, 부분군 $N$이 이미 그 집합의 모든 점을 서로 옮긴다면, $G$는 $N$과 한 점의 안정자로 채워진다"는 일반적인 생각을 실로우 부분군에 쓴 것입니다. $N$이 정규라는 가정은 $gPg^{-1}$이 $N$ 밖으로 나가지 않게 하는 데에, $P$가 실로우 부분군이라는 가정은 $N$ 안에서 모두 켤레라는 데에 쓰입니다.

## 증명

:::idea
$gPg^{-1}$과 $P$는 둘 다 $N$의 실로우 $p$-부분군이므로 $N$ 안에서 켤레이다.
:::

:::hint
(2)는 군 $N_G(H)$와 그 정규부분군 $H$에 (1)을 씁니다.
:::

:::proof
**(1)** $g \in G$라 하자. $N$이 정규부분군이므로 $gPg^{-1} \subseteq gNg^{-1} = N$이고, $gPg^{-1}$은 원소의 개수가 $|P|$인 $N$의 부분군이므로 $gPg^{-1} \in \operatorname{Syl}_p(N)$이다. [[second-sylow-theorem|실로우 제2 정리]]의 (2)를 군 $N$에 쓰면 $nPn^{-1} = gPg^{-1}$인 $n \in N$이 있다. $h = n^{-1}g$로 두면 $hPh^{-1} = n^{-1}(gPg^{-1})n = P$이므로 $h \in N_G(P)$이고 $g = nh$이다.

**(2)** $K = N_G(H)$라 하자. 중심화 부분군과 정규화 부분군의 (3)에 의해 $H$는 군 $K$의 정규부분군이다. $P \subseteq N_G(P) \subseteq H$이므로 실로우 p-부분군의 (7)에 의해 $P \in \operatorname{Syl}_p(H)$이다. (1)을 군 $K$와 정규부분군 $H$에 쓰면 $K = H \cdot N_K(P)$이고, $N_K(P) \subseteq N_G(P) \subseteq H$이므로 $K \subseteq HH = H$이다. $H \subseteq K$이므로 $K = H$이다.

**(3)** 부분집합의 곱의 (6)과 (1)에 의해 $N_G(P) \cdot N = N \cdot N_G(P) = G$이다. [[second-isomorphism-theorem|제2 동형 정리]]의 (4)를 부분군 $N_G(P)$와 정규부분군 $N$에 쓰면 $|G/N| = |N_G(P)/(N_G(P) \cap N)|$이고 $N_G(P) \cap N = N_N(P)$이다.
:::

## 예시와 반례

:::example[$S_4$와 $A_4$, 길이 $3$인 순환치환]
$G = S_4$, $N = A_4$, $P = \langle (1\ 2\ 3) \rangle$으로 둡니다. $|A_4| = 12 = 3 \cdot 4$이므로 $P \in \operatorname{Syl}_3(A_4)$입니다. $\sigma \in N_{S_4}(P)$이면 $\sigma(1\ 2\ 3)\sigma^{-1}$은 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 받침이 $\{\sigma(1), \sigma(2), \sigma(3)\}$인 순환치환이고 $P$에 속하므로, 이 집합은 $\{1, 2, 3\}$이고 $\sigma(4) = 4$입니다. 거꾸로 $\sigma(4) = 4$이면 $\sigma(1\ 2\ 3)\sigma^{-1}$은 $\{1, 2, 3\}$ 위의 길이 $3$인 순환치환이므로 $P$에 속합니다. 따라서 $N_{S_4}(P)$는 $4$를 고정하는 치환 전체이고 원소가 $6$개입니다. 그 가운데 짝치환은 $3$개이므로 $N_{A_4}(P) = P$입니다.

(3)의 두 쪽은 $[S_4 : A_4] = 2$와 $6 / 3 = 2$로 같습니다. (1)은 $S_4$의 모든 원소가 짝치환과 $4$를 고정하는 치환의 곱이라고 말합니다.
:::

:::counterexample[$P$가 실로우 부분군이 아닌 경우]
$G = S_4$, $N = V$라 하고 $Q = \{i, (1\ 2)(3\ 4)\}$로 둡니다. $V$는 [[alternating-group|교대군]]의 (6)의 원소가 $4$개인 정규부분군이고, $Q$는 $V$의 $2$-부분군이지만 실로우 $2$-부분군이 아닙니다($V$의 실로우 $2$-부분군은 $V$ 자신입니다). $V$는 아벨군이므로 $V \subseteq N_{S_4}(Q)$이고, 따라서 $V \cdot N_{S_4}(Q) = N_{S_4}(Q)$입니다. 그런데 $\sigma = (2\ 3)$이면 $\sigma(1\ 2)(3\ 4)\sigma^{-1} = (1\ 3)(2\ 4) \notin Q$이므로 $\sigma \notin N_{S_4}(Q)$입니다. 곱이 $S_4$가 되지 못합니다. $Q$를 $\{i, (1\ 3)(2\ 4)\}$로 옮기는 일은 $V$의 원소로는 할 수 없습니다.
:::

## 확인 질문

:::check[(1)의 조건에서 $N_G(P) \subseteq N$이면 무엇을 알 수 있는가?]
$N = G$입니다. (1)에 의해 $G = N \cdot N_G(P) \subseteq NN = N$입니다. (3)으로도 $N_N(P) = N_G(P)$이므로 $[G : N] = 1$을 얻습니다.
:::

:::check[$p$가 $|N|$을 나누지 않으면 (1)은 무엇을 말하는가?]
새로운 것을 말하지 않습니다. 이때 $P = \{e\}$이고 $N_G(P) = G$이므로 (1)은 $G = N \cdot G$가 됩니다. $p$가 $|N|$을 나누어도 $P$가 $G$의 정규부분군이면 $N_G(P) = G$라서 마찬가지입니다.
:::
