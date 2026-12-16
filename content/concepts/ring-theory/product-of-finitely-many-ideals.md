---
title: 아이디얼의 유한 곱과 거듭제곱
title_en: Finite Products and Powers of Ideals
aliases: [아이디얼의 거듭제곱, 여러 아이디얼의 곱, 아이디얼의 빈 곱, product of finitely many ideals, power of an ideal]
kind: definition
field: ring-theory
msc: ["13A15"]
level: undergrad
summary: 단위원을 갖는 가환환의 아이디얼의 길이 n ≥ 0 인 열의 곱을 재귀 정리로 정의하고(빈 곱은 환 전체), 아이디얼의 거듭제곱을 모든 항이 같은 열의 곱으로 정한다. 두 아이디얼의 곱과의 일치, 끝항 떼기, 원소의 곱으로 생성된다는 것, 이어 붙이기, 순서에 상관없음, 포함 관계, 주 아이디얼의 곱, 지수법칙, 소 아이디얼과 정역에서의 성질을 보인다.
requires: [set, subset, function, power-set, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, finite-set, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, finite-product, integers-modulo-n, ring, ring-basic-properties, ring-examples, integral-domain, polynomial-ring, finite-products-in-a-commutative-ring, ideal, maximal-and-prime-ideals, ideal-generated-by-finitely-many-elements, product-of-ideals, rearranging-finite-products-in-a-commutative-ring]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Definition 3.1.6 바로 앞 문단(p.43), Lemma 3.1.10 과 그 증명(p.44–45), Theorem 3.1.11 과 그 증명(p.46–47)"
    checked: original
    note: "p.43 의 문단은 두 아이디얼의 곱 IJ 를 원소의 곱 ab (a ∈ I, b ∈ J) 전체로 생성한 아이디얼로 정의한다. 여러 아이디얼의 곱은 정의 없이 쓴다. Lemma 3.1.10 은 영이 아닌 아이디얼이 소 아이디얼의 곱 p_1 · p_2 ⋯ p_n 을 포함한다고 진술하고, 증명은 'p_1 ⋯ p_r · q_1 ⋯ q_s ⊂ J_1J_2' 로 두 곱을 이어 붙여 포함 관계를 곱한다(이 항목의 (4)와 (6)의 (i)). Theorem 3.1.11 은 소 아이디얼의 곱으로 쓰는 표현이 'unique up to order' 라고 진술하고, 유일성의 증명은 'the product of the a_i is in p_1 ⋯ p_n, which is a subset of p_1, which contradicts that p_1 is a prime ideal' 로 원소의 곱이 아이디얼의 곱에 들고(이 항목의 (3)), 곱이 각 인수에 포함되며((6)의 (ii)), 소 아이디얼에 포함된 곱이 그 인수 하나를 포함한다는 것((9))을 쓴다. 이 항목의 재귀 정의와 (1)–(10)의 진술과 증명은 이 사이트가 쓴 것이고(위의 대목들은 그 가운데 몇을 두 아이디얼이나 특정한 곱에서 쓴다), 본보기는 다항식환과 체의 finite-products-in-a-commutative-ring 이다. 빈 곱을 환 전체로 정한 것은 이 사이트의 선택이다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Ideal arithmetic 절, alg-NT/dedekind.tex:90–97, :103–115, :118–121, :146–148, :155–159; Unique factorization works 절, Theorem [Prime factorization works] :318–326"
    checked: original
    note: "90–97행은 두 아이디얼의 곱을 a_1b_1 + ⋯ + a_nb_n (a_i ∈ 𝔞, b_i ∈ 𝔟) 전체로 정의하고, 103–112행의 명제는 생성원으로 하는 곱을 진술하고 증명은 'Pretty straightforward' 로 넘긴다(113–115행). 118–121행은 주 아이디얼에서 (3) · (5) = (15) 라고 적는다(이 항목의 (7)의 정수의 경우). 예시 '정수에서 세 아이디얼의 곱'은 같은 계산을 세 아이디얼에서 한 것이고, 그 예시의 12ℤ ⊆ 2ℤ 는 146–148행이 (15) ⊆ (3) 으로 (3) 이 (15) 를 나눈다고 적는 것과 같은 포함이다. 155–159행의 연습문제는 영이 아닌 진아이디얼 𝔭 가 소 아이디얼인 것이 '𝔭 가 𝔞𝔟 를 나누면 𝔞 나 𝔟 를 나눈다' 와 같다는 것을 묻는다(이 항목의 (9)의 두 아이디얼의 경우). 318–326행의 정리는 아이디얼을 거듭제곱의 곱 𝔭_1^{e_1}𝔭_2^{e_2} ⋯ 𝔭_g^{e_g} 로 쓰고 'unique up to the order' 라고 진술하며, 거듭제곱과 여러 아이디얼의 곱은 정의 없이 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 내용 보조정리 증명을 통독했다"
