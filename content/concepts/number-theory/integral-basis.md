---
title: 정수 기저의 존재
title_en: Existence of an Integral Basis
aliases: [integral basis, minimal basis, 정수 기저, ℤ-basis of the ring of integers, additive structure of the ring of integers]
kind: theorem
field: number-theory
msc: ["11R04", "11R29"]
level: undergrad
summary: "차수가 n 인 수체의 정수환에는 원소 n 개로 된 ℤ-기저가 있다. 정수환 안의 기저 가운데 판별식의 절댓값이 가장 작은 것이 ℤ-기저이고, 0 이 아닌 아이디얼에도 길이 n 인 ℤ-기저가 있다."
requires: [number-field, ring-of-integers-of-a-number-field, embeddings-of-a-number-field, discriminant-of-a-basis, splitting-fields-in-complex-numbers, algebraic-integer, ideal, modules-vector-spaces-and-abelian-groups, generated-submodule, independence-and-basis-of-modules, quadratic-field, quadratic-integer-ring-as-lattice, well-ordering-principle, floor-function, determinant-function-over-a-commutative-ring, minor-ideals-are-invariant, rank-of-free-module-over-a-domain, basis-extension-over-a-field, determinant-over-a-commutative-ring, determinant-over-a-field]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "7장 Integral Bases, 정의와 Proposition 29, Corollary 30, Theorem 31 과 증명 pp.37–38, Proposition 32 와 증명 pp.38–39, 그 뒤의 N.B. p.39, Examples (1) Quadratic Number Fields p.39; 9장 Ideals in a Number Ring, N.B. 와 Proposition 46 p.49"
    checked: original
    note: "출처는 정수환의 모든 원소를 정수 계수로 꼭 한 가지로 쓰게 하는 열을 정수 기저라 한다. Theorem 31 의 증명은 정수로 이루어진 기저 가운데 판별식의 절댓값이 가장 작은 것을 잡고, 정수가 아닌 좌표가 있으면 그 정수 부분을 빼어 판별식이 더 작은 기저를 만든다. (1)의 증명이 이 길이며, 이 항목은 정수환 대신 정수환의 덧셈 부분군에 대해 쓴다. Proposition 29 는 (2)의 (ii), Corollary 30 은 (2)의 (i), N.B. 는 (3)의 (ii)에 해당한다. Proposition 32 의 증명은 두 판별식이 서로 나누고 비가 제곱이라는 것을 쓴다. (3)의 (i)의 증명은 바꿈 행렬이 서로 역이라는 것을 쓴다. Examples 의 (1)은 이차 수체의 정수 기저로 (7)이다. Proposition 46 은 영이 아닌 아이디얼마다 원소가 n 개인 기저가 있다는 것으로 (5)이고, 출처도 Theorem 31 의 증명을 되풀이하면 된다고 적는다. p.49 의 N.B. 는 가우스 정수에서 2 가 생성한 아이디얼의 기저 2, 2i 를 적는다. '아이디얼 ι(2)𝒪_K 의 ℤ-기저를 하나 적을 수 있을까요?'와 겹친다."
  - ref: chen-napkin
    loc: "Properties of the ring of integers 장, Theorem [𝒪_K is a free ℤ-module of rank n] alg-NT/norm-trace.tex:399–408; Minkowski bound and class groups 장, Optional: Proof that 𝒪_K is a free ℤ-module 절, alg-NT/classgrp.tex:836–1118"
    checked: original
    note: "Theorem 은 (4)의 (i)이다. classgrp.tex 의 절은 증명을 세 가지 싣는다. 첫 증명은 정수환이 기저를 판별식으로 나눈 열이 만드는 자유 가군 안에 든다는 것을 보인다. 이 항목의 증명과 다른 길이다. 절의 첫머리는 정수환이 유리수 전체처럼 빽빽할 가능성을 먼저 물리쳐야 한다고 적는다. '정수성이 없으면 ℤ-기저가 없을 수 있다'와 이어진다."
  - ref: stein-algebraic-number-theory
    loc: "2.4절 Norms and Traces, Proposition 2.4.5 와 증명 p.35; 6.2절 Discriminants, Example 6.2.8 p.74"
    checked: original
    note: "Proposition 2.4.5 는 정수환이 계수가 [K : ℚ] 인 아벨군이라는 것으로 (4)의 (i)에 해당한다. 좌표의 분모가 한없이 커진다면 좌표가 아주 작은 정수환의 원소가 있게 되어 노름이 정수라는 것과 어긋난다는 길로 증명하고, 이 항목은 판별식을 쓴다. Example 6.2.8 에서 출처는 기저 1, √5 와 정수환 ℤ[(1+√5)/2] 의 판별식 20 과 5 를 견주어 지표 2 를 얻는다. '판별식을 줄여 가기'의 수와 같다. 이 항목은 지표를 쓰지 않고 (1)의 증명의 한 걸음으로 셈한다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Basic.lean:435–437, integralBasis; :450–452, mem_span_integralBasis; :454–455, RingOfIntegers.rank"
    checked: original
    note: "출처는 정수환의 ℤ-기저를 K 의 ℚ-기저로 본 것을 integralBasis 라 하고, 그 정수 계수 일차결합 전체가 정수환이라는 것과 자유 계수가 K 의 차수라는 것을 적는다. (4)의 (i), (ii)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 기저는 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 매장은 [[embeddings-of-a-number-field|수체의 매장]], 판별식 $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]]의 것이다. $\iota(\mathbb{Q})$와 $\iota(\mathbb{Z})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]와 [[algebraic-integer|대수적 정수]]의 것이다. 아이디얼은 [[ideal|아이디얼]]의 것이다.

