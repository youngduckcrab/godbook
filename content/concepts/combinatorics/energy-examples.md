---
title: 에너지의 예
title_en: Examples of Additive and Multiplicative Energy
aliases: [등차수열과 등비수열의 에너지, 0과 1로 된 벡터의 에너지, examples of additive energy, examples of multiplicative energy]
kind: proposition
field: combinatorics
msc: ["11B30", "11B75"]
level: undergrad
summary: 1 부터 n 까지의 자연수, 2의 거듭제곱의 집합, 0 과 1 로 된 벡터 전체의 집합에서 덧셈 에너지와 곱셈 에너지, 덧셈집합과 곱셈집합의 크기를 계산하거나 어림한다. 직곱에서 에너지가 곱해진다는 것도 증명한다.
requires: [group, finite-set, sumset, additive-energy, energy-and-sumset-size, solymosi-multiplicative-energy, ruzsa-calculus-examples, sum-of-integers-and-squares, power-of-a-real-number, external-direct-product, finite-direct-product, image-of-finite-set, double-counting, mathematical-induction]
proof: full
sources:
  - ref: solymosi-multiplicative-energy
    loc: "2절, p. 2 (Theorem 2.1 바로 아래)"
    checked: original
    note: "출처는 A 가 처음 n 개의 자연수의 집합일 때 Theorem 2.1 의 부등식이 분모의 로그 항의 거듭제곱을 빼면 가장 좋은 것이라고 적는다. (1)은 같은 집합에 그 어림을 써서 곱셈집합의 크기를 아래에서 어림한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
덧셈집합은 [[sumset|덧셈집합]]의 것이고, 덧셈 에너지 $E_{+}$, 곱셈 에너지 $E_{\times}$, 곱셈집합 $A \cdot B$는 [[additive-energy|덧셈 에너지]]의 것이다. 곱셈은 실수의 군 $\mathbb{R} - \{0\}$의 것이다. $n$은 자연수이고 $L(n)$은 [[solymosi-multiplicative-energy|솔리모시의 곱셈 에너지 어림]]의 이진 자릿수이다.

1. (등차수열의 곱셈) $A = \{1, 2, \dots, n\}$이면
   $$
   \begin{aligned}
   E_{\times}(A, A) &\le 4\,L(n)\,(2n - 1)^2, \\
   |A \cdot A| &\ge \frac{n^2}{16\,L(n)}
   \end{aligned}
   $$
   이다.
2. ($2$의 거듭제곱) $A = \{2^i : 0 \le i \le n - 1\}$이면 $|A| = n$이고
   $$
   \begin{aligned}
   |A \cdot A| &= 2n - 1, \\
   E_{\times}(A, A) &= \frac{n(2n^2 + 1)}{3}, \\
   |A + A| &= \frac{n(n + 1)}{2}, \\
   E_{+}(A, A) &= 2n^2 - n
   \end{aligned}
   $$
   이다.
3. (직곱) $G$와 $H$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A, B \subseteq G$와 $C, D \subseteq H$가 [[finite-set|유한집합]]이면, [[external-direct-product|직곱]] $G \times H$에서
   $$
   \begin{aligned}
   &(A \times C) + (B \times D) \\
   &\quad = (A + B) \times (C + D), \\
   &E_{+}(A \times C, B \times D) \\
   &\quad = E_{+}(A, B)\, E_{+}(C, D)
   \end{aligned}
   $$
   이다.
4. ($0$과 $1$로 된 벡터) $m$이 $0$ 이상인 정수이고, $\mathbb{Z}^m$이 $\mathbb{Z}$ $m$개의 [[finite-direct-product|직곱]]이며, $A \subseteq \mathbb{Z}^m$이 모든 성분이 $0$이나 $1$인 원소 전체의 집합이라 하자. 그러면
   $$
   \begin{gathered}
   |A| = 2^m, \qquad |A + A| = 3^m, \\
   E_{+}(A, A) = 6^m
   \end{gathered}
   $$
   이다.
:::

