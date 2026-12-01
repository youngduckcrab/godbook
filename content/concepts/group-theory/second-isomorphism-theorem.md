---
title: 제2 동형 정리
title_en: Second Isomorphism Theorem
aliases: [다이아몬드 동형 정리, second isomorphism theorem, diamond isomorphism theorem]
kind: theorem
field: group-theory
msc: ["20A05"]
level: undergrad
summary: H가 군 G의 부분군이고 N이 정규부분군이면 HN은 부분군이고 N은 HN의 정규부분군이며, H ∩ N은 H의 정규부분군이고, h(H ∩ N)을 hN으로 보내는 함수는 몫군 H/(H ∩ N)에서 HN/N으로의 동형사상이다.
requires: [set, subset, function, injective-surjective-bijective, group, group-basic-properties, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, left-coset, normal-subgroup, quotient-group, canonical-homomorphism, subgroups-of-a-quotient-group, first-isomorphism-theorem, product-of-subsets-of-a-group, number-groups, subgroup-examples, cyclic-subgroup, euclids-lemma, prime-number, divisibility, symmetric-group, cycle-permutation, alternating-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "11.2절 The Isomorphism Theorems, Theorem 11.12 (Second Isomorphism Theorem) 와 그 증명 p.136–137; 11.4 Exercises, 연습문제 7 (p.139); 10.3 Reading Questions, 1–2 (p.130); 6.1절 Cosets, Example 6.2 (p.75)"
    checked: original
    note: "출처 Theorem 11.12(p.136)는 'H 가 군 G 의 부분군(G 에서 정규일 필요는 없다)이고 N 이 정규부분군이면 HN 은 G 의 부분군이고, H ∩ N 은 H 의 정규부분군이며, H/H ∩ N ≅ HN/N' 이다. 이 항목은 몫을 H/(H ∩ N) 으로 괄호를 쳐 쓴다. 출처의 증명은 HN 이 부분군임을 곱과 역원으로 직접 보이고, H ∩ N 이 H 에서 정규임을 h⁻¹nh 로 보인 뒤, h ↦ hN 이 전사 준동형이고 핵이 H ∩ N 이라는 것과 제1 동형 정리로 끝낸다. 이 항목의 증명도 같은 길이다. 출처는 준동형임을 ϕ(hh′) = hh′N = hNh′N 으로 보이고, 이 항목은 포함 함수와 표준 준동형의 합성으로 보인다. 출처의 증명은 N 이 HN 의 정규부분군이어서 HN/N 이 몫군이라는 것을 따로 적지 않는다. 이 항목은 그것을 (1)에서 대응 정리의 (1)로 보인다. 출처 연습문제 11.4.7(p.139)은 ℤ₂₄ 의 H = ⟨4⟩, N = ⟨6⟩ 에서 HN, H ∩ N 과 두 몫군의 잉여류, 그리고 이 정리의 증명이 주는 대응을 적게 한다. 예시 '$\\mathbb{Z}$에서 $6\\mathbb{Z}$와 $10\\mathbb{Z}$'는 그 연습문제와 같은 종류의 계산이다. 반례 '$S_3$에서 정규가 아닌 $\\{i, (1\\ 2)\\}$로 나누려 하면'의 부분군 {i, (1 2)} 가 S₃ 에서 정규가 아니라는 것은 출처 10.3절 읽기 문제 1–2(p.130, ⟨(1 2)⟩ 의 왼·오른 잉여류를 만들고 정규인지 묻는다)와 Example 6.2(p.75, 그 부분군의 왼·오른 잉여류가 다르다)와 같은 대상, 같은 결론이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(교환자 집합 기호를 Comm 으로 바꿈, 제2 동형 정리 메모의 출처 주장 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며, $H$가 $G$의 [[subgroup|부분군]]이고 $N$이 $G$의 [[normal-subgroup|정규부분군]]이라 하자. $HN = \{hn : h \in H,\ n \in N\}$은 [[product-of-subsets-of-a-group|부분집합의 곱]]의 것이고, 왼쪽 잉여류는 [[left-coset|잉여류]], 몫군은 [[quotient-group|몫군]], 동형사상과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. $H$는 $G$에서 정규부분군이 아니어도 된다.

1. (두 몫군이 뜻을 갖는다) $HN$은 $G$의 부분군이고 $H \cup N \subseteq HN$이다. $N$은 군 $HN$의 정규부분군이고, 각 $x \in HN$에서 군 $HN$ 안에서 만든 $N$의 왼쪽 잉여류는 $G$ 안에서 만든 $xN$과 같다. 또 $H \cap N$은 군 $H$의 정규부분군이다. 따라서 몫군 $HN/N$과 $H/(H \cap N)$이 있다.
2. (제2 동형 정리) 함수 $\sigma : H/(H \cap N) \to HN/N$으로서 모든 $h \in H$에서
   $$\sigma\bigl(h(H \cap N)\bigr) = hN$$
   인 것이 정확히 하나 있고, $\sigma$는 군 $H/(H \cap N)$에서 군 $HN/N$으로의 동형사상이다. 따라서
   $$H/(H \cap N) \cong HN/N$$
   이다. 여기서 $h(H \cap N)$은 군 $H$ 안에서 만든 왼쪽 잉여류이다.
3. (표현) $HN/N = \{hN : h \in H\}$이다. 곧 $HN/N$의 모든 원소는 $H$의 원소를 대표로 갖는다.
4. (유한한 경우) $H$가 유한집합이면 $HN/N$은 유한집합이고 $|HN/N| = |H/(H \cap N)|$이다.
:::

:::english
Let $G$ be a group with identity $e$, let $H$ be a subgroup of $G$, and let $N$ be a normal subgroup of $G$. $HN = \{hn : h \in H,\ n \in N\}$ is as in the entry on products of subsets, and left cosets, quotient groups, isomorphisms and $\cong$ are as in the corresponding entries. $H$ need not be a normal subgroup of $G$.

1. (Both quotient groups make sense) $HN$ is a subgroup of $G$ and $H \cup N \subseteq HN$. $N$ is a normal subgroup of the group $HN$, and for each $x \in HN$ the left coset of $N$ formed in the group $HN$ equals $xN$ formed in $G$. Moreover, $H \cap N$ is a normal subgroup of the group $H$. Hence the quotient groups $HN/N$ and $H/(H \cap N)$ exist.
2. (Second Isomorphism Theorem) There is exactly one function $\sigma : H/(H \cap N) \to HN/N$ such that
   $$\sigma\bigl(h(H \cap N)\bigr) = hN$$
   for every $h \in H$, and $\sigma$ is an isomorphism from the group $H/(H \cap N)$ to the group $HN/N$. Hence
   $$H/(H \cap N) \cong HN/N.$$
   Here $h(H \cap N)$ is the left coset formed in the group $H$.
3. (Representatives) $HN/N = \{hN : h \in H\}$. That is, every element of $HN/N$ has a representative in $H$.
4. (Finite case) If $H$ is a finite set, then $HN/N$ is a finite set and $|HN/N| = |H/(H \cap N)|$.
:::

## 직관

$HN$의 원소 $hn$을 $N$으로 나눈 잉여류 $hnN$은 $hN$과 같습니다. $N$으로 나누면 $N$ 쪽의 성분은 사라지고 $H$ 쪽만 남는다는 것이고, 이것이 (3)입니다. 그런데 서로 다른 $h$, $h'$이 같은 잉여류 $hN = h'N$을 줄 수도 있습니다. 그런 일은 정확히 $h^{-1}h'$이 $N$에 들 때, 곧 $h$와 $h'$이 $H \cap N$만큼 차이 날 때 일어납니다. 그래서 $H$에서 $H \cap N$만큼 차이 나는 것을 같게 본 $H/(H \cap N)$이 $HN/N$과 같은 군이 됩니다.

비유로, 시계판을 생각할 수 있습니다. 시각을 $4$시간 간격으로만 고를 수 있고($H = 4\mathbb{Z}$), $6$시간마다 한 바퀴 도는 시계판에 올린다고 합시다($N = 6\mathbb{Z}$로 나누는 것). 바늘이 가리킬 수 있는 눈금은 $0$, $4$, $8 \to 2$의 셋이고, 이것이 $HN/N$입니다. 두 시각이 같은 눈금을 가리키는 것은 차이가 $6$의 배수이면서 $4$의 배수일 때, 곧 $H \cap N = 12\mathbb{Z}$에 들 때이므로 눈금은 $H/(H \cap N)$의 원소와 하나씩 짝지어집니다.

$N \subseteq H$이면 $HN = H$, $H \cap N = N$이어서 정리는 $H/N \cong H/N$이 되고, $H \cap N = \{e\}$이면 $H \cong HN/N$이 됩니다(아래 확인 질문).

## 증명

:::idea
$H$의 원소 $h$를 $hN \in HN/N$으로 보내는 함수는 포함 함수와 표준 준동형의 합성이라 준동형이다. 이것은 전사이고(모든 $hnN$이 $hN$이다) 핵은 $H \cap N$이다. 제1 동형 정리를 쓴다.
:::

:::hint
$x = hn \in HN$이면 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (2)에 의해 $xN = h(nN)$이고, [[left-coset|잉여류]]의 (5)에 의해 $nN = N$이다.
:::

:::hint
$h \in H$에서 $hN = N$인 것은 정확히 $h \in N$일 때이다.
:::

:::proof
아래에서 "곱의 ($k$)"는 [[product-of-subsets-of-a-group|부분집합의 곱]]의 ($k$), "잉여류의 ($k$)"는 [[left-coset|잉여류]]의 ($k$), "대응 정리의 ($k$)"는 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 ($k$)이다.

**(1)** 곱의 (6)에 의해 $HN$은 $G$의 부분군이고, 곱의 (4)에 의해 $H \cup N \subseteq HN$이다. 특히 $N \subseteq HN$이므로 대응 정리의 (1)에 의해 $N$은 군 $HN$의 정규부분군이고, 각 $x \in HN$에서 군 $HN$ 안에서 만든 $N$의 왼쪽 잉여류는 $G$ 안에서 만든 $xN$과 같으며, 몫군 $HN/N$은 집합으로 $\{xN : x \in HN\}$이다. [[normal-subgroup|정규부분군]]의 (6)에 의해 $H \cap N$은 군 $H$의 정규부분군이다. 따라서 [[quotient-group|몫군]]의 (2)에 의해 두 몫군이 있다.

**(3)** $h \in H$이면 $h \in HN$이므로 $hN \in HN/N$이다. 거꾸로 $P \in HN/N$이면 $P = xN$인 $x \in HN$이 있고, $x = hn$인 $h \in H$, $n \in N$이 있다. 곱의 (2)에 의해 $xN = (hn)N = h(nN)$이고, 잉여류의 (5)에 의해 $nN = N$이므로 $P = hN$이다.

**(2)** *준동형 $\rho$.* [[group-homomorphism|군 준동형]]의 (5)의 (i)에 의해 포함 함수 $H \to G$는 준동형이고, 그 값은 모두 $HN$에 들므로 같은 항목의 (5)의 (ii)에 의해 포함 함수 $\iota : H \to HN$은 군 $H$에서 군 $HN$으로의 준동형이다. 군 $HN$과 그 정규부분군 $N$에 대한 [[canonical-homomorphism|표준 준동형]] $\pi : HN \to HN/N$은 그 항목의 (1)에 의해 준동형이고, (1)에 의해 $x \in HN$에서 $\pi(x) = xN$이다. 군 준동형의 (4)에 의해 $\rho = \pi \circ \iota : H \to HN/N$은 준동형이고, 모든 $h \in H$에서 $\rho(h) = hN$이다.

*전사.* (3)에 의해 $HN/N$의 모든 원소는 어떤 $h \in H$의 $hN = \rho(h)$이다.

*핵.* 몫군의 (2)에 의해 $HN/N$의 항등원은 $N$이다. $h \in H$에서 $\rho(h) = N$, 곧 $hN = N$인 것은 잉여류의 (5)에 의해 정확히 $h \in N$일 때이다. 따라서 $\operatorname{Ker} \rho = \{h \in H : h \in N\} = H \cap N$이다.

*제1 동형 정리.* [[first-isomorphism-theorem|제1 동형 정리]]의 (1)과 (3)을 전사 준동형 $\rho : H \to HN/N$에 쓰면, 함수 $\sigma : H/(H \cap N) \to HN/N$으로서 모든 $h \in H$에서 $\sigma(h(H \cap N)) = \rho(h) = hN$인 것이 정확히 하나 있고, $\sigma$는 군 $H/(H \cap N)$에서 군 $HN/N$으로의 동형사상이다. 그 정리의 진술에서 $H/\operatorname{Ker} \rho$는 군 $H$의 몫군이므로 $h(H \cap N)$은 군 $H$ 안에서 만든 잉여류이다.

**(4)** $H$가 유한집합이면 $H$는 유한군이고 [[quotient-group|몫군]]의 (5)에 의해 $H/(H \cap N)$은 유한군이다. (2)의 동형사상 $\sigma$와 [[group-isomorphism|군의 동형]]의 (3)의 (iii)에 의해 $HN/N$도 유한군이고 $|HN/N| = |H/(H \cap N)|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 $6\mathbb{Z}$와 $10\mathbb{Z}$]
[[number-groups|수로 이루어진 군]]의 $(\mathbb{Z}, +)$에서 $H = 6\mathbb{Z}$, $N = 10\mathbb{Z}$라 합시다. [[subgroup-examples|부분군의 예]]의 (1)에 의해 둘 다 부분군이고, $(\mathbb{Z}, +)$는 아벨군이므로 [[normal-subgroup|정규부분군]]의 (3)에 의해 $N$은 정규부분군입니다. 덧셈 표기이므로 $HN$은 $H + N$입니다.

