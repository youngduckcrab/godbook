---
title: 제1종 스털링 수
title_en: Stirling Numbers of the First Kind
aliases: [제일종 스털링 수, 첫째 종류의 스털링 수, 부호 없는 제1종 스털링 수, 궤도의 개수가 정해진 치환의 수, "s(n, k)", Stirling number of the first kind, signed Stirling number, unsigned Stirling number, Stirling cycle number]
kind: definition
field: combinatorics
msc: ["05A05", "11B73"]
level: undergrad
summary: 원소가 n 개인 집합의 치환 가운데 궤도가 k 개인 것의 수에 부호 (−1)^(n−k)를 붙인 것을 제1종 스털링 수 s(n, k)라 정의하고, 점화식 s(n + 1, k) = s(n, k − 1) − ns(n, k), 절댓값을 k 에 대해 모두 더하면 n! 이라는 것, 끝의 값, 그리고 s(n, k)가 내림 곱 다항식 X(X − 1)⋯(X − n + 1)의 계수이고 절댓값이 올림 곱 다항식의 계수라는 것을 증명한다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, image-and-preimage, inverse-function, composition-preserves-injectivity-and-surjectivity, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, even-and-odd, prime-number, well-ordering-principle, prime-power-divisors, factorial-from-zero, real-number-arithmetic, absolute-value, binomial-coefficient, symmetric-group, order-of-symmetric-group, orbits-of-a-permutation, cycle-permutation, transposition-changes-orbit-count, number-groups, finite-sums-in-a-ring, polynomial-ring, evaluation-homomorphism, sum-over-a-finite-set, counting-by-fibres, number-of-injections, number-of-subsets-of-given-size, falling-power-polynomial]
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.8 Stirling numbers, 순환에 관한 설명, Definition 1.8.2 와 그 뒤의 값, p.39, Theorem 1.8.3, Corollary 1.8.4 와 표, p.40, 행렬의 예와 Exercises 1.8 의 1–5번, p.42, 12번, p.43"
    checked: original
    note: "Definition 1.8.2 는 s(n, k)를 [n] 의 치환 가운데 순환이 정확히 k 개인 것의 수에 (−1)^(n−k)를 곱한 것으로 정하고, 길이가 1 인 순환도 센다. 정의 앞의 글은 (1, 3, 5)(2, 4)(6)의 순환이 셋이고 그 가운데 하나가 길이 1 이라고 적는데, 반례 '고정점을 세지 않은 궤도의 개수'와 같은 발상이다. 이 항목의 정의는 출처의 것과 같으며, 이 항목은 순환 대신 궤도의 개수로 적는다(고정점 하나로 이루어진 궤도가 길이 1 인 순환에 해당한다). Theorem 1.8.3 은 부호 없는 수의 점화식을 n 이 혼자 순환을 이루는 경우와 아닌 경우로 나누어 증명하고, 뒤의 경우에는 n 을 순환의 원소 뒤에 끼워 넣는 자리가 n − 1 개라고 센다. 이 항목의 (3)은 같은 나눔을 새 원소의 상에 따라 하고, 끼워 넣기를 호환을 곱하는 것으로 바꾸어 궤도의 개수가 하나 바뀐다는 정리로 증명한다. 정의 뒤의 글은 n ≥ 1 에서 k = n, k > n, k = 1, k = 0 인 부호 없는 수의 값을 적는다((2)와 (5)의 앞부분). 부호 있는 점화식은 Corollary 1.8.4 이고 그 증명은 12번 연습문제이다. 1번과 2번은 k = n − 1 과 k = 1 인 부호 없는 수의 간단한 식을, 3번은 부호 없는 수의 합을, 4번은 부호 있는 수의 합을 묻고, 5번은 내림 곱의 전개를 보이고 올림 곱에서 비슷한 등식을 찾으라고 한다. 이 항목의 (4), (5), (6)과 예시 '부호를 붙여 더한 합'이 이에 해당한다. 부호 있는 수의 표는 p.42 의 행렬의 예에 나오는 것과 같은 수이다. 40쪽의 표 앞에 있는 'just as the Stirling numbers of the first kind do' 는 앞뒤의 내용으로 보아 제2종을 가리키는 말이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Combinatorics/Enumerative/Stirling.lean:53–109 (stirlingFirst, stirlingFirst_succ_succ 82, stirlingFirst_self 93, stirlingFirst_succ_self_left 97, stirlingFirst_one_right 104)"
    checked: original
    note: "출처는 부호 없는 수를 점화식으로 정의하고, 그것이 치환의 수라는 것은 설명 글로만 적는다. 출처의 stirlingFirst n k 는 이 항목의 |s(n, k)|이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
