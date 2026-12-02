---
title: 이면체군의 판정
title_en: Recognizing the Dihedral Group
aliases: [이면체군과 동형일 조건, 이면체군의 관계식, recognizing dihedral groups]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "n ≥ 3 이고 군의 원소 a, b가 ord(a) = n, b ∉ ⟨a⟩, b² = e, bab⁻¹ = a⁻¹ 을 만족하면 r^k를 a^k로, r^k s를 a^k b로 보내는 함수는 D_n에서의 단사 준동형이고, 원소가 2n개인 군이면 D_n과 동형이다. S₃ ≅ D₃ 이다."
requires: [set, function, injective-surjective-bijective, disjoint-cycles-commute, finite-set, number-of-elements-is-unique, subset-of-finite-set, congruence-modulo-n, group, group-basic-properties, subgroup, power-in-a-group, laws-of-exponents, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, group-action-examples, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, symmetric-group, order-of-symmetric-group, cycle-permutation, conjugate-of-a-cycle, parity-of-a-permutation, dihedral-group, center-and-conjugacy-classes-of-dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5.2절 Theorem 5.21(p.66–67); 9.4절 Exercises, 연습문제 10, 13, 14(p.122), 55(p.124); 12.2절 Theorem 12.15 의 증명(p.149–150); 23.2절 Example 23.25(p.301–302); 3.1절 Symmetries(p.31–33)와 3.2절 Example 3.13(p.35); 15.4절 Exercises, 연습문제 24(p.188); 14.1절 Example 14.7(p.169)"
    checked: original
    note: "출처 Theorem 5.21(p.66)은 D_n 이 위수 n 인 r 와 위수 2 인 s 의 곱 전체이고 srs = r⁻¹ 이라는 것을 D_n 쪽에서 말한다. 거꾸로 어떤 군의 원소가 이 관계식을 만족하면 그 군(의 부분군)이 D_n 과 동형이라는 판정을, 출처는 쓰는 곳마다 그 자리에서 말한다: 12.2절 Theorem 12.15 의 증명(p.150)은 'T R_θ T = R_θ⁻¹ … Consequently, G must be isomorphic to D_n', Example 23.25(p.302)는 'τ² = id, σ⁴ = id, τστ = σ⁻¹ … hence, G must be isomorphic to D_4', 연습문제 9.4.55 (i)(p.124)는 '곱이 하나로 정해지므로 … the dihedral group' 이라 쓰고, 동형사상을 만들지는 않는다(검색어 'isomorphic to D' 8건, 'relations … satisf/hold' 2건, 'must be … dihedral' 0건, 'presentation'·'generators and relations' 은 무관하거나 참고문헌뿐, 9.4절 연습문제 1–55 를 처음부터 읽음). 이 항목은 그 판정을 (3), (4)로 진술해 동형사상을 직접 만든다. (1)의 관계식의 꼴은 출처 연습문제 5.4.37 (b)(p.73)의 r^k s = sr^{−k} 를 일반 군의 원소로 쓴 것이다. 연습문제 9.4.13(p.122, 행렬 A = diag(ω, ω⁻¹), B 가 D_n 과 동형인 군을 생성), 9.4.14(p.122), 15.4.24(p.188, S_5 의 실로우 2-부분군은 D_4 와 동형)는 이 판정을 쓰면 되는 물음이다. (5)의 S₃ ≅ D₃ 은 출처 3.1절(p.31–33)의 정삼각형의 대칭과 Example 3.13(p.35, 'We will denote this group by either S3 or D3')과 같은 사실이고, 연습문제 9.4.10(p.122, 여섯 개의 치환행렬이 위수 6 인 익숙한 군과 동형)도 같은 군을 다룬다. 예시 'D₆ 안의 D₃'의 부분군 {e, r², r⁴, s, r²s, r⁴s} 는 출처 9.2절 Example 9.25(p.120)의 K 이고, 출처는 그것이 S_3 과 동형이라고만 적는다. 반례 '관계식 bab⁻¹ = a⁻¹ 이 빠진 예'의 a = (1 2 3), b = (4 5) 와 그 곱 a^k b 는 출처 14.1절 Example 14.7(p.169)의 치환군 G = {(1), (1 2 3), (1 3 2), (4 5), (1 2 3)(4 5), (1 3 2)(4 5)} 의 원소이다. 확인 질문 '$S_4$에서 $(1\\ 2\\ 3\\ 4)$와 $(1\\ 3)$이 만드는 집합은 무엇인가?'의 여덟 원소는 출처 Example 5.24(p.68)와 14.1절 Example 14.2(p.168)의 D_4 와 같은 집합이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(위수 8 의 '둘뿐' 증명, Q₈ 모형의 관계식). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 거듭제곱, 순환 부분군 $\langle x \rangle$, 위수 $\operatorname{ord}$은 [[power-in-a-group|군의 거듭제곱]], [[cyclic-subgroup|순환 부분군]], [[order-of-an-element|원소의 위수]]의 것이고, 준동형과 동형은 [[group-homomorphism|군 준동형]]과 [[group-isomorphism|군의 동형]]의 것이다. $D_n$, $r$, $s$는 [[dihedral-group|이면체군]]의 것이다. $H$가 부분군이고 $y \in G$이면 $Hy = \{hy : h \in H\}$이다.

1. (관계식의 꼴) $x, y \in G$이고 $yxy^{-1} = x^{-1}$이면, 모든 정수 $k$, $l$에서
   $$\begin{aligned} y x^k y^{-1} &= x^{-k}, \\ y x^k &= x^{-k} y, \\ (x^k y) x^l &= x^{k-l} y, \\ (x^k y)(x^l y) &= x^{k-l} y^2 \end{aligned}$$
   이다. 또 $x, y \in G$에 대하여 $yxy^{-1} = x^{-1}$인 것은 정확히 $yx = x^{-1}y$일 때이다.

(2)–(4)에서 $n \ge 3$인 자연수 $n$과 $a, b \in G$가 다음을 만족한다고 하자.
$$\begin{gathered} a \text{의 위수가 유한하고 } \operatorname{ord}(a) = n, \\ b \notin \langle a \rangle, \quad b^2 = e, \quad bab^{-1} = a^{-1} \end{gathered}$$

2. (곱의 규칙) 모든 정수 $k$, $l$에서 $(a^k b)(a^l b) = a^{k-l}$이고 $(a^k b) a^l = a^{k-l}b$이다. 정수 $k$, $l$에서 $a^k = a^l$인 것과 $a^k b = a^l b$인 것은 각각 정확히 $k \equiv l \pmod n$일 때이고, $a^k \ne a^l b$이다.
3. (판정) 함수 $\varphi : D_n \to G$로서 모든 정수 $k$에서
   $$\varphi(r^k) = a^k, \qquad \varphi(r^k s) = a^k b$$
   인 것이 정확히 하나 있다. $\varphi$는 단사인 준동형이고, $\varphi(D_n) = \langle a \rangle \cup \langle a \rangle b$는 원소가 $2n$개인 $G$의 부분군이며 $D_n \cong \varphi(D_n)$이다.
4. (원소가 $2n$개인 군) 또 $G$가 유한군이고 $|G| = 2n$이면 $G = \langle a \rangle \cup \langle a \rangle b$이고 (3)의 $\varphi$는 동형사상이다. 따라서 $G \cong D_n$이다.
5. ($S_3$) $S_3$에서 $a = (1\ 2\ 3)$, $b = (1\ 2)$는 $n = 3$으로 위의 조건을 만족한다. 따라서 $S_3 \cong D_3$이다.
:::

:::english
Let $G$ be a group with identity $e$. Powers, the cyclic subgroup $\langle x \rangle$ and the order $\operatorname{ord}$ are as in the entries on powers in a group, cyclic subgroups and the order of an element, and homomorphisms and isomorphisms are as in the entries on group homomorphisms and isomorphisms of groups. $D_n$, $r$ and $s$ are as in the entry on the dihedral group. If $H$ is a subgroup and $y \in G$, then $Hy = \{hy : h \in H\}$.

1. (Forms of the relation) If $x, y \in G$ and $yxy^{-1} = x^{-1}$, then for all integers $k$, $l$,
   $$\begin{aligned} y x^k y^{-1} &= x^{-k}, \\ y x^k &= x^{-k} y, \\ (x^k y) x^l &= x^{k-l} y, \\ (x^k y)(x^l y) &= x^{k-l} y^2. \end{aligned}$$
   Moreover, for $x, y \in G$, $yxy^{-1} = x^{-1}$ exactly when $yx = x^{-1}y$.

In (2)–(4), let $n \ge 3$ be a natural number and let $a, b \in G$ satisfy the following.
$$\begin{gathered} a \text{ has finite order and } \operatorname{ord}(a) = n, \\ b \notin \langle a \rangle, \quad b^2 = e, \quad bab^{-1} = a^{-1} \end{gathered}$$

2. (Product rules) For all integers $k$, $l$, $(a^k b)(a^l b) = a^{k-l}$ and $(a^k b) a^l = a^{k-l}b$. For integers $k$, $l$, each of $a^k = a^l$ and $a^k b = a^l b$ holds exactly when $k \equiv l \pmod n$, and $a^k \ne a^l b$.
3. (Criterion) There is exactly one function $\varphi : D_n \to G$ with
   $$\varphi(r^k) = a^k, \qquad \varphi(r^k s) = a^k b$$
   for every integer $k$. $\varphi$ is an injective homomorphism, $\varphi(D_n) = \langle a \rangle \cup \langle a \rangle b$ is a subgroup of $G$ with $2n$ elements, and $D_n \cong \varphi(D_n)$.
4. (Groups with $2n$ elements) If moreover $G$ is finite and $|G| = 2n$, then $G = \langle a \rangle \cup \langle a \rangle b$ and the $\varphi$ of (3) is an isomorphism. Hence $G \cong D_n$.
5. ($S_3$) In $S_3$, $a = (1\ 2\ 3)$ and $b = (1\ 2)$ satisfy the conditions above with $n = 3$. Hence $S_3 \cong D_3$.
:::

## 직관

[[dihedral-group|이면체군]]에서 원소의 곱은 네 가지 규칙만으로 계산됩니다. 그 규칙들은 결국 "$r$의 위수가 $n$", "$s^2 = e$", "$srs^{-1} = r^{-1}$"과 "$s$는 회전이 아니다"에서 나옵니다. 그러니 다른 군에서 같은 네 사실을 만족하는 $a$, $b$를 찾으면, $r$ 대신 $a$, $s$ 대신 $b$를 써서 같은 계산을 그대로 따라 할 수 있습니다. 이 항목의 $\varphi$는 바로 "$r$를 $a$로, $s$를 $b$로 바꿔 읽기"입니다.

비유하자면 $D_n$의 곱셈표는 $r$와 $s$라는 두 글자로 쓴 표이고, 네 사실은 그 표를 쓰는 데 필요한 문법 전부입니다. 같은 문법을 지키는 두 글자 $a$, $b$가 있으면 표를 그대로 옮겨 쓸 수 있습니다. 다만 $b \notin \langle a \rangle$가 빠지면 $a^k b$가 어떤 $a^l$과 같아질 수 있어서, 옮긴 표의 서로 다른 칸이 같은 원소를 가리키게 됩니다. 이 조건이 $\varphi$의 단사에 쓰입니다.

## 증명

:::idea
$y x y^{-1} = x^{-1}$이면 켤레 $c_y$가 준동형이므로 $y x^k y^{-1} = x^{-k}$이고, 여기서 이면체군과 같은 꼴의 곱의 규칙이 나온다. 그러면 $\varphi$가 함수라는 것은 $a^k = a^l$과 $r^k = r^l$이 같은 합동 조건이라는 데서, 준동형이라는 것은 두 쪽의 곱의 규칙이 같다는 데서 나온다.
:::

:::hint
[[group-action-examples|군의 작용의 예]]의 (4)의 (iii)에 의해 $c_y$는 동형사상이고, 준동형은 거듭제곱을 보존한다.
:::

:::hint
$\varphi$를 순서쌍의 집합 $\{(r^k, a^k) : k \in \mathbb{Z}\} \cup \{(r^k s, a^k b) : k \in \mathbb{Z}\}$로 정하고, 같은 원소에 두 값이 붙지 않음을 보인다.
:::

:::proof
[[dihedral-group|이면체군]]을 "이면체군"으로 부른다. 그 (3)에 의해 정수 $k$, $l$에서 $r^k = r^l$, $r^k s = r^l s$인 것은 각각 정확히 $k \equiv l \pmod n$일 때이고 $r^k \ne r^l s$이다.

**(1)** [[group-action-examples|군의 작용의 예]]의 (4)의 (iii)에 의해 $c_y(z) = yzy^{-1}$인 $c_y : G \to G$는 동형사상이므로 준동형이고, [[group-homomorphism|군 준동형]]의 (3)에 의해 $c_y(x^k) = c_y(x)^k$이다. 따라서 $y x^k y^{-1} = (x^{-1})^k = x^{-k}$이다([[laws-of-exponents|지수법칙]]의 (3)). 양변의 오른쪽에 $y$를 곱하면 $y x^k = x^{-k} y$이다. 그러면
$$\begin{aligned} (x^k y) x^l &= x^k (y x^l) = x^k x^{-l} y \\ &= x^{k-l} y, \\ (x^k y)(x^l y) &= ((x^k y) x^l) y \\ &= x^{k-l} y y = x^{k-l} y^2 \end{aligned}$$
이다(결합법칙과 지수법칙의 (1), [[power-in-a-group|군의 거듭제곱]]의 $y^2 = yy$). 마지막 문장: $yxy^{-1} = x^{-1}$이면 오른쪽에 $y$를 곱해 $yx = x^{-1}y$이고, 거꾸로 $yx = x^{-1}y$이면 오른쪽에 $y^{-1}$을 곱해 $yxy^{-1} = x^{-1}$이다.

**(2)** (1)을 $x = a$, $y = b$에 쓰고 $b^2 = e$를 넣으면 곱의 두 규칙이 나온다. [[order-of-an-element|원소의 위수]]의 (3)에 의해 $a^k = a^l$인 것은 정확히 $k \equiv l \pmod n$일 때이다. [[group-basic-properties|군의 기본 성질]]의 (7)에 의해 $a^k b = a^l b$인 것은 정확히 $a^k = a^l$일 때이다. $a^k = a^l b$이면 $b = a^{-l} a^k = a^{k-l} \in \langle a \rangle$(지수법칙의 (1), (3))가 되어 가정에 어긋난다.

**(3)** *함수.* $\varphi = \{(r^k, a^k) : k \in \mathbb{Z}\} \cup \{(r^k s, a^k b) : k \in \mathbb{Z}\}$로 두자. 이면체군의 (2)에 의해 $D_n$의 모든 원소는 $r^k$이거나 $r^k s$이므로 $\varphi$는 $D_n$의 모든 원소에 값을 붙인다. $(z, w), (z, w') \in \varphi$라 하자. $z$는 회전이면서 반사일 수 없으므로 두 쌍은 같은 꼴이다. $z = r^k = r^l$이고 $w = a^k$, $w' = a^l$이면 $k \equiv l \pmod n$이고 (2)에 의해 $a^k = a^l$이다. $z = r^k s = r^l s$이면 같은 이유로 $a^k b = a^l b$이다. 따라서 $\varphi$는 [[function|함수]]이고, 진술의 두 식은 $\varphi$의 정의이다. 두 식을 만족하는 함수는 $D_n$의 모든 원소에서 값이 정해져 있으므로 이것 하나뿐이다.

*준동형.* $D_n$의 두 원소의 곱을 네 경우로 나누어, 이면체군의 (3)의 곱의 규칙과 (2)의 규칙, 지수법칙의 (1)을 쓴다.
$$\begin{aligned} \varphi(r^k r^l) &= a^{k+l} = a^k a^l, \\ \varphi(r^k (r^l s)) &= a^{k+l} b = a^k (a^l b), \\ \varphi((r^k s) r^l) &= a^{k-l} b = (a^k b) a^l, \\ \varphi((r^k s)(r^l s)) &= a^{k-l} = (a^k b)(a^l b) \end{aligned}$$
따라서 모든 $z, w \in D_n$에서 $\varphi(zw) = \varphi(z)\varphi(w)$이다.

*단사.* $\varphi(z) = \varphi(w)$라 하자. (2)에 의해 $a^k \ne a^l b$이므로 $z$, $w$는 같은 꼴이다. $\varphi(r^k) = \varphi(r^l)$이면 $a^k = a^l$이므로 (2)에 의해 $k \equiv l \pmod n$이고 $r^k = r^l$이다. $\varphi(r^k s) = \varphi(r^l s)$이면 같은 이유로 $r^k s = r^l s$이다.

*상.* 정의에 의해 $\varphi(D_n) = \{a^k : k \in \mathbb{Z}\} \cup \{a^k b : k \in \mathbb{Z}\} = \langle a \rangle \cup \langle a \rangle b$이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)에 의해 이것은 $G$의 부분군이다. [[group-isomorphism|군의 동형]]의 (4)에 의해 $\varphi : D_n \to \varphi(D_n)$은 동형사상이고, 그 항목의 (3)의 (iii)과 이면체군의 (4)에 의해 $|\varphi(D_n)| = |D_n| = 2n$이다.

**(4)** $\varphi(D_n) \subseteq G$이고 두 집합은 원소가 $2n$개씩이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\varphi(D_n) = G$이다. 따라서 $\varphi : D_n \to G$는 전사이고, (3)에 의해 단사인 준동형이므로 동형사상이다.

**(5)** [[cycle-permutation|순환치환]]의 (4)와 (5)에 의해 $\operatorname{ord}(a) = 3$이고 $b^2 = bb = e$이다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해
$$\begin{aligned} bab^{-1} &= (b(1)\ b(2)\ b(3)) = (2\ 1\ 3) \\ &= (1\ 3\ 2) = a^{-1} \end{aligned}$$
이다. 가운데 등식은 순환치환의 (3)(돌려 적기)이고, 마지막 등식은 순환치환의 (1)의 $a^{-1} = (3\ 2\ 1) = (1\ 3\ 2)$이다. $\langle a \rangle = \{a^0, a^1, a^2\}$([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1))이고 $a^2 = a^{-1} = (1\ 3\ 2)$이므로, 그 원소는 $e$와 길이 $3$인 순환치환 둘이다. [[parity-of-a-permutation|치환의 홀짝]]의 (3)에 의해 이들은 짝치환이고 호환 $b$는 홀치환이며, 그 항목의 (2)에 의해 짝치환이면서 홀치환인 치환은 없으므로 $b \notin \langle a \rangle$이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_3| = 6 = 2 \cdot 3$이므로 (4)에 의해 $S_3 \cong D_3$이다.
:::

## 예시와 반례

:::example[D₆ 안의 D₃]
$D_6$에서 $a = r^2$, $b = s$로 둡니다. [[dihedral-group|이면체군]]의 (5)에 의해 $\gcd(2, 6) = 2$, $6 = 2 \cdot 3$이므로 $\operatorname{ord}(r^2) = 3$이고, $s^2 = e$이며, 같은 (5)의 $sr^2 = r^{-2}s$에서 $sr^2 s^{-1} = r^{-2}$입니다. $s$는 반사이므로 회전만으로 된 $\langle r^2 \rangle$에 들지 않습니다. 따라서 (3)에 의해
$$\{e, r^2, r^4\} \cup \{s, r^2 s, r^4 s\}$$
는 $D_6$의 부분군이고 $D_3$과 동형입니다. (5)와 [[group-isomorphism|군의 동형]]의 (2)에 의해 이 부분군은 $S_3$과도 동형입니다.
:::

:::counterexample[관계식 bab⁻¹ = a⁻¹ 이 빠진 예]
$S_5$에서 $a = (1\ 2\ 3)$, $b = (4\ 5)$로 둡니다. $\operatorname{ord}(a) = 3$, $b^2 = e$이고, $\langle a \rangle$의 원소는 모두 $4$를 고정하지만 $b$는 그렇지 않으므로 $b \notin \langle a \rangle$입니다. 그러나 [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]에 의해 $ab = ba$이므로 $bab^{-1} = a \ne a^{-1}$입니다($a^{-1} = (1\ 3\ 2)$는 $1$을 $3$으로 보냅니다). 이때 (3)과 같은 식으로 $\varphi(r^k) = a^k$, $\varphi(r^k s) = a^k b$를 정하면 준동형이 되지 않습니다. $sr = r^{-1}s$이므로 $\varphi(sr) = a^{-1}b$이지만 $\varphi(s)\varphi(r) = ba = ab$이고, $a^{-1}b = ab$이면 소거해 $a^{-1} = a$가 되기 때문입니다.
:::

## 확인 질문

:::check[$S_4$에서 $(1\ 2\ 3\ 4)$와 $(1\ 3)$이 만드는 집합은 무엇인가?]
$a = (1\ 2\ 3\ 4)$, $b = (1\ 3)$이라 하면 $\operatorname{ord}(a) = 4$, $b^2 = e$이고, [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $bab^{-1} = (3\ 2\ 1\ 4) = (1\ 4\ 3\ 2) = a^{-1}$입니다. $\langle a \rangle = \{e, a, a^2, a^3\}$의 원소 가운데 $1$과 $3$만 맞바꾸고 $2$, $4$를 고정하는 것은 없으므로 $b \notin \langle a \rangle$입니다. 따라서 (3)에 의해 $\langle a \rangle \cup \langle a \rangle b$는 $D_4$와 동형인, 원소가 $8$개인 $S_4$의 부분군입니다. 곱을 계산하면 이 집합은 $e$, $(1\ 2\ 3\ 4)$, $(1\ 3)(2\ 4)$, $(1\ 4\ 3\ 2)$, $(1\ 3)$, $(1\ 4)(2\ 3)$, $(2\ 4)$, $(1\ 2)(3\ 4)$입니다.
:::

:::check[$D_n$에서 $a = r$, $b = rs$로 두면 $\varphi$는 무엇인가?]
$D_n$에서 $D_n$으로의 동형사상이고, $r$은 그대로, $s$는 $rs$로 보냅니다. $\operatorname{ord}(r) = n$, $(rs)^2 = e$이고, [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1)에서 $k = l = 1$로 두면 $(rs) r (rs)^{-1} = r^{-1}$이며, $rs$는 반사라 $\langle r \rangle$에 없습니다. $|D_n| = 2n$이므로 (4)에 의해 $\varphi(r^k) = r^k$, $\varphi(r^k s) = r^k(rs) = r^{k+1}s$인 $\varphi$는 동형사상입니다.
:::
