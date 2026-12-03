---
title: 몫환을 거치는 환 준동형
title_en: Ring Homomorphism Through a Quotient Ring
aliases: [유도된 환 준동형, 몫환의 보편 성질, induced ring homomorphism, universal property of the quotient ring]
kind: theorem
field: ring-theory
msc: ["16"]
level: undergrad
summary: 아이디얼 I가 환 준동형 φ의 핵에 포함되면, 몫환 R/I에서 a + I를 φ(a)로 보내는 환 준동형이 정확히 하나 있다. 그 상은 φ의 상이고 핵은 φ의 핵을 몫환으로 보낸 것이다. 두 몫환 사이의 환 준동형과, I ⊆ J일 때 R/I에서 R/J로 가는 전사 환 준동형도 여기서 얻는다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, number-groups, group-homomorphism, homomorphism-kernel-and-image, left-coset, normal-subgroup, quotient-group, canonical-homomorphism, homomorphism-through-a-quotient, integers-modulo-n, division-theorem, ring, ring-homomorphism, ideal, quotient-ring, first-isomorphism-theorem-for-rings, polynomial-ring, evaluation-homomorphism, factor-theorem-for-polynomials]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.3절 Ring Homomorphisms and Ideals, Theorem 16.30, Theorem 16.31 과 그 증명 p.197–198; 16.7절 연습문제 6 p.205; 11.4절 연습문제 15 p.139; 17.1절 Theorem 17.5 p.212; 17.3절 Example 17.19 p.218; 11.3절 읽기 질문 1–2 p.138; 11.2절 Theorem 11.13 의 증명, Example 11.15 p.137"
    checked: original
    note: "환판은 출처에 명제로 없다(검색어 'induce' 5건은 모두 군·작용·체의 자기동형에 관한 것이고, 'factors? through', 'R/I → R/J|R/J → R/I|R/I → S/J', 'a + I 7→' 는 0건이다. 16.7절 연습문제 1–39 를 처음부터 읽었다). 군판 (4)는 출처 연습문제 11.4.15(p.139)이다. (1)의 곱셈 계산은 출처 제1 동형 정리 Theorem 16.31 의 증명(p.198)이 η((r + K)(s + K)) = η(rs + K) = ψ(rs) = ψ(r)ψ(s) = η(r + K)η(s + K) 로 하는 계산을 I ⊆ Ker φ 인 경우에 쓴 것이고, 덧셈 쪽은 출처처럼 군의 정리(이 사이트의 몫군을 거치는 준동형)에서 가져온다. 출처는 16.3절(p.197)에서 환의 동형 정리들의 증명이 군의 동형 정리들의 증명과 비슷하다고 적는다. 표준 준동형이 전사이고 핵이 I 라는 것은 출처 Theorem 16.30(p.197)이다. 예시 'ℤ[X]/X²ℤ[X]에서 상수항으로'의 아이디얼 X²ℤ[X] 는 출처 Example 17.19(p.218)가 체 F 위에서 다루는 ⟨x²⟩ 과 같은 꼴(계수환만 ℤ)이고, 0 에서의 대입 준동형은 출처 Theorem 17.5(p.212)의 ϕ_α 의 α = 0 인 경우이다. 반례 '두 배 함수가 ℤ/10ℤ 위에 정하는 함수'의 함수는 출처 11.3절 읽기 질문 1–2(p.138)의 Z10 위의 ϕ(x) = x + x 와 같은 함수이고, 출처는 그것이 군 준동형이지만 동형사상은 아님을 묻는다. 이 반례는 또 ℤ/nℤ 사이의 함수가 환 준동형인지를 따진다는 점에서 출처 연습문제 16.6(p.205, ℤ/6ℤ 에서 ℤ/15ℤ 로의 준동형을 모두 찾아라)과 같은 종류의 물음이다. (5)의 θ 는 출처 군의 대응 정리 Theorem 11.13 의 증명(p.137)이 N ⊆ H 인 정규부분군에 대하여 gN 을 gH 로 보내는 G/N → G/H 가 준동형이고 그 핵이 H/N 이라고 적는 것을 환으로 진술한 것과 같은 내용이다. 확인 질문 'ℤ에서 I = 15ℤ, J = 3ℤ일 때 (5)의 θ의 핵의 원소를 모두 적어라.'의 핵 3ℤ/15ℤ 는 출처 Example 11.15(p.137)의 mℤ/mnℤ 에서 m = 3, n = 5 인 군과 같은 집합이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 주장(환판 유도 준동형)을 검색으로, 진술과 직관의 경계 경우를 확인."
