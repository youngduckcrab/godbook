---
title: 유한 아벨군의 지표
title_en: Characters of Finite Abelian Groups
aliases: [아벨군의 기약 지표는 1차원 지표, 아벨군일 판정, 순환군의 지표표, 1 의 거듭제곱근의 합, characters of finite abelian groups, character table of a cyclic group]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 가 아벨군인 것은 모든 기약 지표가 1차원 지표일 때, 곧 기약 지표의 개수가 G 의 원소의 개수와 같을 때이다. 아벨군의 기약 지표 전체는 1차원 지표 전체이다. 원소가 n 개인 순환군의 1차원 지표는 생성원에서의 값, 곧 1 의 n 제곱근 하나로 정해지고 정확히 n 개이다. 1 이 아닌 1 의 n 제곱근의 0 제곱부터 n − 1 제곱까지의 합은 0 이다. 아벨군에서는 1차원 지표 전체의 값이 원소를 하나로 정한다.
requires: [group, group-homomorphism, power-in-a-group, laws-of-exponents, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, conjugacy-class, image-of-finite-set, number-groups, integers-modulo-n, complex-field, power-of-a-complex-number, complex-finite-sum, roots-of-unity, sum-over-a-finite-set-in-an-abelian-group, representation-examples, irreducible-representations-of-abelian-groups, character-of-a-representation, class-function, irreducible-characters, characters-span-class-functions, regular-representation-decomposition, linear-characters, symmetric-group, alternating-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Exercise 2.19 (p.14); 5장 Representation Theory of Finite Abelian Groups over C, Proposition 5.1 (p.25), Exercise 5.7, Exercise 5.9 (p.26), Theorem 5.10 과 그 증명 (p.27); 12장 Examples, 12.1절 Groups having Large Abelian Subgroups, Theorem 12.2 와 그 증명 (p.56); 12.2절 Character Table of Some Groups, Example 12.5, Example 12.6 (p.57), Example 12.7 (p.57–58), Example 12.9 (p.58)"
    checked: original
    note: "출처 Theorem 5.10(p.27)은 \"Every irreducible representation of G over C is 1 dimensional if and only if G is an Abelian group\" 이고, 1차원 쪽에서 아벨군 쪽으로의 증명은 정칙 표현을 1차원 불변 부분공간들로 나누어 ρ(G) 가 대각행렬로 된 아벨군이 되고 ρ 가 단사라는 것이다. Theorem 12.2(p.56)는 같은 진술을 지표로 다시 증명한다: 아벨군이면 |G| = n₁² + ⋯ + n_h² 이고 h = |G| 이므로 모든 n_i = 1 이고, 거꾸로 모든 n_i = 1 이면 h = |G| 이므로 \"each conjugacy class has a size of 1 and the group is Abelian\". 이 항목의 (1)은 이 둘째 증명의 길이고, '기약 지표의 개수 = |G|' 와 '켤레류의 개수 = |G|' 를 동치의 고리에 넣으며, 켤레류의 개수가 |G| 이면 켤레류가 모두 원소 하나라는 셈을 켤레류를 보내는 함수의 단사성으로 적는다. 아벨군에서 기약 표현이 1차원이라는 방향은 5장의 Proposition 5.1(p.25)에 기대고, 이 사이트에서는 아벨군의 기약 표현 항목의 (2)이다. Exercise 5.7 (2)(p.26)는 ℤ/nℤ 의 준동형 전체가 χ₁(r) = e^{2πir/n} 이 생성하는 위수 n 인 군 {χ_k | 0 ≤ k ≤ n − 1} 이라는 것이고, Example 12.5(p.57)는 ℤ/nℤ 의 지표를 χ_r(s) = e^{2πirs/n} 로 적는다. (3)이 이것을 아무 순환군으로 진술한 것이다. Exercise 5.9(p.26)는 {χ_k} 가 ⟨f, f′⟩ = (1/n)Σ f(j) conj f′(j) 에 대한 정규직교 기저임을 묻는다. (4)의 합이 0 이라는 것은 χ_m 과 χ_0 이 직교한다는 것과 같은 계산이다. Exercise 5.7 (4)(p.26)는 아벨군 G 가 g 를 e_g(χ) = χ(g) 인 e_g 로 보내는 함수로 Ĝ 의 1차원 표현 전체와 자연스럽게 동형이라는 것을 묻는다. 이 함수가 단사라는 것이 이 항목의 (5)이고, 이 항목은 그 동형을 싣지 않는다. Exercise 2.19(p.14)는 순환군 Z/nZ 의 1차원 표현이 정확히 n 개라고 적는다. (3)의 (ii)의 개수가 이것이다. 예시 'ℤ₃의 지표표' 는 Example 12.5 를 n = 3 으로 둔 것과 같은 대상이다. 예시 '클라인 네 원소 군의 지표는 한 생성원으로 정해지지 않는다' 의 V 는 Example 12.9(p.58)의 H = {1, (12)(34), (13)(24), (14)(23)} ≅ Z/2Z × Z/2Z 와 같은 군이고, Example 12.7(p.57–58)은 Q8/{±1} ≅ Z/2Z × Z/2Z 의 1차원 표현 넷을 i 와 j 의 상에서의 값 ±1 의 짝으로 적는다(표의 χ1–χ4). 네 지표가 두 원소에서의 값의 짝으로 정해진다는 것이 같다. 반례 'S₃에는 2차원인 기약 표현이 있다' 는 Example 12.6(p.57)이 6 = 1 + 1 + n₃² 에서 n₃ = 2 를 얻는 것과 같은 결론이고, 반례 '아벨군이 아니면 1차원 지표가 원소를 구별하지 못할 수 있다' 의 두 1차원 지표의 (1 2 3) 에서의 값 1 은 Example 12.6 의 표의 χ1, χ2 의 (123) 열과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 1번과 2번 (p.35)"
    checked: original
    note: "출처 3.3절 Examples 의 1번(p.35)은 유한 아벨군에서 \"Every element of G forms a conjugacy class, so |G∨| = |G|\" 라 하고, 가환 대수와 군의 복소 기약 표현은 1차원이라는 것을 다시 적는다. ℤ_n 에서는 ρ(m) = e^{2πim/n} 으로 ℤ_n∨ = {ρ^k : k = 0, …, n − 1} 이라 적는다. 이 항목의 (1)의 (i)에서 (iii)으로 가는 방향, (2), (3)이 이것이다. 출처는 G = Z_{n1} × ⋯ × Z_{nk} 로 두고 (G1 × ⋯ × Gn)∨ = G1∨ × ⋯ × Gn∨ 에서 G∨ ≅ G 를 이어서 적는다. 이 항목은 그 동형과 지표 전체의 군 구조를 싣지 않는다. 2번(p.35)은 S₃ 의 켤레류가 셋이고 d₁² + d₂² + d₃² = 6 이므로 2차원 표현이 하나 있다고 적는다. 반례 'S₃에는 2차원인 기약 표현이 있다' 와 같은 결론이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Ex 2.23 (5) 의 D_n 오류 원문 확인, 7단원이 쓸 진술(아벨군 (5), 교환자 (6))을 더했다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 아벨군과 군의 거듭제곱은 [[group|군]]과 [[power-in-a-group|군의 거듭제곱]], 순환군·생성원과 $\langle a \rangle$는 [[cyclic-subgroup|순환 부분군]], 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]]의 것이다. 기약 표현은 [[irreducible-representation|기약 표현]], 지표는 [[character-of-a-representation|표현의 지표]], 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 1차원 지표는 [[linear-characters|1차원 지표]]의 것이다. $\mu_n$과 $\omega_n$은 [[roots-of-unity|1 의 거듭제곱근]], $0$부터의 합 $\sum_{k=0}^{n-1}$은 [[complex-finite-sum|복소수의 유한 합]], $(\mathbb{Z}_n, +)$와 $[j]$는 [[number-groups|수로 이루어진 군]]의 (4)와 [[integers-modulo-n|법 n의 정수]], 그 위의 $\lambda_k$는 [[representation-examples|표현의 예]]의 (4)의 것이다.

다음이 성립한다.

1. (아벨군일 판정) 다음 넷은 서로 같다.
   - (i) $G$는 아벨군이다.
   - (ii) 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi = 1$이다. 곧 $G$의 모든 기약 표현은 $1$차원이고, $G$의 모든 기약 지표는 1차원 지표이다.
   - (iii) $|\operatorname{Irr}(G)| = |G|$이다.
   - (iv) $|\mathcal{K}| = |G|$이다.
2. (아벨군의 기약 지표) $G$가 아벨군이면 $\operatorname{Irr}(G)$는 $G$의 1차원 지표 전체의 집합이고, $G$의 1차원 지표는 정확히 $|G|$개이다.
3. (순환군) $a \in G$이고 $G = \langle a \rangle$이며 $n = |G|$라 하자. 그러면 $\operatorname{ord}(a) = n$이고 다음이 성립한다.
   - (i) 모든 $\omega \in \mu_n$에 대하여 $\lambda(a) = \omega$인 $G$의 1차원 지표 $\lambda$가 정확히 하나 있고, 그것은 모든 정수 $j$에서 $\lambda(a^j) = \omega^j$인 것이다.
   - (ii) $G$의 모든 1차원 지표 $\lambda$에서 $\lambda(a) \in \mu_n$이다. $\lambda \in \operatorname{Irr}(G)$에서의 값이 $\lambda(a)$인 함수 $\operatorname{Irr}(G) \to \mu_n$은 전단사이고, $|\operatorname{Irr}(G)| = n$이다.
   - (iii) ($\mathbb{Z}_n$) $n$이 자연수이면 $\operatorname{Irr}(\mathbb{Z}_n) = \{\lambda_k : k \in \mathbb{Z},\ 0 \le k \le n - 1\}$이고, $0 \le k < k' \le n - 1$이면 $\lambda_k \ne \lambda_{k'}$이다. $\lambda_k$는 $\lambda_k([1]) = \omega_n^k$인 1차원 지표이다.
