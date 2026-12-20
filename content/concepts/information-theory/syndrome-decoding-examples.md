---
title: 증후 복호의 예
title_en: Examples of syndrome decoding
aliases: [잉여류 복호의 예, 복호표의 예, examples of coset decoding]
kind: proposition
proof: full
field: information-theory
msc: ["94B05", "94B35"]
level: undergrad
summary: 길이 6, 차원 3 인 이진 선형 부호와 원소가 셋인 체 위의 길이 5, 차원 2 인 선형 부호에서 증후와 잉여류의 해밍 무게가 가장 작은 원소를 표로 만들고, 정정 능력을 넘는 오류에서 잉여류 복호가 틀린 부호어 하나를 내는 경우, 맞는 부호어 하나를 내는 경우, 결과가 셋인 경우를 보인다.
requires: [set, function, finite-set, prime-power-divisors, field, integers-modulo-n, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, block-code-and-minimum-distance, hamming-distance, hamming-weight, error-detecting-and-correcting-capability, nearest-codeword-decoding, linear-code, minimum-distance-of-linear-code, parity-check-matrix, standard-parity-check-matrix, single-error-correcting-criterion, standard-form-examples, syndrome, syndrome-decoding-of-single-errors, cosets-of-a-linear-code, coset-leader-decoding]
sources:
  - ref: judson-abstract-algebra
    loc: "8.4절 Efficient Decoding 의 Example 8.38, Example 8.39, Table 8.40, Example 8.41, Table 8.42, p.107–108; 8.6절 Exercises 13, 15, p.111, Exercise 26, p.112–113"
    checked: original
    note: "(1)의 이진 선형 부호의 검사 행렬은 출처 Example 8.38 의 3 × 6 행렬과 크기가 같고 마지막 세 열이 단위행렬인 점이 같으며, 출처의 행렬의 앞 세 열은 (1, 0, 1), (0, 1, 1), (1, 1, 1) 이다. 출처 Example 8.38 은 그 행렬로 받은 단어의 증후가 어느 열과도 같지 않으면 오류가 둘 이상이라고 결론짓는다. (1)의 (iii)의 복호표는 출처 Table 8.42 의 꼴(증후와 coset leader 의 짝)이고, 해밍 무게가 가장 작은 원소가 여럿인 잉여류는 출처 Table 8.40 의 (10100) + C 와 (00110) + C 에도 있다. 출처 Example 8.41 은 r = (01111) 을 복호표로 복호한다. (1)의 검사 행렬의 열은 0 이 아닌 F³ 의 원소 가운데 (1, 1, 1) 하나만 빠진 것인데, Exercise 26(d) 는 열이 0 이 아닌 증후를 모두 쓰지 않는 경우에 'some syndromes can represent multiple errors' 인 예를 들라고 한다. Exercise 13 은 이진 3 × 5 행렬에서 두 자리 오류의 증후를 계산하라고 하고, Exercise 15 는 잉여류와 복호표를 만들라고 한다. (2)의 선형 부호는 이 사이트의 standard-form-examples 의 (3)의 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호, 검사 행렬, 증후, 잉여류와 그 해밍 무게가 가장 작은 원소, 잉여류 복호는 [[linear-code|선형 부호]], [[parity-check-matrix|검사 행렬]], [[syndrome|증후]], [[cosets-of-a-linear-code|선형 부호의 잉여류]], [[coset-leader-decoding|잉여류 복호]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$와 해밍 무게 $\operatorname{wt}$는 [[hamming-distance|해밍 거리]]와 [[hamming-weight|해밍 무게]]의 것이다. $\mathbb{Z}_p$의 원소 $[0], [1], [2]$를 $0, 1, 2$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 쓴다.