**설정.** $K$는 차수가 $n$인 수체이다. $K$의 덧셈군의 부분군 $M$을 $K$의 **덧셈 부분군**이라 한다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 $M$은 $\mathbb{Z}$-가군이고, 정수 $c$와 $x \in M$의 스칼라배는 $\iota(c)\,x$이다. $K$의 원소의 열 $a_1, \dots, a_l$의 정수 계수 일차결합 전체의 집합은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 $\operatorname{span}_{\mathbb{Z}}(a_1, \dots, a_l)$이다. $\mathbb{Z}$-가군 $M$의 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 뜻에서의 기저를 $M$의 **$\mathbb{Z}$-기저**라 한다. 곧 $M$의 원소의 열 $b_1, \dots, b_l$이 $M$의 $\mathbb{Z}$-기저인 것은 정확히 모든 $x \in M$에 대하여 $x = \sum_{k=1}^{l} \iota(c_k)\,b_k$인 정수의 열 $c_1, \dots, c_l$이 정확히 하나 있을 때이다. "$K$의 기저"는 언제나 $\iota(\mathbb{Q})$ 위의 기저이다.

(1)–(3)에서 $M$은 $\mathcal{O}_K$에 포함되는 $K$의 덧셈 부분군이고, $K$의 기저로서 모든 항이 $M$에 속하는 것이 있다고 하자.

1. (판별식의 절댓값이 가장 작은 기저)
   - (i) 모든 항이 $M$에 속하는 $K$의 기저의 $|\operatorname{disc}_K|$ 가운데 가장 작은 것이 있고, 그것은 자연수이다.
   - (ii) 모든 항이 $M$에 속하는 $K$의 기저 $a_1, \dots, a_n$의 $|\operatorname{disc}_K(a_1, \dots, a_n)|$이 이 가장 작은 값이면, $a_1, \dots, a_n$은 $M$의 $\mathbb{Z}$-기저이다. 따라서 $M$에는 길이 $n$인 $\mathbb{Z}$-기저가 있다.