updated: 2026-12-16
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 아이디얼, 주 아이디얼 $aR$, $\{0\}$과 $R$가 아이디얼이라는 것은 [[ideal|아이디얼]]의 정의와 (3), (6)의 것이고, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이며, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. $R$의 **아이디얼의 열** $I_1, \dots, I_n$과 그 처음 몇 개, 아이디얼의 열의 교집합 $I_1 \cap \cdots \cap I_n$은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)와 그 (ii)의 것이고, 두 아이디얼의 열을 이어 붙인 열은 원소의 열과 같은 방식으로 정한다. $R$의 원소의 열, 그 곱 $x_1 \cdots x_n$, 빈 곱 $1$, 거듭제곱 $a^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다.

**곱.** $R$의 아이디얼 전체의 집합을 $X$라 하자($X$는 [[power-set|멱집합]] $\mathscr{P}(R)$의 부분집합이다). $n$이 $0$ 이상인 정수이고 $I_1, \dots, I_n$이 $R$의 아이디얼의 열일 때, 그 **곱**(product) $I_1 I_2 \cdots I_n$을 다음과 같이 정한다.

- $n = 0$이면 $I_1 \cdots I_n = R$이고, 이것을 아이디얼의 **빈 곱**이라 한다.
- $n \ge 1$이면, 자연수 $k$와 $J \in X$마다 $k + 1 \le n$일 때 $J I_{k+1}$을, $k + 1 > n$일 때 $J$를 값으로 하는 함수 $q : \mathbb{N} \times X \to X$를 생각한다. [[recursion-theorem|재귀 정리]]에 의해 $F(1) = I_1$이고 모든 자연수 $k$에서 $F(k + 1) = q(k, F(k))$인 함수 $F : \mathbb{N} \to X$가 정확히 하나 있고, $I_1 \cdots I_n = F(n)$으로 정한다.

항이 식인 열의 곱도 같은 꼴로 쓴다.

**거듭제곱.** $I$가 $R$의 아이디얼이고 $k$가 $0$ 이상인 정수이면, 모든 항이 $I$인 길이 $k$인 아이디얼의 열의 곱을 $I$의 **$k$제곱**(the $k$th power) $I^k$라 한다. 특히 $I^0 = R$이다.

다음이 성립한다. 아래에서 $m$, $n$, $j$, $k$는 $0$ 이상인 정수이고, $I$, $J$와 $I_1, \dots, I_n$의 항은 $R$의 아이디얼이다.

1. (짧은 열) $I_1 \cdots I_n$은 $R$의 아이디얼이다. 길이 $0$, $1$, $2$인 열의 곱은 차례로 $R$, $I_1$, 아이디얼의 곱의 $I_1 I_2$이다.
2. (끝항 떼기) 길이 $n + 1$인 아이디얼의 열에 대하여 $I_1 \cdots I_{n+1} = (I_1 \cdots I_n)\,I_{n+1}$이다. 오른쪽의 $I_1 \cdots I_n$은 처음 $n$개의 곱이고, 바깥의 곱은 두 아이디얼의 곱이다.
3. (원소의 곱으로 생성) $R$의 원소의 열 $x_1, \dots, x_n$이 모든 $k$에서 $x_k \in I_k$이면 $x_1 \cdots x_n \in I_1 \cdots I_n$이다. $R$의 아이디얼 $L$에 대하여, $I_1 \cdots I_n \subseteq L$인 것은 정확히 그런 열마다 $x_1 \cdots x_n \in L$일 때이다.
4. (이어 붙이기) 아이디얼의 열 $I_1, \dots, I_m$과 $J_1, \dots, J_n$을 이어 붙인 열 $K_1, \dots, K_{m+n}$($K_j = I_j$ ($j \le m$), $K_{m+j} = J_j$)에 대하여
   $$
   \begin{aligned}
   &(I_1 \cdots I_m)(J_1 \cdots J_n) \\
   &\quad = K_1 \cdots K_{m+n}
   \end{aligned}
   $$
   이다. 특히 세 아이디얼에 대하여 $(I_1 I_2) I_3 = I_1 I_2 I_3 = I_1 (I_2 I_3)$이다.
