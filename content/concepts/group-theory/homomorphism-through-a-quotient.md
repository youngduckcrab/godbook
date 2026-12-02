---
title: 몫군을 거치는 준동형
title_en: Homomorphism Through a Quotient Group
aliases: [유도된 준동형, 몫군의 보편 성질, induced homomorphism, universal property of the quotient group, factor through a quotient]
kind: theorem
field: group-theory
msc: ["20A05"]
level: undergrad
summary: 정규부분군 N이 준동형 φ의 핵에 포함되면, 몫군 G/N에서 aN을 φ(a)로 보내는 준동형이 정확히 하나 있다. 그 상은 φ의 상이고 핵은 φ의 핵을 몫군으로 보낸 것이다. 두 몫군 사이의 준동형과, N ⊆ M일 때 G/N에서 G/M으로 가는 전사 준동형도 여기서 얻는다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, image-and-preimage, operation-on-equivalence-classes, group, group-basic-properties, subgroup, group-homomorphism, homomorphism-kernel-and-image, left-coset, normal-subgroup, quotient-group, canonical-homomorphism, subgroups-of-a-quotient-group, first-isomorphism-theorem, subgroup-examples, number-groups, integers-modulo-n, divisibility, integer-cancellation, even-and-odd]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "11.4 Exercises, 연습문제 15, 17 (p.139), 4 (p.138); 11.2절 The Isomorphism Theorems, Theorem 11.10 과 그 증명 p.135–136, Theorem 11.13 의 증명 p.137, Example 11.15 p.137"
    checked: original
    note: "(4)는 출처 연습문제 11.4.15(p.139, 'H₁, H₂ 가 G₁, G₂ 의 정규부분군이고 ϕ(H₁) ⊂ H₂ 이면 ϕ 는 준동형 G₁/H₁ → G₂/H₂ 를 유도한다')이고, 출처는 증명을 연습문제로 둔다. (1)은 출처 제1 동형 정리(Theorem 11.10, p.135)의 증명에서 η(gK) = ψ(g) 가 대표에 따르지 않는다는 계산을 N ⊆ Ker φ 인 경우로 넓힌 것이고, N = Ker φ 이면 (2)에 의해 그 η 가 된다. (5)의 함수 gN ↦ gH 는 출처 대응 정리(Theorem 11.13)의 증명(p.137)이 'it is easy to verify that the map G/N → G/H defined by gN ↦ gH is a homomorphism. The kernel of this homomorphism is H/N' 이라고 적는 것이다. 출처는 그것이 함수로 정해진다는 것을 따로 보이지 않는다. 이 항목은 (5)를 (4)에서 φ 를 항등함수로 두어 얻는다. (4)의 마지막 문장(φ 가 전사이면 유도된 준동형도 전사)은 출처 연습문제 11.4.17(p.139, 전사 준동형 ϕ 와 ϕ(H₁) = H₂ 에서 G₁/H₁ ≅ G₂/H₂ 인지 증명하거나 반증하라)과 같은 상황을 다룬다. 확인 질문의 준동형 φ(n) = 2n 은 출처 연습문제 11.4.4(p.138, ϕ(n) = 7n 이 준동형임을 보이고 핵과 상을 구하라)와 같은 꼴의 준동형이다. 예시 '$\\mathbb{Z}/6\\mathbb{Z}$에서 $\\mathbb{Z}/3\\mathbb{Z}$로'는 출처 Example 11.15(p.137, ℤ/mℤ ≅ (ℤ/mnℤ)/(mℤ/mnℤ))의 m = 3, n = 2 와 같은 군들이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(교환자 집합 기호를 Comm 으로 바꿈, 제2 동형 정리 메모의 출처 주장 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$와 $G'$이 [[group|군]]이고 $e$, $e'$이 각각 그 항등원이라 하자. 준동형은 [[group-homomorphism|군 준동형]], 핵 $\operatorname{Ker}$과 상은 [[homomorphism-kernel-and-image|준동형의 핵과 상]], 왼쪽 잉여류 $aN$은 [[left-coset|잉여류]], 정규부분군은 [[normal-subgroup|정규부분군]], 몫군 $G/N$과 그 곱 $(aN)(bN) = (ab)N$은 [[quotient-group|몫군]]의 것이다. $N$이 $G$의 정규부분군일 때 $\pi_N : G \to G/N$, $\pi_N(a) = aN$은 [[canonical-homomorphism|표준 준동형]]이고, $X \subseteq G$에 대하여 $\pi_N(X) = \{xN : x \in X\}$이다.

