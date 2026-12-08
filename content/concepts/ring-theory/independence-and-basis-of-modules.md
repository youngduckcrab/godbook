---
title: 가군의 일차독립과 기저
title_en: Linear Independence and Bases in Modules
aliases: [가군의 기저, 가군의 일차독립, 일차결합 사상, 좌표 동형사상, 좌표벡터, R-기저, linear independence in a module, basis of a module, coordinate isomorphism]
kind: definition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: R-가군의 원소의 열이 일차독립인 것은 계수가 모두 0인 일차결합만 영원이 될 때이고, 기저는 일차독립이며 가군을 생성하는 열이다. 열이 일차독립·생성·기저인 것은 그 열로 정한 일차결합 사상 Rⁿ → M이 단사·전사·동형사상인 것과 같고, 기저에 관한 좌표 동형사상과 좌표벡터가 정해진다. 길이 1인 열은 소멸 아이디얼이 {0}일 때 일차독립이고, 내부 직합의 두 성분의 기저를 이어 붙이면 기저가 된다. 체 위에서는 벡터공간의 일차독립·기저와 같다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, finite-set, mathematical-induction, field, concatenating-bases, finite-product-in-a-group, finite-sums-in-a-ring, module, modules-vector-spaces-and-abelian-groups, matrix-over-a-ring, span-and-independence-over-a-field, basis-over-a-field, matrix-in-bases-over-a-field, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, cyclic-module-and-annihilator, direct-sum-of-modules, internal-direct-sum-of-submodules]
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Generated Modules and Linear Independence 절의 Linear Independence 소절: 'Linearly Independent'(def-linearly-independent), source/main.ptx:14649–14659; 주의 14661–14665; 'One Element Subsets of R-Modules'(ex-one-element-subsets-of-r-mods), 14667–14680; '{3} Linearly Independent in Z'(exe-3-linearly-independent-in-z), 14682–14689. Free Modules 절의 Bases 소절: 'Basis and Free Module'(def-basis-free-mod), 14809–14818; 'Free Modules'(ex-free-modules), 14824–14862; 'Bases are not Unique'(ex-bases-are-not-unique), 14876–14896; 'Elements Uniquely Expressible in Free Modules'(lem-elements-uniquely-expressible-in-free-modules), 14924–14949; 'Every R-module is the Quotient of a Free Module'(thm-free-quotient), 15021–15054; Rank 소절의 'M ≅ Rⁿ as R-modules'(ex-mcong-rn-as-r-modules), 15124–15134"
    checked: original
    note: "출처는 부분집합 A ⊆ M 이 일차독립인 것을 A 의 서로 다른 원소 a₁, …, a_n 과 r_i ∈ R 에 대해 r₁a₁ + ⋯ + r_na_n = 0 이면 모든 r_i = 0 인 것으로 정의하고(14649–14659), 공집합은 일차독립이라고 적는다(14661–14665). 기저는 M 을 생성하고 일차독립인 부분집합이다(14809–14818). 이 항목은 집합 대신 길이가 유한한 열로 정의한다. 그래서 같은 원소가 두 자리에 나오는 열은 (4)의 (iii)에 의해 일차종속이고, 기저에 관한 좌표를 Rⁿ 의 원소로 적을 수 있다. 출처의 예 'One Element Subsets of R-Modules' 는 {m} 이 일차독립인 것이 rm = 0 이면 r = 0 일 때라고 적고(14671–14673), I ≠ 0 인 아이디얼에 대해 R/I 의 공집합이 아닌 부분집합은 모두 일차종속이라고 적는다(14675–14678). 이 항목의 (4)의 (ii)의 앞부분이 그 첫 문장을 소멸 아이디얼로 쓴 것이다. 'Elements Uniquely Expressible in Free Modules' 는 기저 B 에 대해 M 의 원소가 B 의 원소들의 일차결합으로 유일하게 쓰인다는 것을 진술한다(14924–14949). 이 항목의 (2)의 뒷부분이다. 그 증명은 두 표현의 차를 'r_1a_1 + ⋯ + r_na_n − s_1a_1 + ⋯ + s_na_n' 으로 괄호 없이 적고 이어서 계수를 a_i(r_i − s_i) 꼴로 쓴다(14945). 'Free Modules' 는 영가군의 기저가 공집합이고(14829), R 의 기저가 {1} 이며(14836), Rⁿ 의 기저가 표준기저 e₁, …, e_n 이라고 적는다(14843–14847). 이 항목의 (4)의 (i), (ii)와 (5)이다. 'Bases are not Unique' 는 R 의 가역원 하나가 R 의 기저이고(14880) {(1, 0), (r, 1)} 이 R² 의 기저라고 적는다(14886–14890). 앞의 것은 확인 질문 '$R$-가군 $R$에서 가역원 $u$로 된 길이 $1$인 열은 기저인가?' 와 같은 사실이고, 뒤의 것은 예 '$\\mathbb{Z}^2$의 기저 $(2, 1)$, $(1, 1)$' 처럼 표준기저가 아닌 R² 의 기저를 드는 것이다. 'Every R-module is the Quotient of a Free Module' 의 증명은 생성원 m_i 에 대해 (r_i) 를 Σ r_i m_i 로 보내는 준동형 π 를 만들고 생성원이므로 전사라고 적는다(15035–15046). 이 항목의 일차결합 사상이고, (1)에서 생성하면 일차결합 사상이 전사라는 쪽이다. 'M ≅ Rⁿ as R-modules' 는 크기 n 인 기저가 있는 자유 가군이 Rⁿ 과 동형이라고 적는다(15126–15127). (6)의 (v)의 한 방향이다. 예 '생성하지만 기저를 품지 않는 $\\mathbb{Z}$의 열 $2$, $3$' 은 출처 '{3} Linearly Independent in ℤ' 가 {3, 5} 는 ℤ 를 생성하지만 5 · 3 + (−3) · 5 = 0 이라 일차독립이 아니고 {3} 은 일차독립이지만 ℤ 를 생성하지 않는다고 적는 것(14684–14686)과 같은 발상이고, 확인 질문 '$\\mathbb{Z}^2$에서 열 $(1, 0)$, $(0, 2)$는 기저인가?' 도 일차독립이지만 생성하지 않는 같은 경우이다. 반례 '영이 아닌 원소 하나가 일차종속인 예' 는 'One Element Subsets of R-Modules' 가 I ≠ 0 이면 R/I 의 공집합이 아닌 부분집합이 모두 일차종속이라고 적는 것(14673–14678)을 R = ℤ, I = 6ℤ 에 쓴 것과 같은 결론이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$, $M'$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. $M$의 원소의 열, 합 $\sum_{k=1}^{n} r_k x_k$, 생성 $\operatorname{span}_R$, 열이 생성한다는 것, $Rx$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이고, 이어 붙인 열은 [[finite-product-in-a-group|군의 유한 곱]]의 (3)의 것이다. $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, $\operatorname{Ann}_R$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다. $R^n$($n = 0$이면 $R^0$)은 [[direct-sum-of-modules|가군의 유한 직합]]의 (3)으로 본 $R$-가군이고, $n \ge 1$이면 $e_1, \dots, e_n$은 [[matrix-over-a-ring|가환환 위의 행렬]]의 것이다. 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 아래에서 $n$, $m$은 $0$ 이상인 정수이다.

