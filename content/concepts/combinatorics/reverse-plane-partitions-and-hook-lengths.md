---
title: 역평면분할과 훅 길이
title_en: Reverse Plane Partitions and Hook Lengths
aliases: ["역평면분할의 생성함수", "모양이 정해진 역평면분할의 개수", "훅 길이로 쓰는 생성함수", "generating function for reverse plane partitions", "hook length generating function"]
kind: theorem
field: combinatorics
msc: ["05A17", "05A15", "05E10"]
level: undergrad
summary: "모양을 정한 역평면분할을 크기에 따라 세는 형식적 멱급수가, 칸마다 그 칸의 훅 길이를 지수로 갖는 간단한 인수를 하나씩 곱한 것임을 증명한다. 정수표를 역평면분할로 옮기는 전단사가 크기를 훅 길이의 무게로 바꾼다는 것에서 바로 나온다."
requires: [injective-surjective-bijective, number-of-elements-is-unique, formal-power-series, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, product-over-a-finite-set-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, ring-examples, integer-partition, young-diagram, hook-lengths-in-a-row, plane-partition, local-transformation-bijection, diagonal-sums-and-rectangle-sums]
proof: full
sources:
  - ref: hopkins-rsk-via-local-transformations
    loc: "3. An application: hook-length formulas, Proposition 13, Corollary 14 (p. 9)"
    checked: original
    note: "(2)는 Corollary 14 이고, 증명의 길도 출처와 같다. 출처는 오른쪽의 n차 계수가 n = Σ t_ij h_λ(i, j) 가 되게 0 이상인 정수 t_ij 를 고르는 방법의 수라고 말하고 Proposition 13 을 쓴다. 이 항목은 그 세는 말을 (1)의 전단사로 떼어 진술하고, 곱을 펼치는 단계를 형식적 무한곱의 전개로 적었다. 출처는 이어서 대각선마다 다른 변수를 붙인 꼴(Proposition 15, Corollary 16, p. 10)을 적는데 이 항목은 싣지 않는다. 출처의 'reverse plane partition' 은 0 을 값으로 허락하고, 이 항목도 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 크기 $|\lambda|$, 빈 분할 $\emptyset$은 [[integer-partition|수의 분할과 합성열]]의 것이고 영 그림 $[\lambda]$는 [[young-diagram|영 그림과 켤레 분할]]의 것이다. 정수표의 집합 $\operatorname{Arr}(\lambda)$, 역평면분할의 집합 $\operatorname{RPP}(\lambda)$, 정수표의 크기 $|T|$는 [[plane-partition|평면 분할]]의 것이고, 함수 $\Psi_\lambda : \operatorname{Arr}(\lambda) \to \operatorname{RPP}(\lambda)$는 [[local-transformation-bijection|표와 역평면분할의 전단사]]의 것이다. $\lambda \ne \emptyset$일 때 칸 $c \in [\lambda]$의 훅 길이 $\operatorname{h}_\lambda(c)$는 [[hook-lengths-in-a-row|한 행의 훅 길이]]의 것이다. $\mathbb{Z}[[{q}]]$는 정수의 환 $\mathbb{Z}$([[ring-examples|환의 예]]) 위의 [[formal-power-series|형식적 멱급수환]]이고, 무한집합 위의 합 $\sum$은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이다. 유한집합 위의 곱 $\prod_{c \in [\lambda]}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, 공집합 위의 곱은 $1$이다.

수의 분할 $\lambda$와 정수표 $T \in \operatorname{Arr}(\lambda)$에 대하여
$$
w_\lambda(T) = \sum_{c \in [\lambda]} \operatorname{h}_\lambda(c)\, T(c)
$$
로 둔다. $\lambda = \emptyset$이면 빈 합이므로 $0$이다. $w_\lambda$는 이 항목 안에서만 쓰는 이름이다. 다음이 성립한다.

1. (무게가 $m$인 정수표) $m \ge 0$이 정수이면, $\Psi_\lambda$는 $w_\lambda(T) = m$인 정수표 $T \in \operatorname{Arr}(\lambda)$ 전체에서 크기가 $m$인 역평면분할 $U \in \operatorname{RPP}(\lambda)$ 전체로 가는 [[injective-surjective-bijective|전단사]]를 준다. 두 집합은 유한집합이고 원소의 개수가 같다.
2. (생성함수) 족 $(q^{|U|})_{U \in \operatorname{RPP}(\lambda)}$는 합산 가능하고
   $$
   \begin{aligned}
   &\sum_{U \in \operatorname{RPP}(\lambda)} q^{|U|} \\
   &\quad = \prod_{c \in [\lambda]} \bigl(1 - q^{\operatorname{h}_\lambda(c)}\bigr)^{-1}
   \end{aligned}
   $$
   이다. $m \ge 0$일 때 양쪽의 $m$차 계수는 모양이 $\lambda$이고 크기가 $m$인 역평면분할의 개수이다. $\lambda = \emptyset$이면 양쪽이 $1$이다.
