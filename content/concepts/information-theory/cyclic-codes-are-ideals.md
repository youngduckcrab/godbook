---
title: 순환 부호는 아이디얼이다
title_en: Cyclic Codes Are Ideals
aliases: [순환 부호와 아이디얼의 대응, cyclic codes are ideals, "cyclic codes and ideals of F[X]/(X^n - 1)"]
kind: theorem
proof: full
field: information-theory
msc: ["94B15"]
level: undergrad
summary: 단어를 Xⁿ − 1 로 나눈 나머지류로 옮기는 동형사상으로 보면, Fⁿ 의 부분집합이 순환 부호인 것은 정확히 그 상이 몫환 F[X]/(Xⁿ − 1) 의 아이디얼일 때이다. 따라서 길이 n 인 순환 부호와 이 몫환의 아이디얼은 포함 관계를 지키며 일대일로 대응한다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, ring, field, ring-homomorphism, ideal, quotient-ring, polynomial-ring, degree-of-a-polynomial, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, block-code-and-minimum-distance, block-code-examples, linear-code, linear-code-examples, cyclic-shift-and-cyclic-code, vectors-as-residues-mod-xn-minus-one]
sources:
  - ref: judson-abstract-algebra
    loc: "22.2절 Polynomial Codes, Theorem 22.16, p.284"
    checked: original
    note: "출처 Theorem 22.16 은 ℤ₂ⁿ 의 선형 부호 C 가 cyclic 인 것은 정확히 C 가 R_n 의 ideal 일 때라고 진술한다(출처는 앞 문단에서 ℤ₂ⁿ 과 R_n 의 원소를 동일시한다). 출처의 증명은 ⇒ 에서 tf(t) ∈ C 로부터 모든 k 에서 t^k f(t) ∈ C 이고 그 일차결합으로 p(t)f(t) ∈ C 를 얻고, ⇐ 에서 tf(t) ∈ C 를 쓴다. 이 항목의 (1)의 증명도 같은 길이며, 거듭제곱은 귀납으로, 일차결합은 다항식의 계수로 쓴 꼴로 적는다. 출처의 진술은 선형 부호를 가정하지만 이 항목의 (1)은 Fⁿ 의 아무 부분집합에서 진술한다. 출처는 정리 뒤에서 'knowing the ideals of R_n is equivalent to knowing the linear cyclic codes in ℤ₂ⁿ' 이라고 적는다. 이 항목의 (2)는 이것을 일대일 대응과 포함 관계로 진술해 증명한다. 출처 진술의 Z[x]/⟨xⁿ − 1⟩ 은 ℤ₂[x]/⟨xⁿ − 1⟩ 이어야 하고, ⇐ 의 증명은 ℤ₂[x]/⟨xⁿ + 1⟩ 이라 적으며(ℤ₂ 에서는 같은 아이디얼이다), tf(t) 를 (a_1, …, a_{n−1}, a_0) 이라 적어 같은 쪽 앞 문단의 tf(t) = a_{n−1} + a_0t + ⋯ + a_{n−2}t^{n−1} 과 자리옮김의 방향이 반대이다(PDF 를 그림으로 보아 확인했다)."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
몫환 $\mathcal{R}_n$, 표준 준동형 $\pi_n$, 단어의 다항식 $\operatorname{pol}$, 동형사상 $\lambda_n : F^n \to \mathcal{R}_n$은 [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]의 것이고, 순환 자리옮김 $\operatorname{cyc}$와 순환 부호는 [[cyclic-shift-and-cyclic-code|순환 자리옮김과 순환 부호]]의 것이며, 유한체와 선형 부호는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]와 [[linear-code|선형 부호]]의 것이다. 아이디얼은 [[ideal|아이디얼]]의 것이고, 함수 $f$에 의한 부분집합 $S$의 상 $f(S)$와 부분집합 $Y$의 역상 $f^{-1}(Y)$는 [[image-and-preimage|상과 역상]]의 것이다.

아래에서 $F$는 유한체이고 $n$은 자연수이다.