1. (몫군을 거치는 준동형) $N$이 $G$의 정규부분군이고 $\varphi : G \to G'$이 준동형이며 $N \subseteq \operatorname{Ker} \varphi$라 하자. 함수 $\psi : G/N \to G'$으로서 모든 $a \in G$에서
   $$\psi(aN) = \varphi(a)$$
   인 것이 정확히 하나 있다. $\psi$는 군 $G/N$에서 군 $G'$으로의 준동형이고 $\psi \circ \pi_N = \varphi$이다. 이 $\psi$를 $\varphi$가 $G/N$에 **유도하는 준동형**(induced homomorphism)이라 한다.
2. (상과 핵) (1)의 가정과 기호로 $\psi(G/N) = \varphi(G)$이고 $\operatorname{Ker} \psi = \pi_N(\operatorname{Ker} \varphi)$이다. $\psi$가 단사인 것은 정확히 $\operatorname{Ker} \varphi = N$일 때이다. 특히 $N = \operatorname{Ker} \varphi$이면 $\psi$의 공역을 $\varphi(G)$로 선언한 것은 [[first-isomorphism-theorem|제1 동형 정리]]의 (1)의 동형사상 $\eta$이다.
3. (가정이 필요하다) $N$이 $G$의 정규부분군이고 $\varphi : G \to G'$이 준동형이라 하자. 함수 $\chi : G/N \to G'$으로서 모든 $a \in G$에서 $\chi(aN) = \varphi(a)$인 것이 있으면 $N \subseteq \operatorname{Ker} \varphi$이다.
4. (두 몫군 사이의 준동형) $G_1$, $G_2$가 군이고 $H_1$, $H_2$가 각각 $G_1$, $G_2$의 정규부분군이며, $\varphi : G_1 \to G_2$가 준동형이고 $\varphi(H_1) \subseteq H_2$라 하자. 함수 $G_1/H_1 \to G_2/H_2$로서 모든 $a \in G_1$에서 $aH_1$을 $\varphi(a)H_2$로 보내는 것이 정확히 하나 있고, 이 함수는 군 $G_1/H_1$에서 군 $G_2/H_2$로의 준동형이다. $\varphi : G_1 \to G_2$가 전사이면 이 함수도 전사이다.
5. (더 큰 정규부분군으로) $N$과 $M$이 $G$의 정규부분군이고 $N \subseteq M$이라 하자. 함수 $\theta : G/N \to G/M$으로서 모든 $a \in G$에서 $\theta(aN) = aM$인 것이 정확히 하나 있다. $\theta$는 전사인 준동형이고 $\operatorname{Ker} \theta = \pi_N(M)$이다. 여기서 $\pi_N(M)$은 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 몫군 $M/N$과 같은 집합이다.
:::

:::english
Let $G$ and $G'$ be groups with identities $e$ and $e'$. Homomorphisms, the kernel $\operatorname{Ker}$ and images, left cosets $aN$, normal subgroups, and the quotient group $G/N$ with its product $(aN)(bN) = (ab)N$ are as in the corresponding entries. When $N$ is a normal subgroup of $G$, $\pi_N : G \to G/N$, $\pi_N(a) = aN$, is the canonical homomorphism, and for $X \subseteq G$, $\pi_N(X) = \{xN : x \in X\}$.

1. (Homomorphism through a quotient group) Let $N$ be a normal subgroup of $G$, let $\varphi : G \to G'$ be a homomorphism, and suppose $N \subseteq \operatorname{Ker} \varphi$. There is exactly one function $\psi : G/N \to G'$ such that
   $$\psi(aN) = \varphi(a)$$
   for every $a \in G$. $\psi$ is a homomorphism from the group $G/N$ to the group $G'$, and $\psi \circ \pi_N = \varphi$. This $\psi$ is called the **homomorphism induced** by $\varphi$ on $G/N$.