1. (길이 $6$인 이진 선형 부호) $F = \mathbb{Z}_2$이고
   $$
   H = \begin{pmatrix} 1 & 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 & 0 & 1 \end{pmatrix}
   $$
   이며 $C = \operatorname{Ker} T_H$라 하자. $H$의 열을 $\mathbf{h}_1, \dots, \mathbf{h}_6$으로 쓴다.
   - (i) $C$는 차원이 $3$인 선형 부호이고 $H$는 그 표준형 검사 행렬이며,
     $$
     C = \{000000, 001011, 010101, 011110, 100110, 101101, 110011, 111000\}
     $$
     이다. $0$이 아닌 부호어의 해밍 무게는 $3$이나 $4$이고, $d_{\min}(C) = 3$이며, $C$는 한 개 이하의 오류를 정정한다.
   - (ii) $H$에 관한 증후는 $2^3 = 8$개의 값을 가지고 잉여류는 $8$개이다. 증후가 $0$인 잉여류의 해밍 무게가 가장 작은 원소는 $000000$ 하나뿐이고, 증후가 $\mathbf{h}_l$($l = 1, \dots, 6$)인 잉여류의 해밍 무게가 가장 작은 원소는 $e_l$ 하나뿐이다. 증후가 $(1, 1, 1)$인 잉여류의 해밍 무게가 가장 작은 원소는 해밍 무게가 $2$인 $001100$, $010010$, $100001$ 셋이다.
   - (iii) (틀린 부호어 하나) $c = 100110$이고 $r = c + 110000 = 010110$이면 $Hr = \mathbf{h}_3$이고, $r$을 잉여류 복호한 결과는 $011110$ 하나뿐이며 $011110 \ne c$이다.
   - (iv) (결과가 셋) $r = 100001$이면 $Hr = (1, 1, 1)$이고, $r$을 잉여류 복호한 결과는 $101101$, $110011$, $000000$ 셋이며, 셋 모두 $r$에서 해밍 거리가 $2$이다.
2. (원소가 셋인 체 위의 선형 부호) $F = \mathbb{Z}_3$이고 $C$와 $H$가 [[standard-form-examples|정보 자리와 표준형의 예]]의 (3)의 길이 $5$, 차원 $2$인 선형 부호와 그 표준형 검사 행렬
   $$
   H = \begin{pmatrix} 2 & 0 & 1 & 0 & 0 \\ 2 & 2 & 0 & 1 & 0 \\ 0 & 2 & 0 & 0 & 1 \end{pmatrix}
   $$
   이라 하자.
   - (i) $C$는
     $$
     \begin{aligned}
     C = \{&00000, 01011, 02022, 10110, 11121,\\
     &12102, 20220, 21201, 22212\}
     \end{aligned}
     $$
     이다. 잉여류는 $27$개이고, 해밍 무게가 $1$ 이하인 단어 $11$개는 서로 다른 잉여류 $11$개에 하나씩 들어 있으며, 나머지 $16$개 잉여류에는 해밍 무게가 $1$ 이하인 원소가 없다.
   - (ii) (맞는 부호어 하나) $c = 11121$이고 $r = c + 00101 = 11222$이면 $Hr = (1, 0, 1)$이고, $r + C$의 해밍 무게가 가장 작은 원소는 $00101$ 하나뿐이며, $r$을 잉여류 복호한 결과는 $c$ 하나뿐이다.
   - (iii) (결과가 셋) $c = 11121$이고 $r = c + 01020 = 12111$이면 $Hr = (0, 1, 2)$이고, $r + C$의 해밍 무게가 가장 작은 원소는 $00012$, $01020$, $02001$ 셋이며, $r$을 잉여류 복호한 결과는 $12102$, $11121$, $10110$ 셋이다.
:::

:::english
Linear codes, parity-check matrices, syndromes, cosets and their elements of least Hamming weight, and coset decoding are as in their entries. Elements $[0], [1], [2]$ of $\mathbb{Z}_p$ are written $0, 1, 2$, and words are written as strings.

1. (A binary linear code of length $6$) Let $F = \mathbb{Z}_2$, $H$ the $3 \times 6$ matrix above with columns $\mathbf{h}_1, \dots, \mathbf{h}_6$, and $C = \operatorname{Ker} T_H$.
   - (i) $C$ is a linear code of dimension $3$ with standard parity-check matrix $H$, and $C$ consists of the eight codewords listed. Its nonzero codewords have Hamming weight $3$ or $4$, $d_{\min}(C) = 3$, and $C$ corrects one or fewer errors.
   - (ii) Syndromes with respect to $H$ take $2^3 = 8$ values and there are $8$ cosets. The coset with syndrome $0$ has $000000$ as its only element of least Hamming weight, and the coset with syndrome $\mathbf{h}_l$ has $e_l$ as its only one. The coset with syndrome $(1, 1, 1)$ has three: $001100$, $010010$, $100001$, of Hamming weight $2$.
   - (iii) (One wrong codeword) If $c = 100110$ and $r = c + 110000 = 010110$, then $Hr = \mathbf{h}_3$, and the only result of coset decoding of $r$ is $011110 \ne c$.
   - (iv) (Three results) If $r = 100001$, then $Hr = (1, 1, 1)$, and the results of coset decoding of $r$ are $101101$, $110011$, $000000$, each at Hamming distance $2$ from $r$.
