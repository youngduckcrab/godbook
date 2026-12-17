---
title: 순환 가군은 사슬군의 직합 성분
title_en: Cycles Form a Direct Summand
aliases: [갈라짐 보조정리, 자유 가군으로의 전사는 갈라진다, 순환은 직합 성분, splitting lemma, surjection onto a free module splits, cycles form a direct summand]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "13C10"]
level: undergrad
summary: "자유 가군으로 가는 전사 준동형 φ : M → F 에는 φ∘s = i_F 인 준동형 s 가 있고, 그런 s 마다 M 은 Ker φ 와 Ran s 의 내부 직합이며 φ 는 Ran s 에서 F 로의 동형사상이 된다(갈라짐 보조정리). 이것을 유클리드 정역 계수의 단체 복합체에 쓰면, p-순환과 경계는 자유 가군이고, p-사슬군은 p-순환 가군과 ∂_p 가 (p−1)-경계 가군 위로 동형으로 보내는 부분가군의 내부 직합이다. 따라서 p-순환 가군과 (p−1)-경계 가군의 자유 계수의 합은 p-단체의 개수이다."
requires: [set, function, finite-set, finite-preimages-lemma, abstract-simplicial-complex, module, module-homomorphism, submodule, sum-and-intersection-of-submodules, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, euclidean-domain, field, submodules-of-free-module-over-euclidean-domain, rank-of-free-module-over-a-domain, dimension-over-a-field, chain-group, boundary-map, cycles-and-boundaries, quotient-module]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.4 소절, Theorem 4.1.13, p.60; Theorem 4.1.15, p.61; Theorem 4.1.15 의 Outline of Proof, p.62 (postol.txt:3026–3027, 3091–3105, 3108–3146); 3.2 절, Theorem 3.2.5 와 그 증명, Corollary 3.2.6, p.40 (postol.txt:2076–2116)"
    checked: original
    note: "출처 Theorem 4.1.15 는 각 C_p 가 유한 계수의 자유 아벨군인 사슬 복합체에서 C_p = U_p ⊕ V_p ⊕ W_p 인 부분군이 있다고 진술한다. Outline of Proof 는 Step 2 에서 ∂_p 의 행렬이 스미스 표준형이 되는 기저 e_1, …, e_n 을 잡고 e_{k+1}, …, e_n 이 Z_p 의 기저라는 것을 Munkres 가 보인다고 적으며, Step 3 에서 U_p 를 e_1, …, e_k 가 생성하는 군으로 두어 C_p = U_p ⊕ Z_p 를 얻는다. W_p 가 Z_p 의 직합 성분이라는 것은 Munkres 를 가리킨다. 이 항목의 (2)는 C_p 를 Z_p 와 부분가군 U 의 직합으로 나누는 것이고, 스미스 표준형 대신 (1)의 갈라짐으로 U 를 얻는다. Theorem 4.1.13 은 자유 아벨군의 부분군이 자유이고 계수가 작거나 같다고 증명 없이 진술한다(4.1.4 소절 첫머리는 이 소절이 Munkres 의 계산 방법을 간추린 것이라고 밝힌다). 이 항목의 (2)의 (i)은 그것을 가군 강의의 항목으로 쓴다. 3.2 절의 Theorem 3.2.5 는 짧은 완전열 0 → A_1 → A_2 → A_3 → 0 에서 열이 갈라진다는 것과 ψ ∘ j = i_{A_3} 인 j : A_3 → A_2 가 있다는 것이 동치라고 진술하고, (3)에서 (1)로 가는 증명은 x = (x − j(ψ(x))) + j(ψ(x)) 로 나누어 A_2 = (ker ψ) ⊕ j(A_3) 를 보인다. Corollary 3.2.6 은 A_3 이 자유 아벨군이면 기저 원소 e 마다 ψ⁻¹(e) 의 원소를 하나 골라 j(e) 로 두어 열이 갈라진다고 증명한다. 이 항목의 (1)의 (ii)가 Theorem 3.2.5 의 그 분해와 같은 길이고, (1)의 (i)은 기저 원소마다 원상을 고르는 대신 유한 열의 원상 보조정리로 원상의 열을 얻는다."
  - ref: robins-algebraic-topology
    loc: "Smith normal form for homology 소절, arxiv_version.tex:878–879"
    checked: original
    note: "출처는 경계 행렬 A_k 의 스미스 표준형 D_k 에서 경계군 B_k 의 계수가 D_{k+1} 의 영이 아닌 행의 개수 l_{k+1} 이고, 순환군 Z_k 의 계수가 D_k 의 영인 열의 개수 m_k − l_k 라고 적는다. 이 항목의 (3)의 (i)이 Z_p 의 자유 계수와 B_{p−1} 의 자유 계수의 합이 p-단체의 개수 m_p 라는 꼴로 같은 셈을 한다."
  - ref: stacks-project-homology
    loc: "Abelian categories 절, Definition 010F, Lemma 010G, homology.tex:775–806"
    checked: original
    note: "출처 Definition 010F 는 아벨 범주의 짧은 완전열 0 → A → B → C → 0 이 갈라진다는 것을 정의하고, Lemma 010G 의 (1)은 B → C 의 오른쪽 역사상 s : C → B 가 주어지면 그 열을 갈라지게 하는 π : B → A 가 하나뿐이라고 진술한다. 이 항목의 (1)의 (ii)는 가군에서 오른쪽 역 s 로 M 을 Ker φ 와 Ran s 의 내부 직합으로 나누는 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 스미스 표준형 계산과 RP2 의 H1 을 프로그램으로 확인"
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-가군과 영가군은 그 항목의 것, $R$-준동형, 동형사상, 항등함수 $i_M$, $\cong$, 제한 $\varphi|_N$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. 부분가군은 [[submodule|부분가군]]의 것, 부분가군의 합 $N + P$는 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. 직합 $\oplus$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이고, 유클리드 정역은 [[euclidean-domain|유클리드 정역]]의 것, 정역 위 자유 가군의 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. 단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것이다.

