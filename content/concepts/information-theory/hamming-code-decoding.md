---
title: 해밍 부호의 복호
title_en: Decoding a Hamming Code
aliases: [해밍 복호, 해밍 부호의 증후 복호, Hamming decoding, syndrome decoding of a Hamming code]
kind: theorem
proof: full
field: information-theory
msc: ["94B05", "94B35"]
level: undergrad
summary: 해밍 행렬 H 와 받은 단어 y 에 대하여, Hy = 0 이면 y 를, 아니면 Hy = a·(H 의 l 번째 열)인 하나뿐인 쌍 (a, l) 로 y − a eₗ 을 내는 함수 dec_H 는 언제나 부호어를 내고, 그 부호어는 y 에 거리가 1 이하인 하나뿐인 부호어이다. 보낸 부호어 c 에 오류 z 가 더해졌을 때 dec_H 가 c 를 되찾는 것은 정확히 오류가 1 개 이하일 때이고, 오류가 2 개이면 c 와 세 자리가 다른 부호어를 낸다. 이진의 경우 열을 이진 표기 순서로 둔 Bₘ 에서는 증후의 이진 값이 오류의 자리이다.
requires: [set, function, finite-set, field, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, nearest-codeword-decoding, linear-code, linear-code-examples, parity-check-matrix, syndrome, minimum-distance-from-columns-of-parity-check-matrix, single-error-correcting-criterion, syndrome-decoding-of-single-errors, perfect-code, hamming-code, parameters-of-hamming-code, hamming-code-is-perfect]
sources:
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercises 의 Exercise 26 (b), p.112, (d), p.112–113; 8.4절 Efficient Decoding 의 Proposition 8.36, Theorem 8.37, Example 8.38, p.106–107"
    checked: original
    note: "출처 Exercise 26 (b)는 i 번째 열이 i 의 이진 표기인 행렬에서 'the syndrome immediately tells us which bit is in error' 라고 적고, 받은 단어 (101011) 의 증후와 오류의 자리를 묻는다. 이 항목의 (4)의 둘째 문장이 이것을 B_m 에 대하여 진술한다. 출처의 그 물음은 3 × 6 행렬(이 사이트의 해밍 행렬이 아닌 것)에 대한 것이다. Proposition 8.36 은 받은 단어 x = c + e 의 증후가 오류 e 의 증후와 같다는 것이고, Theorem 8.37 은 이진 행렬 H 의 핵이 single error-correcting 일 때 오류가 많아야 하나이면 증후가 0 인지, H 의 몇 번째 열과 같은지로 오류의 자리를 안다는 것이다. 이 둘의 일반 유한체판이 이 사이트의 증후로 한 개의 오류 고치기이고, 이 항목의 (3)의 (i)은 그것을 해밍 행렬에서 다시 보인 것이다. Example 8.38 은 이진 3 × 6 행렬에서 증후가 어느 열과도 같지 않은 받은 단어 y 를 들고 'multiple errors must have occurred' 라고 적는다. 해밍 행렬에서는 0 이 아닌 모든 증후가 어느 열의 0 이 아닌 배수이므로 그런 받은 단어가 없고, 이 항목의 (3)은 오류가 둘인 받은 단어가 늘 틀린 부호어로 복호된다는 것을 진술한다. Exercise 26 (d)의 'Every possible syndrome except 0 occurs as a column' 은 확인 질문 '해밍 부호에서 받은 단어의 증후가 어느 열의 배수도 아니어서 복호가 멈추는 일이 있는가?' 의 답을 이진의 경우에 말한 것이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.3절 Perfect codes and designs 의 Example 1.12, p.14"
    checked: original
    note: "출처 Example 1.12 는 해밍 부호에서 반지름 1 인 구의 원소가 q^m 개이고 부호가 perfect 라고 적는다. 이 항목의 (1)에서 dec_H(y) 가 y 에 거리가 1 이하인 하나뿐인 부호어라는 것은 이 완전성의 덮개 꼴이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
