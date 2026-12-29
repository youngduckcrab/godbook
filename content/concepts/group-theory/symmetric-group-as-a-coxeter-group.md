---
title: 대칭군의 콕세터 표시
title_en: The Symmetric Group as a Coxeter Group
aliases: [대칭군은 콕세터 군이다, 대칭군의 생성원과 관계, 이웃한 호환, 인접 호환, 대칭군의 길이와 역전의 수, Coxeter presentation of the symmetric group, adjacent transpositions, symmetric group as a Coxeter group, length equals number of inversions]
kind: theorem
field: group-theory
msc: ["20F55", "20B30"]
level: undergrad
summary: "이웃한 두 수를 바꾸는 호환들은 대칭군을 콕세터 계로 만든다. 이웃한 두 생성원의 곱의 위수는 3, 떨어진 두 생성원의 곱의 위수는 2 이다. 길이는 역전의 수이고, 콕세터 계의 반사는 호환이며, 부호 준동형은 치환의 부호이다. 가장 긴 원소는 순서를 통째로 뒤집는 치환 하나뿐이다."
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, well-ordering-principle, mathematical-induction, sum-over-a-finite-set, group, order-of-an-element, group-homomorphism, subgroup-generated-by-a-subset, group-presentation, symmetric-group, order-of-symmetric-group, cycle-permutation, support-of-a-permutation, conjugate-of-a-cycle, sign-of-a-permutation, inversion-code-of-permutation, coxeter-matrix-and-coxeter-group, coxeter-system, length-and-positive-roots, reflections-and-strong-exchange, matsumoto-theorem, exchange-condition-characterizes-coxeter-systems]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.1절, Example 1.4, p.3; 1.2 Definition of finite Coxeter groups and their properties, Example 1.13, p.4"
    checked: original
    note: "(2)의 표시가 출처의 두 예에 있고 출처는 증명을 적지 않는다. 이 항목은 역전의 수로 길이를 구하고 교환 조건을 확인해 증명한다."
  - ref: geck-malle-reflection-groups
    loc: "2.1, p.10"
    checked: original
    note: "유한 콕세터 계의 표준적인 예로 이웃한 호환의 열을 든다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.3절, Example 2.3.3, p.21; 2.4절, Example 2.4.2, p.22"
    checked: original
    note: "Example 2.4.2 는 반사가 모든 호환이라는 것이고 (3)에 해당한다. Example 2.3.3 은 S_4 의 가장 긴 원소가 (14)(23)이고 길이가 6 이라고 적으며, (4)의 n = 4 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 교환 조건과 마쓰모토 정리의 증명, 예의 낱말 계산을 다시 따지고 설명 글의 거짓 문장을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$을 자연수라 하자. 대칭군 $S_n$은 [[symmetric-group|대칭군]], 호환 $(a\ b)$는 [[cycle-permutation|순환치환]], 역전과 역전의 수 $\operatorname{inv}(\sigma)$는 [[inversion-code-of-permutation|순열의 역전표]], 부호 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다. 치환의 곱은 합성이며 오른쪽 것을 먼저 한다. 콕세터 계와 부호 준동형은 [[coxeter-system|콕세터 계]], 낱말과 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 반사는 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 것이다. 콕세터 계임을 보이기 전에도, [[matsumoto-theorem|마쓰모토 정리]]에서처럼 생성열에 관한 낱말과 길이를 같은 말로 쓴다. $1 \le i \le n - 1$인 정수 $i$마다
$$
s_i = (i\ \ i{+}1) \in S_n
$$
로 둔다. $n = 1$이면 이런 $i$가 없고 $S_1 = \{1\}$이다.

다음이 성립한다.

