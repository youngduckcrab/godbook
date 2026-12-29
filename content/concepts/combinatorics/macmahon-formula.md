---
title: 평면 분할의 생성함수
title_en: The Generating Function of Plane Partitions
aliases: ["맥마흔의 공식", "맥마흔 공식", "평면 분할의 무한곱", "상자 안의 평면 분할의 생성함수", "MacMahon's formula", "MacMahon function", "generating function for plane partitions"]
kind: theorem
field: combinatorics
msc: ["05A17", "05A15", "11P81"]
level: undergrad
summary: "평면 분할을 크기에 따라 세는 형식적 멱급수가, m 번째 인수를 m 번씩 거듭해 곱한 무한곱과 같다는 맥마흔의 공식을 증명한다. 직사각형 안에 드는 평면 분할의 생성함수를 훅 길이로 구한 뒤, 차수를 하나 정할 때마다 충분히 큰 직사각형에서 계수를 읽는다. 행의 수를 제한한 꼴도 함께 얻는다."
requires: [cartesian-product, number-of-elements-is-unique, toggle-on-diagonals, formal-power-series, coefficientwise-limit, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, product-over-a-finite-set-in-a-commutative-ring, ring-examples, integer-partition, young-diagram, hook-lengths-in-a-row, plane-partition, reverse-plane-partitions-and-hook-lengths]
proof: full
sources:
  - ref: bal-bhatnagar-partition-frequency
    loc: "2. Enumeration of Partitions, 식 (2.1) (p. 5), Examples 2.1 의 (5) Plane partitions (p. 9)"
    checked: original
    note: "(2)의 등식을 진술로 쓰는 곳이다. 출처는 식 (2.1)의 무한곱에서 k번째 인수의 지수를 k 로 둔 것이 평면 분할의 경우라고 말하고, 크기 k 의 항이 k 가지 색을 갖는 분할로 읽을 수 있다고 하며 다른 책의 정리를 가리킨다. 증명은 적지 않는다. 예시 '색을 칠한 분할로 센 $4$차 계수'는 이 해석을 쓴다."
  - ref: hopkins-rsk-via-local-transformations
    loc: "3. An application: hook-length formulas, Corollary 14 (p. 9)"
    checked: original
    note: "(1)은 이 따름정리에서 모양을 직사각형으로 둔 것이다. 출처는 모양 λ 를 하나 정한 꼴까지만 다루고, 이 항목은 직사각형을 키워 (2)와 (3)을 얻는다."
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.2 High-dimensional integer partitions, 식 (3)과 그 앞 문단 (p. 3), p. 4 의 첫 두 문단; p. 5; 2.2 의 마지막 문단 (pp. 10–11)"
    checked: original
    note: "출처가 p. 5 에서 'MacMahon’s formula' 라 부르는 식 (3)은 이 항목의 (2)와 다른 공식이다. n × n 행렬이고 값도 n 이하인 평면 분할의 개수 P₂(n) 을 유한 곱으로 적은 것이고, pp. 10–11 은 a × b 직사각형 안에서 값이 c 이하인 것의 개수도 적는다. 이 항목은 값의 크기를 제한한 개수를 다루지 않는다. 출처는 평면 분할을 1897년에 맥마흔이 도입했다고 적는다. 값의 합을 정해 세는 문제는 p. 4 에서 따로 말한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면 분할과 그 받침 $D_\pi$, 크기 $|\pi|$, $n$의 평면 분할의 개수 $\operatorname{pp}(n)$은 [[plane-partition|평면 분할]]의 것이고, 지수로 줄여 쓴 분할 $(b^a)$는 [[integer-partition|수의 분할과 합성열]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이고 $\min(a, m)$은 [[toggle-on-diagonals|대각선의 토글]]의 것이다. $\mathbb{Z}[[{q}]]$는 정수의 환 $\mathbb{Z}$([[ring-examples|환의 예]]) 위의 [[formal-power-series|형식적 멱급수환]]이고, 무한곱은 [[formal-infinite-product|형식적 무한곱]]이다. $m \ge 1$이고 $r \ge 0$인 정수이면 $(1 - q^m)^{-r}$은 $(1 - q^m)^{-1}$의 $r$제곱이다.