1. (갈라짐 보조정리) $M$, $F$가 $R$-가군이고, $n$이 $0$ 이상인 정수이며 $F$에 길이 $n$인 기저 $f_1, \dots, f_n$이 있고, $\varphi : M \to F$가 전사인 $R$-준동형이라 하자.
   - (i) $\varphi \circ s = i_F$인 $R$-준동형 $s : F \to M$이 있다.
   - (ii) $s : F \to M$이 $\varphi \circ s = i_F$인 $R$-준동형이면, $s$는 단사이고, $M$은 두 부분가군 $\operatorname{Ker} \varphi$와 $\operatorname{Ran} s$의 내부 직합이다. 또 제한 $\varphi|_{\operatorname{Ran} s}$를 함수 $\operatorname{Ran} s \to F$로 본 것은 동형사상이고, 모든 $y \in F$에서 그 역함수의 $y$에서의 값은 $s(y)$이다. 따라서 $\operatorname{Ran} s \cong F$이다.
   - (iii) $M \cong \operatorname{Ker} \varphi \oplus F$이다.
2. (사슬군의 나눔) $D$가 유클리드 정역이고, $K$가 단체 복합체이며 $p$가 정수라 하자.
   - (i) $Z_p(K; D)$와 $B_p(K; D)$는 자유 가군이고, 각각 길이가 $|K^{(p)}|$ 이하인 기저를 갖는다.
   - (ii) $C_p(K; D)$의 부분가군 $U$로서, $C_p(K; D)$가 $Z_p(K; D)$와 $U$의 내부 직합이고, 제한 $\partial_p|_U$를 함수 $U \to B_{p-1}(K; D)$로 본 것이 동형사상인 것이 있다. 특히 $U \cong B_{p-1}(K; D)$이다.
3. (자유 계수) (2)의 $D$, $K$, $p$에 대하여 다음이 성립한다.
   - (i) $Z_p(K; D)$의 자유 계수와 $B_{p-1}(K; D)$의 자유 계수의 합은 $|K^{(p)}|$이다.
   - (ii) $B_p(K; D)$의 자유 계수는 $Z_p(K; D)$의 자유 계수 이하이다.
   - (iii) $D$가 [[field|체]] $F$이면 (i), (ii)의 자유 계수는 [[dimension-over-a-field|체 위의 차원]]이고, $\dim_F Z_p(K; F) + \dim_F B_{p-1}(K; F) = |K^{(p)}|$이다.
:::