집합, 부분집합, 함수, 합성, 전단사, 역함수, 상은 [[set|집합]], [[subset|부분집합]], [[function|함수]], [[function-composition|함수의 합성]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합은 [[finite-set|유한집합]]의 것이고 집합의 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 치환 전체의 집합 $S_A$와 항등치환 $i_A$는 [[symmetric-group|대칭군]]의 것이고, 치환의 궤도 $O_\sigma(x)$는 [[orbits-of-a-permutation|치환의 궤도]], 궤도 전체의 집합 $\operatorname{Orb}(\sigma)$와 궤도의 개수 $|\operatorname{Orb}(\sigma)|$는 [[transposition-changes-orbit-count|호환과 궤도의 개수]]의 것이다. 고정점 하나로 이루어진 궤도도 하나로 센다. $0$ 이상인 지수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]], 계승 $n!$은 [[factorial-from-zero|0부터의 계승]], 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]], 내림 곱 다항식 $X^{\underline{n}}$과 올림 곱 다항식 $X^{\overline{n}}$은 [[falling-power-polynomial|내림 곱 다항식]]의 것이다. 수 $x$에 대한 $|x|$는 [[absolute-value|절댓값]]이다(정수는 [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 실수이다). 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

**궤도가 $k$개인 치환.** $A$가 유한집합이고 $k$가 정수일 때
$$
\begin{aligned}
&\operatorname{Perm}_k(A) \\
&\quad = \{\sigma \in S_A : |\operatorname{Orb}(\sigma)| = k\}
\end{aligned}
$$
로 쓴다. 이 기호는 이 항목 안에서 쓰는 이름이다.

**제1종 스털링 수.** $n$이 $0$ 이상인 정수이고 $k$가 정수일 때 $N = |\operatorname{Perm}_k(\{1, \dots, n\})|$으로 두고, 정수 $s(n, k)$를
$$
s(n, k) = \begin{cases}
N & (n - k\text{가 짝수}), \\
-N & (n - k\text{가 홀수})
\end{cases}
$$
로 정하고 **제1종 스털링 수**(Stirling number of the first kind)라 한다. $k \le n$이면 $s(n, k) = (-1)^{n-k}\, |\operatorname{Perm}_k(\{1, \dots, n\})|$이다. 절댓값 $|s(n, k)|$는 궤도가 $k$개인 $\{1, \dots, n\}$의 치환의 수이고, **부호 없는 제1종 스털링 수**(unsigned Stirling number of the first kind)라 한다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이고 $k$는 정수이다.

1. (잘 정해짐) $A$가 유한집합이면 $\operatorname{Perm}_k(A)$는 유한집합이다. $f : A \to A'$이 전단사이면 $\sigma$에 $f \circ \sigma \circ f^{-1}$을 대응시키는 함수는 $\operatorname{Perm}_k(A)$에서 $\operatorname{Perm}_k(A')$으로의 전단사이다. 따라서 $A$가 원소를 $n$개 가지면 $|\operatorname{Perm}_k(A)| = |s(n, k)|$이다.
2. (범위와 끝) $s(0, 0) = 1$이고, $n \ge 1$이면 $s(n, 0) = 0$이다. $k < 0$이거나 $k > n$이면 $s(n, k) = 0$이다. $s(n, n) = 1$이다.
3. (점화식)
   $$
   \begin{aligned}
   &|s(n + 1, k)| \\
   &\quad = |s(n, k - 1)| + n \cdot |s(n, k)|, \\
   &s(n + 1, k) \\
   &\quad = s(n, k - 1) - n \cdot s(n, k)
   \end{aligned}
   $$
   이다.
