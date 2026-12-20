---
title: 증후로 한 개의 오류 고치기
title_en: Correcting a single error by the syndrome
aliases: [한 개의 오류의 증후 복호, 단일 오류 정정의 증후 복호, syndrome decoding of single errors]
kind: theorem
proof: full
field: information-theory
msc: ["94B05", "94B35"]
level: undergrad
summary: 행렬 H 의 핵인 선형 부호가 한 개 이하의 오류를 정정하는 조건을 H 의 열로 만족하면, 부호어에 오류가 하나 이하 더해진 받은 단어 r 에 대하여 Hr 가 0 인지, H 의 한 열의 0 이 아닌 스칼라배인지를 보아 오류의 자리와 값을 하나로 알아내고 보낸 부호어를 되찾는다. Hr 가 그 어느 것도 아니면 오류가 둘 이상이다. 0 이 아닌 모든 값이 열의 스칼라배이면 모든 단어에 거리 1 이하인 부호어가 정확히 하나 있다.
requires: [set, function, finite-set, field, integers-modulo-n, finite-sums-in-a-ring, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, block-code-and-minimum-distance, hamming-distance, hamming-weight, error-detecting-and-correcting-capability, nearest-codeword-decoding, linear-code, parity-check-matrix, minimum-distance-of-linear-code, minimum-distance-from-columns-of-parity-check-matrix, single-error-correcting-criterion, syndrome]
sources:
  - ref: judson-abstract-algebra
    loc: "8.4절 Efficient Decoding 의 Example 8.35, Proposition 8.36, Theorem 8.37, Example 8.38, p.106–107; 8.6절 Exercises 9, 13, p.110–111, Exercise 26, p.112–113"
    checked: original
    note: "출처의 Theorem 8.37 은 이진의 경우만 진술한다: H 가 이진 m × n 행렬이고 Null(H) 가 하나의 오류를 고치는 블록 부호이며 r 이 많아야 하나의 오류와 함께 받은 단어일 때('transmitted with at most one error'), Hr = 0 이면 오류가 없고, Hr ≠ 0 이고 Hr 가 H 의 i번째 열과 같으면 오류는 i번째 비트에 있다. 출처는 정리 바로 앞에서 'The proof of the following theorem follows immediately from Proposition 8.36 and from the fact that He is the ith column of the matrix H' 라고 적고, 정리 뒤에 따로 증명을 두지 않는다. 이 항목의 (1)–(3)과 (5)는 이것을 아무 유한체로 넓힌 것이고, 이진이 아니면 오류의 값 a 를 함께 알아내야 하므로 (3)이 '0 이 아닌 스칼라배' 로 진술된다. 출처의 정리의 'at most one error' 가 이 항목의 가정 wt(z) ≤ 1 이다. Example 8.35(p.106)는 증후 Hy 가 H 의 첫째 열과 같고 y 의 첫째 비트를 바꾸면 부호어 x 를 얻는다고 적는데, 이것이 (5)를 한 예에서 본 것이다. Example 8.38 의 둘째 받은 단어는 증후가 H 의 어느 열과도 같지 않아 'multiple errors must have occurred' 라고 결론짓는데, 이것이 이 항목의 (4)를 한 예에서 본 것이다. (6)은 이 사이트의 가장 가까운 부호어로 복호하기와 잇는 진술이고, (7)은 뒤의 해밍 부호에서 쓰려고 둔 진술이다. Exercise 9 는 주어진 검사 행렬로 받은 단어들을 복호하라고 하고, Exercise 13 은 이진 3 × 5 행렬에서 한 자리 오류와 두 자리 오류의 증후를 계산하라고 한다. Exercise 26 은 i번째 열이 i 의 이진 표기인 행렬의 핵을 해밍 부호라 부르고, (b)에서 'The column corresponding to the syndrome also marks the bit that was in error' 라고 적어 증후로 오류의 자리를 읽게 하며, (d)에서 '0 이 아닌 모든 증후가 열로 나타나는' 경우를 말하고 그렇지 않은 경우에 'some syndromes can represent multiple errors' 인 예를 들라고 한다. 이것이 이 항목의 (5), (7)과 반례 '증후가 어느 열의 배수도 아닌 경우' 의 발상이다. 반례 '두 자리 오류를 한 자리 오류로 고친 경우' 의 검사 행렬은 Example 8.38 의 것과 크기(3 × 6)와 마지막 세 열(단위행렬)이 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호는 [[linear-code|선형 부호]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$와 해밍 무게 $\operatorname{wt}$는 [[hamming-distance|해밍 거리]]와 [[hamming-weight|해밍 무게]]의 것이며, "$t$개 이하의 오류를 정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것, "가장 가까운 부호어"는 [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 것이다. $M_{m \times n}(F)$, 열, $e_l$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, $T_H$와 $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

$F$가 유한체, $m$과 $n$이 자연수, $H \in M_{m \times n}(F)$이고, $l \in \{1, \dots, n\}$마다 $H$의 $l$번째 열을 $\mathbf{h}_l \in F^m$으로 쓰며, $C = \operatorname{Ker} T_H$라 하자. $H$가 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (1)의 (다)를 만족한다고 하자. 곧 모든 $l$에서 $\mathbf{h}_l \ne 0$이고, $i \ne j$이며 $\mathbf{h}_i = a\, \mathbf{h}_j$인 $i, j \in \{1, \dots, n\}$와 $a \in F$가 없다.

$c \in C$, $z \in F^n$이고 $\operatorname{wt}(z) \le 1$이며 $r = c + z$라 하자($c$는 보낸 부호어, $z$는 오류, $r$은 받은 단어로 읽는다). 그러면 다음이 성립한다.

1. (오류만으로 정해진다) $Hr = Hz$이다.
2. (오류가 없을 때) $Hr = 0$인 것은 정확히 $z = 0$일 때이고, 이때 $c = r$이다.
3. (오류가 하나일 때) $Hr \ne 0$이면 $a \ne 0$이고 $Hr = a\, \mathbf{h}_i$인 $i \in \{1, \dots, n\}$와 $a \in F$가 정확히 한 쌍 있고, 그 쌍에 대하여 $z = a e_i$이고 $c = r - a e_i$이다. 곧 오류는 $i$번째 좌표에 있고 그 값은 $a$이다.
4. (오류가 둘 이상일 때) $r' \in F^n$이 임의의 단어이고 $Hr'$이 $0$도 아니고 $0$이 아닌 $a \in F$와 $i \in \{1, \dots, n\}$에 대한 $a\, \mathbf{h}_i$ 꼴도 아니면, 모든 $c' \in C$에서 $d_{\mathrm{H}}(r', c') \ge 2$이다.
5. (이진의 경우) $F = \mathbb{Z}_2$이고 $Hr \ne 0$이면 $Hr = \mathbf{h}_i$인 $i$가 정확히 하나 있고, $c = r - e_i$이다. 곧 $c$는 $r$의 $i$번째 좌표를 바꾼 단어이다.
6. (가장 가까운 부호어) $c$는 $C$에서 $r$에 가장 가까운 부호어이고, 그런 부호어는 $c$ 하나뿐이다.
7. (모든 값이 열의 배수일 때) $0$이 아닌 모든 $s \in F^m$이 $0$이 아닌 $a \in F$와 $i \in \{1, \dots, n\}$에 대한 $a\, \mathbf{h}_i$ 꼴이면, 모든 $y \in F^n$에 대하여 $d_{\mathrm{H}}(y, c') \le 1$인 $c' \in C$가 정확히 하나 있다.

$k < n$이고 $H$가 차원이 $k$인 $C$의 [[parity-check-matrix|검사 행렬]]이면 $Hr$은 [[syndrome|증후]]의 뜻에서 $H$에 관한 $r$의 증후이다.
:::

:::english
Linear codes, Hamming distance and weight, correcting $t$ or fewer errors, and nearest codewords are as in the corresponding entries; matrices and $T_H$ are as in the entries on matrices over rings and fields.

Let $F$ be a finite field, $m$ and $n$ natural numbers, $H \in M_{m \times n}(F)$ with columns $\mathbf{h}_l \in F^m$, and $C = \operatorname{Ker} T_H$. Suppose $H$ satisfies condition (c) of (1) in the criterion for single-error-correcting codes: every $\mathbf{h}_l \ne 0$, and there are no $i \ne j$ and $a \in F$ with $\mathbf{h}_i = a\, \mathbf{h}_j$.

Let $c \in C$, $z \in F^n$ with $\operatorname{wt}(z) \le 1$, and $r = c + z$ (the sent codeword, the error, and the received word). Then:

1. (Determined by the error alone) $Hr = Hz$.
2. (No error) $Hr = 0$ exactly when $z = 0$, and then $c = r$.
3. (One error) If $Hr \ne 0$, there is exactly one pair $i \in \{1, \dots, n\}$, $a \in F$ with $a \ne 0$ and $Hr = a\, \mathbf{h}_i$; for it, $z = a e_i$ and $c = r - a e_i$. That is, the error is in coordinate $i$ and has value $a$.
4. (Two or more errors) If $r' \in F^n$ is any word and $Hr'$ is neither $0$ nor of the form $a\, \mathbf{h}_i$ with $a \ne 0$, then $d_{\mathrm{H}}(r', c') \ge 2$ for every $c' \in C$.
5. (Binary case) If $F = \mathbb{Z}_2$ and $Hr \ne 0$, there is exactly one $i$ with $Hr = \mathbf{h}_i$, and $c = r - e_i$, the word obtained from $r$ by changing coordinate $i$.
6. (Nearest codeword) $c$ is a nearest codeword to $r$ in $C$, and it is the only one.
7. (When every value is a multiple of a column) If every nonzero $s \in F^m$ has the form $a\, \mathbf{h}_i$ with $a \ne 0$, then every $y \in F^n$ has exactly one $c' \in C$ with $d_{\mathrm{H}}(y, c') \le 1$.

If $k < n$ and $H$ is a parity-check matrix of $C$ of dimension $k$, then $Hr$ is the syndrome of $r$ with respect to $H$.
:::

## 직관

받은 단어 $r$에 $H$를 곱하면 부호어 부분은 사라지고 오류 $z$만 남습니다((1)). 오류가 하나뿐이라면 $z = a e_i$ 꼴이고, $H(a e_i) = a\, \mathbf{h}_i$이므로 $Hr$은 $H$의 한 열의 스칼라배가 됩니다. 그러니 $Hr$을 열들과 맞춰 보면 오류의 자리를 찾을 수 있습니다.

여기서 가정 (다)가 하는 일은 맞춰 보기의 답이 하나로 나오게 하는 것입니다. 어떤 열이 $0$이면 그 자리의 오류는 증후에 나타나지 않고, 두 열이 서로의 배수이면 두 자리의 오류가 같은 증후를 줄 수 있습니다. (다)가 이 둘을 막으므로 $Hr = a\, \mathbf{h}_i$인 $(i, a)$가 하나뿐입니다((3)). 이진의 경우는 $a$가 $1$뿐이어서 "증후가 $i$번째 열과 같으면 $i$번째 비트를 바꾼다"가 됩니다((5)).

이 방법은 오류가 하나 이하라는 가정 아래서만 옳습니다. 오류가 둘이면 $Hr$이 우연히 어떤 열과 같아져 엉뚱한 자리를 고칠 수 있고(아래 반례), 열의 배수가 아니면 적어도 오류가 둘 있었다는 것만 알 수 있습니다((4)).

## 증명

:::idea
(1)은 $Hc = 0$이고, (3)은 $z$가 $0$이 아니면 $a e_i$ 꼴이라는 것과 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (3)이다. (7)은 $y$의 값 $Hy$를 열의 배수로 써서 그만큼 빼 주면 된다.
:::

:::proof
$H$는 한 개의 오류를 정정하는 검사 행렬의 판정의 (1)의 (다)를 만족하므로 같은 항목의 (1)에 의해 $C$는 $1$개 이하의 오류를 정정하고, 같은 항목의 (3)을 쓸 수 있다. $C = \operatorname{Ker} T_H$이므로 $x \in F^n$이 $C$에 있는 것은 정확히 $Hx = 0$일 때이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)). 또 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)에 의해 $H(x + y) = Hx + Hy$이고 $H(ax) = a(Hx)$이며, 같은 항목의 (1)과 그 (2)에 의해 $l \in \{1, \dots, n\}$, $a \in F$이면 $H(a e_l) = a\, \mathbf{h}_l$이다.

