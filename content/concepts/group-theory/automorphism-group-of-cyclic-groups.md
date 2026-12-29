---
title: 순환군의 자기동형군
title_en: Automorphism Groups of Cyclic Groups
aliases: [순환군의 자기동형, Aut(Z_n), Aut(Z), automorphisms of cyclic groups]
kind: theorem
field: group-theory
msc: ["20D45", "20F28", "11A07"]
level: undergrad
summary: 원소가 n 개인 순환군의 자기동형은 n 과 서로소인 정수 a 에 대한 a제곱 함수이고, 자기동형군은 법 n 의 단원군 U(n)과 동형이며 원소가 φ(n)개인 아벨군이다. 무한 순환군의 자기동형은 항등함수와 역원을 취하는 함수 둘뿐이다. 홀수인 소수의 거듭제곱 개의 원소를 갖는 순환군의 자기동형군은 순환군이고, 원소가 8개인 순환군의 자기동형군은 순환군이 아니다.
requires: [automorphism-group-of-a-group, integers-modulo-n, number-groups, group-of-units-modulo-n, cyclic-subgroup, power-in-a-group, euler-phi-function, group-isomorphism, prime-number, order-of-an-element, generators-of-zn, subgroup-generated-by-a-subset, classification-of-cyclic-groups, laws-of-exponents, order-of-cyclic-subgroup, moduli-with-primitive-roots, order-divides-group-order, euler-phi-of-prime-power, prime-power-divisors, subgroups-of-finite-cyclic-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "11.5절 Additional Exercises: Automorphisms, 7–12 (p.140); 9.4절 Exercises, 연습문제 38, 39 (p.123)"
    checked: original
    note: "출처 11.5절의 9–12 는 ϕ_k(a) = ka 가 ℤ_n 의 준동형이고, 동형사상인 것은 k 가 생성원일 때이며, ℤ_n 의 자기동형은 모두 이 꼴이고, U(n) → Aut(ℤ_n)이 동형이라는 것을 차례로 증명하게 하는 문제이다. 이것이 이 항목의 (1)이다. 같은 절의 7 은 Aut(ℤ)를 묻고((3)), 8 은 ℤ₈ 의 자기동형을 모두 찾고 Aut(ℤ₈) ≅ U(8)을 증명하게 한다((5)). 9.4절의 연습문제 38, 39 는 Aut(ℤ₆)와 Aut(ℤ)를 구하는 문제이다."
  - ref: macdonald-modern-algebra
    loc: "Cyclic Groups 절의 소절 Definition and First Properties (subsec-cyclic-groups), Proposition 'Aut(C_n)' (prop-aut-cn)과 Corollary 'Aut(C_p)' (cor-aut-cp), source/main.ptx:4474–4496; Group Homomorphisms 절의 소절 Automorphism? I'm Am 'em! (subsec-automorphisms), Exercise 'Aut(ℤ)' (ex-z-aut), source/main.ptx:3247–3260"
    checked: original
    note: "출처(main.ptx:4474–4484)는 [j] 를 y ↦ y^j 로 보내는 함수가 단원군에서 Aut(C_n)으로의 동형이라고 증명 없이 진술하고((2)), 4490–4496줄에서 소수 p 에 대하여 Aut(C_p) ≅ C_{p−1} 이라 한다((4)의 (i)). 3247–3260줄은 Aut(ℤ) ≅ ℤ/2 를 연습문제로 두고 풀이를 싣지 않았다((3))."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 자연수라 하자. 자기동형과 $\operatorname{Aut}$는 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이다. $\mathbb{Z}_n$과 그 덧셈, 곱셈은 [[integers-modulo-n|법 n의 정수]], 군 $(\mathbb{Z}, +)$와 $(\mathbb{Z}_n, +)$는 [[number-groups|수로 이루어진 군]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], 순환군과 생성원은 [[cyclic-subgroup|순환 부분군]], 거듭제곱 $x^a$는 [[power-in-a-group|군의 거듭제곱]]의 것이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]]만을 가리키고, 이 항목에서 자기동형은 $\psi$, $\lambda$, $j$로 쓴다.