해밍 행렬, 해밍 부호, 선두 자리 $\operatorname{ld}$, 선두 성분, 이진 값 $\operatorname{bin}$, 행렬 $B_m$은 [[hamming-code|해밍 부호]]의 것이다. 선형 부호는 [[linear-code|선형 부호]]의 것, 증후는 [[syndrome|증후]]의 것, 해밍 거리 $d_{\mathrm{H}}$와 해밍 무게 $\operatorname{wt}$는 [[hamming-distance|해밍 거리]]와 [[hamming-weight|해밍 무게]]의 것이며, "가장 가까운 부호어"는 [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 것이다. $M_{m \times n}(F)$, 열, $e_l$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, $Hy$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $T_H$와 $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

$F$가 유한체, $m \ge 2$이고, $H \in M_{m \times n}(F)$가 $F$ 위의 행이 $m$개인 해밍 행렬이며 $l$번째 열이 $\mathbf{h}_l$이고, $C = \operatorname{Ker} T_H$라 하자. [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (1)에 의해 $H$는 $C$의 검사 행렬이므로 $Hy$는 $H$에 관한 $y$의 증후이다.

**해밍 복호.** $y \in F^n$에 대하여 $F^n$의 원소 $\operatorname{dec}_H(y)$를 다음과 같이 정한다.
- $Hy = 0$이면 $\operatorname{dec}_H(y) = y$이다.
- $Hy \ne 0$이면 해밍 부호의 (3)의 (ii)에 의해 $Hy = a\, \mathbf{h}_l$인 $a \in F$와 $l \in \{1, \dots, n\}$의 쌍이 정확히 하나 있고 $a = (Hy)_{\operatorname{ld}(Hy)} \ne 0$이다. 그 쌍으로 $\operatorname{dec}_H(y) = y - a e_l$이다.

이렇게 정한 함수 $\operatorname{dec}_H : F^n \to F^n$을 **$H$에 의한 해밍 복호**라 한다. 다음이 성립한다.

1. (언제나 부호어를 낸다) 모든 $y \in F^n$에서 $\operatorname{dec}_H(y) \in C$이다. $Hy = 0$이면 $d_{\mathrm{H}}(y, \operatorname{dec}_H(y)) = 0$이고, $Hy \ne 0$이면 $d_{\mathrm{H}}(y, \operatorname{dec}_H(y)) = 1$이다. $\operatorname{dec}_H(y)$는 $d_{\mathrm{H}}(y, c) \le 1$인 하나뿐인 $c \in C$이고, $C$에서 $y$에 가장 가까운 하나뿐인 부호어이다.
2. (부호에만 기댄다) $H' \in M_{m' \times n}(F)$도 해밍 행렬이고 $\operatorname{Ker} T_{H'} = C$이면 $\operatorname{dec}_{H'} = \operatorname{dec}_H$이다.
3. (오류의 개수) $c \in C$, $z \in F^n$이고 $r = c + z$라 하자.
   - (i) $\operatorname{dec}_H(r) = c$인 것은 정확히 $\operatorname{wt}(z) \le 1$일 때이다. 이때 $z = 0$이면 $Hr = 0$이고, $z = b e_i$($b \ne 0$)이면 $Hr = b\, \mathbf{h}_i$이며 $\operatorname{dec}_H(r) = r - b e_i$이다.
   - (ii) $\operatorname{wt}(z) = 2$이면 $\operatorname{dec}_H(r)$은 $c$와 다른 부호어이고 $d_{\mathrm{H}}(\operatorname{dec}_H(r), c) = 3$이다.
4. (이진의 경우) $F = \mathbb{Z}_2$이고 $Hy \ne 0$이면 $Hy = \mathbf{h}_l$인 $l$이 정확히 하나 있고, $\operatorname{dec}_H(y)$는 $y$의 $l$번째 좌표를 바꾼 단어 $y - e_l$이다. 특히 $H = B_m$이면 $l = \operatorname{bin}(B_m y)$이다.
:::

:::english
Let $F$ be a finite field, $m \ge 2$, let $H \in M_{m \times n}(F)$ be a Hamming matrix with columns $\mathbf{h}_l$, and $C = \operatorname{Ker} T_H$; $H$ is a parity-check matrix of $C$. For $y \in F^n$ define $\operatorname{dec}_H(y) = y$ if $Hy = 0$, and $\operatorname{dec}_H(y) = y - a e_l$ if $Hy \ne 0$, where $(a, l)$ is the unique pair with $Hy = a\, \mathbf{h}_l$ (then $a = (Hy)_{\operatorname{ld}(Hy)} \ne 0$).

1. $\operatorname{dec}_H(y) \in C$ for every $y$; its distance from $y$ is $0$ if $Hy = 0$ and $1$ otherwise; it is the unique codeword within distance $1$ of $y$ and the unique nearest codeword to $y$.
2. If $H'$ is another Hamming matrix with $\operatorname{Ker} T_{H'} = C$, then $\operatorname{dec}_{H'} = \operatorname{dec}_H$.
3. Let $c \in C$, $z \in F^n$, $r = c + z$. (i) $\operatorname{dec}_H(r) = c$ exactly when $\operatorname{wt}(z) \le 1$; if $z = b e_i$ with $b \ne 0$, then $Hr = b\, \mathbf{h}_i$ and $\operatorname{dec}_H(r) = r - b e_i$. (ii) If $\operatorname{wt}(z) = 2$, then $\operatorname{dec}_H(r)$ is a codeword different from $c$ at distance exactly $3$ from $c$.
4. Over $\mathbb{Z}_2$, if $Hy \ne 0$ there is exactly one $l$ with $Hy = \mathbf{h}_l$ and $\operatorname{dec}_H(y) = y - e_l$ flips the $l$-th coordinate; for $H = B_m$, $l = \operatorname{bin}(B_m y)$.
:::

## 직관

받은 단어 $y$의 증후 $Hy$는 $y$가 부호어에서 얼마나 "어긋났는지"를 $F^m$의 원소 하나로 요약합니다. 오류가 $l$번째 자리에 값 $a$로 하나 났다면 증후는 $a\, \mathbf{h}_l$입니다. 해밍 행렬에서는 거꾸로 $0$이 아닌 모든 증후가 꼭 한 가지로 $a\, \mathbf{h}_l$ 꼴이어서, 증후만 보고 "$l$번째 자리에서 $a$를 빼라"는 지시를 읽을 수 있습니다. 이 지시는 증후가 무엇이든 늘 내려지고, 따르면 언제나 부호어가 나옵니다. 이것이 (1)입니다.

비유하자면 해밍 부호는 단어 전체를 공으로 빈틈없이 나눈 지도이고([[hamming-code-is-perfect|해밍 부호는 완전 부호이다]]의 (2)), 증후는 받은 단어가 어느 공의 어느 자리에 있는지를 알려 주는 주소입니다. 주소가 가리키는 공의 가운데가 $\operatorname{dec}_H(y)$입니다. 비유가 맞아떨어지는 곳은 "어느 단어든 꼭 한 공 위에 있다"는 데이고, 그래서 해밍 복호는 증후가 어느 열과도 맞지 않아 멈추는 일이 없습니다.

그 대가로 오류가 둘이면 받은 단어는 다른 부호어의 공에 들어가 있어서, 해밍 복호는 그 부호어를 내고 맙니다. 보낸 부호어에 오류 둘을 더하고 복호가 하나를 더 고치므로, 결과는 보낸 것과 세 자리가 다릅니다. 이것이 (3)의 (ii)입니다.

## 증명

:::idea
(1)은 $H(y - a e_l) = Hy - a\, \mathbf{h}_l = 0$으로 부호어임을 보이고, 거리가 $1$ 이하인 부호어가 하나뿐이라는 것은 해밍 부호가 완전 부호라는 것의 덮개 꼴이다. (2)와 (3)은 "$y$에 거리가 $1$ 이하인 하나뿐인 부호어"라는 성질만으로 나온다.
:::

:::hint
(3)의 (ii)에서 $\operatorname{dec}_H(r) - c$는 부호어이다. 그 해밍 무게를 위아래에서 어림한다.
:::

:::proof
아래에서 [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열과 최소 거리]]의 (1)의 (i)의 $He_l = \mathbf{h}_l$과, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)에 의해 $T_H$가 선형사상이라는 것($H(x + y) = Hx + Hy$, $H(ax) = a(Hx)$)을 쓴다. [[hamming-weight|해밍 무게]]의 (1)에 의해 $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x - y)$이다.

