---
title: 부분군의 중심화 부분군과 N/C 정리
title_en: The Centralizer of a Subgroup and the N/C Theorem
aliases: [부분군의 중심화 부분군, N/C 정리, 정규화 부분군과 중심화 부분군의 몫, centralizer of a subgroup, N/C theorem, normalizer/centralizer theorem]
kind: theorem
field: group-theory
msc: ["20D45", "20E07"]
level: undergrad
summary: 부분군 H 의 모든 원소와 교환되는 원소 전체 C_G(H)는 정규화 부분군 N_G(H)의 정규부분군이고, 몫군 N_G(H)/C_G(H)는 자기동형군 Aut(H)의 부분군과 동형이다. 이것에서 유한군의 원소의 개수의 가장 작은 소인수 p 에 대하여 원소가 p 개인 정규부분군이 중심에 든다는 것이 나온다.
requires: [group, subgroup, centralizer-and-normalizer, subgroup-examples, automorphism-group-of-a-group, family-of-sets, normal-subgroup, group-homomorphism, quotient-group, group-isomorphism, prime-number, cyclic-subgroup, euler-phi-function, subgroup-criteria, group-action-examples, first-isomorphism-theorem, homomorphism-kernel-and-image, automorphism-group-of-cyclic-groups, lagrange-theorem, prime-factorization-exists, finite-product, common-divisor-divides-gcd, alternating-group, elementary-abelian-group, center-of-symmetric-group]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, Section I: Group Theory(June 2010 은 Section I: Groups)의 문제들: June 2023 절의 Problem 1, source/main.ptx:23258–23329; May 2019 절의 Problem 2, 27227–27245; January 2015 절의 Problem 2, 30103–30127과 Problem 3, 30129–30158; June 2010 절의 Problem 1, 32519–32552; Orbits and Stabilizers 절의 소절 The Class Equation (subsec-class-eq), Definition 'Centralizer' (def-centralizer)와 Exercise 'Center is Intersection of Centrilizers' (exe-centrilizer-intersection-is-center), 7527–7558"
    checked: original
    note: "출처(main.ptx:23258–23329)는 C_G(H)가 N_G(H)의 정규부분군이고 N_G(H)/C_G(H)가 Aut(H)의 부분군과 동형이라는 것을 증명하는 시험 문제이고, 풀이는 g 에 켤레 자기동형을 대응시키는 준동형의 핵이 C_G(H)라는 것이다. 이 항목의 (2)의 증명도 이것이다. 27227–27245, 30129–30158, 32519–32552줄의 세 문제는 H 가 정규부분군일 때 G/C_G(H)가 Aut(H)의 부분군과 동형이라는 같은 문제이다((3)). 출처의 본문(7527–7540줄)은 원소의 중심화 부분군만 정의하고 Z_G(g)로 쓰며, 7549–7558줄은 Z(G)가 모든 원소의 중심화 부분군의 교집합이라는 연습문제이다((1)의 (i)). 30103–30127줄은 원소가 385개인 군에서 원소가 7개인 정규부분군이 중심에 든다는 것을, 켤레가 주는 Aut(P)로의 준동형의 상의 원소의 개수가 385 와 6 을 함께 나누어야 한다는 것으로 보이는 문제이다. 출처의 풀이에는 그 수가 핵의 원소의 개수로 적혀 있다. (4)와 (5)가 같은 논법이다."
  - ref: judson-abstract-algebra
    loc: "3.5절 Exercises, 연습문제 53 (p.43); 10.4절 Exercises, 연습문제 12 (p.131)"
    checked: original
    note: "출처의 연습문제 53 은 부분군 H 의 모든 원소와 교환되는 원소 전체 C(H)가 G 의 부분군임을 증명하게 하고 이것을 'the centralizer of H in G' 라 부른다. 10.4절의 연습문제 12 는 원소 g 의 중심화 부분군 C(g)가 부분군이라는 것과, g 가 정규부분군을 생성하면 C(g)도 정규부분군이라는 것을 증명하게 한다. 뒤의 것은 (3)의 첫 결론에서 H 가 순환군인 경우이다."
  - ref: vendramin-blurbs
    loc: "Burnside's cyclic numbers theorem, cyclic.tex:101–105"
    checked: original
    note: "출처는 순환군인 부분군 M(원소 m 개)에서 |Aut(M)| = φ(m)이고, x ∈ N_G(M)이 정하는 자기동형의 위수가 |G| 의 약수이면서 φ(m)의 약수라는 것으로 N_G(M) ⊆ C_G(M)을 보인다. 이 항목의 (5)가 같은 논법이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $H$가 $G$의 [[subgroup|부분군]]이라 하자. 원소의 중심화 부분군 $C_G(a)$와 정규화 부분군 $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것이고, 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5), 켤레로 옮기는 함수 $c_g$와 $\operatorname{Aut}$는 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이다.