:::english
Sumsets are as in the entry on sumsets, and the additive energy $E_{+}$, the multiplicative energy $E_{\times}$ and the product set $A \cdot B$ are as in the entry on additive energy. Multiplication is that of the group $\mathbb{R} - \{0\}$ of real numbers. $n$ is a natural number and $L(n)$ is the binary length from the entry on Solymosi's bound.

1. (Multiplying an arithmetic progression) If $A = \{1, 2, \dots, n\}$, then
   $$
   \begin{aligned}
   E_{\times}(A, A) &\le 4\,L(n)\,(2n - 1)^2, \\
   |A \cdot A| &\ge \frac{n^2}{16\,L(n)}.
   \end{aligned}
   $$
2. (Powers of $2$) If $A = \{2^i : 0 \le i \le n - 1\}$, then $|A| = n$ and
   $$
   \begin{aligned}
   |A \cdot A| &= 2n - 1, \\
   E_{\times}(A, A) &= \frac{n(2n^2 + 1)}{3}, \\
   |A + A| &= \frac{n(n + 1)}{2}, \\
   E_{+}(A, A) &= 2n^2 - n.
   \end{aligned}
   $$
3. (Direct products) If $G$ and $H$ are abelian groups written additively and $A, B \subseteq G$ and $C, D \subseteq H$ are finite sets, then in the direct product $G \times H$
   $$
   \begin{aligned}
   &(A \times C) + (B \times D) \\
   &\quad = (A + B) \times (C + D), \\
   &E_{+}(A \times C, B \times D) \\
   &\quad = E_{+}(A, B)\, E_{+}(C, D).
   \end{aligned}
   $$
4. (Vectors of $0$s and $1$s) Let $m$ be an integer with $m \ge 0$, let $\mathbb{Z}^m$ be the direct product of $m$ copies of $\mathbb{Z}$, and let $A \subseteq \mathbb{Z}^m$ be the set of all elements whose components are all $0$ or $1$. Then
   $$
   \begin{gathered}
   |A| = 2^m, \qquad |A + A| = 3^m, \\
   E_{+}(A, A) = 6^m.
   \end{gathered}
   $$
:::

## 직관

(1)과 (2)의 두 집합은 서로 역할이 바뀐 짝입니다. $\{1, \dots, n\}$은 더하기에 정돈되어 있고, $2$의 거듭제곱은 곱하기에 정돈되어 있습니다. $2$의 거듭제곱을 곱하는 것은 지수를 더하는 것이므로, 곱셈 쪽의 두 값 $2n - 1$과 $\frac{n(2n^2+1)}{3}$은 등차수열의 덧셈 쪽의 값과 같습니다.

(1)의 둘째 부등식은 $n$단 곱셈표에 서로 다른 수가 적어도 $\frac{n^2}{16\,L(n)}$개 있다는 말입니다. 곱셈표의 칸은 $n^2$개이므로, 많이 겹치더라도 로그 크기의 비율보다 더 줄어들지는 않습니다.

(4)의 집합에서는 $|A + A|/|A| = (3/2)^m$입니다. 배증 상수가 $m$과 함께 커지지만, $|A|$와 견주면 $2$의 거듭제곱의 집합에서보다 천천히 커집니다. 원소가 $2^{10} = 1024$개일 때 여기서는 $(3/2)^{10} < 58$이고 $2$의 거듭제곱에서는 $\frac{1025}{2}$입니다. $E_{+}(A, A) = 6^m$은 가장 작은 값 $|A|^2 = 4^m$과 가장 큰 값 $|A|^3 = 8^m$의 사이에 있습니다.

## 증명

:::idea
(1)은 솔리모시의 어림에 $|A + A| = 2n - 1$을 넣습니다. (2)는 지수로 옮겨 셉니다. (3)은 두 성분을 따로 셉니다.
:::

:::hint
(2)의 덧셈 에너지에서는 $|A + A| = \frac{n(n + 1)}{2}$이 $i \le j$인 쌍 $(i, j)$의 개수와 같다는 것을 쓰세요.
:::

