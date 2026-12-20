---
title: 쌍대와 동형인 표현
title_en: Representations Isomorphic to Their Duals
aliases: [자기 쌍대 표현, 쌍대와 동형, 실숫값 지표, self-dual representation, real-valued character]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현이 그 쌍대 표현과 동형인 것은 정확히 지표의 값이 모두 실수일 때이다. 1차원 표현에서는 값이 ±1 일 때이고, 원소 g 가 g⁻¹ 과 켤레이면 모든 지표의 g 에서의 값이 실수이다. 군의 모든 원소가 역원과 켤레인 것, 모든 표현이 쌍대와 동형인 것, 모든 기약 지표가 실숫값인 것은 서로 같고, 대칭군은 이 조건을 만족한다.
requires: [group, conjugacy-class, centralizer-and-normalizer, subgroup, complex-field, complex-conjugate, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, cycle-type-of-a-permutation, conjugacy-classes-of-symmetric-group, representation-of-a-group, representation-examples, intertwining-map, direct-sum-of-representations, irreducible-representation, character-of-a-representation, linear-characters, character-of-inverse, character-determines-representation, irreducible-characters, column-orthogonality, dual-representation, tensor-product-of-representations, roots-of-unity, number-groups, character-table-of-a4, character-table-of-quaternion-group, alternating-group, cycle-permutation, finite-set]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.4절 Duals and tensor products of representations (p.36); 4.1절 Frobenius-Schur indicator, 첫머리와 Example 4.2 (p.47)"
    checked: original
    note: "출처 3.4절(p.36)은 χ_{V*}(g) = conj χ_V(g) 를 계산한 뒤 'In particular, V ≅ V* as representations (not just as vector spaces) if and only if χ_V(g) ∈ ℝ for all g ∈ G' 라고 적는다. 이 항목의 (1)이 이것이고, 증명은 쌍대 표현의 (2)와 지표가 표현을 정한다는 정리로 간다. 4.1절 첫머리(p.47)는 기약 표현 V 를 V ≇ V* 일 때 'of complex type' 이라 부르고, 불변 비퇴화 대칭 형식이나 교대 형식이 있을 때를 'real type', 'quaternionic type' 이라 부른다. Example 4.2(p.47)는 ℤ/nZ 의 기약 표현이 자명한 표현과 (n 이 짝수일 때) 부호 표현 m ↦ (−1)^m 말고는 모두 complex type 이고, S₃, S₄, A₅ 의 기약 표현은 모두 real type, Q₈ 의 1차원 표현은 real type 이고 2차원 표현은 quaternionic type 이라 적는다. 이 항목의 (2)와 예시 'ℤₙ의 1차원 표현' 이 ℤ/nZ 의 경우를 쌍대와의 동형으로 본 것이고, 예시 'Q₈의 지표는 모두 실수이다' 가 Q₈ 의 경우이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, Exercise 11.20, Exercise 11.21 (p.52); 12장 Examples, Example 12.5, Example 12.7 (p.57–58); 14장 Restriction of a Representation, Proposition 14.5 (p.67–68), Exercise 14.6 과 그 Remark (p.68)"
    checked: original
    note: "출처 Proposition 14.5(p.67–68)는 'Every element of A5 is conjugate to its own inverse. Hence the entries of the character table are real numbers' 를 χ(g⁻¹) = conj χ(g) 와 g ~ g⁻¹ 로 보인다. 이 항목의 (4)가 그 논법의 일반형이다. Exercise 14.6(p.68)은 S_n 의 모든 원소가 역원과 켤레이고 따라서 지표표가 실수라는 것을 보이게 하고, 이 항목의 (6)이 그것이다. 그 Remark(p.68)는 S_n 의 지표의 값이 정수라는 더 강한 사실을 적고, A_n 에서는 이것이 성립하지 않는다며 'check A4 and A5' 라 한 뒤 A_n 의 지표는 'may not be even real-valued' 라고 적는다. 반례 'A₄의 1차원 지표와 3-순환치환' 이 실숫값이 아닌 A₄ 의 경우이다. Exercise 11.20(p.52)은 s, t 가 켤레인 것이 모든 기약 지표에서 χ(s) = χ(t) 인 것과 같음을, Exercise 11.21(p.52)은 역원과 켤레인 원소(real element)의 켤레류의 개수가 실숫값 기약 지표(real character)의 개수와 같음을 보이게 한다. 이 항목의 (5)의 (iii)에서 (i)로 가는 방향은 Exercise 11.20 을 g 와 g⁻¹ 에 쓴 것과 같은 결론이고, 이 항목은 열 직교 관계로 보인다. Example 12.5(p.57)는 ℤ/nℤ 의 지표를 χ_r(s) = e^{2πirs/n} 으로 적는데 예시 'ℤₙ의 1차원 표현'과 같은 대상이고, Example 12.7(p.57–58)의 Q₈ 의 지표표는 값이 모두 실수로, 예시 'Q₈의 지표는 모두 실수이다'와 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], $1$차원 표현이 정하는 준동형 $\lambda$는 [[representation-examples|표현의 예]]의 (2)의 (ii), 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 표현의 직합은 [[direct-sum-of-representations|표현의 직합]], 기약 표현은 [[irreducible-representation|기약 표현]]의 것이다. 지표 $\chi_V$와 $u_G$는 [[character-of-a-representation|표현의 지표]], $\mathbb{C}^G$의 원소의 점마다의 곱과 켤레 $\overline{f}$는 [[linear-characters|1차원 지표]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], 켤레류 $\operatorname{cl}(g)$는 [[conjugacy-class|켤레류]], 쌍대 표현 $(V^\vee, \rho^\vee)$는 [[dual-representation|쌍대 표현]], 표현의 텐서곱은 [[tensor-product-of-representations|표현의 텐서곱]]의 것이다. 실수인 복소수와 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 것이다.

