---
title: 환의 대응 정리
title_en: Correspondence Theorem for Rings
aliases: [환의 대응 정리, correspondence theorem for rings, 아이디얼의 역상, 몫환의 부분환과 아이디얼]
kind: theorem
field: ring-theory
msc: ["16"]
level: undergrad
summary: 환 준동형에 의한 부분환과 아이디얼의 역상은 부분환과 아이디얼이고, 전사인 환 준동형에 의한 아이디얼의 상은 아이디얼이다. 아이디얼 I를 품는 R의 부분환과 R/I의 부분환은 S를 π_I(S)로 보내는 전단사로 하나씩 짝지어지고, 이 짝짓기는 포함 관계를 지키며 아이디얼을 아이디얼에 짝짓는다.
requires: [set, subset, power-set, function, function-composition, injective-surjective-bijective, inverse-function, image-and-preimage, left-coset, normal-subgroup, quotient-group, canonical-homomorphism, subgroups-of-a-quotient-group, division-theorem, ring, ring-examples, subring, ring-homomorphism, ideal, quotient-ring, second-isomorphism-theorem-for-rings]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.3절 Ring Homomorphisms and Ideals, Theorem 16.34 p.198; 16.7절 연습문제 5 p.204–205, 연습문제 22 p.206; 4.1절 Example 4.5 p.47; 6.1절 Example 6.1 p.74; 9.2절 Example 9.28 p.121; 11.2절 The Isomorphism Theorems, Theorem 11.13 과 그 증명 p.137; 11.1절 Proposition 11.4 p.134; 11.4절 연습문제 14 p.139; 22.2절 Polynomial Codes p.284"
    checked: original
    note: "출처 Theorem 16.34(p.198)는 'I 가 환 R 의 아이디얼이면 S 7→ S/I 는 I 를 품는 부분환 S 전체와 R/I 의 부분환 전체 사이의 일대일 대응이고, I 를 품는 R 의 아이디얼은 R/I 의 아이디얼에 대응한다' 이다. 출처는 증명을 연습문제 16.22(p.206)로 두고, 연습문제의 마지막 문장은 'the ideals of R correspond to ideals of R/I' 로 'containing I' 가 빠져 있다. 출처의 진술은 역방향의 함수가 역상이라는 것과 포함 관계를 지킨다는 것을 따로 적지 않는다. 이 항목은 그것을 (2)에 둔다. 출처는 군의 대응 정리 Theorem 11.13(p.137)을 증명하고, 그 증명은 부분군 H 를 H/N 으로 보내는 함수가 전사이고 단사라는 것을 보인다. 이 항목의 (2)는 그 군의 정리(이 사이트의 몫군의 부분군)를 덧셈군에 쓴 뒤 곱셈에 닫힌 것과 흡수를 더한다. (1)의 (i)(ii)의 군판은 출처 Proposition 11.4(p.134)의 (4)이다. 출처는 군 준동형 ϕ 에서 부분군 H2 의 역상 ϕ−1(H2) = {g ∈ G1 : ϕ(g) ∈ H2} 가 부분군이고 H2 가 정규이면 ϕ−1(H2) 도 정규라고 진술한다. 출처 연습문제 11.4.14(p.139)는 G/N 의 부분군 H 의 역상 ϕ−1(H) 가 원소 |H| · |N| 개인 부분군임을 보이라고 한다. 출처 22.2절(p.284)은 Theorem 16.34 를 써서 Z2[x]/⟨xn − 1⟩ 의 모든 아이디얼이 ⟨xn − 1⟩ 을 품는 Z2[x] 의 아이디얼 I 의 상 ϕ(I) 라고 적는다. 예시 'ℤ에서 6ℤ를 품는 아이디얼'의 ℤ/6ℤ 는 출처 연습문제 16.5 (a)(p.204, R = ℤ, I = 6ℤ 인 몫환의 덧셈표와 곱셈표)와 같은 대상이고, 그 예시가 적는 부분환 {0 + I, 2 + I, 4 + I}, {0 + I, 3 + I} 는 출처 4.1절 Example 4.5(p.47)의 ℤ₆ 의 순환부분군 ⟨2⟩ = {0, 2, 4}, 6.1절 Example 6.1(p.74)의 ℤ₆ 의 부분군 {0, 3}, 9.2절 Example 9.28(p.121)의 {0, 2, 4} × {0, 3} 의 두 인수와 같은 대상(덧셈군 ℤ₆ 의 부분군)이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ₂₀ 의 아이디얼과 극대 아이디얼 셈을 다시 하고 역상·상의 진술 번호를 확인."