added: 2026-12-03
---

:::statement
$(R, +, \cdot)$와 $(R', +', \cdot')$이 [[ring|환]]이라 하자. 두 환 모두에 환의 표기를 쓴다. 환 준동형, 환 동형사상, 핵 $\operatorname{Ker}$, 상, 부분집합의 상 $\varphi(X)$는 [[ring-homomorphism|환 준동형]]의 것이고, 아이디얼은 [[ideal|아이디얼]]의 것이며, 몫환 $R/I$와 그 원소 $a + I$, 그 덧셈 $(a + I) + (b + I) = (a + b) + I$와 곱셈 $(a + I)(b + I) = ab + I$는 [[quotient-ring|몫환]]의 것이다. $I$가 $R$의 아이디얼일 때 $\pi_I : R \to R/I$, $\pi_I(a) = a + I$는 몫환의 (5)의 표준 준동형이고, $X \subseteq R$에 대하여 $\pi_I(X) = \{x + I : x \in X\}$이다.

1. (몫환을 거치는 환 준동형) $I$가 $R$의 아이디얼이고 $\varphi : R \to R'$이 환 준동형이며 $I \subseteq \operatorname{Ker} \varphi$라 하자. 함수 $\psi : R/I \to R'$으로서 모든 $a \in R$에서
   $$\psi(a + I) = \varphi(a)$$
   인 것이 정확히 하나 있다. $\psi$는 환 $R/I$에서 환 $R'$으로의 환 준동형이고 $\psi \circ \pi_I = \varphi$이다. 이 $\psi$를 $\varphi$가 $R/I$에 **유도하는 환 준동형**(induced ring homomorphism)이라 한다.
2. (상과 핵) (1)의 가정과 기호로 $\psi(R/I) = \varphi(R)$이고 $\operatorname{Ker} \psi = \pi_I(\operatorname{Ker} \varphi)$이다. $\psi$가 단사인 것은 정확히 $\operatorname{Ker} \varphi = I$일 때이다. 특히 $I = \operatorname{Ker} \varphi$이면 $\psi$의 공역을 $\varphi(R)$로 선언한 것은 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (1)의 환 동형사상 $\eta$이다.
3. (가정이 필요하다) $I$가 $R$의 아이디얼이고 $\varphi : R \to R'$이 환 준동형이라 하자. 함수 $\chi : R/I \to R'$으로서 모든 $a \in R$에서 $\chi(a + I) = \varphi(a)$인 것이 있으면 $I \subseteq \operatorname{Ker} \varphi$이다.
4. (두 몫환 사이의 환 준동형) $R_1$, $R_2$가 환이고 $I_1$, $I_2$가 각각 $R_1$, $R_2$의 아이디얼이며, $\varphi : R_1 \to R_2$가 환 준동형이고 $\varphi(I_1) \subseteq I_2$라 하자. 함수 $R_1/I_1 \to R_2/I_2$로서 모든 $a \in R_1$에서 $a + I_1$을 $\varphi(a) + I_2$로 보내는 것이 정확히 하나 있고, 이 함수는 환 $R_1/I_1$에서 환 $R_2/I_2$로의 환 준동형이다. $\varphi : R_1 \to R_2$가 전사이면 이 함수도 전사이다.
5. (더 큰 아이디얼로) $I$와 $J$가 $R$의 아이디얼이고 $I \subseteq J$라 하자. 함수 $\theta : R/I \to R/J$로서 모든 $a \in R$에서 $\theta(a + I) = a + J$인 것이 정확히 하나 있다. $\theta$는 전사인 환 준동형이고 $\operatorname{Ker} \theta = \pi_I(J)$이다.
:::

:::english
Let $(R, +, \cdot)$ and $(R', +', \cdot')$ be rings; ring notation is used in both. Ring homomorphisms, ring isomorphisms, the kernel $\operatorname{Ker}$, images, and the image $\varphi(X)$ of a subset are as in the entry on ring homomorphisms; ideals are as in the entry on ideals; the quotient ring $R/I$, its elements $a + I$, its addition $(a + I) + (b + I) = (a + b) + I$ and its multiplication $(a + I)(b + I) = ab + I$ are as in the entry on quotient rings. When $I$ is an ideal of $R$, $\pi_I : R \to R/I$, $\pi_I(a) = a + I$, is the canonical homomorphism of item (5) of that entry, and for $X \subseteq R$ we write $\pi_I(X) = \{x + I : x \in X\}$.

1. (Ring homomorphism through a quotient ring) Let $I$ be an ideal of $R$, let $\varphi : R \to R'$ be a ring homomorphism, and suppose $I \subseteq \operatorname{Ker} \varphi$. There is exactly one function $\psi : R/I \to R'$ such that
   $$\psi(a + I) = \varphi(a)$$
   for every $a \in R$. $\psi$ is a ring homomorphism from the ring $R/I$ to the ring $R'$, and $\psi \circ \pi_I = \varphi$. This $\psi$ is called the **ring homomorphism induced** by $\varphi$ on $R/I$.
2. (Image and kernel) With the hypotheses and notation of (1), $\psi(R/I) = \varphi(R)$ and $\operatorname{Ker} \psi = \pi_I(\operatorname{Ker} \varphi)$. $\psi$ is injective exactly when $\operatorname{Ker} \varphi = I$. In particular, if $I = \operatorname{Ker} \varphi$, then $\psi$ with its codomain declared to be $\varphi(R)$ is the ring isomorphism $\eta$ of item (1) of the First Isomorphism Theorem for Rings.
3. (The hypothesis is needed) Let $I$ be an ideal of $R$ and let $\varphi : R \to R'$ be a ring homomorphism. If there is a function $\chi : R/I \to R'$ with $\chi(a + I) = \varphi(a)$ for every $a \in R$, then $I \subseteq \operatorname{Ker} \varphi$.
4. (Ring homomorphism between two quotient rings) Let $R_1$, $R_2$ be rings, let $I_1$, $I_2$ be ideals of $R_1$, $R_2$ respectively, let $\varphi : R_1 \to R_2$ be a ring homomorphism, and suppose $\varphi(I_1) \subseteq I_2$. There is exactly one function $R_1/I_1 \to R_2/I_2$ sending $a + I_1$ to $\varphi(a) + I_2$ for every $a \in R_1$, and this function is a ring homomorphism from the ring $R_1/I_1$ to the ring $R_2/I_2$. If $\varphi : R_1 \to R_2$ is surjective, so is this function.
5. (To a larger ideal) Let $I$ and $J$ be ideals of $R$ with $I \subseteq J$. There is exactly one function $\theta : R/I \to R/J$ such that $\theta(a + I) = a + J$ for every $a \in R$. $\theta$ is a surjective ring homomorphism and $\operatorname{Ker} \theta = \pi_I(J)$.
:::

## 직관

몫환 $R/I$는 $I$에 속하는 차이를 없는 것으로 치는 환입니다. 환 준동형 $\varphi$가 $I$의 원소를 이미 모두 $0$으로 보내면, $I$만큼 차이 나는 두 원소 $a$와 $a + x$($x \in I$)는 같은 값 $\varphi(a + x) = \varphi(a) + \varphi(x) = \varphi(a)$를 가집니다. 그래서 $a + I$에 값 $\varphi(a)$를 주어도 대표에 따라 값이 달라지지 않습니다. 이것이 (1)이고, $I \subseteq \operatorname{Ker} \varphi$가 아니면 이렇게 할 수 없다는 것이 (3)입니다.

비유로, 시각을 생각할 수 있습니다. 하루의 시각을 $12$시간짜리 벽시계로만 읽어도 "$4$시간마다 돌아오는 교대 근무의 몇 번째 시간인지"는 정해집니다. $12$시간의 차이는 $4$시간짜리 주기를 세 번 돈 것이기 때문입니다. 그러나 벽시계만으로는 "$5$시간마다 돌아오는 주기의 몇 번째 시간인지"는 정해지지 않습니다. 벽시계가 같게 보는 차이 전체($12$의 배수, 곧 $I$)가 알고 싶은 값을 바꾸지 않는 차이 전체($4$의 배수, 곧 $\operatorname{Ker} \varphi$나 (5)의 $J$)에 들어 있어야 한다는 것이 조건 $I \subseteq \operatorname{Ker} \varphi$에 해당합니다.

덧셈만 보면 이 정리는 군론 2의 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]을 덧셈군에 쓴 것과 같습니다. 함수가 하나로 정해지고 덧셈을 보존한다는 것, 상과 핵, 단사일 조건은 모두 거기서 옵니다. 환에서 새로 확인할 것은 곱셈 하나이고, 그것은 몫환의 곱 $(a + I)(b + I) = ab + I$와 $\varphi(ab) = \varphi(a)\varphi(b)$를 나란히 놓으면 끝납니다.

## 증명

:::idea
덧셈군 $(R, +)$에서 아이디얼은 정규부분군이므로 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]이 함수를 하나로 정해 주고 덧셈의 보존, 상, 핵, 단사일 조건을 준다. 곱셈의 보존만 몫환의 곱으로 한 줄씩 확인한다.
:::