**먼저 쓸 사실.** $\operatorname{wt}(z) \le 1$인 $z \in F^n$은 $z = 0$이거나, $z \ne 0$이고 $a \ne 0$인 $a \in F$와 $i$가 있어 $z = a e_i$이다. 실제로 $z \ne 0$이면 [[hamming-weight|해밍 무게]]의 (2)에 의해 $\operatorname{wt}(z) \ge 1$이므로 $\operatorname{wt}(z) = 1$, 곧 $z_l \ne 0$인 번호 $l$이 정확히 하나 있다. 그 번호를 $i$, $a = z_i$라 하면 모든 좌표에서 $z$와 $a e_i$가 같으므로 $z = a e_i$이다.

**(1)의 증명.** $c \in C$이므로 $Hc = 0$이고 $Hr = H(c + z) = Hc + Hz = Hz$이다.

**(2)의 증명.** $z = 0$이면 $Hr = Hz = 0$이다. 거꾸로 $z \ne 0$이면 위의 사실에 의해 $z = a e_i$, $a \ne 0$이고 $Hr = Hz = a\, \mathbf{h}_i$이다. 가정에 의해 $\mathbf{h}_i \ne 0$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)에 의해 $a\, \mathbf{h}_i \ne 0$이다. 따라서 $Hr = 0$인 것은 정확히 $z = 0$일 때이고, 그때 $c = r - z = r$이다.

