---
title: 순환 부호의 차원
title_en: Dimension of a Cyclic Code
aliases: [순환 부호의 기저, 순환 부호의 부호화, dimension of a cyclic code, basis of a cyclic code]
kind: theorem
proof: full
field: information-theory
msc: ["94B15"]
level: undergrad
summary: 길이 n 인 순환 부호의 생성 다항식이 g 이고 k = n − deg g 이면, 부호어의 다항식은 정확히 g 에 영다항식이거나 차수가 k − 1 이하인 다항식을 곱한 것이다. 그래서 순환 부호의 차원은 n − deg g 이고 부호어는 q^k 개이다. k ≥ 1 이면 g 의 계수로 된 단어와 그것을 k − 1 번까지 자리옮김한 단어들이 기저이고, 길이 k 인 단어 a 를 pol(a) 에 g 를 곱한 다항식의 단어로 보내는 함수는 Fᵏ 에서 순환 부호로 가는 선형 동형사상이다.
requires: [set, subset, function, injective-surjective-bijective, ring, field, polynomial-ring, degree-of-a-polynomial, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, block-code-and-minimum-distance, linear-code, block-code-examples, linear-code-examples, evaluation-homomorphism, factor-theorem-for-polynomials, cyclic-shift-and-cyclic-code, vectors-as-residues-mod-xn-minus-one, cyclic-codes-are-ideals, generator-polynomial-of-cyclic-code]
sources:
  - ref: judson-abstract-algebra
    loc: "22.2절 Polynomial Codes, polynomial code 의 정의와 Example 22.15, p.283, Example 22.17, p.284, Proposition 22.18 앞 문단, p.285; 22.2절 BCH Codes 소절의 Example 22.23, p.288; 22.4절 Exercise 10, p.289, Exercise 29, p.290–291"
    checked: original
    note: "출처 p.283 은 차수가 n − k 인 g(x) 를 고정하고 k-튜플 (a_0, …, a_{k−1}) 을 다항식 a_0 + a_1x + ⋯ + a_{k−1}x^{k−1} 로 본 뒤 g(x) 를 곱해 부호화한다(polynomial code). Example 22.15 는 g = 1 + x³ 으로 이 함수 ℤ₂³ → ℤ₂⁶ 가 선형이고, 체 위의 다항식환이 정역이라는 것으로 핵이 {000} 임을 보이며, 1, x, x² 의 상으로 생성 행렬을 얻는다. 이 항목의 (2)는 같은 함수를 생성 다항식에 대하여 아무 유한체 위에서 진술한 것이다. 출처 Example 22.17 은 x⁷ − 1 의 인수 1 + x + x³ 이 생성하는 순환 부호를 '(7, 4)-block code' 라 하고, Example 22.23 은 차수가 8 인 g 의 두 인수가 x¹⁵ − 1 을 나눈다는 것으로 'Since both m1(x) and m2(x) divide x15 − 1, the bch code is a (15, 7)-code' 라고 한다. Proposition 22.18 앞 문단은 xⁿ − 1 = g(x)h(x), g 의 차수가 n − k 일 때 g, xg, … 의 계수를 열로 한 n × k 행렬을 'a generator matrix for the code C with generator polynomial g(t)' 라 한다. 차원이 n − deg g 라는 것은 출처에서 이 예들과, Proposition 22.18 의 G 를 다시 적고 'Prove that G is a generator matrix for C' 라 하는 Exercise 29(a)에 담겨 있다. 출처 p.283 의 polynomial code 의 부호어 'all those polynomials in ℤ₂[x] of degree less than n that are divisible by g(x)' 는 이 항목의 (1)의 꼴이다. 출처의 튜플은 0 부터 번호를 매기고, 이 항목의 단어는 1 부터 번호를 매겨 x_j 를 X^{j−1} 의 계수로 둔다. Exercise 10 은 Rn 의 아이디얼 ⟨t + 1⟩ 이 짝수 무게 단어 전체임을 보이라 한다. 예시 '원소가 셋인 체 위의 길이 4인 순환 부호와 그 기저' 가 생성 다항식 X − 1 의 부호를 좌표의 합이 0 인 부호로 읽는 것은 그것을 ℤ₃ 위의 길이 4 에서 본 것이고, 반례 '자리옮김을 k번 이상 한 단어'의 U₃ 는 그 ⟨t + 1⟩ 의 n = 3 경우이다. 확인 질문 '생성 다항식이 $X^3 + X^2 + 1$인 길이 $7$인 이진 순환 부호의 부호어는 몇 개인가?' 가 쓰는 x⁷ − 1 의 분해는 Example 22.17 의 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