4. (합) $\sum_{k=0}^{n} |s(n, k)| = n!$이다.
5. (특별한 값) $n \ge 1$이면 $|s(n, 1)| = (n - 1)!$이고 $|s(n, n - 1)| = C(n, 2)$이다.
6. (내림 곱과 올림 곱의 계수) $\mathbb{Z}[X]$에서
   $$
   \begin{aligned}
   X^{\underline{n}} &= \sum_{k=0}^{n} s(n, k)\, X^k, \\
   X^{\overline{n}} &= \sum_{k=0}^{n} |s(n, k)|\, X^k
   \end{aligned}
   $$
   이다.

(4)의 합은 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 것이고 (6)의 합은 [[polynomial-ring|다항식환]] $\mathbb{Z}[X]$에서의 것이다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합, 차, 곱이 정수라는 것과 모든 정수가 짝수와 홀수 가운데 정확히 하나라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, functions, composition, bijections, inverse functions and images are as in the entries on sets, subsets, functions, composition of functions, injections, surjections and bijections, inverse relations and inverse functions, and images and preimages. Finite sets are as in the entry on finite sets, and the number of elements $|A|$ of a set is as in the entry on the uniqueness of the number of elements. The set $S_A$ of all permutations and the identity $i_A$ are as in the entry on the symmetric group, the orbit $O_\sigma(x)$ of a permutation is as in the entry on orbits of a permutation, and the set of all orbits $\operatorname{Orb}(\sigma)$ and the number of orbits $|\operatorname{Orb}(\sigma)|$ are as in the entry on transpositions and the number of orbits. An orbit consisting of one fixed point is also counted as one. Powers with exponents at least $0$, factorials $n!$, binomial coefficients $C(n, k)$, and the falling and rising factorial polynomials $X^{\underline{n}}$ and $X^{\overline{n}}$ are as in the entries on prime-power divisors, factorials from zero, binomial coefficients, and falling factorial polynomials. For a number $x$, $|x|$ denotes the absolute value (integers are real numbers by (K7) of the entry on real-number arithmetic). The summation symbol is that of the entry on finite sums in a ring.

**Permutations with $k$ orbits.** For a finite set $A$ and an integer $k$ we write
$$
\begin{aligned}
&\operatorname{Perm}_k(A) \\
&\quad = \{\sigma \in S_A : |\operatorname{Orb}(\sigma)| = k\}.
\end{aligned}
$$
This notation is used only in this entry.

**Stirling numbers of the first kind.** For an integer $n \ge 0$ and an integer $k$, put $N = |\operatorname{Perm}_k(\{1, \dots, n\})|$. The integer $s(n, k)$ defined by
$$
s(n, k) = \begin{cases}
N & (n - k \text{ even}), \\
-N & (n - k \text{ odd})
\end{cases}
$$
is called a **Stirling number of the first kind**. If $k \le n$, then $s(n, k) = (-1)^{n-k}\, |\operatorname{Perm}_k(\{1, \dots, n\})|$. The absolute value $|s(n, k)|$ is the number of permutations of $\{1, \dots, n\}$ with $k$ orbits, and is called an **unsigned Stirling number of the first kind**.

The following hold. Below, $n$ is an integer at least $0$ and $k$ is an integer.

1. (Well-definedness) If $A$ is a finite set, then $\operatorname{Perm}_k(A)$ is a finite set. If $f : A \to A'$ is a bijection, then the function sending $\sigma$ to $f \circ \sigma \circ f^{-1}$ is a bijection from $\operatorname{Perm}_k(A)$ to $\operatorname{Perm}_k(A')$. Hence if $A$ has $n$ elements, then $|\operatorname{Perm}_k(A)| = |s(n, k)|$.
2. (Range and ends) $s(0, 0) = 1$, and $s(n, 0) = 0$ if $n \ge 1$. If $k < 0$ or $k > n$, then $s(n, k) = 0$. Also $s(n, n) = 1$.
3. (Recurrences)
   $$
   \begin{aligned}
   &|s(n + 1, k)| \\
   &\quad = |s(n, k - 1)| + n \cdot |s(n, k)|, \\
   &s(n + 1, k) \\
   &\quad = s(n, k - 1) - n \cdot s(n, k).
   \end{aligned}
   $$