다음이 성립한다. $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다.

1. (판정) $(V, \rho) \cong (V^\vee, \rho^\vee)$인 것은 정확히 모든 $g \in G$에서 $\chi_V(g)$가 실수인 복소수일 때, 곧 $\overline{\chi_V} = \chi_V$일 때이다.
2. ($1$차원 표현) $\dim_{\mathbb{C}} V = 1$이고 $\lambda$가 $(V, \rho)$가 정하는 준동형이면, $(V, \rho) \cong (V^\vee, \rho^\vee)$인 것은 정확히 모든 $g \in G$에서 $\lambda(g) = 1$이거나 $\lambda(g) = -1$일 때이고, 또 정확히 모든 $g$에서 $\lambda(g)^2 = 1$일 때이다.
3. (만들기)
   - (i) $(V, \rho)$와 $(V^\vee, \rho^\vee)$의 직합은 그 쌍대 표현과 동형이다.
   - (ii) $(V, \rho)$와 $(W, \rho')$이 모두 그 쌍대 표현과 동형이면, 둘의 직합과 텐서곱도 각각 그 쌍대 표현과 동형이다.
4. (역원과 켤레인 원소) $g \in G$이고 $g^{-1} \in \operatorname{cl}(g)$이면 $\chi_V(g)$는 실수인 복소수이다.
5. (군 전체) 다음 셋은 서로 같다.
   - (i) 모든 $g \in G$에서 $g^{-1} \in \operatorname{cl}(g)$이다.
   - (ii) $G$의 모든 표현이 그 쌍대 표현과 동형이다.
   - (iii) 모든 $\chi \in \operatorname{Irr}(G)$와 모든 $g \in G$에서 $\chi(g)$는 실수인 복소수이다.
6. (대칭군) $X$가 [[finite-set|유한집합]]이면 모든 $\sigma \in S_X$에서 $\sigma^{-1} \in \operatorname{cl}(\sigma)$이다. 따라서 $S_X$의 모든 표현은 그 쌍대 표현과 동형이고, $S_X$의 모든 표현의 지표의 값은 실수인 복소수이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, the homomorphism $\lambda$ of a one-dimensional representation, isomorphism $\cong$, direct sums, irreducible representations, characters $\chi_V$, $u_G$, the conjugate $\overline{f}$, $\operatorname{Irr}(G)$, conjugacy classes $\operatorname{cl}(g)$, dual representations, tensor products of representations, and real complex numbers are those of the corresponding entries.

The following hold, where $(V, \rho)$ and $(W, \rho')$ are representations of $G$.

1. (Criterion) $(V, \rho) \cong (V^\vee, \rho^\vee)$ if and only if $\chi_V(g)$ is a real complex number for every $g \in G$, that is, $\overline{\chi_V} = \chi_V$.
2. (One-dimensional representations) If $\dim_{\mathbb{C}} V = 1$ and $\lambda$ is the homomorphism determined by $(V, \rho)$, then $(V, \rho) \cong (V^\vee, \rho^\vee)$ if and only if $\lambda(g) = 1$ or $\lambda(g) = -1$ for every $g \in G$, and also if and only if $\lambda(g)^2 = 1$ for every $g$.
3. (Constructions)
   - (i) The direct sum of $(V, \rho)$ and $(V^\vee, \rho^\vee)$ is isomorphic to its dual.
   - (ii) If $(V, \rho)$ and $(W, \rho')$ are both isomorphic to their duals, then so are their direct sum and their tensor product.
4. (Elements conjugate to their inverses) If $g \in G$ and $g^{-1} \in \operatorname{cl}(g)$, then $\chi_V(g)$ is a real complex number.
5. (The whole group) The following are equivalent.
   - (i) $g^{-1} \in \operatorname{cl}(g)$ for every $g \in G$.
   - (ii) Every representation of $G$ is isomorphic to its dual.
   - (iii) $\chi(g)$ is a real complex number for every $\chi \in \operatorname{Irr}(G)$ and every $g \in G$.
6. (Symmetric groups) If $X$ is a finite set, then $\sigma^{-1} \in \operatorname{cl}(\sigma)$ for every $\sigma \in S_X$. Hence every representation of $S_X$ is isomorphic to its dual, and every character of $S_X$ takes real values.
:::

## 직관

[[dual-representation|쌍대 표현]]의 지표는 원래 지표의 켤레이고, 지표는 표현을 동형을 빼고 정합니다. 그래서 "쌍대와 동형"은 "지표가 켤레를 해도 그대로", 곧 "지표의 값이 모두 실수"와 같은 말입니다((1)). $1$차원이면 값이 절댓값 $1$인 복소수이므로, 실수라는 것은 $\pm 1$이라는 것입니다((2)).

지표의 $g^{-1}$에서의 값은 $g$에서의 값의 켤레이고, 지표는 켤레류 위에서 상수입니다. 따라서 $g^{-1}$이 $g$와 켤레이면 $\chi(g) = \chi(g^{-1}) = \overline{\chi(g)}$가 되어 $\chi(g)$는 실수입니다((4)). 거꾸로, 기약 지표만으로 두 원소가 켤레인지 알 수 있으므로(열 직교 관계), 모든 기약 지표가 실숫값이면 $g$와 $g^{-1}$을 기약 지표로 구별할 수 없어 둘은 켤레입니다((5)). 대칭군에서 $\sigma^{-1}$은 $\sigma$와 궤도가 같아 순환형이 같으므로 켤레입니다((6)).

## 증명

:::idea
(1)은 쌍대 표현의 지표 공식과 "지표가 같으면 동형"입니다. (2)는 1차원 지표의 값이 절댓값 $1$이라는 것, (3)은 직합과 텐서곱의 지표 공식입니다. (5)의 (iii)에서 (i)로 가는 방향은 열 직교 관계를 $h = g^{-1}$에 쓰고, 기약 지표가 실숫값이면 합이 $|C_G(g)|$가 되어 $0$이 아니라는 것입니다.
:::

:::proof
**1의 증명.** [[dual-representation|쌍대 표현]]의 (2)에 의해 $\chi_{V^\vee} = \overline{\chi_V}$이다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 $(V, \rho) \cong (V^\vee, \rho^\vee)$인 것은 정확히 $\chi_V = \overline{\chi_V}$일 때, 곧 모든 $g$에서 $\chi_V(g) = \overline{\chi_V(g)}$일 때이다. [[complex-conjugate|켤레복소수]]에 의해 복소수 $z$에서 $\overline{z} = z$인 것은 정확히 $\operatorname{Im} z = 0$, 곧 $z$가 실수인 복소수일 때이다.

**2의 증명.** 쌍대 표현의 (6)에 의해 $(V^\vee, \rho^\vee)$가 정하는 준동형은 $\overline{\lambda}$이므로, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (i)에 의해 $(V, \rho) \cong (V^\vee, \rho^\vee)$인 것은 정확히 $\overline{\lambda} = \lambda$일 때이다. [[linear-characters|1차원 지표]]의 (2)에 의해 $\lambda$는 1차원 지표이고 그 (5)에 의해 모든 $g$에서 $\lambda(g)\overline{\lambda(g)} = 1$이다. 그러므로 $g \in G$에서 $\overline{\lambda(g)} = \lambda(g)$이면 $\lambda(g)^2 = \lambda(g)\overline{\lambda(g)} = 1$이고, 거꾸로 $\lambda(g)^2 = 1$이면 $\lambda(g)\lambda(g) = \lambda(g)\overline{\lambda(g)}$의 양쪽에 $\lambda(g)^{-1}$을 곱해 $\lambda(g) = \overline{\lambda(g)}$이다. 따라서 모든 $g$에서 $\overline{\lambda(g)} = \lambda(g)$인 것은 정확히 모든 $g$에서 $\lambda(g)^2 = 1$일 때이다. $\lambda(g)^2 - 1 = (\lambda(g) - 1)(\lambda(g) + 1)$이고 $\mathbb{C}$는 체이므로 $\lambda(g)^2 = 1$인 것은 정확히 $\lambda(g) = 1$이거나 $\lambda(g) = -1$일 때이다.

**3의 증명.** (i) 직합을 $(U, \sigma)$라 하자. [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)와 쌍대 표현의 (2)에 의해 모든 $g$에서 $\chi_U(g) = \chi_V(g) + \overline{\chi_V(g)}$이고, 이것의 켤레는 $\overline{\chi_V(g)} + \chi_V(g) = \chi_U(g)$이다. 따라서 $\chi_U(g)$는 실수인 복소수이고, (1)에 의해 $(U, \sigma)$는 그 쌍대 표현과 동형이다.

(ii) (1)에 의해 $\chi_V$와 $\chi_W$의 값은 모두 실수인 복소수이다. 표현의 지표의 (4)의 (ii)에 의해 직합의 지표의 $g$에서의 값은 $\chi_V(g) + \chi_W(g)$이고, [[tensor-product-of-representations|표현의 텐서곱]]의 (2)에 의해 텐서곱의 지표의 $g$에서의 값은 $\chi_V(g)\chi_W(g)$이다. 실수인 복소수의 합과 곱은 실수인 복소수이므로([[complex-field|복소수체]]의 (2)의 (iii)), (1)에 의해 두 표현은 그 쌍대 표현과 동형이다.

**4의 증명.** [[character-of-inverse|역원에서의 지표의 값]]의 (4)의 (i)이다.

**5의 증명.** (i)에서 (ii): $(V, \rho)$가 $G$의 표현이면 (i)과 (4)에 의해 모든 $g$에서 $\chi_V(g)$는 실수인 복소수이고, (1)에 의해 $(V, \rho) \cong (V^\vee, \rho^\vee)$이다.

(ii)에서 (iii): $\chi \in \operatorname{Irr}(G)$이면 [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\chi = \chi_V$인 기약 표현 $(V, \rho)$가 있다. (ii)에 의해 $(V, \rho) \cong (V^\vee, \rho^\vee)$이고, (1)에 의해 $\chi$의 값은 모두 실수인 복소수이다.

(iii)에서 (i): $g \in G$라 하자. $\chi \in \operatorname{Irr}(G)$이면 $\chi = \chi_V$인 표현 $(V, \rho)$가 있으므로 역원에서의 지표의 값의 (1)에 의해 $\chi(g^{-1}) = \overline{\chi(g)}$이고, 양쪽의 켤레를 취하면 $\overline{\chi(g^{-1})} = \chi(g)$이다. (iii)에 의해 $\chi(g) = \overline{\chi(g)}$이므로
$$
\chi(g)\,\overline{\chi(g^{-1})} = \chi(g)\,\overline{\chi(g)}
$$
이다. 이것을 모든 $\chi \in \operatorname{Irr}(G)$에 대해 더하면 [[column-orthogonality|열 직교 관계]]의 (2)에 의해 $\sum_{\chi \in \operatorname{Irr}(G)} \chi(g)\,\overline{\chi(g^{-1})} = \iota(|C_G(g)|)$이다. [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]에 의해 $C_G(g)$는 $G$의 [[subgroup|부분군]]이므로 $e \in C_G(g)$이고 $|C_G(g)| \ge 1$이며, 따라서 이 값은 $0$이 아니다. 만약 $g^{-1} \notin \operatorname{cl}(g)$이면 열 직교 관계의 (1)을 $h = g^{-1}$에 써서 이 합이 $0$이어야 하므로 모순이다. 따라서 $g^{-1} \in \operatorname{cl}(g)$이다.

**6의 증명.** $\sigma \in S_X$라 하자. [[orbits-of-a-permutation|치환의 궤도]]의 (3)에 의해 모든 $x \in X$에서 $O_{\sigma^{-1}}(x) = O_\sigma(x)$이므로, [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 궤도 전체의 집합에 대하여 $\operatorname{Orb}(\sigma^{-1}) = \operatorname{Orb}(\sigma)$이다. 따라서 모든 자연수 $k$에서 원소가 $k$개인 궤도의 집합이 같고, [[cycle-type-of-a-permutation|치환의 순환형]]의 정의에 의해 $\sigma^{-1}$과 $\sigma$의 순환형이 같다. [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (1)에 의해 $\sigma$와 $\sigma^{-1}$은 켤레이고, [[conjugacy-class|켤레류]]의 정의에 의해 $\sigma^{-1} \in \operatorname{cl}(\sigma)$이다. 나머지는 (5)의 (i)에서 (ii)로, 그리고 (4)이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_n$의 $1$차원 표현]
$n$이 자연수이고 $k$가 정수일 때 [[representation-examples|표현의 예]]의 (4)의 $\lambda_k$가 정하는 $\mathbb{C}^1$ 위의 표현을 생각하자. $\lambda_k([1]) = \omega_n^{k}$이므로 (2)에 의해 이 표현이 쌍대와 동형이면 $\omega_n^{2k} = 1$이고, [[roots-of-unity|1 의 거듭제곱근]]의 (1), (2)에 의해 이것은 $n \mid 2k$라는 것이다. 거꾸로 $n \mid 2k$이면 모든 정수 $j$에서 $\lambda_k([j])^2 = (\omega_n^{2k})^{j} = 1$이므로 쌍대와 동형이다. $0 \le k \le n - 1$이면 $0 \le 2k < 2n$이므로 $n \mid 2k$인 것은 $k = 0$이거나, $n$이 짝수이고 $2k = n$일 때뿐이다. 따라서 $\mathbb{Z}_n$의 $1$차원 표현 가운데 쌍대와 동형인 것은 자명한 표현과, $n$이 짝수일 때 $[j]$를 $(-1)^j$로 보내는 표현뿐이다. 예를 들어 $n = 3$이면 $\lambda_1$과 $\lambda_2$는 쌍대와 동형이 아니고, (5)에 의해 $\mathbb{Z}_3$에는 역원과 켤레가 아닌 원소가 있다. 실제로 $\mathbb{Z}_3$은 아벨군이라 $\operatorname{cl}([1]) = \{[1]\}$인데 $[1]$의 역원은 $[2]$이다.
:::

:::example[$Q_8$의 지표는 모두 실수이다]
[[character-table-of-quaternion-group|Q₈ 의 지표표]]의 (4)의 표에서 다섯 기약 지표의 값은 모두 $\pm 1$, $\pm 2$, $0$이다. 따라서 (5)의 (iii)이 성립하고, (5)에 의해 $Q_8$의 모든 표현은 쌍대와 동형이며 모든 원소는 역원과 켤레이다. 예를 들어 $a$의 역원 $a^{-1}$은 지표표의 (1)의 $\operatorname{cl}(a) = \{a, a^{-1}\}$에 든다.
:::

:::counterexample[$A_4$의 1차원 지표와 3-순환치환]
[[character-table-of-a4|A₄ 의 지표표]]의 (2)에서 $\lambda_1((1\ 2\ 3)) = \omega$이다. 지표표의 $\omega = \omega_3$은 실수인 복소수가 아니다. 실수인 복소수 $\iota(x)$가 $\iota(x)^3 = 1$이면 $x^3 = 1$이라 $x = 1$인데, $\operatorname{ord}(\omega_3) = 3$([[roots-of-unity|1 의 거듭제곱근]]의 (2))이므로 $\omega_3 \ne 1$이기 때문이다. 그러므로 (1)에 의해 $\lambda_1$이 정하는 $1$차원 표현은 쌍대와 동형이 아니다. 그 쌍대 표현이 정하는 준동형은 [[dual-representation|쌍대 표현]]의 (6)에 의해 $\overline{\lambda_1}$이고, [[linear-characters|1차원 지표]]의 (4)에 의해 $\overline{\omega} = \omega^{-1} = \omega^2$이므로 표에서 이것은 $\lambda_2$이다. (4)에 의해 $(1\ 2\ 3)^{-1} = (1\ 3\ 2)$는 $A_4$에서 $(1\ 2\ 3)$과 켤레가 아니고, 이것은 지표표의 (1)과 맞는다. 한편 $3$차원 기약 지표 $\chi$의 값 $3$, $-1$, $0$, $0$은 모두 실수이다. 기약 지표 하나가 실숫값이라고 해서 (5)의 (i)이 성립하는 것은 아니고, (5)는 모든 기약 지표를 요구한다.
:::

## 역사와 맥락

쌍대와 동형인 기약 표현은 다시 둘로 나뉩니다. 불변인 비퇴화 대칭 쌍선형 형식을 갖는 것과 불변인 비퇴화 교대 쌍선형 형식을 갖는 것인데, 출처 가운데 하나는 이들을 "real type", "quaternionic type"이라 부르고 프로베니우스–슈어 수 $\frac{1}{|G|}\sum_{g} \chi(g^2)$로 가릅니다. 예를 들어 $Q_8$의 $2$차원 기약 표현은 쌍대와 동형이지만 "quaternionic type"입니다. 이 사이트는 이 구분을 정의하지 않습니다.

## 확인 질문

:::check[$V = \{0_V\}$이면 (1)은 무엇을 말하는가?]
쌍대 표현은 영표현이고 두 영표현은 동형이다. 지표의 값은 모두 $0$이라 실수이므로 (1)과 맞는다.
:::

:::check[$G$가 아벨군이면 (5)의 (i)은 언제 성립하는가?]
아벨군에서는 $\operatorname{cl}(g) = \{g\}$이므로 (i)은 모든 $g$에서 $g^{-1} = g$, 곧 $g^2 = e$인 것이다. 예를 들어 $\mathbb{Z}_2 \times \mathbb{Z}_2$에서는 성립하고 $\mathbb{Z}_3$에서는 성립하지 않는다.
:::

:::check[(2)에서 $\lambda$가 자명한 표현의 준동형이면?]
모든 $g$에서 $\lambda(g) = 1$이므로 (2)에 의해 자명한 $1$차원 표현은 쌍대와 동형이다. 쌍대 표현의 (6)으로 보아도 $\overline{\lambda} = \lambda$이다.
:::