몫환 $\mathcal{R}_n$, 단어의 다항식 $\operatorname{pol}$, 동형사상 $\lambda_n$은 [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]의 것이고, $\operatorname{pol}$은 길이가 $n$이 아닌 단어(예컨대 $F^k$의 원소)에도 같은 식으로 쓴다. 순환 부호와 자리옮김 $\operatorname{cyc}$는 [[cyclic-shift-and-cyclic-code|순환 자리옮김과 순환 부호]]의 것이고, 생성 다항식과 단어 $c_g$는 [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 것이다. 다항식환 $F[X]$, 계수 $\operatorname{coef}_j$, 나누어떨어짐은 [[polynomial-ring|다항식환]]의 것, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 선형 부호의 차원은 [[linear-code|선형 부호]]의 것이고, 기저와 표준기저 $e_1, \dots, e_k$는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것, 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다.

아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수이고, $C$는 $F$ 위의 길이 $n$인 순환 부호, $g$는 그 생성 다항식이며
$$
k = n - \deg g
$$
이다. 생성 다항식의 (2)의 (i)에 의해 $0 \le k \le n$이다.

1. (부호어의 다항식) $x \in F^n$에 대하여 $x \in C$인 것은 정확히 $\operatorname{pol}(x) = gm$인 $m \in F[X]$가 있을 때이다. 이때 $m$은 하나뿐이고, $m = 0$이거나 $\deg m \le k - 1$이다. 거꾸로 $m \in F[X]$가 $m = 0$이거나 $\deg m \le k - 1$이면, $\operatorname{pol}(x) = gm$인 $x \in F^n$이 정확히 하나 있고 $x \in C$이다.
2. (부호화) $k \ge 1$이라 하자. $a \in F^k$마다 $\operatorname{pol}(x) = g \operatorname{pol}(a)$인 $x \in F^n$이 정확히 하나 있다. $a$에 이 $x$를 대응시키는 함수 $F^k \to F^n$은 단사인 선형사상이고 그 상은 $C$이다. 따라서 이 함수는 $F^k$에서 $C$로의 동형사상이다.
3. (차원) $C$의 차원은 $k = n - \deg g$이고, $|C| = q^k$이다. 특히 $C = \{0\}$인 것은 정확히 $k = 0$일 때이고, $C = F^n$인 것은 정확히 $k = n$일 때이다.
4. (자리옮김으로 만든 기저) $k \ge 1$이라 하자. $j \in \{1, \dots, k\}$마다 $\operatorname{pol}(w_j) = X^{j-1} g$인 단어 $w_j \in F^n$이 정확히 하나 있다. 이 단어들은 다음을 만족한다.
   - (i) $w_1 = c_g$이고, $1 \le j \le k - 1$이면 $w_{j+1} = \operatorname{cyc}(w_j)$이다.
   - (ii) $w_j$는 (2)의 함수에 의한 $e_j$의 상이다.
   - (iii) $w_1, \dots, w_k$는 $C$의 기저이다.
:::

:::english
Let $F$ be a finite field with $q$ elements, $n$ a natural number, $C$ a cyclic code of length $n$ over $F$ with generator polynomial $g$, and $k = n - \deg g$ (so $0 \le k \le n$).

1. (Polynomials of codewords) $x \in C$ iff $\operatorname{pol}(x) = gm$ for some $m \in F[X]$; then $m$ is unique and $m = 0$ or $\deg m \le k - 1$. Conversely, for each such $m$ there is exactly one $x$ with $\operatorname{pol}(x) = gm$, and $x \in C$.
2. (Encoding) If $k \ge 1$, then for each $a \in F^k$ there is exactly one $x \in F^n$ with $\operatorname{pol}(x) = g\operatorname{pol}(a)$, and $a \mapsto x$ is a linear isomorphism $F^k \to C$.
3. (Dimension) $\dim C = n - \deg g$ and $|C| = q^k$; $C = \{0\}$ iff $k = 0$, and $C = F^n$ iff $k = n$.
4. (A basis by shifts) If $k \ge 1$, let $w_j$ be the word with $\operatorname{pol}(w_j) = X^{j-1}g$ ($1 \le j \le k$). Then $w_1 = c_g$, $w_{j+1} = \operatorname{cyc}(w_j)$ for $j \le k - 1$, $w_j$ is the image of $e_j$ under the map of (2), and $w_1, \dots, w_k$ is a basis of $C$.
:::

## 직관

순환 부호의 부호어는 다항식이 생성 다항식 $g$로 나누어떨어지는 단어입니다. 그런데 단어의 다항식은 $0$이거나 차수가 $n - 1$ 이하이므로, $g$에 곱할 수 있는 다항식 $m$은 $0$이거나 차수가 $n - 1 - \deg g = k - 1$ 이하인 것뿐입니다. 그런 $m$은 계수 $k$개로 정해지므로, 부호어는 $F$의 원소 $k$개를 마음대로 골라 정해지고 차원은 $k$입니다.

이 계산은 정보 $a \in F^k$를 다항식 $\operatorname{pol}(a)$로 보고 $g$를 곱해 부호어를 만드는 부호화 함수가 됩니다((2)). 표준기저 $e_j$의 다항식은 $X^{j-1}$이므로 기저는 $g, Xg, \dots, X^{k-1}g$의 단어들이고, $X$를 곱하는 것이 자리옮김이므로 이 단어들은 $c_g$를 한 칸씩 옮긴 것입니다((4)). 옮기기를 $k$번 이상 하면 차수가 $n - 1$을 넘어 끝 계수가 맨 앞으로 돌아오고, 그런 단어는 앞의 단어들의 일차결합이어서 새 기저 원소가 되지 않습니다(아래 반례).

$k = 0$이면 $g = X^n - 1$이고 곱할 수 있는 $m$은 $0$뿐이어서 $C = \{0\}$입니다. 이때 (2)와 (4)는 해당하지 않습니다.

## 증명

:::idea
(1)은 생성 다항식의 부호어 판정에 차수의 덧셈을 더한 것이다. (2)와 (4)는 $\operatorname{pol}$이 단사이고 선형이라는 것으로 다항식의 등식을 단어의 등식으로 옮긴다. 차원은 (4)의 기저의 길이이다.
:::

:::hint[1]
$\operatorname{pol}(x) = gm$이고 $m \ne 0$이면 $g$가 모닉이므로 $\deg \operatorname{pol}(x) = \deg g + \deg m$이다. 왼쪽은 $n - 1$ 이하이다.
:::

:::hint[2]
(4)의 (i): $\deg(X^{j-1}g) = j - 1 + n - k$이고, $j \le k - 1$이면 이것은 $n - 2$ 이하이다. 그래서 $w_j$의 $n$번째 좌표는 $0$이다.
:::

:::proof
[[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]을 "대응", [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]을 "생성 다항식"으로 줄여 부른다. 생성 다항식의 (2)의 (i)에 의해 $g$는 모닉이고 $\deg g = n - k$이다.

**(1).** 생성 다항식의 (2)의 (ii)에 의해 $x \in C$인 것은 정확히 $g \mid \operatorname{pol}(x)$, 곧 $\operatorname{pol}(x) = gm$인 $m$이 있을 때이다. $gm = gm'$이면 $g(m - m') = 0$이고, $g \ne 0$이며 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $F[X]$는 정역이므로 $m = m'$이다. $m \ne 0$이면 $\operatorname{pol}(x) = gm \ne 0$이고, 다항식의 차수의 (5)에 의해 $\deg \operatorname{pol}(x) = \deg g + \deg m$이며, 대응의 (1)의 (iii)에 의해 이것은 $n - 1$ 이하이다. 따라서 $\deg m \le n - 1 - (n - k) = k - 1$이다.

거꾸로 $m = 0$이거나 $\deg m \le k - 1$이라 하자. $m = 0$이면 $gm = 0$이고, $m \ne 0$이면 다항식의 차수의 (5)에 의해 $gm \ne 0$이고 $\deg(gm) = n - k + \deg m \le n - 1$이다. 대응의 (1)의 (iv)에 의해 $\operatorname{pol}(x) = gm$인 $x$가 정확히 하나 있고, $g \mid \operatorname{pol}(x)$이므로 생성 다항식의 (2)의 (ii)에 의해 $x \in C$이다.

**(2).** $a \in F^k$이면 대응의 (1)의 (iii)을 길이 $k$에 써서 $\operatorname{pol}(a) = 0$이거나 $\deg \operatorname{pol}(a) \le k - 1$이므로, (1)에 의해 $\operatorname{pol}(x) = g\operatorname{pol}(a)$인 $x$가 정확히 하나 있고 $x \in C$이다. 이 함수를 $\phi$라 하자. $a, b \in F^k$, $\alpha \in F$이면 대응의 (1)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{pol}(\phi(a) + \phi(b)) &= g\operatorname{pol}(a) \\
&\quad + g\operatorname{pol}(b) \\
&= g\operatorname{pol}(a + b), \\
\operatorname{pol}(\alpha\phi(a)) &= \alpha g\operatorname{pol}(a) \\
&= g\operatorname{pol}(\alpha a)
\end{aligned}
$$
이고, $\phi(a + b)$와 $\phi(\alpha a)$도 같은 다항식을 가지므로 $\operatorname{pol}$이 단사라는 것(대응의 (1)의 (iv))에 의해 $\phi(a + b) = \phi(a) + \phi(b)$, $\phi(\alpha a) = \alpha\phi(a)$이다. $\phi(a) = 0$이면 $g\operatorname{pol}(a) = \operatorname{pol}(0) = 0$이고 $F[X]$가 정역이므로 $\operatorname{pol}(a) = 0$, 곧 $a = 0$이다. 따라서 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $\phi$는 단사이다. 상이 $C$에 포함된다는 것은 위에서 보았다. $x \in C$이면 (1)에 의해 $\operatorname{pol}(x) = gm$이고 $m = 0$이거나 $\deg m \le k - 1$이며, 대응의 (1)의 (iv)를 길이 $k$에 써서 $\operatorname{pol}(a) = m$인 $a \in F^k$가 있으므로 $x = \phi(a)$이다. 따라서 $\phi$의 상은 $C$이고, $\phi$는 $F^k$에서 $C$로의 동형사상이다.

**(4).** $1 \le j \le k$이면 [[polynomial-ring|다항식환]]의 (4)의 (iii)과 다항식의 차수의 (5)에 의해 $X^{j-1}g$는 차수가 $j - 1 + n - k \le n - 1$인 모닉 다항식이므로, 대응의 (1)의 (iv)에 의해 $w_j$가 정확히 하나 있다.

(i): $\operatorname{pol}(w_1) = g = \operatorname{pol}(c_g)$이므로 $w_1 = c_g$이다. $1 \le j \le k - 1$이면 $\deg \operatorname{pol}(w_j) = j - 1 + n - k \le n - 2$이므로 다항식의 차수의 (1)에 의해 $\operatorname{coef}_{n-1}(\operatorname{pol}(w_j)) = 0$이고, 대응의 (1)의 (i)에 의해 $w_j$의 $n$번째 좌표는 $0$이다. 대응의 (3)의 (i)에 의해 $\operatorname{pol}(\operatorname{cyc}(w_j)) = X\operatorname{pol}(w_j) = X^j g = \operatorname{pol}(w_{j+1})$이므로 $\operatorname{cyc}(w_j) = w_{j+1}$이다.

(ii): [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)에 의해 $e_j$는 $j$번째 좌표가 $1$이고 나머지가 $0$인 단어이므로 $\operatorname{pol}(e_j) = X^{j-1}$이고([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)), $\phi(e_j)$의 다항식은 $X^{j-1}g = \operatorname{pol}(w_j)$이다. 따라서 $\phi(e_j) = w_j$이다.

(iii): $e_1, \dots, e_k$는 $F^k$의 기저이고 $\phi$는 $F^k$에서 $C$로의 동형사상이므로, 체 위의 선형사상과 핵의 (4)에 의해 $\phi(e_1), \dots, \phi(e_k)$, 곧 $w_1, \dots, w_k$는 $C$의 기저이다.

**(3).** $k \ge 1$이면 (4)의 (iii)과 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $C$의 차원은 $k$이다. $k = 0$이면 $\deg g = n$이고, 생성 다항식의 (2)의 (iv)에 의해 $C \ne \{0\}$이면 $\deg g \le n - 1$이므로 $C = \{0\}$이며, 체 위의 차원의 (6)에 의해 그 차원은 $0 = k$이다. $|C| = q^k$는 [[linear-code|선형 부호]]의 (1)의 (iii)이다. 선형 부호의 (1)의 (ii)에 의해 차원이 $0$인 것은 정확히 $C = \{0\}$일 때이고, 차원이 $n$인 것은 정확히 $C = F^n$일 때이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 셋인 체 위의 길이 4인 순환 부호와 그 기저]
$F = \mathbb{Z}_3$, $n = 4$에서 $X - 1$은 $X^4 - 1$을 나누는 모닉 다항식입니다($X^4 - 1 = (X - 1)(X^3 + X^2 + X + 1)$). [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (4)에 의해 $X - 1$이 생성하는 길이 $4$인 순환 부호 $C$가 있고, $k = 4 - 1 = 3$입니다. $\mathbb{Z}_3$에서 $-1 = 2$이므로 $\operatorname{pol}(w_1) = X - 1 = 2 + X$에서
$$
\begin{gathered}
w_1 = 2100, \quad w_2 = 0210, \\
w_3 = 0021
\end{gathered}
$$
이고, 이 셋이 $C$의 기저이며 $|C| = 3^3 = 27$입니다. [[factor-theorem-for-polynomials|다항식의 인수 정리]]에 의해 $X - 1 \mid \operatorname{pol}(x)$인 것은 정확히 $x_1 + x_2 + x_3 + x_4 = 0$일 때이므로, $C$는 좌표의 합이 $0$인 부호 $U_4$이고 [[linear-code-examples|선형 부호의 예]]의 (1)의 (ii)에서 본 차원 $3$과 맞습니다.
:::

:::counterexample[자리옮김을 k번 이상 한 단어]
$F = \mathbb{Z}_2$, $n = 3$에서 생성 다항식이 $X + 1$인 순환 부호 $C = U_3 = \{000, 110, 011, 101\}$을 봅시다. $k = 2$이고 기저는 $w_1 = 110$, $w_2 = \operatorname{cyc}(w_1) = 011$입니다. 한 번 더 옮긴 $\operatorname{cyc}(w_2) = 101$도 $C$의 부호어이지만 $101 = w_1 + w_2$여서 새 기저 원소가 되지 않습니다. 다항식으로는 $X^2 g = X^3 + X^2$의 차수가 $n - 1 = 2$를 넘고, $\operatorname{pol}(101) = 1 + X^2$는 $X^2 g$를 $X^3 - 1$로 나눈 나머지입니다. (4)에서 $j$를 $k$까지만 잡는 까닭입니다.
:::

## 확인 질문

:::check[생성 다항식이 $X^3 + X^2 + 1$인 길이 $7$인 이진 순환 부호의 부호어는 몇 개인가?]
$\mathbb{Z}_2[X]$에서 $X^7 - 1 = (X + 1)(X^3 + X + 1)(X^3 + X^2 + 1)$이므로 이 다항식은 $X^7 - 1$을 나누는 모닉 다항식입니다. (3)에 의해 차원은 $7 - 3 = 4$이고 부호어는 $2^4 = 16$개입니다.
:::

:::check[$n = 1$이면 길이 $1$인 순환 부호의 차원은 무엇일 수 있는가?]
$X - 1 = gm$인 모닉 다항식 $g$는 차수가 $1$ 이하입니다. 차수가 $0$인 모닉 다항식은 $1$이고, 차수가 $1$이면 $m$은 영이 아닌 상수여서 최고차계수를 비교하면 $m = 1$, 곧 $g = X - 1$입니다. 그래서 $\deg g$는 $0$이거나 $1$이고, 차원 $k = 1 - \deg g$는 $1$이거나 $0$입니다. 각각 $C = F^1$과 $C = \{0\}$입니다.
:::