5. (순서에 상관없음) $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 [[injective-surjective-bijective|전단사]]이면, $j$번째 항이 $I_{\sigma(j)}$인 열의 곱 $I_{\sigma(1)} \cdots I_{\sigma(n)}$은 $I_1 \cdots I_n$과 같다.
6. (포함)
   - (i) 길이가 같은 두 아이디얼의 열이 모든 $k$에서 $I_k \subseteq J_k$이면 $I_1 \cdots I_n \subseteq J_1 \cdots J_n$이다.
   - (ii) $n \ge 1$이면 $I_1 \cdots I_n \subseteq I_1 \cap \cdots \cap I_n$이고, 따라서 모든 $k \in \{1, \dots, n\}$에서 $I_1 \cdots I_n \subseteq I_k$이다.
   - (iii) 어떤 $j \in \{1, \dots, n\}$에서 $I_j = \{0\}$이면 $I_1 \cdots I_n = \{0\}$이다.
7. (주 아이디얼의 곱) $R$의 원소의 열 $a_1, \dots, a_n$에 대하여, $k$번째 항이 $a_k R$인 아이디얼의 열의 곱은 $(a_1 \cdots a_n)R$이다. 곧 $(a_1R) \cdots (a_nR) = (a_1 \cdots a_n)R$이다. 특히 환 $\mathbb{Z}$에서 정수 $m_1, \dots, m_n$에 대하여 $(m_1\mathbb{Z}) \cdots (m_n\mathbb{Z}) = (m_1 \cdots m_n)\mathbb{Z}$이고, 오른쪽은 [[finite-product|유한 곱]]의 정수의 곱이다($n = 0$이면 $1$).
8. (거듭제곱)
   - (i) $I^0 = R$, $I^1 = I$이고 $I^{k+1} = I^k I$이다.
   - (ii) $I^{j+k} = I^j I^k$이다.
   - (iii) $(IJ)^k = I^k J^k$이다.
   - (iv) $a \in R$이면 $(aR)^k = a^k R$이다. 특히 $R = 1R$의 $k$제곱은 $R$이다.
   - (v) $I^{k+1} \subseteq I^k$이다.
9. (소 아이디얼) $P$가 $R$의 소 아이디얼이고 $n \ge 1$이며 $I_1 \cdots I_n \subseteq P$이면, 어떤 $j \in \{1, \dots, n\}$에서 $I_j \subseteq P$이다. 특히 $k \ge 1$이고 $I^k \subseteq P$이면 $I \subseteq P$이다.
10. (정역) $R$이 [[integral-domain|정역]]이고 모든 $k$에서 $I_k \ne \{0\}$이면 $I_1 \cdots I_n \ne \{0\}$이다. 특히 $I \ne \{0\}$이면 모든 $k$에서 $I^k \ne \{0\}$이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. Ideals, principal ideals $aR$, products $IJ$ of two ideals, prime ideals, finite sequences of ideals $I_1, \dots, I_n$ and their intersections, and finite products $x_1 \cdots x_n$ and powers $a^k$ of elements are as in the respective entries. $\mathbb{N}$ is the set of positive integers.

**Product.** Let $X$ be the set of all ideals of $R$. For an integer $n \ge 0$ and a sequence $I_1, \dots, I_n$ of ideals of $R$, define the **product** $I_1 I_2 \cdots I_n$ as follows. If $n = 0$, it is $R$ (the empty product of ideals). If $n \ge 1$, let $q : \mathbb{N} \times X \to X$ send $(k, J)$ to $J I_{k+1}$ when $k + 1 \le n$ and to $J$ when $k + 1 > n$; by the recursion theorem there is exactly one $F : \mathbb{N} \to X$ with $F(1) = I_1$ and $F(k + 1) = q(k, F(k))$, and we set $I_1 \cdots I_n = F(n)$.

**Powers.** For an ideal $I$ and an integer $k \ge 0$, the **$k$th power** $I^k$ is the product of the sequence of length $k$ all of whose terms are $I$. In particular $I^0 = R$.

Below $m$, $n$, $j$, $k$ are integers $\ge 0$ and $I$, $J$ and the terms of $I_1, \dots, I_n$ are ideals of $R$.