4. ($1$ 의 거듭제곱근의 합) $n$이 자연수이고 $\omega \in \mu_n$이면
   $$
   \sum_{k=0}^{n-1} \omega^k = \begin{cases} n & (\omega = 1), \\ 0 & (\omega \ne 1) \end{cases}
   $$
   이다. 특히 $m$이 정수이면 $\sum_{k=0}^{n-1} \omega_n^{mk}$는 $n \mid m$일 때 $n$이고 아닐 때 $0$이다.
5. (1차원 지표는 원소를 구별한다) $G$가 아벨군이고 $a, b \in G$라 하자. $G$의 모든 1차원 지표 $\lambda$에서 $\lambda(a) = \lambda(b)$이면 $a = b$이다. 특히 $G$의 모든 1차원 지표 $\lambda$에서 $\lambda(a) = 1$이면 $a = e$이고, 따라서 $a \ne e$이면 $\lambda(a) \ne 1$인 $G$의 1차원 지표 $\lambda$가 있다.
:::

:::english
Let $G$ be a finite group with identity $e$. Abelian groups, powers, cyclic groups, generators and $\langle a \rangle$, the order $\operatorname{ord}$, conjugacy classes $\operatorname{cl}(a)$, irreducible representations, characters, the set $\mathcal{K}$ of conjugacy classes, $\operatorname{Irr}(G)$, $d_\chi$, one-dimensional characters, $\mu_n$, $\omega_n$, sums $\sum_{k=0}^{n-1}$ from $0$, $(\mathbb{Z}_n, +)$, $[j]$ and $\lambda_k$ on $\mathbb{Z}_n$ are those of the corresponding entries.