*$H + N = 2\mathbb{Z}$.* $6a + 10b = 2(3a + 5b)$이므로 $H + N \subseteq 2\mathbb{Z}$입니다. 거꾸로 $2 = 6 \cdot 2 + 10 \cdot (-1) \in H + N$이고 $H + N$은 (1)에 의해 부분군이므로 [[cyclic-subgroup|순환 부분군]]의 (2)와 (5)에 의해 $2\mathbb{Z} = \langle 2 \rangle \subseteq H + N$입니다.

*$H \cap N = 30\mathbb{Z}$.* $30k = 6(5k) = 10(3k)$이므로 $30\mathbb{Z} \subseteq H \cap N$입니다. 거꾸로 $x = 6a = 10b$이면 $3a = 5b$이므로 $5 \mid 3a$이고, $5$는 소수이며 $5 \nmid 3$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $5 \mid a$입니다. $a = 5c$로 쓰면 $x = 30c \in 30\mathbb{Z}$입니다.

(2)에 의해 $h + 30\mathbb{Z}$를 $h + 10\mathbb{Z}$로 보내는 $\sigma : 6\mathbb{Z}/30\mathbb{Z} \to 2\mathbb{Z}/10\mathbb{Z}$는 동형사상입니다. 예를 들어 $\sigma(12 + 30\mathbb{Z}) = 12 + 10\mathbb{Z} = 2 + 10\mathbb{Z}$입니다($12 - 2 = 10$). (3)이 말하듯 $2\mathbb{Z}/10\mathbb{Z}$의 원소 $2 + 10\mathbb{Z}$는 $6\mathbb{Z}$의 원소 $12$를 대표로 가집니다.
:::