4. (Sum) $\sum_{k=0}^{n} |s(n, k)| = n!$.
5. (Special values) If $n \ge 1$, then $|s(n, 1)| = (n - 1)!$ and $|s(n, n - 1)| = C(n, 2)$.
6. (Coefficients of falling and rising factorial polynomials) In $\mathbb{Z}[X]$,
   $$
   \begin{aligned}
   X^{\underline{n}} &= \sum_{k=0}^{n} s(n, k)\, X^k, \\
   X^{\overline{n}} &= \sum_{k=0}^{n} |s(n, k)|\, X^k.
   \end{aligned}
   $$

The sum in (4) is taken in the additive group $(\mathbb{Z}, +)$ (by (1) of the entry on groups of numbers) and the sums in (6) in the polynomial ring $\mathbb{Z}[X]$. In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7) of the entry on the well-ordering principle, and the accepted facts that sums, differences and products of integers are integers and that every integer is exactly one of even and odd.
:::

## 직관

제2종 스털링 수가 사람을 이름 없는 모둠으로 나누는 방법의 수라면, 부호 없는 제1종 스털링 수는 사람을 이름 없는 **둥근 탁자**에 나누어 앉히는 방법의 수입니다. 치환 $\sigma$에서 $\sigma(x)$를 "$x$의 오른쪽에 앉은 사람"으로 읽으면 궤도 하나가 탁자 하나이고, 혼자 앉은 사람은 자기 자신이 오른쪽 사람이므로 고정점입니다.

세 사람이면 모두 혼자인 것이 하나(궤도 셋), 둘이 마주 앉고 하나가 혼자인 것이 셋(궤도 둘), 한 탁자에 셋이 앉는 것이 둘(궤도 하나)입니다. 셋이 앉는 것이 둘인 까닭은 오른쪽으로 도는 차례가 두 가지이기 때문입니다. 그래서 $|s(3, 3)| = 1$, $|s(3, 2)| = 3$, $|s(3, 1)| = 2$이고, 더하면 $3! = 6$입니다.

네 번째 사람이 오면 새 탁자에 혼자 앉거나, 이미 앉은 $n$명 가운데 누군가의 바로 왼쪽에 끼어 앉습니다. 끼어 앉는 자리가 모둠의 수가 아니라 사람의 수만큼 있으므로 점화식 (3)의 둘째 항에는 $k$가 아니라 $n$이 붙습니다.

부호가 왜 필요할까요? $X(X - 1)(X - 2) = X^3 - 3X^2 + 2X$의 계수가 $1$, $-3$, $2$이기 때문입니다. 부호를 붙인 $s(n, k)$가 내림 곱을 거듭제곱으로 펼칠 때의 계수이고, 이 수들은 [[falling-power-polynomial|거듭제곱을 내림 곱으로]] 옮기는 제2종 스털링 수와 짝을 이룹니다. 부호 있는 표는 다음과 같습니다. 빈칸은 $0$입니다.

| $n$ | $k = 0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| $0$ | $1$ | | | | | |
| $1$ | $0$ | $1$ | | | | |
| $2$ | $0$ | $-1$ | $1$ | | | |
| $3$ | $0$ | $2$ | $-3$ | $1$ | | |
| $4$ | $0$ | $-6$ | $11$ | $-6$ | $1$ | |
| $5$ | $0$ | $24$ | $-50$ | $35$ | $-10$ | $1$ |

꼭짓점 $n$개가 모두 이어진 그래프를 색 $m$가지로 올바르게 칠하는 방법은 내림 곱의 값 $m(m - 1) \cdots (m - n + 1)$이므로, 이 표의 한 줄은 뒤의 강의 "부분순서집합과 매트로이드"의 [[chromatic-polynomial|채색다항식]]이 완전그래프에서 갖는 계수이기도 합니다.