2. (Image and kernel) With the hypotheses and notation of (1), $\psi(G/N) = \varphi(G)$ and $\operatorname{Ker} \psi = \pi_N(\operatorname{Ker} \varphi)$. $\psi$ is injective exactly when $\operatorname{Ker} \varphi = N$. In particular, if $N = \operatorname{Ker} \varphi$, then $\psi$ with its codomain declared to be $\varphi(G)$ is the isomorphism $\eta$ of item (1) of the First Isomorphism Theorem.
3. (The hypothesis is needed) Let $N$ be a normal subgroup of $G$ and $\varphi : G \to G'$ a homomorphism. If there is a function $\chi : G/N \to G'$ with $\chi(aN) = \varphi(a)$ for every $a \in G$, then $N \subseteq \operatorname{Ker} \varphi$.
4. (Homomorphisms between two quotient groups) Let $G_1$, $G_2$ be groups, let $H_1$, $H_2$ be normal subgroups of $G_1$, $G_2$ respectively, and let $\varphi : G_1 \to G_2$ be a homomorphism with $\varphi(H_1) \subseteq H_2$. There is exactly one function $G_1/H_1 \to G_2/H_2$ sending $aH_1$ to $\varphi(a)H_2$ for every $a \in G_1$, and this function is a homomorphism from the group $G_1/H_1$ to the group $G_2/H_2$. If $\varphi : G_1 \to G_2$ is surjective, then so is this function.
5. (To a larger normal subgroup) Let $N$ and $M$ be normal subgroups of $G$ with $N \subseteq M$. There is exactly one function $\theta : G/N \to G/M$ with $\theta(aN) = aM$ for every $a \in G$. $\theta$ is a surjective homomorphism and $\operatorname{Ker} \theta = \pi_N(M)$. Here $\pi_N(M)$ is the same set as the quotient group $M/N$, by item (1) of the entry on subgroups of a quotient group.
:::

## 직관

몫군 $G/N$은 $N$의 원소를 모두 항등원으로 보는 군입니다. 준동형 $\varphi$가 $N$의 원소를 이미 모두 $e'$으로 보내면, $N$만큼 차이 나는 두 원소 $a$와 $an$($n \in N$)은 같은 값 $\varphi(an) = \varphi(a)\varphi(n) = \varphi(a)$를 가집니다. 그래서 잉여류 $aN$에 값 $\varphi(a)$를 주어도 대표에 따라 값이 달라지지 않습니다. 이것이 (1)이고, $N \subseteq \operatorname{Ker} \varphi$가 아니면 이렇게 할 수 없다는 것이 (3)입니다.

비유로, 날짜를 요일로 바꾸는 일을 생각할 수 있습니다. 날짜의 차이가 $7$의 배수이면 요일이 같으므로 "$7$의 배수만큼 차이 나는 날짜를 같게 보는 달력"에서도 요일이 정해집니다. $14$의 배수만큼 차이 나는 날짜를 같게 보는 달력에서도 정해집니다. 그러나 $5$의 배수만큼 차이 나는 날짜를 같게 보면 요일이 정해지지 않습니다. 같게 보는 차이 전체($N$)가 요일을 바꾸지 않는 차이 전체($\operatorname{Ker} \varphi$)에 들어 있어야 한다는 것이 조건 $N \subseteq \operatorname{Ker} \varphi$에 해당합니다.

$N$이 $\operatorname{Ker} \varphi$ 전체이면 $\psi$는 제1 동형 정리의 동형사상입니다. $N$이 더 작으면 $\psi$는 여전히 준동형이지만, (2)에 의해 핵에 $N$ 말고도 잉여류가 남아 단사가 아닙니다.

## 증명

:::idea
$\varphi$가 동치관계 $\sim_N$과 호환된다는 것, 곧 $aN = bN$이면 $\varphi(a) = \varphi(b)$라는 것을 보이면 동치류 위의 함수가 하나로 정해진다. 나머지는 몫군의 곱 $(aN)(bN) = (ab)N$으로 계산한다. (4)와 (5)는 (1)을 표준 준동형과 합성한 준동형에 쓴다.
:::