2. (A linear code over the field with three elements) Let $F = \mathbb{Z}_3$ and let $C$, $H$ be the linear code of length $5$ and dimension $2$ of (3) in the examples of information sets and standard form, with its standard parity-check matrix.
   - (i) $C$ consists of the nine codewords listed. There are $27$ cosets; the $11$ words of Hamming weight at most $1$ lie in $11$ distinct cosets, and the other $16$ cosets have no element of Hamming weight at most $1$.
   - (ii) (One correct codeword) If $c = 11121$ and $r = c + 00101 = 11222$, then $Hr = (1, 0, 1)$, $00101$ is the only element of least Hamming weight of $r + C$, and the only result of coset decoding of $r$ is $c$.
   - (iii) (Three results) If $c = 11121$ and $r = c + 01020 = 12111$, then $Hr = (0, 1, 2)$, the elements of least Hamming weight of $r + C$ are $00012$, $01020$, $02001$, and the results of coset decoding of $r$ are $12102$, $11121$, $10110$.
:::

## 직관

두 선형 부호는 모두 한 개 이하의 오류를 정정하므로, [[coset-leader-decoding|잉여류 복호]]의 (4)에 의해 오류가 하나 이하이면 잉여류 복호가 보낸 부호어를 되찾습니다. 이 항목이 보이는 것은 그 범위 밖, 오류가 둘인 경우입니다.

이진 선형 부호 (1)에는 잉여류가 $8$개인데 해밍 무게가 $1$ 이하인 단어는 $7$개뿐이어서 그런 단어가 없는 잉여류가 하나 남고, 그 잉여류에는 해밍 무게가 $2$인 원소가 셋 있습니다((ii)). 오류가 둘이면 받은 단어가 다른 부호어의 "한 자리 오류" 잉여류에 들어가 틀린 부호어로 고쳐지기도 하고((iii)), 그 남은 잉여류에 들어가 결과가 셋이 되기도 합니다((iv)). 원소가 셋인 체 위의 선형 부호 (2)에서는 오류가 둘이어도 받은 단어의 잉여류에 해밍 무게가 $2$인 원소가 하나뿐이면 보낸 부호어를 되찾습니다((ii)). 정정 능력은 "모든" 오류 $t$개 이하를 고친다는 보장이고, 그 밖의 오류를 하나도 고치지 못한다는 뜻은 아닙니다.

## 증명

:::idea
모두 유한한 계산이다. 부호어는 $Hx = 0$의 풀이로, 잉여류는 $r + C = \{r + c : c \in C\}$를 부호어마다 더해 적어서, 해밍 무게가 가장 작은 원소는 그 목록에서 읽는다.
:::

:::proof
아래 계산에서 $Hx$의 성분은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의대로 $H$의 행과 $x$의 성분별 곱의 합이다.

**(1)의 증명.** (i) $x \in F^6$에 대하여 $Hx = (x_1 + x_2 + x_4,\ x_1 + x_3 + x_5,\ x_2 + x_3 + x_6)$이다. $\mathbb{Z}_2$에서 $-1 = 1$이므로 $Hx = 0$인 것은 정확히 $x_4 = x_1 + x_2$, $x_5 = x_1 + x_3$, $x_6 = x_2 + x_3$일 때이다. 따라서 $x_1, x_2, x_3$을 마음대로 정하면 $x$가 하나 정해지고, $(x_1, x_2, x_3)$의 여덟 가지에서 나오는 단어가 위의 여덟 부호어이다. $H$는 $(B \mid I_3)$ 꼴($B$는 $H$의 앞 세 열로 된 행렬)이므로 [[parity-check-matrix|검사 행렬]]의 (6)의 (iii)에 의해 행이 일차독립이다. $C$는 부호어가 $8 = 2^3$개이므로 [[linear-code|선형 부호]]의 (1)의 (iii)과 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 차원이 $3$이고, $\operatorname{Ker} T_H = C$이며 $H$의 행은 $3 = 6 - 3$개이므로 $H$는 $C$의 검사 행렬이다. 마지막 세 열이 $I_3$이므로 [[standard-parity-check-matrix|표준형 검사 행렬]]의 정의에 따라 표준형이다. $0$이 아닌 일곱 부호어의 해밍 무게는 차례로 $3, 3, 4, 3, 4, 4, 3$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 $d_{\min}(C) = 3$이고, 같은 항목의 (3)의 (ii)를 $t = 1$로 쓰면 $C$는 한 개 이하의 오류를 정정한다.