$$\begin{aligned} C_G(H) = \{&g \in G : \text{모든 } h \in H \\ &\text{에서 } gh = hg\} \end{aligned}$$
를 $H$의 **중심화 부분군**(centralizer)이라 한다. 다음이 성립한다.

1. (부분군)
   - (i) $C_G(H)$는 $G$의 부분군이고, [[family-of-sets|집합족]] $\{C_G(h) : h \in H\}$의 교집합이다. $C_G(G) = Z(G)$이고, $a \in G$이면 $C_G(\langle a \rangle) = C_G(a)$이다.
   - (ii) $H$가 아벨군인 것은 정확히 $H \subseteq C_G(H)$일 때이다.
   - (iii) $C_G(H)$는 $N_G(H)$에 포함되고 군 $N_G(H)$의 [[normal-subgroup|정규부분군]]이다.
2. (**N/C 정리**) $g \in N_G(H)$이면 $c_g$를 $H$로 제한하여 $H \to H$로 선언한 함수 $c_g|_H$는 $\operatorname{Aut}(H)$의 원소이다. 각 $g$에 $c_g|_H$를 대응시키는 함수 $\rho : N_G(H) \to \operatorname{Aut}(H)$는 [[group-homomorphism|준동형]]이고 그 핵은 $C_G(H)$이다. 따라서 [[quotient-group|몫군]] $N_G(H)/C_G(H)$는 $\operatorname{Aut}(H)$의 부분군과 [[group-isomorphism|동형]]이다.
3. (정규부분군인 경우) $H$가 $G$의 정규부분군이면 $C_G(H)$도 $G$의 정규부분군이고 $G/C_G(H)$는 $\operatorname{Aut}(H)$의 부분군과 동형이다.
4. (가장 작은 소인수) $G$가 유한군이고, $p$가 $|G|$를 나누는 [[prime-number|소수]]이며 $|G|$를 나누는 모든 소수 $q$가 $p \le q$를 만족한다고 하자. $N$이 원소가 $p$개인 $G$의 정규부분군이면 $N \subseteq Z(G)$이다.
5. (순환 부분군) $G$가 유한군이고 $H$가 [[cyclic-subgroup|순환군]]이며 $\gcd(|N_G(H)|, \varphi(|H|)) = 1$이면 $N_G(H) = C_G(H)$이다. 여기서 $\varphi$는 [[euler-phi-function|오일러 피 함수]]이다.
:::

:::english
Let $G$ be a group with identity $e$ and let $H$ be a subgroup of $G$. The centralizer $C_G(a)$ of an element and the normalizer $N_G(H)$ are those of the entry on centralizers and normalizers, the center $Z(G)$ is that of item (5) of the examples of subgroups, and conjugation $c_g$ and $\operatorname{Aut}$ are those of the entry on the automorphism group of a group. The set
$$\begin{aligned} C_G(H) = \{&g \in G : gh = hg \\ &\text{for every } h \in H\} \end{aligned}$$
is called the **centralizer** of $H$. The following hold.