1. (**길이는 역전의 수**) $\{s_1, \dots, s_{n-1}\}$은 $S_n$을 생성한다. $\sigma \in S_n$이고 $1 \le i \le n - 1$이라 하자. $\sigma(i) < \sigma(i + 1)$이면 $\operatorname{inv}(\sigma s_i) = \operatorname{inv}(\sigma) + 1$이고, $\sigma(i) > \sigma(i + 1)$이면 $\operatorname{inv}(\sigma s_i) = \operatorname{inv}(\sigma) - 1$이다. $s_1, \dots, s_{n-1}$에 관한 $\sigma$의 길이는 $\operatorname{len}(\sigma) = \operatorname{inv}(\sigma)$이다.
2. (**콕세터 계**) $(S_n; s_1, \dots, s_{n-1})$은, $i \ne j$일 때 $|i - j| = 1$이면 $m(i, j) = 3$이고 $|i - j| \ge 2$이면 $m(i, j) = 2$인 크기가 $n - 1$인 콕세터 행렬의 콕세터 계이다. 곧 $S_n$은 생성원 $a_1, \dots, a_{n-1}$과 관계
   $$
   \begin{aligned}
   a_i^2 &= 1, \\
   (a_ia_{i+1})^3 &= 1, \\
   (a_ia_j)^2 &= 1 \quad (|i - j| \ge 2)
   \end{aligned}
   $$
   로 정한 군과 동형이고, 동형사상은 $a_i$의 류를 $s_i$로 보낸다.
3. (반사와 부호) (2)의 콕세터 계의 반사는 정확히 $S_n$의 호환이고, 부호 준동형은 $\operatorname{sgn}$이다.
4. (가장 긴 원소) 모든 $\sigma \in S_n$에서 $\operatorname{len}(\sigma) \le n(n - 1)/2$이다. 등호가 성립하는 $\sigma$는 $i$에서의 값이 $n + 1 - i$인 치환 하나뿐이다.
:::

:::english
Let $n$ be a natural number. The symmetric group $S_n$, transpositions $(a\ b)$, inversions and the number of inversions $\operatorname{inv}(\sigma)$, and the sign $\operatorname{sgn}$ are as in their entries. Products of permutations are compositions, the right factor being applied first. Coxeter systems and sign homomorphisms, words and the length $\operatorname{len}$, and reflections are as in their entries. Words and lengths with respect to a generating sequence are used in the same sense, as in the entry on Matsumoto's theorem, also before the sequence is known to give a Coxeter system. For integers $i$ with $1 \le i \le n - 1$ put $s_i = (i\ \ i{+}1) \in S_n$. If $n = 1$ there is no such $i$ and $S_1 = \{1\}$.

The following hold.

(1) (**Length is the number of inversions**) $\{s_1, \dots, s_{n-1}\}$ generates $S_n$. Let $\sigma \in S_n$ and $1 \le i \le n - 1$. If $\sigma(i) < \sigma(i + 1)$ then $\operatorname{inv}(\sigma s_i) = \operatorname{inv}(\sigma) + 1$, and if $\sigma(i) > \sigma(i + 1)$ then $\operatorname{inv}(\sigma s_i) = \operatorname{inv}(\sigma) - 1$. The length of $\sigma$ with respect to $s_1, \dots, s_{n-1}$ is $\operatorname{len}(\sigma) = \operatorname{inv}(\sigma)$.

(2) (**Coxeter system**) $(S_n; s_1, \dots, s_{n-1})$ is a Coxeter system of the Coxeter matrix of size $n - 1$ with, for $i \ne j$, $m(i, j) = 3$ if $|i - j| = 1$ and $m(i, j) = 2$ if $|i - j| \ge 2$. That is, $S_n$ is isomorphic to the group given by generators $a_1, \dots, a_{n-1}$ and relations $a_i^2 = 1$, $(a_ia_{i+1})^3 = 1$, and $(a_ia_j)^2 = 1$ for $|i - j| \ge 2$, by an isomorphism sending the class of $a_i$ to $s_i$.

(3) (Reflections and sign) The reflections of the Coxeter system in (2) are exactly the transpositions of $S_n$, and its sign homomorphism is $\operatorname{sgn}$.

(4) (Longest element) $\operatorname{len}(\sigma) \le n(n - 1)/2$ for all $\sigma \in S_n$. Equality holds for exactly one $\sigma$, the permutation with value $n + 1 - i$ at $i$.
:::

## 직관

한 줄로 선 사람들을 키 순서로 세우려고 합니다. 한 번에 이웃한 두 사람만 자리를 바꿀 수 있습니다. 몇 번이 필요할까요? 키가 큰 사람이 앞에 있는 쌍의 수를 세면 됩니다. 이웃한 두 사람을 바꾸면 그 두 사람의 앞뒤만 달라지므로 한 번에 쌍이 하나만 줄고, 뒤집힌 쌍이 남아 있으면 이웃한 두 사람 가운데에도 뒤집힌 쌍이 있어 언제나 줄일 수 있습니다. 이것이 길이가 역전의 수라는 (1)입니다.