**일차결합 사상.** $x_1, \dots, x_n$이 $M$의 원소의 열이면, 각 $r \in R^n$에서 값이 $\sum_{k=1}^{n} r_k x_k$인 함수 $R^n \to M$을 이 열의 **일차결합 사상**이라 한다. $n = 0$이면 그 값은 빈 합 $0_M$이다.

**일차독립과 기저.** $M$의 원소의 열 $x_1, \dots, x_n$이 ($R$ 위에서) **일차독립**(linearly independent)인 것은 정확히 모든 $r \in R^n$에 대하여
$$
\begin{aligned}
&\sum_{k=1}^{n} r_k x_k = 0_M \text{이면} \\
&\quad \text{모든 } k \in \{1, \dots, n\} \text{에서 } r_k = 0
\end{aligned}
$$
일 때이다. 일차독립이 아닌 열을 **일차종속**(linearly dependent)이라 한다. 열 $x_1, \dots, x_n$이 $M$의 ($R$ 위의) **기저**(basis)인 것은 정확히 이 열이 일차독립이고 $M$을 생성할 때이다.

**좌표.** $\mathcal{B} = b_1, \dots, b_n$이 $M$의 기저이면, 그 일차결합 사상 $R^n \to M$을 $C_{\mathcal{B}}$로 쓰고 $\mathcal{B}$의 **좌표 동형사상**이라 하며, $x \in M$의 $\mathcal{B}$에 관한 **좌표벡터**를 $[x]_{\mathcal{B}} = C_{\mathcal{B}}^{-1}(x) \in R^n$으로 정한다((3)에 의해 $C_{\mathcal{B}}$는 동형사상이다).

다음이 성립한다. $x_1, \dots, x_n$은 $M$의 원소의 열이다.

1. (일차결합 사상) 열의 일차결합 사상은 $R$-준동형이고, 그 상은 $\operatorname{span}_R(x_1, \dots, x_n)$이며 그 핵은 $\sum_{k=1}^{n} r_k x_k = 0_M$인 $r \in R^n$ 전체이다. $n \ge 1$이면 이것은 [[module-homomorphism-examples|가군 준동형의 예]]의 (3)의 준동형이고 모든 $k$에서 $e_k$를 $x_k$로 보낸다. 열이 일차독립인 것은 정확히 일차결합 사상이 단사일 때이고, $M$을 생성하는 것은 정확히 전사일 때이며, $M$의 기저인 것은 정확히 동형사상일 때이다. 따라서 $M$에 길이 $n$인 기저가 있으면 $R^n \cong M$이다.
2. (계수의 유일성) 열이 일차독립인 것은 정확히 $r, r' \in R^n$에 대하여 $\sum_{k=1}^{n} r_k x_k = \sum_{k=1}^{n} r'_k x_k$이면 $r = r'$일 때이다. 열이 $M$의 기저인 것은 정확히 모든 $x \in M$에 대하여 $x = \sum_{k=1}^{n} r_k x_k$인 $r \in R^n$이 정확히 하나 있을 때이다.
3. (좌표) $\mathcal{B} = b_1, \dots, b_n$이 $M$의 기저이면 $C_{\mathcal{B}}$는 동형사상이고, $n \ge 1$이면 모든 $k$에서 $C_{\mathcal{B}}(e_k) = b_k$이며 $[b_k]_{\mathcal{B}} = e_k$이다. $[x]_{\mathcal{B}} = r$인 것은 정확히 $x = \sum_{k=1}^{n} r_k b_k$일 때이다. $x, y \in M$이고 $c \in R$이면 $[x + y]_{\mathcal{B}} = [x]_{\mathcal{B}} + [y]_{\mathcal{B}}$이고 $[cx]_{\mathcal{B}} = c[x]_{\mathcal{B}}$이다.
4. (짧은 열과 되풀이)
   - (i) 길이 $0$인 열은 일차독립이다. 길이 $0$인 열이 $M$의 기저인 것은 정확히 $M$이 영가군일 때이다.
   - (ii) 길이 $1$인 열 $x$가 일차독립인 것은 정확히 $\operatorname{Ann}_R(x) = \{0\}$일 때이고, $M$의 기저인 것은 정확히 $M = Rx$이고 $\operatorname{Ann}_R(x) = \{0\}$일 때이다. 특히 [[module|가군]]의 (3)의 (i)로 본 $R$-가군 $R$에서 길이 $1$인 열 $1$은 기저이다.
   - (iii) 어떤 $k$에서 $x_k = 0_M$이면 열은 일차종속이다. 서로 다른 두 자리 $j \ne k$에서 $x_j = x_k$이면 열은 일차종속이다.