:::hint
$a^{-1}b \in N \subseteq \operatorname{Ker} \varphi$이면 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)에 의해 $\varphi(a) = \varphi(b)$이다.
:::

:::hint
(4): $\pi_{H_2} \circ \varphi : G_1 \to G_2/H_2$의 핵은 $H_1$을 포함한다.
:::

:::proof
아래에서 "잉여류의 ($k$)"는 [[left-coset|잉여류]]의 ($k$), "핵과 상의 ($k$)"는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 ($k$), "준동형의 ($k$)"는 [[group-homomorphism|군 준동형]]의 ($k$), "몫군의 ($k$)"는 [[quotient-group|몫군]]의 ($k$), "표준 준동형의 ($k$)"는 [[canonical-homomorphism|표준 준동형]]의 ($k$)이다. 잉여류의 (2)에 의해 $G/N$은 몫집합 $G/{\sim_N}$이고 $a$의 동치류는 $aN$이다.

**(1)** *함수.* $a, b \in G$이고 $a \sim_N b$이면 $a^{-1}b \in N \subseteq \operatorname{Ker} \varphi$이므로 핵과 상의 (2)에 의해 $\varphi(a) = \varphi(b)$이다. 곧 $\varphi : G \to G'$은 [[operation-on-equivalence-classes|동치류 위의 연산]]의 뜻으로 $\sim_N$과 호환되고, 그 항목의 (1)에 의해 함수 $\psi : G/N \to G'$으로서 모든 $a \in G$에서 $\psi(aN) = \varphi(a)$인 것이 정확히 하나 있다.

*준동형.* $P, Q \in G/N$이면 $P = aN$, $Q = bN$인 $a, b \in G$가 있다. 몫군의 (2)와 $\varphi$가 준동형이라는 것에 의해
$$\begin{aligned} \psi(PQ) &= \psi\bigl((ab)N\bigr) = \varphi(ab) \\ &= \varphi(a)\varphi(b) = \psi(P)\psi(Q) \end{aligned}$$
이다. 따라서 $\psi$는 준동형이다. $a \in G$이면 $\psi(\pi_N(a)) = \psi(aN) = \varphi(a)$이므로, [[function-composition|합성]] $\psi \circ \pi_N : G \to G'$과 $\varphi$는 모든 원소에서 값이 같고 같은 함수이다.

**(2)** *상.* $P \in G/N$이면 $P = aN$인 $a$가 있고 $\psi(P) = \varphi(a) \in \varphi(G)$이다. 거꾸로 $y \in \varphi(G)$이면 $y = \varphi(a)$인 $a$가 있고 $y = \psi(aN)$이다. 따라서 $\psi(G/N) = \varphi(G)$이다.

*핵.* 몫군의 (2)에 의해 $G/N$의 항등원은 $N$이다. $P \in \operatorname{Ker} \psi$이고 $P = aN$이면 $\varphi(a) = \psi(P) = e'$이므로 $a \in \operatorname{Ker} \varphi$이고 $P = \pi_N(a) \in \pi_N(\operatorname{Ker} \varphi)$이다. 거꾸로 $a \in \operatorname{Ker} \varphi$이면 $\psi(aN) = \varphi(a) = e'$이다. 따라서 $\operatorname{Ker} \psi = \pi_N(\operatorname{Ker} \varphi)$이다.

*단사.* 핵과 상의 (3)에 의해 $\psi$가 단사인 것은 정확히 $\operatorname{Ker} \psi = \{N\}$일 때이다. 잉여류의 (5)에 의해 $a \in G$에서 $aN = N$인 것은 정확히 $a \in N$일 때이므로, 앞 문단에 의해 $\operatorname{Ker} \psi = \{N\}$인 것은 정확히 $\operatorname{Ker} \varphi$의 모든 원소가 $N$에 들 때, 곧 $\operatorname{Ker} \varphi \subseteq N$일 때이다($\operatorname{Ker} \psi$에는 $e \in \operatorname{Ker} \varphi$에서 온 $N$이 늘 있다). 가정 $N \subseteq \operatorname{Ker} \varphi$와 합치면 이것은 $\operatorname{Ker} \varphi = N$인 것과 같다.