1. (Short sequences) $I_1 \cdots I_n$ is an ideal of $R$. The products of sequences of length $0$, $1$, $2$ are $R$, $I_1$ and the product $I_1 I_2$ of two ideals.
2. (Splitting off the last term) For a sequence of length $n + 1$, $I_1 \cdots I_{n+1} = (I_1 \cdots I_n) I_{n+1}$.
3. (Generated by products of elements) If $x_1, \dots, x_n$ is a sequence of elements with $x_k \in I_k$ for all $k$, then $x_1 \cdots x_n \in I_1 \cdots I_n$. For an ideal $L$ of $R$, $I_1 \cdots I_n \subseteq L$ exactly when $x_1 \cdots x_n \in L$ for every such sequence.
4. (Concatenation) If $K_1, \dots, K_{m+n}$ is the concatenation of $I_1, \dots, I_m$ and $J_1, \dots, J_n$, then
   $$
   \begin{aligned}
   &(I_1 \cdots I_m)(J_1 \cdots J_n) \\
   &\quad = K_1 \cdots K_{m+n}.
   \end{aligned}
   $$
   In particular $(I_1 I_2) I_3 = I_1 I_2 I_3 = I_1 (I_2 I_3)$.
5. (Order does not matter) If $\sigma$ is a bijection of $\{1, \dots, n\}$, then $I_{\sigma(1)} \cdots I_{\sigma(n)} = I_1 \cdots I_n$.
6. (Inclusions)
   - (i) If $I_k \subseteq J_k$ for all $k$, then $I_1 \cdots I_n \subseteq J_1 \cdots J_n$.
   - (ii) If $n \ge 1$, then $I_1 \cdots I_n \subseteq I_1 \cap \cdots \cap I_n$, hence $I_1 \cdots I_n \subseteq I_k$ for every $k$.
   - (iii) If $I_j = \{0\}$ for some $j$, then $I_1 \cdots I_n = \{0\}$.
7. (Products of principal ideals) $(a_1R) \cdots (a_nR) = (a_1 \cdots a_n)R$. In particular, in $\mathbb{Z}$, $(m_1\mathbb{Z}) \cdots (m_n\mathbb{Z}) = (m_1 \cdots m_n)\mathbb{Z}$.
8. (Powers)
   - (i) $I^0 = R$, $I^1 = I$ and $I^{k+1} = I^k I$.
   - (ii) $I^{j+k} = I^j I^k$.
   - (iii) $(IJ)^k = I^k J^k$.
   - (iv) $(aR)^k = a^k R$ for $a \in R$; in particular the $k$th power of $R = 1R$ is $R$.
   - (v) $I^{k+1} \subseteq I^k$.
9. (Prime ideals) If $P$ is a prime ideal, $n \ge 1$ and $I_1 \cdots I_n \subseteq P$, then $I_j \subseteq P$ for some $j$. In particular, if $k \ge 1$ and $I^k \subseteq P$, then $I \subseteq P$.
10. (Integral domains) If $R$ is an integral domain and $I_k \ne \{0\}$ for all $k$, then $I_1 \cdots I_n \ne \{0\}$. In particular $I \ne \{0\}$ implies $I^k \ne \{0\}$ for all $k$.
:::

## 직관

두 아이디얼의 곱은 이미 있으므로, 여러 아이디얼의 곱은 왼쪽부터 하나씩 곱해 나가면 됩니다. 원소의 유한 곱을 정할 때와 똑같이 재귀 정리로 그 과정을 함수 하나로 묶은 것이 위의 정의입니다. 아무것도 곱하지 않은 빈 곱은 곱해도 아무것도 바꾸지 않는 아이디얼이어야 하는데, 아이디얼의 곱의 (4)의 (iv)에서 $IR = I$이므로 그것은 환 전체 $R$입니다.

이렇게 정한 곱을 다루는 가장 편한 손잡이는 (3)입니다. 곱 $I_1 \cdots I_n$은 각 $I_k$에서 원소 $x_k$를 하나씩 가져와 곱한 $x_1 \cdots x_n$들을 모두 품는 가장 작은 아이디얼입니다. 그래서 "곱이 어떤 아이디얼 $L$에 들어가는가"는 원소의 곱 하나하나가 $L$에 드는지만 보면 되고, 원소의 곱은 순서를 바꾸어도 같으므로 아이디얼의 곱도 순서를 바꾸어도 같습니다((5)).

## 증명