**(3)의 증명.** $Hr \ne 0$이면 (2)에 의해 $z \ne 0$이고, 위의 사실에 의해 $z = a e_i$($a \ne 0$)인 $i$, $a$가 있으며 $Hr = Hz = a\, \mathbf{h}_i$이다. 이것으로 그런 쌍이 있다. $b \ne 0$이고 $Hr = b\, \mathbf{h}_j$인 쌍 $(j, b)$가 또 있으면 $a\, \mathbf{h}_i = b\, \mathbf{h}_j$이므로 한 개의 오류를 정정하는 검사 행렬의 판정의 (3)에 의해 $i = j$이고 $a = b$이다. 그러므로 쌍은 하나뿐이고, 그 쌍에 대하여 $z = a e_i$, $c = r - z = r - a e_i$이다.

**(4)의 증명.** $c' \in C$이고 $d_{\mathrm{H}}(r', c') \le 1$이라 하자. $z' = r' - c'$로 두면 [[hamming-weight|해밍 무게]]의 (1)에 의해 $\operatorname{wt}(z') = d_{\mathrm{H}}(r', c') \le 1$이고, $Hr' = Hc' + Hz' = Hz'$이다. 위의 사실에 의해 $z' = 0$이면 $Hr' = 0$이고, $z' = a e_i$($a \ne 0$)이면 $Hr' = a\, \mathbf{h}_i$이다. 어느 쪽도 가정과 어긋나므로 모든 $c' \in C$에서 $d_{\mathrm{H}}(r', c') \ge 2$이다.

**(5)의 증명.** $F = \mathbb{Z}_2$이면 $0$이 아닌 원소는 $1$뿐이므로 (3)의 쌍은 $a = 1$이고, $Hr = \mathbf{h}_i$인 $i$가 있다. $Hr = \mathbf{h}_j$이면 $(j, 1)$도 (3)의 조건을 만족하므로 (3)의 유일성에 의해 $j = i$이다. $c = r - e_i$이고, $r - e_i$는 $i$번째 좌표만 $r_i - 1$로 바뀐 단어인데 $\mathbb{Z}_2$에서 $r_i - 1 \ne r_i$이다.

**(6)의 증명.** [[hamming-weight|해밍 무게]]의 (1)에 의해 $d_{\mathrm{H}}(c, r) = \operatorname{wt}(r - c) = \operatorname{wt}(z) \le 1$이다. $C$는 $1$개 이하의 오류를 정정하므로 [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 (4)를 $t = 1$, $y = r$로 쓰면 $C$에서 $r$에 가장 가까운 부호어는 $c$ 하나뿐이다.

**(7)의 증명.** $y \in F^n$이라 하자. $Hy = 0$이면 $y \in C$이고 $d_{\mathrm{H}}(y, y) = 0$이다. $Hy \ne 0$이면 가정에 의해 $Hy = a\, \mathbf{h}_i$인 $a \ne 0$과 $i$가 있다. $c' = y - a e_i$로 두면 $Hc' = Hy - a\, \mathbf{h}_i = 0$이므로 $c' \in C$이고, $d_{\mathrm{H}}(y, c') = \operatorname{wt}(a e_i) = 1$이다. 이것으로 그런 부호어가 있다. $c', c'' \in C$이고 $d_{\mathrm{H}}(y, c') \le 1$, $d_{\mathrm{H}}(y, c'') \le 1$이면, $C$가 $1$개 이하의 오류를 정정한다는 것의 정의([[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]])와 [[hamming-distance|해밍 거리]]의 (2)의 (ii)에 의해 $c' = c''$이다.