:::figure{name="stirling-number-of-the-first-kind" alt="1부터 4까지의 치환 가운데 궤도가 두 개인 열한 개를 화살표로 그린 그림. 4의 상이 4인 줄에 두 개가 있고, 점선 아래에 4의 상이 1, 2, 3인 줄마다 세 개씩 있다."}
$\{1, \dots, n\}$의 치환 $\sigma$ 가운데 궤도가 $k$개인 것을 모두 그렸습니다. 화살표는 $x$에서 $\sigma(x)$로 가고, 화살표로 이어진 한 덩어리가 궤도 하나입니다. 고정점은 자기에게 돌아오는 화살표이고 궤도 하나로 셉니다. $\sigma(n)$(주황 굵은 화살표의 끝)이 같은 것을 한 줄에 두었습니다. 점선 아래의 $n - 1$줄에는 모두 $|s(n - 1, k)|$개씩 있어서, (3)의 점화식에서 $n$ 대신 $n - 1$을 쓴 것이 보입니다.
:::

## 증명

:::idea
(3)은 새 원소 $y$의 상 $a = \sigma(y)$에 따라 치환을 나눈다. $a = y$이면 $y$를 떼어 내고 궤도가 하나 준다. $a \ne y$이면 호환 $(y\ a)$를 왼쪽에 곱해 $y$를 고정점으로 만든다. 이때 궤도가 하나 늘고, 이어서 고정점 $y$를 떼면 하나 줄어 원래의 개수로 돌아온다. (6)은 (3)의 점화식과 내림 곱의 점화식을 맞추는 귀납법이다.
:::

:::hint
$\sigma(y) = a \ne y$이면 $a$는 $y$의 궤도에 있습니다. [[transposition-changes-orbit-count|호환과 궤도의 개수]]의 (3)의 두 경우 가운데 어느 것입니까?
:::

:::hint
(6)에서는 $X^{\underline{n+1}} = X \cdot X^{\underline{n}} - nX^{\underline{n}}$으로 쓰고 $X^k$의 계수를 모으세요.
:::

:::proof
**정의에 관한 확인.** $n - k = 2a$이고 $a \ge 0$이면 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)에 의해 $(-1)^{n-k} = ((-1)^2)^a = 1$이고, $n - k = 2a + 1$이고 $a \ge 0$이면 $(-1)^{n-k} = -1$이다. 그래서 $k \le n$이면 $s(n, k) = (-1)^{n-k} |\operatorname{Perm}_k(\{1, \dots, n\})|$이다. 원소의 개수는 $0$ 이상이므로 [[absolute-value|절댓값]]의 (1)과 (3)에 의해 $|s(n, k)| = |\operatorname{Perm}_k(\{1, \dots, n\})|$이다.