:::idea
(1), (2)는 재귀 정의에서 바로 나온다. (3)은 $n$에 대한 귀납법이고, 귀납 단계에서 $z$를 하나 고정하고 "$z$를 곱하면 $L$에 드는 원소 전체"가 아이디얼임을 쓴다. (4), (7), (8)은 두 아이디얼의 곱의 계산 법칙과 귀납법, (5), (6)의 (i), (ii)는 (3)과 원소의 곱의 재배열에서 나온다. (9), (10)은 (2)와 두 아이디얼의 경우로 하는 귀납법이다.
:::

:::hint
(3)의 귀납 단계에서 $(I_1 \cdots I_n) I_{n+1} \subseteq L$을 보이려면 아이디얼의 곱의 (1)에 의해 $y \in I_1 \cdots I_n$과 $z \in I_{n+1}$마다 $yz \in L$임을 보이면 된다. $z$를 고정하고 $\{y \in R : yz \in L\}$에 귀납 가정을 쓴다.
:::

:::proof
**쓰는 사실.** 귀납법은 [[mathematical-induction|수학적 귀납법]](시작점이 정수인 꼴)이다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)을 쓰고, 정수끼리의 계산과 합이 정수라는 것은 그 진술과 [[even-and-odd]]에서 받아들인 사실이다. "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n)이고, "두 곱의 (n)"은 [[product-of-ideals|아이디얼의 곱]]의 (n)이다. 환의 계산은 [[ring|환]]의 곱셈의 결합법칙·교환법칙과 분배법칙을 쓴다.

**정의에 대하여.** 두 곱의 (1)에 의해 $J I_{k+1}$은 아이디얼, 곧 $X$의 원소이다. 각 $(k, J)$에서 $k + 1 \le n$과 $k + 1 > n$ 가운데 정확히 하나가 성립하므로((Z5)) $q$의 값은 하나로 정해지고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $q$는 함수 $\mathbb{N} \times X \to X$이다.

**2의 증명.** $n = 0$이면 길이 $1$인 열의 곱은 $F(1) = I_1$이고, 두 곱의 (4)의 (i), (iv)에 의해 $R I_1 = I_1 R = I_1$이다. $n \ge 1$이라 하고 길이 $n + 1$인 열의 함수를 $F$, 그 처음 $n$개의 열의 함수를 $F'$라 하자. $k + 1 \le n$이면 두 열의 $q$의 값은 둘 다 $J I_{k+1}$이다. $1 \le k \le n$에서 $F(k) = F'(k)$임을 $k$에 대한 귀납법으로 보인다. $k = 1$이면 둘 다 $I_1$이고, $k + 1 \le n$이고 $F(k) = F'(k)$이면 $F(k + 1) = F(k) I_{k+1} = F'(k) I_{k+1} = F'(k + 1)$이다. 따라서 $F(n) = F'(n)$이고, $n + 1 \le n + 1$이므로 $I_1 \cdots I_{n+1} = F(n + 1) = F(n) I_{n+1} = (I_1 \cdots I_n) I_{n+1}$이다.

**1의 증명.** $n = 0$이면 곱은 $R$이고 [[ideal|아이디얼]]의 (3)에 의해 아이디얼이다. $n \ge 1$이면 곱은 $F(n) \in X$이므로 아이디얼이다. 길이 $1$인 열의 곱은 $F(1) = I_1$이고, (2)에 의해 길이 $2$인 열의 곱은 $I_1 I_2$이다.

**3의 증명.** $n$에 대한 귀납법(시작점 $0$)으로 두 주장을 함께 보인다. 둘째 주장의 "$\subseteq L$이면 원소의 곱이 $L$에 든다"는 첫째 주장에서 바로 나오므로, 첫째 주장과 "모든 원소의 곱이 $L$에 들면 $I_1 \cdots I_n \subseteq L$"을 보이면 된다.

*$n = 0$.* 원소의 빈 곱은 $1$이고 $1 \in R$이다. 모든 원소의 곱이 $L$에 들면 $1 \in L$이므로, 아이디얼의 (4)에 의해 $L = R$이고 $R \subseteq L$이다.

*귀납 단계.* 길이 $n$인 열에서 두 주장이 성립한다고 하고 길이 $n + 1$인 아이디얼의 열 $I_1, \dots, I_{n+1}$을 잡는다. $Q = I_1 \cdots I_n$(처음 $n$개의 곱)이라 하면 (2)에 의해 $I_1 \cdots I_{n+1} = Q I_{n+1}$이다.