2. ($\mathbb{Z}$-기저의 성질) $b_1, \dots, b_l$이 $M$의 $\mathbb{Z}$-기저라 하자.
   - (i) $l = n$이다.
   - (ii) $b_1, \dots, b_n$은 $K$의 기저이다. 유리수 $x_1, \dots, x_n$에 대하여 $\sum_{k=1}^{n} \iota(x_k)\,b_k \in M$인 것은 정확히 $x_1, \dots, x_n$이 모두 정수일 때이다.
3. (두 $\mathbb{Z}$-기저) $b_1, \dots, b_n$이 $M$의 $\mathbb{Z}$-기저이고 $a_1, \dots, a_n$이 $M$의 원소의 열이라 하자. $a_k = \sum_{j=1}^{n} \iota(c_{j,k})\,b_j$인 정수 $c_{j,k}$를 $(j, k)$ 성분으로 하는 행렬을 $C \in M_{n \times n}(\mathbb{Z})$라 하자.
   - (i) $a_1, \dots, a_n$이 $M$의 $\mathbb{Z}$-기저이면 $\det C$는 $1$이거나 $-1$이고
     $$
     \begin{aligned}
     &\operatorname{disc}_K(a_1, \dots, a_n) \\
     &\quad = \operatorname{disc}_K(b_1, \dots, b_n)
     \end{aligned}
     $$
     이다.
   - (ii) 거꾸로 $|\operatorname{disc}_K(a_1, \dots, a_n)| = |\operatorname{disc}_K(b_1, \dots, b_n)|$이면 $a_1, \dots, a_n$은 $M$의 $\mathbb{Z}$-기저이다. 곧 $M$의 $\mathbb{Z}$-기저는 정확히 (1)의 (i)의 가장 작은 값을 주는 기저이다.
4. (정수 기저) $M = \mathcal{O}_K$는 위의 가정을 만족한다. $\mathcal{O}_K$의 $\mathbb{Z}$-기저를 $K$의 **정수 기저**(integral basis)라 한다.
   - (i) $K$의 정수 기저가 있고, 정수 기저의 길이는 모두 $n$이다.
   - (ii) $w_1, \dots, w_n$이 $K$의 정수 기저이면 이것은 $K$의 기저이고, 유리수 $x_1, \dots, x_n$에 대하여 $\sum_{k=1}^{n} \iota(x_k)\,w_k \in \mathcal{O}_K$인 것은 정확히 $x_1, \dots, x_n$이 모두 정수일 때이다.
5. (아이디얼) $I$가 $\mathcal{O}_K$의 아이디얼이고 $I \ne \{0\}$이면 $M = I$도 위의 가정을 만족한다. 따라서 $I$에는 $\mathbb{Z}$-기저가 있고, 그 길이는 모두 $n$이며, $I$의 $\mathbb{Z}$-기저는 $K$의 기저이다.
6. (매장의 상) $\sigma \in \operatorname{Emb}(K)$이고 $w_1, \dots, w_n$이 $K$의 정수 기저이면 $\sigma(w_1), \dots, \sigma(w_n)$은 수체 $\sigma(K)$의 정수 기저이다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 표준 정수 기저 $\mathcal{E}_d$는 $K$의 정수 기저이다.
:::

:::english
Number fields, the ring of integers $\mathcal{O}_K$, embeddings and the discriminant $\operatorname{disc}_K$ are as in the corresponding entries.

**Setting.** $K$ is a number field of degree $n$. An additive subgroup $M$ of $K$ is a $\mathbb{Z}$-module, the scalar multiple of $x \in M$ by an integer $c$ being $\iota(c)\,x$. A **$\mathbb{Z}$-basis** of $M$ is a basis of this $\mathbb{Z}$-module: a sequence $b_1, \dots, b_l$ in $M$ such that every $x \in M$ equals $\sum_{k=1}^{l} \iota(c_k)\,b_k$ for exactly one sequence of integers $c_1, \dots, c_l$. A "basis of $K$" is always a basis over $\iota(\mathbb{Q})$.