The following hold.

1. (A test for being abelian) The following four are equivalent.
   - (i) $G$ is abelian.
   - (ii) $d_\chi = 1$ for every $\chi \in \operatorname{Irr}(G)$; that is, every irreducible representation of $G$ is $1$-dimensional, and every irreducible character of $G$ is a one-dimensional character.
   - (iii) $|\operatorname{Irr}(G)| = |G|$.
   - (iv) $|\mathcal{K}| = |G|$.
2. (Irreducible characters of abelian groups) If $G$ is abelian, then $\operatorname{Irr}(G)$ is the set of all one-dimensional characters of $G$, and $G$ has exactly $|G|$ one-dimensional characters.
3. (Cyclic groups) Let $a \in G$ with $G = \langle a \rangle$ and let $n = |G|$. Then $\operatorname{ord}(a) = n$ and the following hold.
   - (i) For every $\omega \in \mu_n$ there is exactly one one-dimensional character $\lambda$ of $G$ with $\lambda(a) = \omega$, namely the one with $\lambda(a^j) = \omega^j$ for all integers $j$.
   - (ii) Every one-dimensional character $\lambda$ of $G$ has $\lambda(a) \in \mu_n$. The map $\operatorname{Irr}(G) \to \mu_n$ with value $\lambda(a)$ at $\lambda$ is a bijection, and $|\operatorname{Irr}(G)| = n$.
   - (iii) ($\mathbb{Z}_n$) If $n$ is a natural number, then $\operatorname{Irr}(\mathbb{Z}_n) = \{\lambda_k : k \in \mathbb{Z},\ 0 \le k \le n - 1\}$, and $\lambda_k \ne \lambda_{k'}$ whenever $0 \le k < k' \le n - 1$. Here $\lambda_k$ is the one-dimensional character with $\lambda_k([1]) = \omega_n^k$.
4. (Sums of roots of unity) If $n$ is a natural number and $\omega \in \mu_n$, then
   $$
   \sum_{k=0}^{n-1} \omega^k = \begin{cases} n & (\omega = 1), \\ 0 & (\omega \ne 1). \end{cases}
   $$
   In particular, for an integer $m$, $\sum_{k=0}^{n-1} \omega_n^{mk}$ equals $n$ if $n \mid m$ and $0$ otherwise.
5. (One-dimensional characters separate elements) Let $G$ be abelian and $a, b \in G$. If $\lambda(a) = \lambda(b)$ for every one-dimensional character $\lambda$ of $G$, then $a = b$. In particular, if $\lambda(a) = 1$ for every one-dimensional character $\lambda$ of $G$, then $a = e$; hence if $a \ne e$, there is a one-dimensional character $\lambda$ of $G$ with $\lambda(a) \ne 1$.
:::

## 직관

정칙 표현의 분해에서 기약 표현의 차원의 제곱을 모두 더하면 $|G|$이고, 기약 지표의 개수는 켤레류의 개수입니다. 모든 차원이 $1$이면 제곱의 합은 그냥 기약 지표의 개수이므로 기약 지표가 $|G|$개이고, 따라서 켤레류도 $|G|$개입니다. 켤레류는 $G$를 나누는 공집합이 아닌 조각들이므로 조각이 $|G|$개이면 조각마다 원소가 하나이고, 이것은 모든 원소가 중심에 있다는 것, 곧 아벨군이라는 것입니다. 거꾸로 아벨군에서는 기약 표현이 모두 $1$차원이었습니다. 그래서 "아벨군"은 지표표만 보고도 판정할 수 있습니다((1)).

순환군에서는 준동형이 생성원 $a$에서의 값 하나로 정해지고, 그 값은 $\lambda(a)^n = \lambda(a^n) = 1$이라 $1$ 의 $n$제곱근이어야 합니다. 그리고 $1$ 의 $n$제곱근 어느 것을 골라도 준동형이 하나 생기므로, 1차원 지표는 정확히 $n$개입니다((3)). 그 가운데 $\lambda(a) = \omega \ne 1$인 것과 $u_G$의 내적이 $0$이라는 직교 관계를 $a^k$에서의 값으로 풀어 쓰면 $\sum \omega^k = 0$입니다((4)). 이 등식은 등비합으로 바로 증명합니다.

아벨군에서는 켤레류가 모두 원소 하나이고, 기약 지표는 켤레류를 구별합니다. 그래서 1차원 지표 전체의 값을 보면 원소가 하나로 정해집니다((5)). 아벨군이 아니면 1차원 지표가 아닌 기약 지표가 있어, 1차원 지표만으로는 서로 다른 두 원소를 구별하지 못할 수 있습니다(아래 반례).

## 증명

:::idea
(1)은 (i)⇒(ii)⇒(iii)⇒(iv)⇒(i)의 고리로 보입니다. (ii)⇒(iii)은 차원의 제곱의 합, (iii)⇒(iv)는 기약 지표의 개수와 켤레류의 개수가 같다는 것, (iv)⇒(i)은 켤레류를 보내는 함수가 단사라는 셈입니다. (3)은 $a^j$에서의 값을 $\omega^j$로 정해 잘 정의됨을 확인합니다. (4)는 유한 등비합입니다. (5)는 기약 지표가 켤레류를 구별한다는 것을 원소가 하나인 켤레류에 씁니다.
:::

:::hint
- 아벨군의 기약 표현이 $1$차원이라는 것은 [[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (2)입니다.
- $\sum_{\chi} d_\chi^2 = |G|$는 [[regular-representation-decomposition|정칙 표현의 분해]]의 (2), $|\operatorname{Irr}(G)| = |\mathcal{K}|$는 [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (3)입니다.
- 상의 원소 수가 정의역의 원소 수와 같으면 단사라는 것은 [[image-of-finite-set|유한집합의 상]]의 (2)입니다.
- 모든 기약 지표에서 값이 같은 두 원소가 켤레라는 것은 [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (6)입니다.
:::

:::proof
**1의 증명.** *(i)⇒(ii).* $G$가 아벨군이고 $\chi \in \operatorname{Irr}(G)$라 하자. [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\chi = \chi_V$인 기약 표현 $(V, \rho)$가 있고, [[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (2)에 의해 $\dim_{\mathbb{C}} V = 1$이다. 기약 지표 전체의 (4)에 의해 $d_\chi = \dim_{\mathbb{C}} V = 1$이다. 이때 $G$의 모든 기약 표현 $(V, \rho)$에서 $\chi_V \in \operatorname{Irr}(G)$이고 기약 지표 전체의 (4)에 의해 $\dim_{\mathbb{C}} V = d_{\chi_V} = 1$이며, [[linear-characters|1차원 지표]]의 (3)에 의해 $\chi_V$는 1차원 지표이다. 곧 (ii)의 세 말은 같은 말이다.

*(ii)⇒(iii).* [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)에 의해 자연수의 합으로 $\sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2 = |G|$이다. 모든 항이 $1^2 = 1$이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)에 의해 왼쪽은 $|\operatorname{Irr}(G)| \cdot 1 = |\operatorname{Irr}(G)|$이다.

*(iii)⇒(iv).* [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (3)에 의해 $|\mathcal{K}| = |\operatorname{Irr}(G)| = |G|$이다.

*(iv)⇒(i).* $a \in G$에서의 값이 $\operatorname{cl}(a)$인 함수 $c : G \to \mathcal{K}$를 생각한다. $\mathcal{K} = \{\operatorname{cl}(a) : a \in G\}$이므로 $c(G) = \mathcal{K}$이고, 가정에 의해 $|c(G)| = |G|$이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $c$는 $G$ 위에서 단사이다. $a \in G$이고 $b \in \operatorname{cl}(a)$이면 [[conjugacy-class|켤레류]]의 (1)에 의해 $\operatorname{cl}(b) = \operatorname{cl}(a)$, 곧 $c(b) = c(a)$이므로 $b = a$이다. 따라서 모든 $a$에서 $\operatorname{cl}(a) = \{a\}$이고, 켤레류의 (3)에 의해 $G$는 아벨군이다.

**2의 증명.** $G$가 아벨군이면 (1)의 (ii)에 의해 모든 $\chi \in \operatorname{Irr}(G)$가 $\chi(e) = \iota(d_\chi) = 1$을 만족하므로, [[linear-characters|1차원 지표]]의 (3)에 의해 $\operatorname{Irr}(G)$는 $\{\chi \in \operatorname{Irr}(G) : \chi(e) = 1\}$, 곧 1차원 지표 전체의 집합이다. (1)의 (iii)에 의해 그 원소는 $|G|$개이다.

**3의 증명.** [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $G$는 순환군이고 $a$는 생성원이므로, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $\operatorname{ord}(a) = |G| = n$이다.

(i) $\omega \in \mu_n$이라 하자. 집합 $R = \{(a^j, \omega^j) : j \in \mathbb{Z}\} \subseteq G \times \mathbb{C}$를 생각한다. $G = \langle a \rangle$이므로 모든 $g \in G$에 $(g, z) \in R$인 $z$가 있다. $(a^j, \omega^j)$, $(a^{j'}, \omega^{j'}) \in R$이고 $a^j = a^{j'}$이면 [[order-of-an-element|원소의 위수]]의 (3)에 의해 $j - j' = qn$인 정수 $q$가 있고, $\omega^n = 1$이고 $\omega \ne 0$이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 $\omega^j = \omega^{j'}(\omega^n)^q = \omega^{j'}$이다. 따라서 $R$는 $G$에서 $\mathbb{C}$로의 함수이고, 이것을 $\lambda$라 하면 모든 정수 $j$에서 $\lambda(a^j) = \omega^j$이다. $\lambda(e) = \lambda(a^0) = \omega^0 = 1$이고, $g = a^j$, $h = a^k$이면 [[laws-of-exponents|지수법칙]]의 (1)에 의해 $gh = a^{j+k}$이고, 복소수의 거듭제곱의 (3)의 (ii)에 의해 $\lambda(gh) = \lambda(a^{j+k}) = \omega^{j+k} = \omega^j \omega^k = \lambda(g)\lambda(h)$이다. 1차원 지표의 (1)에 의해 $\lambda$는 1차원 지표이고 $\lambda(a) = \omega$이다.

$\lambda'$이 $\lambda'(a) = \omega$인 1차원 지표이면 [[group-homomorphism|군 준동형]]의 (3)에 의해 모든 $j$에서 $\lambda'(a^j) = \lambda'(a)^j = \omega^j = \lambda(a^j)$이고, $G = \langle a \rangle$이므로 $\lambda' = \lambda$이다.

(ii) 1차원 지표 $\lambda$에서 1차원 지표의 (4)에 의해 $\lambda(a) \in \mu_{\operatorname{ord}(a)} = \mu_n$이다. 순환군은 아벨군이므로(순환 부분군의 (6)) (2)에 의해 $\operatorname{Irr}(G)$는 1차원 지표 전체이고, 따라서 함수 $\operatorname{Irr}(G) \to \mu_n$이 정해진다. (i)의 존재에 의해 전사이고, 유일성에 의해 단사이다. [[roots-of-unity|1 의 거듭제곱근]]의 (1)에 의해 $|\mu_n| = n$이므로 $|\operatorname{Irr}(G)| = n$이다.

(iii) [[order-of-an-element|원소의 위수]]의 (7)에 의해 $(\mathbb{Z}_n, +)$에서 $\operatorname{ord}([1]) = n$이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $|\mathbb{Z}_n| = n$이므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $\mathbb{Z}_n = \langle [1] \rangle$이다. [[representation-examples|표현의 예]]의 (4)의 (i)에 의해 $\lambda_k$는 $(\mathbb{Z}_n, +)$에서 $\mathbb{C}^{\times}$로의 준동형, 곧 1차원 지표이고 $\lambda_k([1]) = \omega_n^k$이다. 그 (iii)에 의해 모든 1차원 지표는 $0 \le k \le n - 1$인 어떤 $\lambda_k$이고, 그 (ii)에 의해 $0 \le k < k' \le n - 1$이면 $n \nmid k' - k$이므로 $\lambda_k \ne \lambda_{k'}$이다. (2)에 의해 $\operatorname{Irr}(\mathbb{Z}_n)$은 1차원 지표 전체이다.

**4의 증명.** $\omega = 1$이면 모든 항이 $1$이므로 [[complex-finite-sum|복소수의 유한 합]]의 (8)의 상수의 합 $(K + 1)c$를 $K = n - 1$, $c = 1$에 써서 합은 $n$이다. $\omega \ne 1$이면 복소수의 유한 합의 (9)를 $z = \omega$, $K = n - 1$에 쓰면
$$
(1 - \omega) \sum_{k=0}^{n-1} \omega^k = 1 - \omega^n = 0
$$
이고, $1 - \omega \ne 0$이므로 체 $\mathbb{C}$에서 양변에 $(1 - \omega)^{-1}$을 곱해 합은 $0$이다.

$m$이 정수이면 $\omega_n \ne 0$이므로 복소수의 거듭제곱의 (3)의 (ii)에 의해 $\omega_n^{mk} = (\omega_n^m)^k$이고 $\omega_n^m \in \mu_n$이다([[roots-of-unity|1 의 거듭제곱근]]의 (2)). 1 의 거듭제곱근의 (1)과 (2)에 의해 $\omega_n^m = \omega_n^0 = 1$인 것은 정확히 $n \mid m$일 때이므로, 앞 문단에서 둘째 문장이 나온다.

**5의 증명.** $G$가 아벨군이므로 (2)에 의해 $\operatorname{Irr}(G)$는 $G$의 1차원 지표 전체의 집합이고, 가정에 의해 모든 $\chi \in \operatorname{Irr}(G)$에서 $\chi(a) = \chi(b)$이다. [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (6)을 $g = b$, $h = a$에 쓰면 $a \in \operatorname{cl}(b)$이다. $G$가 아벨군이므로 [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}(b) = \{b\}$이고, 따라서 $a = b$이다.

모든 1차원 지표 $\lambda$에서 $\lambda(a) = 1$이면, [[linear-characters|1차원 지표]]의 (1)에 의해 $\lambda(e) = 1$이므로 모든 $\lambda$에서 $\lambda(a) = \lambda(e)$이고, 앞 문단을 $b = e$에 써서 $a = e$이다. $a \ne e$이면 이 문장의 대우에 의해 "모든 1차원 지표 $\lambda$에서 $\lambda(a) = 1$"이 성립하지 않으므로, $\lambda(a) \ne 1$인 1차원 지표 $\lambda$가 있다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₃의 지표표]
$n = 3$, $\omega = \omega_3$이라 하면 (3)의 (iii)에 의해 $\operatorname{Irr}(\mathbb{Z}_3) = \{\lambda_0, \lambda_1, \lambda_2\}$이고 $\lambda_k([j]) = \omega^{jk}$입니다. 아벨군이라 켤레류는 $\{[0]\}$, $\{[1]\}$, $\{[2]\}$이고 지표표는

| | $[0]$ | $[1]$ | $[2]$ |
|---|---|---|---|
| $\lambda_0$ | $1$ | $1$ | $1$ |
| $\lambda_1$ | $1$ | $\omega$ | $\omega^2$ |
| $\lambda_2$ | $1$ | $\omega^2$ | $\omega$ |

입니다($\omega^4 = \omega$). 기약 지표가 $3 = |\mathbb{Z}_3|$개이고 모두 $[0]$에서 $1$이므로 (1)의 세 조건이 모두 보입니다. 둘째 행과 첫째 행의 내적 $\frac{1}{3}(1 + \omega + \omega^2)$은 (4)에 의해 $0$입니다.
:::

:::example[클라인 네 원소 군의 지표는 한 생성원으로 정해지지 않는다]
[[alternating-group|교대군]]의 (6)의 $V = \{i\} \cup D$는 원소가 넷인 군이고, $D$의 원소는 위수가 $2$이며 $D$의 서로 다른 두 원소의 곱은 (곱하는 순서와 상관없이) 나머지 원소입니다. 그래서 $V$의 어느 두 원소도 곱이 교환되어 $V$는 아벨군이고, (2)에 의해 1차원 지표가 정확히 $4$개 있습니다. $a = (1\ 2)(3\ 4)$, $b = (1\ 3)(2\ 4)$라 하면 $ab$는 $D$의 나머지 원소입니다. 1차원 지표 $\lambda$의 값은 [[linear-characters|1차원 지표]]의 (4)에 의해 $\mu_2$에 들고, [[roots-of-unity|1 의 거듭제곱근]]의 (5)에 의해 $\mu_2 = \{1, -1\}$입니다. $\lambda(i) = 1$이고 $\lambda(ab) = \lambda(a)\lambda(b)$이므로 $\lambda$는 짝 $(\lambda(a), \lambda(b))$로 정해지고, 1차원 지표에서 이 짝으로 가는 함수는 단사입니다. 짝은 $\{1, -1\}^2$의 네 원소뿐이고 지표가 넷이므로 이 함수는 전단사입니다([[image-of-finite-set|유한집합의 상]]의 (2)). 곧 네 지표는 $(\lambda(a), \lambda(b))$가 $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$인 것입니다.

원소가 넷이지만 위수가 $4$인 원소가 없으므로 $V$는 순환군이 아니고([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)), 지표 하나가 한 원소에서의 값으로 정해지지 않습니다. 예를 들어 $(1, 1)$과 $(1, -1)$의 두 지표는 $a$에서 값이 같습니다. (3)의 가정 $G = \langle a \rangle$가 필요한 까닭입니다.
:::

:::counterexample[S₃에는 2차원인 기약 표현이 있다]
[[symmetric-group|대칭군]] $S_3$에서 $g = (2\ 3)$이라 하면 $g (1\ 2) g^{-1} = (1\ 3)$입니다(오른쪽 것부터 차례로 적용해 따라가 보면 $1$은 $3$으로, $3$은 $1$로 가고 $2$는 제자리에 있습니다). 그래서 $\operatorname{cl}((1\ 2))$에 서로 다른 두 원소 $(1\ 2)$, $(1\ 3)$이 들고, 위 (1)의 증명의 함수 $c : S_3 \to \mathcal{K}$는 단사가 아니므로 [[image-of-finite-set|유한집합의 상]]의 (3)에 의해 $|\mathcal{K}| < 6$입니다. (1)에 의해 (ii)도 성립하지 않으므로 $d_\chi \ne 1$인 $\chi \in \operatorname{Irr}(S_3)$가 있고, [[regular-representation-decomposition|정칙 표현의 분해]]의 (5)에 의해 $d_\chi^2 \le 6$이므로 $d_\chi = 2$입니다. 아벨군이 아닌 군에서는 (2)가 말하는 "기약 지표는 모두 1차원 지표"가 깨집니다.
:::

:::counterexample[아벨군이 아니면 1차원 지표가 원소를 구별하지 못할 수 있다]
$S_3$의 1차원 지표 $\lambda$를 아무것이나 잡습니다. $(1\ 2)^2 = i$이므로 [[group-homomorphism|군 준동형]]의 (3), (1)에 의해 $\lambda((1\ 2))^2 = \lambda(i) = 1$이고, $(\lambda((1\ 2)) - 1)(\lambda((1\ 2)) + 1) = 0$이므로 $\lambda((1\ 2)) \in \{1, -1\}$입니다. 같은 까닭으로 $\lambda((1\ 3)) \in \{1, -1\}$입니다. 오른쪽 것부터 적용하면 $(1\ 3)(1\ 2) = (1\ 2\ 3)$이므로 $\lambda((1\ 2\ 3)) = \lambda((1\ 3))\lambda((1\ 2)) \in \{1, -1\}$입니다. 한편 $(1\ 2\ 3)^3 = i$이므로 $\lambda((1\ 2\ 3))^3 = 1$이고, $(-1)^3 = -1 \ne 1$이므로 $\lambda((1\ 2\ 3)) = 1$입니다. 곧 $(1\ 2\ 3) \ne i$인데도 $S_3$의 모든 1차원 지표가 $(1\ 2\ 3)$과 $i$에서 같은 값 $1$을 가집니다. (5)의 가정 "$G$가 아벨군"을 뺄 수 없는 까닭입니다.
:::

## 확인 질문

:::check[$G$가 자명군이면 (1)의 넷은 어떻게 되는가?]
$|G| = 1$이고 켤레류는 $\{e\}$ 하나, 기약 지표는 $u_G$ 하나이며 $d_{u_G} = 1$입니다. 넷 모두 성립하고, 자명군은 아벨군입니다.
:::

:::check[(4)에서 $n = 1$이면 무엇이 되는가?]
$\mu_1 = \{1\}$이므로 $\omega = 1$뿐이고, 합은 항 하나 $\omega^0 = 1 = n$입니다. 둘째 문장에서도 모든 정수 $m$이 $1 \mid m$이므로 합은 늘 $1$입니다.
:::

:::check[(3)에서 $\lambda(a) = \omega$로 정한 지표에서 $\lambda(a^{-1})$은 무엇인가?]
$\lambda(a^{-1}) = \omega^{-1}$이고, [[linear-characters|1차원 지표]]의 (4)에 의해 이것은 $\overline{\omega}$입니다. 또 $a^{-1} = a^{n-1}$이므로 $\omega^{n-1}$과도 같습니다.
:::