1. ($\mathbb{Z}_n$) $P \in U(n)$에 대하여 $\lambda_P : \mathbb{Z}_n \to \mathbb{Z}_n$을 모든 $Q \in \mathbb{Z}_n$에서 $\lambda_P(Q) = PQ$인 함수라 하자. 곧 $P = [a]$이면 모든 정수 $x$에서 $\lambda_P([x]) = [ax]$이다. 그러면 $\lambda_P \in \operatorname{Aut}((\mathbb{Z}_n, +))$이고, 각 $P$에 $\lambda_P$를 대응시키는 함수 $U(n) \to \operatorname{Aut}((\mathbb{Z}_n, +))$는 [[group-isomorphism|동형사상]]이다.
2. (유한 순환군) $G$가 원소가 $n$개인 순환군이라 하자. $\gcd(a, n) = 1$인 정수 $a$마다, 각 $x \in G$에 $x^a$를 대응시키는 함수 $\psi_a : G \to G$는 $G$의 자기동형이고, $G$의 자기동형은 모두 이 꼴이다. $\gcd(a, n) = \gcd(b, n) = 1$이면 $\psi_a = \psi_b$인 것은 정확히 $a \equiv b \pmod n$일 때이고 $\psi_a \circ \psi_b = \psi_{ab}$이다. 각 $[a] \in U(n)$에 $\psi_a$를 대응시키는 함수 $U(n) \to \operatorname{Aut}(G)$는 동형사상이다. 따라서 $\operatorname{Aut}(G) \cong U(n)$은 원소가 $\varphi(n)$개인 아벨군이다.
3. (무한 순환군) $\operatorname{Aut}((\mathbb{Z}, +))$는 항등함수와, 각 $x$에 $-x$를 대응시키는 함수로 이루어진 원소가 $2$개인 군이다. $G$가 무한군인 순환군이면 $\operatorname{Aut}(G)$는 $i_G$와, 각 $x$에 $x^{-1}$을 대응시키는 함수로 이루어진 원소가 $2$개인 군이다.
4. (자기동형군이 순환군일 조건) $G$가 원소가 $n$개인 순환군이면, $\operatorname{Aut}(G)$가 순환군인 것은 정확히 $n$이 $1$, $2$, $4$ 가운데 하나이거나, [[prime-number|소수]] $p \ne 2$와 자연수 $k$가 있어 $n = p^k$이거나 $n = 2p^k$일 때이다. 특히 다음이 성립한다.
   - (i) $G$가 원소가 $p$개인 군이고 $p$가 소수이면 $G$는 순환군이고, $\operatorname{Aut}(G)$는 원소가 $p - 1$개인 순환군이다.
   - (ii) $p \ne 2$가 소수이고 $k$가 자연수이며 $G$가 원소가 $p^k$개인 순환군이면, $\operatorname{Aut}(G)$는 원소가 $p^{k-1}(p - 1)$개인 순환군이고, $\operatorname{Aut}(G)$에서 [[order-of-an-element|위수]]가 $2$인 원소는 각 $x$에 $x^{-1}$을 대응시키는 함수 하나뿐이다.
5. ($\mathbb{Z}_8$) $\operatorname{Aut}((\mathbb{Z}_8, +))$는 원소가 $4$개이고, 그 모든 원소 $\psi$에서 $\psi \circ \psi$는 항등함수이다. 따라서 이 군은 순환군이 아니다.
:::

:::english
Let $n$ be a positive integer. Automorphisms and $\operatorname{Aut}$ are those of the entry on the automorphism group of a group. $\mathbb{Z}_n$ with its addition and multiplication is that of the integers modulo $n$, the groups $(\mathbb{Z}, +)$ and $(\mathbb{Z}_n, +)$ are those of the groups of numbers, $U(n)$ is the group of units modulo $n$, cyclic groups and generators are those of the entry on cyclic subgroups, and the power $x^a$ is that of powers in a group. The letter $\varphi$ denotes only Euler's phi function; in this entry automorphisms are written $\psi$, $\lambda$, $j$.

