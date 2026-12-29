---
title: 행렬의 단사·전사와 소행렬식 아이디얼
title_en: Injective and Surjective Matrices and Ideals of Minors
aliases: [매코이 정리, 매코이의 정리, 단사인 행렬, 전사인 행렬, 행렬의 왼쪽 역과 오른쪽 역, McCoy's theorem, injectivity of a matrix over a ring, unimodular matrix]
kind: theorem
field: linear-algebra
msc: ["15A03", "15A15", "13C99"]
level: undergrad
summary: "단위원을 갖는 임의의 가환환 위에서 행렬이 정하는 준동형이 단사인지 전사인지를 소행렬식 아이디얼로 판정한다. 단사인 것은 열의 개수와 같은 차수의 소행렬식 모두를 없애는 원소가 0뿐인 것과 같고, 전사인 것은 행의 개수와 같은 차수의 소행렬식들이 환 전체를 생성하는 것과 같다. 이로부터 단사이면 열이 행보다 많지 않고 전사이면 행이 열보다 많지 않음을 얻는다."
requires: [finite-set, injective-surjective-bijective, inverse-function, maximum-of-finite-set, ring, ring-examples, integers-modulo-n, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, finite-sums-in-a-ring, module, generated-submodule, module-homomorphism, independence-and-basis-of-modules, matrix-over-a-ring, matrix-product-over-a-ring, matrix-of-homomorphism-of-free-modules, determinant-over-a-commutative-ring, minors-of-a-matrix, minor-ideals-over-a-domain, invertible-matrix-over-a-domain, determinant-product-and-transpose-over-a-commutative-ring, cauchy-binet-over-a-commutative-ring, adjugate-over-a-commutative-ring]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "II장 5절 A little exterior algebra, Injectivity and surjectivity criteria, Theorem 5.22 와 증명 p.51–52, Corollary 5.23 p.52; Proposition 5.2 p.41; II장 연습문제 Exercise 27 p.70; XV장 8절, 8.7 과 증명 p.882"
    checked: original
    note: "Theorem 5.22 의 1 은 (2)의 (i)과 (iii)이 같다는 것, 2 는 (1)이다. 출처는 2 의 어려운 방향을 열벡터의 외거듭제곱에 대한 귀납으로 증명한다. 이 항목은 0 이 되지 않는 소행렬식의 가장 큰 차수를 잡고 한 행을 따라 전개해 증명한다. Corollary 5.23 은 (4)의 (i)이고, 출처는 'the ring is trivial' 이라는 결론으로 적는다. Proposition 5.2 는 계수가 같을 때 전사이면 동형이라는 것으로 (5)의 (ii)에 해당하고, Exercise 27 의 2 와 3 이 같다는 것이 (3)이다. XV장 8.7 은 매코이 정리를 국소-대역 원리와 열의 개수에 관한 귀납으로 다시 증명한다."
  - ref: stacks-project-algebra
    loc: "Commutative Algebra 장 Miscellany 절, lemma-matrix-left-inverse, algebra.tex:2674–2710; lemma-map-cannot-be-injective, 2753–2793"
    checked: original
    note: "앞의 보조정리는 최대 차수 소행렬식이 생성하는 아이디얼의 원소 f 마다 BA = f·1 인 B 가 있고, 거꾸로 그런 B 가 있으면 f 의 거듭제곱이 그 아이디얼에 든다는 것이다. f = 1 인 경우가 (3)이고, (2)의 증명은 그 B 를 만드는 방법을 전치해서 쓴다. 뒤의 보조정리는 n 개보다 적은 원소로 생성되는 가군으로의 준동형 Rⁿ → M 은 단사가 아니라는 것으로 (4)의 (ii)와 같은 내용이다. 출처는 국소화와 멱영인 성분의 두 경우로 나누어 증명하고, 이 항목은 (1)에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 단위원을 갖는 가환환이고 $m$, $n$이 자연수이며 $A \in M_{m \times n}(R)$라 하자. $R^n$, $e_k$, $I_n$, 성분 $a_{j,k}$, $k$번째 열 $\mathbf{a}_k$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 준동형 $T_A : R^n \to R^m$은 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 모든 정수 $k$에 대한 소행렬식 아이디얼 $\mathfrak{d}_k(A)$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]과 [[minor-ideals-over-a-domain|정역 위의 소행렬식 아이디얼]]의 것이고, $0$ 이하인 $k$에서 $R$라는 약속은 모든 $R$에서 쓴다. $GL_n(R)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], 가역원과 $R^{\times}$는 [[field|가역원과 체]], 일차독립은 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다.

$r \in R$이고 $I$가 $R$의 [[ideal|아이디얼]]일 때, 모든 $a \in I$에서 $ra = 0$이면 $r$가 $I$를 **없앤다**고 하자. $0$은 모든 아이디얼을 없앤다.

다음이 성립한다.

1. (매코이 정리) $T_A$가 단사인 것은 정확히 $\mathfrak{d}_n(A)$를 없애는 $R$의 원소가 $0$뿐일 때이다. 더 자세히, $x \in R^n$이고 $Ax = 0$이면 모든 $a \in \mathfrak{d}_n(A)$에서 $ax = 0$이다.
2. (전사) 다음 셋은 서로 같다.
   - (i) $T_A : R^n \to R^m$은 전사이다.
   - (ii) $AB = I_m$인 $B \in M_{n \times m}(R)$가 있다.
   - (iii) $\mathfrak{d}_m(A) = R$이다.
3. (왼쪽 역) $CA = I_n$인 $C \in M_{n \times m}(R)$가 있는 것은 정확히 $\mathfrak{d}_n(A) = R$일 때이다. 그때 $T_A$는 단사이다.
4. (크기)
   - (i) $T_A$가 단사이면 $n \le m$이고, $T_A : R^n \to R^m$이 전사이면 $m \le n$이다.
   - (ii) $M$이 길이 $m$인 열로 생성되는 $R$-[[module|가군]]이면, $M$의 원소로 이루어진 일차독립인 열의 길이는 $m$ 이하이다.
5. (정사각행렬) $m = n$이라 하자.
   - (i) $T_A$가 단사인 것은 정확히 $r \det A = 0$인 $r \in R$가 $0$뿐일 때이다. 곧 $\det A$가 $0$도 [[integral-domain|영인자]]도 아닐 때이다.
   - (ii) $T_A$가 전사인 것, $T_A$가 동형사상인 것, $A \in GL_n(R)$인 것, $\det A \in R^{\times}$인 것은 모두 서로 같다.
6. (정역) $R$가 [[integral-domain|정역]]이면, $T_A$가 단사인 것은 정확히 $\mathfrak{d}_n(A) \ne \{0\}$일 때이다.
:::

:::english
Let $R$ be a commutative ring with identity, $m$, $n$ natural numbers and $A \in M_{m \times n}(R)$. $R^n$, $e_k$, $I_n$, the entries $a_{j,k}$ and the $k$th column $\mathbf{a}_k$ are those of the entry on matrices over a ring; products and transposes, the homomorphism $T_A : R^n \to R^m$, and determinants are as in the corresponding entries. The ideals of minors $\mathfrak{d}_k(A)$ for all integers $k$ are those of the two entries on ideals of minors, and the convention that they equal $R$ for $k \le 0$ is used for every $R$. $GL_n(R)$, units and $R^{\times}$, and linear independence are as in the corresponding entries.

For $r \in R$ and an ideal $I$ of $R$, let us say that $r$ **kills** $I$ if $ra = 0$ for every $a \in I$. The element $0$ kills every ideal.

The following hold.

1. (McCoy's theorem) $T_A$ is injective exactly when $0$ is the only element of $R$ that kills $\mathfrak{d}_n(A)$. More precisely, if $x \in R^n$ and $Ax = 0$, then $ax = 0$ for every $a \in \mathfrak{d}_n(A)$.
2. (Surjectivity) The following three are equivalent.
   - (i) $T_A : R^n \to R^m$ is surjective.
   - (ii) There is $B \in M_{n \times m}(R)$ with $AB = I_m$.
   - (iii) $\mathfrak{d}_m(A) = R$.
3. (Left inverses) There is $C \in M_{n \times m}(R)$ with $CA = I_n$ exactly when $\mathfrak{d}_n(A) = R$. In that case $T_A$ is injective.
4. (Sizes)
   - (i) If $T_A$ is injective, then $n \le m$; if $T_A : R^n \to R^m$ is surjective, then $m \le n$.
   - (ii) If $M$ is an $R$-module generated by a sequence of length $m$, then every linearly independent sequence of elements of $M$ has length at most $m$.
5. (Square matrices) Let $m = n$.
   - (i) $T_A$ is injective exactly when $0$ is the only $r \in R$ with $r \det A = 0$. That is, exactly when $\det A$ is neither $0$ nor a zero divisor.
   - (ii) $T_A$ is surjective, $T_A$ is an isomorphism, $A \in GL_n(R)$, and $\det A \in R^{\times}$ are all equivalent to one another.
6. (Integral domains) If $R$ is an integral domain, then $T_A$ is injective exactly when $\mathfrak{d}_n(A) \ne \{0\}$.
:::

## 직관

체 위에서는 행렬의 계수 하나로 단사와 전사를 모두 판정합니다. 계수가 열의 개수와 같으면 단사, 행의 개수와 같으면 전사입니다. 계수는 $0$이 아닌 소행렬식의 가장 큰 차수이기도 합니다. 일반적인 가환환에서는 "$0$이 아니다"가 여러 뜻으로 갈라집니다. $\mathbb{Z}$의 $2$는 $0$이 아니지만 나눌 수 없고, $\mathbb{Z}_6$의 $[2]$는 $0$이 아니지만 $[3]$을 곱하면 $0$이 됩니다.

이 정리는 갈라진 뜻 가운데 무엇이 어디에 쓰이는지를 말합니다. 전사이려면 행의 개수와 같은 차수의 소행렬식들이 함께 $1$을 만들어야 합니다. 단사이려면 열의 개수와 같은 차수의 소행렬식들을 한꺼번에 $0$으로 만드는 $r \ne 0$이 없으면 됩니다. 정사각행렬에서는 두 조건의 차수가 같고, 앞의 조건이 뒤의 조건보다 강합니다. 단사인지를 볼 때에는 소행렬식이 하나하나 영인자여도 괜찮습니다. 모두를 동시에 없애는 원소가 있는지가 문제입니다.

(1)에서 어려운 쪽은 단사가 아니라는 증거를 만드는 일입니다. $r$가 $n$차 소행렬식을 모두 없앤다고 합시다. $r$가 없애지 못하는 소행렬식 가운데 차수가 가장 큰 것을 하나 잡고, 쓰지 않은 열을 하나 더 붙입니다. 붙인 행렬의 소행렬식들에 $r$를 곱하면 $Av = 0$의 해 $v$의 성분이 됩니다. 처음에 잡은 소행렬식에서 나온 성분이 $0$이 아니므로 $v \ne 0$입니다.

## 증명

:::idea
(1)의 쉬운 쪽은 $n$차 부분행렬마다 수반행렬을 곱하는 것이다. 어려운 쪽은 $r$가 없애지 않는 소행렬식의 가장 큰 차수 $k$를 잡고, $(k + 1)$차 행렬식을 마지막 행을 따라 전개한 식을 $Av$의 성분으로 읽는다. (2)의 오른쪽 역은 $m$차 부분행렬의 수반행렬들을 모아 만들고, (3)은 전치로 (2)에서 얻는다.
:::

:::hint
$r$가 $\mathfrak{d}_n(A)$를 없애고 $r \ne 0$이라 하자. $r$는 $\mathfrak{d}_0(A) = R$를 없애지 않는다. 그러면 없애지 않는 차수 가운데 가장 큰 $k < n$이 있다.
:::

:::hint
행렬식의 마지막 행을 다른 행으로 바꾸어도, 마지막 행을 따라 전개할 때 나오는 소행렬은 그대로이다.
:::

:::hint
(2)에서 $1 = \sum_i c_i \det A[i_m, t_i]$로 쓴다. $AE = A[i_m, t]$인 행렬 $E$는 $e_{t(1)}, \dots, e_{t(m)}$을 열로 놓은 것이다.
:::

:::proof
[[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]를 "행렬식 항목", [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네와 라플라스 전개]]를 "코시–비네 항목", [[adjugate-over-a-commutative-ring|수반행렬과 가역성]]을 "수반행렬 항목"이라 부른다. 함수 $\sigma$, $\tau$로 행과 열을 고른 행렬 $A[\sigma, \tau]$와 순증가 함수는 소행렬식과 소행렬식 아이디얼의 것이고, $i_n$은 $\{1, \dots, n\}$의 [[inverse-function|항등함수]]이다. 자유 가군 사이 준동형의 행렬의 (1)의 (i)에 의해 $T_A$는 $R$-준동형이고 그 핵은 $Ax = 0$인 $x$ 전체이다. 따라서 $T_A$가 단사인 것은 정확히 $Ax = 0$인 $x \in R^n$이 $0$뿐일 때이다([[module-homomorphism|가군 준동형]]의 (1)에 의해 $Ax = Ay$이면 $A(x - y) = 0$이다).

**(1)의 증명: 둘째 문장과 충분성.** $Ax = 0$이라 하자. $n > m$이면 $\mathfrak{d}_n(A) = \{0\}$이고 $0x = 0$이다. $n \le m$이라 하고 $\det A[s, t]$가 $A$의 $n$차 소행렬식이라 하자. $t : \{1, \dots, n\} \to \{1, \dots, n\}$은 순증가이므로 소행렬식과 소행렬식 아이디얼의 (1)에 의해 $t = i_n$이다. $A[s, i_n]x$의 $i$번째 성분은 $\sum_{l=1}^{n} a_{s(i), l} x_l$, 곧 $Ax$의 $s(i)$번째 성분이므로 $A[s, i_n]x = 0$이다. 수반행렬 항목의 (6)에 의해 $(\det A[s, i_n])x = 0$이다. $\mathfrak{d}_n(A)$의 원소 $a$는 $n$차 소행렬식 $c_1, \dots, c_N$과 $r_1, \dots, r_N \in R$로 $a = \sum_{i=1}^{N} c_i r_i$로 쓸 수 있으므로 $ax = \sum_{i=1}^{N} r_i(c_i x) = 0$이다.

이제 $\mathfrak{d}_n(A)$를 없애는 원소가 $0$뿐이라 하고 $Ax = 0$이라 하자. 방금 보인 것에 의해 모든 $k$에서 $x_k$는 $\mathfrak{d}_n(A)$를 없애므로 $x_k = 0$이다. 따라서 $x = 0$이고 $T_A$는 단사이다.

**(1)의 증명: 필요성.** $r \ne 0$이 $\mathfrak{d}_n(A)$를 없앤다고 하고, $Av = 0$인 $v \ne 0$을 찾는다. $\{0, 1, \dots, n\}$의 원소 $k$ 가운데 $r$가 $\mathfrak{d}_k(A)$를 없애지 않는 것 전체의 집합을 $K$라 하자. $\mathfrak{d}_0(A) = R$이고 $r \cdot 1 = r \ne 0$이므로 $0 \in K$이고, 가정에 의해 $n \notin K$이다. $K$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 가장 큰 원소 $k$를 갖는다. $n \notin K$이므로 $0 \le k < n$이고, $k + 1 \le n$이며 $k + 1 \notin K$이므로 $r$는 $\mathfrak{d}_{k+1}(A)$를 없앤다.

*$k = 0$인 경우.* $r$는 $\mathfrak{d}_1(A)$를 없앤다. 소행렬식과 소행렬식 아이디얼의 (4)에 의해 $A$의 모든 성분은 $\mathfrak{d}_1(A)$에 속하므로 $r a_{j,1} = 0$이 모든 $j$에서 성립한다. $v = re_1$로 두면 $Av = r\mathbf{a}_1 = 0$이고 $v_1 = r \ne 0$이다.

*$k \ge 1$인 경우.* $r$가 $\mathfrak{d}_k(A)$를 없애지 않으므로 $\mathfrak{d}_k(A) \ne \{0\}$이고, 따라서 $k \le m$이다. $r$가 $A$의 $k$차 소행렬식을 모두 없애면 그 배수들의 합도 모두 없애므로, $r\mu \ne 0$인 $k$차 소행렬식 $\mu = \det A[\sigma, \tau]$가 있다. $\sigma : \{1, \dots, k\} \to \{1, \dots, m\}$과 $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$은 순증가이다. $k < n$이므로 $\tau$의 값이 아닌 $q \in \{1, \dots, n\}$이 있다. $\beta : \{1, \dots, k + 1\} \to \{1, \dots, n\}$을 $i \le k$이면 $\beta(i) = \tau(i)$, $\beta(k + 1) = q$로 정하면 $\beta$는 단사이다. $l \in \{1, \dots, k + 1\}$이면
$$
\mu_l = (-1)^{k+1+l} \det A[\sigma, \beta \circ s_l]
$$
로 둔다. $s_l : \{1, \dots, k\} \to \{1, \dots, k + 1\}$은 가환환 위의 행렬식의 것, 곧 $l$을 건너뛰는 순증가 함수이다. $\beta \circ s_{k+1} = \tau$이므로 $\mu_{k+1} = \mu$이다. $v \in R^n$을 모든 $l \in \{1, \dots, k + 1\}$에서 $v_{\beta(l)} = r\mu_l$이고 $\beta$의 값이 아닌 번호에서 $0$인 원소로 정한다. $\beta$가 단사이므로 이런 $v$는 하나로 정해지고, $v_q = r\mu \ne 0$이므로 $v \ne 0$이다.

$j \in \{1, \dots, m\}$이라 하자. $\alpha_j : \{1, \dots, k + 1\} \to \{1, \dots, m\}$을 $i \le k$이면 $\alpha_j(i) = \sigma(i)$, $\alpha_j(k + 1) = j$로 정한다. $A[\alpha_j, \beta]$에서 마지막 행과 $l$번째 열을 지운 소행렬은 $j$와 상관없이 $A[\sigma, \beta \circ s_l]$이다. $k + 1 \ge 2$이므로 행렬식 항목의 (7)에 의해 마지막 행을 따라 전개하면
$$
\begin{aligned}
(Av)_j &= \sum_{l=1}^{k+1} a_{j,\beta(l)}\, r\mu_l \\
&= r \det A[\alpha_j, \beta]
\end{aligned}
$$
이다. 이 값이 $0$임을 두 경우로 나누어 본다. $j$가 $\sigma$의 값이면 $A[\alpha_j, \beta]$에 번호가 다른 같은 두 행이 있으므로, 행렬식 항목의 (4)와 (5)의 (ii)에 의해 $\det A[\alpha_j, \beta] = 0$이다. $j$가 $\sigma$의 값이 아니면 코시–비네 항목의 (1)에 의해 $\det A[\alpha_j, \beta] \in \mathfrak{d}_{k+1}(A)$이고, $r$는 이 아이디얼을 없애므로 $r \det A[\alpha_j, \beta] = 0$이다. 따라서 $Av = 0$이고 $T_A$는 단사가 아니다.

**(2)의 증명.** (i)이면 $j \in \{1, \dots, m\}$마다 $Ab_j = e_j$인 $b_j \in R^n$이 있다. 유한 개를 고르는 것이다. $j$번째 열이 $b_j$인 $B \in M_{n \times m}(R)$에 대하여 $AB$의 $j$번째 열은 $Ab_j = e_j$이므로 $AB = I_m$이다. (ii)이면 $y \in R^m$마다 $T_A(By) = (AB)y = y$이므로 (i)이다.

(ii)라 하자. 소행렬식과 소행렬식 아이디얼의 (5)에 의해 $\mathfrak{d}_m(I_m) = (\det I_m)R = R$이고, 코시–비네 항목의 (4)에 의해 $R = \mathfrak{d}_m(AB) \subseteq \mathfrak{d}_m(A)$이다. 따라서 (iii)이다.

(iii)이라 하자. $R \ne \{0\}$이므로 $m \le n$이다. $A$의 $m$차 소행렬식의 행을 고르는 순증가 함수는 $i_m$뿐이므로, 순증가 함수 $t_1, \dots, t_N : \{1, \dots, m\} \to \{1, \dots, n\}$과 $c_1, \dots, c_N \in R$가 있어
$$
1 = \sum_{i=1}^{N} c_i \det A_i, \quad A_i = A[i_m, t_i]
$$
이다. $E_i \in M_{n \times m}(R)$를 $k$번째 열이 $e_{t_i(k)}$인 행렬이라 하자. $AE_i$의 $k$번째 열은 $\mathbf{a}_{t_i(k)}$이므로 $AE_i = A_i$이다. $B = \sum_{i=1}^{N} c_i E_i \operatorname{adj} A_i$로 두면 수반행렬 항목의 (1)에 의해
$$
\begin{aligned}
AB &= \sum_{i=1}^{N} c_i A_i \operatorname{adj} A_i \\
&= \sum_{i=1}^{N} c_i (\det A_i) I_m = I_m
\end{aligned}
$$
이다. 따라서 (ii)이다.

**(3)의 증명.** 환 위의 행렬의 곱과 전치의 (5)에 의해 $CA = I_n$인 것은 정확히 $A^T C^T = I_n$일 때이다. 그러므로 $A^T \in M_{n \times m}(R)$에 (2)를 쓰면, $CA = I_n$인 $C$가 있는 것은 정확히 $\mathfrak{d}_n(A^T) = R$일 때이다. 코시–비네 항목의 (5)의 (i)에 의해 $\mathfrak{d}_n(A^T) = \mathfrak{d}_n(A)$이다. $CA = I_n$이고 $Ax = 0$이면 $x = C(Ax) = 0$이므로 $T_A$는 단사이다.

**(4)의 증명.** (i) $n > m$이면 $\mathfrak{d}_n(A) = \{0\}$이고 $1$이 이것을 없앤다. $1 \ne 0$이므로 (1)에 의해 $T_A$는 단사가 아니다. $m > n$이면 $\mathfrak{d}_m(A) = \{0\} \ne R$이므로 (2)에 의해 $T_A$는 전사가 아니다.

(ii) $y_1, \dots, y_m$이 $M$을 생성하고 $x_1, \dots, x_p$가 $M$의 원소의 열이며 $p > m$이라 하자. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 정의에 의해 $l \in \{1, \dots, p\}$마다 $x_l = \sum_{j=1}^{m} d_{j,l} y_j$인 $d_{1,l}, \dots, d_{m,l} \in R$가 있고, 이것을 성분으로 하는 $D \in M_{m \times p}(R)$를 잡는다. (i)에 의해 $T_D$는 단사가 아니므로 $Dv = 0$인 $v \ne 0$이 $R^p$에 있다. 그러면
$$
\begin{aligned}
\sum_{l=1}^{p} v_l x_l &= \sum_{j=1}^{m} \Bigl(\sum_{l=1}^{p} d_{j,l} v_l\Bigr) y_j \\
&= \sum_{j=1}^{m} (Dv)_j\, y_j = 0_M
\end{aligned}
$$
이므로 $x_1, \dots, x_p$는 일차독립이 아니다.

**(5)의 증명.** 소행렬식과 소행렬식 아이디얼의 (5)에 의해 $\mathfrak{d}_n(A) = (\det A)R$이다. $r$가 $(\det A)R$를 없애는 것은 정확히 $r \det A = 0$일 때이므로 (i)의 첫 문장은 (1)이다. $\det A = 0$이면 $r = 1$이 있고, $\det A \ne 0$이면 $r \det A = 0$인 $r \ne 0$이 있다는 것이 $\det A$가 영인자라는 뜻이다. (ii) (2)에 의해 $T_A$가 전사인 것은 정확히 $(\det A)R = R$, 곧 $\det A \cdot c = 1$인 $c \in R$가 있을 때이고, 이것은 $\det A \in R^{\times}$라는 뜻이다. 수반행렬 항목의 (3)에 의해 이것은 $A \in GL_n(R)$와 같다. $A \in GL_n(R)$이면 $T_{A^{-1}}$이 $T_A$의 역함수이므로 $T_A$는 동형사상이고, 동형사상은 전사이다.

**(6)의 증명.** $\mathfrak{d}_n(A) = \{0\}$이면 $1$이 이것을 없앤다. $a \in \mathfrak{d}_n(A)$이고 $a \ne 0$이면, $\mathfrak{d}_n(A)$를 없애는 $r$는 $ra = 0$을 만족하므로 $r = 0$이다. 두 경우에 (1)을 쓴다.
:::

## 예시와 반례

:::example[성분이 모두 영인자인 단사 행렬]
$\mathbb{Z}_6$([[ring-examples|환의 예]]의 (3)) 위의 $A = \begin{pmatrix} [2] \\ [3] \end{pmatrix}$을 봅니다. $[2]$와 $[3]$은 둘 다 영인자입니다. 그러나 $\mathfrak{d}_1(A)$는 $[3] - [2] = [1]$을 원소로 가지므로 $\mathbb{Z}_6$ 전체이고, (3)에 의해 $T_A$는 단사입니다. 실제로 $C = \begin{pmatrix} [-1] & [1] \end{pmatrix}$이면 $CA = \begin{pmatrix} [1] \end{pmatrix}$입니다.

전치행렬 $\begin{pmatrix} [2] & [3] \end{pmatrix}$은 (2)에 의해 전사인 준동형 $\mathbb{Z}_6^2 \to \mathbb{Z}_6^1$을 정합니다. $([3], [0])$을 $[6] = [0]$으로 보내므로 단사는 아닙니다. 열이 행보다 많으니 (4)와도 맞습니다.
:::

:::counterexample[행렬식이 0이 아니지만 단사가 아닌 행렬]
$\mathbb{Z}_4$ 위의 $A = \begin{pmatrix} [1] & [1] \\ [1] & [3] \end{pmatrix}$의 행렬식은 $[2] \ne [0]$입니다. $[2][2] = [0]$이므로 $[2]$는 영인자이고, (5)에 의해 $T_A$는 단사가 아닙니다.

증명을 따라 핵의 원소를 만들어 봅니다. $r = [2]$는 $\mathfrak{d}_2(A) = [2]\mathbb{Z}_4$를 없애지만 성분 $[1]$은 없애지 않으므로 $k = 1$입니다. $(1, 1)$ 성분 $\mu = [1]$을 잡고 둘째 열을 붙이면 $\mu_1 = [-1]$, $\mu_2 = [1]$이고, $v = ([2][-1], [2][1]) = ([2], [2])$입니다. $Av = ([4], [8]) = 0$입니다.
:::

:::counterexample[단사이지만 왼쪽 역이 없는 행렬]
$\mathbb{Z}$ 위의 $1 \times 1$ 행렬 $\begin{pmatrix} 2 \end{pmatrix}$는 (6)에 의해 단사인 준동형을 정합니다. 그러나 $\mathfrak{d}_1 = 2\mathbb{Z} \ne \mathbb{Z}$이므로 왼쪽 역이 없고, 전사도 아닙니다. (3)의 조건은 단사보다 강합니다.
:::

## 확인 질문

:::check[1 × 1 행렬 (a)에서 (1)은 무엇을 말하나요?]
**답.** $\mathfrak{d}_1 = aR$이므로, $ax = 0$인 $x$가 $0$뿐인 것은 정확히 $aR$를 없애는 원소가 $0$뿐일 때라는 말입니다. 두 조건은 모두 "$a$는 $0$도 영인자도 아니다"입니다. $a = 0$이면 증명의 $k$는 $0$이고 $v = re_1$입니다.
:::

:::check[미지수가 식보다 많은 동차 연립일차방정식은 어떤 가환환에서나 영이 아닌 해를 갖나요?]
**답.** 네. 미지수가 $n$개, 식이 $m$개이고 $n > m \ge 1$이면 계수의 행렬 $A \in M_{m \times n}(R)$에서 (4)의 (i)에 의해 $T_A$가 단사가 아니므로 $Ax = 0$인 $x \ne 0$이 있습니다. 여기서 $R$는 $0 \ne 1$인 가환환입니다.
:::