:::counterexample[$S_3$에서 정규가 아닌 $\{i, (1\ 2)\}$로 나누려 하면]
$G = S_3$, $H = A_3$이고 $N$ 자리에 $K = \{i, (1\ 2)\}$를 놓아 봅시다. [[alternating-group|교대군]]의 (1)에 의해 $A_3$이 정규부분군이므로 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $A_3K = KA_3$는 부분군입니다. 이 집합은 $A_3 = A_3\{i\}$와 $(1\ 2)A_3 = \{(1\ 2)\}A_3$를 품으므로 교대군의 (7)에 의해 $S_3$ 전체입니다. 그러나 $K$는 $S_3$의 정규부분군이 아닙니다. [[cycle-permutation|순환치환]]의 (5)에 의해 $(1\ 3)^{-1} = (1\ 3)$이고, $(1\ 3)(1\ 2)(1\ 3)$은 $1 \to 3 \to 3 \to 1$, $2 \to 2 \to 1 \to 3$, $3 \to 1 \to 2 \to 2$이므로 $(2\ 3) \notin K$입니다. [[quotient-group|몫군]]의 (1)에 의해 $S_3$의 연산은 $\sim_K$와 호환되지 않아 $A_3K/K = S_3/K$에는 몫군의 연산이 없습니다. 정리에서 $N$이 정규부분군이라는 가정은 몫군 $HN/N$을 정하는 데 쓰입니다.
:::

## 확인 질문

:::check[$H \cap N = \{e\}$이면 (2)는 무엇을 말하는가?]
$H \cong HN/N$입니다. [[first-isomorphism-theorem|제1 동형 정리]]의 (4)의 (i)에 의해 $H/\{e\} \cong H$이고 동형사상은 $\{h\}$를 $h$로 보내므로, (2)의 $\sigma$와 합성하면([[group-isomorphism|군의 동형]]의 (2)) $h$를 $hN$으로 보내는 함수가 $H$에서 $HN/N$으로의 동형사상입니다.
:::

:::check[$N \subseteq H$이면 (2)는 무엇을 말하는가?]
$HN = H$이고 $H \cap N = N$이므로 $\sigma$는 $H/N$의 원소 $hN$을 $hN$으로 보내는 항등함수입니다. $HN = H$는 부분집합의 곱의 (3)과 (1)에서 $HN \subseteq HH = H$, 그리고 (1)의 $H \subseteq HN$으로 나옵니다.
:::
