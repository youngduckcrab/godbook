---
title: 가환환의 유한 곱의 재배열
title_en: Rearranging Finite Products in a Commutative Ring
aliases: [곱의 재배열, 인수의 순서 바꾸기, k번째 항을 뺀 열, rearrangement of a product, permuting factors]
kind: theorem
field: ring-theory
msc: ["13"]
level: undergrad
summary: 단위원을 갖는 가환환의 원소의 열에서 k번째 항을 뺀 열을 정하고, 곱은 k번째 항을 맨 뒤로 보내도, 항의 순서를 전단사로 바꾸어도 변하지 않음을 보인다. 따라서 열의 각 항과 그 항을 나누는 원소는 열의 곱을 나눈다.
requires: [function, injective-surjective-bijective, function-composition, composition-preserves-injectivity-and-surjectivity, finite-set, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, ring, polynomial-ring, finite-products-in-a-commutative-ring, matrix-product, ring-examples]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Theorem 18.15 의 증명 (p.230)과 Theorem 18.29 의 증명 (p.233); 2.2절, Theorem 2.15 (p.22)"
    checked: original
    note: "출처는 Theorem 18.15 의 유일성 증명(p.230)에서 'By rearranging the qi's, we can assume that p1 | q1' 로, Theorem 18.29 의 증명(p.233)에서 'Now rearrange the gi(x)'s', 'we can reorder the bi's' 로 곱의 인수의 순서를 바꾸어 쓰고, 산술의 기본정리 Theorem 2.15(p.22)는 두 소인수분해에서 'the qi's are just the pi's rearranged' 라고 진술한다. 가환환에서 곱의 순서를 바꾸어도 곱이 같다는 것을 진술한 명제는 출처에서 찾지 못했다(책 전체 검색: 'rearrang' 6건은 위의 셋과 p.31 의 도형의 대칭, p.298 의 원소의 번호 바꾸기, 'reorder|renumber' 1건은 위의 p.233, 'generalized commutative' 0건, 'order of the factors|order of the p' 1건은 p.228 의 'unique up to the order of the pi's'. 16장과 18장의 연습문제를 처음부터 읽었다). 이 항목의 진술과 증명은 이 사이트가 썼고, 본보기는 정수론 입문의 rearranging-a-finite-product 와 다항식환과 체의 rearranging-finite-sums-in-a-ring 이다."
  - ref: stacks-project-algebra
    loc: "Factorization 절, Lemma 034T 의 증명, algebra.tex:29433–29456"
    checked: original
    note: "출처는 Lemma 034T 의 증명에서 'After renumbering we may assume b_1 ∈ (a_1)' 로 인수의 번호를 바꾸어 쓴다. 출처의 환은 1 을 갖는 가환환이고 영환도 환으로 본다(Conventions 절, algebra.tex:36)."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson Thm 18.15 의 두 오식과 재배열 검색, 길이의 경계 경우를 확인."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 원소의 열, 그 곱 $a_1 \cdots a_n$, 빈 곱 $1$, 처음 $k$개와 이어 붙인 열은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이고, 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이다. 단사·전사·전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고 $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이다.

**재배열한 열.** $n$이 $0$ 이상인 정수이고 $a_1, \dots, a_n$이 $R$의 원소의 열이며 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 함수일 때, $j$번째 항이 $a_{\sigma(j)}$인 길이 $n$인 열, 곧 $a$와 $\sigma$의 [[function-composition|합성]] $a \circ \sigma$를 $a_{\sigma(1)}, \dots, a_{\sigma(n)}$으로 쓰고 그 곱을 $a_{\sigma(1)} \cdots a_{\sigma(n)}$으로 쓴다.

**$k$번째 항을 뺀 열.** $n$이 $0$ 이상인 정수이고 $b_1, \dots, b_{n+1}$이 $R$의 원소의 열이며 $k \in \{1, \dots, n+1\}$이라 하자. $j < k$이면 $c_j = b_j$, $k \le j \le n$이면 $c_j = b_{j+1}$로 정한 길이 $n$인 열 $c_1, \dots, c_n$을 **$b$에서 $k$번째 항을 뺀 열**이라 한다.

다음이 성립한다.

1. ($k$번째 항을 맨 뒤로) 위의 $b$, $k$와 $b$에서 $k$번째 항을 뺀 열 $c$에 대하여
   $$b_1 \cdots b_{n+1} = (c_1 \cdots c_n)\, b_k$$
   이다.