이웃한 두 사람을 바꾸는 방법들 사이에는 분명한 관계가 있습니다. 멀리 떨어진 두 자리를 바꾸는 일은 순서를 바꾸어도 되고, 이어진 세 사람의 순서를 완전히 뒤집는 가장 짧은 방법은 왼쪽부터 시작하는 것과 오른쪽부터 시작하는 것 두 가지입니다. (2)는 이 두 종류 말고는 숨은 관계가 없다는 뜻입니다. 두 방법으로 같은 줄을 만들었다면, 한 방법을 다른 방법으로 고치는 데에는 이 두 관계와 "같은 자리를 두 번 바꾸면 그대로"만 있으면 됩니다.

## 증명

:::idea
역전의 수가 $\sigma s_i$에서 정확히 $1$만큼 바뀐다는 것을 보이고, 역전이 있으면 이웃한 자리에도 역전이 있다는 것으로 길이를 구합니다. (2)는 교환 조건을 확인하면 됩니다. $\sigma(i) > \sigma(i + 1)$이면 낱말의 어느 글자에서 두 값의 순서가 뒤집혔는지 찾아 그 글자를 지웁니다.
:::

:::hint
역전 $(a, b)$에서 자리 $a$와 $b$를 $s_i$로 옮겨 보세요. 순서가 바뀌는 쌍은 $(i, i + 1)$뿐입니다.
:::

:::hint
낱말 $i_1 \cdots i_k$의 오른쪽 끝부터 $j + 1$번째까지의 곱을 $x_j$라 하고, $x_j(i)$와 $x_j(i + 1)$의 크기를 견주세요. $j = k$에서는 앞이 작고 $j = 0$에서는 앞이 큽니다.
:::

:::proof
$n = 1$이면 $S_1 = \{1\}$이고 $\operatorname{inv}(1) = 0$이므로 모두 분명하다. $n \ge 2$라 하자. $s_i^2 = 1$이고 $s_i \ne 1$이며 $i \ne j$이면 $s_i \ne s_j$이다.

**(1)** $1 \le a < b \le n$이고 $(a, b) \ne (i, i + 1)$이면 $s_i(a) < s_i(b)$이다. $s_i$는 $i$와 $i + 1$만 맞바꾸므로, $a$, $b$ 가운데 많아야 하나가 $i$나 $i + 1$이면 순서가 유지되고, 둘 다이면 $(a, b) = (i, i + 1)$이다. 따라서 $(a, b)$에 $(s_i(a), s_i(b))$를 짝짓는 것은 $(i, i + 1)$이 아닌 쌍 $a < b$ 전체에서 자기 자신으로의 전단사이다. $(\sigma s_i)(a) = \sigma(s_i(a))$이므로 $(a, b)$가 $\sigma s_i$의 역전인 것은 정확히 $(s_i(a), s_i(b))$가 $\sigma$의 역전일 때이다. 그러므로 $(i, i + 1)$을 뺀 역전의 수는 $\sigma$와 $\sigma s_i$에서 같다. $(i, i + 1)$은 $\sigma$와 $\sigma s_i$ 가운데 정확히 하나의 역전이고, $\sigma(i) < \sigma(i + 1)$이면 $\sigma s_i$의 역전이다. 이것이 역전의 수에 관한 주장이다.

$\operatorname{inv}(1) = 0$이고 $s_i$를 하나 곱할 때마다 역전의 수는 많아야 $1$ 늘므로, $\sigma$가 길이 $k$인 낱말의 곱이면 $\operatorname{inv}(\sigma) \le k$이다. 거꾸로 $\sigma$가 길이 $\operatorname{inv}(\sigma)$인 낱말의 곱임을 역전의 수에 대한 귀납법으로 보인다. 모든 $i$에서 $\sigma(i) < \sigma(i + 1)$이면 $1 \le \sigma(1) < \cdots < \sigma(n) \le n$이므로 $\sigma = 1$이고 빈 낱말의 곱이다. 특히 $\operatorname{inv}(\sigma) = 0$이면 그렇다. $\operatorname{inv}(\sigma) \ge 1$이면 $\sigma \ne 1$이므로 $\sigma(i) > \sigma(i + 1)$인 $i$가 있고, $\operatorname{inv}(\sigma s_i) = \operatorname{inv}(\sigma) - 1$이다. 귀납 가정에 의해 $\sigma s_i$는 길이 $\operatorname{inv}(\sigma) - 1$인 낱말의 곱이고, 끝에 $i$를 붙이면 $\sigma$의 낱말이 된다. 따라서 $\{s_1, \dots, s_{n-1}\}$은 $S_n$을 생성하고 $\operatorname{len}(\sigma) = \operatorname{inv}(\sigma)$이다.