5. (표준기저) $n \ge 1$이면 $e_1, \dots, e_n$은 $R^n$의 기저이고, 이것을 $R^n$의 **표준기저**라 한다. 이 기저의 일차결합 사상은 항등함수이므로 모든 $x \in R^n$에서 $x$의 표준기저에 관한 좌표벡터는 $x$ 자신이다. $R^0$의 기저는 길이 $0$인 열이다.
6. (준동형과 열) $\varphi : M \to M'$이 $R$-준동형이고, $\varphi(x_1), \dots, \varphi(x_n)$은 $k$번째 항이 $\varphi(x_k)$인 $M'$의 원소의 열이라 하자.
   - (i) $\varphi(x_1), \dots, \varphi(x_n)$이 일차독립이면 $x_1, \dots, x_n$도 일차독립이다.
   - (ii) $\varphi$가 단사이고 $x_1, \dots, x_n$이 일차독립이면 $\varphi(x_1), \dots, \varphi(x_n)$도 일차독립이다.
   - (iii) $\varphi : M \to M'$이 전사이고 $x_1, \dots, x_n$이 $M$을 생성하면 $\varphi(x_1), \dots, \varphi(x_n)$은 $M'$을 생성한다.
   - (iv) $\varphi$가 동형사상이면, $x_1, \dots, x_n$이 $M$의 기저인 것은 정확히 $\varphi(x_1), \dots, \varphi(x_n)$이 $M'$의 기저일 때이다.
   - (v) $\psi : R^n \to M$이 동형사상이고 $n \ge 1$이면 $\psi(e_1), \dots, \psi(e_n)$은 $M$의 기저이다. 따라서 $M$에 길이 $n$인 기저가 있는 것은 정확히 $R^n \cong M$일 때이다($n = 0$에서도 그렇다).