In (1)–(3), $M$ is an additive subgroup of $K$ contained in $\mathcal{O}_K$, and some basis of $K$ has all its terms in $M$.

1. (Bases with least absolute discriminant)
   - (i) Among the values $|\operatorname{disc}_K|$ of the bases of $K$ with all terms in $M$ there is a least one, and it is a positive integer.
   - (ii) If $a_1, \dots, a_n$ is a basis of $K$ with all terms in $M$ and $|\operatorname{disc}_K(a_1, \dots, a_n)|$ is this least value, then $a_1, \dots, a_n$ is a $\mathbb{Z}$-basis of $M$. Hence $M$ has a $\mathbb{Z}$-basis of length $n$.
2. (Properties of $\mathbb{Z}$-bases) Let $b_1, \dots, b_l$ be a $\mathbb{Z}$-basis of $M$.
   - (i) $l = n$.
   - (ii) $b_1, \dots, b_n$ is a basis of $K$. For rational numbers $x_1, \dots, x_n$, $\sum_{k=1}^{n} \iota(x_k)\,b_k \in M$ exactly when all of $x_1, \dots, x_n$ are integers.
3. (Two $\mathbb{Z}$-bases) Let $b_1, \dots, b_n$ be a $\mathbb{Z}$-basis of $M$, let $a_1, \dots, a_n$ be a sequence in $M$, and let $C \in M_{n \times n}(\mathbb{Z})$ have as $(j, k)$ entry the integer $c_{j,k}$ with $a_k = \sum_{j=1}^{n} \iota(c_{j,k})\,b_j$.
   - (i) If $a_1, \dots, a_n$ is a $\mathbb{Z}$-basis of $M$, then $\det C$ is $1$ or $-1$ and
     $$
     \begin{aligned}
     &\operatorname{disc}_K(a_1, \dots, a_n) \\
     &\quad = \operatorname{disc}_K(b_1, \dots, b_n) .
     \end{aligned}
     $$
   - (ii) Conversely, if $|\operatorname{disc}_K(a_1, \dots, a_n)| = |\operatorname{disc}_K(b_1, \dots, b_n)|$, then $a_1, \dots, a_n$ is a $\mathbb{Z}$-basis of $M$. So the $\mathbb{Z}$-bases of $M$ are exactly the bases attaining the least value in (1)(i).
4. (Integral bases) $M = \mathcal{O}_K$ satisfies the assumption. A $\mathbb{Z}$-basis of $\mathcal{O}_K$ is called an **integral basis** of $K$.
   - (i) $K$ has an integral basis, and every integral basis has length $n$.
   - (ii) If $w_1, \dots, w_n$ is an integral basis of $K$, then it is a basis of $K$, and for rational numbers $x_1, \dots, x_n$, $\sum_{k=1}^{n} \iota(x_k)\,w_k \in \mathcal{O}_K$ exactly when all of $x_1, \dots, x_n$ are integers.
5. (Ideals) If $I$ is an ideal of $\mathcal{O}_K$ and $I \ne \{0\}$, then $M = I$ also satisfies the assumption. Hence $I$ has a $\mathbb{Z}$-basis, all its $\mathbb{Z}$-bases have length $n$, and each of them is a basis of $K$.
6. (Images under embeddings) If $\sigma \in \operatorname{Emb}(K)$ and $w_1, \dots, w_n$ is an integral basis of $K$, then $\sigma(w_1), \dots, \sigma(w_n)$ is an integral basis of the number field $\sigma(K)$.
7. (Quadratic fields) If $d \ne 1$ is a squarefree integer and $K = \iota(\mathbb{Q})(\sqrt{d})$, then the standard integral basis $\mathcal{E}_d$ is an integral basis of $K$.
:::

## 직관