2. (재배열) $n$이 $0$ 이상인 정수이고 $a_1, \dots, a_n$이 $R$의 원소의 열이며 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사이면
   $$a_{\sigma(1)} \cdots a_{\sigma(n)} = a_1 \cdots a_n$$
   이다.
3. (각 항은 곱을 나눈다) $n \ge 1$이고 $a_1, \dots, a_n$이 $R$의 원소의 열이면 모든 $k \in \{1, \dots, n\}$에서 $a_k \mid a_1 \cdots a_n$이다. 따라서 $d \in R$이고 어떤 $k \in \{1, \dots, n\}$에서 $d \mid a_k$이면 $d \mid a_1 \cdots a_n$이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$ (in the sense of the entry on rings). Sequences of elements, their products $a_1 \cdots a_n$, the empty product $1$, the first $k$ terms and concatenations are those of the entry on finite products in a commutative ring, and divisibility $a \mid b$ is that of (6) of the entry on polynomial rings. Injective, surjective and bijective maps are as in the entry on these notions, and $\{1, \dots, n\}$ is that of the entry on finite sets.

**Rearranged sequence.** For an integer $n \ge 0$, a sequence $a_1, \dots, a_n$ of elements of $R$ and a function $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$, the sequence of length $n$ whose $j$th term is $a_{\sigma(j)}$, that is, the composition $a \circ \sigma$, is written $a_{\sigma(1)}, \dots, a_{\sigma(n)}$, and its product is written $a_{\sigma(1)} \cdots a_{\sigma(n)}$.

**The sequence with the $k$th term removed.** Let $n$ be an integer $\ge 0$, let $b_1, \dots, b_{n+1}$ be a sequence of elements of $R$, and let $k \in \{1, \dots, n+1\}$. The sequence $c_1, \dots, c_n$ of length $n$ defined by $c_j = b_j$ for $j < k$ and $c_j = b_{j+1}$ for $k \le j \le n$ is called **the sequence obtained from $b$ by removing the $k$th term**.

The following hold.

1. (Moving the $k$th term to the end) For $b$, $k$ as above and the sequence $c$ obtained from $b$ by removing the $k$th term,
   $$b_1 \cdots b_{n+1} = (c_1 \cdots c_n)\, b_k.$$
2. (Rearrangement) If $n$ is an integer $\ge 0$, $a_1, \dots, a_n$ is a sequence of elements of $R$ and $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$ is a bijection, then
   $$a_{\sigma(1)} \cdots a_{\sigma(n)} = a_1 \cdots a_n.$$
3. (Each term divides the product) If $n \ge 1$ and $a_1, \dots, a_n$ is a sequence of elements of $R$, then $a_k \mid a_1 \cdots a_n$ for every $k \in \{1, \dots, n\}$. Consequently, if $d \in R$ and $d \mid a_k$ for some $k \in \{1, \dots, n\}$, then $d \mid a_1 \cdots a_n$.
:::

## 직관

장바구니의 물건 값을 곱하는 것이 아니라 더하는 것이라면, 어느 물건부터 계산대에 올리든 합계는 같습니다. 곱도 마찬가지일 것 같지만, [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]은 "앞에서부터 하나씩 곱한다"는 재귀로 정의되어 있으므로 순서를 바꿔도 같다는 것은 정의에서 바로 나오지 않습니다. 이 항목은 그 빈자리를 메웁니다. 비유에서 "계산대에 올리는 순서"가 전단사 $\sigma$에 해당하고, 물건 하나하나를 한 번씩만 올린다는 것이 $\sigma$가 전단사라는 조건에 해당합니다.

증명의 줄기는 정수의 경우([[rearranging-a-finite-product|유한 곱의 재배열]])와 같습니다. 먼저 $k$번째 인수 하나를 맨 뒤로 보내는 법을 알아 두고((1)), 순서를 바꾼 열에서 원래 열의 마지막 항이 있는 자리를 찾아 맨 뒤로 보낸 뒤 길이가 하나 짧은 같은 문제로 돌립니다((2)). (1)은 곱셈의 교환법칙을 쓰는 곳이므로 가환환에서만 진술합니다.