1. ($\mathbb{Z}_n$) For $P \in U(n)$ let $\lambda_P : \mathbb{Z}_n \to \mathbb{Z}_n$ be the function with $\lambda_P(Q) = PQ$ for every $Q \in \mathbb{Z}_n$. That is, if $P = [a]$, then $\lambda_P([x]) = [ax]$ for every integer $x$. Then $\lambda_P \in \operatorname{Aut}((\mathbb{Z}_n, +))$, and the function $U(n) \to \operatorname{Aut}((\mathbb{Z}_n, +))$ sending each $P$ to $\lambda_P$ is an isomorphism.
2. (Finite cyclic groups) Let $G$ be a cyclic group with $n$ elements. For each integer $a$ with $\gcd(a, n) = 1$ the function $\psi_a : G \to G$ sending each $x \in G$ to $x^a$ is an automorphism of $G$, and every automorphism of $G$ is of this form. If $\gcd(a, n) = \gcd(b, n) = 1$, then $\psi_a = \psi_b$ exactly when $a \equiv b \pmod n$, and $\psi_a \circ \psi_b = \psi_{ab}$. The function $U(n) \to \operatorname{Aut}(G)$ sending each $[a] \in U(n)$ to $\psi_a$ is an isomorphism. Hence $\operatorname{Aut}(G) \cong U(n)$ is an abelian group with $\varphi(n)$ elements.
3. (Infinite cyclic groups) $\operatorname{Aut}((\mathbb{Z}, +))$ is a group with $2$ elements, consisting of the identity function and the function sending each $x$ to $-x$. If $G$ is an infinite cyclic group, then $\operatorname{Aut}(G)$ is a group with $2$ elements, consisting of $i_G$ and the function sending each $x$ to $x^{-1}$.
4. (When the automorphism group is cyclic) If $G$ is a cyclic group with $n$ elements, then $\operatorname{Aut}(G)$ is cyclic exactly when $n$ is one of $1$, $2$, $4$, or $n = p^k$ or $n = 2p^k$ for some prime $p \ne 2$ and some positive integer $k$. In particular, the following hold.
   - (i) If $G$ is a group with $p$ elements and $p$ is prime, then $G$ is cyclic and $\operatorname{Aut}(G)$ is a cyclic group with $p - 1$ elements.
   - (ii) If $p \ne 2$ is a prime, $k$ is a positive integer and $G$ is a cyclic group with $p^k$ elements, then $\operatorname{Aut}(G)$ is a cyclic group with $p^{k-1}(p - 1)$ elements, and the only element of order $2$ in $\operatorname{Aut}(G)$ is the function sending each $x$ to $x^{-1}$.
5. ($\mathbb{Z}_8$) $\operatorname{Aut}((\mathbb{Z}_8, +))$ has $4$ elements, and $\psi \circ \psi$ is the identity function for each of its elements $\psi$. Hence this group is not cyclic.
:::

## 직관

순환군에서는 생성원 하나를 어디로 보낼지만 정하면 준동형이 정해집니다. 그것이 자기동형이 되려면 생성원을 생성원으로 보내야 합니다. $(\mathbb{Z}_n, +)$에서 생성원 $[1]$이 갈 수 있는 곳은 생성원 전체인 $U(n)$이고, $[1]$을 $[a]$로 보내는 자기동형은 "$a$를 곱하기"입니다. 두 번 이어서 하면 곱한 수끼리 곱해지므로 자기동형의 합성이 $U(n)$의 곱셈이 됩니다.

여기서 군 $\mathbb{Z}_n$의 연산은 덧셈이지만 자기동형군의 연산은 곱셈에서 옵니다. 그래서 순환군의 자기동형군이라도 순환군이 아닐 수 있습니다((5)). 자기동형군은 언제나 아벨군이지만((2)), 순환군인지는 법 $n$의 원시근이 있는지의 물음과 같습니다((4)).

## 증명