$x_k \in I_k$($1 \le k \le n + 1$)이면 곱의 (2)에 의해 $x_1 \cdots x_{n+1} = (x_1 \cdots x_n) x_{n+1}$이고, 귀납 가정에 의해 $x_1 \cdots x_n \in Q$이다. 두 곱의 (1)에 의해 $(x_1 \cdots x_n) x_{n+1} \in Q I_{n+1}$이다.

이제 그런 열마다 $x_1 \cdots x_{n+1} \in L$이라 하자. 두 곱의 (1)에 의해 $y \in Q$와 $z \in I_{n+1}$마다 $yz \in L$임을 보이면 $Q I_{n+1} \subseteq L$이다. $z \in I_{n+1}$을 고정하고 $L_z = \{y \in R : yz \in L\}$이라 하자. $L_z$는 $R$의 아이디얼이다. 실제로 $0 \cdot z = 0 \in L$이므로([[ring-basic-properties|환의 기본 성질]]의 (1)) $0 \in L_z$이고, $y, y' \in L_z$, $r \in R$이면 분배법칙에 의해 $(y - y')z = yz - y'z \in L$이고, 결합법칙과 교환법칙에 의해 $(ry)z = r(yz) \in L$, $(yr)z = r(yz) \in L$이므로 아이디얼의 (1)의 판정법을 만족한다. $x_k \in I_k$($1 \le k \le n$)인 열에 $x_{n+1} = z$를 덧붙인 길이 $n + 1$인 열은 가정을 만족하므로 곱의 (2)에 의해 $(x_1 \cdots x_n) z = x_1 \cdots x_n z \in L$, 곧 $x_1 \cdots x_n \in L_z$이다. 귀납 가정을 $L_z$에 쓰면 $Q \subseteq L_z$이다. 따라서 $y \in Q$이면 $yz \in L$이다.

**4의 증명.** 첫째 열을 고정하고 $n$에 대한 귀납법(시작점 $0$)을 쓴다. $n = 0$이면 이어 붙인 열은 $I_1, \dots, I_m$ 자신이고, 왼쪽은 두 곱의 (4)의 (iv)에 의해 $(I_1 \cdots I_m) R = I_1 \cdots I_m$이다. $n$에서 성립하고 $J$가 길이 $n + 1$인 열이면, 이어 붙인 열 $K$의 처음 $m + n$개는 $I$와 $J$의 처음 $n$개를 이어 붙인 열이고 $K_{m+n+1} = J_{n+1}$이다. (2), 귀납 가정, 두 곱의 (4)의 (iii), 다시 (2)에 의해
$$
\begin{aligned}
&K_1 \cdots K_{m+n+1} \\
&\quad = \bigl((I_1 \cdots I_m)(J_1 \cdots J_n)\bigr) J_{n+1} \\
&\quad = (I_1 \cdots I_m)\bigl((J_1 \cdots J_n) J_{n+1}\bigr) \\
&\quad = (I_1 \cdots I_m)(J_1 \cdots J_{n+1})
\end{aligned}
$$
이다. 세 아이디얼의 경우는 $m = 2$, $n = 1$과 $m = 1$, $n = 2$에 쓰고 (1)을 쓴 것이다.

