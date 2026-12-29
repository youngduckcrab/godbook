---
title: 유한체 위 벡터공간의 부분공간의 개수
title_en: Number of subspaces of a vector space over a finite field
aliases: [일차독립인 열의 개수, 유한체 위의 가역행렬의 개수, 부분공간의 개수와 q-이항계수, number of subspaces over a finite field, number of invertible matrices over a finite field]
kind: theorem
field: linear-algebra
msc: ["05A30", "15A03", "51E20"]
level: undergrad
summary: 원소가 유한 개인 체 F 위의 n차원 벡터공간에서 일차독립인 열의 개수를 세고, 그것을 생성하는 부분공간으로 나누어 k차원 부분공간의 개수가 q-이항계수에 F 의 원소의 개수를 넣은 값임을 증명한다. 가역행렬의 개수도 얻는다.
requires: [disjoint-union-count, counting-by-fibres, number-of-functions, order-of-a-finite-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, number-of-elements-of-finite-vector-space, matrix-over-a-ring, invertible-matrix-over-a-field, finite-products-in-a-commutative-ring, integral-domain, mathematical-induction, q-binomial-coefficient, q-binomial-product-formula]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.4.5. Counting subspaces of vector spaces, Theorem 4.4.24, p. 263, Lemmas 4.4.25–4.4.27, pp. 264–267, Theorem 4.4.24 의 증명, pp. 267–269; A.3.4. q-binomial coefficients, Exercise A.3.4.12, p. 556"
    checked: original
    note: "(2)는 출처 Theorem 4.4.24, (1)은 Lemma 4.4.26 이다. 출처의 증명도 일차독립인 열을 그 생성으로 나누어 세며, 덧붙인 열이 일차독립일 조건을 Lemma 4.4.25, 섬유의 크기가 같은 함수로 세는 것을 Lemma 4.4.27 로 둔다. (3)은 (1)에서 k = n 인 경우이고, 출처 Exercise A.3.4.12 (b)는 계수가 k 인 행렬 전체의 개수를 묻는다. 그 식에 두 크기와 k 를 모두 n 으로 두면 (3)이다. 부분집합의 개수와 견주는 말은 263쪽에 있다."
  - ref: nica-spectral-graph-theory
    loc: "5절 Finite fields 의 Projective combinatorics, Proposition 5.6 과 그 증명, p.25, Proposition 5.8, p.26; Incidence graphs, Theorem 5.9, p.27"
    checked: original
    note: "출처 Proposition 5.6 은 k차원 부분공간의 개수를 일차독립인 열의 개수의 몫으로 적고 그것을 q-이항계수라 부른다. (1)과 (2)이다. 출처의 q 는 체의 원소의 개수이다. Theorem 5.9 의 m 은 예시 '1차원 부분공간의 개수'의 수이다. 26쪽은 (4)를 q-이항계수의 대칭으로 설명한 뒤, 스칼라곱에 대해 W 와 수직인 벡터 전체를 W 에 대응시키면 두 차원의 부분공간이 짝지어진다는 것(Proposition 5.8)으로 다시 설명한다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.9. The Hall algebra, p. 136"
    checked: original
    note: "유한체 위의 벡터공간의 k차원 부분공간의 개수가 q-이항계수라는 사실을 (q; q) 들의 몫으로 적어 쓴다. 증명은 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$는 [[order-of-a-finite-field|유한체]]이고 $|F|$는 그 원소의 개수이다. $n$은 $0$ 이상인 정수이고 $V$는 $F$ 위의 $n$차원 벡터공간이다. 부분공간, 생성 $\operatorname{span}_F$, 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다. 아래의 값 $\genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}$는 [[q-binomial-coefficient|q-이항계수]]에서 $S = \mathbb{Z}$, $Q = |F|$로 둔 값이고, 정수의 열의 곱에서 빈 곱은 $1$이다.

1. (일차독립인 열의 개수) $k$가 $0$ 이상인 정수이면, $V$의 벡터의 길이 $k$인 일차독립인 열은
   $$
   \begin{aligned}
   &(|F|^n - 1)(|F|^n - |F|) \\
   &\quad \cdots (|F|^n - |F|^{k-1})
   \end{aligned}
   $$
   개이다. 오른쪽은 $i$번째 인수가 $|F|^n - |F|^{i-1}$인 길이 $k$인 열의 곱이다. $k > n$이면 이 수는 $0$이다.