:::idea
[[automorphism-group-of-a-group|군의 자기동형군]]의 (6)에 의해 자기동형은 생성원의 상으로 정해지고, 그 상은 생성원이어야 한다. $\mathbb{Z}_n$에서 이것을 정리한 뒤 동형사상으로 다른 순환군에 옮긴다. (4)는 $U(n)$이 언제 순환군인지에 관한 정리이다.
:::

:::hint
$\psi \in \operatorname{Aut}((\mathbb{Z}_n, +))$이면 $P = \psi([1])$은 생성원이다. $\lambda_P$와 $\psi$를 $[1]$에서 견주어 보라.
:::

:::hint
(4)의 (ii)의 뒷부분: 유한 순환군에는 원소가 $2$개인 부분군이 많아야 하나 있다.
:::

:::proof
$i$로 항등함수를 나타낸다.

**(1)** [[integers-modulo-n|법 n의 정수]]의 (3)의 분배법칙에 의해 $\lambda_P(Q + R) = P(Q + R) = PQ + PR = \lambda_P(Q) + \lambda_P(R)$이므로 $\lambda_P$는 $(\mathbb{Z}_n, +)$에서 $(\mathbb{Z}_n, +)$로의 준동형이다. 곱셈의 결합법칙에 의해 $P, P' \in U(n)$이면
$$\begin{aligned} \lambda_P(\lambda_{P'}(Q)) &= P(P'Q) \\ &= (PP')Q = \lambda_{PP'}(Q) \end{aligned}$$
이고, $[1]$이 곱셈의 항등원이므로 $\lambda_{[1]} = i$이다. $P'$을 군 $U(n)$에서 $P$의 역원으로 두면 $\lambda_P \circ \lambda_{P'} = \lambda_{P'} \circ \lambda_P = i$이다. 그러므로 $\lambda_P(Q) = \lambda_P(R)$이면 $\lambda_{P'}$을 취하여 $Q = R$이고, $Q = \lambda_P(\lambda_{P'}(Q))$이다. 곧 $\lambda_P$는 전단사이고 $\lambda_P \in \operatorname{Aut}((\mathbb{Z}_n, +))$이다. 위의 식에 의해 $P$에 $\lambda_P$를 대응시키는 함수는 준동형이다. $\lambda_P([1]) = P$이므로 $\lambda_P = \lambda_{P'}$이면 $P = P'$이고, 이 함수는 단사이다.

전사: $\psi \in \operatorname{Aut}((\mathbb{Z}_n, +))$라 하자. [[cyclic-subgroup|순환 부분군]]의 (5)에 의해 $[1]$은 $(\mathbb{Z}_n, +)$의 생성원이다. [[group-isomorphism|군의 동형]]의 (3)의 (ii)에 의해 $P = \psi([1])$도 생성원이고, [[generators-of-zn|ℤ_n의 생성원]]의 (3)에 의해 $P \in U(n)$이다. $\lambda_P([1]) = P = \psi([1])$이고 $\{[1]\}$은 생성 집합이므로([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (3)) [[automorphism-group-of-a-group|군의 자기동형군]]의 (6)에 의해 $\psi = \lambda_P$이다.

**(2)** $g$가 $G$의 생성원이라 하자. [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 모든 정수 $k$에서 $\bar\gamma([k]) = g^k$인 동형사상 $\bar\gamma : \mathbb{Z}_n \to G$가 있다. [[automorphism-group-of-a-group|군의 자기동형군]]의 (5)에 의해 $\psi$에 $\bar\gamma \circ \psi \circ \bar\gamma^{-1}$을 대응시키는 함수는 $\operatorname{Aut}((\mathbb{Z}_n, +))$에서 $\operatorname{Aut}(G)$로의 동형사상이다. $\gcd(a, n) = 1$이고 $x = g^k$이면 [[laws-of-exponents|지수법칙]]의 (2)에 의해
$$\begin{aligned} &(\bar\gamma \circ \lambda_{[a]} \circ \bar\gamma^{-1})(g^k) \\ &\quad = \bar\gamma([ak]) = g^{ak} \\ &\quad = (g^k)^a = x^a \end{aligned}$$
이므로 $\bar\gamma \circ \lambda_{[a]} \circ \bar\gamma^{-1} = \psi_a$이다. (1)의 동형사상과 합성하면 $[a]$에 $\psi_a$를 대응시키는 함수 $U(n) \to \operatorname{Aut}(G)$는 동형사상이다. 따라서 $\psi_a \in \operatorname{Aut}(G)$이고, 자기동형은 모두 이 꼴이며, $\psi_a = \psi_b$인 것은 정확히 $[a] = [b]$, 곧 $a \equiv b \pmod n$일 때이고, $\psi_a \circ \psi_b = \psi_{ab}$이다. 법 n의 단원군의 (2), (5)에 의해 $U(n)$은 원소가 $\varphi(n)$개인 아벨군이고, 군의 동형의 (3)의 (i), (iii)에 의해 $\operatorname{Aut}(G)$도 그렇다.

**(3)** $\psi \in \operatorname{Aut}((\mathbb{Z}, +))$라 하자. $1$은 생성원이므로 $\psi(1)$도 생성원이고, [[generators-of-zn|ℤ_n의 생성원]]의 (5)에 의해 $\psi(1)$은 $1$이거나 $-1$이다. $j(x) = -x$라 하면 $(\mathbb{Z}, +)$는 아벨군이므로 군의 자기동형군의 (8)에 의해 $j \in \operatorname{Aut}((\mathbb{Z}, +))$이다. $i(1) = 1$, $j(1) = -1$이므로 군의 자기동형군의 (6)에 의해 $\psi = i$이거나 $\psi = j$이다. $1 \ne -1$이므로 $i \ne j$이다.

$G$가 무한군인 순환군이고 $g$가 그 생성원이면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (5)에 의해 $g$의 위수는 무한하고, [[classification-of-cyclic-groups|순환군의 분류]]의 (1)에 의해 $\gamma(k) = g^k$인 $\gamma : \mathbb{Z} \to G$는 동형사상이다. 군의 자기동형군의 (5)에 의해 $\operatorname{Aut}(G) = \{\gamma \circ i \circ \gamma^{-1}, \gamma \circ j \circ \gamma^{-1}\}$이고 두 원소는 서로 다르다. 앞의 것은 $i_G$이고, 뒤의 것은 $g^k$를 $g^{-k} = (g^k)^{-1}$로 보낸다([[laws-of-exponents|지수법칙]]의 (3)).

**(4)** (2)에 의해 $\operatorname{Aut}(G) \cong U(n)$이므로 군의 동형의 (3)의 (ii)에 의해 $\operatorname{Aut}(G)$가 순환군인 것은 정확히 $U(n)$이 순환군일 때이고, [[moduli-with-primitive-roots|원시근이 있는 법]]의 (3)에 의해 이것은 정확히 $n$이 진술의 꼴일 때이다.

(i) [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $G$는 순환군이다. $n = p$는 $2$이거나, $2$가 아닌 소수 $p$에 대한 $p^1$이므로 진술의 꼴이다. 따라서 $\operatorname{Aut}(G)$는 순환군이고, 원소가 $\varphi(p) = p - 1$개이다([[euler-phi-function|오일러 피 함수]]의 (4)).

(ii) $n = p^k$는 진술의 꼴이므로 $A = \operatorname{Aut}(G)$는 순환군이고, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 원소가 $p^{k-1}(p - 1)$개이다. $j(x) = x^{-1}$이라 하자. $G$는 아벨군이므로 $j \in A$이고 $j \circ j = i_G$이다. $j = i_G$라 하면 $G$의 생성원 $g$에서 $g^2 = e$이므로([[order-of-an-element|원소의 위수]]의 (2)) $\operatorname{ord}(g) = p^k$가 $2$를 나누어 $p^k \le 2$이다. 그런데 $p$는 $2$가 아닌 소수이므로 $p \ge 3$이고 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $p^k \ge p \ge 3$이므로 어긋난다. 따라서 $j \ne i_G$이고 $j$의 위수는 $2$이다.

$\psi \in A$의 위수도 $2$라 하자. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $\{i_G, j\}$와 $\{i_G, \psi\}$는 원소가 $2$개인 $A$의 부분군이다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (1), (2)에 의해 유한 순환군 $A$에 원소가 $2$개인 부분군은 많아야 하나이므로 두 부분군은 같고 $\psi = j$이다.

**(5)** $1 \le a \le 8$이고 $\gcd(a, 8) = 1$인 정수 $a$는 $1, 3, 5, 7$이다. 따라서 $\varphi(8) = 4$이고 $U(8) = \{[1], [3], [5], [7]\}$이다. $1$, $9$, $25$, $49$는 모두 법 $8$에서 $1$과 합동이므로 $P \in U(8)$이면 $PP = [1]$이고 (1)에 의해 $\lambda_P \circ \lambda_P = \lambda_{[1]} = i$이다. (1)에 의해 모든 자기동형은 $\lambda_P$이므로 앞의 진술이 성립한다. 따라서 모든 원소의 위수는 $2$ 이하이고, 원소가 $4$개이므로 순환 부분군의 크기의 (4)에 의해 순환군이 아니다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_5$의 자기동형]
$U(5) = \{[1], [2], [3], [4]\}$이므로 $(\mathbb{Z}_5, +)$의 자기동형은 $1$, $2$, $3$, $4$를 곱하는 네 함수입니다. $\lambda_{[2]}$를 거듭 합성하면 $2, 4, 8, 16$, 곧 법 $5$에서 $2, 4, 3, 1$을 곱하는 함수가 차례로 나오므로 $\lambda_{[2]}$가 이 자기동형군의 생성원입니다. (4)의 (i)의 말대로 원소가 $4$개인 순환군이고, 위수가 $2$인 원소는 $\lambda_{[4]}$, 곧 $x$를 $-x$로 보내는 함수뿐입니다.
:::

:::example[원소가 $12$개 이하인 순환군의 자기동형의 개수]
(2)에 의해 원소가 $n$개인 순환군의 자기동형은 $\varphi(n)$개입니다.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $\varphi(n)$ | 1 | 1 | 2 | 2 | 4 | 2 |

| $n$ | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|
| $\varphi(n)$ | 6 | 4 | 6 | 4 | 10 | 4 |

이 가운데 자기동형군이 순환군이 아닌 것은 (4)에 의해 $n = 8$과 $n = 12$입니다. $U(12) = \{[1], [5], [7], [11]\}$에서도 $25$, $49$, $121$이 모두 법 $12$에서 $1$과 합동입니다.
:::

:::counterexample[$\mathbb{Z}_4$에서 $2$를 곱하는 함수]
$2$는 $4$와 서로소가 아니므로 이 정리가 다루지 않는 수입니다. $f([x]) = [2x]$는 $(\mathbb{Z}_4, +)$에서 $(\mathbb{Z}_4, +)$로의 준동형이지만 $f([2]) = [4] = [0] = f([0])$이므로 단사가 아니고, 자기동형이 아닙니다.
:::

## 확인 질문

:::check[자기동형이 항등함수뿐인 순환군은 무엇인가?]
원소가 $1$개이거나 $2$개인 군입니다. 이때 $\varphi(1) = \varphi(2) = 1$이므로 (2)에 의해 자기동형이 하나입니다. $n \ge 3$이면 $[1] \ne [-1]$이고 $[-1] \in U(n)$이므로 자기동형이 둘 이상이고, 무한 순환군의 자기동형은 (3)에 의해 둘입니다.
:::

:::check[원소가 $9$개인 순환군의 자기동형군의 생성원을 하나 찾을 수 있는가?]
$\operatorname{Aut}(G) \cong U(9)$이고 $\varphi(9) = 6$입니다. $2$의 거듭제곱 $2, 4, 8, 16, 32, 64$는 법 $9$에서 $2, 4, 8, 7, 5, 1$이므로 $U(9)$에서 $[2]$의 위수는 $6$입니다. 따라서 $x$를 $x^2$으로 보내는 $\psi_2$가 생성원입니다. 위수가 $2$인 원소는 $\psi_8 = \psi_{-1}$ 하나입니다.
:::