**(2)** 먼저 위수를 구한다. $s_is_{i+1}$은 $i$를 $i + 1$로, $i + 1$을 $i + 2$로, $i + 2$를 $i$로 보내고 나머지를 고정하므로 길이 $3$인 순환치환이고 위수는 $3$이다. $s_{i+1}s_i$는 그 역이므로 위수가 같다. $|i - j| \ge 2$이면 $s_i$와 $s_j$는 받침이 서로소이므로 교환하고([[support-of-a-permutation|치환의 받침]]), $(s_is_j)^2 = 1$, $s_i \ne s_j$이므로 위수는 $2$이다.

*오른쪽 교환.* $i_1 \cdots i_k$가 곱이 $\sigma$인 낱말이고 $\sigma(i) > \sigma(i + 1)$이면 $\sigma s_i$는 이 낱말에서 글자 하나를 지운 낱말의 곱임을 보인다. $0 \le j \le k$에 대해 $x_j = s_{i_{j+1}} \cdots s_{i_k}$라 하면 $x_k = 1$, $x_0 = \sigma$이고 $x_{j-1} = s_{i_j}x_j$이다. $x_0(i) > x_0(i + 1)$이므로 $x_{j-1}(i) > x_{j-1}(i + 1)$인 $j \in \{1, \dots, k\}$가 있다. 그 가운데 가장 큰 것을 $j$라 하면, $x_k(i) < x_k(i + 1)$이므로 어느 경우에나 $x_j(i) < x_j(i + 1)$이다. $s_{i_j}$가 두 수 $x_j(i) < x_j(i + 1)$의 순서를 뒤집으므로, (1)의 증명의 첫 문장에 의해 $x_j(i) = i_j$이고 $x_j(i + 1) = i_j + 1$이다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $x_js_ix_j^{-1} = (x_j(i)\ x_j(i + 1)) = s_{i_j}$, 곧 $x_js_i = s_{i_j}x_j$이다. $y = s_{i_1} \cdots s_{i_{j-1}}$이라 하면
$$
\begin{aligned}
\sigma s_i &= ys_{i_j}x_js_i \\
&= ys_{i_j}s_{i_j}x_j = yx_j
\end{aligned}
$$
이고, 이것은 $j$번째 글자를 지운 낱말의 곱이다.

*교환 조건.* $i_1 \cdots i_k$가 $\sigma$의 가장 짧은 낱말이고 $\operatorname{len}(s_i\sigma) \le \operatorname{len}(\sigma)$라 하자. 낱말을 뒤집으면 역원의 낱말이 되므로 역원의 길이는 같고, $\operatorname{len}(\sigma^{-1}s_i) \le \operatorname{len}(\sigma^{-1})$이다. (1)에 의해 $\sigma^{-1}(i) > \sigma^{-1}(i + 1)$이다. 오른쪽 교환을 $\sigma^{-1}$과 낱말 $i_k \cdots i_1$에 쓰면 $\sigma^{-1}s_i$는 이 낱말에서 글자 하나를 지운 낱말의 곱이고, 다시 뒤집으면 $s_i\sigma$는 $i_1 \cdots i_k$에서 글자 하나를 지운 낱말의 곱이다. 따라서 $s_1, \dots, s_{n-1}$은 $S_n$의 교환 조건을 만족하는 생성열이고, [[exchange-condition-characterizes-coxeter-systems|교환 조건은 콕세터 계를 특징짓는다]]의 (2)에 의해 $(S_n; s_1, \dots, s_{n-1})$은 $s_is_j$의 위수를 성분으로 하는 콕세터 행렬의 콕세터 계이다. 표시로 고쳐 쓴 것은 콕세터 행렬과 콕세터 군의 (1)에 의해 $i > j$인 관계를 빼고 콕세터 계의 (1)을 쓴 것이다.

