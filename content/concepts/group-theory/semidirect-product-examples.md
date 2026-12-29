---
title: 반직곱의 예
title_en: Examples of Semidirect Products
aliases: [두 순환군의 반직곱, 메타순환군의 예, 이면체군은 반직곱, semidirect product of cyclic groups, dihedral group as a semidirect product, dicyclic group of order 12]
kind: proposition
field: group-theory
msc: ["20E22", "20B30"]
level: undergrad
summary: 두 유한 순환군의 반직곱은 정수 r 하나로 모두 적을 수 있다. 이면체군, 대칭군, 원소가 24개인 대칭군과 원소가 12개인 교대군, 체 위의 일반선형군이 반직곱임을 보인다. 이 꼴로 원소가 12개이면서 이면체군과도 교대군과도 다른 비아벨군을 얻고, 법 n 의 일차함수들이 이루는 군을 원소의 개수를 정해 만든다.
requires: [semidirect-product, isomorphism-of-semidirect-products, internal-semidirect-product, split-extension, holomorph-of-a-group, automorphism-group-of-a-group, automorphism-group-of-cyclic-groups, group-of-units-modulo-n, homomorphism-through-a-quotient, group-homomorphism, power-in-a-group, greatest-common-divisor, congruence-modulo-n, dihedral-group, infinite-dihedral-group, symmetric-group, alternating-group, cycle-permutation, order-of-symmetric-group, normal-subgroups-of-symmetric-group, elementary-abelian-group, field, invertible-matrix-over-a-domain, elementary-matrix-over-a-ring, order-of-an-element, group-isomorphism, cyclic-subgroup, subgroups-of-finite-cyclic-group, prime-number, number-groups, integers-modulo-n, finite-set, homomorphism-kernel-and-image, normal-subgroup, group, external-direct-product]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 External Semidirect Products (subsec-external-sdps)의 이면체군의 예, source/main.ptx:9176–9226; 소절 Internal Semidirect Products (subsec-internal-sdps)의 예, source/main.ptx:9471–9489; 소절 Groups of Order pq (subsec-order-pq), Theorem 'Classification for Groups of Order pq' (thm-order-pq), source/main.ptx:9595–9659"
    checked: original
    note: "출처는 원소가 2n개인 이면체군을 D_{2n}으로 쓰고 순환군 둘의 반직곱과 동형임을 보인다((2)의 첫 부분). Sₙ 을 Aₙ 과 (1 2)가 생성하는 부분군으로 나누는 것도 출처의 예이다((3)). 출처의 thm-order-pq 의 비아벨군은 (6)에서 d 가 소수인 경우이다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams (appendix-quals)의 원소 27개인 비아벨군 문제의 풀이, source/main.ptx:24060–24076; January 2023, Section I: Group Theory, Problem 2, 23700–23748; May 2021, Section I: Group Theory, Problem 2, 25301–25319"
    checked: original
    note: "출처의 풀이는 C₃ 과 C₉ 의 반직곱으로 원소가 27개인 비아벨군을 얻는다고 하지만, 그 식 φ(bⁱ)(a) = aⁱ 은 i 가 3의 배수이면 자기동형이 아니다. 확인 질문 '원소가 $3$개인 순환군을 왼쪽에, 원소가 $9$개인 순환군을 오른쪽에 둔 반직곱에는 어떤 것이 있는가?'가 이 경우를 다룬다. 뒤의 두 문제는 원소가 21개인 비아벨군을 묻고, 23700–23748줄의 풀이는 법 7 에서 1 을 2 로 보내는 자기동형을 쓴다. 예시 '원소가 21개인 비아벨군'이 같은 군이다."
  - ref: judson-abstract-algebra
    loc: "12.4절 Exercises, 연습문제 15 (a) (p.156)"
    checked: original
    note: "출처의 (a)는 S₃ 이 A₃ 과 {(1), (1 2)}의 반직곱임을 보이는 문제이다((3)에서 n = 3)."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반직곱 $N \rtimes_\alpha H$는 [[semidirect-product|반직곱]], 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]], $\operatorname{Aut}$는 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이다. $\mathbb{Z}$와 $\mathbb{Z}_n$은 [[number-groups|덧셈군]]이고 $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]]이다.