$S \subseteq \mathbb{N} \times \mathbb{N}$이고 $n \ge 0$이 정수일 때, 받침이 $S$에 포함되는 $n$의 평면 분할의 개수를 $\operatorname{pp}_S(n)$으로 쓴다. $n$의 평면 분할은 유한 개이므로(평면 분할의 (2)) 이 개수가 정해진다. $\operatorname{pp}_S$는 이 항목 안에서만 쓰는 이름이다. $\operatorname{pp}_{\mathbb{N} \times \mathbb{N}} = \operatorname{pp}$이다.

$a$, $b$가 자연수일 때 다음이 성립한다.

1. (직사각형 안의 평면 분할) $B = \{1, \dots, a\} \times \{1, \dots, b\}$이면
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \operatorname{pp}_B(n)\, q^n \\
   &\quad = \prod_{(i, j) \in B} \bigl(1 - q^{i+j-1}\bigr)^{-1}
   \end{aligned}
   $$
   이다.
2. (맥마흔의 공식) 족 $\bigl((1 - q^m)^{-m}\bigr)_{m \ge 1}$은 곱할 수 있고
   $$
   \sum_{n \ge 0} \operatorname{pp}(n)\, q^n = \prod_{m \ge 1} (1 - q^m)^{-m}
   $$
   이다.
3. (행의 수를 제한한 꼴) $S = \{1, \dots, a\} \times \mathbb{N}$이면, 곧 첫 $a$개의 행 밖에서 값이 모두 $0$인 평면 분할을 세면
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \operatorname{pp}_S(n)\, q^n \\
   &\quad = \prod_{m \ge 1} (1 - q^m)^{-\min(a, m)}
   \end{aligned}
   $$
   이고, 오른쪽의 족은 곱할 수 있다.
:::

:::english
Plane partitions, their support $D_\pi$ and size $|\pi|$, and the number $\operatorname{pp}(n)$ of plane partitions of $n$ are as in the entry on plane partitions, and the partition $(b^a)$ in exponent notation is as in the entry on integer partitions. $\mathbb{N}$ is the set of positive integers, and $\min(a, m)$ is as in the entry on toggles on diagonals. $\mathbb{Z}[[{q}]]$ is the ring of formal power series over the integers, and infinite products are formal infinite products. For integers $m \ge 1$ and $r \ge 0$, $(1 - q^m)^{-r}$ is the $r$th power of $(1 - q^m)^{-1}$.

For $S \subseteq \mathbb{N} \times \mathbb{N}$ and an integer $n \ge 0$ we write $\operatorname{pp}_S(n)$ for the number of plane partitions of $n$ whose support is contained in $S$. This number is defined because there are only finitely many plane partitions of $n$ (by (2) of the entry on plane partitions). The name $\operatorname{pp}_S$ is used only within this entry. We have $\operatorname{pp}_{\mathbb{N} \times \mathbb{N}} = \operatorname{pp}$.

Let $a$ and $b$ be positive integers. The following hold.

1. (Plane partitions in a rectangle) If $B = \{1, \dots, a\} \times \{1, \dots, b\}$, then
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \operatorname{pp}_B(n)\, q^n \\
   &\quad = \prod_{(i, j) \in B} \bigl(1 - q^{i+j-1}\bigr)^{-1}.
   \end{aligned}
   $$