마지막 문장은 [[syndrome|증후]]의 정의이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 셋인 체에서 오류의 값까지 알아내기]
$F = \mathbb{Z}_3$이고 $H$가 [[syndrome|증후]]의 예시 '원소가 셋인 체 위의 두 검사 행렬'의 $H$, 곧 열이
$$
\mathbf{h}_1 = (2, 2, 0),\ \mathbf{h}_2 = (0, 2, 2),\ \mathbf{h}_3 = (1, 0, 0),\ \mathbf{h}_4 = (0, 1, 0),\ \mathbf{h}_5 = (0, 0, 1)
$$
인 행렬이라 합시다. 열은 모두 $0$이 아니고, 어느 열의 $0$이 아닌 배수($1$배와 $2$배)도 다른 열과 같지 않으므로 (다)가 성립합니다. 부호어 $c = 11121$을 보냈는데 셋째 좌표에 $1$이 더해져 $r = 11221$을 받았다고 합시다. $Hr = (2 + 2,\ 2 + 2 + 2,\ 2 + 1) = (1, 0, 0)$이고, 이것은 $1 \cdot \mathbf{h}_3$입니다. (3)에 의해 오류는 $1 \cdot e_3$이고 $r - e_3 = 11121 = c$를 되찾습니다. 넷째 좌표에 $2$가 더해진 $r = 11111$을 받으면 $Hr = (2 + 1,\ 2 + 2 + 1,\ 2 + 1) = (0, 2, 0) = 2\, \mathbf{h}_4$이므로 오류는 $2 e_4$이고 $r - 2e_4 = 11121$입니다. 이진이 아니면 증후가 열과 같은지만 보아서는 안 되고, 열의 어느 배수인지를 보아야 합니다.
:::