2. (부분공간의 개수) $k$가 정수이면, $V$의 부분공간 가운데 $F$ 위에서 $k$차원인 것은 $\genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}$개이다.
3. (가역행렬의 개수) $n \ge 1$이면 $F$ 위의 [[invertible-matrix-over-a-field|가역]]인 $n \times n$ 행렬은
   $$
   \begin{aligned}
   &(|F|^n - 1)(|F|^n - |F|) \\
   &\quad \cdots (|F|^n - |F|^{n-1})
   \end{aligned}
   $$
   개이다.
4. (두 차원의 짝) $0 \le k \le n$이면 $V$의 $k$차원 부분공간의 개수와 $n - k$차원 부분공간의 개수는 같다.
:::

:::english
$F$ is a finite field and $|F|$ is its number of elements. $n$ is an integer with $n \ge 0$ and $V$ is an $n$-dimensional vector space over $F$. Subspaces, the span $\operatorname{span}_F$ and linear independence are as in the entry on span and independence over a field, and dimension is as in the entry on dimension over a field. The value $\genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}$ below is the value of the q-binomial coefficient for $S = \mathbb{Z}$ and $Q = |F|$, and an empty product of integers is $1$.

1. (Number of linearly independent sequences) If $k$ is an integer with $k \ge 0$, the number of linearly independent sequences of length $k$ of vectors of $V$ is
   $$
   \begin{aligned}
   &(|F|^n - 1)(|F|^n - |F|) \\
   &\quad \cdots (|F|^n - |F|^{k-1}) .
   \end{aligned}
   $$
   The right-hand side is the product of the sequence of length $k$ whose $i$th factor is $|F|^n - |F|^{i-1}$. If $k > n$, this number is $0$.
2. (Number of subspaces) If $k$ is an integer, the number of subspaces of $V$ that are $k$-dimensional over $F$ is $\genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}$.
3. (Number of invertible matrices) If $n \ge 1$, the number of invertible $n \times n$ matrices over $F$ is
   $$
   \begin{aligned}
   &(|F|^n - 1)(|F|^n - |F|) \\
   &\quad \cdots (|F|^n - |F|^{n-1}) .
   \end{aligned}
   $$
4. (Complementary dimensions) If $0 \le k \le n$, then $V$ has as many subspaces of dimension $k$ as subspaces of dimension $n - k$.
:::

## 직관

벡터를 하나씩 골라 일차독립인 열을 만들어 봅니다. 이미 고른 $i$개가 생성하는 부분공간에는 벡터가 $|F|^i$개 있고, 다음 벡터는 그 밖에서만 고르면 됩니다. 그래서 고르는 방법이 $|F|^n - |F|^i$가지이고, 이미 무엇을 골랐는지와 상관이 없습니다. 이 수들을 곱한 것이 (1)입니다.

$k$차원 부분공간은 그 안에서 고른 길이 $k$인 일차독립인 열이 생성합니다. 같은 부분공간을 생성하는 열은 여럿이고, 그 개수는 다시 (1)을 $k$차원 공간에 쓴 수입니다. 전체 열의 개수를 이 수로 나누면 부분공간의 개수가 나옵니다. 그 몫이 q-이항계수의 곱셈 공식과 같은 모양입니다.

원소가 $n$개인 집합에서 원소가 $k$개인 부분집합을 세면 이항계수가 나옵니다. 벡터공간과 부분공간으로 바꾸면 q-이항계수가 나옵니다. 다항식의 $q$ 자리에 $1$을 넣느냐 체의 원소의 개수를 넣느냐의 차이입니다. 원소가 $1$개인 체는 없으므로 이항계수를 이 정리의 특별한 경우로 얻는 것은 아니고, 같은 다항식의 두 값이라는 뜻입니다.

## 증명

:::idea
길이 $k + 1$인 일차독립인 열에서 마지막 벡터를 떼는 함수의 섬유를 세어 (1)을 얻는다. 일차독립인 열에 그 생성을 대응시키는 함수의 섬유를 (1)로 세고, q-이항계수의 곱셈 공식과 견주어 (2)를 얻는다.
:::

:::hint
일차독립인 열 $v_1, \dots, v_k$에 $x$를 덧붙인 열이 일차독립인 것은 정확히 $x$가 어디에 속하지 않을 때인가? 그런 $x$는 몇 개인가?
:::