:::english
$R$ is a commutative ring with unity in the sense of the entry on modules; $R$-modules and the zero module are as there, and $R$-homomorphisms, isomorphisms, identity maps $i_M$, $\cong$ and restrictions $\varphi|_N$ are as in the entry on module homomorphisms. Submodules, sums $N + P$ of submodules, $\operatorname{Ker}$ and $\operatorname{Ran}$, direct sums $\oplus$, internal direct sums, bases, free modules, Euclidean domains and the free rank of a free module over a domain are as in the corresponding entries. Simplicial complexes and $K^{(p)}$, chain groups $C_p(K; R)$, boundary maps $\partial_p$, and $Z_p(K; R)$, $B_p(K; R)$ are as in the entries on simplicial complexes, chain groups, boundary maps, and cycles and boundaries.

1. (Splitting lemma) Let $M$, $F$ be $R$-modules, let $n \ge 0$ be an integer such that $F$ has a basis $f_1, \dots, f_n$ of length $n$, and let $\varphi : M \to F$ be a surjective $R$-homomorphism.
   - (i) There is an $R$-homomorphism $s : F \to M$ with $\varphi \circ s = i_F$.
   - (ii) If $s : F \to M$ is an $R$-homomorphism with $\varphi \circ s = i_F$, then $s$ is injective and $M$ is the internal direct sum of the submodules $\operatorname{Ker} \varphi$ and $\operatorname{Ran} s$. Moreover the restriction $\varphi|_{\operatorname{Ran} s}$, viewed as a function $\operatorname{Ran} s \to F$, is an isomorphism whose inverse takes the value $s(y)$ at each $y \in F$. Hence $\operatorname{Ran} s \cong F$.
   - (iii) $M \cong \operatorname{Ker} \varphi \oplus F$.
2. (Splitting the chain group) Let $D$ be a Euclidean domain, $K$ a simplicial complex and $p$ an integer.
   - (i) $Z_p(K; D)$ and $B_p(K; D)$ are free modules, each with a basis of length at most $|K^{(p)}|$.
   - (ii) There is a submodule $U$ of $C_p(K; D)$ such that $C_p(K; D)$ is the internal direct sum of $Z_p(K; D)$ and $U$, and the restriction $\partial_p|_U$, viewed as a function $U \to B_{p-1}(K; D)$, is an isomorphism. In particular $U \cong B_{p-1}(K; D)$.
3. (Free ranks) For $D$, $K$, $p$ as in (2):
   - (i) The free rank of $Z_p(K; D)$ plus the free rank of $B_{p-1}(K; D)$ equals $|K^{(p)}|$.
   - (ii) The free rank of $B_p(K; D)$ is at most the free rank of $Z_p(K; D)$.
   - (iii) If $D$ is a field $F$, the free ranks in (i) and (ii) are dimensions, and $\dim_F Z_p(K; F) + \dim_F B_{p-1}(K; F) = |K^{(p)}|$.
:::

## 직관

$\varphi : M \to F$가 전사이면 $F$의 원소마다 원상이 있습니다. $F$가 자유 가군이면 기저의 원소마다 원상을 하나씩 정해 두기만 하면 기저의 보편 성질로 준동형 $s$가 생기고, $s$는 $F$를 $M$ 안에 그대로 옮겨 놓습니다. 그러면 $M$의 원소 $x$는 "$\varphi$가 보는 부분" $s(\varphi(x))$와 "$\varphi$가 보지 못하는 부분" $x - s(\varphi(x)) \in \operatorname{Ker} \varphi$로 한 가지 방법으로만 나뉩니다. 기저의 원소가 유한 개이므로 원상을 정하는 일은 유한 번의 일입니다.

$F$가 자유 가군이 아니면 이것이 깨질 수 있습니다(아래 반례). 사슬군에서는 $\partial_p$가 $C_p$에서 $(p-1)$-경계 가군 $B_{p-1}$ 위로 가는 전사이고, 계수가 유클리드 정역이면 $B_{p-1}$은 자유 가군 $C_{p-1}$의 부분가군이라 자유 가군입니다. 그래서 $C_p$는 순환 가군 $Z_p = \operatorname{Ker} \partial_p$와, $\partial_p$가 $B_{p-1}$과 똑같이 옮겨 놓는 부분 $U$로 나뉘고, 자유 계수를 세면 $p$-단체의 개수가 둘로 나뉩니다. $U$는 하나로 정해지지 않을 수 있습니다(확인 질문).