**5의 증명.** $A = I_1 \cdots I_n$, $B = I_{\sigma(1)} \cdots I_{\sigma(n)}$이라 하자. 먼저 $A \subseteq B$이다. (3)에 의해, $x_k \in I_k$인 원소의 열마다 $x_1 \cdots x_n \in B$임을 보이면 된다. $y_j = x_{\sigma(j)}$로 둔 열은 $y_j \in I_{\sigma(j)}$이므로 (3)에 의해 $y_1 \cdots y_n \in B$이고, [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 (2)에 의해 $y_1 \cdots y_n = x_{\sigma(1)} \cdots x_{\sigma(n)} = x_1 \cdots x_n$이다.

거꾸로 $B \subseteq A$이다. $\sigma$가 전단사이므로 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역관계 $\sigma^{-1}$은 $\{1, \dots, n\}$에서 $\{1, \dots, n\}$으로의 함수이고, 그 역관계는 $\sigma$ 자신이므로([[inverse-function|역관계와 역함수]]의 정의) 같은 항목에 의해 $\sigma^{-1}$도 전단사이다. $J_j = I_{\sigma(j)}$로 둔 열에 앞 문단을 $\sigma^{-1}$과 함께 쓰면 $J_1 \cdots J_n \subseteq J_{\sigma^{-1}(1)} \cdots J_{\sigma^{-1}(n)}$이다. $J_{\sigma^{-1}(i)} = I_{\sigma(\sigma^{-1}(i))} = I_i$이므로 오른쪽은 $A$이고 왼쪽은 $B$이다.

**6의 증명.** (i) $x_k \in I_k$이면 $x_k \in J_k$이므로 (3)에 의해 $x_1 \cdots x_n \in J_1 \cdots J_n$이다. 따라서 (3)에 의해 $I_1 \cdots I_n \subseteq J_1 \cdots J_n$이다.

(ii) [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 (ii)에 의해 $I_1 \cap \cdots \cap I_n$은 아이디얼이므로, (3)에 의해 $x_k \in I_k$인 열마다 $x_1 \cdots x_n \in I_k$($1 \le k \le n$)임을 보이면 된다. [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 (3)에 의해 $x_k \mid x_1 \cdots x_n$, 곧 $x_1 \cdots x_n = x_k c$인 $c \in R$가 있고([[polynomial-ring|다항식환]]의 (6)), 아이디얼의 흡수 조건에 의해 $x_k c \in I_k$이다. 마지막 주장은 교집합이 각 $I_k$에 포함된다는 것(같은 (4)의 (ii))이다.

(iii) $j \in \{1, \dots, n\}$이 있으므로 $n \ge 1$이고, (ii)에 의해 $I_1 \cdots I_n \subseteq I_j = \{0\}$이다. (1)에 의해 곱은 아이디얼이므로 $0$을 품고, 따라서 $\{0\}$이다.

**7의 증명.** $n$에 대한 귀납법(시작점 $0$). $n = 0$이면 왼쪽은 $R$이고 오른쪽은 $1R$이다. $r \in R$이면 $r = 1 \cdot r \in 1R$이므로 $1R = R$이다. $n$에서 성립하면 (2), 귀납 가정, 두 곱의 (3), 곱의 (2)에 의해
$$
\begin{aligned}
&(a_1R) \cdots (a_{n+1}R) \\
&\quad = \bigl((a_1 \cdots a_n)R\bigr)(a_{n+1}R) \\
&\quad = (a_1 \cdots a_{n+1})R
\end{aligned}
$$
이다. 환 $\mathbb{Z}$에서 주 아이디얼 $m\mathbb{Z}$는 $m$의 배수 전체이고, 곱의 (10)의 (i)에 의해 $n \ge 1$이면 환 $\mathbb{Z}$의 곱 $m_1 \cdots m_n$은 유한 곱의 정수의 곱이며, $n = 0$이면 빈 곱 $1$이다.

**8의 증명.** (i) $I^0 = R$은 정의이고 $I^1 = I$는 (1)이다. 모든 항이 $I$인 길이 $k + 1$인 열의 처음 $k$개도 모든 항이 $I$이므로 (2)에 의해 $I^{k+1} = I^k I$이다.

(ii) 모든 항이 $I$인 길이 $j$, $k$인 두 열을 이어 붙이면 모든 항이 $I$인 길이 $j + k$인 열이므로 (4)에 의해 성립한다.

(iii) $k$에 대한 귀납법. $k = 0$이면 양쪽이 $R$과 $RR = R$(두 곱의 (4)의 (iv))이다. $k$에서 성립하면 (i), 귀납 가정, 두 곱의 (4)의 (i), (iii)에 의해 $(IJ)^{k+1} = (IJ)^k (IJ) = (I^k J^k)(IJ) = (I^k I)(J^k J) = I^{k+1} J^{k+1}$이다.

(iv) 모든 항이 $aR$인 길이 $k$인 열에 (7)을 쓰면 $(aR)^k = (a \cdots a)R = a^k R$이다. $a = 1$이면 곱의 (6)의 (v)에 의해 $1^k = 1$이고, (7)의 증명에서처럼 $1R = R$이다.

(v) (i)과 두 곱의 (1)에 의해 $I^{k+1} = I^k I \subseteq I^k \cap I \subseteq I^k$이다.

**9의 증명.** $n$에 대한 귀납법(시작점 $1$). $n = 1$이면 (1)에 의해 곱은 $I_1$이므로 $j = 1$이다. $n$에서 성립하고 길이 $n + 1$인 열의 곱이 $P$에 포함된다고 하자. (2)에 의해 $(I_1 \cdots I_n) I_{n+1} \subseteq P$이고, 두 곱의 (5)에 의해 $I_1 \cdots I_n \subseteq P$이거나 $I_{n+1} \subseteq P$이다. 앞의 경우 귀납 가정에 의해 어떤 $j \le n$에서 $I_j \subseteq P$이고, 뒤의 경우 $j = n + 1$이다. 거듭제곱은 모든 항이 $I$인 열에 쓴 것이다.

**10의 증명.** $n$에 대한 귀납법(시작점 $0$). $n = 0$이면 곱은 $R$이고, [[integral-domain|정역]]의 정의에 의해 영환 $\{0\}$은 정역이 아니므로 $R \ne \{0\}$이다. $n$에서 성립한다고 하고 $Q = I_1 \cdots I_n$이라 하자. 귀납 가정에 의해 $Q$에 $0$이 아닌 원소 $y$가 있고, $I_{n+1} \ne \{0\}$이고 아이디얼은 $0$을 품으므로 $I_{n+1}$에 $0$이 아닌 원소 $z$가 있다. 정역의 정의에 의해 $yz \ne 0$이고, 두 곱의 (1)과 (2)에 의해 $yz \in Q I_{n+1} = I_1 \cdots I_{n+1}$이다. 거듭제곱은 모든 항이 $I$인 열에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[정수에서 세 아이디얼의 곱]
환 $\mathbb{Z}$에서 (7)에 의해
$$
(2\mathbb{Z})(3\mathbb{Z})(2\mathbb{Z}) = 12\mathbb{Z}
$$
입니다. (5)에 의해 순서를 바꾼 $(2\mathbb{Z})^2 (3\mathbb{Z})$도 $4\mathbb{Z} \cdot 3\mathbb{Z} = 12\mathbb{Z}$로 같습니다. (6)의 (ii)에 의해 $12\mathbb{Z}$는 $2\mathbb{Z}$에도 $3\mathbb{Z}$에도 포함되고, 실제로 $12$는 $2$의 배수이자 $3$의 배수입니다. 이 포함은 등호가 아닙니다. $2$는 $12$의 배수가 아니기 때문입니다.
:::

:::counterexample[소 아이디얼이 아닌 4ℤ]
(9)에서 $P$가 소 아이디얼이라는 가정을 뺄 수 없습니다. 환 $\mathbb{Z}$에서 $L = 4\mathbb{Z}$, $I = 2\mathbb{Z}$이면 (8)의 (iv)에 의해 $I^2 = 4\mathbb{Z} \subseteq L$이지만 $2 \notin 4\mathbb{Z}$이므로 $I \not\subseteq L$입니다. $4\mathbb{Z}$는 $2 \cdot 2 \in 4\mathbb{Z}$이면서 $2 \notin 4\mathbb{Z}$이므로 소 아이디얼이 아닙니다.
:::

:::counterexample[정역이 아닌 ℤ_6 에서 두 아이디얼의 곱]
(10)에서 정역이라는 가정을 뺄 수 없습니다. 환 $\mathbb{Z}_6$에서 $[2]\mathbb{Z}_6$과 $[3]\mathbb{Z}_6$은 각각 $[2]$, $[3]$을 품으므로 $\{[0]\}$이 아니지만, (7)에 의해 그 곱은 $([2][3])\mathbb{Z}_6 = [6]\mathbb{Z}_6 = [0]\mathbb{Z}_6 = \{[0]\}$입니다.
:::

## 확인 질문

:::check[$I^2 \subseteq I$는 언제나 성립하는가?]
그렇습니다. (8)의 (v)를 $k = 1$에 쓰면 $I^2 \subseteq I^1 = I$입니다. $I = R$이면 (8)의 (iv)에 의해 $I^2 = R$이어서 등호입니다.
:::

:::check[아이디얼의 빈 곱은 왜 $\{0\}$이 아니라 $R$인가?]
(2)가 $n = 0$에서도 성립하려면 길이 $1$인 열의 곱 $I_1$이 (빈 곱)$\cdot I_1$이어야 합니다. 두 아이디얼의 곱의 (4)의 (iv)에 의해 $R I_1 = I_1$이지만 $\{0\} I_1 = \{0\}$이므로, 빈 곱이 $\{0\}$이면 $I_1 \ne \{0\}$일 때 맞지 않습니다.
:::