(3)은 정역의 인수분해에서 가장 자주 쓰는 꼴입니다. 열의 곱은 어느 항으로도 나누어떨어지므로, 곱을 이루는 인수 하나의 약수는 곱의 약수입니다.

## 증명

:::idea
(1)은 $b$를 앞의 $k$개와 나머지로, $c$를 앞의 $k - 1$개와 같은 나머지로 이어 붙인 열로 보고 이어 붙이기와 끝항 떼기, 교환법칙으로 정리한다. (2)는 길이에 대한 귀납법으로, $\sigma(k) = n + 1$인 자리 $k$를 (1)로 맨 뒤로 보낸다. (3)은 (1)에서 바로 나온다.
:::

:::hint
(1)에서 $k = 1$이면 앞의 $k - 1$개가 빈 열이고, $k = n + 1$이면 나머지가 빈 열입니다. 이어 붙이기는 길이가 $0$인 열도 허락하므로 경우를 나누지 않아도 됩니다.
:::

:::hint
(2)의 귀납 단계에서 $\tau(j) = \sigma(j)$ ($j < k$), $\tau(j) = \sigma(j + 1)$ ($k \le j \le n$)로 둔 $\tau$가 $\{1, \dots, n\}$의 전단사인지 먼저 확인하세요.
:::

:::proof
**쓰는 사실.** "곱의 ($n$)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 ($n$)이다. 환의 곱셈의 결합법칙은 [[ring|환]]의 정의에 있고, 교환법칙은 $R$이 가환환이라는 가정이다. 귀납법은 [[mathematical-induction|수학적 귀납법]](시작점이 정수인 꼴)이다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L3)을 쓰고, 정수끼리의 계산은 그 진술에서 받아들인 계산 법칙, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. 정수 $i$, $k$에 대하여 $i < k$인 것은 정확히 $i \le k - 1$일 때이다. $i < k$이면 (Z1)에 의해 $i + 1 \le k$이고 (Z7)에 의해 $i \le k - 1$이며, 거꾸로 $i \le k - 1$이면 (L3)의 $k - 1 < k$와 (Z6)에 의해 $i < k$이기 때문이다.

**1의 증명.** $1 \le k \le n + 1$이므로 (Z7)에 의해 $l = n + 1 - k$는 $0 \le l \le n$인 정수이고 $k - 1 \ge 0$이다. 길이 $l$인 열 $d$를 $d_j = b_{k+j}$ ($1 \le j \le l$)로 정한다. $1 \le j \le l$이면 $k + 1 \le k + j \le n + 1$이므로(Z7) 이 항은 정해져 있다. 길이 $l = 0$이면 $d$는 빈 열이다.

열 $b_1, \dots, b_k$($b$의 처음 $k$개)와 $d$를 이어 붙인 길이 $k + l = n + 1$인 열은 $b$와 같다. 그 $i$번째 항은 $i \le k$이면 $b_i$이고, $i = k + j$ ($1 \le j \le l$)이면 $d_j = b_{k+j} = b_i$이기 때문이다. 따라서 곱의 (3)에 의해
$$b_1 \cdots b_{n+1} = (b_1 \cdots b_k)(d_1 \cdots d_l)$$
이다. $k \ge 1$이므로 곱의 (2)를 길이 $k = (k - 1) + 1$인 열 $b_1, \dots, b_k$에 쓰면 $b_1 \cdots b_k = (b_1 \cdots b_{k-1})\, b_k$이고, 여기서 $b_1 \cdots b_{k-1}$은 $b$의 처음 $k - 1$개의 곱이다($k = 1$이면 빈 곱 $1$).

다음으로 열 $b_1, \dots, b_{k-1}$과 $d$를 이어 붙인 길이 $(k - 1) + l = n$인 열은 $c$와 같다. 그 $i$번째 항은 $i \le k - 1$이면 $b_i$이고 이때 $i < k$이므로 $c_i = b_i$이다. $i = (k - 1) + j$ ($1 \le j \le l$)이면 그 항은 $d_j = b_{k+j} = b_{i+1}$이고, 이때 $k \le i \le n$이므로 $c_i = b_{i+1}$이다. 따라서 곱의 (3)에 의해 $c_1 \cdots c_n = (b_1 \cdots b_{k-1})(d_1 \cdots d_l)$이다.