:::hint
$W$가 $k$차원 부분공간일 때, 항이 모두 $W$에 속하는 길이 $k$인 일차독립인 열은 저절로 $W$를 생성한다.
:::

:::proof
$Q = |F|$로 쓴다. $0 \ne 1$이므로 $Q \ge 2$이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (3)에 의해 $V$는 원소가 $Q^n$개인 유한집합이다. 따라서 $V$의 길이 $k$인 열은 유한 개이고([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)), $V$의 부분집합도 유한 개이다(같은 항목의 (5)). 길이 $k$인 일차독립인 열 전체의 집합을 $L_k(V)$로 쓴다. 이 이름은 이 증명에서만 쓴다.

**(1)의 증명.** $k$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $k = 0$이면 일차독립인 열은 빈 열 하나이고 빈 곱은 $1$이다. $k$에서 성립한다고 하자. $L_{k+1}(V)$의 열에 처음 $k$개의 항으로 된 열을 대응시키면, 생성과 일차독립의 (3)의 (v)에 의해 함수 $L_{k+1}(V) \to L_k(V)$가 된다. $v \in L_k(V)$ 위의 섬유는 $v$에 $x$를 덧붙인 일차독립인 열 전체이고, 그 항목의 (4)의 (i)에 의해 $x \in V - \operatorname{span}_F(v_1, \dots, v_k)$인 $x$와 일대일로 대응한다. $v$는 $\operatorname{span}_F(v_1, \dots, v_k)$의 기저이므로(같은 항목의 (2)의 (i), (5)) 이 부분공간은 $k$차원이고 원소가 $Q^k$개이다. 따라서 섬유의 원소는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 $Q^n - Q^k$개이다. 이 수는 $v$에 따라 달라지지 않으므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|L_{k+1}(V)| = |L_k(V)|(Q^n - Q^k)$이다. $L_k(V)$가 공집합이면 양쪽이 $0$이어서 역시 성립한다. $k > n$이면 곱에 $i = n + 1$번째 인수 $Q^n - Q^n = 0$이 있다.

**(2)의 증명.** $k < 0$이거나 $k > n$이면 $k$차원 부분공간은 없고([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)) $\genfrac{[}{]}{0pt}{}{n}{k}_{Q} = 0$이다. $0 \le k \le n$이라 하고 $V$의 $k$차원 부분공간의 개수를 $N$이라 하자.

$v \in L_k(V)$에 $\operatorname{span}_F(v_1, \dots, v_k)$를 대응시키면 $L_k(V)$에서 $k$차원 부분공간 전체의 집합으로의 함수가 된다. $W$가 $k$차원 부분공간일 때 $W$ 위의 섬유가 $L_k(W)$임을 보인다. $\operatorname{span}_F(v_1, \dots, v_k) = W$이면 모든 항이 $W$에 속하므로 $v \in L_k(W)$이다(생성과 일차독립의 (5)). 거꾸로 $v \in L_k(W)$이면 기저로 늘리기와 줄이기의 (3)에 의해 $v$는 $W$의 기저이므로 $W$를 생성한다. (1)을 $W$에 쓰면 섬유의 원소는 $W$에 상관없이
$$
\begin{aligned}
M &= (Q^k - 1)(Q^k - Q) \\
&\quad \cdots (Q^k - Q^{k-1})
\end{aligned}
$$
개이다. 섬유로 나누어 세기의 (3)에 의해
$$
\begin{aligned}
&N \cdot M = |L_k(V)| \\
&\quad = (Q^n - 1)(Q^n - Q) \\
&\qquad \cdots (Q^n - Q^{k-1})
\end{aligned}
$$
이다.