1. (두 유한 순환군의 반직곱) $n$, $m$이 자연수이고 $r$이 $r^m \equiv 1 \pmod n$인 정수라 하자. 그러면 $\gcd(r, n) = 1$이고, $j \ge 0$인 모든 정수 $j$와 모든 정수 $x$에서
   $$\alpha_r([j])([x]) = [r^j x]$$
   인 준동형 $\alpha_r : \mathbb{Z}_m \to \operatorname{Aut}(\mathbb{Z}_n)$이 정확히 하나 있다. 이것으로 정한 반직곱을
   $$\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$$
   으로 쓴다. 정수 $r$을 아래첨자로 쓴 이 기호는 $\mathbb{Z}_n \rtimes_{\alpha_r} \mathbb{Z}_m$을 뜻한다. $i, j \ge 0$이면 곱은 $([x], [i])([y], [j]) = ([x + r^i y], [i + j])$이다.
   - (i) $|\mathbb{Z}_n \rtimes_r \mathbb{Z}_m| = nm$이다. 이 군이 아벨군인 것은 정확히 $r \equiv 1 \pmod n$일 때이다.
   - (ii) 준동형 $\mathbb{Z}_m \to \operatorname{Aut}(\mathbb{Z}_n)$은 모두 $r^m \equiv 1 \pmod n$인 어떤 정수 $r$에 대한 $\alpha_r$이고, $\alpha_r = \alpha_{r'}$인 것은 정확히 $r \equiv r' \pmod n$일 때이다.
2. (이면체군) $n \ge 3$이면 [[dihedral-group|이면체군]] $D_n$에서 $\{e, s\}$는 $\langle r \rangle$의 여부분군이고 $D_n \cong \mathbb{Z}_n \rtimes_{-1} \mathbb{Z}_2$이다. [[infinite-dihedral-group|무한 이면체군]] $\operatorname{D}_\infty$에서 $\{e, \sigma\}$는 $\langle \tau \rangle$의 여부분군이고 $\operatorname{D}_\infty \cong \mathbb{Z} \rtimes_\beta \mathbb{Z}_2$이다. 여기서 $\beta([1])$은 각 정수 $x$에 $-x$를 대응시키는 함수이다.
3. (대칭군과 교대군) $X$가 원소가 둘 이상인 [[finite-set|유한집합]]이고 $t \in S_X$가 [[cycle-permutation|호환]]이면 $\{i_X, t\}$는 $S_X$에서 [[alternating-group|교대군]] $A_X$의 여부분군이다. 따라서 $n \ge 2$이면, $[1]$에서의 값이 $(1\ 2)$로 만든 켤레인 준동형 $\alpha : \mathbb{Z}_2 \to \operatorname{Aut}(A_n)$에 대하여 $S_n \cong A_n \rtimes_\alpha \mathbb{Z}_2$이다.
4. ($S_4$와 $A_4$) $V$가 교대군의 (6)의 부분군, 곧 $V = \{i, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$이라 하자.
   - (i) $H = \{\sigma \in S_4 : \sigma(4) = 4\}$는 $S_4$에서 $V$의 여부분군이고 $H \cong S_3$이다. $h \in H$에 $V$ 위의 켤레(각 $x \in V$에 $hxh^{-1}$을 대응시키는 함수)를 대응시키는 함수는 동형사상 $H \to \operatorname{Aut}(V)$이다.
   - (ii) $\langle (1\ 2\ 3) \rangle$은 $A_4$에서 $V$의 여부분군이다. 따라서 단사인 준동형 $\alpha : \mathbb{Z}_3 \to \operatorname{Aut}(\mathbb{Z}_2 \times \mathbb{Z}_2)$가 있어 $A_4 \cong (\mathbb{Z}_2 \times \mathbb{Z}_2) \rtimes_\alpha \mathbb{Z}_3$이다.
5. (원소가 $12$개인 군) $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$는 원소가 $12$개인 비아벨군이고, 위수가 $2$인 원소는 $([0], [2])$ 하나뿐이다. $D_6$에는 위수가 $2$인 원소가 $7$개, $A_4$에는 $3$개 있다. 따라서 세 군은 어느 둘도 동형이 아니다.
6. (법 $n$의 일차함수) $n$이 자연수이고 $C$가 $U(n)$의 부분군이라 하자. $P \in C$와 $K \in \mathbb{Z}_n$에 대하여 각 $x \in \mathbb{Z}_n$에 $Px + K$를 대응시키는 함수 전체의 집합은 $S_{\mathbb{Z}_n}$의 부분군이고 원소가 $n \cdot |C|$개이다. 이 군이 아벨군인 것은 정확히 $C = \{[1]\}$일 때이다. 특히 $p$가 [[prime-number|소수]]이고 자연수 $d$가 $p - 1$을 나누면 $U(p)$의 원소 $d$개인 부분군 $C$가 정확히 하나 있고, 이 $C$로 원소가 $pd$개인 군을 얻는다. 이 군은 $d \ge 2$이면 비아벨군이다.
7. (일반선형군) $F$가 [[field|체]]이고 $n$이 자연수라 하자. 군 $GL_n(F)$와 행렬식은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이고, $U_1(u)$는 [[elementary-matrix-over-a-ring|기본행렬]], 곧 $(1, 1)$ 성분이 $u$이고 나머지 대각성분이 $1$이며 그 밖의 성분이 $0$인 행렬이다. $\{A \in GL_n(F) : \det A = 1\}$은 $GL_n(F)$의 정규부분군이고 $\{U_1(u) : u \in F^\times\}$은 그 여부분군이며 $F^\times$과 동형이다.
:::

:::english
Semidirect products, complements and $\operatorname{Aut}$ are as in the corresponding entries. $\mathbb{Z}$ and $\mathbb{Z}_n$ are additive groups and $U(n)$ is the group of units modulo $n$.

1. (Semidirect products of two finite cyclic groups) Let $n$, $m$ be positive integers and $r$ an integer with $r^m \equiv 1 \pmod n$. Then $\gcd(r, n) = 1$, and there is exactly one homomorphism $\alpha_r : \mathbb{Z}_m \to \operatorname{Aut}(\mathbb{Z}_n)$ with $\alpha_r([j])([x]) = [r^j x]$ for all integers $j \ge 0$ and $x$. The semidirect product it determines is written $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$; with an integer $r$ as subscript this means $\mathbb{Z}_n \rtimes_{\alpha_r} \mathbb{Z}_m$. For $i, j \ge 0$ the product is $([x], [i])([y], [j]) = ([x + r^i y], [i + j])$.
   - (i) $|\mathbb{Z}_n \rtimes_r \mathbb{Z}_m| = nm$. This group is abelian if and only if $r \equiv 1 \pmod n$.
   - (ii) Every homomorphism $\mathbb{Z}_m \to \operatorname{Aut}(\mathbb{Z}_n)$ is $\alpha_r$ for some integer $r$ with $r^m \equiv 1 \pmod n$, and $\alpha_r = \alpha_{r'}$ if and only if $r \equiv r' \pmod n$.
2. (Dihedral groups) If $n \ge 3$, then $\{e, s\}$ is a complement of $\langle r \rangle$ in $D_n$ and $D_n \cong \mathbb{Z}_n \rtimes_{-1} \mathbb{Z}_2$. In the infinite dihedral group $\operatorname{D}_\infty$, $\{e, \sigma\}$ is a complement of $\langle \tau \rangle$ and $\operatorname{D}_\infty \cong \mathbb{Z} \rtimes_\beta \mathbb{Z}_2$, where $\beta([1])$ sends each integer $x$ to $-x$.
3. (Symmetric and alternating groups) If $X$ is a finite set with at least two elements and $t \in S_X$ is a transposition, then $\{i_X, t\}$ is a complement of $A_X$ in $S_X$. Hence for $n \ge 2$ we have $S_n \cong A_n \rtimes_\alpha \mathbb{Z}_2$, where $\alpha([1])$ is conjugation by $(1\ 2)$.
4. ($S_4$ and $A_4$) Let $V = \{i, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$.
   - (i) $H = \{\sigma \in S_4 : \sigma(4) = 4\}$ is a complement of $V$ in $S_4$, and $H \cong S_3$. Sending $h \in H$ to conjugation by $h$ on $V$ is an isomorphism $H \to \operatorname{Aut}(V)$.
   - (ii) $\langle (1\ 2\ 3) \rangle$ is a complement of $V$ in $A_4$. Hence $A_4 \cong (\mathbb{Z}_2 \times \mathbb{Z}_2) \rtimes_\alpha \mathbb{Z}_3$ for some injective homomorphism $\alpha : \mathbb{Z}_3 \to \operatorname{Aut}(\mathbb{Z}_2 \times \mathbb{Z}_2)$.
5. (Groups with $12$ elements) $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$ is a nonabelian group with $12$ elements whose only element of order $2$ is $([0], [2])$. The group $D_6$ has $7$ elements of order $2$ and $A_4$ has $3$. Hence no two of the three groups are isomorphic.
6. (Affine functions modulo $n$) Let $n$ be a positive integer and $C$ a subgroup of $U(n)$. The set of all functions sending $x \in \mathbb{Z}_n$ to $Px + K$ with $P \in C$, $K \in \mathbb{Z}_n$ is a subgroup of $S_{\mathbb{Z}_n}$ with $n \cdot |C|$ elements. It is abelian if and only if $C = \{[1]\}$. In particular, if $p$ is a prime and a positive integer $d$ divides $p - 1$, then $U(p)$ has exactly one subgroup $C$ with $d$ elements, and this $C$ gives a group with $pd$ elements, which is nonabelian if $d \ge 2$.
7. (General linear groups) Let $F$ be a field and $n$ a positive integer. Then $\{A \in GL_n(F) : \det A = 1\}$ is a normal subgroup of $GL_n(F)$, and $\{U_1(u) : u \in F^\times\}$ is a complement of it and is isomorphic to $F^\times$.
:::

## 직관

반직곱은 추상적인 정의로 들으면 낯설지만, 이미 만난 군 가운데 여럿이 반직곱입니다. 이면체군에서는 회전 전체가 정규부분군이고 반사 하나가 그 여부분군을 만듭니다. 반사는 회전 $r^k$을 $r^{-k}$으로 뒤집습니다. 이 "뒤집기"가 $\alpha$입니다.

(1)은 반직곱 가운데 가장 계산하기 쉬운 것들입니다. $\mathbb{Z}_n$의 자기동형은 어떤 수를 곱하는 것뿐이므로, $\mathbb{Z}_m$의 생성원 $[1]$이 어떤 수 $r$을 곱하는 것으로 작용할지만 정하면 됩니다. $[1]$을 $m$번 더하면 $[0]$이 되므로 $r$을 $m$번 곱한 것은 아무것도 하지 않아야 합니다. 이것이 $r^m \equiv 1 \pmod n$입니다.

(5)의 군은 이 방법으로 얻는 첫 새로운 군입니다. $\mathbb{Z}_4$의 $[1]$은 $\mathbb{Z}_3$을 뒤집고 $[2]$는 가만히 둡니다. 뒤집는 일은 두 번이면 원래대로 돌아오지만 $\mathbb{Z}_4$에서는 네 번을 더해야 $[0]$이 되기 때문입니다. 그래서 $[1]$이나 $[3]$을 둘째 성분으로 갖는 원소는 위수가 $2$가 될 수 없고, 이 점이 이면체군과 다릅니다.

## 증명

:::idea
(1)은 $\mathbb{Z}$에서 나가는 준동형을 몫군 $\mathbb{Z}_m$으로 내린다. (2)–(4)와 (7)은 정규부분군과 여부분군을 찾는 일이고, 유한군에서는 원소의 개수를 센다. (6)은 홀로모프로 가는 준동형의 상을 읽은 것이다.
:::

:::hint
(4)의 (i)에서 $x \in V$이고 $h(4) = 4$이면 $(hxh^{-1})(4) = h(x(4))$입니다.
:::

:::hint
(5)에서 $([x], [j])^2$의 둘째 성분을 먼저 보십시오.
:::

:::hint
(7)에서 $\det$와, $u$에 $U_1(u)$를 대응시키는 함수를 이어 보십시오.
:::

:::proof
**(1)** $r^m - 1$은 $n$의 배수이고 $m \ge 1$이므로, $r$과 $n$을 함께 나누는 소수는 $1$을 나누게 되어 없다. 따라서 $\gcd(r, n) = 1$이다. $P = [r] \in U(n)$이라 하면 군 $U(n)$에서 $P^m = [r^m] = [1]$이다. 각 정수 $j$에 $P^j$을 대응시키는 함수 $\mathbb{Z} \to U(n)$은 준동형이고 $m\mathbb{Z}$는 그 핵에 포함되므로, [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $[j]$를 $P^j$으로 보내는 준동형 $\mathbb{Z}_m \to U(n)$이 있다. 이것과 [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (1)의 동형사상 $U(n) \to \operatorname{Aut}(\mathbb{Z}_n)$의 합성을 $\alpha_r$이라 하면 $j \ge 0$에서 $\alpha_r([j])([x]) = [r^j][x] = [r^jx]$이다. $\mathbb{Z}_m$의 모든 원소는 $j \ge 0$인 $[j]$이므로 이런 함수는 하나뿐이다. 곱의 식은 정의이다.

*(i).* 반직곱의 (4)에 의해 원소는 $nm$개이다. $\mathbb{Z}_n$과 $\mathbb{Z}_m$은 아벨군이므로 반직곱의 (6)에 의해 아벨군인 것은 정확히 $\alpha_r$이 자명할 때이다. $\alpha_r([1])([1]) = [r]$이므로 자명하면 $r \equiv 1 \pmod n$이고, $r \equiv 1 \pmod n$이면 모든 $j$에서 $[r^jx] = [x]$이다.

*(ii).* $\beta : \mathbb{Z}_m \to \operatorname{Aut}(\mathbb{Z}_n)$이 준동형이면 순환군의 자기동형군의 (1)에 의해 $\beta([1])$은 $[x]$를 $[rx]$로 보내는 함수이고 $r$은 $\gcd(r, n) = 1$인 정수이다. $\beta([m]) = \beta([0])$은 항등함수이므로 $[r^m] = [1]$이고, $j \ge 0$에서 $\beta([j]) = \beta([1])^j$이므로 $\beta = \alpha_r$이다. $\alpha_r = \alpha_{r'}$이면 $[1]$에서의 값을 $[1]$에서 견주어 $[r] = [r']$이고, 거꾸로 $[r] = [r']$이면 $[r^j] = [r'^j]$이다.

**(2)** 이면체군의 (4)에 의해 $|\langle r \rangle| = n$, $|D_n| = 2n$이고, 그 (3)에 의해 반사는 회전이 아니므로 $\langle r \rangle \cap \{e, s\} = \{e\}$이다. $srs^{-1} = r^{-1}$이고 $\langle r \rangle$과 $s$의 원소의 곱이 $D_n$의 모든 원소이므로 $\langle r \rangle$은 정규부분군이다. 여부분군과 내부 반직곱의 (4)의 (i)에 의해 $\{e, s\}$는 여부분군이고, $D_n$은 $s$로 만든 켤레로 정한 반직곱과 동형이다. $[x]$를 $r^x$으로, $[j]$를 $s^j$으로 보내는 동형사상으로 옮기면 $sr^xs^{-1} = r^{-x}$은 $[x]$를 $[-x]$로 보내는 것이므로, [[isomorphism-of-semidirect-products|반직곱의 동형 판정]]의 (1)에 의해 $D_n \cong \mathbb{Z}_n \rtimes_{-1} \mathbb{Z}_2$이다.

무한 이면체군의 (2)에 의해 모든 원소는 $\tau^k$과 $\tau^k\sigma$ 가운데 정확히 한 꼴로 하나로 쓰이고 $\sigma\tau\sigma^{-1} = \tau^{-1}$이다. 따라서 $\langle \tau \rangle$은 정규부분군이고 $\{e, \sigma\}$는 그 여부분군이다. 정수 $x$를 $\tau^x$으로 보내는 함수는 $\mathbb{Z}$에서 $\langle \tau \rangle$로의 동형사상이고 $\sigma\tau^x\sigma^{-1} = \tau^{-x}$이므로 앞과 같다.

**(3)** 교대군의 (1)과 (2)에 의해 $A_X$는 $S_X$의 정규부분군이고 $|S_X| = 2|A_X|$이다. $t$는 홀치환이므로 $A_X \cap \{i_X, t\} = \{i_X\}$이다. 여부분군과 내부 반직곱의 (4)의 (i)을 쓴다. $n \ge 2$이면 $t = (1\ 2)$로 두고, $[j]$를 $t^j$으로 보내는 동형사상 $\mathbb{Z}_2 \to \{i, t\}$로 옮긴다.

**(4)** *(i).* $V$는 $S_4$의 정규부분군이다([[normal-subgroups-of-symmetric-group|대칭군의 정규부분군]]의 (3)에서 $h$를 항등함수로 둔다). $H$는 부분군이고 $H \cong S_3$이다([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (1)의 (ii)). $V$의 $i$가 아닌 원소는 $4$를 $3$, $2$, $1$로 보내므로 $V \cap H = \{i\}$이고, $|V| \cdot |H| = 4 \cdot 6 = 24 = |S_4|$이므로 $H$는 여부분군이다.

$h$에 켤레를 대응시키는 함수 $H \to \operatorname{Aut}(V)$는 여부분군과 내부 반직곱의 (1)의 준동형이다. $h$가 핵에 속하면 모든 $x \in V$에서 $x(4) = (hxh^{-1})(4) = h(x(4))$이다. $x(4)$는 $1$, $2$, $3$, $4$를 모두 값으로 가지므로 $h = i$이다. 곧 이 준동형은 단사이다. $V$는 원소가 $4$개이고 $i$가 아닌 원소의 위수가 모두 $2$인 아벨군이므로 [[elementary-abelian-group|기본 아벨군]]의 (6)에 의해 $|\operatorname{Aut}(V)| = 6 = |H|$이고, 이 준동형은 동형사상이다.

*(ii).* $V$는 $A_4$에서도 정규부분군이다. $\langle (1\ 2\ 3) \rangle$은 원소가 $3$개이고 $|V| = 4$, $|A_4| = 12$이므로 여부분군과 내부 반직곱의 (4)의 (ii)에 의해 여부분군이다. $\langle (1\ 2\ 3) \rangle \subseteq H$이므로 (i)에 의해 켤레가 주는 준동형은 단사이다. $V \cong \mathbb{Z}_2 \times \mathbb{Z}_2$는 기본 아벨군의 (3)이고, 반직곱의 동형 판정의 (1)로 옮긴다.

**(5)** $(-1)^4 = 1$이므로 (1)에서 $r = -1$로 둘 수 있고, $-1 \not\equiv 1 \pmod 3$이므로 비아벨군이다. $g = ([x], [j])$, $0 \le j \le 3$이라 하자. $g^2 = ([x + (-1)^jx], [2j])$이다. $j$가 $1$이나 $3$이면 $[2j] = [2] \ne [0]$이므로 $g^2$은 항등원이 아니다. $j$가 $0$이나 $2$이면 $g^2 = ([2x], [0])$이고, 이것이 항등원인 것은 정확히 $[x] = [0]$일 때이다. 따라서 위수가 $2$인 원소는 $([0], [2])$뿐이다. 이면체군의 (6)에 의해 $D_6$에는 위수가 $2$인 원소가 $7$개, 교대군의 (5)에 의해 $A_4$에는 $3$개 있다. 동형사상은 위수가 $2$인 원소를 위수가 $2$인 원소로 보내므로([[group-isomorphism|군의 동형]]의 (3)의 (v)) 세 군은 서로 동형이 아니다.

**(6)** $P \in C$에 $\lambda_P$를 대응시키는 준동형 $\alpha : C \to \operatorname{Aut}(\mathbb{Z}_n)$은 단사이다(순환군의 자기동형군의 (1)). [[holomorph-of-a-group|홀로모프]]의 (3)의 단사 준동형 $\mathbb{Z}_n \rtimes_\alpha C \to \operatorname{Hol}(\mathbb{Z}_n)$과 그 (1)의 단사 준동형 $\theta$의 합성은 $(K, P)$를 $x$에서의 값이 $Px + K$인 함수로 보낸다. 따라서 문제의 집합은 $S_{\mathbb{Z}_n}$의 부분군이고 $\mathbb{Z}_n \rtimes_\alpha C$와 동형이며 원소가 $n \cdot |C|$개이다. $\mathbb{Z}_n$과 $C$는 아벨군이고 $\alpha$는 단사이므로, 반직곱의 (6)에 의해 아벨군인 것은 정확히 $C = \{[1]\}$일 때이다. $p$가 소수이면 $U(p) \cong \operatorname{Aut}(\mathbb{Z}_p)$는 원소가 $p - 1$개인 순환군이므로(순환군의 자기동형군의 (4)의 (i)), [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 $d$마다 그런 $C$가 정확히 하나 있다.

**(7)** 정역 위의 가역행렬과 GLₙ 의 (4)와 (6)에 의해 $\det : GL_n(F) \to F^\times$은 준동형이고, 문제의 정규부분군은 그 핵이다. [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 (1)에 의해 $U_1(u)U_1(v) = U_1(uv)$이므로 $u$에 $U_1(u)$를 대응시키는 함수 $F^\times \to GL_n(F)$는 준동형이고, 그 항목의 (7)에 의해 $\det U_1(u) = u$이다. 따라서 $\det$는 전사이고, 포함 함수와 $\det$가 주는 짧은 완전열이 이 준동형으로 갈라진다. [[split-extension|군의 짧은 완전열과 갈라짐]]의 (2)에 의해 $\{U_1(u) : u \in F^\times\}$은 여부분군이고 $F^\times$과 동형이다.
:::

## 예시와 반례

:::example[원소가 21개인 비아벨군]
(6)에서 $p = 7$, $d = 3$으로 둡니다. $U(7)$의 원소가 $3$개인 부분군은 $C = \{[1], [2], [4]\}$입니다. $x$를 $Px + K$로 보내는 $21$개의 함수가 비아벨군을 이룹니다. 예컨대 $f(x) = 2x$, $g(x) = x + [1]$이면 $f(g(x)) = 2x + [2]$이고 $g(f(x)) = 2x + [1]$입니다. (1)의 기호로는 $2^3 = 8 \equiv 1 \pmod 7$이므로 이 군은 $\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3$과 동형입니다.
:::

:::example[ℤ₉와 ℤ₃의 반직곱]
$4^3 = 64 = 7 \cdot 9 + 1$이므로 $\mathbb{Z}_9 \rtimes_4 \mathbb{Z}_3$을 만들 수 있습니다. $4 \not\equiv 1 \pmod 9$이므로 원소가 $27$개인 비아벨군입니다. $([1], [0])$의 위수는 $9$입니다.
:::

:::counterexample[조건을 만족하지 않는 r]
$n = 5$, $m = 2$, $r = 2$이면 $r^m = 4 \not\equiv 1 \pmod 5$입니다. 식 $\alpha([j])([x]) = [2^jx]$에 $j = 0$과 $j = 2$를 넣으면 $[x]$와 $[4x]$가 나오는데, $\mathbb{Z}_2$에서는 $[0] = [2]$입니다. 따라서 이 식은 $\mathbb{Z}_2$ 위의 함수를 정하지 못하고 $\mathbb{Z}_5 \rtimes_2 \mathbb{Z}_2$라는 기호는 뜻이 없습니다.
:::

## 확인 질문

:::check[원소가 $3$개인 순환군을 왼쪽에, 원소가 $9$개인 순환군을 오른쪽에 둔 반직곱에는 어떤 것이 있는가?]
직곱뿐입니다. (1)의 (ii)에 의해 $r^9 \equiv 1 \pmod 3$인 $r$을 찾으면 됩니다. $r \equiv 2 \pmod 3$이면 $r^9 \equiv (-1)^9 = -1 \pmod 3$이고, $r \equiv 0$이면 $r^9 \equiv 0$이므로 $r \equiv 1 \pmod 3$뿐입니다. 이때 $\alpha_r$은 자명한 준동형입니다.
:::

:::check[$F$의 원소가 $2$개이면 (7)의 두 부분군은 무엇인가?]
$F^\times = \{1\}$이므로 $\{U_1(u) : u \in F^\times\} = \{I_n\}$이고, 가역행렬의 행렬식은 모두 $1$이므로 정규부분군은 $GL_n(F)$ 전체입니다. $n = 1$이고 $F$가 임의의 체이면 거꾸로 정규부분군이 $\{I_1\}$이고 여부분군이 $GL_1(F)$ 전체입니다.
:::