**(1)의 증명.** $Hy = 0$이면 $y \in C$이고 $d_{\mathrm{H}}(y, y) = \operatorname{wt}(0) = 0$이다. $Hy \ne 0$이고 $(a, l)$이 정의의 쌍이면
$$
H(y - a e_l) = Hy - a\, \mathbf{h}_l = 0
$$
이므로 $y - a e_l \in C$이다. 또 $a e_l$은 $l$번째 성분만 $a \ne 0$이고 나머지는 $0$이므로 $d_{\mathrm{H}}(y, y - a e_l) = \operatorname{wt}(a e_l) = 1$이다. 어느 경우에도 $\operatorname{dec}_H(y) \in C$이고 $d_{\mathrm{H}}(y, \operatorname{dec}_H(y)) \le 1$이다.

[[hamming-code-is-perfect|해밍 부호는 완전 부호이다]]의 (2)에 의해 $d_{\mathrm{H}}(y, c) \le 1$인 $c \in C$는 하나뿐이므로 그것이 $\operatorname{dec}_H(y)$이다. 해밍 부호의 길이, 차원, 최소 거리의 (5)에 의해 $C$는 $1$개 이하의 오류를 정정하므로, [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 (4)를 $t = 1$, $c = \operatorname{dec}_H(y)$에 쓰면 $C$에서 $y$에 가장 가까운 부호어는 $\operatorname{dec}_H(y)$ 하나뿐이다.

**(2)의 증명.** (1)을 $H$와 $H'$에 쓰면 $\operatorname{dec}_H(y)$와 $\operatorname{dec}_{H'}(y)$는 둘 다 $d_{\mathrm{H}}(y, c) \le 1$인 하나뿐인 $c \in C$이므로 같다.