$1 \le i \le k$에서 $Q^k - Q^{i-1} = Q^{i-1}(Q^{k-i+1} - 1)$이고 $Q^n - Q^{i-1} = Q^{i-1}(Q^{n-i+1} - 1)$이다. $i$번째 항이 $-Q^{i-1}$인 길이 $k$인 열의 곱을 $c$라 하면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (5)에 의해 $M$은 $c$와 $1 - Q^{k-i+1}$($1 \le i \le k$)들의 곱, $|L_k(V)|$는 $c$와 $1 - Q^{n-i+1}$($1 \le i \le k$)들의 곱이다. 곱하는 순서를 거꾸로 하면 $M = c\,(Q; Q)_k$이고 $|L_k(V)| = c\,(1 - Q^{n-k+1}) \cdots (1 - Q^n)$이다. [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (1)의 (ii)에 의해
$$
N \cdot M = c\, \genfrac{[}{]}{0pt}{}{n}{k}_{Q} (Q; Q)_k = \genfrac{[}{]}{0pt}{}{n}{k}_{Q} \cdot M
$$
이다. $1 \le i \le k$에서 $Q^k > Q^{i-1}$이므로 $M \ne 0$이고, 정역 $\mathbb{Z}$에서 $M$을 소거하면([[integral-domain|정역]]의 (1)) $N = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}$이다.

**(3)의 증명.** [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 $n \times n$ 행렬에 그 열들의 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$을 대응시키는 함수는 $M_{n \times n}(F)$에서 $F^n$의 원소의 길이 $n$인 열 전체로 가는 전단사이다. 체 위의 가역행렬의 (4)에 의해 행렬이 가역인 것은 정확히 이 열이 일차독립일 때이다. 체 위의 차원의 (6)에 의해 $F^n$은 $n$차원이므로 (1)을 $V = F^n$, $k = n$에 쓴다. 

**(4)의 증명.** q-이항계수의 (3)에 의해 $\genfrac{[}{]}{0pt}{}{n}{k}_{Q} = \genfrac{[}{]}{0pt}{}{n}{n-k}_{Q}$이다.
:::

## 예시와 반례

:::example[원소가 둘인 체 위의 4차원 공간]
$|F| = 2$, $n = 4$이면 벡터는 $16$개입니다. 길이 $2$인 일차독립인 열은 $15 \cdot 14 = 210$개이고, $2$차원 부분공간 하나에 그런 열이 $3 \cdot 2 = 6$개씩 있으므로 $2$차원 부분공간은 $210 / 6 = 35$개입니다. 다항식으로는 $\genfrac{[}{]}{0pt}{}{4}{2}_{2} = 1 + 2 + 8 + 8 + 16 = 35$입니다. 차원이 $0, 1, 2, 3, 4$인 부분공간은 차례로 $1, 15, 35, 15, 1$개입니다.
:::

:::example[1차원 부분공간의 개수]
$n \ge 1$이면 $1$차원 부분공간은 $\genfrac{[}{]}{0pt}{}{n}{1}_{\lvert F\rvert} = 1 + |F| + \cdots + |F|^{n-1}$개입니다. 영벡터가 아닌 벡터가 $|F|^n - 1$개이고 부분공간 하나에 그런 벡터가 $|F| - 1$개씩 들어 있다고 세어도 같습니다. $n = 3$, $|F| = 2$이면 $7$개이고, (4)에 의해 $2$차원 부분공간도 $7$개입니다.
:::

:::counterexample[일차독립인 열을 부분집합처럼 세기]
길이 $2$인 일차독립인 열 $210$개에서 순서만 잊으면 $105$개가 되지만, 이것은 $2$차원 부분공간의 개수가 아닙니다. 부분공간 하나를 생성하는 두 벡터의 집합이 셋씩 있기 때문입니다. 예를 들어 $u$, $v$가 일차독립이면 $\{u, v\}$, $\{u, u + v\}$, $\{v, u + v\}$가 모두 같은 부분공간을 생성합니다. 나눌 수는 두 벡터의 순서의 수 $2$가 아니라, 부분공간 하나의 기저인 열의 개수 $6$입니다.
:::

## 확인 질문

:::check[원소가 셋인 체 위의 가역인 $2 \times 2$ 행렬은 몇 개인가?]
(3)에 의해 $(3^2 - 1)(3^2 - 3) = 8 \cdot 6 = 48$개입니다. $2 \times 2$ 행렬은 모두 $81$개입니다.
:::

:::check[$n = 0$이거나 $k = 0$일 때 (2)는 무엇을 말하는가?]
$k = 0$이면 $0$차원 부분공간은 $\{0_V\}$ 하나이고 $\genfrac{[}{]}{0pt}{}{n}{0}_{\lvert F\rvert} = 1$입니다. $n = 0$이면 $V = \{0_V\}$이고 부분공간은 $V$ 자신뿐이어서 $\genfrac{[}{]}{0pt}{}{0}{0}_{\lvert F\rvert} = 1$과 맞습니다.
:::
