---
title: 조합 대수
title_en: Combinatory Algebra
aliases: [조합 대수의 조합 완전성, 적용 구조, combinatory algebra, applicative structure, combinatory completeness]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 이항연산 하나가 있는 집합에서 원소와 변수로 적을 수 있는 함수가 모두 원소 하나로 나타나는 것은, 𝐊와 𝐒의 등식을 만족하는 두 원소가 있는 것과 같다. 그런 집합은 원소가 둘 이상이면 무한집합이고 연산이 교환적이지도 결합적이지도 않다. 조합항을 약한 동치로, 람다 항을 베타 동치로 묶은 집합이 그 예이고, 약한 동치는 모든 조합 대수에서 값이 같다는 것과 일치한다.
requires: [combinatory-term-and-weak-reduction, weak-reduction-is-confluent, beta-reduction, church-rosser-theorem, named-abstraction, lambda-term, closure-under-operations, string-of-symbols, number-of-functions, binary-operation, equivalence-relation, operation-on-equivalence-classes, equivalence-classes-equal-iff-related, finite-set, subset-of-finite-set, natural-numbers-are-infinite, recursion-theorem, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "5.1절 Applicative structures, p.39–40; 5.2절 Combinatory completeness, 조합 완전성의 Definition 과 Theorem 5.1, p.40–42; 5.3절 Combinatory algebras, Definition 과 Example 5.4–5.6, p.42–43"
    checked: original
    note: "출처는 다항식을 형식적인 식으로 정하고 그 값을 따로 정하며, 이 항목은 처음부터 함수로 정한다. (1)의 증명은 Theorem 5.1 의 것과 줄거리가 같다. 출처는 s 와 k 를 조합 대수의 자료에 넣고, 이 항목은 있다는 것만 요구한다. (2)의 (i)와 (ii)는 5.2절 Example 5.2 (a)와 (c)(p.41)이다. '제곱하는 원소'의 sii 는 Example 5.2 (d)(p.41)의 것이다. '원소가 하나인 조합 대수'는 Example 5.4 이고, (4)의 두 예는 Example 5.5 와 5.6 이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 조합항과 순수한 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
기호열과 그 길이, 늘어놓아 쓰기는 [[string-of-symbols|기호열]]의 것이고, $A^{\{1, \dots, n\}}$은 $A$의 원소의 길이 $n$인 열 전체의 집합이다([[number-of-functions|함수의 개수]]). 연산에 대한 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것, $\mathrm{CL}$, $\mathbf{S}$, $\mathbf{K}$, $=_{\mathrm{w}}$는 [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 것, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, $\mathsf{S}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것이고, $\Lambda$는 [[lambda-term|람다 항]] 전체의 집합이다. 수는 $0$ 이상인 정수이다.

$A$가 집합이고 $\cdot$가 $A$ 위의 [[binary-operation|이항연산]]이라 하자. $a \cdot b$를 $ab$로 줄여 쓰고 왼쪽부터 묶는다. 곧 $abc = (ab)c$이고, 결합법칙은 가정하지 않는다. $A$의 원소의 열 $\langle a_1, \dots, a_n \rangle$에 대하여 $aa_1 \cdots a_n$은 $a$를 $a_1, \dots, a_n$에 차례로 적용한 원소이고, $n = 0$이면 $a$이다.

**적용 다항함수.** 수 $n$에 대하여 $A^{\{1, \dots, n\}}$에서 $A$로의 함수 가운데 다음 두 종류를 생각한다. $1 \le i \le n$일 때 $\langle a_1, \dots, a_n \rangle$에서 값이 $a_i$인 **사영**과, $c \in A$일 때 값이 늘 $c$인 **상수함수**이다. 이 함수들의 집합의, 두 함수 $f$, $g$에 $\vec{a}$에서의 값이 $f(\vec{a})g(\vec{a})$인 함수를 주는 연산에 대한 닫힘을 $\operatorname{AP}_n(A)$로 쓰고, 그 원소를 $n$변수 **적용 다항함수**(applicative polynomial function)라 한다.

**조합 대수.** 모든 $x, y, z \in A$에서
$$
\begin{gathered}
kxy = x, \\
sxyz = xz(yz)
\end{gathered}
$$
인 $k, s \in A$가 있으면 $(A, \cdot)$를 **조합 대수**(combinatory algebra)라 한다. 이런 $k$, $s$의 순서쌍 $(k, s)$를 $(A, \cdot)$의 **조합 쌍**이라 하자.

다음이 성립한다.

1. (조합 완전성) $(A, \cdot)$가 조합 대수인 것은 정확히, 모든 수 $n$과 모든 $t \in \operatorname{AP}_n(A)$에 대하여, 모든 $a_1, \dots, a_n \in A$에서
   $$aa_1 \cdots a_n = t(\langle a_1, \dots, a_n \rangle)$$
   인 $a \in A$가 있을 때이다.
2. $(k, s)$가 조합 쌍이고 $i = skk$라 하자. 모든 $x, y \in A$에서 다음이 성립한다. (i) $ix = x$이다. (ii) $kixy = y$이다.
3. (원소가 둘 이상일 때) 조합 대수 $(A, \cdot)$의 원소가 둘 이상이고 $(k, s)$가 조합 쌍이면 다음이 성립한다.
   - (i) $k \ne s$이다.
   - (ii) $\cdot$는 교환법칙을 만족하지 않는다.
   - (iii) $\cdot$는 결합법칙을 만족하지 않는다.
   - (iv) $\cdot$의 항등원은 없다.
   - (v) $A$는 무한집합이다.
4. (두 예) $\mathrm{CL}/{=_{\mathrm{w}}}$는 $[M][N] = [MN]$인 이항연산으로 조합 대수이고 $([\mathbf{K}], [\mathbf{S}])$가 조합 쌍이다. $\Lambda/{=_\beta}$도 $[M][N] = [MN]$인 이항연산으로 조합 대수이고 $([\mathsf{K}], [\mathsf{S}])$가 조합 쌍이다. 둘 다 원소가 둘 이상이다.
5. (조합항의 값) $(k, s)$가 조합 대수 $(A, \cdot)$의 조합 쌍이고 $\rho : \mathbb{Z}_{\ge 0} \to A$가 함수이면, 함수 $\operatorname{val} : \mathrm{CL} \to A$로서 모든 수 $n$과 조합항 $M$, $N$에서
   $$
   \begin{gathered}
   \operatorname{val}(v_n) = \rho(n), \\
   \operatorname{val}(\mathbf{K}) = k, \quad \operatorname{val}(\mathbf{S}) = s, \\
   \operatorname{val}(MN) = \operatorname{val}(M)\operatorname{val}(N)
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. 조합항 $M$, $N$이 약한 동치인 것은 정확히 모든 조합 대수 $(A, \cdot)$와 그 조합 쌍 $(k, s)$와 함수 $\rho : \mathbb{Z}_{\ge 0} \to A$에서 $\operatorname{val}(M) = \operatorname{val}(N)$일 때이다.
:::

:::english
Strings, their lengths and the notation listing their entries are as in "string of symbols", and $A^{\{1, \dots, n\}}$ is the set of all sequences of length $n$ of elements of $A$. Closure under operations is as in (7) of "closure under rules", $\mathrm{CL}$, $\mathbf{S}$, $\mathbf{K}$, $=_{\mathrm{w}}$ are as in "combinatory terms and weak reduction", $=_\beta$ is as in "beta reduction", and $\mathsf{S}$, $\mathsf{K}$ are as in "named abstraction", and $\Lambda$ is the set of all lambda terms. A number is an integer that is at least $0$.

Let $A$ be a set and $\cdot$ a binary operation on $A$. We write $ab$ for $a \cdot b$ and group to the left: $abc = (ab)c$, and associativity is not assumed. For a sequence $\langle a_1, \dots, a_n \rangle$ of elements of $A$, $aa_1 \cdots a_n$ is the element obtained by applying $a$ to $a_1, \dots, a_n$ in turn; it is $a$ if $n = 0$.

**Applicative polynomial functions.** For a number $n$ consider the following two kinds of functions from $A^{\{1, \dots, n\}}$ to $A$: for $1 \le i \le n$ the **projection** whose value at $\langle a_1, \dots, a_n \rangle$ is $a_i$, and for $c \in A$ the **constant function** with value $c$. The closure of the set of these functions under the operation that assigns to two functions $f$, $g$ the function with value $f(\vec{a})g(\vec{a})$ at $\vec{a}$ is written $\operatorname{AP}_n(A)$, and its elements are the **applicative polynomial functions** in $n$ variables.

**Combinatory algebras.** If there are $k, s \in A$ such that, for all $x, y, z \in A$,
$$
\begin{gathered}
kxy = x, \\
sxyz = xz(yz),
\end{gathered}
$$
then $(A, \cdot)$ is a **combinatory algebra**. An ordered pair $(k, s)$ of such elements is called a **combinator pair** of $(A, \cdot)$.

The following hold.

1. (Combinatory completeness) $(A, \cdot)$ is a combinatory algebra exactly when, for every number $n$ and every $t \in \operatorname{AP}_n(A)$, there is $a \in A$ such that, for all $a_1, \dots, a_n \in A$,
   $$aa_1 \cdots a_n = t(\langle a_1, \dots, a_n \rangle).$$
2. Let $(k, s)$ be a combinator pair and $i = skk$. For all $x, y \in A$ the following hold. (i) $ix = x$. (ii) $kixy = y$.
3. (At least two elements) If a combinatory algebra $(A, \cdot)$ has at least two elements and $(k, s)$ is a combinator pair, then the following hold.
   - (i) $k \ne s$.
   - (ii) $\cdot$ is not commutative.
   - (iii) $\cdot$ is not associative.
   - (iv) $\cdot$ has no identity element.
   - (v) $A$ is an infinite set.
4. (Two examples) $\mathrm{CL}/{=_{\mathrm{w}}}$ is a combinatory algebra under the binary operation with $[M][N] = [MN]$, and $([\mathbf{K}], [\mathbf{S}])$ is a combinator pair. $\Lambda/{=_\beta}$ is also a combinatory algebra under the binary operation with $[M][N] = [MN]$, and $([\mathsf{K}], [\mathsf{S}])$ is a combinator pair. Both have at least two elements.
5. (Values of combinatory terms) If $(k, s)$ is a combinator pair of a combinatory algebra $(A, \cdot)$ and $\rho : \mathbb{Z}_{\ge 0} \to A$ is a function, then there is exactly one function $\operatorname{val} : \mathrm{CL} \to A$ such that, for all numbers $n$ and combinatory terms $M$, $N$,
   $$
   \begin{gathered}
   \operatorname{val}(v_n) = \rho(n), \\
   \operatorname{val}(\mathbf{K}) = k, \quad \operatorname{val}(\mathbf{S}) = s, \\
   \operatorname{val}(MN) = \operatorname{val}(M)\operatorname{val}(N).
   \end{gathered}
   $$
   Combinatory terms $M$, $N$ are weakly equivalent exactly when $\operatorname{val}(M) = \operatorname{val}(N)$ for every combinatory algebra $(A, \cdot)$, every combinator pair $(k, s)$ of it and every function $\rho : \mathbb{Z}_{\ge 0} \to A$.
:::

## 직관

보통의 대수에서는 원소가 재료이고 함수는 그 밖에 있습니다. 조합 대수에서는 원소가 재료이면서 함수입니다. $ab$를 "$a$라는 함수에 $b$를 넣은 것"으로 읽으면, 원소 하나하나가 $A$에서 $A$로의 함수를 나타냅니다. 도서관의 책 가운데 "다른 책을 받아 책을 내놓는 방법"을 적은 책이 있는 것과 비슷합니다. 책이 곧 방법이고, 방법에 넣는 것도 책입니다.

(1)은 원소와 변수로 적을 수 있는 방법이 모두 도서관 안에 책으로 있는지를 묻고, 책 두 권 $k$와 $s$만 있으면 된다고 답합니다. 증명은 조합항의 괄호 추상화와 같은 생각입니다. 마지막 변수를 없애면서 $k$와 $s$를 하나씩 끼워 넣습니다.

$A$에서 $A$로의 함수를 모두 원소로 나타내라는 것은 아닙니다. 적용 다항함수만 나타내면 됩니다.

(3)은 이런 연산이 익숙한 곱셈과 얼마나 다른지를 말합니다. 군의 연산이나 수의 곱셈처럼 결합법칙이 성립하는 연산은 원소가 하나일 때 말고는 조합 대수가 될 수 없습니다. 유한한 연산표로 적을 수 있는 예도 원소가 하나인 것뿐입니다. (4)의 두 예는 식을 모아 놓고 계산으로 같아지는 것을 묶어 만든 것입니다.

(5)는 두 계산이 맞아떨어진다는 것입니다. 약한 축약의 규칙만으로 이어지는 두 조합항은 어느 조합 대수에서나 값이 같고, 모든 조합 대수에서 값이 같으면 규칙만으로 이어집니다.

## 증명

:::idea
(1)은 변수를 하나 없애는 단계를 되풀이합니다. $n + 1$변수 적용 다항함수 $t$마다, 마지막 변수를 준 결과가 $t$가 되는 $n$변수 적용 다항함수 $t'$이 있음을 보입니다. (3)은 각 성질의 반대를 가정하고 $kxy = x$를 써서 모든 원소가 같다는 것을 끌어냅니다.
:::

:::hint
(3)의 (ii)에서는 $ki = ik$를, (iii)에서는 $(ki)x = k(ix)$를 보세요. 양쪽에 원소를 더 주면 무엇이 되나요?
:::

:::hint
(3)의 (v)에서는 $k$, $kk$, $k(kk)$, …가 모두 다르다는 것을 보이세요. 두 개가 같으면 앞에 붙은 $k$를 벗겨 낼 수 있습니다.
:::

:::proof
조합항과 약한 축약의 진술을 "조합항의 (5)"처럼 인용한다.

**(2)** $ix = skkx = kx(kx) = x$이다. $kixy = iy = y$이다.

**(1)** 먼저 오른쪽이 성립한다고 하자. $\langle x, y \rangle$에서 값이 $x$인 사영은 $\operatorname{AP}_2(A)$의 원소이므로 모든 $x$, $y$에서 $kxy = x$인 $k \in A$가 있다. $\langle x, y, z \rangle$에서 값이 $xz(yz)$인 함수는 사영에서 연산을 세 번 써서 얻으므로 $\operatorname{AP}_3(A)$의 원소이고, $sxyz = xz(yz)$인 $s$가 있다. 따라서 조합 대수이다.

거꾸로 $(k, s)$가 조합 쌍이라 하자.

*사실 가. 모든 수 $n$과 $t \in \operatorname{AP}_{n+1}(A)$에 대하여, 모든 $a_1, \dots, a_{n+1} \in A$에서*
$$
\begin{aligned}
&t'(\langle a_1, \dots, a_n \rangle)a_{n+1} \\
&\quad = t(\langle a_1, \dots, a_{n+1} \rangle)
\end{aligned}
$$
*인 $t' \in \operatorname{AP}_n(A)$가 있다.* 그런 $t'$이 있는 $t$ 전체의 집합이 사영과 상수함수를 모두 갖고 연산에 대해 닫혀 있음을 보이면 닫힘의 (3)에 의해 끝난다. $t$가 $i \le n$인 $i$번째 사영이면 $t'$을 $\langle a_1, \dots, a_n \rangle$에서 값이 $ka_i$인 함수로 두고, $ka_ia_{n+1} = a_i$이다. $t$가 $n + 1$번째 사영이면 $t'$을 값이 $i = skk$인 상수함수로 두고 (2)를 쓴다. $t$가 값이 $c$인 상수함수이면 $t'$은 값이 $kc$인 상수함수이다. $t$의 값이 $f(\vec{a})g(\vec{a})$이고 $f$, $g$에 $f'$, $g'$이 있으면, $t'$을 값이 $sf'(\vec{b})g'(\vec{b})$인 함수로 둔다($\vec{b} = \langle a_1, \dots, a_n \rangle$). 그러면
$$
\begin{aligned}
&sf'(\vec{b})g'(\vec{b})a_{n+1} \\
&= f'(\vec{b})a_{n+1}(g'(\vec{b})a_{n+1}) \\
&= f(\vec{a})g(\vec{a})
\end{aligned}
$$
이다. 네 경우 모두 $t'$은 상수함수와 사영과 $f'$, $g'$에서 연산으로 얻으므로 $\operatorname{AP}_n(A)$의 원소이다.

이제 $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = 0$이면 길이 $0$인 열은 $\varepsilon$ 하나뿐이므로 $a = t(\varepsilon)$이다. $n$에서 성립하고 $t \in \operatorname{AP}_{n+1}(A)$이면, 사실 가의 $t'$에 귀납 가정을 써서 얻은 $a$가
$$aa_1 \cdots a_na_{n+1} = t'(\langle a_1, \dots, a_n \rangle)a_{n+1}$$
을 만족하고 오른쪽은 $t(\langle a_1, \dots, a_{n+1} \rangle)$이다.

**(3)** 각 주장이 틀리면 $A$의 원소가 모두 같다는 것을 보인다. $x$, $y$, $z$, $w$는 $A$의 모든 원소이고 $i = skk$이다.

(i) $k = s$이면 $kxyz = sxyz$이므로 $xz = xz(yz)$이다. $x = ki$를 넣으면 $kiz = i$이므로 $i = i(yz) = yz$이다. $y = kw$를 넣으면 $i = kwz = w$이다. 곧 모든 원소가 $i$이다.

(ii) 교환법칙이 성립하면 $ki = ik = k$이다. $x = kxy = kixy = y$이다.

(iii) 결합법칙이 성립하면 $i = kix = k(ix) = kx$이다. $y = iy = kxy = x$이다.

(iv) $e$가 항등원이면 $ke = k$이므로 $kx = kex = e$이다. $x = kxy = ey = y$이다.

(v) [[recursion-theorem|재귀 정리]]로 $e_1 = k$, $e_{n+1} = ke_n$인 $A$의 원소 $e_n$을 모든 자연수 $n$에서 정한다. $e_{n+1}k = ke_nk = e_n$이다. $n < m$인 자연수에서 $e_n = e_m$이라 하자. 양변을 $k$에 $n - 1$번 적용하면 $e_1 = e_{m-n+1}$이고, $m - n \ge 1$이므로 $c = e_{m-n}$으로 두면 $k = kc$이다. 그러면 $x = kxy = kcxy = cy$이다. 오른쪽은 $x$와 관계없으므로 모든 원소가 $cy$와 같다. 따라서 $A$의 원소가 둘 이상이면 $n$을 $e_n$으로 보내는 함수는 단사이다. $A$가 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\{e_n : n \in \mathbb{N}\}$도 유한집합이고, [[finite-set|유한집합]]의 (F3), (F4)에 의해 $\mathbb{N}$이 유한집합이 되어 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (1)에 어긋난다.

**(4)** 조합항의 (5)에 의해 $=_{\mathrm{w}}$는 [[equivalence-relation|동치관계]]이고 적용은 그것과 호환되므로, [[operation-on-equivalence-classes|동치류 위의 연산]]의 (2)에 의해 $[M][N] = [MN]$인 이항연산이 있다. [[equivalence-classes-equal-iff-related|동치류의 같음]]에 의해 $M =_{\mathrm{w}} N$인 것은 정확히 $[M] = [N]$일 때이다. $\mathbf{K}MN \to_{\mathrm{w}} M$이고 $\mathbf{S}MNP \to_{\mathrm{w}} MP(NP)$이므로 $([\mathbf{K}], [\mathbf{S}])$는 조합 쌍이다. [[weak-reduction-is-confluent|약한 축약의 합류]]의 (3)에 의해 $[\mathbf{S}] \ne [\mathbf{K}]$이다.

$\Lambda$에서도 같다. 베타 축약의 (2)에 의해 $=_\beta$는 동치관계이고 적용은 그것과 호환되며, 베타 축약의 (10)에 의해 $\mathsf{K}MN =_\beta M$, $\mathsf{S}MNP =_\beta MP(NP)$이다. [[church-rosser-theorem|처치–로서 정리]]의 (3)에 의해 $[v_0] \ne [v_1]$이다.

**(5)** $\operatorname{val}$이 하나 있다는 것은 조합항의 (2)이다. $\operatorname{val}(M) = \operatorname{val}(N)$이라는 $\mathrm{CL}$ 위의 관계는 동치관계이고 적용에 맞으며, $\operatorname{val}(\mathbf{K}MN) = k\operatorname{val}(M)\operatorname{val}(N) = \operatorname{val}(M)$이고 $\mathbf{S}$에서도 같으므로 $B_{\mathrm{w}}$를 포함한다. 조합항의 (5)에 의해 $=_{\mathrm{w}}$를 포함한다. 곧 $M =_{\mathrm{w}} N$이면 값이 같다.

거꾸로 모든 곳에서 값이 같다고 하자. (4)의 조합 대수 $\mathrm{CL}/{=_{\mathrm{w}}}$와 조합 쌍 $([\mathbf{K}], [\mathbf{S}])$, $\rho(n) = [v_n]$을 잡는다. $M$을 $[M]$으로 보내는 함수가 $\operatorname{val}$의 등식을 만족하므로 $\operatorname{val}(M) = [M]$이다. 따라서 $[M] = [N]$이고 $M =_{\mathrm{w}} N$이다.
:::

## 예시와 반례

:::example[원소가 하나인 조합 대수]
$A = \{*\}$이고 $** = *$이면 $k = s = *$가 두 등식을 만족합니다. 이 조합 대수에서는 $k = s$이고 연산은 교환법칙과 결합법칙을 만족하며 $*$가 항등원입니다. (3)에서 원소가 둘 이상이라는 조건을 뺄 수 없습니다.
:::

:::example[제곱하는 원소]
조합 대수에서 $x$를 $xx$로 보내는 함수는 $1$변수 적용 다항함수이므로 (1)에 의해 원소 $d$로 나타납니다. 증명을 따라가면 $d = sii$이고, $dx = ix(ix) = xx$입니다. 그러면 모든 원소 $a$에 대하여 $q = s(ka)d$로 두면 $qx = kax(dx) = a(xx)$이고, $x = q$를 넣어 $qq = a(qq)$를 얻습니다. 곧 조합 대수의 모든 원소 $a$에는 $ab = b$인 원소 $b$가 있습니다.
:::

:::counterexample[자연수의 덧셈은 조합 대수가 아니다]
$\mathbb{N}$에 덧셈을 주면 원소가 둘 이상이고 교환법칙이 성립하므로 (3)의 (ii)에 의해 조합 대수가 아닙니다. (1)의 말로 하면 원소로 나타낼 수 없는 적용 다항함수가 있습니다. 값이 늘 $1$인 $1$변수 상수함수가 그 하나입니다. $a + x$가 모든 $x$에서 $1$일 수는 없습니다.
:::

## 확인 질문

:::check[공집합은 조합 대수인가?]
아닙니다. $k$와 $s$가 $A$의 원소여야 하는데 원소가 없습니다. (1)의 오른쪽도 성립하지 않습니다. 정의역이 공집합인 함수는 $1$변수 사영이지만, 그것을 나타낼 $a \in A$가 없습니다.
:::

:::check[조합 쌍 $(k, s)$에서 $k$는 하나로 정해지는가?]
그렇지 않은 예가 있습니다. $\mathrm{CL}/{=_{\mathrm{w}}}$에서 $k' = [\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}]$로 두면 $\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}MN \twoheadrightarrow_{\mathrm{w}} \mathbf{K}MN \to_{\mathrm{w}} M$이므로 $(k', [\mathbf{S}])$도 조합 쌍입니다. $\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$와 $\mathbf{K}$는 서로 다른 정규형이므로 $k' \ne [\mathbf{K}]$입니다.
:::