:::counterexample[두 자리 오류를 한 자리 오류로 고친 경우]
$F = \mathbb{Z}_2$이고
$$
H = \begin{pmatrix} 1 & 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 & 0 & 1 \end{pmatrix}
$$
라 합시다. 열 $110, 101, 011, 100, 010, 001$은 모두 $0$이 아니고 서로 다르므로 (다)가 성립합니다. $c = 100110$은 $Hc = (1 + 1,\ 1 + 1,\ 0) = 0$이어서 $C$의 부호어입니다. 앞의 두 좌표가 바뀌어 $r = 010110$을 받으면 $Hr = (1 + 1,\ 1,\ 1) = (0, 1, 1) = \mathbf{h}_3$입니다. 오류가 하나라고 믿고 (5)대로 셋째 좌표를 바꾸면 $011110$을 얻는데, $H \cdot 011110 = (1 + 1,\ 1 + 1,\ 1 + 1) = 0$이므로 이것도 부호어이고 보낸 $c$와 다릅니다. 오류가 둘이면 이 방법은 틀린 부호어를 낼 수 있습니다. 실제로 $d_{\mathrm{H}}(r, 011110) = 1 < 2 = d_{\mathrm{H}}(r, c)$이므로 가장 가까운 부호어로 복호해도 같은 틀린 답이 나옵니다.
:::

:::counterexample[증후가 어느 열의 배수도 아닌 경우]
위 반례의 $H$에서 $0$이 아닌 $F^3$의 원소는 일곱 개인데 열은 여섯 개이므로, $(1, 1, 1)$은 어느 열과도 같지 않습니다. 예컨대 $r = 100001$이면 $Hr = (1, 1, 0) + (0, 0, 1) = (1, 1, 1)$이므로 (4)에 의해 $r$은 모든 부호어와 거리가 $2$ 이상입니다. 이 $H$에서는 (7)의 가정이 성립하지 않고, 실제로 $r = 100001$에는 거리가 $1$ 이하인 부호어가 없습니다.
:::

## 확인 질문

:::check[(3)에서 가정 (다)를 빼면 어떤 일이 생길 수 있는가?]
오류의 자리가 하나로 정해지지 않을 수 있습니다. 예컨대 $F = \mathbb{Z}_2$에서 두 열이 같다면($\mathbf{h}_1 = \mathbf{h}_2$), 첫째 좌표의 오류와 둘째 좌표의 오류가 같은 값 $\mathbf{h}_1$을 주어 어느 좌표를 바꿀지 알 수 없습니다. 열 하나가 $0$이면 그 좌표의 오류는 $Hr = 0$을 주어 오류가 없는 것과 구별되지 않습니다.
:::

:::check[위 반례의 $H$로 $r = 001111$을 받았다. 오류가 하나 이하라면 보낸 부호어는?]
$Hr = (0 + 1,\ 1 + 1,\ 1 + 1) = (1, 0, 0) = \mathbf{h}_4$이므로 (5)에 의해 넷째 좌표를 바꾼 $001011$입니다. 실제로 $H \cdot 001011 = (0,\ 1 + 1,\ 1 + 1) = 0$입니다.
:::