$L = b_1 \cdots b_{k-1}$, $M = d_1 \cdots d_l$로 두면 결합법칙과 교환법칙에 의해
$$
\begin{aligned}
b_1 \cdots b_{n+1} &= (L\, b_k)\, M = (L M)\, b_k \\
&= (c_1 \cdots c_n)\, b_k
\end{aligned}
$$
이다.

**2의 증명.** $0$ 이상인 정수 $n$에 대한 명제 $H(n)$을 "$R$의 원소의 길이 $n$인 모든 열 $a$와 $\{1, \dots, n\}$의 모든 전단사 $\sigma$에 대하여 $a_{\sigma(1)} \cdots a_{\sigma(n)} = a_1 \cdots a_n$이다"로 두고 시작점이 $0$인 귀납법을 쓴다.

*기초 단계.* $n = 0$이면 $a$와 $a \circ \sigma$는 모두 빈 열이고, 두 곱은 모두 빈 곱 $1$이다.

*귀납 단계.* $H(n)$이 참이라 하고, 길이 $n + 1$인 열 $a$와 $\{1, \dots, n+1\}$의 전단사 $\sigma$를 잡는다. $\sigma$가 전사이므로 $\sigma(k) = n + 1$인 $k \in \{1, \dots, n+1\}$이 있다.

먼저 $\tau : \{1, \dots, n\} \to \{1, \dots, n\}$을 $j < k$이면 $\tau(j) = \sigma(j)$, $k \le j \le n$이면 $\tau(j) = \sigma(j + 1)$로 정하고 이것이 전단사임을 보인다. 함수 $r$을 $j \in \{1, \dots, n\}$에서 $j < k$이면 $r(j) = j$, $k \le j$이면 $r(j) = j + 1$로 정한다((Z5)에 의해 두 경우 가운데 정확히 하나이다). $j < k$이면 $1 \le j < k \le n + 1$이고, $k \le j$이면 $1 \le j + 1 \le n + 1$이므로((L3), (Z6), (Z7)) $r$의 값은 $\{1, \dots, n+1\}$에 있다. $j < k$이면 $r(j) = j \ne k$이고, $k \le j$이면 $r(j) = j + 1 > k$이므로((L3), (Z6)) 언제나 $r(j) \ne k$이다. $r$은 단사이다. 두 값이 같을 때 둘 다 $k$보다 작은 경우와 둘 다 $k$ 이상인 경우는 (Z7)로 $j = j'$이고, $j < k \le j'$이면 $r(j) = j < k < j' + 1 = r(j')$이고, $j' < k \le j$이면 $r(j') = j' < k < j + 1 = r(j)$이어서 두 경우 모두 값이 다르다. $\sigma$가 단사이고 $r(j) \ne k$이므로 $\sigma(r(j)) \ne \sigma(k) = n + 1$이고, [[finite-set|유한집합]]의 (F1)에 의해 $\sigma(r(j)) \in \{1, \dots, n\}$이다. 따라서 $\tau = \sigma \circ r$은 $\{1, \dots, n\}$에서 $\{1, \dots, n\}$으로의 함수이고, [[composition-preserves-injectivity-and-surjectivity|합성에 관한 정리]]의 1번에 의해 단사인 함수의 [[function-composition|합성]]이므로 단사이다. $\tau$는 전사이다. $i \in \{1, \dots, n\}$이면 $\sigma(l) = i$인 $l \in \{1, \dots, n+1\}$이 있고, (F1)에 의해 $i \ne n + 1$이므로 $l \ne k$이다. $l < k$이면 (Z1)과 (Z7)에 의해 $l \le n$이고 $\tau(l) = \sigma(l) = i$이다. $l > k$이면 (Z1)과 (Z7)에 의해 $k \le l - 1 \le n$이고 $\tau(l - 1) = \sigma(l) = i$이다.