**(3)** 순환치환의 켤레의 (3)에 의해 $s_1$의 켤레 전체는 $S_n$의 호환 전체이고, $s_i$는 모두 호환이므로 $\{\sigma s_i\sigma^{-1}\}$은 호환 전체의 집합이다. $\operatorname{sgn}$은 준동형이고 $\operatorname{sgn} s_i = -1$이므로 부호 준동형의 유일성에 의해 부호 준동형과 같다.

**(4)** 순열의 역전표의 (1)의 (i)과 (3)에 의해 $\operatorname{inv}(\sigma) = \sum_{k=1}^{n} c_k(\sigma)$이고 $c_k(\sigma) \le k - 1$이므로
$$
\operatorname{inv}(\sigma) \le \sum_{k=1}^{n}(k - 1) = \frac{n(n - 1)}{2}
$$
이다. 등호는 정확히 모든 $k$에서 $c_k(\sigma) = k - 1$일 때, 곧 $j < k$인 모든 $j$, $k$에서 $\sigma(j) > \sigma(k)$일 때 성립한다. 이것은 $\sigma(1) > \sigma(2) > \cdots > \sigma(n)$이라는 말이고, $1$ 이상 $n$ 이하인 서로 다른 $n$개의 정수를 큰 것부터 늘어놓는 방법은 $\sigma(i) = n + 1 - i$ 하나뿐이다.
:::

## 예시와 반례

:::example[네 사람을 줄 세우기]
$\sigma \in S_4$의 값을 차례로 $3, 1, 4, 2$라 합시다. 역전은 $(1, 2)$, $(1, 4)$, $(3, 4)$의 셋이므로 길이는 $3$입니다. $\sigma(1) > \sigma(2)$이므로 $\sigma s_1$의 값은 $1, 3, 4, 2$이고, $\sigma s_1 s_3$의 값은 $1, 3, 2, 4$, $\sigma s_1 s_3 s_2$의 값은 $1, 2, 3, 4$입니다. 따라서 $\sigma = s_2 s_3 s_1$입니다. 이웃한 자리의 역전 $(3, 4)$부터 없애면 $\sigma = s_2 s_1 s_3$을 얻고, 두 낱말은 $s_1$과 $s_3$이 교환한다는 관계로 이어집니다.
:::

:::example[$S_3$의 여섯 원소]
$n = 3$이면 $m(1, 2) = 3$이고 원소는 $1$, $s_1$, $s_2$, $s_1 s_2$, $s_2 s_1$, $s_1 s_2 s_1$입니다. 가장 긴 원소는 $s_1 s_2 s_1 = s_2 s_1 s_2 = (1\ 3)$이고 길이는 $3 \cdot 2/2 = 3$입니다.
:::

:::counterexample[호환의 길이가 1 이 아닐 수 있다]
호환은 모두 반사이지만 생성원은 아닙니다. $(1\ 4) \in S_4$의 값은 $4, 2, 3, 1$이고 역전은 $(1, 2)$, $(1, 3)$, $(1, 4)$, $(2, 4)$, $(3, 4)$의 다섯이므로 길이는 $5$입니다. 가장 짧은 낱말 하나는 $1\,2\,3\,2\,1$입니다.
:::

## 확인 질문

:::check[$(a\ b) \in S_n$의 길이는 $a < b$일 때 얼마인가?]
$2(b - a) - 1$입니다. 값의 열에서 $a$ 자리에 $b$가, $b$ 자리에 $a$가 있으므로, 두 자리 사이의 $b - a - 1$개의 자리는 저마다 $a$ 자리와도 $b$ 자리와도 역전을 이루고, 여기에 $(a, b)$ 자신이 더해집니다. $2(b - a - 1) + 1 = 2(b - a) - 1$입니다. 다른 역전은 없습니다.
:::

:::check[(2)의 관계에서 $(a_ia_j)^2 = 1$을 빼면 같은 군인가?]
$n \ge 4$이면 같지 않습니다. $n = 4$에서 $(a_1a_3)^2 = 1$을 빼면 $m(1, 3) = \infty$인 콕세터 군이 되고, $s_1 s_3$의 위수가 무한한 무한군입니다. $S_4$는 원소가 $24$개입니다. $n \le 3$이면 $|i - j| \ge 2$인 쌍이 없으므로 뺄 것이 없습니다.
:::