2. (MacMahon's formula) The family $\bigl((1 - q^m)^{-m}\bigr)_{m \ge 1}$ is multipliable and
   $$
   \sum_{n \ge 0} \operatorname{pp}(n)\, q^n = \prod_{m \ge 1} (1 - q^m)^{-m}.
   $$
3. (Bounded number of rows) If $S = \{1, \dots, a\} \times \mathbb{N}$, that is, if we count the plane partitions whose values outside the first $a$ rows are all $0$, then
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \operatorname{pp}_S(n)\, q^n \\
   &\quad = \prod_{m \ge 1} (1 - q^m)^{-\min(a, m)},
   \end{aligned}
   $$
   and the family on the right-hand side is multipliable.
:::

## 직관

수의 분할의 생성함수는 $\prod_{m \ge 1} (1 - q^m)^{-1}$입니다. 평면 분할로 넘어가면 지수가 모두 $1$이던 것이 $1, 2, 3, \dots$으로 바뀝니다. 이 지수는 칸을 세어 얻은 것입니다. 직사각형을 $180$도 돌려 훅 길이를 적으면 칸 $(i, j)$에 $i + j - 1$이 놓입니다.
$$
\begin{array}{cccc}
1 & 2 & 3 & \cdots \\
2 & 3 & 4 & \cdots \\
3 & 4 & 5 & \cdots \\
\vdots & \vdots & \vdots &
\end{array}
$$
같은 수 $m$은 오른쪽 위에서 왼쪽 아래로 내려가는 비스듬한 줄에 $m$번 나옵니다. 행을 $a$개만 두면 그 줄이 잘려 $\min(a, m)$번만 나옵니다.

직사각형 안에서는 [[reverse-plane-partitions-and-hook-lengths|역평면분할과 훅 길이]]가 곧바로 답을 줍니다. 전체를 얻으려면 직사각형을 끝없이 키워야 하는데, 계수마다 따로 보면 끝없이 키울 필요가 없습니다. 크기가 $N$ 이하인 평면 분할은 $N \times N$ 정사각형 밖에 $0$이 아닌 값을 가질 수 없고, 그 밖의 칸이 주는 인수도 $N$차 이하의 계수를 바꾸지 않습니다. 그래서 $N$차까지의 계수는 이미 $N \times N$ 정사각형에서 정해져 있습니다.

## 증명

:::idea
직사각형 안의 평면 분할을 $180$도 돌려 역평면분할로 바꾸고 훅 길이의 곱을 쓰면 (1)이다. 차수 $N$을 정하고 한 변이 $N$ 이상인 직사각형을 잡으면 왼쪽의 계수와 오른쪽의 계수가 모두 그 직사각형 안에서 정해진다. 마지막에 $i + j - 1$이 같은 칸끼리 묶는다.
:::

:::hint
$(b^a)$에서 칸 $(i, j)$의 훅 길이는 얼마이고, $(a + 1 - i, b + 1 - j)$의 훅 길이는 얼마인가?
:::

:::hint
$i > N$이거나 $j > N$이면 $i + j - 1$은 얼마 이상인가?
:::

:::proof
**(1)의 증명.** [[plane-partition|평면 분할]]의 (7)에 의해 $[(b^a)] = B$이고, 받침이 $B$에 드는 평면 분할 전체와 $\operatorname{RPP}((b^a))$ 사이에 크기를 지키는 전단사가 있다. 따라서 $\operatorname{pp}_B(n)$은 모양이 $(b^a)$이고 크기가 $n$인 역평면분할의 개수이고, [[reverse-plane-partitions-and-hook-lengths|역평면분할과 훅 길이]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{n \ge 0} \operatorname{pp}_B(n)\, q^n \\
&\quad = \prod_{c \in B} \bigl(1 - q^{\operatorname{h}(c)}\bigr)^{-1}
\end{aligned}
$$
이다. 여기서 $\operatorname{h}(c)$는 $(b^a)$에서 칸 $c$의 훅 길이이다. $(b^a)$는 처음 $a$개의 항이 $b$이고, 그 켤레 분할은 처음 $b$개의 항이 $a$이다($B$의 열마다 칸이 $a$개이므로 [[young-diagram|영 그림과 켤레 분할]]의 켤레 분할의 정의에서 나온다). 그러므로 [[hook-lengths-in-a-row|한 행의 훅 길이]]의 정의에 의해 $(i, j) \in B$이면 $\operatorname{h}(i, j) = (b - j) + (a - i) + 1$이고
$$
\begin{aligned}
&\operatorname{h}(a + 1 - i,\ b + 1 - j) \\
&\quad = (j - 1) + (i - 1) + 1 \\
&\quad = i + j - 1
\end{aligned}
$$
이다. $(i, j)$를 $(a + 1 - i, b + 1 - j)$로 보내는 함수는 $B$에서 $B$로 가고 두 번 하면 제자리이므로 전단사이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (3)으로 첨자를 바꾸면 (1)이 나온다.

**(2)와 (3)의 증명.** 두 경우를 함께 다룬다. $S$는 $\mathbb{N} \times \mathbb{N}$이거나 $\{1, \dots, a\} \times \mathbb{N}$이라 하고, 정수 $N \ge 1$에 대하여 앞의 경우에는 $B_N = \{1, \dots, N\} \times \{1, \dots, N\}$, 뒤의 경우에는 $B_N = \{1, \dots, a\} \times \{1, \dots, N\}$으로 둔다. $(i, j) \in S$이면 $f_{i,j} = (1 - q^{i+j-1})^{-1}$로 둔다. $i + j - 1 \ge 1$이다.

*족 $(f_{i,j})_{(i,j) \in S}$는 곱할 수 있고, $B_N$은 $N$차까지 통한다.* $N \ge 1$이고 $(i, j) \in S - B_N$이라 하자. $B_N$의 정의에서 $i > N$이거나 $j > N$이고, 다른 하나는 $1$ 이상이므로 $i + j - 1 \ge N + 1$이다. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)에 의해 $f_{i,j} = \sum_{r \ge 0} q^{(i+j-1)r}$이므로 $f_{i,j}$와 $1$의 계수는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 뜻으로 $N$차까지 같다. $B_N$은 유한집합이고 $N$은 아무 자연수이므로 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (i)에 의해 $(f_{i,j} - 1)_{(i,j) \in S}$는 합산 가능하다. 곧 $(f_{i,j})_{(i,j) \in S}$는 곱할 수 있다.

*$\sum_{n \ge 0} \operatorname{pp}_S(n)\, q^n = \prod_{(i,j) \in S} f_{i,j}$이다.* $N \ge 1$이라 하자. 형식적 무한곱의 정의와 (1)에 의해, 오른쪽의 계수는 $N$차까지 $\sum_{n \ge 0} \operatorname{pp}_{B_N}(n)\, q^n$의 계수와 같다. $n \le N$이고 $\pi$가 받침이 $S$에 드는 $n$의 평면 분할이라 하자. 평면 분할의 (2)에 의해 $(i, j) \in D_\pi$이면 $ij \le n \le N$이므로 $i \le N$이고 $j \le N$이다. 따라서 $D_\pi \subseteq B_N$이다. 거꾸로 $B_N \subseteq S$이므로 받침이 $B_N$에 드는 평면 분할은 받침이 $S$에 든다. 그러므로 $0 \le n \le N$이면 $\operatorname{pp}_S(n) = \operatorname{pp}_{B_N}(n)$이다. 결국 두 멱급수의 계수는 모든 $N$에서 $N$차까지 같으므로 두 멱급수는 같다.

*묶기.* $(i, j) \in S$에 $p(i, j) = i + j - 1 \in \mathbb{N}$을 대응시키고, 자연수 $m$마다 $A_m = \{(i, j) \in S : i + j - 1 = m\}$이라 하자. $(i, j) \in A_m$이면 $j = m + 1 - i$이므로 원소는 $i$로 정해진다. $j \ge 1$인 것은 $i \le m$인 것과 같으므로 $i$는 $S = \mathbb{N} \times \mathbb{N}$이면 $1, \dots, m$이고, $S = \{1, \dots, a\} \times \mathbb{N}$이면 $1, \dots, \min(a, m)$이다. 따라서 $|A_m|$은 앞의 경우에 $m$, 뒤의 경우에 $\min(a, m)$이다. $A_m$ 위의 곱은 같은 멱급수 $(1 - q^m)^{-1}$을 $|A_m|$번 곱한 것이므로 $(1 - q^m)^{-|A_m|}$이다(가환환 값의 유한집합 위의 곱의 (4)의 (ii)). [[formal-infinite-product|형식적 무한곱]]의 (4)에 의해 족 $\bigl((1 - q^m)^{-|A_m|}\bigr)_{m \ge 1}$은 곱할 수 있고
$$
\prod_{m \ge 1} (1 - q^m)^{-|A_m|} = \prod_{(i, j) \in S} f_{i,j}
$$
이다. 이것이 (2)와 (3)이다.
:::

## 예시와 반례

:::example[$2 \times 2$ 정사각형 안의 평면 분할]
$a = b = 2$이면 $i + j - 1$의 값은 $1, 2, 2, 3$이므로 (1)의 오른쪽은
$$
\begin{aligned}
&\frac{1}{(1 - q)(1 - q^2)^2(1 - q^3)} \\
&\quad = 1 + q + 3q^2 + 4q^3 + \cdots
\end{aligned}
$$
입니다. $2$차까지는 $\operatorname{pp}(0), \operatorname{pp}(1), \operatorname{pp}(2)$와 같고, $3$차에서는 $\operatorname{pp}(3) = 6$보다 $2$가 작습니다. $3$의 평면 분할 가운데 정사각형 밖으로 나가는 것은 $1$ 세 개를 첫째 행에 늘어놓은 것과 첫째 열에 늘어놓은 것 두 개입니다.
:::

:::example[색을 칠한 분할로 센 $4$차 계수]
(2)의 오른쪽에서 인수 $(1 - q^m)^{-m}$은 $(1 - q^m)^{-1}$이 $m$개 곱해진 것입니다. 그래서 $n$차 계수는 크기 $m$의 항에 $m$가지 색 가운데 하나를 칠한 $n$의 분할의 개수로 읽을 수 있습니다. $n = 4$이면 $4$는 네 가지, $3 + 1$은 세 가지, $2 + 2$는 두 색에서 순서 없이 둘을 고르는 세 가지, $2 + 1 + 1$은 두 가지, $1 + 1 + 1 + 1$은 한 가지입니다. 모두 $4 + 3 + 3 + 2 + 1 = 13 = \operatorname{pp}(4)$입니다.
:::

:::example[행이 두 개 이하인 평면 분할]
$a = 2$이면 (3)의 오른쪽은 $(1 - q)^{-1} \prod_{m \ge 2} (1 - q^m)^{-2}$이고 계수는 $0$차부터 $1, 1, 3, 5, 10, 16$입니다. $\operatorname{pp}(4) = 13$과의 차 $3$은 셋째 행에 $0$이 아닌 값이 있는 $4$의 평면 분할의 개수입니다. 첫째 열이 $1, 1, 1, 1$인 것, 첫째 열이 $2, 1, 1$인 것, 첫째 열이 $1, 1, 1$이고 $(1, 2)$의 값이 $1$인 것입니다.
:::

:::counterexample[한 변이 $n$보다 작은 정사각형]
$n \ge 2$일 때 $n$차 계수를 읽으려고 한 변이 $n - 1$인 정사각형을 쓰면 모자랍니다. $3 \times 3$ 정사각형에서 (1)의 계수는 $0$차부터 $1, 1, 3, 6, 11$이고, $4$차 계수가 $\operatorname{pp}(4) = 13$보다 작습니다. $1$ 네 개를 한 행이나 한 열에 늘어놓은 평면 분할이 정사각형에 들지 않기 때문입니다.
:::

:::counterexample[지수를 모두 $1$로 둔 곱]
$\prod_{m \ge 1} (1 - q^m)^{-1}$은 $a = 1$일 때의 (3)이고, 첫째 행 밖의 값이 모두 $0$인 평면 분할, 곧 수의 분할만 셉니다. $2$차 계수가 $2$이고 $\operatorname{pp}(2) = 3$과 다릅니다. 빠진 것은 $1$ 두 개를 첫째 열에 놓은 평면 분할입니다.
:::

## 확인 질문

:::check[행의 수를 $a$ 이하로 제한해도 $n$의 평면 분할의 개수가 달라지지 않는 것은 언제인가요?]
$n \le a$일 때입니다. $n$의 평면 분할의 받침에 $(i, j)$가 들면 $ij \le n$이므로 $i \le n \le a$입니다. (2)와 (3)의 곱에서도 $m \le a$이면 $\min(a, m) = m$이어서 $a$차까지의 계수가 같습니다. $n > a$이면 첫째 열에 $1$을 $n$개 놓은 평면 분할이 빠지므로 개수가 줄어듭니다.
:::

:::check[열의 수를 $a$ 이하로 제한하면 생성함수는 어떻게 되나요?]
(3)과 같습니다. 평면 분할 $\pi$에 $(i, j)$에서의 값이 $\pi(j, i)$인 함수를 대응시키면 크기가 그대로인 평면 분할이 되고, 두 번 하면 제자리입니다. 이 전단사가 행의 제한을 열의 제한으로 바꿉니다.
:::

:::check[증명에서 형식적 무한곱의 (2)처럼 부분곱의 극한을 쓰지 않고 $N$차까지 통하는 집합을 쓴 까닭은 무엇인가요?]
두 길 모두 됩니다. $N$차까지 통하는 집합을 쓰면 왼쪽과 오른쪽을 같은 정사각형 $B_N$에서 한꺼번에 비교할 수 있습니다. $n \le N$이면 크기가 $n$인 평면 분할이 모두 $B_N$ 안에 들고, $B_N$ 밖의 인수는 $N$차 이하의 계수를 바꾸지 않습니다. 이 두 사실은 모두 $B_N$ 밖의 칸 $(i, j)$에서 $i$나 $j$가 $N$보다 크다는 데서 나옵니다.
:::