added: 2026-12-03
---

:::statement
$(R, +, \cdot)$와 $(R', +', \cdot')$이 [[ring|환]]이라 하자. 두 환 모두에 환의 표기를 쓴다. 부분환은 [[subring|부분환]]의 것, 아이디얼은 [[ideal|아이디얼]]의 것이고, 환 준동형과 핵 $\operatorname{Ker}$는 [[ring-homomorphism|환 준동형]]의 것이며, 몫환 $R/I$와 그 원소 $a + I$는 [[quotient-ring|몫환]]의 것이다. 함수 $f$에 의한 부분집합 $X$의 상 $f(X)$와 부분집합 $Y$의 역상 $f^{-1}(Y)$는 [[image-and-preimage|상과 역상]]의 것이다. $I$가 $R$의 아이디얼일 때 $\pi_I : R \to R/I$, $\pi_I(a) = a + I$는 몫환의 (5)의 표준 준동형이다.

1. (역상과 상) $\varphi : R \to R'$이 환 준동형이라 하자.
   - (i) $S'$이 $R'$의 부분환이면 $\varphi^{-1}(S')$은 $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(S')$인 $R$의 부분환이다.
   - (ii) $J'$이 $R'$의 아이디얼이면 $\varphi^{-1}(J')$은 $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(J')$인 $R$의 아이디얼이다.
   - (iii) $\varphi : R \to R'$이 전사이고 $J$가 $R$의 아이디얼이면 $\varphi(J)$는 $R'$의 아이디얼이다.
2. (부분환의 대응) $I$가 $R$의 아이디얼이라 하자. $I$를 포함하는 $R$의 부분환 전체의 집합, 곧 $R$의 부분환 $S$로서 $I \subseteq S$인 것 전체로 이루어진 $\mathscr{P}(R)$의 부분집합을 $\mathcal{A}_I$라 하고, $R/I$의 부분환 전체로 이루어진 $\mathscr{P}(R/I)$의 부분집합을 $\mathcal{B}_I$라 하자. 모든 $S \in \mathcal{A}_I$에서 $\Phi(S) = \pi_I(S)$인 함수 $\Phi : \mathcal{A}_I \to \mathcal{B}_I$와 모든 $T \in \mathcal{B}_I$에서 $\Psi(T) = \pi_I^{-1}(T)$인 함수 $\Psi : \mathcal{B}_I \to \mathcal{A}_I$가 있고, $\Psi \circ \Phi$는 $\mathcal{A}_I$의 항등함수, $\Phi \circ \Psi$는 $\mathcal{B}_I$의 항등함수이다. 따라서 $\Phi$와 $\Psi$는 전단사이고 서로의 역함수이다. 곧 $S \in \mathcal{A}_I$이면 $\pi_I^{-1}(\pi_I(S)) = S$이고, $T \in \mathcal{B}_I$이면 $\pi_I(\pi_I^{-1}(T)) = T$이다. 또 $S, S' \in \mathcal{A}_I$에 대하여 $S \subseteq S'$인 것은 정확히 $\pi_I(S) \subseteq \pi_I(S')$일 때이다. $S \in \mathcal{A}_I$이면 $I$는 환 $S$의 아이디얼이고, 몫환 $S/I$는 $R/I$의 부분환 $\pi_I(S)$와 같은 환이다.
3. (아이디얼의 대응) $I$가 $R$의 아이디얼이고 $S \in \mathcal{A}_I$이면, $S$가 $R$의 아이디얼인 것은 정확히 $\pi_I(S)$가 $R/I$의 아이디얼일 때이다. 따라서 (2)의 $\Phi$를 $I$를 포함하는 $R$의 아이디얼 전체의 집합으로 제한한 것은 그 집합에서 $R/I$의 아이디얼 전체의 집합으로의 전단사이고, 그 역함수는 $\Psi$를 $R/I$의 아이디얼 전체의 집합으로 제한한 것이다.
4. (원소로 쓴 꼴) $I$가 $R$의 아이디얼이고 $S \in \mathcal{A}_I$이면, $a \in R$에 대하여 $a + I \in \pi_I(S)$인 것은 정확히 $a \in S$일 때이다.
:::

:::english
Let $(R, +, \cdot)$ and $(R', +', \cdot')$ be rings, both written with the usual ring notation. Subrings, ideals, ring homomorphisms and kernels $\operatorname{Ker}$, and the quotient ring $R/I$ with its elements $a + I$ are as in the corresponding entries. For a function $f$, the image $f(X)$ of a subset $X$ and the preimage $f^{-1}(Y)$ of a subset $Y$ are as in the entry on images and preimages. For an ideal $I$ of $R$, $\pi_I : R \to R/I$, $\pi_I(a) = a + I$, is the canonical homomorphism of item (5) of the entry on quotient rings.

1. (Preimages and images) Let $\varphi : R \to R'$ be a ring homomorphism.
   - (i) If $S'$ is a subring of $R'$, then $\varphi^{-1}(S')$ is a subring of $R$ with $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(S')$.
   - (ii) If $J'$ is an ideal of $R'$, then $\varphi^{-1}(J')$ is an ideal of $R$ with $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(J')$.
   - (iii) If $\varphi : R \to R'$ is surjective and $J$ is an ideal of $R$, then $\varphi(J)$ is an ideal of $R'$.
2. (Correspondence of subrings) Let $I$ be an ideal of $R$. Let $\mathcal{A}_I$ be the set of all subrings of $R$ containing $I$, that is, the subset of $\mathscr{P}(R)$ consisting of the subrings $S$ of $R$ with $I \subseteq S$, and let $\mathcal{B}_I$ be the subset of $\mathscr{P}(R/I)$ consisting of all subrings of $R/I$. There are functions $\Phi : \mathcal{A}_I \to \mathcal{B}_I$ with $\Phi(S) = \pi_I(S)$ for all $S \in \mathcal{A}_I$ and $\Psi : \mathcal{B}_I \to \mathcal{A}_I$ with $\Psi(T) = \pi_I^{-1}(T)$ for all $T \in \mathcal{B}_I$; $\Psi \circ \Phi$ is the identity function of $\mathcal{A}_I$ and $\Phi \circ \Psi$ is the identity function of $\mathcal{B}_I$. Hence $\Phi$ and $\Psi$ are bijections and inverse to each other. That is, $\pi_I^{-1}(\pi_I(S)) = S$ for $S \in \mathcal{A}_I$ and $\pi_I(\pi_I^{-1}(T)) = T$ for $T \in \mathcal{B}_I$. Moreover, for $S, S' \in \mathcal{A}_I$ we have $S \subseteq S'$ exactly when $\pi_I(S) \subseteq \pi_I(S')$. If $S \in \mathcal{A}_I$, then $I$ is an ideal of the ring $S$, and the quotient ring $S/I$ is the same ring as the subring $\pi_I(S)$ of $R/I$.
3. (Correspondence of ideals) If $I$ is an ideal of $R$ and $S \in \mathcal{A}_I$, then $S$ is an ideal of $R$ exactly when $\pi_I(S)$ is an ideal of $R/I$. Hence the restriction of $\Phi$ in (2) to the set of all ideals of $R$ containing $I$ is a bijection from that set onto the set of all ideals of $R/I$, and its inverse is the restriction of $\Psi$ to the set of all ideals of $R/I$.
4. (In terms of elements) If $I$ is an ideal of $R$ and $S \in \mathcal{A}_I$, then for $a \in R$ we have $a + I \in \pi_I(S)$ exactly when $a \in S$.
:::

## 직관

몫환 $R/I$는 $R$의 원소를 "차이가 $I$에 들면 같다"로 묶은 것입니다. 그래서 $R/I$ 안의 부분환 $T$를 하나 주면, $R$에서 그 묶음들을 모두 펼친 집합 $\pi_I^{-1}(T)$가 생기고, 이 집합은 $I$를 통째로 품습니다($0 + I \in T$이므로). 거꾸로 $I$를 품는 부분환 $S$는 묶음을 쪼개지 않으므로 $S$의 원소를 묶어 $\pi_I(S)$로 보냈다가 다시 펼치면 $S$로 돌아옵니다. 그래서 "$I$를 품는다"는 조건 아래에서 $R$의 부분환과 $R/I$의 부분환이 빠짐없이 하나씩 짝지어집니다. $I$를 품지 않는 부분환은 묶음을 쪼개므로, 묶었다 펼치면 더 커진 집합 $S + I$가 나옵니다.

비유로, 학생 전체($R$)를 반($R/I$)으로 나누었다고 합시다. "몇몇 반을 고르는 것"과 "반 단위로만 학생을 고르는 것", 곧 같은 반 학생을 모두 넣거나 모두 빼는 방식으로 고르는 것은 같은 일입니다. 반 단위로 고른 학생의 모임이 $I$를 품는 부분환에, 고른 반의 모임이 $R/I$의 부분환에 해당합니다. 비유와 달리 수학에서는 고른 모임이 덧셈, 뺄셈, 곱셈에 닫혀 있어야 하고, 이 짝짓기가 그 성질과 아이디얼이라는 성질까지 지킵니다.

군의 작용과 실로우 정리 강의의 [[subgroups-of-a-quotient-group|몫군의 부분군]]이 몫군에서 한 일을 환에서 합니다. 덧셈만 보면 그 정리이고, 환에서는 곱셈에 닫힌 것과 흡수를 더 확인합니다. (1)은 이 확인을 일반 환 준동형에 대해 먼저 해 둔 것입니다.

## 증명

:::idea
덧셈군 $(R, +)$에서는 몫군의 부분군의 대응 정리가 그대로 성립한다. 남은 것은 역상과 상이 곱셈에 닫힌 성질과 흡수를 지킨다는 것뿐이고, 그것이 (1)이다.
:::

:::hint
$\varphi(ra) = \varphi(r)\varphi(a)$이므로, $\varphi(a)$가 $J'$에 들면 $\varphi(ra)$도 $J'$에 든다.
:::

:::hint
(3)의 "⇐"는 $S = \pi_I^{-1}(\pi_I(S))$와 (1)의 (ii)에서 온다.
:::

:::proof
아래에서 "부분환의 ($k$)"는 [[subring|부분환]]의 ($k$), "아이디얼의 ($k$)"는 [[ideal|아이디얼]]의 ($k$), "몫환의 ($k$)"는 [[quotient-ring|몫환]]의 ($k$), "준동형의 ($k$)"는 [[ring-homomorphism|환 준동형]]의 ($k$), "몫군의 부분군의 ($k$)"는 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 ($k$)이다. [[image-and-preimage|상과 역상]]에 의해 $a \in \varphi^{-1}(Y)$인 것은 정확히 $\varphi(a) \in Y$일 때이다.

**(1)** 준동형의 (1)에 의해 $\varphi(0) = 0$이고 $a, b \in R$이면 $\varphi(a - b) = \varphi(a) - \varphi(b)$이다.

(i) 부분환의 (1)에 의해 $0 \in S'$이므로 $\varphi(0) = 0 \in S'$, 곧 $0 \in \varphi^{-1}(S')$이다. $a, b \in \varphi^{-1}(S')$이면 $\varphi(a), \varphi(b) \in S'$이고, 부분환의 (2)에 의해 $\varphi(a - b) = \varphi(a) - \varphi(b) \in S'$이며 $\varphi(ab) = \varphi(a)\varphi(b) \in S'$이다. 따라서 $a - b, ab \in \varphi^{-1}(S')$이고, 부분환의 (2)에 의해 $\varphi^{-1}(S')$은 $R$의 부분환이다. $a \in \operatorname{Ker} \varphi$이면 $\varphi(a) = 0 \in S'$이므로 $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(S')$이다.

(ii) 아이디얼의 (2)에 의해 $J'$은 $R'$의 부분환이므로 (i)에 의해 $\varphi^{-1}(J')$은 $\operatorname{Ker} \varphi$를 포함하는 $R$의 부분환이다. $r \in R$, $a \in \varphi^{-1}(J')$이면 $\varphi(a) \in J'$이고 $J'$의 흡수에 의해 $\varphi(ra) = \varphi(r)\varphi(a) \in J'$, $\varphi(ar) = \varphi(a)\varphi(r) \in J'$이다. 따라서 $ra, ar \in \varphi^{-1}(J')$이고, 아이디얼의 (2)에 의해 $\varphi^{-1}(J')$은 $R$의 아이디얼이다.

(iii) 아이디얼의 (2)에 의해 $J$는 $R$의 부분환이므로 준동형의 (3)의 (i)에 의해 $\varphi(J)$는 $R'$의 부분환이다. $r' \in R'$, $y \in \varphi(J)$라 하자. $y = \varphi(a)$인 $a \in J$가 있고, $\varphi$가 전사이므로 $r' = \varphi(r)$인 $r \in R$가 있다. $J$의 흡수에 의해 $ra, ar \in J$이므로 $r'y = \varphi(r)\varphi(a) = \varphi(ra) \in \varphi(J)$이고 $yr' = \varphi(ar) \in \varphi(J)$이다. 아이디얼의 (2)에 의해 $\varphi(J)$는 $R'$의 아이디얼이다.

**(2)** 몫환의 (5)에 의해 $\pi_I$는 덧셈군 $(R, +)$의 정규부분군 $I$에 대한 [[canonical-homomorphism|표준 준동형]]과 같은 함수이고, 몫환 $R/I$의 덧셈군은 몫군 $R/I$이다. 이 덧셈군에 몫군의 부분군의 정리를 쓴다($G = (R, +)$, $N = I$, $aN$은 [[left-coset|잉여류]]의 (8)의 덧셈 표기로 $a + I$). 그 정리의 $\mathcal{A}$, $\mathcal{B}$를 $\mathcal{A}^{+}$, $\mathcal{B}^{+}$로 쓰자. 그 정리의 (2)의 $H_T = \{g \in R : g + I \in T\}$는 역상의 정의에 의해 $\pi_I^{-1}(T)$와 같은 집합이다.

*$\Phi$와 $\Psi$가 있다.* $S \in \mathcal{A}_I$이면 몫환의 (5)와 준동형의 (3)의 (i)에 의해 $\pi_I(S)$는 $R/I$의 부분환이므로 $\pi_I(S) \in \mathcal{B}_I$이다. $T \in \mathcal{B}_I$이면 (1)의 (i)에 의해 $\pi_I^{-1}(T)$는 $\operatorname{Ker} \pi_I$를 포함하는 $R$의 부분환이고, 몫환의 (5)에 의해 $\operatorname{Ker} \pi_I = I$이므로 $\pi_I^{-1}(T) \in \mathcal{A}_I$이다.

*서로의 역함수이다.* 부분환의 (1)에 의해 $R$의 부분환은 $(R, +)$의 부분군이고 $R/I$의 부분환은 그 덧셈군의 부분군이므로 $\mathcal{A}_I \subseteq \mathcal{A}^{+}$, $\mathcal{B}_I \subseteq \mathcal{B}^{+}$이다. 몫군의 부분군의 (3)에 의해 $S \in \mathcal{A}_I$이면 $\pi_I^{-1}(\pi_I(S)) = H_{\pi_I(S)} = S$이고, $T \in \mathcal{B}_I$이면 $\pi_I(\pi_I^{-1}(T)) = \pi_I(H_T) = T$이다(그 정리의 $\Phi \circ \Psi$가 항등함수). 따라서 $\Psi \circ \Phi$와 $\Phi \circ \Psi$는 항등함수이고, [[inverse-function|역함수]]의 뜻으로 $\Phi$와 $\Psi$는 서로의 역함수인 전단사이다. 포함 관계에 관한 문장도 몫군의 부분군의 (3)의 마지막 문장을 $S, S' \in \mathcal{A}_I \subseteq \mathcal{A}^{+}$에 쓴 것이다.

*몫환 $S/I$.* $S \in \mathcal{A}_I$이면 $I \subseteq S$이고 $S$는 덧셈에 닫혀 있으므로 $S + I \subseteq S$이며, $s = s + 0$이므로 $S \subseteq S + I$, 곧 $S + I = S$이다. [[second-isomorphism-theorem-for-rings|환의 제2 동형 정리]]의 (1), (2)를 부분환 $S$와 아이디얼 $I$에 쓰면, $I$는 환 $S + I = S$의 아이디얼이고 몫환 $S/I = (S + I)/I$는 $R/I$의 부분환 $\pi_I(S)$와 같은 환이다.

**(3)** $S \in \mathcal{A}_I$라 하자. $S$가 $R$의 아이디얼이면, 몫환의 (5)에 의해 $\pi_I : R \to R/I$는 전사인 환 준동형이므로 (1)의 (iii)에 의해 $\pi_I(S)$는 $R/I$의 아이디얼이다. 거꾸로 $\pi_I(S)$가 $R/I$의 아이디얼이면 (1)의 (ii)에 의해 $\pi_I^{-1}(\pi_I(S))$는 $R$의 아이디얼이고, (2)에 의해 이것은 $S$이다.

아이디얼의 (2)에 의해 아이디얼은 부분환이므로, $I$를 포함하는 $R$의 아이디얼 전체의 집합 $\mathcal{A}'_I$는 $\mathcal{A}_I$의 부분집합이고, $R/I$의 아이디얼 전체의 집합 $\mathcal{B}'_I$는 $\mathcal{B}_I$의 부분집합이다. 방금 보인 것에 의해 $S \in \mathcal{A}'_I$이면 $\Phi(S) \in \mathcal{B}'_I$이다. $T \in \mathcal{B}'_I$이면 $\Psi(T) = \pi_I^{-1}(T)$는 (1)의 (ii)에 의해 $R$의 아이디얼이고 $I$를 포함하므로 $\Psi(T) \in \mathcal{A}'_I$이다. 두 제한의 합성은 (2)의 합성을 제한한 것이므로 항등함수이고, 따라서 두 제한은 서로의 역함수인 전단사이다.

**(4)** $a + I \in \pi_I(S)$인 것은 역상의 정의에 의해 정확히 $a \in \pi_I^{-1}(\pi_I(S))$일 때이고, (2)에 의해 $\pi_I^{-1}(\pi_I(S)) = S$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ에서 6ℤ를 품는 아이디얼]
[[ring-examples|환의 예]]의 환 $\mathbb{Z}$와 아이디얼 $I = 6\mathbb{Z}$를 봅시다. [[ideal|아이디얼]]의 (7)에 의해 $\mathbb{Z}$의 아이디얼은 $0$ 이상인 정수 $d$에 대한 $d\mathbb{Z}$이고 그 $d$는 하나뿐이며, $\mathbb{Z}$의 부분환은 덧셈군의 부분군이므로([[subring|부분환]]의 (1)) 같은 (7)에 의해 모두 아이디얼입니다. $6\mathbb{Z} \subseteq d\mathbb{Z}$인 것은 정확히 $6 \in d\mathbb{Z}$, 곧 $d \mid 6$일 때입니다($6\mathbb{Z} \subseteq d\mathbb{Z}$이면 $6 = 6 \cdot 1 \in d\mathbb{Z}$이고, 거꾸로 $6 = dm$이면 $6k = d(mk)$입니다). $d = 0$이면 $6 \notin \{0\}$이므로, 이런 $d$는 $1, 2, 3, 6$의 넷입니다.

(2), (3)에 의해 $\mathbb{Z}/6\mathbb{Z}$의 부분환은 정확히 넷이고 모두 아이디얼이며, 다음과 같습니다([[division-theorem|나눗셈 정리]]로 $k$를 나눈 나머지를 보면 원소를 적을 수 있습니다).
$$
\begin{aligned}
\pi_I(1\mathbb{Z}) &= \mathbb{Z}/6\mathbb{Z}, \\
\pi_I(2\mathbb{Z}) &= \{0 + I, 2 + I, 4 + I\}, \\
\pi_I(3\mathbb{Z}) &= \{0 + I, 3 + I\}, \\
\pi_I(6\mathbb{Z}) &= \{0 + I\}.
\end{aligned}
$$
포함 관계도 그대로 옮겨집니다. 예컨대 $2\mathbb{Z}$와 $3\mathbb{Z}$는 어느 쪽도 다른 쪽에 포함되지 않고, $\{0 + I, 2 + I, 4 + I\}$와 $\{0 + I, 3 + I\}$도 그렇습니다.
:::

:::counterexample[6ℤ를 품지 않는 부분환 4ℤ]
환 $\mathbb{Z}$에서 $I = 6\mathbb{Z}$이고 $S = 4\mathbb{Z}$라 합시다. $S$는 부분환이지만 $6 \notin 4\mathbb{Z}$이므로 $I \subseteq S$가 아닙니다. $4k$를 $6$으로 나눈 나머지는 $0$, $4$, $2$ 가운데 하나이고 $4 \cdot 0$, $4 \cdot 1$, $4 \cdot 2$가 차례로 그 나머지를 주므로 $\pi_I(4\mathbb{Z}) = \{0 + I, 2 + I, 4 + I\} = \pi_I(2\mathbb{Z})$입니다. 따라서 $\pi_I^{-1}(\pi_I(4\mathbb{Z})) = 2\mathbb{Z} \ne 4\mathbb{Z}$이고, $2 \in 2\mathbb{Z}$이지만 $2 + I \in \pi_I(4\mathbb{Z})$인데 $2 \notin 4\mathbb{Z}$입니다. 그래서 (2)와 (4)에서 "$I$를 포함한다"는 가정을 뺄 수 없습니다. $S$를 $\pi_I(S)$로 보내는 함수를 $I$를 포함하지 않는 부분환까지 넓히면, $4\mathbb{Z}$와 $2\mathbb{Z}$가 같은 값을 가지므로 단사가 아닙니다.
:::

## 확인 질문

:::check[I = {0}이면 (2)는 무엇을 말하는가?]
$\{0\}$은 모든 부분환에 포함되므로 $\mathcal{A}_{\{0\}}$은 $R$의 부분환 전체의 집합입니다. $R/\{0\}$의 원소는 $a + \{0\} = \{a\}$이고, $\pi_{\{0\}}(S) = \{\{a\} : a \in S\}$입니다. 곧 (2)는 $R$의 부분환과 $R/\{0\}$의 부분환이, 원소 $a$를 $\{a\}$로 바꿔 적는 것으로 하나씩 짝지어진다는 것을 말합니다.
:::

:::check[(1)의 (iii)에서 전사라는 가정은 어디에 쓰였는가?]
$r' \in R'$을 $\varphi(r)$ 꼴로 쓰는 데 쓰였습니다. 전사가 아니면 성립하지 않을 수 있습니다. [[subring|부분환]]의 (4)에 의해 $\mathbb{Z}$는 $\mathbb{R}$의 부분환이므로, 포함 함수 $\iota : \mathbb{Z} \to \mathbb{R}$는 환 준동형이고([[ring-homomorphism|환 준동형]]의 (7)의 (ii)), $\mathbb{Z}$는 환 $\mathbb{Z}$의 아이디얼이지만 $\iota(\mathbb{Z}) = \mathbb{Z}$는 [[ideal|아이디얼]]의 (2)에 의해 $\mathbb{R}$의 아이디얼이 아닙니다.
:::