:::hint
(4)에서는 마지막 성분을 떼어 $\mathbb{Z}^{m+1}$을 $\mathbb{Z}^m \times \mathbb{Z}$로 보세요.
:::

:::proof
**(1)** [[ruzsa-calculus-examples|루자의 계산의 예]]의 (1)에 의해 $|A + A| = 2n - 1$이므로 솔리모시의 곱셈 에너지 어림의 (2)가 첫째 부등식이다. [[energy-and-sumset-size|덧셈 에너지와 덧셈집합의 크기]]의 (2)의 (ii)를 곱셈으로 읽으면 $n^4 \le |A \cdot A|\,E_{\times}(A, A)$이고, $(2n - 1)^2 \le 4n^2$이므로
$$
n^4 \le |A \cdot A| \cdot 16\,L(n)\,n^2
$$
이다. $16\,L(n)\,n^2$으로 나눈다.

**(2)** $|A| = n$과 $|A + A| = \frac{n(n + 1)}{2}$은 루자의 계산의 예의 (3)이다. $0$ 이상인 정수 $i$, $j$, $k$, $l$에서 $2^i 2^j = 2^{i+j}$이고, $2^{i+j} = 2^{k+l}$인 것은 정확히 $i + j = k + l$일 때이다([[power-of-a-real-number|거듭제곱]]의 (2)의 (i)과 (6)의 (iv)). 따라서 $I = \{0, 1, \dots, n - 1\}$이라 하면 지수를 대응시켜 $|A \cdot A| = |I + I|$이고 $E_{\times}(A, A) = E_{+}(I, I)$이다. $I$는 $\{1, \dots, n\}$의 평행이동이므로 루자의 계산의 예의 (1)과 덧셈 에너지의 (2)의 (ii), (4)에 의해 두 값은 $2n - 1$과 $\frac{n(2n^2 + 1)}{3}$이다.