1. (판정) $F^n$의 부분집합 $C$가 $F$ 위의 길이 $n$인 순환 부호인 것은 정확히 $\lambda_n(C)$가 환 $\mathcal{R}_n$의 아이디얼일 때이다.
2. (일대일 대응)
   - (i) $J$가 $\mathcal{R}_n$의 아이디얼이면 $\lambda_n^{-1}(J)$는 $F$ 위의 길이 $n$인 순환 부호이고 $\lambda_n(\lambda_n^{-1}(J)) = J$이다. $C$가 $F$ 위의 길이 $n$인 순환 부호이면 $\lambda_n^{-1}(\lambda_n(C)) = C$이다.
   - (ii) 따라서 $C$에 $\lambda_n(C)$를 대응시키는 함수는 $F$ 위의 길이 $n$인 순환 부호 전체의 집합에서 $\mathcal{R}_n$의 아이디얼 전체의 집합으로의 전단사이고, 그 역함수는 $J$에 $\lambda_n^{-1}(J)$를 대응시킨다.
   - (iii) 순환 부호 $C$, $D$에 대하여 $C \subseteq D$인 것은 정확히 $\lambda_n(C) \subseteq \lambda_n(D)$일 때이다.
   - (iv) $\lambda_n(\{0\}) = \{\pi_n(0)\}$이고 $\lambda_n(F^n) = \mathcal{R}_n$이다.
3. (다항식을 곱해도 부호어) $C$가 $F$ 위의 길이 $n$인 순환 부호이고 $c \in C$, $h \in F[X]$이면 $\lambda_n(z) = \pi_n(h)\lambda_n(c)$인 단어 $z$는 $C$에 속한다. 곧 $h \operatorname{pol}(c)$를 $X^n - 1$로 나눈 나머지는 $C$의 어떤 부호어의 다항식이다.
:::

:::english
Let $F$ be a finite field and $n$ a natural number, and let $\lambda_n : F^n \to \mathcal{R}_n = F[X]/(X^n - 1)F[X]$ be the isomorphism of the previous entry.

1. (Criterion) A subset $C \subseteq F^n$ is a cyclic code of length $n$ over $F$ if and only if $\lambda_n(C)$ is an ideal of the ring $\mathcal{R}_n$.
2. (Bijection) (i) If $J$ is an ideal of $\mathcal{R}_n$, then $\lambda_n^{-1}(J)$ is a cyclic code and $\lambda_n(\lambda_n^{-1}(J)) = J$; if $C$ is a cyclic code, then $\lambda_n^{-1}(\lambda_n(C)) = C$. (ii) Hence the map sending $C$ to $\lambda_n(C)$ is a bijection from the set of cyclic codes of length $n$ over $F$ onto the set of ideals of $\mathcal{R}_n$, whose inverse sends $J$ to $\lambda_n^{-1}(J)$. (iii) For cyclic codes, $C \subseteq D$ iff $\lambda_n(C) \subseteq \lambda_n(D)$. (iv) $\lambda_n(\{0\}) = \{\pi_n(0)\}$ and $\lambda_n(F^n) = \mathcal{R}_n$.
3. (Multiplying by a polynomial) If $C$ is cyclic, $c \in C$ and $h \in F[X]$, then the word $z$ with $\lambda_n(z) = \pi_n(h)\lambda_n(c)$ lies in $C$; that is, the remainder of $h \operatorname{pol}(c)$ modulo $X^n - 1$ is the polynomial of a codeword.
:::

## 직관