1. (Subgroup)
   - (i) $C_G(H)$ is a subgroup of $G$, and it is the intersection of the family $\{C_G(h) : h \in H\}$. We have $C_G(G) = Z(G)$, and $C_G(\langle a \rangle) = C_G(a)$ for $a \in G$.
   - (ii) $H$ is abelian exactly when $H \subseteq C_G(H)$.
   - (iii) $C_G(H)$ is contained in $N_G(H)$ and is a normal subgroup of the group $N_G(H)$.
2. (**N/C theorem**) If $g \in N_G(H)$, then the restriction $c_g|_H$ of $c_g$ to $H$, declared as a function $H \to H$, is an element of $\operatorname{Aut}(H)$. The function $\rho : N_G(H) \to \operatorname{Aut}(H)$ sending each $g$ to $c_g|_H$ is a homomorphism with kernel $C_G(H)$. Hence the quotient group $N_G(H)/C_G(H)$ is isomorphic to a subgroup of $\operatorname{Aut}(H)$.
3. (The normal case) If $H$ is a normal subgroup of $G$, then $C_G(H)$ is also a normal subgroup of $G$, and $G/C_G(H)$ is isomorphic to a subgroup of $\operatorname{Aut}(H)$.
4. (Smallest prime divisor) Let $G$ be a finite group, let $p$ be a prime dividing $|G|$, and suppose that every prime $q$ dividing $|G|$ satisfies $p \le q$. If $N$ is a normal subgroup of $G$ with $p$ elements, then $N \subseteq Z(G)$.
5. (Cyclic subgroups) If $G$ is a finite group, $H$ is cyclic and $\gcd(|N_G(H)|, \varphi(|H|)) = 1$, then $N_G(H) = C_G(H)$. Here $\varphi$ is Euler's phi function.
:::

## 직관

$N_G(H)$의 원소 $g$는 켤레로 $H$를 $H$ 안에서 뒤섞습니다. 이 뒤섞는 방식은 아무 치환이나 되는 것이 아니라 $H$의 곱셈을 지키는 치환, 곧 $H$의 자기동형입니다. $C_G(H)$는 그 가운데 아무것도 움직이지 않는 $g$들이므로, $C_G(H)$만큼을 뭉개면 서로 다른 뒤섞기만 남습니다. 이것이 N/C 정리입니다.

이 정리는 $\operatorname{Aut}(H)$가 작을 때 힘이 납니다. $H$의 자기동형이 몇 개 없으면 $N_G(H)/C_G(H)$가 작을 수밖에 없고, 유한군에서 $|N_G(H)|$와 $|\operatorname{Aut}(H)|$가 서로소이면 $N_G(H) = C_G(H)$가 됩니다. (4)와 (5)가 그런 경우입니다. 원소가 $p$개인 군의 자기동형은 $p - 1$개뿐인데, $p$가 $|G|$의 가장 작은 소인수이면 $|G|$와 $p - 1$에는 $1$보다 큰 공약수가 없습니다. 그래서 켤레가 $N$의 원소를 움직일 여지가 없습니다.

## 증명

:::idea
$c_g|_H$를 대응시키는 준동형의 핵을 계산하고 제1 동형 정리를 쓴다. (4)와 (5)는 그 상의 원소의 개수가 $|N_G(H)|$와 $|\operatorname{Aut}(H)|$를 함께 나눈다는 것에서 나온다.
:::

:::hint
$g$가 $H$의 모든 원소와 교환된다는 것을 $c_g$로 다시 써 보라.
:::

:::hint
(4): 상의 원소의 개수가 $1$이 아니라면 그것을 나누는 소수 $q$가 있다. $q$는 $p - 1$과 $|G|$를 나눈다.
:::