:::

:::english
Partitions $\lambda$ of numbers, the size $|\lambda|$ and the empty partition $\emptyset$ are as in the entry on integer partitions, and the Young diagram $[\lambda]$ is as in the entry on Young diagrams. The set $\operatorname{Arr}(\lambda)$ of integer arrays, the set $\operatorname{RPP}(\lambda)$ of reverse plane partitions and the size $|T|$ of an array are as in the entry on plane partitions, and the function $\Psi_\lambda : \operatorname{Arr}(\lambda) \to \operatorname{RPP}(\lambda)$ is that of the entry on the bijection between arrays and reverse plane partitions. For $\lambda \ne \emptyset$, the hook length $\operatorname{h}_\lambda(c)$ of a cell $c \in [\lambda]$ is as in the entry on the hook lengths in a row. $\mathbb{Z}[[{q}]]$ is the ring of formal power series over the integers, and sums $\sum$ over infinite sets are sums of summable families of power series. The product $\prod_{c \in [\lambda]}$ is the product over a finite set in a commutative ring, and the product over the empty set is $1$.

For a partition $\lambda$ and an array $T \in \operatorname{Arr}(\lambda)$ put
$$
w_\lambda(T) = \sum_{c \in [\lambda]} \operatorname{h}_\lambda(c)\, T(c).
$$
If $\lambda = \emptyset$, this is an empty sum, hence $0$. The name $w_\lambda$ is used only within this entry. The following hold.

1. (Arrays of weight $m$) For every integer $m \ge 0$, $\Psi_\lambda$ gives a bijection from the set of all arrays $T \in \operatorname{Arr}(\lambda)$ with $w_\lambda(T) = m$ to the set of all reverse plane partitions $U \in \operatorname{RPP}(\lambda)$ of size $m$. Both sets are finite and have the same number of elements.
2. (Generating function) The family $(q^{|U|})_{U \in \operatorname{RPP}(\lambda)}$ is summable and
   $$
   \begin{aligned}
   &\sum_{U \in \operatorname{RPP}(\lambda)} q^{|U|} \\
   &\quad = \prod_{c \in [\lambda]} \bigl(1 - q^{\operatorname{h}_\lambda(c)}\bigr)^{-1}.
   \end{aligned}
   $$
   For $m \ge 0$, the coefficient of degree $m$ on both sides is the number of reverse plane partitions of shape $\lambda$ and size $m$. If $\lambda = \emptyset$, both sides are $1$.
:::

## 직관

역평면분할의 값들은 이웃끼리 부등식으로 묶여 있어서 칸마다 따로 고를 수 없습니다. 그런데 정수표는 칸마다 아무 값이나 고를 수 있고, $\Psi_\lambda$가 정수표와 역평면분할을 하나씩 짝지웁니다. 얽힌 것을 세는 일이 얽히지 않은 것을 세는 일로 바뀝니다.

바뀌는 것이 하나 있습니다. 정수표의 칸 $c$에 $1$을 더하면 옮긴 역평면분할의 크기는 $1$이 아니라 $\operatorname{h}_\lambda(c)$만큼 늘어납니다. 그래서 크기가 $m$인 역평면분할을 세는 것은, 칸마다 액면이 $\operatorname{h}_\lambda(c)$인 동전이 있을 때 $m$원을 만드는 방법을 세는 것과 같습니다. 액면이 $h$인 동전 한 종류로 만들 수 있는 금액을 모두 적은 것이 $1 + q^h + q^{2h} + \cdots = (1 - q^h)^{-1}$이고, 동전의 종류마다 이것을 곱하면 (2)의 오른쪽이 됩니다. 두 칸의 훅 길이가 같으면 액면이 같은 서로 다른 동전으로 봅니다.

## 증명

:::idea
(1)은 옮긴 표의 크기를 훅 길이로 적은 식을 전단사 $\Psi_\lambda$와 함께 읽은 것이다. (2)는 오른쪽의 인수를 $1 + q^{h} + q^{2h} + \cdots$로 쓰고 곱을 펼친다. 펼친 항은 칸마다 지수를 하나씩 고른 것이므로 정수표와 같다.
:::

:::hint
$(1 - q^3)^{-1}(1 - q)^{-1}$을 펼칠 때 $q^{3a + b}$은 두 인수에서 무엇을 고른 항인가?
:::