덧셈 에너지를 구한다. $0 \le i \le j \le n - 1$인 쌍 $(i, j)$ 전체의 집합을 $J$라 하면, $j$마다 $i$가 $j + 1$개이므로 $|J| = \sum_{j=1}^{n} j = \frac{n(n + 1)}{2}$이다([[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (1)). $(i, j)$에 $2^i + 2^j$을 대응시키는 함수 $J \to A + A$는 전사이고 $|J| = |A + A|$이므로 단사이다([[image-of-finite-set|유한집합의 상]]의 (2)). 곧 $A + A$의 원소 $s$마다 $s = 2^i + 2^j$인 $(i, j) \in J$가 하나뿐이다. $i = j$이면 $r_{A,A}(s) = 1$이고 그런 $s$는 $n$개이다. $i < j$이면 $(2^i, 2^j)$과 $(2^j, 2^i)$의 두 쌍이 있어 $r_{A,A}(s) = 2$이고 그런 $s$는 $\frac{n(n + 1)}{2} - n = \frac{n(n - 1)}{2}$개이다. 덧셈 에너지의 (1)의 (ii)에 의해
$$
\begin{aligned}
E_{+}(A, A) &= n \cdot 1 + \frac{n(n - 1)}{2} \cdot 4 \\
&= 2n^2 - n
\end{aligned}
$$
이다.

**(3)** 직곱의 덧셈은 성분마다 하므로, $(A \times C) + (B \times D)$의 원소는 $(a + b, c + d)$($a \in A$, $b \in B$, $c \in C$, $d \in D$) 꼴의 원소이다. $a$, $b$와 $c$, $d$는 따로 고르므로 이것은 $(A + B) \times (C + D)$이다. 또
$$
(a, c) + (b, d) = (a', c') + (b', d')
$$
인 것은 정확히 $a + b = a' + b'$이고 $c + d = c' + d'$일 때이다. 따라서 이런 묶음을 정하는 것은 $a + b = a' + b'$인 묶음 $(a, a', b, b')$과 $c + d = c' + d'$인 묶음 $(c, c', d, d')$을 따로 정하는 것과 같고, 개수는 두 개수의 곱이다([[double-counting|두 가지로 세기]]의 (4)).

**(4)** $m$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $\mathbb{Z}^m$의 집합 $A$를 $A_m$으로 쓴다. $m = 0$이면 $\mathbb{Z}^0$은 원소가 하나인 군이고 $A_0$은 그 전체이므로 세 수가 모두 $1$이다. $m$에서 성립한다고 하자. 유한 직곱의 (3)의 동형사상 $\mathbb{Z}^{m+1} \to \mathbb{Z}^m \times \mathbb{Z}$는 $A_{m+1}$을 $A_m \times \{0, 1\}$로 옮긴다. 단사인 준동형은 원소의 개수, 덧셈집합의 크기, 덧셈 에너지를 바꾸지 않는다(덧셈집합의 (5), 유한집합의 상의 (2), 덧셈 에너지의 (2)의 (iii)). $T = \{0, 1\} \subseteq \mathbb{Z}$에서 $|T| = 2$이고 $T + T = \{0, 1, 2\}$는 원소가 $3$개이며, 표현의 수가 차례로 $1, 2, 1$이므로 $E_{+}(T, T) = 6$이다. (3)에 의해 세 수는 $m + 1$에서 각각 $2^m \cdot 2$, $3^m \cdot 3$, $6^m \cdot 6$이다.
:::

## 예시와 반례

:::example[등차수열의 두 에너지]
$A = \{1, 2, \dots, n\}$에서 직접 센 값입니다. 덧셈 에너지는 덧셈 에너지의 (4)의 공식과 같습니다.

| $n$ | $E_{+}(A, A)$ | $E_{\times}(A, A)$ | $\lvert A + A \rvert$ | $\lvert A \cdot A \rvert$ |
|---|---|---|---|---|
| $4$ | $44$ | $32$ | $7$ | $9$ |
| $8$ | $344$ | $160$ | $15$ | $30$ |
| $16$ | $2736$ | $832$ | $31$ | $97$ |
| $100$ | $666700$ | $52160$ | $199$ | $2906$ |

$n = 100$에서 (1)의 어림은 $|A \cdot A| \ge \frac{10000}{112} > 89$로, 실제 값보다 훨씬 작습니다.
:::

:::example[2의 거듭제곱 넷]
$A = \{1, 2, 4, 8\}$이면 (2)에 의해 $|A \cdot A| = 7$, $E_{\times}(A, A) = 44$, $|A + A| = 10$, $E_{+}(A, A) = 28$입니다. 곱셈 쪽의 두 값은 위의 표에서 $n = 4$일 때의 덧셈 쪽 값과 같습니다.
:::

:::counterexample[덧셈 에너지가 같아도 덧셈집합의 크기는 다를 수 있다]
에너지와 덧셈집합의 크기는 서로를 정하지 않습니다. $\mathbb{Z}$에서 $A = \{0, 1, 2, 4\}$와 $A' = \{0, 1, 3, 4\}$를 보세요. $A$의 합 $0, 1, 2, 3, 4, 5, 6, 8$의 표현의 수는 차례로 $1, 2, 3, 2, 3, 2, 2, 1$이므로 $|A + A| = 8$이고 $E_{+}(A, A) = 36$입니다. $A'$의 합 $0, 1, \dots, 8$의 표현의 수는 차례로 $1, 2, 1, 2, 4, 2, 1, 2, 1$이므로 $|A' + A'| = 9$이고 $E_{+}(A', A') = 36$입니다.
:::

## 확인 질문

:::check[(4)의 집합에서 $m = 2$이면 $A + A$는 어떤 집합인가요?]
성분이 모두 $0, 1, 2$ 가운데 하나인 벡터 전체이고 $9$개입니다. 덧셈 에너지는 $36$입니다.
:::

:::check[(2)의 집합에서 $n$이 커지면 솔리모시의 어림의 두 쪽은 얼마나 떨어져 있나요?]
왼쪽 $E_{\times}(A, A)$는 $n^3$에 비례하는 크기이고, 오른쪽 $4\,L(n)\,|A + A|^2$은 $n^4\,L(n)$에 비례하는 크기입니다. 이 집합에서는 어림이 느슨합니다.
:::