## 증명

:::idea
(1) 기저의 원소마다 원상을 열로 모아([[finite-preimages-lemma|유한 열의 원상 보조정리]]) 기저의 보편 성질로 $s$를 만들고, $x = (x - s\varphi(x)) + s\varphi(x)$로 나눈다. (2) $\partial_p$를 $B_{p-1}$로 가는 전사로 보고 (1)을 쓴다. 경계 가군이 자유 가군이라는 것은 자유 가군의 부분가군이 자유라는 가군 강의의 정리이다. (3) 내부 직합의 자유 계수는 더해진다.
:::

:::proof
**(1)의 (i).** $\varphi$가 전사이므로 모든 $k \in \{1, \dots, n\}$에서 $f_k$는 상 $\varphi(M)$에 든다. [[finite-preimages-lemma|유한 열의 원상 보조정리]]의 (3)의 (i)에 의해 모든 $k$에서 $\varphi(m_k) = f_k$인 $M$의 원소의 열 $m_1, \dots, m_n$이 있다($n = 0$이면 빈 열이다). [[free-module|자유 가군과 기저의 보편 성질]]의 (2)에 의해 모든 $k$에서 $s(f_k) = m_k$인 $R$-준동형 $s : F \to M$이 있다. [[module-homomorphism|가군 준동형]]의 (3)에 의해 $\varphi \circ s$와 $i_F$는 $F$에서 $F$로의 $R$-준동형이고, 모든 $k$에서 $(\varphi \circ s)(f_k) = \varphi(m_k) = f_k = i_F(f_k)$이다. 기저 $f_1, \dots, f_n$은 $F$를 생성하므로 자유 가군의 (3)에 의해 $\varphi \circ s = i_F$이다.

**(1)의 (ii).** $s(u) = 0$이면 $u = \varphi(s(u)) = \varphi(0) = 0$이므로 $\operatorname{Ker} s = \{0\}$이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $s$는 단사이다. 핵과 상의 (1)에 의해 $\operatorname{Ker} \varphi$와 $\operatorname{Ran} s$는 $M$의 부분가군이다.