순환 부호의 두 조건은 아이디얼의 두 조건과 짝을 이룹니다. 선형 부호라는 것은 더하기와 스칼라배에 닫혀 있다는 것이고, 순환이라는 것은 $\pi_n(X)$를 곱하는 것에 닫혀 있다는 것입니다([[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]의 (3)). $\pi_n(X)$를 곱하는 것에 닫혀 있으면 $\pi_n(X)$를 여러 번 곱하는 것, 곧 $\pi_n(X^j)$를 곱하는 것에도 닫혀 있고, 다시 더하기와 스칼라배를 섞으면 아무 다항식의 잉여류 $\pi_n(h)$를 곱하는 것에 닫혀 있습니다. 이것이 아이디얼의 흡수 조건입니다.

거꾸로 아이디얼은 덧셈에 닫혀 있고, 상수의 잉여류 $\pi_n(\alpha)$와 $\pi_n(X)$를 곱하는 것에 닫혀 있으므로 스칼라배와 자리옮김에 닫혀 있습니다. 이 방향에서는 선형이라는 것도 아이디얼 조건에서 나오므로, (1)은 처음부터 선형 부호를 가정하지 않고 $F^n$의 아무 부분집합에서 진술합니다.

## 증명

:::idea
⇒는 $\pi_n(X^j)$를 곱하는 것에 닫혀 있음을 귀납으로 보이고, 아무 다항식을 $X^j$들의 일차결합으로 적는다. ⇐는 $\lambda_n$이 단사라는 것으로 $\mathcal{R}_n$ 안의 닫힘을 $F^n$ 안의 닫힘으로 옮긴다. (2)는 $\lambda_n$이 전단사라는 것에서 나온다.
:::

:::hint[1]
$J = \lambda_n(C)$이고 $u \in J$이면 $\pi_n(X^{j+1})u = \pi_n(X)\bigl(\pi_n(X^j)u\bigr)$이다.
:::

:::hint[2]
$\lambda_n(c) + \lambda_n(c') = \lambda_n(c + c')$가 $J = \lambda_n(C)$에 속하면, $\lambda_n$이 단사이므로 $c + c' \in C$이다.
:::

:::proof
$J = \lambda_n(C)$로 둔다. [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]을 "대응"으로 줄여 부른다. 대응의 (2)의 (ii)에 의해 $\lambda_n$은 동형사상이다.

**준비.** $x \in F^n$이면 $x \in C$인 것은 정확히 $\lambda_n(x) \in J$일 때이다. $x \in C$이면 $\lambda_n(x) \in J$는 상의 정의이고, 거꾸로 $\lambda_n(x) \in J$이면 $\lambda_n(x) = \lambda_n(c)$인 $c \in C$가 있으며 $\lambda_n$이 단사이므로 $x = c \in C$이다.

**(1), ⇒.** $C$가 순환 부호라 하자. [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $0 \in C$이고 $C$는 덧셈, 뺄셈, 스칼라배에 닫혀 있다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\pi_n(0) = \lambda_n(0) \in J$이고, $c, c' \in C$이면 $\lambda_n(c) - \lambda_n(c') = \lambda_n(c - c') \in J$이며, $\alpha \in F$이면 $\alpha\lambda_n(c) = \lambda_n(\alpha c) \in J$이다. 따라서 $J$는 덧셈군 $(\mathcal{R}_n, +)$의 부분군이고 스칼라배에 닫혀 있다.

$u \in J$이면 모든 $0$ 이상인 정수 $j$에서 $\pi_n(X^j)u \in J$임을 $j$에 대한 귀납으로 보인다. $j = 0$이면 $\pi_n(X^0)u = \pi_n(1)u = u$이다. $\pi_n(X^j)u \in J$라 하면 $\pi_n(X^j)u = \lambda_n(c')$인 $c' \in C$가 있고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i), $\pi_n$이 환 준동형이라는 것, 대응의 (3)의 (ii)에 의해
$$
\begin{aligned}
\pi_n(X^{j+1})u &= \pi_n(X)\bigl(\pi_n(X^j)u\bigr) \\
&= \pi_n(X)\lambda_n(c') \\
&= \lambda_n(\operatorname{cyc} c')
\end{aligned}
$$
이다. $C$가 순환 부호이므로 $\operatorname{cyc} c' \in C$이고, 따라서 $\pi_n(X^{j+1})u \in J$이다.

이제 $r \in \mathcal{R}_n$이고 $u \in J$라 하자. $r = \pi_n(h)$인 $h \in F[X]$가 있다([[quotient-ring|몫환]]의 (5)에 의해 $\pi_n$은 전사이다). $h = 0$이면 $ru = \pi_n(0) \in J$이다. $h \ne 0$이고 $N = \deg h$이면 [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $h = \sum_{j=0}^{N} a_j X^j$($a_j = \operatorname{coef}_j(h)$)이다. $\pi_n$이 환 준동형이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7), (9)와 대응의 (4)에 의해
$$
\begin{aligned}
ru &= \sum_{j=0}^{N} \pi_n(a_j)\,\pi_n(X^j)\,u \\
&= \sum_{j=0}^{N} a_j \bigl(\pi_n(X^j)u\bigr)
\end{aligned}
$$
이다. 각 항의 괄호 안은 위의 귀납에 의해 $J$에 속하고, $J$는 스칼라배에 닫힌 덧셈군의 부분군이므로 환의 유한 합의 (8)에 의해 $ru \in J$이다. $\mathcal{R}_n$은 가환환(대응의 (2)의 (i))이므로 $ur = ru \in J$이다. 따라서 $J$는 $\mathcal{R}_n$의 아이디얼이다.

**(1), ⇐.** $J$가 $\mathcal{R}_n$의 아이디얼이라 하자. [[ideal|아이디얼]]의 정의에 의해 $\pi_n(0) \in J$이므로 준비에 의해 $0 \in C$이다. $c, c' \in C$이고 $\alpha \in F$이면, $\lambda_n(c + c') = \lambda_n(c) + \lambda_n(c') \in J$이고, 대응의 (4)에 의해 $\lambda_n(\alpha c) = \pi_n(\alpha)\lambda_n(c) \in J$이며, 대응의 (3)의 (ii)에 의해 $\lambda_n(\operatorname{cyc} c) = \pi_n(X)\lambda_n(c) \in J$이다. 준비에 의해 $c + c'$, $\alpha c$, $\operatorname{cyc} c$는 $C$에 속한다. 따라서 $C$는 $F^n$의 부분공간, 곧 선형 부호이고([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 부분공간의 정의), $\operatorname{cyc}(C) \subseteq C$이므로 순환 부호이다.

**(2)의 (i).** $\lambda_n$은 전사이므로 $J$가 $\mathcal{R}_n$의 부분집합이면 $\lambda_n(\lambda_n^{-1}(J)) = J$이다. $u \in J$에 대하여 $u = \lambda_n(x)$인 $x$가 있고 $x \in \lambda_n^{-1}(J)$이기 때문이다. $J$가 아이디얼이면 (1)을 $C = \lambda_n^{-1}(J)$에 쓰면 $\lambda_n(C) = J$가 아이디얼이므로 $C$는 순환 부호이다. 또 준비에 의해 $\lambda_n^{-1}(\lambda_n(C)) = C$이다.

**(2)의 (ii).** (1)에 의해 $C$에 $\lambda_n(C)$를 대응시키는 것은 순환 부호 전체의 집합에서 아이디얼 전체의 집합으로의 함수이고, (2)의 (i)에 의해 $J$에 $\lambda_n^{-1}(J)$를 대응시키는 것은 거꾸로의 함수이며 두 합성은 각각 항등함수이다. 따라서 둘은 전단사이고 서로의 역함수이다.

**(2)의 (iii).** $C \subseteq D$이면 $\lambda_n(C) \subseteq \lambda_n(D)$는 상의 정의이다. 거꾸로 $\lambda_n(C) \subseteq \lambda_n(D)$이고 $c \in C$이면 $\lambda_n(c) \in \lambda_n(D)$이므로 준비(를 $D$에 쓴 것)에 의해 $c \in D$이다.

**(2)의 (iv).** $\lambda_n(0) = \pi_n(0)$이고 $\lambda_n$은 전사이다.

**(3).** (1)에 의해 $\lambda_n(C)$는 아이디얼이므로 $\pi_n(h)\lambda_n(c) \in \lambda_n(C)$이고, 준비에 의해 $\lambda_n(z) = \pi_n(h)\lambda_n(c)$인 $z$는 $C$에 속한다. 대응의 (2)의 (iv)에 의해 $\operatorname{pol}(z)$는 $h\operatorname{pol}(c)$를 $X^n - 1$로 나눈 나머지이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[반복 부호가 대응하는 아이디얼]
$F$가 유한체이고 $e = 1 + X + \cdots + X^{n-1} = \operatorname{pol}(\mathbf{1})$이라 합시다($\mathbf{1}$은 모든 좌표가 $1$인 단어). [[linear-code-examples|선형 부호의 예]]의 (1)의 (i)에 의해 반복 부호 $R_n$의 부호어는 $a\mathbf{1}$ ($a \in F$)이므로 $\lambda_n(R_n) = \{\pi_n(a e) : a \in F\}$입니다. $Xe = X + X^2 + \cdots + X^n$을 $X^n - 1$로 나눈 나머지는 $1 + X + \cdots + X^{n-1} = e$이므로 $\pi_n(X)\pi_n(e) = \pi_n(e)$이고, 이 집합이 $\pi_n(X)$를 곱하는 것에 닫혀 있다는 것을 직접 볼 수 있습니다. [[cyclic-shift-and-cyclic-code|순환 자리옮김과 순환 부호]]의 (3)의 (ii)에 의해 $R_n$은 순환 부호이므로, (1)에 의해 이 집합은 $\mathcal{R}_n$의 아이디얼입니다.
:::

:::counterexample[하나의 단어가 생성하는 순환이 아닌 선형 부호]
$F = \mathbb{Z}_2$, $n = 3$에서 $C = \{000, 110\}$은 선형 부호이지만 순환 부호가 아닙니다. 대응하는 집합은 $\lambda_3(C) = \{\pi_3(0), \pi_3(1 + X)\}$이고, $\pi_3(X)\pi_3(1 + X) = \pi_3(X + X^2)$은 단어 $011$에 대응하므로 이 집합에 없습니다. (1)과 맞게 $\lambda_3(C)$는 아이디얼이 아닙니다.
:::

:::counterexample[곱셈에 닫혀 있지만 아이디얼이 아닌 부분집합]
$F = \mathbb{Z}_2$, $n = 3$에서 $C = \{000, 100\}$이면 $\lambda_3(C) = \{\pi_3(0), \pi_3(1)\}$입니다. 이 집합은 덧셈과 곱셈에 닫혀 있어 $\mathcal{R}_3$의 부분환이지만, $\pi_3(X)\pi_3(1) = \pi_3(X)$가 이 집합에 없으므로 아이디얼이 아닙니다. 실제로 $\operatorname{cyc}(100) = 010 \notin C$입니다. 아이디얼의 조건에서 쓰이는 것은 곱셈에 닫혀 있다는 것이 아니라 $\mathcal{R}_n$의 아무 원소를 곱해도 남는다는 흡수입니다.
:::

## 확인 질문

:::check[단어 $e_1 = (1, 0, \dots, 0)$을 품는 순환 부호는 무엇인가?]
$\lambda_n(e_1) = \pi_n(1)$은 $\mathcal{R}_n$의 단위원이므로, $e_1$을 품는 순환 부호 $C$에서 아이디얼 $\lambda_n(C)$가 단위원을 품습니다. [[ideal|아이디얼]]의 (4)에 의해 $\lambda_n(C) = \mathcal{R}_n$이고, (2)에 의해 $C = F^n$입니다.
:::

:::check[$F = \mathbb{Z}_2$, $n = 3$에서 순환 부호 $\{000, 111\}$의 부호어 $111$에 $h = 1 + X$의 잉여류를 곱하면 어느 단어가 나오는가?]
$(1 + X)(1 + X + X^2) = 1 + X^3$이고 이것을 $X^3 - 1$로 나눈 나머지는 $0$입니다(이진에서 $1 + 1 = 0$). 따라서 단어 $000$이 나오고, (3)과 맞게 부호어입니다.
:::