:::proof
**(1)** (i) $g \in C_G(H)$인 것은 정확히 모든 $h \in H$에서 $g \in C_G(h)$일 때이므로 $C_G(H) = \bigcap \{C_G(h) : h \in H\}$이다. [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)에 의해 각 $C_G(h)$는 부분군이므로 $e$는 모두에 속하고, $a$, $b$가 모두에 속하면 $ab$와 $a^{-1}$도 모두에 속한다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $C_G(H)$는 부분군이다. $H = G$이면 정의가 중심의 정의와 같다. $a \in \langle a \rangle$이므로 $C_G(\langle a \rangle) \subseteq C_G(a)$이다. 거꾸로 $g \in C_G(a)$이면 $a \in C_G(g)$이고, [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\langle a \rangle \subseteq C_G(g)$이므로 $g \in C_G(\langle a \rangle)$이다.

(ii) $H \subseteq C_G(H)$라는 것은 모든 $g, h \in H$에서 $gh = hg$라는 것이다.

(iii)은 (2)에서 함께 보인다.

**(2)** $g \in N_G(H)$이면 $c_g(H) = gHg^{-1} = H$이다. [[group-action-examples|군의 작용의 예]]의 (6)의 (i)에 의해 $c_g|_H : H \to gHg^{-1} = H$는 동형사상이므로 $c_g|_H \in \operatorname{Aut}(H)$이다. $g, g' \in N_G(H)$이고 $h \in H$이면 같은 항목의 (4)의 (ii)에 의해 $c_{gg'}(h) = c_g(c_{g'}(h))$이므로 $\rho(gg') = \rho(g) \circ \rho(g')$이고 $\rho$는 준동형이다.

$g \in N_G(H)$가 $\operatorname{Ker} \rho$에 속하는 것은 정확히 모든 $h \in H$에서 $ghg^{-1} = h$, 곧 $gh = hg$일 때이다. 따라서 $\operatorname{Ker} \rho = N_G(H) \cap C_G(H)$이다. $g \in C_G(H)$이면 모든 $h \in H$에서 $ghg^{-1} = h$이므로 $gHg^{-1} = H$이고 $g \in N_G(H)$이다. 따라서 $C_G(H) \subseteq N_G(H)$이고 $\operatorname{Ker} \rho = C_G(H)$이다. [[normal-subgroup|정규부분군]]의 (4)에 의해 $C_G(H)$는 군 $N_G(H)$의 정규부분군이고, 이것이 (1)의 (iii)이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $N_G(H)/C_G(H) \cong \rho(N_G(H))$이고, 오른쪽은 $\operatorname{Aut}(H)$의 부분군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)).

**(3)** 중심화 부분군과 정규화 부분군의 (4)에 의해 $N_G(H) = G$이므로 (1)의 (iii)과 (2)이다.