수체 $K$의 원소는 기저 $n$개와 유리수 계수로 쓸 수 있습니다. 정수환의 원소도 기저 $n$개와 정수 계수로 쓸 수 있을까요? 아무 기저나 되지는 않습니다. $\iota(\mathbb{Q})(\sqrt{5})$의 기저 $1, \sqrt{5}$는 정수환의 원소이지만, 정수환의 원소 $\frac{1 + \sqrt{5}}{2}$을 정수 계수로 쓰지 못합니다. 기저가 너무 성긴 것입니다.

기저가 성긴 정도를 재는 수가 판별식입니다. 정수환의 원소로 된 기저의 판별식은 $0$이 아닌 정수이므로, 그 절댓값은 끝없이 작아질 수 없습니다. 절댓값이 가장 작은 기저를 잡으면 더 촘촘하게 할 수 없는 기저가 되고, 그것이 정수 기저입니다. 정수 계수로 쓰지 못하는 원소가 남아 있다면 그 원소를 써서 판별식을 더 줄일 수 있기 때문입니다.

정수라는 가정은 판별식이 정수가 되는 데에 쓰입니다. 이 가정이 없으면 판별식의 절댓값을 얼마든지 줄일 수 있는 경우가 있고, 그때는 끝나는 곳이 없습니다.

## 증명

:::idea
판별식의 절댓값이 가장 작은 기저를 잡는다. 어떤 원소의 좌표 $x_p$가 정수가 아니면, $a_p$를 그 원소에서 $\iota(\lfloor x_p \rfloor)a_p$를 뺀 것으로 바꾼다. 바꿈 행렬의 행렬식은 $x_p$의 소수 부분이고 $0$과 $1$ 사이에 있으므로 판별식의 절댓값이 줄어든다.
:::

:::hint
정렬 원리는 자연수의 집합 $\{|\operatorname{disc}_K(a_1, \dots, a_n)|\}$에 쓴다. (3)의 (i)은 두 바꿈 행렬의 곱이 단위행렬이라는 것에서 나온다.
:::

:::proof
스칼라배에 관하여: 환 $\mathbb{C}$를 자기 자신 위의 가군으로 보면 가군과 벡터공간·아벨군의 (2)의 (v)에 의해 정수배 $c \cdot x$는 $(c \cdot 1)x$이고, ℂ 안의 분해체의 (1)의 (i)에 의해 $c \cdot 1 = \iota(c)$이다. 덧셈 부분군에서 정수배는 $\mathbb{C}$에서와 같다. $\mathbb{Z}$-기저를 계수의 유일성으로 적은 것은 가군의 일차독립과 기저의 (2)이다.

**(1)** (i) 모든 항이 $M$에 속하는 기저는 가정에 의해 있다. $M \subseteq \mathcal{O}_K$이므로 수체의 원소의 열의 판별식의 (3)과 (4)에 의해 그런 기저의 판별식은 $0$이 아닌 정수이고 그 절댓값은 자연수이다. [[well-ordering-principle|정렬 원리]]의 2에 의해 이 값들 가운데 가장 작은 것이 있다.