**(1)의 증명.** [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (2)에 의해 $S_A$는 유한집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\operatorname{Perm}_k(A)$도 유한집합이다.

$f : A \to A'$이 전단사이고 $\sigma \in S_A$라 하자. $\sigma' = f \circ \sigma \circ f^{-1}$은 전단사의 합성이므로([[composition-preserves-injectivity-and-surjectivity|합성과 단사, 전사]]) $S_{A'}$의 원소이고, 모든 $x \in A$에서 $\sigma'(f(x)) = f(\sigma(x))$이다. $i$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $0$ 이상인 모든 정수 $i$에서 $\sigma'^i(f(x)) = f(\sigma^i(x))$이다. [[transposition-changes-orbit-count|호환과 궤도의 개수]]의 (1)에 의해 궤도는 $0$ 이상인 지수만으로 정해지므로
$$
O_{\sigma'}(f(x)) = f(O_\sigma(x))
$$
이다. $f$가 전사이므로 $\sigma'$의 궤도는 모두 이 꼴이고, $f$가 단사이므로 $f(O) = f(O')$이면 $O = O'$이다. 곧 $O$에 $f(O)$를 대응시키는 함수 $\operatorname{Orb}(\sigma) \to \operatorname{Orb}(\sigma')$은 전단사이고 두 치환의 궤도의 개수가 같다. 따라서 $\sigma$에 $f \circ \sigma \circ f^{-1}$을 대응시키는 함수는 $\operatorname{Perm}_k(A)$를 $\operatorname{Perm}_k(A')$으로 보낸다. $\tau$에 $f^{-1} \circ \tau \circ f$를 대응시키는 함수는 $f^{-1}$로 만든 같은 꼴의 함수이므로 $\operatorname{Perm}_k(A')$을 $\operatorname{Perm}_k(A)$로 보내고, 두 함수를 어느 차례로 이어도 항등함수이다. 그러므로 둘은 전단사이다.

$A$가 원소를 $n$개 가지면 전단사 $\{1, \dots, n\} \to A$가 있으므로 [[finite-set|유한집합]]의 (F4)에 의해 $|\operatorname{Perm}_k(A)| = |s(n, k)|$이다.

**(2)의 증명.** [[symmetric-group|대칭군]]의 (2)에 의해 $S_\emptyset$의 원소는 $i_\emptyset$ 하나이고 그 궤도는 $0$개이므로 $s(0, 0) = 1$이다. $n \ge 1$이면 원소 $1$의 궤도가 있으므로 궤도가 $0$개인 치환이 없고 $s(n, 0) = 0$이다. 궤도의 개수는 $0$ 이상이고 [[orbits-of-a-permutation|치환의 궤도]]의 (7)에 의해 $n$ 이하이므로, $k < 0$이거나 $k > n$이면 $s(n, k) = 0$이다. 호환과 궤도의 개수의 (2)에 의해 궤도가 $n$개인 치환은 항등치환 하나이므로 $s(n, n) = 1$이다.

**(3)의 증명.** $A = \{1, \dots, n\}$, $y = n + 1$, $B = A \cup \{y\} = \{1, \dots, n + 1\}$로 둔다.

(가) $\rho \in S_B$이고 $\rho(y) = y$이면, 대칭군의 원소의 개수의 (1)의 (ii)에 의해 제한 $\rho|_A$는 $S_A$의 원소이다. 이때 $|\operatorname{Orb}(\rho)| = |\operatorname{Orb}(\rho|_A)| + 1$이다. $x \in A$이면 $0$ 이상인 모든 정수 $i$에서 $(\rho|_A)^i(x) = \rho^i(x)$이므로 호환과 궤도의 개수의 (1)에 의해 $x$의 궤도는 두 치환에서 같다. 치환의 궤도의 (4)에 의해 $O_\rho(y) = \{y\}$이다. 따라서 $\operatorname{Orb}(\rho) = \operatorname{Orb}(\rho|_A) \cup \{\{y\}\}$이고, $\rho|_A$의 궤도는 $A$의 부분집합이므로 $\{y\}$가 아니다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 궤도의 개수가 하나 많다.

함수 $p : \operatorname{Perm}_k(B) \to B$, $p(\sigma) = \sigma(y)$의 섬유를 센다.

(나) $y$ 위의 섬유는 $|s(n, k - 1)|$개의 원소를 갖는다. 대칭군의 원소의 개수의 (1)의 (ii)에 의해 $\rho$에 $\rho|_A$를 대응시키는 함수는 $\{\rho \in S_B : \rho(y) = y\}$에서 $S_A$로의 전단사이고, (가)에 의해 $|\operatorname{Orb}(\rho)| = k$인 것은 정확히 $|\operatorname{Orb}(\rho|_A)| = k - 1$일 때이다. 그래서 $y$ 위의 섬유와 $\operatorname{Perm}_{k-1}(A)$ 사이에 전단사가 있다.

(다) $a \in A$이면 $a$ 위의 섬유는 $|s(n, k)|$개의 원소를 갖는다. $\tau = (y\ a)$([[cycle-permutation|호환]])로 둔다. 대칭군의 원소의 개수의 (1)의 (iii)에 의해 $\sigma$에 $\tau\sigma$를 대응시키는 함수는 $\{\sigma \in S_B : \sigma(y) = a\}$에서 $\{\rho \in S_B : \rho(y) = y\}$로의 전단사이다. $\sigma(y) = a$이면 $a = \sigma(y) \in O_\sigma(y)$이고 $a \ne y$이므로 호환과 궤도의 개수의 (3)의 (i)에 의해 $|\operatorname{Orb}(\tau\sigma)| = |\operatorname{Orb}(\sigma)| + 1$이다. $\tau\sigma$는 $y$를 고정하므로 (가)에 의해 $|\operatorname{Orb}((\tau\sigma)|_A)| = |\operatorname{Orb}(\sigma)|$이다. 따라서 $\sigma$에 $(\tau\sigma)|_A$를 대응시키는 함수는 $a$ 위의 섬유에서 $\operatorname{Perm}_k(A)$로의 전단사이다.

[[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|\operatorname{Perm}_k(B)|$는 섬유의 원소의 개수를 $B$ 위에서 더한 것이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (iii), (4)의 (iv), (5)의 (i)로 $y$의 항과 $A$의 항을 나누어 더하면 $|s(n + 1, k)| = |s(n, k - 1)| + n \cdot |s(n, k)|$이다.

부호 있는 점화식. $n - (k - 1)$은 $(n + 1) - k$와 같은 수이고, $n - k$는 이보다 $1$ 작으므로 홀짝이 다르다. $(n + 1) - k$가 짝수이면 $s(n + 1, k) = |s(n + 1, k)|$, $s(n, k - 1) = |s(n, k - 1)|$, $s(n, k) = -|s(n, k)|$이므로 첫째 점화식이 곧 둘째 점화식이다. $(n + 1) - k$가 홀수이면 $s(n + 1, k) = -|s(n + 1, k)|$, $s(n, k - 1) = -|s(n, k - 1)|$, $s(n, k) = |s(n, k)|$이므로 첫째 점화식에 $-1$을 곱한 것이 둘째 점화식이다.

**(4)의 증명.** $A = \{1, \dots, n\}$으로 둔다. (2)의 증명에서 본 대로 $S_A$의 모든 원소의 궤도의 개수는 $\{0, \dots, n\}$에 든다. $\sigma$에 $|\operatorname{Orb}(\sigma)|$를 대응시키는 함수 $S_A \to \{0, \dots, n\}$의 $k$ 위의 섬유는 $\operatorname{Perm}_k(A)$이므로, 섬유로 나누어 세기의 (2)와 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $|S_A| = \sum_{k=0}^{n} |s(n, k)|$이다. [[number-of-injections|단사의 개수와 순열의 수]]의 (8)과 (5)의 (i)에 의해 $|S_A| = P(n, n) = n!$이다.

**(5)의 증명.** $n$에 대한 수학적 귀납법이다. (3)과 (2)에 의해 $|s(1, 1)| = |s(0, 0)| + 0 \cdot |s(0, 1)| = 1 = 0!$이다. $n \ge 1$에서 $|s(n, 1)| = (n - 1)!$이면 $|s(n + 1, 1)| = |s(n, 0)| + n \cdot |s(n, 1)| = n \cdot (n - 1)! = n!$이다([[factorial-from-zero|0부터의 계승]]의 (1)).

(2)에 의해 $|s(1, 0)| = 0 = C(1, 2)$이다. $n \ge 1$에서 $|s(n, n - 1)| = C(n, 2)$이면 $|s(n + 1, n)| = |s(n, n - 1)| + n \cdot |s(n, n)| = C(n, 2) + n$이고, $n = C(n, 1)$이므로([[binomial-coefficient|이항계수]]의 (2)) 파스칼 규칙에 의해 이것은 $C(n + 1, 2)$이다.

**(6)의 증명.** $n$에 대한 수학적 귀납법이다. $n = 0$이면 첫째 등식은 $1 = s(0, 0)\, X^0$이다. $n$에서 성립한다고 하자. [[falling-power-polynomial|내림 곱 다항식]]의 (1)의 (i)에 의해
$$
\begin{aligned}
X^{\underline{n+1}} &= X \cdot X^{\underline{n}} - n X^{\underline{n}} \\
&= \sum_{k=0}^{n} s(n, k)\, X^{k+1} \\
&\quad - \sum_{k=0}^{n} n\, s(n, k)\, X^k
\end{aligned}
$$
이다([[finite-sums-in-a-ring|환의 유한 합]]의 (9)). 첫째 합은 첨자를 옮기면(그 항목의 (5)) $\sum_{k=1}^{n+1} s(n, k - 1)\, X^k$이고, $s(n, -1) = 0$이므로 $k = 0$인 항을 더해도 같다. 둘째 합은 $s(n, n + 1) = 0$이므로 $k = n + 1$인 항을 더해도 같다. 항별로 빼면(그 항목의 (6)의 (ii)) $X^k$의 계수는 $s(n, k - 1) - n\, s(n, k)$이고 (3)에 의해 $s(n + 1, k)$이다. 따라서 $X^{\underline{n+1}} = \sum_{k=0}^{n+1} s(n + 1, k)\, X^k$이다.

올림 곱도 $X^{\overline{0}} = 1 = |s(0, 0)|\, X^0$에서 시작한다. $n$에서 성립하면 내림 곱 다항식의 (1)의 (ii)에 의해 $X^{\overline{n+1}} = X \cdot X^{\overline{n}} + n X^{\overline{n}}$이고, 같은 방법으로 첨자를 옮기고 $0$인 항을 더한 뒤 항별로 더하면 $X^k$의 계수는 $|s(n, k - 1)| + n\, |s(n, k)|$이다. (3)에 의해 이것은 $|s(n + 1, k)|$이다.
:::

## 예시와 반례

:::example[궤도가 둘인 네 원소의 치환]
$|s(4, 2)| = |s(3, 1)| + 3 \cdot |s(3, 2)| = 2 + 3 \cdot 3 = 11$입니다. 모두 적어 보면, 궤도의 크기가 $1$과 $3$인 것은 고정점을 고르는 방법 $4$가지에 나머지 셋을 도는 방향 $2$가지를 곱한 $8$개이고, 크기가 $2$와 $2$인 것은 $(1\ 2)(3\ 4)$, $(1\ 3)(2\ 4)$, $(1\ 4)(2\ 3)$의 $3$개입니다. $8 + 3 = 11$입니다. 같은 집합을 둘로 나누는 분할은 $S(4, 2) = 7$개뿐인데, 원소가 셋인 조각 하나마다 도는 방향이 둘이라 치환이 더 많습니다.
:::

:::example[부호를 붙여 더한 합]
$n \ge 2$이면 $\sum_{k=0}^{n} s(n, k) = 0$입니다. (6)의 첫째 등식에 $1$을 대입하면([[evaluation-homomorphism|대입 준동형]]의 (1)과 (2)) 오른쪽은 이 합이고, 왼쪽은 [[falling-power-polynomial|내림 곱 다항식]]의 (2)에 의해 $P(1, n) = 0$이기 때문입니다. $n = 4$이면 $0 - 6 + 11 - 6 + 1 = 0$입니다. 그래서 $n \ge 2$이면 궤도의 개수가 짝수인 치환과 홀수인 치환이 같은 수만큼 있습니다.
:::

:::counterexample[고정점을 세지 않은 궤도의 개수]
$\{1, 2, 3\}$의 호환 $(1\ 2)$를 "순환이 하나인 치환"이라고 적기도 하지만, 이 항목에서 그 궤도는 $\{1, 2\}$와 $\{3\}$의 둘입니다. 고정점을 빼고 세면 궤도가 하나인 치환이 호환 셋과 길이 $3$인 순환치환 둘, 모두 다섯이 되어 $|s(3, 1)| = 2$와 맞지 않습니다.
:::

## 확인 질문

:::check[사람 다섯 명이 이름 없는 둥근 탁자 하나에 둘러앉는 방법은 몇 가지인가? 돌려서 같아지는 것은 같은 방법으로 본다.]
오른쪽 사람을 대응시키는 치환의 궤도가 하나여야 하므로 (5)에 의해 $|s(5, 1)| = 4! = 24$가지입니다.
:::

:::check[올림 곱 다항식 X(X + 1)(X + 2)를 펼치고 (6), (4)와 맞추어 보라.]
$X(X + 1)(X + 2) = X^3 + 3X^2 + 2X$이므로 계수가 $|s(3, 3)| = 1$, $|s(3, 2)| = 3$, $|s(3, 1)| = 2$, $|s(3, 0)| = 0$입니다. $1$을 대입하면 왼쪽은 $1 \cdot 2 \cdot 3 = 6$이고 오른쪽은 계수의 합이므로 (4)의 $3! = 6$이 다시 나옵니다.
:::