:::proof
**(1)의 증명.** [[local-transformation-bijection|표와 역평면분할의 전단사]]의 (3)에 의해 $\Psi_\lambda$는 전단사이고, [[diagonal-sums-and-rectangle-sums|대각선의 합과 직사각형의 합]]의 (4)에 의해 모든 $T \in \operatorname{Arr}(\lambda)$에서 $|\Psi_\lambda(T)| = w_\lambda(T)$이다($\lambda = \emptyset$이면 양쪽이 $0$이다). 따라서 $w_\lambda(T) = m$인 것과 $\Psi_\lambda(T)$의 크기가 $m$인 것은 같은 말이고, $\Psi_\lambda$를 앞의 집합에 제한한 것은 뒤의 집합으로 가는 전단사이다. 뒤의 집합은 [[plane-partition|평면 분할]]의 (6)에 의해 유한집합이다. 그러므로 앞의 집합도 유한집합이고 원소의 개수가 같다([[number-of-elements-is-unique|원소의 개수의 유일성]]).

**(2)의 증명.** (1)의 두 집합이 모두 유한하므로 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (ii)에 의해 두 족 $(q^{|U|})_{U \in \operatorname{RPP}(\lambda)}$와 $(q^{w_\lambda(T)})_{T \in \operatorname{Arr}(\lambda)}$는 합산 가능하고, 앞의 합의 $m$차 계수는 크기가 $m$인 역평면분할의 개수이다. $|\Psi_\lambda(T)| = w_\lambda(T)$이므로 같은 항목의 (3)의 (i)로 첨자를 바꾸면
$$
\sum_{U \in \operatorname{RPP}(\lambda)} q^{|U|} = \sum_{T \in \operatorname{Arr}(\lambda)} q^{w_\lambda(T)}
$$
이다.

이제 오른쪽 합이 (2)의 곱과 같음을 보인다. $c \in [\lambda]$와 자연수 $m$에 대하여 $u_{c,m} = q^{\operatorname{h}_\lambda(c)\, m}$으로 둔다. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 (1)의 (i)에 의해 $\operatorname{h}_\lambda(c) \ge 1$이다. $n \ge 0$일 때 $\operatorname{h}_\lambda(c)\, m = n$이면 $m \le n$이고 $[\lambda]$는 유한집합이므로 그런 $(c, m)$은 유한 개이다. 따라서 족 $(u_{c,m})_{(c, m) \in [\lambda] \times \mathbb{N}}$은 합산 가능하다. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)에 의해
$$
1 + \sum_{m \ge 1} u_{c,m} = \bigl(1 - q^{\operatorname{h}_\lambda(c)}\bigr)^{-1}
$$
이다. [[formal-infinite-product|형식적 무한곱]]의 (7)의 (i)을 $I = [\lambda]$로 쓴다. $[\lambda]$가 유한집합이므로 그 진술의 집합 $M$은 $[\lambda]$에서 $\mathbb{Z}_{\ge 0}$으로 가는 함수 전체, 곧 $\operatorname{Arr}(\lambda)$이다. $T \in \operatorname{Arr}(\lambda)$이고 $E = \{c \in [\lambda] : T(c) \ne 0\}$이면 $T$에 해당하는 항은
$$
\prod_{c \in E} u_{c, T(c)} = \prod_{c \in E} q^{\operatorname{h}_\lambda(c)\, T(c)} = q^{w_\lambda(T)}
$$
이다. 마지막 등식은 지수법칙이고, $E$에 속하지 않는 칸은 $w_\lambda(T)$에 $0$을 더한다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)). 유한집합 위의 형식적 무한곱은 유한집합 위의 곱과 같으므로(형식적 무한곱의 (1))
$$
\begin{aligned}
&\prod_{c \in [\lambda]} \bigl(1 - q^{\operatorname{h}_\lambda(c)}\bigr)^{-1} \\
&\quad = \sum_{T \in \operatorname{Arr}(\lambda)} q^{w_\lambda(T)}
\end{aligned}
$$
이다. 앞의 식과 합치면 (2)의 등식이 나온다. $\lambda = \emptyset$이면 왼쪽은 빈 곱 $1$이고, $\operatorname{RPP}(\emptyset)$은 크기가 $0$인 원소 하나로 이루어지므로 합도 $1$이다.
:::

## 예시와 반례