(ii) [[cosets-of-a-linear-code|선형 부호의 잉여류]]의 (3)에 의해 잉여류는 $2^{6-3} = 8$개이고, 같은 항목의 (4)의 (iii)에 의해 증후의 값도 $8$개이다. $H$의 열 $110, 101, 011, 100, 010, 001$은 $0$이 아닌 $F^3$의 원소 일곱 가운데 $(1, 1, 1)$을 뺀 여섯이다. [[coset-leader-decoding|잉여류 복호]]의 (4)의 (i)을 $t = 1$로 쓰면 $0$은 증후가 $0$인 잉여류 $C$의 해밍 무게가 가장 작은 원소로 하나뿐이고, $e_l$은 그 잉여류 $e_l + C$의 해밍 무게가 가장 작은 원소로 하나뿐이다. [[syndrome|증후]]의 (2)에 의해 $He_l = \mathbf{h}_l$이다. 증후가 $(1, 1, 1)$인 잉여류는 선형 부호의 잉여류의 (4)의 (ii)에 의해 $H \cdot 100001 = (1, 1, 1)$이므로 $100001 + C$이고, 부호어를 하나씩 더해 적으면
$$
\begin{aligned}
100001 + C = \{&100001, 101010, 110100, 111111,\\
&000111, 001100, 010010, 011001\}
\end{aligned}
$$
이다. 해밍 무게는 차례로 $2, 3, 3, 6, 3, 2, 2, 3$이므로 해밍 무게가 가장 작은 원소는 해밍 무게가 $2$인 $100001$, $001100$, $010010$ 셋이다.

(iii) $c = 100110$은 (i)의 목록에 있다. $r = 010110$이면 $Hr = (0 + 1 + 1,\ 0 + 0 + 1,\ 1 + 0 + 0) = (0, 1, 1) = \mathbf{h}_3$이다. (ii)에 의해 증후가 $\mathbf{h}_3$인 잉여류의 해밍 무게가 가장 작은 원소는 $e_3 = 001000$ 하나뿐이고, 잉여류 복호의 (2)와 (1)에 의해 $r$을 잉여류 복호한 결과는 $r - e_3 = 011110$ 하나뿐이다. 이것은 (i)의 목록에 있고 $c$와 다르다.

(iv) $Hr = (1 + 0 + 0,\ 1 + 0 + 0,\ 0 + 0 + 1) = (1, 1, 1)$이다. (ii)와 잉여류 복호의 (2), (1)에 의해 결과는 $r - 001100 = 101101$, $r - 010010 = 110011$, $r - 100001 = 000000$ 셋이다. [[hamming-weight|해밍 무게]]의 (1)에 의해 $d_{\mathrm{H}}(r, r - z) = \operatorname{wt}(z) = 2$이다.

**(2)의 증명.** (i) $x \in F^5$에 대하여 $Hx = (2x_1 + x_3,\ 2x_1 + 2x_2 + x_4,\ 2x_2 + x_5)$이므로, $Hx = 0$인 것은 정확히 $x_3 = x_1$, $x_4 = x_1 + x_2$, $x_5 = x_2$일 때이다($\mathbb{Z}_3$에서 $-2 = 1$). $(x_1, x_2)$의 아홉 가지에서 위의 아홉 부호어가 나온다. 이것은 [[standard-form-examples|정보 자리와 표준형의 예]]의 (3)의 판정과 같고, 같은 곳에서 $d_{\min}(C) = 3$이므로 선형 부호의 최소 거리의 (3)의 (ii)에 의해 $C$는 한 개 이하의 오류를 정정한다. 선형 부호의 잉여류의 (3)에 의해 잉여류는 $3^{5-2} = 27$개이다. 해밍 무게가 $1$ 이하인 단어는 $0$과, 자리 $l$과 $0$이 아닌 값 $a \in \{1, 2\}$에 대한 $a e_l$ 열 개를 합한 $11$개이고, 잉여류 복호의 (4)의 (ii)를 $t = 1$로 쓰면 이들은 서로 다른 잉여류에 들어 있다. $F^5$의 원소는 잉여류 가운데 정확히 하나에 속하므로(선형 부호의 잉여류의 (2)), 나머지 $27 - 11 = 16$개 잉여류에는 해밍 무게가 $1$ 이하인 원소가 없다.