**(4)** $N$은 정규부분군이므로 (2)의 $\rho$는 $G$에서 $\operatorname{Aut}(N)$으로의 준동형이다. $m = |\rho(G)|$라 하자. $|N| = p$이므로 [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (4)의 (i)에 의해 $|\operatorname{Aut}(N)| = p - 1$이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $m \mid p - 1$이다. $\rho(G) \cong G/\operatorname{Ker} \rho$이므로 [[quotient-group|몫군]]의 (5)에 의해 $m \mid |G|$이다.

$m \ge 2$라 하자. [[prime-factorization-exists|소인수분해의 존재]]와 유한 곱의 (P4)([[finite-product|유한 곱]])에 의해 $m$을 나누는 소수 $q$가 있다. $q \mid p - 1$이고 $p - 1 \ge 1$이므로 $q \le p - 1 < p$이다. 한편 $q \mid |G|$이므로 가정에 의해 $p \le q$이다. 이것은 어긋난다. 따라서 $m = 1$이고 $G = \operatorname{Ker} \rho = C_G(N)$이다. 곧 $N$의 모든 원소가 $G$의 모든 원소와 교환되므로 $N \subseteq Z(G)$이다.

**(5)** $m = |\rho(N_G(H))|$라 하자. 위와 같이 $m$은 $|N_G(H)|$를 나누고 $|\operatorname{Aut}(H)|$를 나눈다. [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (2)에 의해 $|\operatorname{Aut}(H)| = \varphi(|H|)$이다. [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $m \mid 1$이고 $m = 1$이다. 따라서 $N_G(H) = \operatorname{Ker} \rho = C_G(H)$이다.
:::

## 예시와 반례

:::example[$S_3$의 부분군 $A_3$]
$A_3 = \langle (1\ 2\ 3) \rangle$은 아벨군이므로 (1)의 (ii)에 의해 $A_3 \subseteq C_{S_3}(A_3)$입니다. $(1\ 2)$는 $(1\ 2\ 3)$과 교환되지 않습니다. $c_{(1\ 2)}((1\ 2\ 3)) = (1\ 3\ 2)$이기 때문입니다. $|S_3| = 6$이고 $|A_3| = 3$이므로 $C_{S_3}(A_3)$의 원소의 개수는 $3$의 배수이면서 $6$의 약수이고 $6$이 아닙니다. 따라서 $C_{S_3}(A_3) = A_3$입니다. $A_3$은 정규부분군이므로 (3)에 의해 $S_3/A_3$이 $\operatorname{Aut}(A_3)$에 들어가고, 둘 다 원소가 $2$개이므로 여기서는 $\operatorname{Aut}(A_3)$ 전체가 나옵니다.
:::

:::example[$A_4$의 부분군 $V$]
[[alternating-group|교대군]]의 (6)의 $V$는 원소가 $4$개인 기본 아벨 $2$-군입니다([[elementary-abelian-group|기본 아벨군]]). $V$는 아벨군이므로 $V \subseteq C_{A_4}(V)$이고, $|C_{A_4}(V)|$는 $4$의 배수이면서 $12$의 약수입니다. $(1\ 2\ 3)$은 $(1\ 2)(3\ 4)$를 켤레로 $(2\ 3)(1\ 4)$로 옮기므로 $C_{A_4}(V)$에 속하지 않습니다. 따라서 $C_{A_4}(V) = V$입니다.

$V$는 $A_4$에서 위수가 $2$ 이하인 원소 전체이므로 켤레로 옮겨도 $V$이고, 정규부분군입니다. 그래서 (3)에 의해 원소가 $3$개인 군 $A_4/V$가 $\operatorname{Aut}(V) \cong S_3$의 부분군과 동형입니다. $(1\ 2\ 3)$은 $V$의 항등원 아닌 세 원소를 돌려 가며 옮깁니다. 이때는 $\operatorname{Aut}(V)$ 전체가 나오지 않습니다.
:::

:::counterexample[(4)에서 가장 작은 소인수라는 가정을 빼면: $S_3$의 $A_3$]
$|S_3| = 6$의 가장 작은 소인수는 $2$이고, $A_3$은 원소가 $3$개인 정규부분군입니다. $3$은 $6$을 나누는 소수이지만 가장 작은 것이 아닙니다. [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $Z(S_3)$은 항등치환만으로 이루어지므로 $A_3$은 중심에 들지 않습니다. 증명에서 막히는 곳은 $|\rho(S_3)| = 2$가 $3 - 1$도 나누고 $6$도 나눈다는 점입니다.
:::

## 확인 질문

:::check[원소가 $2$개인 정규부분군은 어떤 군에서든 중심에 드는가?]
듭니다. $G$가 유한군이고 $N = \{e, n\}$이면 $2$는 가장 작은 소수이므로 (4)에서 바로 나옵니다. $G$가 무한군이어도 됩니다. $g \in G$이면 $gng^{-1} \in N$이고, $gng^{-1} = e$이면 $n = e$가 되므로 $gng^{-1} = n$, 곧 $gn = ng$입니다.
:::

:::check[$H$와 $K$가 $G$의 부분군일 때 $H \subseteq C_G(K)$와 $K \subseteq C_G(H)$는 같은 말인가?]
같은 말입니다. 둘 다 "모든 $h \in H$와 모든 $k \in K$에서 $hk = kh$이다"라는 뜻입니다.
:::