:::example[모양이 $(2, 2)$일 때]
훅 길이는 첫째 행이 $3, 2$, 둘째 행이 $2, 1$입니다. 생성함수는
$$
\begin{aligned}
&\frac{1}{(1 - q^3)(1 - q^2)^2(1 - q)} \\
&\quad = 1 + q + 3q^2 + 4q^3 + 7q^4 + \cdots
\end{aligned}
$$
입니다. 크기가 $2$인 역평면분할은 다음 세 개입니다.
$$
\begin{array}{cc} 0 & 0 \\ 0 & 2 \end{array}
\qquad
\begin{array}{cc} 0 & 1 \\ 0 & 1 \end{array}
\qquad
\begin{array}{cc} 0 & 0 \\ 1 & 1 \end{array}
$$
왼쪽부터 차례로, 훅 길이가 $1$인 칸 $(2, 2)$에 $2$를 적은 정수표, 훅 길이가 $2$인 칸 $(1, 2)$에 $1$을 적은 정수표, 훅 길이가 $2$인 칸 $(2, 1)$에 $1$을 적은 정수표가 $\Psi_\lambda$로 옮겨 간 것입니다.
:::

:::example[모양이 $(3, 1)$일 때]
훅 길이는 첫째 행이 $4, 2, 1$, 둘째 행이 $1$입니다. 생성함수 $(1 - q^4)^{-1}(1 - q^2)^{-1}(1 - q)^{-2}$의 계수는 $0$차부터 $1, 2, 4, 6, 10, 14$입니다. 크기가 $2$인 것이 네 개인 까닭은, 액면이 $1$인 동전 두 종류와 액면이 $2$인 동전 한 종류로 $2$를 만드는 방법이 $1 + 1$에서 세 가지, $2$에서 한 가지이기 때문입니다. 역평면분할로 적으면 첫째 행과 둘째 행이 차례로 $(0, 0, 2)$와 $(0)$, $(0, 0, 1)$과 $(1)$, $(0, 0, 0)$과 $(2)$, $(0, 1, 1)$과 $(0)$입니다.
:::

:::counterexample[정수표의 크기를 그대로 두고 센 수]
$\Psi_\lambda$가 전단사라고 해서 크기가 같은 정수표와 역평면분할의 개수가 같지는 않습니다. 모양이 $(2, 2)$이고 크기가 $1$인 정수표는 $1$을 적을 칸을 고르는 방법만큼 네 개이지만, 크기가 $1$인 역평면분할은 $(2, 2)$에 $1$을 적은 것 하나뿐입니다. (1)에서 정수표를 $|T|$가 아니라 $w_\lambda(T)$로 나누는 까닭입니다.
:::

:::counterexample[열을 따라 커지는 표]
역평면분할의 조건을 "열을 따라 줄지 않는다"에서 "열을 따라 커진다"로 바꾸면 (2)의 식은 맞지 않습니다. $\lambda = (1, 1)$에서 $x < y$인 $0$ 이상인 정수의 쌍 $(x, y)$를 $x + y$에 따라 세면 $y = x + 1 + k$($k \ge 0$)이므로 생성함수가 $q\,(1 - q^2)^{-1}(1 - q)^{-1}$입니다. (2)의 오른쪽 $(1 - q^2)^{-1}(1 - q)^{-1}$과 $q$만큼 다르고, 크기가 $0$인 것이 없습니다.
:::

## 확인 질문

:::check[모양이 $\lambda \ne \emptyset$이고 크기가 $1$인 역평면분할은 몇 개인가요?]
떼어 낼 수 있는 칸의 개수와 같습니다. (1)에 의해 $w_\lambda(T) = 1$인 정수표를 세면 되고, 훅 길이는 모두 $1$ 이상이므로 그런 $T$는 훅 길이가 $1$인 칸 하나에 $1$을 적은 것입니다. 훅 길이가 $1$인 칸은 정확히 떼어 낼 수 있는 칸입니다. 예를 들어 $(3, 2, 1)$에서는 세 개이고 직사각형 모양에서는 언제나 하나입니다.
:::

:::check[$\lambda = (n)$이면 (2)는 무엇을 말하나요?]
훅 길이가 $n, n - 1, \dots, 1$이므로 오른쪽은 $\prod_{k=1}^{n} (1 - q^k)^{-1}$입니다. 왼쪽은 $0 \le t_1 \le \cdots \le t_n$인 정수의 열을 합에 따라 센 것이고, 거꾸로 읽어 $0$을 버리면 길이가 $n$ 이하인 수의 분할이 됩니다. 그래서 길이가 $n$ 이하인 분할의 생성함수를 얻습니다. 오른쪽은 모든 항이 $n$ 이하인 분할의 생성함수이기도 합니다.
:::

:::check[켤레인 두 모양 $\lambda$와 $\lambda'$의 생성함수는 왜 같나요?]
칸 $(i, j)$를 $(j, i)$로 보내면 훅 길이가 그대로이므로 (2)의 오른쪽이 같습니다. 역평면분할을 행과 열을 바꾸어 적으면 크기가 그대로인 전단사가 되므로 왼쪽에서도 바로 보입니다. 예를 들어 $(3, 3)$과 $(2, 2, 2)$에서는 둘 다 $1, 1, 3, 5, 9, 13$으로 시작합니다.
:::