(ii) $r = (1, 1, 1 + 1, 2, 1 + 1) = 11222$이고 $Hr = (2 + 2,\ 2 + 2 + 2,\ 2 + 2) = (1, 0, 1)$이다. $r - c = 00101 \in r + C$이므로 선형 부호의 잉여류의 (2)에 의해 $r + C = 00101 + C$이고, 부호어를 하나씩 더해 적으면
$$
\begin{aligned}
00101 + C = \{&00101, 01112, 02120, 10211, 11222,\\
&12200, 20021, 21002, 22010\}
\end{aligned}
$$
이다. 해밍 무게는 차례로 $2, 4, 3, 4, 5, 3, 3, 3, 3$이므로 해밍 무게가 가장 작은 원소는 $00101$ 하나뿐이다. 잉여류 복호의 (1)에 의해 결과는 $r - 00101 = 11121 = c$ 하나뿐이다.

(iii) $r = (1, 1 + 1, 1, 2 + 2, 1) = 12111$이고 $Hr = (2 + 1,\ 2 + 1 + 1,\ 1 + 1) = (0, 1, 2)$이다. 같은 방법으로
$$
\begin{aligned}
01020 + C = \{&01020, 02001, 00012, 11100, 12111,\\
&10122, 21210, 22221, 20202\}
\end{aligned}
$$
이고(부호어를 (i)의 목록 순서대로 더했다), 해밍 무게는 차례로 $2, 2, 2, 3, 5, 4, 4, 5, 3$이다. 따라서 해밍 무게가 가장 작은 원소는 $01020$, $02001$, $00012$ 셋이고, 잉여류 복호의 (1)에 의해 결과는 $r - 00012 = 12102$, $r - 01020 = 11121$, $r - 02001 = 10110$ 셋이다.
:::

## 예시와 반례

:::example[이진 선형 부호에서 한 자리 오류를 복호표로 고치기]
(1)의 선형 부호에서 $c = 111000$을 보냈는데 다섯째 좌표가 바뀌어 $r = 111010$을 받았다고 합시다. $Hr = (1 + 1 + 0,\ 1 + 1 + 1,\ 1 + 1 + 0) = (0, 1, 0) = \mathbf{h}_5$이고, (1)의 (ii)의 표에서 해밍 무게가 가장 작은 원소는 $e_5 = 000010$이므로 $r - e_5 = 111000 = c$로 복호합니다. 오류가 하나이므로 [[coset-leader-decoding|잉여류 복호]]의 (4)의 (iii)대로 맞는 부호어 하나가 나옵니다.
:::

:::counterexample[오류가 둘이면 결과가 맞을 수도 틀릴 수도 있다]
(1)의 (iii)과 (2)의 (ii)는 모두 해밍 무게가 $2$인 오류이지만, 앞의 것은 틀린 부호어 하나를, 뒤의 것은 맞는 부호어 하나를 냅니다. 정정 능력 $t = 1$을 넘는 오류에서 잉여류 복호의 결과가 맞는지는 오류의 해밍 무게만으로 정해지지 않습니다.
:::

## 확인 질문

:::check[(1)의 선형 부호에서 $r = 011011$을 받았다. 잉여류 복호한 결과는?]
$Hr = (0 + 1 + 0,\ 0 + 1 + 1,\ 1 + 1 + 1) = (1, 0, 1) = \mathbf{h}_2$이므로 (1)의 (ii)에 의해 해밍 무게가 가장 작은 원소는 $e_2 = 010000$ 하나뿐이고, 결과는 $r - e_2 = 001011$ 하나뿐입니다.
:::
