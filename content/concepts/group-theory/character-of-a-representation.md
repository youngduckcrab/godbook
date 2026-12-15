---
title: 표현의 지표
title_en: Character of a Representation
aliases: [지표, 기약 지표, 지표 함수, character, irreducible character, character of a representation]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 표현 (V, ρ) 의 지표 χ_V 는 원소 g 에서의 값이 ρ(g) 의 대각합인 함수 G → ℂ 이다. 항등원에서의 값은 차원이고, 켤레인 원소에서 값이 같으며, 동형인 표현은 지표가 같고, 직합의 지표는 지표의 합이다. 기저를 하나 잡으면 지표는 ρ(g) 의 행렬의 대각성분의 합이다.
requires: [group, complex-field, complex-finite-sum, field, finite-sums-in-a-ring, modules-vector-spaces-and-abelian-groups, vector-space-over-a-field, dimension-over-a-field, function-space-on-a-finite-set, matrix-over-a-ring, matrix-in-bases-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, internal-direct-sum-of-submodules, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, lagrange-theorem, complex-orthonormal-examples, permutation-representation-splits, conjugacy-class, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, direct-sum-of-representations, irreducible-representation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "9장 Character Theory, Definition 9.2, Exercise 9.4, Exercise 9.5, Proposition 9.6 (1)(3), Proposition 9.9 (1) (p.43–44); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.5, Example 12.6 (p.57)"
    checked: original
    note: "출처 Definition 9.2(p.43)는 표현 ρ 의 지표를 χ(t) = tr(ρ(t)) 인 함수 χ : G → ℂ 로 정의하고, 기약 표현의 지표를 irreducible character 라 부르며, 엄밀히는 χ_ρ 이지만 χ 로 줄여 쓴다고 적는다. Exercise 9.4(p.43)는 이 값이 기저에 따라 달라지지 않음을 보이게 하는데, 이 사이트에서는 선형사상의 대각합의 정의가 이미 기저에 무관하다. Exercise 9.5(p.43)는 동형인 두 표현의 지표가 같음을 보이게 하고 그 역은 뒤에서 증명한다고 적는다. (3)이 앞 방향이다. Proposition 9.6(p.43–44)의 (1) χ(1) = n 과 (3) χ(tst⁻¹) = χ(s) 가 (1)과 (2)이다. Proposition 9.9 (1)(p.44)은 두 표현의 합의 지표가 지표의 합이라 진술하고 증명은 'a simple exercise involving matrices' 라고만 한다. (4)가 이것을 내부 직합과 유한 개의 표현의 직합으로 진술하고 대각합의 성질로 증명한 것이다. 예시 'S₃의 세 표현의 지표'는 출처 Example 12.6(p.57)의 S₃ 지표표와 같은 대상이고, 2차원 표현의 값 2, 0, −1 도 같다. 예시 'ℤ₄의 1차원 표현의 지표'는 Example 12.5(p.57)의 Z/nZ 의 지표 χ_r(s) = e^{2πirs/n} 에서 n = 4 인 것과 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.2절 Characters (p.34); 3.3절 Examples (p.35); 3.8절 Character tables, examples (p.40)"
    checked: original
    note: "출처 3.2절 첫 문단(p.34)은 유한군의 유한차원 표현 V 의 지표를 χ_V(g) = tr|_V(ρ(g)) 로 정의하고, 지표가 central 또는 class function 이어서 χ_V(hgh⁻¹) = χ_V(g) 라고 적는다. 기호 χ_V 는 이 출처의 것을 따랐고, (2)가 그 문장이다. 예시 'S₃의 세 표현의 지표'는 3.8절(p.40)의 S₃ 지표표와 같은 대상이고 값도 같다. 3.3절의 둘째 예(p.35)는 S₃ 의 2차원 기약 표현을 정삼각형의 대칭의 행렬로 적는다. 예시 'ℤ₄의 1차원 표현의 지표'는 3.3절의 첫 예(p.35)의 ρ(m) = e^{2πim/n} 에서 n = 4 인 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 지표의 내적 재계산, 경계 경우(X = ∅, 부호 표현) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원, 영표현은 [[representation-of-a-group|군의 표현]], 자명한 표현과 $1$차원 표현이 정하는 준동형 $\lambda$는 [[representation-examples|표현의 예]]의 (1), (2), $G$-불변 부분공간과 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 표현의 동형 $(V, \rho) \cong (W, \rho')$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 표현의 열과 그 직합은 [[direct-sum-of-representations|표현의 직합]], 기약 표현은 [[irreducible-representation|기약 표현]]의 것이다. 내부 직합은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $\mathbb{C}$-가군으로 본 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 선형사상의 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]], 행렬의 성분과 대각성분은 [[matrix-over-a-ring|환 위의 행렬]], 행렬의 대각합은 [[trace-over-a-field|체 위의 대각합]], $\mathbb{C}^G$와 그 연산은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이다(모두 $F = \mathbb{C}$로 둔 것). 열의 합 $\sum_{i=1}^{k}$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**표현의 지표.** $(V, \rho)$가 $G$의 표현이면, $g \in G$에서의 값이 $\operatorname{tr} \rho(g)$인 함수 $G \to \mathbb{C}$를 $\chi_V$로 쓰고 이 표현의 **지표**(character)라 한다. 곧 $\chi_V \in \mathbb{C}^G$이고 모든 $g \in G$에서 $\chi_V(g) = \operatorname{tr} \rho(g)$이다. 같은 벡터공간 위의 두 표현을 구별해야 할 때는 $\chi_V$ 대신 $\chi_\rho$로 쓴다. 기약 표현의 지표를 **기약 지표**(irreducible character)라 한다.

다음이 성립한다. $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다.

1. (항등원에서의 값) $\chi_V(e) = (\dim_{\mathbb{C}} V) \cdot 1 = \iota(\dim_{\mathbb{C}} V)$이다. 곧 읽는 약속으로 $\chi_V(e) = \dim_{\mathbb{C}} V$이다.
2. (켤레 아래에서 변하지 않는다) 모든 $g, h \in G$에서 $\chi_V(hgh^{-1}) = \chi_V(g)$이다. 따라서 $\chi_V$는 모든 [[conjugacy-class|켤레류]] 위에서 상수이다.
3. (동형인 표현) $(V, \rho) \cong (W, \rho')$이면 $\chi_V = \chi_W$이다.
4. (직합)
   - (i) $k$가 $0$ 이상인 정수이고 $W_1, \dots, W_k$가 $V$의 $G$-불변 부분공간의 열이며 $V$가 $W_1, \dots, W_k$의 내부 직합이라 하자. $\chi_{W_i}$를 부분표현 $(W_i, \rho_{W_i})$의 지표라 하면 모든 $g \in G$에서
     $$
     \chi_V(g) = \sum_{i=1}^{k} \chi_{W_i}(g)
     $$
     이고, 곧 $\mathbb{C}^G$에서 $\chi_V = \sum_{i=1}^{k} \chi_{W_i}$이다. 특히 $V$가 $G$-불변 부분공간 $W$, $W'$의 내부 직합이면 $\chi_V = \chi_W + \chi_{W'}$이다.
   - (ii) $(V_1, \rho_1), \dots, (V_k, \rho_k)$가 표현의 열이면, 그 직합의 지표는 모든 $g \in G$에서
     $$
     \chi_{\rho_1 \oplus \cdots \oplus \rho_k}(g) = \sum_{i=1}^{k} \chi_{V_i}(g)
     $$
     이다. 특히 $\chi_{\rho \oplus \rho'} = \chi_V + \chi_W$이다.
5. (예)
   - (i) 영표현의 지표는 모든 값이 $0$인 함수, 곧 $\mathbb{C}^G$의 영벡터이다.
   - (ii) $V$ 위의 자명한 표현의 지표는 모든 값이 $\dim_{\mathbb{C}} V$인 함수이다. 특히 $\mathbb{C}^1$ 위의 자명한 표현의 지표는 모든 값이 $1$인 함수이고, 이 함수를 $u_G$로 쓴다. 이것은 [[permutation-representation-splits|순열 표현의 분해]]의 $u_X$에서 $X = G$로 둔 함수와 같다.
   - (iii) $\dim_{\mathbb{C}} V = 1$이고 $\lambda : G \to \mathbb{C}^{\times}$가 표현의 예의 (2)의 (ii)로 정해지는 준동형이면, 모든 $g \in G$에서 $\chi_V(g) = \lambda(g)$이다.
6. (행렬로 계산하기) $n = \dim_{\mathbb{C}} V \ge 1$이고 $\mathcal{B}$가 $V$의 기저라 하자. $g \in G$에서 $[\rho(g)]_{\mathcal{B}}$의 $(j, k)$ 성분을 $a_{j,k}(g)$로 쓰면
   $$
   \chi_V(g) = \operatorname{tr} [\rho(g)]_{\mathcal{B}} = \sum_{k=1}^{n} a_{k,k}(g)
   $$
   이고, 이 값은 기저 $\mathcal{B}$에 따라 달라지지 않는다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, their dimensions and the zero representation, the trivial representation and the homomorphism $\lambda$ of a one-dimensional representation (items (1), (2) of the examples of representations), $G$-invariant subspaces and subrepresentations $(W, \rho_W)$, isomorphism of representations $(V, \rho) \cong (W, \rho')$, sequences of representations and their direct sums, and irreducible representations are those of the corresponding entries. Internal direct sums are those of submodules, viewing vector spaces as $\mathbb{C}$-modules. The trace $\operatorname{tr}$ of a linear map, the matrix $[T]_{\mathcal{B}}$ in a basis, entries and diagonal entries of a matrix, the trace of a matrix, and $\mathbb{C}^G$ with its operations are those of the corresponding entries with $F = \mathbb{C}$. The finite sum $\sum_{i=1}^{k}$ is that of finite sums in a ring. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers.

**Character of a representation.** If $(V, \rho)$ is a representation of $G$, the function $G \to \mathbb{C}$ whose value at $g \in G$ is $\operatorname{tr} \rho(g)$ is denoted $\chi_V$ and called the **character** of the representation. Thus $\chi_V \in \mathbb{C}^G$ and $\chi_V(g) = \operatorname{tr} \rho(g)$ for all $g \in G$. When two representations on the same vector space must be distinguished, we write $\chi_\rho$ instead of $\chi_V$. The character of an irreducible representation is called an **irreducible character**.

The following hold, where $(V, \rho)$ and $(W, \rho')$ are representations of $G$.

1. (Value at the identity) $\chi_V(e) = (\dim_{\mathbb{C}} V) \cdot 1 = \iota(\dim_{\mathbb{C}} V)$; that is, by the reading convention, $\chi_V(e) = \dim_{\mathbb{C}} V$.
2. (Invariance under conjugation) $\chi_V(hgh^{-1}) = \chi_V(g)$ for all $g, h \in G$. Hence $\chi_V$ is constant on every conjugacy class.
3. (Isomorphic representations) If $(V, \rho) \cong (W, \rho')$, then $\chi_V = \chi_W$.
4. (Direct sums)
   - (i) Let $k \ge 0$ be an integer, let $W_1, \dots, W_k$ be a sequence of $G$-invariant subspaces of $V$, and suppose $V$ is the internal direct sum of $W_1, \dots, W_k$. If $\chi_{W_i}$ is the character of the subrepresentation $(W_i, \rho_{W_i})$, then for all $g \in G$
     $$
     \chi_V(g) = \sum_{i=1}^{k} \chi_{W_i}(g),
     $$
     that is, $\chi_V = \sum_{i=1}^{k} \chi_{W_i}$ in $\mathbb{C}^G$. In particular, if $V$ is the internal direct sum of $G$-invariant subspaces $W$, $W'$, then $\chi_V = \chi_W + \chi_{W'}$.
   - (ii) If $(V_1, \rho_1), \dots, (V_k, \rho_k)$ is a sequence of representations, then the character of its direct sum satisfies, for all $g \in G$,
     $$
     \chi_{\rho_1 \oplus \cdots \oplus \rho_k}(g) = \sum_{i=1}^{k} \chi_{V_i}(g).
     $$
     In particular, $\chi_{\rho \oplus \rho'} = \chi_V + \chi_W$.
5. (Examples)
   - (i) The character of the zero representation is the function all of whose values are $0$, that is, the zero vector of $\mathbb{C}^G$.
   - (ii) The character of the trivial representation on $V$ is the function all of whose values are $\dim_{\mathbb{C}} V$. In particular, the character of the trivial representation on $\mathbb{C}^1$ is the function all of whose values are $1$; we denote this function by $u_G$. It is the function $u_X$ of the entry on the splitting of permutation representations with $X = G$.
   - (iii) If $\dim_{\mathbb{C}} V = 1$ and $\lambda : G \to \mathbb{C}^{\times}$ is the homomorphism determined by item (2)(ii) of the examples of representations, then $\chi_V(g) = \lambda(g)$ for all $g \in G$.
6. (Computing with matrices) Let $n = \dim_{\mathbb{C}} V \ge 1$ and let $\mathcal{B}$ be a basis of $V$. Writing $a_{j,k}(g)$ for the $(j, k)$ entry of $[\rho(g)]_{\mathcal{B}}$,
   $$
   \chi_V(g) = \operatorname{tr} [\rho(g)]_{\mathcal{B}} = \sum_{k=1}^{n} a_{k,k}(g),
   $$
   and this value does not depend on the basis $\mathcal{B}$.
:::

## 직관

표현 $(V, \rho)$는 군의 원소마다 가역 선형사상 하나를 줍니다. 그 선형사상들은 차원이 크면 다루기 어렵지만, 각각의 대각합은 복소수 하나입니다. 지표는 원소마다 이 수 하나만 남긴 함수입니다. 많은 정보를 버린 것 같지만, 이 단원과 다음 단원에서 보듯이 지표는 표현을 동형을 빼고는 모두 정합니다.

대각합은 기저를 바꾸어도, 곧 행렬을 닮은 행렬로 바꾸어도 변하지 않습니다. 그래서 지표는 동형인 두 표현에서 같고((3)), 켤레인 두 원소에서 같습니다((2)). 켤레 $hgh^{-1}$의 사상은 $\rho(g)$를 $\rho(h)$로 옮긴 것이기 때문입니다. 표현을 직합으로 나누면 행렬이 블록 대각 꼴이 되어 대각합이 블록마다의 대각합의 합이 되므로, 지표는 직합에서 더해집니다((4)).

## 증명

:::idea
모두 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 성질을 $\rho(g)$에 쓴 것입니다. 항등원은 $i_V$로 가므로 대각합이 차원이고, 켤레와 동형은 동형사상으로 옮긴 사상의 대각합이 같다는 것, 직합은 불변 부분공간의 직합에서 대각합이 더해진다는 것입니다.
:::

:::hint
- 대각합의 (3)의 (iii), (4), (5)를 차례로 씁니다.
- 동형인 표현에서 $\rho'(g) = R \circ \rho(g) \circ R^{-1}$인 것은 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (iv)입니다.
- 외부 직합은 [[direct-sum-of-representations|표현의 직합]]의 (2)로 내부 직합으로 바꿉니다.
:::

:::proof
**1의 증명.** [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(e) = i_V$이고, [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)에 의해 $\operatorname{tr} i_V = (\dim_{\mathbb{C}} V) \cdot 1$이다. [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 덧셈군 $(\mathbb{C}, +)$에서의 정수배는 $(\dim_{\mathbb{C}} V) \cdot 1 = \iota(\dim_{\mathbb{C}} V)\,1 = \iota(\dim_{\mathbb{C}} V)$이다.

**2의 증명.** 군의 표현의 (1)에 의해 $\rho(hgh^{-1}) = \rho(h) \circ \rho(g) \circ \rho(h)^{-1}$이고, $\rho(h) \in GL(V)$는 $V$에서 $V$로의 동형사상이다. 대각합의 (4)에 의해 $\operatorname{tr} \rho(hgh^{-1}) = \operatorname{tr} \rho(g)$, 곧 $\chi_V(hgh^{-1}) = \chi_V(g)$이다. 그러면 [[sums-over-a-finite-group|유한군 위의 합]]의 (6)에 의해 $\chi_V$는 모든 켤레류 위에서 상수이다.

**3의 증명.** $R : V \to W$를 표현의 동형사상이라 하자. 얽힘 사상과 표현의 동형의 (3)의 (iv)에 의해 모든 $g \in G$에서 $\rho'(g) = R \circ \rho(g) \circ R^{-1}$이고, $R$는 동형사상이므로 대각합의 (4)에 의해 $\operatorname{tr} \rho'(g) = \operatorname{tr} \rho(g)$이다. 곧 모든 $g$에서 $\chi_W(g) = \chi_V(g)$이고, [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (1)에 의해 $\chi_V = \chi_W$이다.

**4의 증명.** (i) $g \in G$를 고정한다. 각 $W_i$는 $G$-불변이므로 $\rho(g)$-불변이고, [[subrepresentation|부분표현]]의 정의에 의해 $\rho_{W_i}(g) = \rho(g)|_{W_i}$이다. 대각합의 (5)의 (ii)를 $T = \rho(g)$에 쓰면
$$
\begin{aligned}
\operatorname{tr} \rho(g) &= \sum_{i=1}^{k} \operatorname{tr}\bigl(\rho(g)|_{W_i}\bigr) \\
&= \sum_{i=1}^{k} \chi_{W_i}(g)
\end{aligned}
$$
이다. 함수의 꼴은 다음과 같다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)에 의해 $\mathbb{C}^G$에서의 합 $\sum_{i=1}^{k} \chi_{W_i}$와 $\mathbb{C}$에서의 합 $\sum_{i=1}^{k} \chi_{W_i}(g)$는 둘 다 $\{1, \dots, k\}$ 위의 합이고, 유한집합 위의 함수 공간의 (2)에 의해 $\bigl(\sum_{i=1}^{k} \chi_{W_i}\bigr)(g) = \sum_{i=1}^{k} \chi_{W_i}(g) = \chi_V(g)$이다. 모든 $g$에서 그러하므로 그 (1)에 의해 $\chi_V = \sum_{i=1}^{k} \chi_{W_i}$이다. 두 부분공간의 경우는 $k = 2$인 경우이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 $\sum_{i=1}^{2} \chi_{W_i} = \chi_{W_1} + \chi_{W_2}$이다.

(ii) $\sigma = \rho_1 \oplus \cdots \oplus \rho_k$라 하자. [[direct-sum-of-representations|표현의 직합]]의 (2)에 의해 직합 $\bigoplus_{i=1}^{k} V_i$는 $G$-불변 부분공간 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_k$의 내부 직합이고, 각 $\iota_i$는 $(V_i, \rho_i)$에서 부분표현 $(\operatorname{Ran} \iota_i, \sigma_{\operatorname{Ran} \iota_i})$로의 표현의 동형사상이다. (i)에 의해 $\chi_\sigma(g) = \sum_{i=1}^{k} \chi_{\operatorname{Ran} \iota_i}(g)$이고, (3)에 의해 각 $i$에서 $\chi_{\operatorname{Ran} \iota_i} = \chi_{V_i}$이다. 두 표현의 직합은 $k = 2$인 경우이므로 환의 유한 합의 (1)에 의해 $\chi_{\rho \oplus \rho'}(g) = \chi_V(g) + \chi_W(g)$이다.

**5의 증명.** (i) 영표현은 $V = \{0_V\}$이므로 $\dim_{\mathbb{C}} V = 0$이고, 대각합의 정의에 의해 모든 $g$에서 $\operatorname{tr} \rho(g) = 0$이다.

(ii) 자명한 표현에서는 모든 $g$에서 $\rho(g) = i_V$이므로 (1)과 같은 계산으로 $\chi_V(g) = \iota(\dim_{\mathbb{C}} V)$이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^1 = 1$이고 $\iota(1) = 1$이다. 순열 표현의 분해의 $u_X$는 모든 값이 $1$인 $\mathbb{C}^X$의 원소이므로, $X = G$이면 이 함수와 같다([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (1)).

(iii) 표현의 예의 (2)의 (ii)에 의해 $\rho(g) = \lambda(g)\,i_V$이다. 대각합의 (3)의 (iii)에 의해 $\operatorname{tr}(\lambda(g)\,i_V) = 1 \cdot \lambda(g) = \lambda(g)$이다.

**6의 증명.** $n \ge 1$이므로 대각합의 정의에 의해 $\operatorname{tr} \rho(g) = \operatorname{tr} [\rho(g)]_{\mathcal{B}}$이고, 그 (1)에 의해 이 값은 기저에 무관하다. [[trace-over-a-field|체 위의 대각합]]의 정의에 의해 $\operatorname{tr} [\rho(g)]_{\mathcal{B}} = \sum_{k=1}^{n} a_{k,k}(g)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 세 표현의 지표]
$G = S_3$이 $X = \{1, 2, 3\}$에 자연스럽게 작용할 때, 켤레류는 항등치환 하나($\operatorname{cl}(e) = \{e\}$), 호환 셋, $3$-순환치환 둘의 세 개입니다([[conjugacy-class|켤레류]]의 (3), (6)). 세 표현의 지표를 켤레류마다 적으면 다음과 같습니다.

- $\mathbb{C}^1$ 위의 자명한 표현: $u_G$이므로 세 켤레류에서 모두 $1$입니다((5)의 (ii)).
- 부호 표현([[representation-examples|표현의 예]]의 (3)): $1$차원이므로 (5)의 (iii)에 의해 지표는 부호이고, 항등치환에서 $1$, 호환에서 $-1$, $3$-순환치환에서 $1$입니다.
- 합이 $0$인 부분 $V = \{(a, b, c) \in \mathbb{C}^3 : a + b + c = 0\}$ 위의 $2$차원 부분표현([[permutation-representation-splits|순열 표현의 분해]]의 예 'S₃의 합이 0인 부분은 기약 표현이다'): 기저 $e_1 - e_2$, $e_2 - e_3$에서 $(1\ 2)$의 행렬은 $\begin{pmatrix} -1 & 1 \\ 0 & 1 \end{pmatrix}$이고 $(1\ 2\ 3)$의 행렬은 $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$이므로, (6)에 의해 지표는 항등치환에서 $2$, 호환에서 $0$, $3$-순환치환에서 $-1$입니다.

(2)에 의해 한 켤레류의 나머지 원소에서도 값이 같습니다. 예를 들어 $(1\ 3)$의 행렬 $\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$의 대각합도 $0$입니다.
:::

:::example[ℤ₄의 1차원 표현의 지표]
[[representation-examples|표현의 예]]의 (4)에서 $n = 4$, $k = 1$로 둔 $\mathbb{Z}_4$의 표현 $\rho([j]) = \omega_4^{j}\,i_{\mathbb{C}^1}$의 지표는 (5)의 (iii)에 의해 $[0], [1], [2], [3]$에서 차례로 $1, \omega_4, -1, \omega_4^3$입니다. [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)에 의해 $\omega_4 = i$이고 $\omega_4^3 = i^3 = -i$이므로 $1, i, -1, -i$입니다. 아벨군이라 켤레류가 모두 원소 하나이고, (2)는 아무것도 묶지 않습니다.
:::

:::counterexample[2차원 이상인 표현의 지표는 곱을 지키지 않는다]
$1$차원 표현의 지표는 준동형 $\lambda$이므로 곱을 지킵니다((5)의 (iii)). 그러나 $n = \dim_{\mathbb{C}} V \ge 2$이면 $\chi_V(e \cdot e) = \chi_V(e) = n$인데 $\chi_V(e)\,\chi_V(e) = n^2 \ne n$이므로((1)), $\chi_V(gh) = \chi_V(g)\,\chi_V(h)$가 모든 $g, h$에서 성립하지는 않습니다. 위 $S_3$의 $2$차원 표현에서는 항등원이 아닌 원소에서도 깨집니다. $\chi_V((1\ 2)) = 0$, $\chi_V((2\ 3)) = 0$인데 $(1\ 2)(2\ 3) = (1\ 2\ 3)$에서 $\chi_V((1\ 2\ 3)) = -1 \ne 0 \cdot 0$입니다.
:::

## 이름에 대하여

:::remark[낱말 '지표'의 두 뜻]
이 강의의 "지표"는 표현의 지표(character)입니다. [[lagrange-theorem|라그랑주 정리]]의 지표 $[G : H]$(index)와 같은 낱말이지만 뜻이 다르고, 이 강의의 글에서는 $[G : H]$를 "지표"라 부르지 않고 기호로만 씁니다.
:::

:::remark[글자 χ의 다른 쓰임]
기호 $\chi_V$의 아래첨자는 표현의 벡터공간이고, $\chi_\rho$의 아래첨자는 표현의 준동형입니다. 같은 글자가 다른 강의에서 다른 뜻으로 쓰입니다. 르베그 적분과 측도론과 이산 확률의 $\chi_A$, $\chi_E$는 집합의 지시함수, 다변수 해석학 2 의 $\chi_S$는 조르당 가측 집합의 지시함수, 조합론과 그래프 이론의 $\chi(G)$는 그래프의 채색수입니다. 이 강의에서는 켤레류의 지시함수에 $\chi$를 쓰지 않고 $\sum_{g \in C} e_g$로 씁니다.
:::

## 확인 질문

:::check[지표의 값 $\chi_V(e)$만으로 무엇을 알 수 있는가?]
(1)에 의해 $\chi_V(e)$는 차원 $\dim_{\mathbb{C}} V$입니다. 특히 $\chi_V(e) = 0$인 것은 정확히 $V = \{0_V\}$일 때이고([[dimension-over-a-field|체 위의 차원]]의 (6)), $\chi_V(e) = 1$인 것은 정확히 $1$차원 표현일 때입니다.
:::

:::check[아벨군의 표현의 지표에 대하여 (2)는 무엇을 말하는가?]
아벨군에서는 $hgh^{-1} = g$이므로 (2)는 $\chi_V(g) = \chi_V(g)$라는 당연한 말이 됩니다. 아벨군의 켤레류는 모두 원소가 하나이므로([[conjugacy-class|켤레류]]의 (3)), "켤레류 위에서 상수"라는 것도 조건이 되지 않습니다.
:::