:::hint
$a - b \in I \subseteq \operatorname{Ker} \varphi$이면 [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\varphi(a) = \varphi(b)$이다. 이것이 군의 정리가 쓰는 계산이다.
:::

:::hint
(5): (4)를 항등함수 $i_R$에 쓰거나, 군의 정리의 (5)를 덧셈군에 쓴다.
:::

:::proof
아래에서 "군의 정리의 ($k$)"는 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 ($k$), "준동형의 ($k$)"는 [[ring-homomorphism|환 준동형]]의 ($k$), "몫환의 ($k$)"는 [[quotient-ring|몫환]]의 ($k$)이다.

*군의 정리를 덧셈군에서 읽기.* $A$가 환이고 $K$가 $A$의 아이디얼이라 하자. [[ideal|아이디얼]]의 정의에 의해 $K$는 덧셈군 $(A, +)$의 부분군이고, $(A, +)$는 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 아벨군이므로 [[normal-subgroup|정규부분군]]의 (3)에 의해 $K$는 정규부분군이다. 군의 정리를 이런 덧셈군에 쓸 때는 [[left-coset|잉여류]]의 (8)과 [[quotient-group|몫군]]의 (6)의 덧셈 표기로 읽는다. 곧 잉여류 $aN$은 $a + K$이고, 몫군의 항등원 $N$은 $0 + K = K$이며, 공역 쪽 항등원 $e'$은 $0$이다. 몫환의 진술 머리에 의해 몫군 $A/K$는 환 $A/K$와 같은 집합이고 같은 덧셈을 갖는다. 몫환의 (5)에 의해 $\pi_K$는 덧셈군의 [[canonical-homomorphism|표준 준동형]]과 같은 함수이므로 군의 정리의 $\pi_N(X)$는 위의 $\pi_K(X)$이다. 끝으로 준동형의 (1)에 의해 환 준동형은 덧셈군 사이의 [[group-homomorphism|군 준동형]]이고, 군 준동형으로서의 [[homomorphism-kernel-and-image|핵]]은 환 준동형의 핵 $\operatorname{Ker}$과 같은 집합이다. 이 문단에 의해 아래에서 군의 정리가 말하는 핵, 상, 단사, 전사는 환에서의 것과 같다.

**(1)** $\varphi$는 덧셈군 $(R, +)$에서 $(R', +')$으로의 군 준동형이고 $I \subseteq \operatorname{Ker} \varphi$이다. 군의 정리의 (1)에 의해 함수 $\psi : R/I \to R'$으로서 모든 $a \in R$에서 $\psi(a + I) = \varphi(a)$인 것이 정확히 하나 있고, $\psi$는 덧셈을 보존하며 $\psi \circ \pi_I = \varphi$이다.

곱셈: $P, Q \in R/I$이면 $P = a + I$, $Q = b + I$인 $a, b \in R$이 있다. 몫환의 (2), $\psi$의 등식, 환 준동형의 정의에 의해
$$
\begin{aligned}
\psi(PQ) &= \psi(ab + I) = \varphi(ab) \\
&= \varphi(a)\varphi(b) = \psi(P)\psi(Q)
\end{aligned}
$$
이다. 따라서 $\psi$는 환 준동형이다.

**(2)** 군의 정리의 (2)에 의해 $\psi(R/I) = \varphi(R)$, $\operatorname{Ker} \psi = \pi_I(\operatorname{Ker} \varphi)$이고, $\psi$가 단사인 것은 정확히 $\operatorname{Ker} \varphi = I$일 때이다. $I = \operatorname{Ker} \varphi$라 하자. 모든 $a$에서 $\psi(a + I) = \varphi(a) \in \varphi(R)$이므로 같은 집합 $\psi$를 함수 $R/I \to \varphi(R)$로 선언할 수 있고, 이 함수는 모든 $a$에서 $a + I$를 $\varphi(a)$로 보낸다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (1)은 그런 함수 $R/\operatorname{Ker} \varphi \to \varphi(R)$가 정확히 하나라고 말하므로 이것은 그 $\eta$이다.

**(3)** $\varphi$는 덧셈군 사이의 군 준동형이고 $\chi$는 모든 $a$에서 $\chi(a + I) = \varphi(a)$인 함수이므로, 군의 정리의 (3)에 의해 $I \subseteq \operatorname{Ker} \varphi$이다.

**(4)** $\varphi$는 덧셈군 $(R_1, +)$에서 $(R_2, +)$로의 군 준동형이고 $I_1$, $I_2$는 각각 정규부분군이며 $\varphi(I_1) \subseteq I_2$이다. 군의 정리의 (4)에 의해 함수 $F : R_1/I_1 \to R_2/I_2$로서 모든 $a \in R_1$에서 $F(a + I_1) = \varphi(a) + I_2$인 것이 정확히 하나 있고, $F$는 덧셈을 보존하며, $\varphi$가 전사이면 $F$도 전사이다.

곱셈: $P, Q \in R_1/I_1$이면 $P = a + I_1$, $Q = b + I_1$인 $a, b \in R_1$이 있다. 몫환의 (2)를 $R_1/I_1$과 $R_2/I_2$에 쓰고 $\varphi(ab) = \varphi(a)\varphi(b)$를 쓰면
$$
\begin{aligned}
F(PQ) &= F(ab + I_1) = \varphi(ab) + I_2 \\
&= \varphi(a)\varphi(b) + I_2 \\
&= \bigl(\varphi(a) + I_2\bigr)\bigl(\varphi(b) + I_2\bigr) \\
&= F(P)F(Q)
\end{aligned}
$$
이다. 따라서 $F$는 환 준동형이다.

**(5)** $I$와 $J$는 덧셈군 $(R, +)$의 정규부분군이고 $I \subseteq J$이다. 군의 정리의 (5)에 의해 함수 $\theta : R/I \to R/J$로서 모든 $a$에서 $\theta(a + I) = a + J$인 것이 정확히 하나 있고, $\theta$는 덧셈을 보존하는 전사 함수이며 $\operatorname{Ker} \theta = \pi_I(J)$이다.

곱셈: $P = a + I$, $Q = b + I$이면 몫환의 (2)를 $R/I$와 $R/J$에 써서
$$
\begin{aligned}
\theta(PQ) &= \theta(ab + I) = ab + J \\
&= (a + J)(b + J) \\
&= \theta(P)\theta(Q)
\end{aligned}
$$
이다. 따라서 $\theta$는 전사인 환 준동형이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ[X]/X²ℤ[X]에서 상수항으로]
[[polynomial-ring|다항식환]]의 (1)에 의해 $\mathbb{Z}[X]$는 단위원을 갖는 가환환이므로 [[ideal|아이디얼]]의 (6)에 의해 $I = X^2\mathbb{Z}[X]$와 $X\mathbb{Z}[X]$는 아이디얼입니다. $\varphi : \mathbb{Z}[X] \to \mathbb{Z}$를 $0$에서의 대입 준동형, 곧 $\varphi(f) = f(0)$이라 하면 [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $\varphi$는 환 준동형입니다.

[[factor-theorem-for-polynomials|나머지 정리와 인수 정리]]의 (2)에 의해 $f(0) = 0$인 것은 정확히 $X - 0 = X$가 $f$를 나눌 때, 곧 $f = Xg$인 $g \in \mathbb{Z}[X]$가 있을 때입니다(다항식환의 (6)). 따라서 $\operatorname{Ker} \varphi = X\mathbb{Z}[X]$입니다. $X^2 g = X(Xg)$이므로 $I \subseteq \operatorname{Ker} \varphi$이고, (1)에 의해 $\psi(f + I) = f(0)$인 환 준동형 $\psi : \mathbb{Z}[X]/I \to \mathbb{Z}$가 정확히 하나 있습니다. 상수 다항식 $c$에서 $\psi(c + I) = c$이므로(대입 준동형의 (1)) $\psi$는 전사입니다.

$\psi$는 단사가 아닙니다. $\psi(X + I) = 0$인데 $X + I \ne 0 + I$이기 때문입니다. 실제로 $X = X^2 g$라면 다항식환의 (4)의 (iii)에 의해 $\operatorname{coef}_1(X) = 1$이고 (4)의 (ii)에 의해 $\operatorname{coef}_1(X^2 g) = 0$이어서 맞지 않으므로 $X \notin I$이고, [[quotient-ring|몫환]]의 (3)에 의해 $X + I \ne I$입니다. 이것은 $\operatorname{Ker} \varphi = X\mathbb{Z}[X] \ne I$라는 것과 (2)가 맞는 모습입니다. 또 $(X + I)(X + I) = X^2 + I = 0 + I$이므로, 몫환 $\mathbb{Z}[X]/I$에서는 $0$이 아닌 원소의 제곱이 $0$이 될 수 있습니다.
:::

:::counterexample[두 배 함수가 ℤ/10ℤ 위에 정하는 함수]
[[ring-homomorphism|환 준동형]]의 (7)의 (iv)의 함수 $d : \mathbb{Z} \to \mathbb{Z}$, $d(n) = 2n$은 덧셈군 $(\mathbb{Z}, +)$의 군 준동형이지만 환 준동형이 아닙니다. $d(10k) = 10(2k)$이므로 $d(10\mathbb{Z}) \subseteq 10\mathbb{Z}$이고, [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (4)에 의해 모든 정수 $a$에서 $a + 10\mathbb{Z}$를 $2a + 10\mathbb{Z}$로 보내는 함수 $F : \mathbb{Z}/10\mathbb{Z} \to \mathbb{Z}/10\mathbb{Z}$가 있고 $F$는 덧셈을 보존합니다.

그러나 $F$는 곱셈을 보존하지 않습니다. $F\bigl((1 + 10\mathbb{Z})(1 + 10\mathbb{Z})\bigr) = F(1 + 10\mathbb{Z}) = 2 + 10\mathbb{Z}$이고 $F(1 + 10\mathbb{Z})F(1 + 10\mathbb{Z}) = 4 + 10\mathbb{Z}$입니다. [[left-coset|잉여류]]의 (8)에 의해 $a + 10\mathbb{Z}$는 [[integers-modulo-n|법 n의 정수]]의 $[a]$이고, 그 항목의 (1)에 의해 $0 \le 2 < 4 \le 9$이므로 $[2] \ne [4]$입니다. 그래서 (4)에서 $\varphi$가 환 준동형이라는 가정을 "덧셈군의 준동형"으로 바꾸면 결론의 "환 준동형"이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[(1)에서 φ가 영 준동형이면 ψ와 그 핵은 무엇인가?]
영 준동형의 핵은 $R$ 전체이므로([[ring-homomorphism|환 준동형]]의 (7)의 (iii)) 모든 아이디얼 $I$에서 $I \subseteq \operatorname{Ker} \varphi$이고, $\psi$는 모든 $a + I$를 $0$으로 보내는 영 준동형입니다. (2)에 의해 $\operatorname{Ker} \psi = \pi_I(R) = R/I$ 전체이고, $\psi$가 단사인 것은 정확히 $I = R$일 때, 곧 $R/I = R/R$이 원소가 하나인 영환일 때입니다([[quotient-ring|몫환]]의 (4)의 (iii)).
:::

:::check[ℤ에서 I = 15ℤ, J = 3ℤ일 때 (5)의 θ의 핵의 원소를 모두 적어라.]
$15k = 3(5k)$이므로 $15\mathbb{Z} \subseteq 3\mathbb{Z}$이고, 두 집합은 [[ideal|아이디얼]]의 (7)에 의해 $\mathbb{Z}$의 아이디얼입니다. (5)에 의해 $\operatorname{Ker} \theta = \pi_I(3\mathbb{Z}) = \{3k + 15\mathbb{Z} : k \in \mathbb{Z}\}$입니다. [[division-theorem|나눗셈 정리]]로 $k = 5q + r$, $0 \le r \le 4$로 쓰면 $3k - 3r = 15q$이므로 $3k + 15\mathbb{Z} = 3r + 15\mathbb{Z}$입니다([[quotient-ring|몫환]]의 (3)). 따라서 핵은 $0 + 15\mathbb{Z}$, $3 + 15\mathbb{Z}$, $6 + 15\mathbb{Z}$, $9 + 15\mathbb{Z}$, $12 + 15\mathbb{Z}$의 다섯 원소이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 이 다섯은 서로 다릅니다.
:::