**(3)의 증명.** (i) $d_{\mathrm{H}}(r, c) = \operatorname{wt}(r - c) = \operatorname{wt}(z)$이다. $\operatorname{wt}(z) \le 1$이면 $c$는 $d_{\mathrm{H}}(r, c) \le 1$인 부호어이므로 (1)의 유일성에 의해 $\operatorname{dec}_H(r) = c$이다. 거꾸로 $\operatorname{dec}_H(r) = c$이면 (1)에 의해 $\operatorname{wt}(z) = d_{\mathrm{H}}(r, c) \le 1$이다. $z = 0$이면 $Hr = Hc = 0$이다. $z = b e_i$이고 $b \ne 0$이면 $Hr = Hc + b\, He_i = b\, \mathbf{h}_i$이고, 해밍 부호의 (3)의 (ii)의 쌍의 유일성에 의해 정의의 쌍은 $(b, i)$이므로 $\operatorname{dec}_H(r) = r - b e_i$이다. 이것은 해밍 부호의 길이, 차원, 최소 거리의 (3)에 의해 $H$가 가정 (다)를 만족하므로 [[syndrome-decoding-of-single-errors|증후로 한 개의 오류 고치기]]의 (3)에서도 나온다.

(ii) $c' = \operatorname{dec}_H(r)$라 하자. (i)에 의해 $c' \ne c$이다. $w = r - c'$이라 하면 (1)에 의해 $\operatorname{wt}(w) \le 1$이고, $c' - c = (r - w) - (r - z) = z - w$이다. 해밍 무게의 (5)의 (i)에 의해 $\operatorname{wt}(c' - c) \le \operatorname{wt}(z) + \operatorname{wt}(w) \le 3$이다. 한편 $c' - c$는 [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $C$에 속하고 $0$이 아니므로 해밍 부호의 길이, 차원, 최소 거리의 (4)에 의해 $\operatorname{wt}(c' - c) \ge 3$이다. 따라서 $d_{\mathrm{H}}(c', c) = \operatorname{wt}(c' - c) = 3$이다.

**(4)의 증명.** $F = \mathbb{Z}_2$이면 $0$이 아닌 스칼라는 $1$뿐이므로 정의의 쌍에서 $a = 1$이고, 해밍 부호의 (3)의 (ii)에 의해 $Hy = \mathbf{h}_l$인 $l$은 하나뿐이다. $\operatorname{dec}_H(y) = y - e_l$이고, [[hamming-weight|해밍 무게]]의 (6)에 의해 $y - e_l = y + e_l$은 $y$의 $l$번째 좌표만 바꾼 단어이다. $H = B_m$이면 해밍 부호의 (4)의 (iii)에 의해 $B_m y$는 $B_m$의 $\operatorname{bin}(B_m y)$번째 열이므로 $l = \operatorname{bin}(B_m y)$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 7인 이진 해밍 부호에서 한 자리 오류 고치기]
[[hamming-code|해밍 부호]]의 (4)의 $B_3$과 그 해밍 부호에서, 부호어 $c = 0110011$을 보냈는데 다섯째 좌표가 바뀌어 $r = 0110111$을 받았다고 합시다. $B_3 r$은 $B_3$의 $2, 3, 5, 6, 7$번째 열의 합 $010 + 011 + 101 + 110 + 111 = 101$이고, $\operatorname{bin}(101) = 4 + 1 = 5$입니다. (4)에 의해 $\operatorname{dec}_{B_3}(r)$은 $r$의 다섯째 좌표를 바꾼 $0110011 = c$입니다.
:::

:::example[원소가 다섯인 체에서 오류의 값까지 알아내기]
해밍 부호의 예 '원소가 다섯인 체 위의 행이 둘인 해밍 행렬'의 $H$(열 $10, 01, 11, 12, 13, 14$)에서 $c = 441000$은 $Hc = 4 \cdot 10 + 4 \cdot 01 + 1 \cdot 11 = (5, 5) = 00$이므로 부호어입니다. 넷째 좌표에 $2$가 더해진 $r = 441200$을 받으면 $Hr = (4 + 1 + 2,\ 4 + 1 + 4) = (2, 4)$입니다. 선두 성분은 $2$이고 $2^{-1} = 3$이므로 $3 \cdot (2, 4) = (1, 2) = \mathbf{h}_4$, 곧 $Hr = 2\, \mathbf{h}_4$입니다. 따라서 $\operatorname{dec}_H(r) = r - 2e_4 = 441000 = c$입니다.
:::

:::example[두 자리 오류가 세 자리 차이로 바뀌는 경우]
첫째 예의 부호에서 $c = 0000000$을 보냈는데 둘째와 다섯째 좌표가 바뀌어 $r = 0100100$을 받았다고 합시다. $B_3 r = 010 + 101 = 111$이고 $\operatorname{bin}(111) = 7$이므로 $\operatorname{dec}_{B_3}(r) = 0100101$입니다. 이것은 부호어이지만 $c$가 아니고, $c$와 둘째, 다섯째, 일곱째의 세 자리가 다릅니다. (3)의 (ii)대로입니다.
:::

:::counterexample[열이 이진 표기 순서가 아닌 해밍 행렬에서 이진 값을 자리로 읽은 경우]
$B_3$의 여섯째 열 $110$과 일곱째 열 $111$을 맞바꾼 행렬 $H'$은 [[hamming-code|해밍 부호]]의 (3)의 (iii)에 의해 해밍 행렬입니다. $H'$의 해밍 부호에서 $0000000$을 보냈는데 여섯째 좌표가 바뀌어 $r = 0000010$을 받으면 $H' r$은 $H'$의 여섯째 열 $111$이고, $\operatorname{bin}(111) = 7$입니다. 일곱째 좌표를 바꾸면 $0000011$인데 $H' \cdot 0000011 = 111 + 110 = 001 \ne 000$이어서 부호어도 아닙니다. 올바른 복호는 (4)의 첫째 문장대로 $H' r$과 같은 열의 번호 $6$을 찾아 $\operatorname{dec}_{H'}(r) = 0000000$을 내는 것입니다. "증후의 이진 값이 오류의 자리"라는 것은 열의 순서가 $B_m$과 같을 때의 이야기입니다.
:::

## 확인 질문

:::check[원소가 셋인 체 위에서 열이 $10, 01, 11, 12$인 해밍 행렬 $G^T$로 $r = 1201$을 복호하면?]
$G^T$는 [[linear-code-examples|선형 부호의 예]]의 (3)의 행렬로서 행이 $1011$과 $0112$입니다. $G^T r = (1 + 0 + 1,\ 2 + 0 + 2) = (2, 4) = (2, 1)$입니다. 선두 성분이 $2$이고 $2^{-1} = 2$이므로 $2 \cdot (2, 1) = (1, 2) = \mathbf{h}_4$, 곧 $G^T r = 2\, \mathbf{h}_4$입니다. 따라서 $\operatorname{dec}_{G^T}(r) = r - 2e_4 = (1, 2, 0, 1 - 2) = 1202$이고, $G^T \cdot 1202 = (1 + 0 + 2,\ 2 + 0 + 4) = (0, 0)$이어서 부호어입니다.
:::

:::check[해밍 부호에서 받은 단어의 증후가 어느 열의 배수도 아니어서 복호가 멈추는 일이 있는가?]
없습니다. 해밍 부호의 (3)의 (ii)에 의해 $0$이 아닌 모든 증후는 꼭 한 열의 $0$이 아닌 배수이므로 $\operatorname{dec}_H$는 모든 단어에서 정해집니다. 증후가 어느 열의 배수도 아닌 경우는 해밍 행렬이 아닌 검사 행렬에서 생길 수 있습니다([[syndrome-decoding-of-single-errors|증후로 한 개의 오류 고치기]]의 반례 '증후가 어느 열의 배수도 아닌 경우').
:::

:::check[이진 해밍 부호에서 오류가 셋인 받은 단어를 $\operatorname{dec}_H$로 복호하면 보낸 부호어가 나올 수 있는가?]
나오지 않습니다. (3)의 (i)에 의해 $\operatorname{dec}_H(r) = c$인 것은 정확히 오류의 해밍 무게가 $1$ 이하일 때입니다.
:::