*제1 동형 정리와의 관계.* $N = \operatorname{Ker} \varphi$이면, 모든 $a$에서 $\psi(aN) = \varphi(a) \in \varphi(G)$이므로 같은 집합 $\psi$를 함수 $G/N \to \varphi(G)$로 선언할 수 있고, 이것은 모든 $a$에서 $aN$을 $\varphi(a)$로 보낸다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)은 그런 함수가 정확히 하나라고 말하므로 이것은 그 $\eta$이다.

**(3)** $n \in N$이면 잉여류의 (5)에 의해 $nN = N = eN$이므로 $\varphi(n) = \chi(nN) = \chi(eN) = \varphi(e) = e'$이다(준동형의 (1)). 따라서 $n \in \operatorname{Ker} \varphi$이다.

**(4)** $\pi_{H_2} : G_2 \to G_2/H_2$는 표준 준동형의 (1)에 의해 준동형이므로, 준동형의 (4)에 의해 $\rho = \pi_{H_2} \circ \varphi : G_1 \to G_2/H_2$는 준동형이고 모든 $a \in G_1$에서 $\rho(a) = \varphi(a)H_2$이다. $h \in H_1$이면 가정에 의해 $\varphi(h) \in H_2$이고, 잉여류의 (5)에 의해 $\rho(h) = \varphi(h)H_2 = H_2$는 $G_2/H_2$의 항등원이다. 곧 $H_1 \subseteq \operatorname{Ker} \rho$이다. (1)을 $\rho$에 쓰면, 함수 $G_1/H_1 \to G_2/H_2$로서 모든 $a$에서 $aH_1$을 $\rho(a) = \varphi(a)H_2$로 보내는 것이 정확히 하나 있고 그것은 준동형이다.

$\varphi$가 전사라 하자. $Q \in G_2/H_2$이면 $Q = bH_2$인 $b \in G_2$가 있고, $b = \varphi(a)$인 $a \in G_1$이 있으므로 $Q = \varphi(a)H_2$는 $aH_1$의 값이다. 따라서 이 함수는 전사이다.

**(5)** 준동형의 (4)에 의해 항등함수 $i_G : G \to G$는 준동형이고, $i_G(N) = N \subseteq M$이다. (4)를 $G_1 = G_2 = G$, $H_1 = N$, $H_2 = M$, $\varphi = i_G$에 쓰면, 함수 $\theta : G/N \to G/M$으로서 모든 $a$에서 $\theta(aN) = aM$인 것이 정확히 하나 있고, $\theta$는 준동형이며, $i_G$가 전사이므로 $\theta$도 전사이다. 이 $\theta$는 (4)의 증명에서 (1)을 $\rho = \pi_M \circ i_G = \pi_M$에 쓴 것이므로, (2)에 의해 $\operatorname{Ker} \theta = \pi_N(\operatorname{Ker} \pi_M)$이고, 표준 준동형의 (2)에 의해 $\operatorname{Ker} \pi_M = M$이다. 따라서 $\operatorname{Ker} \theta = \pi_N(M)$이다. 끝으로 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $N$은 군 $M$의 정규부분군이고 몫군 $M/N$은 집합으로 $\pi_N(M)$과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}/6\mathbb{Z}$에서 $\mathbb{Z}/3\mathbb{Z}$로]
[[number-groups|수로 이루어진 군]]의 $(\mathbb{Z}, +)$와 $(\mathbb{Z}_3, +)$, 그리고 [[group-homomorphism|군 준동형]]의 (7)(i)의 준동형 $f : \mathbb{Z} \to \mathbb{Z}_3$, $f(n) = [n]$을 생각합시다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (8)에 의해 $\operatorname{Ker} f = 3\mathbb{Z}$입니다. $6\mathbb{Z}$의 원소 $6k = 3(2k)$는 $3\mathbb{Z}$에 들므로 $6\mathbb{Z} \subseteq 3\mathbb{Z}$이고, [[quotient-group|몫군]]의 (6)에 의해 $6\mathbb{Z}$는 정규부분군입니다.