(ii) $a_1, \dots, a_n$이 가장 작은 값을 주는 기저라 하자. 이 열은 $\iota(\mathbb{Q})$ 위에서 일차독립이므로 정수 계수로도 일차독립이다. $x \in M$을 $x = \sum_{k=1}^{n} \iota(x_k)\,a_k$($x_k \in \mathbb{Q}$)로 쓰자. 모든 $x_k$가 정수임을 보이면 이 열이 $M$을 생성하므로 끝난다. 정수가 아닌 $x_p$가 있다고 하자. $t = x_p - \lfloor x_p \rfloor$로 두면 [[floor-function|바닥 함수]]의 (5)에 의해 $0 < t < 1$이고 $t$는 유리수이다. $b_p = x - \iota(\lfloor x_p \rfloor)\,a_p$, $k \ne p$이면 $b_k = a_k$로 두자. $M$이 덧셈 부분군이므로 $b_1, \dots, b_n$은 모두 $M$에 속하고
$$
b_p = \iota(t)\,a_p + \sum_{k \ne p} \iota(x_k)\,a_k
$$
이다. $b_k = \sum_{j} \iota(c_{j,k})\,a_j$인 행렬 $C$의 $k$번째 열은 $k \ne p$이면 $e_k$이고, $p$번째 열의 $p$번째 성분은 $t$이다. 전치행렬 $C^T$의 $p$번째 행은 $t e_p + \sum_{k \ne p} x_k e_k$이고 다른 $k$번째 행은 $e_k$이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)와 (2)의 (ii)에 의해 $p$번째 행에 다른 행들의 일차결합을 더해도 행렬식은 같으므로, $\det C^T$는 $p$번째 대각성분이 $t$이고 다른 대각성분이 $1$인 대각행렬의 행렬식 $t$이다. [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (1)의 (ii)에 의해 $\det C = t$이다. 판별식의 (2)의 (i)에 의해
$$
\begin{aligned}
&|\operatorname{disc}_K(b_1, \dots, b_n)| \\
&\quad = t^2\,|\operatorname{disc}_K(a_1, \dots, a_n)|
\end{aligned}
$$
이다. 이것은 $0$이 아니므로 판별식의 (3)에 의해 $b_1, \dots, b_n$은 $K$의 기저이고, $0 < t^2 < 1$이므로 이 값은 가장 작은 값보다 작다. 이것은 모순이다. ($n = 1$이면 $C = (t)$이고 같은 논법이 성립한다.)

**(2)** (i) (1)에 의해 $M$에는 길이 $n$인 $\mathbb{Z}$-기저가 있다. $\mathbb{Z}$는 정역이므로 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 $M$의 $\mathbb{Z}$-기저의 길이는 모두 같다.

(ii) 유리수 $q_1, \dots, q_n$에 대하여 $\sum_k \iota(q_k)\,b_k = 0$이라 하자. 모든 $q_k$의 공통분모인 자연수 $m$을 곱하면 $\sum_k \iota(mq_k)\,b_k = 0$이고 $mq_k$는 정수이므로 모두 $0$이다. 따라서 $q_k = 0$이다. 길이가 $n$인 일차독립인 열이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $K$의 기저이다. 둘째 문장에서, $x_k$가 모두 정수이면 그 합은 $M$에 속한다. 거꾸로 그 합이 $M$에 속하면 정수 $c_k$로 $\sum_k \iota(c_k)\,b_k$로도 쓸 수 있고, $K$의 기저에 관한 계수는 하나뿐이므로 $x_k = c_k$이다.

**(3)** (i) $b_k = \sum_j \iota(c'_{j,k})\,a_j$인 정수 행렬 $C'$을 두자. 두 식을 이으면 $b_k = \sum_i \iota\bigl((CC')_{i,k}\bigr) b_i$이고 계수가 하나뿐이므로 $CC' = I_n$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)를 포함 함수 $\mathbb{Z} \to \mathbb{Q}$에 쓰면 $\det C$, $\det C'$은 정수이고, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)에 의해 $\det C \cdot \det C' = 1$이다. 따라서 $\det C$는 $1$이거나 $-1$이고, 판별식의 (2)의 (i)에 의해 두 판별식이 같다.

(ii) (1)에 의해 가장 작은 값을 주는 $M$의 $\mathbb{Z}$-기저가 있고, (i)에 의해 $|\operatorname{disc}_K(b_1, \dots, b_n)|$은 그 값과 같다. 그러므로 $|\operatorname{disc}_K(a_1, \dots, a_n)|$도 가장 작은 값이다. 이 값은 $0$이 아니므로 $a_1, \dots, a_n$은 $K$의 기저이고, (1)의 (ii)에 의해 $M$의 $\mathbb{Z}$-기저이다.

**(4)** 수체의 정수환의 (1)에 의해 $\mathcal{O}_K$는 덧셈 부분군이고, (3)의 (ii)에 의해 $\mathcal{O}_K$의 원소로 이루어진 $K$의 기저가 있다. 나머지는 (1)과 (2)이다.

**(5)** 아이디얼은 덧셈 부분군이고 $I \subseteq \mathcal{O}_K$이다. $0$이 아닌 $\alpha \in I$와, 모든 항이 $\mathcal{O}_K$에 속하는 $K$의 기저 $a_1, \dots, a_n$을 잡는다. $\alpha a_k \in I$이다. $\sum_k \iota(q_k)\,\alpha a_k = 0$이면 $\alpha \ne 0$이므로 $\sum_k \iota(q_k)\,a_k = 0$이고 모든 $q_k = 0$이다. 따라서 $\alpha a_1, \dots, \alpha a_n$은 길이 $n$인 일차독립인 열이고 $K$의 기저이다. 나머지는 (1)과 (2)이다.

**(6)** 수체의 매장의 (6)의 (i)에 의해 $\sigma : K \to \sigma(K)$는 환 동형사상이고, 수체의 정수환의 (6)에 의해 $\sigma(\mathcal{O}_K) = \mathcal{O}_{\sigma(K)}$이다. $\sigma$는 $\iota(\mathbb{Z})$의 원소를 고정하므로 정수 $c_k$에 대하여 $\sigma\bigl(\sum_k \iota(c_k)\,w_k\bigr) = \sum_k \iota(c_k)\,\sigma(w_k)$이다. 따라서 $\sigma$는 $\mathbb{Z}$-가군의 동형사상 $\mathcal{O}_K \to \mathcal{O}_{\sigma(K)}$를 주고, 가군의 일차독립과 기저의 (6)의 (iv)에 의해 기저를 기저로 보낸다.

**(7)** 수체의 정수환의 (9)에 의해 $\mathcal{O}_K = \mathcal{O}_d$이고, 이차 수체의 정수 기저의 (2)에 의해 $\mathcal{E}_d$는 $\mathbb{Z}$-가군 $\mathcal{O}_d$의 기저이다. 두 항목의 스칼라배는 같다.
:::

## 예시와 반례

:::example[판별식을 줄여 가기]
$K = \iota(\mathbb{Q})(\sqrt{5})$의 기저 $1, \sqrt{5}$에서 시작합시다. 판별식은 $20$입니다. 정수환의 원소 $x = \frac{1 + \sqrt{5}}{2}$의 좌표는 $\frac{1}{2}, \frac{1}{2}$로 정수가 아닙니다. 증명대로 둘째 항을 바꾸면 $\bigl\lfloor \frac{1}{2} \bigr\rfloor = 0$이므로 새 기저는 $1, x$이고, 판별식은 $\bigl(\frac{1}{2}\bigr)^2 \cdot 20 = 5$입니다. 더 줄일 수 있을까요? 정수 기저를 하나 잡고 $1, x$를 그 정수 계수 일차결합으로 쓴 행렬을 $C$라 하면, $5$는 정수 기저의 판별식에 $(\det C)^2$을 곱한 것입니다. $5$를 나누는 자연수의 제곱은 $1$뿐이므로 $(\det C)^2 = 1$이고, (3)의 (ii)에 의해 $1, x$가 이미 정수 기저입니다.
:::

:::example[삼차 수체의 정수 기저]
$c$가 $c^3 = c + 1$인 복소수이고 $K = \iota(\mathbb{Q})(c)$이면, [[discriminant-of-a-basis|수체의 원소의 열의 판별식]]의 예에서 $\operatorname{disc}_K(1, c, c^2) = -23$이었습니다. 정수 기저 $w_1, w_2, w_3$을 잡고 $1, c, c^2$을 그 정수 계수 일차결합으로 쓴 행렬을 $C$라 하면 $-23 = (\det C)^2 \operatorname{disc}_K(w_1, w_2, w_3)$입니다. $23$은 소수이므로 $(\det C)^2 = 1$이고, (3)의 (ii)에 의해 $1, c, c^2$이 정수 기저입니다. $\mathcal{O}_K$의 원소는 $\iota(x) + \iota(y)c + \iota(z)c^2$($x, y, z \in \mathbb{Z}$) 꼴이고, 이 표현은 하나뿐입니다.
:::

:::counterexample[정수성이 없으면 ℤ-기저가 없을 수 있다]
가정 $M \subseteq \mathcal{O}_K$를 빼고 $M = K$로 두면 $M$은 덧셈 부분군이고 $K$의 기저를 품습니다. 그러나 $K$에는 $\mathbb{Z}$-기저가 없습니다. $b_1, \dots, b_l$이 $\mathbb{Z}$-기저라면 $K \ne \{0\}$이므로 $l \ge 1$이고, $\iota\bigl(\tfrac{1}{2}\bigr)b_1 \in K$를 정수 계수로 쓴 식에 $2$를 곱하면 $b_1$의 계수에서 $1 = 2c_1$인 정수 $c_1$이 나와 모순입니다. 증명은 (1)의 (i)에서 멈춥니다. 기저 $a_1, \dots, a_n$의 첫 항을 $\iota\bigl(\tfrac{1}{m}\bigr)a_1$로 바꾸면 판별식이 $\frac{1}{m^2}$배가 되어, 절댓값이 가장 작은 기저가 없습니다.
:::

:::counterexample[기저를 품지 않으면 길이가 짧아질 수 있다]
$K = \iota(\mathbb{Q})(\sqrt{2})$에서 $M = \iota(\mathbb{Z})$는 $\mathcal{O}_K$에 포함되는 덧셈 부분군이지만 $K$의 기저를 품지 않습니다. $1$이 $M$의 $\mathbb{Z}$-기저이므로 길이는 $2$가 아니라 $1$입니다. (5)에서 $\{0\}$을 뺀 것도 같은 까닭입니다. $\{0\}$의 $\mathbb{Z}$-기저는 길이가 $0$인 열입니다.
:::

## 확인 질문

:::check[차수가 1 인 수체의 정수 기저는 무엇일까요?]
$K = \iota(\mathbb{Q})$이고 $\mathcal{O}_K = \iota(\mathbb{Z})$이므로 정수 기저는 길이가 $1$인 열 $1$과 $-1$입니다. $\operatorname{disc}_K(\iota(q)) = q^2$이므로 $0$이 아닌 정수 $q$ 가운데 $|q| = 1$일 때 판별식이 가장 작습니다.
:::

:::check[정수 기저의 순서를 바꾸거나 한 항의 부호를 바꾸면 여전히 정수 기저일까요?]
그렇습니다. 바꿈 행렬의 행렬식이 $1$이거나 $-1$이므로 판별식이 그대로이고, (3)의 (ii)에 의해 정수 기저입니다. 한 항에 다른 항의 정수배를 더해도 마찬가지입니다. 그래서 $n \ge 2$이면 정수 기저는 무한히 많습니다.
:::

:::check[아이디얼 ι(2)𝒪_K 의 ℤ-기저를 하나 적을 수 있을까요?]
$w_1, \dots, w_n$이 정수 기저이면 $\iota(2)w_1, \dots, \iota(2)w_n$이 $\mathbb{Z}$-기저입니다. $\iota(2)$를 곱하는 것이 $\mathcal{O}_K$에서 $\iota(2)\mathcal{O}_K$로의 $\mathbb{Z}$-가군의 동형사상이기 때문입니다. 판별식은 정수 기저의 판별식의 $2^{2n}$배입니다.
:::