7. (부분가군 안의 열) $N$이 $M$의 부분가군이고 모든 $k$에서 $x_k \in N$이라 하자. 이 열이 ([[submodule|부분가군]]의 (2)로 본) $R$-가군 $N$에서 일차독립인 것은 정확히 $M$에서 일차독립일 때이다. 이 열이 $N$의 기저인 것은 정확히 일차독립이고 $\operatorname{span}_R(x_1, \dots, x_n) = N$일 때이다.
8. (이어 붙인 열) $N$, $N'$이 $M$의 부분가군이고, $y_1, \dots, y_m$이 모든 항이 $N$에 속하는 열, $y'_1, \dots, y'_{m'}$이 모든 항이 $N'$에 속하는 열이며($m' \ge 0$), $c$가 두 열을 이어 붙인 길이 $m + m'$인 열이라 하자.
   - (i) $N \cap N' = \{0_M\}$이고 두 열이 모두 일차독립이면 $c$는 일차독립이다.
   - (ii) $M$이 $N$, $N'$의 내부 직합이고 $y$가 $N$의 기저, $y'$이 $N'$의 기저이면 $c$는 $M$의 기저이다.
   - (iii) 거꾸로 $c$가 $M$의 기저이면, $M$은 $\operatorname{span}_R(y_1, \dots, y_m)$, $\operatorname{span}_R(y'_1, \dots, y'_{m'})$의 내부 직합이고, $y$와 $y'$은 각각 그 부분가군의 기저이다.
   - (iv) (차례로 이어 붙인 기저) $p$가 $0$ 이상인 정수이고 $M$이 부분가군 $N_1, \dots, N_p$의 내부 직합이라 하자. $0$ 이상인 정수의 열 $d_1, \dots, d_p$에 대하여 $s_0 = 0$, $1 \le k \le p$에서 $s_k = d_1 + \cdots + d_k$로 두고, $\Lambda = \{(k, j) \in \mathbb{Z} \times \mathbb{Z} : 1 \le k \le p,\ 1 \le j \le d_k\}$로 둔다. $\{1, \dots, s_p\}$의 모든 $i$에 대하여 $i = s_{k-1} + j$인 $(k, j) \in \Lambda$가 정확히 하나 있다. 따라서 함수 $b : \Lambda \to M$(값을 $b_{k,j}$로 쓴다)마다, 모든 $(k, j) \in \Lambda$에서 $c_{s_{k-1}+j} = b_{k,j}$인 $M$의 원소의 길이 $s_p$인 열 $c$가 정확히 하나 있다. 각 $k$에서 $j \in \{1, \dots, d_k\}$를 $b_{k,j}$로 보내는 길이 $d_k$인 열을 $\mathcal{B}_k$로 쓰고($d_k = 0$이면 빈 열), $c$를 $\mathcal{B}_1, \dots, \mathcal{B}_p$를 **차례로 이어 붙인 열**이라 한다. $p \ge 1$이면 $c$는, $b$를 $k \le p - 1$인 $(k, j)$로 제한한 것에 대하여 $\mathcal{B}_1, \dots, \mathcal{B}_{p-1}$을 차례로 이어 붙인 길이 $s_{p-1}$인 열과 $\mathcal{B}_p$를 이어 붙인 열이다. 모든 $k$에서 $\mathcal{B}_k$가 $N_k$의 기저이면 $c$는 $M$의 기저이다. 또 모든 $k$에서 $N_k$에 길이 $d_k$인 기저가 있기만 하면 $M$에 길이 $d_1 + \cdots + d_p$인 기저가 있다.
9. (체 위에서) $R$가 [[field|체]] $F$이면 $M$은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 같은 두 연산으로 $F$ 위의 벡터공간이다. $M$의 원소의 열이 이 항목의 뜻에서 일차독립인 것은 정확히 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 뜻에서 일차독립일 때이고, $M$의 기저인 것은 정확히 [[basis-over-a-field|체 위의 기저와 좌표]]의 뜻에서 $M$의 기저일 때이다. 그때 $n \ge 1$이면 $C_{\mathcal{B}}$와 $[x]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 좌표 동형사상과 좌표벡터와 같다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$, $M'$ $R$-modules in the sense of the entry on modules. Sequences of elements of $M$, sums $\sum_{k=1}^{n} r_k x_k$, $\operatorname{span}_R$, generating, and $Rx$ are those of the entry on generated submodules; concatenation of sequences is that of (3) of the entry on finite products in a group. $R$-homomorphisms, isomorphisms and $\cong$ are those of the entry on module homomorphisms; $\operatorname{Ker}$, $\operatorname{Ran}$ those of the entry on kernels and images; $\operatorname{Ann}_R$ that of the entry on cyclic modules and annihilators. $R^n$ ($R^0$ if $n = 0$) is the $R$-module of (3) of the entry on finite direct sums of modules, and for $n \ge 1$, $e_1, \dots, e_n$ are those of the entry on matrices over a commutative ring. Internal direct sums are those of the entry on internal direct sums of submodules. Below, $n$, $m$ are integers $\ge 0$.

**Linear combination map.** For a sequence $x_1, \dots, x_n$ of elements of $M$, the function $R^n \to M$ with value $\sum_{k=1}^{n} r_k x_k$ at $r \in R^n$ is the **linear combination map** of the sequence. If $n = 0$ its value is the empty sum $0_M$.

**Independence and bases.** A sequence $x_1, \dots, x_n$ of elements of $M$ is **linearly independent** (over $R$) exactly when, for all $r \in R^n$, $\sum_{k=1}^{n} r_k x_k = 0_M$ implies $r_k = 0$ for all $k$. A sequence that is not linearly independent is **linearly dependent**. The sequence is a **basis** of $M$ (over $R$) exactly when it is linearly independent and generates $M$.

**Coordinates.** If $\mathcal{B} = b_1, \dots, b_n$ is a basis of $M$, its linear combination map $R^n \to M$ is written $C_{\mathcal{B}}$ and called the **coordinate isomorphism** of $\mathcal{B}$, and the **coordinate vector** of $x \in M$ with respect to $\mathcal{B}$ is $[x]_{\mathcal{B}} = C_{\mathcal{B}}^{-1}(x) \in R^n$ ($C_{\mathcal{B}}$ is an isomorphism by (3)).

Let $x_1, \dots, x_n$ be a sequence of elements of $M$.

1. (Linear combination map) The linear combination map of the sequence is an $R$-homomorphism, its image is $\operatorname{span}_R(x_1, \dots, x_n)$, and its kernel is the set of $r \in R^n$ with $\sum_{k=1}^{n} r_k x_k = 0_M$. For $n \ge 1$ it is the homomorphism of (3) of the entry on examples of module homomorphisms and sends $e_k$ to $x_k$ for all $k$. The sequence is linearly independent exactly when the map is injective, generates $M$ exactly when it is surjective, and is a basis of $M$ exactly when it is an isomorphism. Hence if $M$ has a basis of length $n$, then $R^n \cong M$.
2. (Uniqueness of coefficients) The sequence is linearly independent exactly when, for $r, r' \in R^n$, $\sum_k r_k x_k = \sum_k r'_k x_k$ implies $r = r'$. It is a basis of $M$ exactly when for every $x \in M$ there is exactly one $r \in R^n$ with $x = \sum_k r_k x_k$.
3. (Coordinates) If $\mathcal{B} = b_1, \dots, b_n$ is a basis of $M$, then $C_{\mathcal{B}}$ is an isomorphism, and for $n \ge 1$, $C_{\mathcal{B}}(e_k) = b_k$ and $[b_k]_{\mathcal{B}} = e_k$ for all $k$. $[x]_{\mathcal{B}} = r$ exactly when $x = \sum_k r_k b_k$. For $x, y \in M$ and $c \in R$, $[x + y]_{\mathcal{B}} = [x]_{\mathcal{B}} + [y]_{\mathcal{B}}$ and $[cx]_{\mathcal{B}} = c[x]_{\mathcal{B}}$.
4. (Short sequences and repetitions)
   - (i) The sequence of length $0$ is linearly independent. It is a basis of $M$ exactly when $M$ is a zero module.
   - (ii) A sequence $x$ of length $1$ is linearly independent exactly when $\operatorname{Ann}_R(x) = \{0\}$, and is a basis of $M$ exactly when $M = Rx$ and $\operatorname{Ann}_R(x) = \{0\}$. In particular, in the $R$-module $R$ of (3)(i) of the entry on modules, the sequence $1$ of length $1$ is a basis.
   - (iii) If $x_k = 0_M$ for some $k$, the sequence is linearly dependent. If $x_j = x_k$ at two different places $j \ne k$, the sequence is linearly dependent.
5. (Standard basis) For $n \ge 1$, $e_1, \dots, e_n$ is a basis of $R^n$, called the **standard basis** of $R^n$. Its linear combination map is the identity, so the coordinate vector of every $x \in R^n$ with respect to the standard basis is $x$ itself. The basis of $R^0$ is the sequence of length $0$.
6. (Homomorphisms and sequences) Let $\varphi : M \to M'$ be an $R$-homomorphism and $\varphi(x_1), \dots, \varphi(x_n)$ the sequence of elements of $M'$ with $k$-th term $\varphi(x_k)$.
   - (i) If $\varphi(x_1), \dots, \varphi(x_n)$ is linearly independent, so is $x_1, \dots, x_n$.
   - (ii) If $\varphi$ is injective and $x_1, \dots, x_n$ is linearly independent, so is $\varphi(x_1), \dots, \varphi(x_n)$.
   - (iii) If $\varphi : M \to M'$ is surjective and $x_1, \dots, x_n$ generates $M$, then $\varphi(x_1), \dots, \varphi(x_n)$ generates $M'$.
   - (iv) If $\varphi$ is an isomorphism, $x_1, \dots, x_n$ is a basis of $M$ exactly when $\varphi(x_1), \dots, \varphi(x_n)$ is a basis of $M'$.
   - (v) If $\psi : R^n \to M$ is an isomorphism and $n \ge 1$, then $\psi(e_1), \dots, \psi(e_n)$ is a basis of $M$. Hence $M$ has a basis of length $n$ exactly when $R^n \cong M$ (also for $n = 0$).
7. (Sequences in a submodule) Let $N$ be a submodule of $M$ with $x_k \in N$ for all $k$. The sequence is linearly independent in the $R$-module $N$ (by (2) of the entry on submodules) exactly when it is linearly independent in $M$. It is a basis of $N$ exactly when it is linearly independent and $\operatorname{span}_R(x_1, \dots, x_n) = N$.
8. (Concatenation) Let $N$, $N'$ be submodules of $M$, $y_1, \dots, y_m$ a sequence with all terms in $N$, $y'_1, \dots, y'_{m'}$ a sequence with all terms in $N'$ ($m' \ge 0$), and $c$ their concatenation of length $m + m'$.
   - (i) If $N \cap N' = \{0_M\}$ and both sequences are linearly independent, $c$ is linearly independent.
   - (ii) If $M$ is the internal direct sum of $N$, $N'$, $y$ is a basis of $N$ and $y'$ is a basis of $N'$, then $c$ is a basis of $M$.
   - (iii) Conversely, if $c$ is a basis of $M$, then $M$ is the internal direct sum of $\operatorname{span}_R(y_1, \dots, y_m)$, $\operatorname{span}_R(y'_1, \dots, y'_{m'})$, and $y$, $y'$ are bases of these submodules.
   - (iv) (Bases concatenated in order) Let $p$ be an integer $\ge 0$ and $M$ the internal direct sum of submodules $N_1, \dots, N_p$. For a sequence $d_1, \dots, d_p$ of integers $\ge 0$ put $s_0 = 0$, $s_k = d_1 + \cdots + d_k$ for $1 \le k \le p$, and $\Lambda = \{(k, j) \in \mathbb{Z} \times \mathbb{Z} : 1 \le k \le p,\ 1 \le j \le d_k\}$. For every $i \in \{1, \dots, s_p\}$ there is exactly one $(k, j) \in \Lambda$ with $i = s_{k-1} + j$. Hence for every function $b : \Lambda \to M$ (with values written $b_{k,j}$) there is exactly one sequence $c$ of length $s_p$ of elements of $M$ with $c_{s_{k-1}+j} = b_{k,j}$ for all $(k, j) \in \Lambda$. Write $\mathcal{B}_k$ for the sequence of length $d_k$ sending $j \in \{1, \dots, d_k\}$ to $b_{k,j}$ (the empty sequence if $d_k = 0$), and call $c$ the **concatenation in order** of $\mathcal{B}_1, \dots, \mathcal{B}_p$. If $p \ge 1$, then $c$ is the concatenation of $\mathcal{B}_p$ after the sequence of length $s_{p-1}$ obtained by concatenating $\mathcal{B}_1, \dots, \mathcal{B}_{p-1}$ in order for the restriction of $b$ to the $(k, j)$ with $k \le p - 1$. If $\mathcal{B}_k$ is a basis of $N_k$ for every $k$, then $c$ is a basis of $M$. Also, as soon as every $N_k$ has a basis of length $d_k$, $M$ has a basis of length $d_1 + \cdots + d_p$.
9. (Over a field) If $R$ is a field $F$, then $M$ is a vector space over $F$ with the same two operations by (1) of the entry on modules, vector spaces and abelian groups. A sequence of elements of $M$ is linearly independent in the sense of this entry exactly when it is linearly independent in the sense of the entry on span and independence over a field, and is a basis of $M$ exactly when it is a basis of $M$ in the sense of the entry on bases and coordinates over a field. Then, for $n \ge 1$, $C_{\mathcal{B}}$ and $[x]_{\mathcal{B}}$ are the coordinate isomorphism and coordinate vector of the entry on matrices with respect to bases over a field.
:::

## 직관

체 위의 벡터공간과 정의는 글자 하나 다르지 않습니다. 영원이 되는 일차결합은 계수가 모두 $0$인 것뿐이라는 것이 일차독립이고, 일차독립이면서 생성하는 열이 기저입니다. 일차결합 사상 $R^n \to M$으로 보면 세 성질이 단사, 전사, 전단사로 바뀌고, 기저가 있는 가군은 좌표로 $R^n$과 똑같이 다룰 수 있습니다((1), (3)).

다른 점은 스칼라로 나눌 수 없다는 데서 나옵니다. 체 위에서는 영이 아닌 벡터 하나는 늘 일차독립이지만, 가군에서는 $rx = 0$인 영이 아닌 $r$가 있을 수 있습니다. 길이 $1$인 열 $x$가 일차독립인 것은 $x$를 지우는 스칼라가 $0$뿐일 때, 곧 $\operatorname{Ann}_R(x) = \{0\}$일 때입니다((4)의 (ii)). $\mathbb{Z}$-가군 $\mathbb{Z}_6$에서는 $6x = 0$이므로 영이 아닌 원소도 혼자서 일차종속입니다.

## 증명

:::idea
모든 진술을 일차결합 사상의 단사·전사·전단사로 옮긴다. 일차결합 사상이 준동형이라는 것은 [[module-homomorphism-examples|가군 준동형의 예]]의 (3)에 있고, 단사와 핵의 관계는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)이다.
:::

:::hint
(4)의 (iii)에서 $x_j = x_k$이면 계수 $e_j - e_k$를 넣어 본다.
:::

:::hint
(8)의 (iv)는 $p$에 대한 귀납으로, 처음 $p - 1$개의 합 $W$와 $N_p$의 두 부분가군으로 나누어 (ii)를 쓴다. 차례로 이어 붙인 열은 처음 $p - 1$개를 이어 붙인 열 뒤에 $\mathcal{B}_p$를 붙인 것이다.
:::

:::proof
아래에서 열 $x_1, \dots, x_n$의 일차결합 사상을 $\lambda$라 하자.

**1의 증명.** $n \ge 1$이면 [[module-homomorphism-examples|가군 준동형의 예]]의 (3)에 의해 $\lambda$는 $R$-준동형이고 $\lambda(e_k) = x_k$이며 $\operatorname{Ran} \lambda = \operatorname{span}_R(x_1, \dots, x_n)$이다. $n = 0$이면 $R^0$은 영가군이고 $\lambda$의 값은 $0_M$뿐이므로 영 준동형이며, [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (2)의 (i)에 의해 $\operatorname{Ran} \lambda = \{0_M\}$은 길이 $0$인 열이 생성한 부분가군이다. 핵의 기술은 정의 그대로이다. 일차독립의 정의는 $\operatorname{Ker} \lambda$가 $R^n$의 영원 하나뿐이라는 것이다($R^n$의 원소가 영원인 것은 모든 성분이 $0$일 때이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (1)). [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 이것은 $\lambda$가 단사인 것과 같다. 같은 (3)에 의해 $\lambda$가 전사인 것은 $\operatorname{Ran} \lambda = M$, 곧 열이 $M$을 생성하는 것과 같다. 따라서 기저인 것은 $\lambda$가 전단사인 준동형, 곧 동형사상인 것과 같고, 그때 $R^n \cong M$이다.

**2의 증명.** $\lambda$가 준동형이므로 $\lambda(r) = \lambda(r')$인 것은 정확히 $\lambda(r - r') = 0_M$일 때이다. 따라서 앞 문장은 (1)의 "일차독립인 것은 $\lambda$가 단사일 때"를 다시 쓴 것이다. 뒷 문장은 $\lambda$가 전단사라는 것을 풀어 쓴 것이고, (1)에 의해 기저인 것과 같다.

**3의 증명.** (1)에 의해 $C_{\mathcal{B}} = \lambda$는 동형사상이고 $n \ge 1$이면 $C_{\mathcal{B}}(e_k) = b_k$이다. 따라서 $[b_k]_{\mathcal{B}} = C_{\mathcal{B}}^{-1}(b_k) = e_k$이다. $[x]_{\mathcal{B}} = r$인 것은 $C_{\mathcal{B}}(r) = x$인 것, 곧 $x = \sum_k r_k b_k$인 것이다. [[module-homomorphism|가군 준동형]]의 (4)의 (i)에 의해 $C_{\mathcal{B}}^{-1}$은 $R$-준동형이므로 마지막 두 등식이 성립한다.

**4의 증명.** (i) $n = 0$이면 정의의 결론 "모든 $k$에서 $r_k = 0$"에 해당하는 $k$가 없으므로 열은 일차독립이다. 이 열이 생성하는 부분가군은 $\{0_M\}$이므로 기저인 것은 $M = \{0_M\}$일 때이다.

(ii) $n = 1$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 $\sum_{k=1}^{1} r_k x_k = r_1 x_1$이므로, 일차독립인 것은 정확히 $r x = 0_M$이면 $r = 0$일 때, 곧 $\operatorname{Ann}_R(x) = \{0\}$일 때이다. 생성한 부분가군과 유한생성 가군의 (2)의 (ii)에 의해 길이 $1$인 열 $x$가 생성하는 부분가군은 $Rx$이므로 뒷 문장이 나온다. $R$-가군 $R$에서 $r1 = r$이므로 $R = R1$이고 $\operatorname{Ann}_R(1) = \{0\}$이다.

(iii) $x_k = 0_M$이면 $\lambda(e_k) = x_k = 0_M$이고 $e_k$의 $k$번째 성분 $1$은 $0$이 아니다($R$에서 $0 \ne 1$이다). $j \ne k$이고 $x_j = x_k$이면 $\lambda(e_j - e_k) = x_j - x_k = 0_M$이고 $e_j - e_k$의 $j$번째 성분은 $1 - 0 = 1 \ne 0$이다. 어느 경우든 핵에 영이 아닌 원소가 있으므로 (1)에 의해 일차종속이다.

**5의 증명.** $n \ge 1$이면 표준기저의 일차결합 사상은 $x$를 $\sum_k x_k e_k$로 보내고, [[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (iv)에 의해 이것은 $x$이다. 항등함수는 동형사상이므로 (1)에 의해 기저이고, 좌표 동형사상이 항등함수이므로 $[x] = x$이다. $R^0$은 영가군이므로 (4)의 (i)에 의해 길이 $0$인 열이 기저이다.

**6의 증명.** (i) $\sum_k r_k x_k = 0_M$이면 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $\sum_k r_k \varphi(x_k) = \varphi(\sum_k r_k x_k) = \varphi(0_M) = 0_{M'}$이므로 모든 $r_k = 0$이다.

(ii) $\sum_k r_k \varphi(x_k) = 0_{M'}$이면 $\varphi(\sum_k r_k x_k) = 0_{M'} = \varphi(0_M)$이고 $\varphi$가 단사이므로 $\sum_k r_k x_k = 0_M$, 따라서 모든 $r_k = 0$이다.

(iii) [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 $\varphi(x_1), \dots, \varphi(x_n)$은 $\operatorname{Ran} \varphi$를 생성하고, $\varphi$가 전사이므로 $\operatorname{Ran} \varphi = M'$이다.

(iv) $x$가 기저이면 (ii), (iii)에 의해 $\varphi(x)$는 일차독립이고 $M'$을 생성한다. 거꾸로 $\varphi(x)$가 기저이면 가군 준동형의 (4)의 (i)의 동형사상 $\varphi^{-1}$에 같은 논법을 쓰면 $\varphi^{-1}(\varphi(x_k)) = x_k$로 이루어진 열이 기저이다.

(v) 가군 준동형의 예의 (3)에 의해 $\psi$는 $\psi(e_1), \dots, \psi(e_n)$의 일차결합 사상과 같으므로 (1)에 의해 이 열은 기저이다. 뒷 문장의 한 방향은 (1)이다. 거꾸로 $R^n \cong M$이면 동형사상 $\psi : R^n \to M$이 있고, $n \ge 1$이면 앞 문장에 의해 기저가 있다. $n = 0$이면 $M$은 원소가 하나인 $R^0$과 전단사로 이어지므로 영가군이고, (4)의 (i)에 의해 길이 $0$인 열이 기저이다.

**7의 증명.** [[submodule|부분가군]]의 (2)에 의해 $R$-가군 $N$의 영원은 $0_M$이고 $N$의 원소의 합 $\sum_k r_k x_k$는 $M$에서 계산한 것과 같으므로, 두 가군에서 일차독립의 조건은 같은 조건이다. 생성한 부분가군과 유한생성 가군의 (4)의 (iii)에 의해 $N$에서 만든 $\operatorname{span}_R$은 $M$에서 만든 것과 같으므로, 이 열이 $N$을 생성하는 것은 $\operatorname{span}_R(x_1, \dots, x_n) = N$일 때이다.

**8의 증명.** $t \in R^{m+m'}$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)와 (5)에 의해
$$
\begin{aligned}
\sum_{i=1}^{m+m'} t_i c_i &= \sum_{i=1}^{m} t_i y_i + \sum_{j=1}^{m'} t_{m+j} y'_j
\end{aligned}
$$
이다. 오른쪽의 두 합을 $u$, $u'$이라 하면 [[submodule|부분가군]]의 (3)에 의해 $u \in N$, $u' \in N'$이다.

(i) 왼쪽이 $0_M$이면 $u = -u' \in N \cap N' = \{0_M\}$이므로 $u = 0_M$이고 $u' = 0_M$이다. 두 열이 일차독립이므로 모든 $t_i$($i \le m$)와 모든 $t_{m+j}$가 $0$이다.

(ii) [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $N \cap N' = \{0_M\}$이고 $N + N' = M$이다. (i)에 의해 $c$는 일차독립이다. 생성한 부분가군과 유한생성 가군의 (3)의 (ii)에 의해 $\operatorname{span}_R(c) = \operatorname{span}_R(y) + \operatorname{span}_R(y') = N + N' = M$이다.

(iii) $P = \operatorname{span}_R(y)$, $P' = \operatorname{span}_R(y')$라 하자. 같은 (3)의 (ii)에 의해 $P + P' = \operatorname{span}_R(c) = M$이다. $z \in P \cap P'$이면 $z = \sum_i r_i y_i = \sum_j r'_j y'_j$이고, $t_i = r_i$($i \le m$), $t_{m+j} = -r'_j$인 $t$에 대하여 위 식의 왼쪽은 $z - z = 0_M$이다. $c$가 일차독립이므로 모든 $r_i = 0$이고 $z = 0_M$이다. 따라서 내부 직합의 (3)에 의해 $M$은 $P$, $P'$의 내부 직합이다. $\sum_i r_i y_i = 0_M$이면 $t_i = r_i$, $t_{m+j} = 0$인 $t$로 위 식의 왼쪽이 $0_M$이므로 모든 $r_i = 0$이다. 곧 $y$는 일차독립이고, (7)에 의해 $P$의 기저이다. $y'$도 같다.

(iv) 먼저 자리를 본다. $p = 0$이면 $s_0 = 0$이라 $\{1, \dots, s_p\}$는 공집합이다. $p \ge 1$이면 [[concatenating-bases|이어 붙인 기저]]의 (2)의 (i), (ii)를 이 수들에 쓸 수 있다. 그 (ii)에 의해 모든 $i \in \{1, \dots, s_p\}$는 어떤 $(k, j) \in \Lambda$로 $i = s_{k-1} + j$라 쓰인다. $(k, j), (k', j') \in \Lambda$이고 $s_{k-1} + j = s_{k'-1} + j'$이라 하자. $k < k'$이면 그 (i)에 의해 $s_{k-1} + j \le s_{k-1} + d_k = s_k \le s_{k'-1} < s_{k'-1} + j'$이 되어 어긋나고, $k' < k$이어도 같다. 따라서 $k = k'$이고 $j = j'$이다. 그러므로 각 $i$에서 $c_i = b_{k,j}$($i = s_{k-1} + j$)로 정한 열이 조건을 만족하는 하나뿐인 열이다. $p \ge 1$이면 $b$를 $k \le p - 1$인 $(k, j)$로 제한한 것에 대하여 이어 붙인 길이 $s_{p-1}$인 열 $c'$과 $\mathcal{B}_p$를 이어 붙인 열은 길이가 $s_{p-1} + d_p = s_p$이고, $k \le p - 1$이면 $s_{k-1} + j \le s_k \le s_{p-1}$이므로 그 자리의 항이 $c'_{s_{k-1}+j} = b_{k,j}$이며, $k = p$이면 $s_{p-1} + j$번째 항이 $b_{p,j}$이다. 위의 하나뿐임에 의해 이 열은 $c$이다.

기저인 것은 $p$에 대한 [[mathematical-induction|수학적 귀납법]]으로, "$p$개의 부분가군에 대하여 모든 $R$-가군 $M$과 모든 $d$, $b$에서 위 진술이 성립한다"를 보인다. $p = 0$이면 내부 직합의 (4)에 의해 $M$은 영가군이고 $c$는 빈 열이므로 (4)의 (i)에 의해 기저이다. $p \ge 1$이고 $p - 1$에서 성립한다고 하자. $W = N_1 + \cdots + N_{p-1}$이라 하면 내부 직합의 (7)에 의해 $M$은 $W$, $N_p$의 내부 직합이고 $R$-가군 $W$는 $N_1, \dots, N_{p-1}$의 내부 직합이다. $k \le p - 1$이면 $N_k \subseteq W$이므로 $b$의 제한은 $W$로 가는 함수이고, 귀납 가정에 의해 $c'$은 $R$-가군 $W$의 기저, 곧 (7)에 의해 일차독립이고 $W$를 생성하는 열이다. $\mathcal{B}_p$는 $N_p$의 기저이므로 (ii)에 의해 $c'$과 $\mathcal{B}_p$를 이어 붙인 열 $c$는 $M$의 기저이다.

마지막 문장도 $p$에 대한 귀납으로, "$p$개의 부분가군에 대하여 모든 $R$-가군 $M$에서 성립한다"를 보인다. $p = 0$이면 $M$은 영가군이고 길이가 빈 합 $0$인 기저가 있다. $p \ge 1$이고 $p - 1$에서 성립한다고 하자. 위의 $W$에 대하여 각 $N_k$($k \le p - 1$)는 $W$의 부분가군이고 길이 $d_k$인 기저를 가지므로, 귀납 가정에 의해 $W$에 길이 $d_1 + \cdots + d_{p-1}$인 기저 $y$가 있다. $N_p$에 길이 $d_p$인 기저 $y'$이 있으므로 (ii)에 의해 $y$와 $y'$을 이어 붙인 열은 $M$의 기저이고, 그 길이는 [[finite-sums-in-a-ring|환의 유한 합]]의 (2)에 의해 $d_1 + \cdots + d_p$이다.

**9의 증명.** [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 두 쪽의 영원과 합 $\sum_k r_k x_k$는 같다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 일차독립의 정의는 길이 $n$인 스칼라의 열에 대한 같은 조건이므로 두 일차독립은 같다. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (ii)에 의해 $\operatorname{span}_R$과 $\operatorname{span}_F$은 같은 집합이므로 생성한다는 것도 같고, 따라서 기저도 같다([[basis-over-a-field|체 위의 기저와 좌표]]의 정의). [[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (v)에 의해 $R^n$은 $F^n$과 같은 집합과 연산이고, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 좌표 동형사상은 각 $x$에서 값이 $\sum_k x_k b_k$인 같은 식의 함수이므로 $C_{\mathcal{B}}$와 같고, 좌표벡터는 그 역함수의 값이므로 같다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$의 기저 $(2, 1)$, $(1, 1)$]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $b_1 = (2, 1)$, $b_2 = (1, 1)$이라 하자. $r_1 b_1 + r_2 b_2 = (2r_1 + r_2, r_1 + r_2) = (a, c)$를 풀면 $r_1 = a - c$, $r_2 = 2c - a$로 정수 해가 꼭 하나 있다. (2)에 의해 $\mathcal{B} = b_1, b_2$는 $\mathbb{Z}^2$의 기저이고, 예컨대 $[(5, 3)]_{\mathcal{B}} = (2, 1)$이다. 확인하면 $2(2, 1) + 1(1, 1) = (5, 3)$이다.
:::

:::example[생성하지만 기저를 품지 않는 $\mathbb{Z}$의 열 $2$, $3$]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 열 $2, 3$은 $1 = (-1) \cdot 2 + 1 \cdot 3$이므로 $\mathbb{Z}$를 생성한다. 그러나 $3 \cdot 2 + (-2) \cdot 3 = 0$이므로 일차종속이다. 이 열의 부분열 가운데 하나만 남긴 $2$ 또는 $3$은 일차독립이지만($\operatorname{Ann}_{\mathbb{Z}}(2) = \{0\}$) 생성하는 부분가군이 $2\mathbb{Z}$, $3\mathbb{Z}$로 $\mathbb{Z}$가 아니다. 체 위에서는 생성하는 열에서 기저인 부분열을 늘 고를 수 있지만([[basis-over-a-field|체 위의 기저와 좌표]]의 (6)) 가군에서는 그렇지 않다.
:::

:::counterexample[영이 아닌 원소 하나가 일차종속인 예]
$\mathbb{Z}$-가군 $\mathbb{Z}_6$에서 $[1] \ne [0]$이지만 $6[1] = [0]$이고 $6 \ne 0$이므로 길이 $1$인 열 $[1]$은 일차종속이다. (4)의 (ii)로 보면 $\operatorname{Ann}_{\mathbb{Z}}([1]) = 6\mathbb{Z} \ne \{0\}$이다. 같은 까닭으로 $\mathbb{Z}_6$의 원소의 열은 길이가 $1$ 이상이면 모두 일차종속이므로, $\mathbb{Z}_6$이 영가군이 아닌 것과 (4)의 (i)에 의해 $\mathbb{Z}_6$에는 기저가 없다.
:::

## 역사와 맥락

출처는 일차독립과 기저를 부분집합에 대해 정의합니다. 이 사이트는 체 위의 선형대수에서처럼 유한한 길이의 열로 정의합니다. 열로 정하면 같은 원소를 두 번 쓴 것을 일차종속으로 셀 수 있고, 기저의 순서가 정해져 좌표를 $R^n$의 원소로 적을 수 있습니다. 무한한 기저는 다루지 않습니다.

## 확인 질문

:::check[$\mathbb{Z}^2$에서 열 $(1, 0)$, $(0, 2)$는 기저인가?]
아니다. 일차독립이다($r_1(1, 0) + r_2(0, 2) = (r_1, 2r_2) = 0$이면 $r_1 = r_2 = 0$). 그러나 생성하는 부분가군은 둘째 성분이 짝수인 원소 전체이므로 $(0, 1)$을 생성하지 않는다. 체 $\mathbb{Q}$ 위의 $\mathbb{Q}^2$에서는 같은 열이 기저이다.
:::

:::check[$R$-가군 $R$에서 가역원 $u$로 된 길이 $1$인 열은 기저인가?]
그렇다. $ru = 0$이면 $r = ruu^{-1} = 0$이므로 $\operatorname{Ann}_R(u) = \{0\}$이고, 모든 $r \in R$가 $r = (ru^{-1})u$이므로 $R = Ru$이다. (4)의 (ii)에 의해 기저이다.
:::