(1)에 의해 덧셈 표기로 $\psi(n + 6\mathbb{Z}) = [n]$인 준동형 $\psi : \mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}_3$이 정확히 하나 있습니다. 예컨대 $4 + 6\mathbb{Z}$와 $10 + 6\mathbb{Z}$는 같은 잉여류이고, 실제로 $[4] = [10] = [1]$입니다. (2)에 의해 $\psi$의 상은 $f(\mathbb{Z}) = \mathbb{Z}_3$ 전체이고, 핵은 $\{n + 6\mathbb{Z} : n \in 3\mathbb{Z}\} = \{0 + 6\mathbb{Z}, 3 + 6\mathbb{Z}\}$입니다. $\operatorname{Ker} f = 3\mathbb{Z} \ne 6\mathbb{Z}$이므로($3 \notin 6\mathbb{Z}$) $\psi$는 단사가 아니고, 실제로 $\psi(3 + 6\mathbb{Z}) = [3] = [0] = \psi(0 + 6\mathbb{Z})$입니다.
:::

:::counterexample[$\mathbb{Z}/2\mathbb{Z}$에서 $\mathbb{Z}_3$으로는 정해지지 않는다]
같은 $f$와 정규부분군 $N = 2\mathbb{Z}$를 생각합니다. $0$과 $2$는 $0 + 2\mathbb{Z} = 2 + 2\mathbb{Z}$를 주지만([[left-coset|잉여류]]의 (3), $2 - 0 \in 2\mathbb{Z}$), [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $f(0) = [0] \ne [2] = f(2)$입니다. 따라서 모든 $n$에서 $n + 2\mathbb{Z}$를 $[n]$으로 보내는 함수 $\mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}_3$은 없습니다. (3)과 맞게, $2 \in 2\mathbb{Z}$이지만 $2 \notin \operatorname{Ker} f = 3\mathbb{Z}$이어서 $2\mathbb{Z} \subseteq \operatorname{Ker} f$가 성립하지 않습니다.
:::

## 확인 질문

:::check[$\varphi : \mathbb{Z} \to \mathbb{Z}$, $\varphi(n) = 2n$과 $H_1 = 3\mathbb{Z}$, $H_2 = 6\mathbb{Z}$에 (4)를 쓰면 어떤 준동형이 나오고, 그것은 단사인가?]
$\varphi$는 준동형이고($2(m + n) = 2m + 2n$) $\varphi(3\mathbb{Z}) = \{6k : k \in \mathbb{Z}\} = 6\mathbb{Z}$이므로 (4)의 가정이 성립합니다. 나오는 준동형은 $n + 3\mathbb{Z}$를 $2n + 6\mathbb{Z}$로 보냅니다. 그 핵은 $2n \in 6\mathbb{Z}$인 $n + 3\mathbb{Z}$, 곧 $2n = 6k$인 정수 $k$가 있는 것인데, 이것은 $n = 3k$와 같으므로([[integer-cancellation|소거 법칙]]) 핵은 $\{0 + 3\mathbb{Z}\}$ 하나뿐이고, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 이 준동형은 단사입니다. $\varphi$는 전사가 아니고 이 준동형도 전사가 아닙니다. $1 + 6\mathbb{Z} = 2n + 6\mathbb{Z}$라면 $2n - 1$이 $6$의 배수, 곧 짝수가 되는데 $2n - 1$은 홀수이므로([[even-and-odd|짝수와 홀수]]) $1 + 6\mathbb{Z}$는 값으로 나오지 않습니다.
:::

:::check[(5)에서 $N = M$이면 $\theta$는 무엇인가? $M = G$이면?]
$N = M$이면 $\theta(aN) = aN$이므로 $\theta$는 $G/N$의 항등함수이고, 핵 $\pi_N(N) = \{N\}$은 자명한 부분군입니다. $M = G$이면 [[quotient-group|몫군]]의 (7)에 의해 $G/G = \{G\}$이므로 $\theta$는 모든 잉여류를 $G$로 보내고, 핵은 $\pi_N(G) = G/N$ 전체입니다.
:::