$x \in M$이라 하자. $\varphi(x - s(\varphi(x))) = \varphi(x) - \varphi(s(\varphi(x))) = \varphi(x) - \varphi(x) = 0$이므로 $x - s(\varphi(x)) \in \operatorname{Ker} \varphi$이고, $s(\varphi(x)) \in \operatorname{Ran} s$이다. $x$는 이 둘의 합이므로 $\operatorname{Ker} \varphi + \operatorname{Ran} s = M$이다. $y \in \operatorname{Ker} \varphi \cap \operatorname{Ran} s$이면 $y = s(u)$인 $u \in F$가 있고, $u = \varphi(s(u)) = \varphi(y) = 0$이므로 $y = s(0) = 0$이다. 따라서 $\operatorname{Ker} \varphi \cap \operatorname{Ran} s = \{0\}$이고, [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $M$은 $\operatorname{Ker} \varphi$와 $\operatorname{Ran} s$의 내부 직합이다.

$\psi$를 $\varphi|_{\operatorname{Ran} s}$를 함수 $\operatorname{Ran} s \to F$로 본 것이라 하자. 가군 준동형의 (5)의 (i)에 의해 $\psi$는 $R$-준동형이다. 핵과 상의 (7)에 의해 $\operatorname{Ker} \psi = \operatorname{Ran} s \cap \operatorname{Ker} \varphi = \{0\}$이므로 $\psi$는 단사이다. $y \in F$이면 $s(y) \in \operatorname{Ran} s$이고 $\psi(s(y)) = \varphi(s(y)) = y$이므로 $\psi$는 전사이고, $\psi$의 역함수의 $y$에서의 값은 $s(y)$이다. 따라서 $\psi$는 동형사상이고 $\operatorname{Ran} s \cong F$이다.

**(1)의 (iii).** (i)의 $s$를 쓰자. (ii)와 부분가군의 내부 직합의 (2)의 (iii)에 의해 합 준동형 $\operatorname{Ker} \varphi \oplus \operatorname{Ran} s \to M$은 동형사상이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (6)을 $\operatorname{Ker} \varphi$ 위의 항등함수와 (ii)의 동형사상 $\psi$에 쓰면 $\operatorname{Ker} \varphi \oplus \operatorname{Ran} s \cong \operatorname{Ker} \varphi \oplus F$이다. 가군 준동형의 (4)의 (iii)에 의해 $M \cong \operatorname{Ker} \varphi \oplus F$이다.

**(2)의 (i).** $n = |K^{(p)}|$이라 하자. [[chain-group|사슬군]]의 (2)에 의해 $C_p(K; D)$에는 길이 $n$인 기저가 있다($n = 0$이면 길이 $0$인 열이다). [[cycles-and-boundaries|순환과 경계]]의 (1)에 의해 $Z_p(K; D)$와 $B_p(K; D)$는 $C_p(K; D)$의 부분가군이므로, [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (1)에 의해 둘 다 길이가 $n$ 이하인 기저를 갖는 자유 가군이다.

**(2)의 (ii).** (i)을 $p - 1$에 쓰면 $B_{p-1}(K; D)$에는 어떤 $m \ge 0$에서 길이 $m$인 기저가 있다. $B_{p-1}(K; D) = \operatorname{Ran} \partial_p$이므로 가군 준동형의 (5)의 (ii)에 의해 $\partial_p$를 함수 $\varphi : C_p(K; D) \to B_{p-1}(K; D)$로 본 것은 전사인 $D$-준동형이고, $\operatorname{Ker} \varphi = \operatorname{Ker} \partial_p = Z_p(K; D)$이다. (1)의 (i)로 $\varphi \circ s = i_{B_{p-1}(K; D)}$인 $s$를 잡고 $U = \operatorname{Ran} s$로 두면, (1)의 (ii)에 의해 $C_p(K; D)$는 $Z_p(K; D)$와 $U$의 내부 직합이고, $\varphi|_U$를 $U \to B_{p-1}(K; D)$로 본 것은 동형사상이다. 이것은 $\partial_p|_U$를 함수 $U \to B_{p-1}(K; D)$로 본 것과 같은 함수이다.

**(3)의 (i).** (2)의 $U$를 쓰자. (2)의 (i)에 의해 $Z_p(K; D)$는 자유 가군이고, $U \cong B_{p-1}(K; D)$이며 $B_{p-1}(K; D)$가 자유 가군이므로 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (ii)에 의해 $U$는 자유 가군이고 그 자유 계수는 $B_{p-1}(K; D)$의 자유 계수와 같다. 같은 항목의 (4)의 (iii)에 의해 두 부분가군의 내부 직합 $C_p(K; D)$의 자유 계수는 $Z_p(K; D)$의 자유 계수와 $U$의 자유 계수의 합이다. 사슬군의 (6)의 (i)에 의해 $C_p(K; D)$의 자유 계수는 $|K^{(p)}|$이다.

**(3)의 (ii).** $Z_p(K; D)$의 자유 계수를 $z$라 하면 $Z_p(K; D)$에는 길이 $z$인 기저가 있다. 순환과 경계의 (1)에 의해 $B_p(K; D)$는 $Z_p(K; D)$의 부분가군이므로, 유클리드 정역 위 자유 가군의 부분가군의 (1)에 의해 $B_p(K; D)$의 자유 계수는 $z$ 이하이다.

**(3)의 (iii).** [[euclidean-domain|유클리드 정역]]의 (4)에 의해 체 $F$는 유클리드 정역이므로 (i), (ii)를 쓸 수 있다. 정역 위 자유 가군의 자유 계수의 (4)의 (iv)에 의해 자유 $F$-가군의 자유 계수는 $\dim_F$이다.
:::

## 예시와 반례

:::example[삼각형의 둘레의 1-사슬군을 나누기]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레(꼭짓점 셋과 변 $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$)라 하고 $D = \mathbb{Z}$, $p = 1$이라 합시다. 변 $\{a, b\}$($a < b$)의 기저 원소를 $e_{ab}$, 꼭짓점 $a$의 기저 원소를 $e_a$로 쓰면 $\partial_1(e_{ab}) = e_b - e_a$입니다.

[[cycles-and-boundaries|순환과 경계]]의 (3)에 의해 $B_0(P)$는 $e_1 - e_0$, $e_2 - e_0$, $e_2 - e_1$이 생성하고, $e_2 - e_0 = (e_1 - e_0) + (e_2 - e_1)$이므로 $f_1 = e_1 - e_0$, $f_2 = e_2 - e_1$이 생성합니다. $af_1 + bf_2 = 0$이면 $\{0\}$에서의 값 $-a$와 $\{2\}$에서의 값 $b$가 $0$이므로 $f_1$, $f_2$는 일차독립이고, $B_0(P)$의 기저입니다. $\partial_1(e_{01}) = f_1$, $\partial_1(e_{12}) = f_2$이므로 (1)의 증명대로 $s(f_1) = e_{01}$, $s(f_2) = e_{12}$로 두면 $U = \operatorname{Ran} s$는 $e_{01}$, $e_{12}$가 생성하는 부분가군입니다. 한편 $Z_1(P)$는 $z = e_{01} - e_{02} + e_{12}$의 정수배 전체입니다. 실제로
$$
e_{02} = e_{01} + e_{12} - z
$$
이므로 $Z_1(P) + U = C_1(P)$이고, $xz = ae_{01} + be_{12}$이면 $e_{02}$의 계수에서 $-x = 0$이라 교집합은 $\{0\}$입니다. 자유 계수는 $1 + 2 = 3 = |P^{(1)}|$로 (3)의 (i)과 맞습니다.
:::

:::counterexample[자유 가군이 아닌 $\mathbb{Z}/2\mathbb{Z}$로 가는 전사 $\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z}$]
(1)에서 $F$가 자유 가군이라는 가정은 빼면 안 됩니다. $R = \mathbb{Z}$이고 $\varphi : \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z}$가 [[quotient-module|몫가군]]의 표준 준동형 $\pi_{2\mathbb{Z}}$라 합시다. $\varphi$는 전사입니다. $s : \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}$가 $\mathbb{Z}$-준동형이고 $a = s(1 + 2\mathbb{Z})$이면
$$
\begin{aligned}
2a &= s\bigl(2 \cdot (1 + 2\mathbb{Z})\bigr) \\
&= s(0 + 2\mathbb{Z}) = 0
\end{aligned}
$$
이므로 정수 $a$는 $0$이고, $s$는 영 준동형입니다. 그러면 $\varphi \circ s$는 영 준동형이라 $i_{\mathbb{Z}/2\mathbb{Z}}$가 아니므로 (1)의 (i)의 결론이 깨집니다. (iii)의 결론도 깨집니다. $\operatorname{Ker} \varphi = 2\mathbb{Z}$이고 $2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$에는 영원이 아니면서 두 배가 영원인 원소 $(0, 1 + 2\mathbb{Z})$가 있지만, $\mathbb{Z}$에서는 $2x = 0$이면 $x = 0$이므로 동형사상이 이 원소를 보낼 곳이 없습니다.
:::