이제 $b_j = a_{\sigma(j)}$ ($1 \le j \le n + 1$)로 두고, $b$에서 $k$번째 항을 뺀 열을 $c$라 하자. (1)에 의해 $b_1 \cdots b_{n+1} = (c_1 \cdots c_n)\, b_k$이다. $b_k = a_{\sigma(k)} = a_{n+1}$이고, $j < k$이면 $c_j = b_j = a_{\sigma(j)} = a_{\tau(j)}$, $k \le j \le n$이면 $c_j = b_{j+1} = a_{\sigma(j+1)} = a_{\tau(j)}$이다. 곧 $c$는 $a$의 처음 $n$개로 이루어진 열 $a_1, \dots, a_n$을 $\tau$로 재배열한 열이므로, $H(n)$에 의해 $c_1 \cdots c_n = a_1 \cdots a_n$이다. 따라서 곱의 (2)에 의해
$$
\begin{aligned}
a_{\sigma(1)} \cdots a_{\sigma(n+1)} &= (a_1 \cdots a_n)\, a_{n+1} \\
&= a_1 \cdots a_{n+1}
\end{aligned}
$$
이고 $H(n + 1)$이 참이다. 귀납법에 의해 모든 $n \ge 0$에서 $H(n)$이 참이다.

**3의 증명.** $n \ge 1$이므로 $m = n - 1$은 $0$ 이상인 정수이고, 열 $a_1, \dots, a_n$은 길이 $m + 1$인 열이다. $k \in \{1, \dots, n\}$에서 $a$에서 $k$번째 항을 뺀 열을 $c$라 하면 (1)에 의해 $a_1 \cdots a_n = (c_1 \cdots c_m)\, a_k = a_k\,(c_1 \cdots c_m)$이다(교환법칙). $c_1 \cdots c_m \in R$이므로 [[polynomial-ring|다항식환]]의 (6)의 정의에 의해 $a_k \mid a_1 \cdots a_n$이다. $d \mid a_k$이면 다항식환의 (6)의 (ii)에 의해 $d \mid a_1 \cdots a_n$이다. $\blacksquare$
:::

## 예시와 반례

:::example[다항식 세 개의 곱의 순서 바꾸기]
환 $\mathbb{Z}[X]$에서 열 $a = (X + 1,\ 2,\ X - 1)$을 생각합니다. 정의대로 앞에서부터 곱하면 $(X + 1) \cdot 2 = 2X + 2$이고 $(2X + 2)(X - 1) = 2X^2 - 2$입니다. $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$인 전단사로 재배열하면 $a \circ \sigma = (2,\ X - 1,\ X + 1)$이고, $2(X - 1) = 2X - 2$, $(2X - 2)(X + 1) = 2X^2 - 2$로 (2)대로 같은 곱이 나옵니다.

$a$에서 $2$번째 항을 뺀 열은 $c = (X + 1,\ X - 1)$이고 $c_1 c_2 = X^2 - 1$이므로 (1)의 오른쪽은 $(X^2 - 1) \cdot 2 = 2X^2 - 2$입니다. (3)에 의해 $X - 1$, $2$, $X + 1$은 모두 $2X^2 - 2$를 나눕니다.
:::

:::counterexample[가환이 아닌 행렬환의 두 행렬]
(1)의 증명은 곱셈의 교환법칙을 씁니다. [[ring-examples|환의 예]]의 (5)에 의해 $M_2(\mathbb{R})$은 단위원을 갖는 환이지만 가환환이 아닙니다. 실제로
$$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$$
이면 [[matrix-product|행렬의 곱]]으로
$$AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \quad BA = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$$
이어서, 길이 $2$인 "열" $A, B$의 두 항을 바꾸면 곱이 달라집니다. 그래서 이 항목은 가환환에서만 진술합니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_{10}$에서 열 $[2], [3], [7], [5]$의 곱은 무엇이고, 이 곱을 나누는 것이 (3)으로 바로 보이는 원소 넷은 무엇인가?]
앞에서부터 곱하면 $[2][3] = [6]$, $[6][7] = [42] = [2]$, $[2][5] = [10] = [0]$이므로 곱은 $[0]$입니다. (3)에 의해 네 항 $[2]$, $[3]$, $[7]$, $[5]$가 모두 곱 $[0]$을 나눕니다. 실제로 모든 원소는 [[polynomial-ring|다항식환]]의 (6)의 (i)에 의해 $[0]$을 나눕니다.
:::

:::check[$n = 3$, $k = 3$이면 $b$에서 $k$번째 항을 뺀 열은 무엇이고, (1)은 무엇을 말하는가?]
$j < 3$이면 $c_j = b_j$이고 $3 \le j \le 3$이면 $c_3 = b_4$이므로 $c = (b_1, b_2, b_4)$입니다. (1)은 $b_1 b_2 b_3 b_4 = (b_1 b_2 b_4)\, b_3$이라는 것입니다.
:::