## 확인 질문

:::check[삼각형의 둘레에서 (2)의 $U$는 하나로 정해지는가?]
아닙니다. 예시의 기호로 $U'$을 $e_{01}$, $e_{02}$가 생성하는 부분가군이라 하면 $\partial_1(e_{01}) = e_1 - e_0$, $\partial_1(e_{02}) = e_2 - e_0$도 $B_0(P)$의 기저이므로, 이 두 원상으로 (1)의 증명을 하면 $U'$이 나옵니다. $e_{12} = z - e_{01} + e_{02}$이므로 $Z_1(P) + U' = C_1(P)$이고, 교집합도 $e_{12}$의 계수를 보면 $\{0\}$입니다. 그런데 $e_{12} \in U$이고 $e_{12} \notin U'$이므로($U'$의 원소는 $\{1, 2\}$에서 값이 $0$) $U \ne U'$입니다.
:::

:::check[$p = 0$이면 (2)의 $U$는 무엇인가?]
영가군 $\{0\}$입니다. [[boundary-map|경계 사상]]의 (5)에 의해 $\partial_0$은 영 준동형이므로 $Z_0(K; D) = C_0(K; D)$이고 $B_{-1}(K; D) = \{0\}$입니다. $U \cong B_{-1}(K; D)$이므로 $U = \{0\}$이고, (3)의 (i)은 $Z_0(K; D)$의 자유 계수가 꼭짓점의 개수라는 것이 됩니다.
:::
