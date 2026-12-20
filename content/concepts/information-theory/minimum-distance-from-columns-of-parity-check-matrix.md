---
title: 검사 행렬의 열과 최소 거리
title_en: Minimum Distance from the Columns of a Parity-Check Matrix
aliases: [검사 행렬의 열로 최소 거리 구하기, 일차종속인 열과 최소 거리, minimum distance and columns of a parity-check matrix, single error-detecting criterion]
kind: theorem
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 행렬 H 의 핵인 선형 부호에서, 0 이 아닌 부호어의 해밍 무게가 모두 d 이상인 것은 정확히 H 의 열을 d − 1 개 이하로 어떻게 골라도 일차독립일 때이다. 그래서 최소 거리는 일차종속인 열 모음의 가장 작은 크기이고 계수에 1 을 더한 값 이하이며, 한 개의 오류를 검출하는 것은 정확히 영열이 없을 때이다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code, minimum-distance-of-linear-code, information-set]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices 의 Theorem 8.28 뒤 문단, p.104; Example 8.29, p.104; Proposition 8.30, p.104; Theorem 8.31 과 그 증명, p.104–105; Example 8.32, p.105; 22.2절 Example 22.15, p.283; 8.6절 Exercises 11, 24, p.110–112"
    checked: original
    note: "출처는 Theorem 8.28 뒤에서 'It would be helpful if we could compute the minimum distance of a linear code directly from its matrix H' 라고 이 항목의 물음을 내고, Proposition 8.30 에서 이진 행렬 H 에 대하여 He_i 가 H 의 i 번째 열이라는 것을 증명 없이 진술한다(Exercise 24 가 같은 진술의 증명을 묻는다). 이 항목의 (1)은 그것을 일반 유한체에서 적고 받침이 주어진 단어로 넓힌 것이다. Theorem 8.31 은 이진 행렬 H 의 null space 가 single error-detecting code 인 것이 정확히 영열이 없을 때라고 진술하며, 이 항목의 (5)가 그것을 일반 유한체에서 적은 것이다. 그 증명의 첫 문단은 영열이 없음을 보이고 'Conversely' 문단은 He_i ≠ 0 이라고만 적는다. 출처는 d = 2, 3 인 경우(Theorem 8.31, 8.34)를 이진 행렬로만 진술하고, 아무 d 에 대한 (3)과 일차종속인 열의 가장 작은 개수로 최소 거리를 적는 (4)의 (i), 계수에 1 을 더한 값으로 위를 누르는 (4)의 (ii)는 출처에 없다(검색어 'linearly dependent', 'linearly independent', 'columns of', 'minimum distance', 'd − 1', 'any two columns' 로 책 전체를 찾았고, 8.6절 연습문제 1–26 을 읽었다. 'linearly dependent' 는 20장 이후에만, 'linearly independent' 는 12장의 한 곳(p.151)과 20장 이후에만 나온다). 22.2절 Polynomial Codes 의 Theorem 22.21(p.286)의 증명은 다항식의 0 이 아닌 계수가 놓인 자리 s 개를 골라 행렬식이 0 이 아닌 연립방정식을 세우는데, 이것은 그 자리의 열 s 개가 일차독립임을 보이는 것과 같은 발상이다. Exercise 11 은 canonical parity-check matrix 몇 개에 대하여 오류 검출·정정 능력을 묻는다. 예 '같은 두 열이 있는 이진 검사 행렬' 의 H 는 8.3절 Example 8.32(p.105)의 H₁ 처럼 마지막 세 열이 I₃ 인 이진 3 × 5 행렬이고, 같은 두 열 때문에 최소 거리가 2 가 된다는 결론은 22.2절 Example 22.15(p.283)가 첫째와 넷째 열이 같은 검사 행렬에서 0 이 아닌 부호어의 가장 작은 무게를 2 라고 적는 것과 같다. 확인 질문 '$H$에 영열이 하나 있으면 $\\operatorname{Ker} T_H$의 최소 거리는 얼마인가?' 는 Example 8.32 의 H₂(넷째 열이 영열이고 single error-detecting 이 아닌 예)와 같은 경우이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이고, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이며, "$t$개 이하의 오류를 검출한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다. $M_{m \times n}(F)$, 열, $e_l$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, $Hx$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $T_H$, $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, $\operatorname{rank} H$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이다. 일차독립과 일차종속은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 순증가 함수는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이다.

$F$가 유한체, $m$과 $n$이 자연수, $H \in M_{m \times n}(F)$이고, $l \in \{1, \dots, n\}$마다 $H$의 $l$번째 열을 $\mathbf{h}_l \in F^m$으로 쓴다. [[linear-code|선형 부호]]의 (2)의 (i)에 의해 $C = \operatorname{Ker} T_H$는 $F$ 위의 길이 $n$인 선형 부호이다. 아래에서 $w$가 자연수이고 $s : \{1, \dots, w\} \to \{1, \dots, n\}$가 순증가이면, 길이 $w$인 열 $\mathbf{h}_{s(1)}, \dots, \mathbf{h}_{s(w)}$를 **$s$가 고른 열**이라 한다.

1. (열로 본 곱)
   - (i) $x \in F^n$이면 $Hx = \sum_{l=1}^{n} x_l \mathbf{h}_l$이고, $He_l = \mathbf{h}_l$이다.
   - (ii) $w$가 자연수이고 $s : \{1, \dots, w\} \to \{1, \dots, n\}$가 순증가이며 $a \in F^w$라 하자. 모든 $i$에서 $x_{s(i)} = a_i$이고 $s$의 값이 아닌 모든 $l$에서 $x_l = 0$인 $x \in F^n$이 정확히 하나 있다. 이 $x$에 대하여 $\operatorname{wt}(x) \le w$이고, $x = 0$인 것은 정확히 $a = 0$일 때이며,
     $$
     Hx = \sum_{i=1}^{w} a_i\, \mathbf{h}_{s(i)}
     $$
     이다.
2. (일차종속인 열과 부호어) $w$가 자연수이고 $s : \{1, \dots, w\} \to \{1, \dots, n\}$가 순증가라 하자. $s$가 고른 열이 일차종속인 것은 정확히 $c \ne 0$이고 $s$의 값이 아닌 모든 $l$에서 $c_l = 0$인 $c \in C$가 있을 때이다. 이때 $1 \le \operatorname{wt}(c) \le w$이다.
3. (무게의 판정) $d$가 자연수라 하자. 다음 둘은 서로 같다.
   - (가) $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge d$이다.
   - (나) $1 \le w \le d - 1$인 모든 정수 $w$와 순증가인 모든 $s : \{1, \dots, w\} \to \{1, \dots, n\}$에 대하여 $s$가 고른 열은 일차독립이다.

   $C \ne \{0\}$이면 이 둘은 $d_{\min}(C) \ge d$와도 같다.
4. (최소 거리) $C \ne \{0\}$이라 하자.
   - (i) 자연수 $w$ 가운데 순증가인 $s : \{1, \dots, w\} \to \{1, \dots, n\}$가 있어 $s$가 고른 열이 일차종속인 것 전체의 집합은 공집합이 아니고, 그 가장 작은 원소는 $d_{\min}(C)$이다.
   - (ii) $d_{\min}(C) \le \operatorname{rank} H + 1$이다.
5. (한 개의 오류 검출) 다음 셋은 서로 같다.
   - (가) $C$는 $1$개 이하의 오류를 검출한다.
   - (나) $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge 2$이다.
   - (다) $H$에는 영열이 없다. 곧 모든 $l$에서 $\mathbf{h}_l \ne 0$이다.
:::

:::english
Let $H \in M_{m \times n}(F)$ over a finite field $F$, with columns $\mathbf{h}_1, \dots, \mathbf{h}_n$, and $C = \operatorname{Ker} T_H$. For a strictly increasing $s : \{1, \dots, w\} \to \{1, \dots, n\}$, call $\mathbf{h}_{s(1)}, \dots, \mathbf{h}_{s(w)}$ the columns chosen by $s$.

1. $Hx = \sum_l x_l \mathbf{h}_l$ and $He_l = \mathbf{h}_l$. If $x$ vanishes off the values of $s$ and $x_{s(i)} = a_i$, then $Hx = \sum_i a_i \mathbf{h}_{s(i)}$ and $\operatorname{wt}(x) \le w$.
2. The columns chosen by $s$ are linearly dependent exactly when some nonzero $c \in C$ vanishes off the values of $s$; then $\operatorname{wt}(c) \le w$.
3. Every nonzero codeword has weight $\ge d$ exactly when every choice of at most $d - 1$ columns is linearly independent; if $C \ne \{0\}$ this means $d_{\min}(C) \ge d$.
4. If $C \ne \{0\}$, $d_{\min}(C)$ is the least number of linearly dependent columns, and $d_{\min}(C) \le \operatorname{rank} H + 1$.
5. $C$ detects single errors exactly when $H$ has no zero column.
:::

## 직관

$Hx$는 $H$의 열을 $x$의 좌표로 묶은 일차결합입니다. 그러니 $x$가 부호어라는 것, 곧 $Hx = 0$이라는 것은 "$x$의 $0$이 아닌 좌표가 놓인 자리의 열들이, 그 좌표를 계수로 해서 $0$이 된다"는 말입니다. $0$이 아니고 해밍 무게가 $w$인 부호어가 하나 있으면 열 $w$개가 일차종속이고, 거꾸로 일차종속인 열 $w$개가 있으면 그 계수로 무게가 $w$ 이하인 부호어를 만들 수 있습니다((2)).

그래서 최소 거리는 부호어를 하나하나 보지 않고 $H$의 열만 보고 알 수 있습니다. 열을 몇 개까지 골라도 늘 일차독립인지를 보면 됩니다((3), (4)). 열이 사는 공간 $F^m$의 차원이 $m$이므로 열 $m + 1$개는 늘 일차종속이고, 그래서 $C \ne \{0\}$이면 최소 거리는 행의 개수에 $1$을 더한 값을 넘지 못합니다. (4)의 (ii)는 이것을 계수로 적은 것입니다.

$d = 2$이면 (3)의 (나)는 "열 하나만 골라도 일차독립", 곧 영열이 없다는 조건입니다. 그래서 한 개의 오류를 검출하는 것은 영열이 없는 것과 같습니다((5)). 한 개의 오류를 정정하는 조건은 $d = 3$에서 열을 둘까지 고르는 경우이고, [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]에서 다룹니다.

## 증명

:::idea
(1)은 행렬의 곱을 열로 본 것과, 고른 자리에만 값이 있는 단어를 $n \times w$ 행렬 $E$로 만드는 것이다. (2)는 (1)로 "열의 일차결합이 $0$"을 "그 계수로 만든 단어가 부호어"로 옮긴 것이다. (3)과 (4)는 무게가 $w$인 부호어의 $0$이 아닌 자리를 순증가 함수로 번호 매겨 (2)에 넣는다.
:::

:::proof
**(1)의 증명.** (i)은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)이다.

(ii) $E \in M_{n \times w}(F)$를 $i$번째 열이 $e_{s(i)}$인 행렬이라 하자([[matrix-over-a-ring|환 위의 행렬]]의 (3)). $x = Ea$로 두면, (i)과 같은 까닭으로 $x = \sum_{i=1}^{w} a_i e_{s(i)}$이고, 환 위의 행렬의 (1)의 (iii)에 의해 $l$번째 좌표는 $x_l = \sum_{i=1}^{w} a_i (e_{s(i)})_l$이다. $(e_{s(i)})_l$은 $s(i) = l$일 때 $1$, 아닐 때 $0$이다. [[information-set|정보 자리]]의 (1)의 (ii)에 의해 $s$는 단사이므로, $l = s(i_0)$이면 $s(i) = l$인 $i$는 $i_0$ 하나뿐이고 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)에 의해 $x_l = a_{i_0}$이며, $l$이 $s$의 값이 아니면 모든 항이 $0$이므로 (6)의 (iv)에 의해 $x_l = 0$이다. 따라서 이 $x$가 조건을 만족한다. 조건을 만족하는 단어는 모든 좌표가 정해지므로 하나뿐이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)).

$x$의 $0$이 아닌 좌표가 놓인 자리의 집합은 $J = \{s(1), \dots, s(w)\}$의 부분집합이고, 정보 자리의 (1)의 (ii)에 의해 $J$는 원소를 $w$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]에 의해 $\operatorname{wt}(x) \le w$이다. $x = 0$이면 모든 $i$에서 $a_i = x_{s(i)} = 0$이고, $a = 0$이면 모든 좌표가 $0$이므로 $x = 0$이다.

환 위의 행렬의 곱과 전치의 (3)에 의해 $Hx = H(Ea) = (HE)a$이고, 같은 항목의 (1)에 의해 $HE$의 $i$번째 열은 $He_{s(i)} = \mathbf{h}_{s(i)}$이다. 다시 (1)에 의해 $(HE)a = \sum_{i=1}^{w} a_i \mathbf{h}_{s(i)}$이다.

**(2)의 증명.** $s$가 고른 열이 일차종속이라 하자. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 일차종속의 정의에 의해 $\sum_{i=1}^{w} a_i \mathbf{h}_{s(i)} = 0$이고 $a \ne 0$인 $a \in F^w$가 있다. (1)의 (ii)의 $x$는 $Hx = 0$이므로 $x \in C$이고, $a \ne 0$이므로 $x \ne 0$이며, $s$의 값이 아닌 자리에서 $0$이다.

거꾸로 $c \in C$, $c \ne 0$이고 $s$의 값이 아닌 모든 $l$에서 $c_l = 0$이라 하자. $a_i = c_{s(i)}$로 두면 (1)의 (ii)의 유일성에 의해 그 $x$는 $c$이다. $c \ne 0$이므로 $a \ne 0$이고, $\sum_{i=1}^{w} a_i \mathbf{h}_{s(i)} = Hc = 0$이므로 $s$가 고른 열은 일차종속이다.

이때 $c \ne 0$이므로 [[hamming-weight|해밍 무게]]의 (2)에 의해 $\operatorname{wt}(c) \ge 1$이고, (1)의 (ii)에 의해 $\operatorname{wt}(c) \le w$이다.

**(3)의 증명.** (가)이면 (나)이다: $1 \le w \le d - 1$이고 $s$가 고른 열이 일차종속이면, (2)에 의해 $c \ne 0$이고 $\operatorname{wt}(c) \le w \le d - 1$인 $c \in C$가 있어 (가)에 어긋난다.

(나)이면 (가)이다: $c \in C$, $c \ne 0$이고 $\operatorname{wt}(c) = w \le d - 1$이라 하자. 해밍 무게의 (2)에 의해 $w \ge 1$이다. $J = \{l : c_l \ne 0\}$은 $\{1, \dots, n\}$의 부분집합으로 원소를 $w$개 가지므로, 정보 자리의 (1)의 (i)에 의해 순증가인 $s : \{1, \dots, w\} \to \{1, \dots, n\}$가 있어 $J$가 $s$의 값 전체의 집합이다. $c$는 $s$의 값이 아닌 자리에서 $0$이므로 (2)에 의해 $s$가 고른 열은 일차종속이고, (나)에 어긋난다.

$C \ne \{0\}$이면 선형 부호의 (1)의 (iv)에 의해 차원이 $1$ 이상이므로, [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (2)의 (i)에 의해 (가)는 $d_{\min}(C) \ge d$와 같다.

**(4)의 증명.** (i) 그 집합을 $W$라 하고 $d = d_{\min}(C)$라 하자. 선형 부호의 최소 거리의 (1)에 의해 $c \ne 0$이고 $\operatorname{wt}(c) = d$인 $c \in C$가 있다. (3)의 증명의 둘째 문단과 같이 $c$의 $0$이 아닌 자리를 번호 매기는 순증가 $s : \{1, \dots, d\} \to \{1, \dots, n\}$를 잡으면 (2)에 의해 $s$가 고른 열은 일차종속이므로 $d \in W$이다. 또 $w \in W$이면 (2)에 의해 $c' \ne 0$이고 $\operatorname{wt}(c') \le w$인 $c' \in C$가 있으므로 $d \le \operatorname{wt}(c') \le w$이다. 따라서 $d$는 $W$의 가장 작은 원소이다.

(ii) $r = \operatorname{rank} H$라 하자. $r + 1 > n$이면 해밍 무게의 (2)에 의해 모든 단어의 무게가 $n$ 이하이므로 $d_{\min}(C) \le n \le r + 1$이다. $r + 1 \le n$이면 $s(i) = i$로 정한 $s : \{1, \dots, r + 1\} \to \{1, \dots, n\}$는 순증가이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)에 의해 $r$은 $V = \operatorname{span}_F(\mathbf{h}_1, \dots, \mathbf{h}_n)$의 차원이고, 생성과 일차독립의 (2)의 (i)에 의해 $\mathbf{h}_1, \dots, \mathbf{h}_{r+1}$은 모두 $V$에 속한다. [[dimension-over-a-field|체 위의 차원]]의 (5)의 (iii)에 의해 길이 $r + 1$인 $V$의 열은 일차종속이므로, 생성과 일차독립의 (5)에 의해 $F^m$의 열로서도 일차종속이다. 따라서 $r + 1 \in W$이고 (i)에 의해 $d_{\min}(C) \le r + 1$이다.

**(5)의 증명.** (가)와 (나)가 같다: $C \ne \{0\}$이면 선형 부호의 최소 거리의 (3)의 (i)을 $t = 1$에 쓴다. $C = \{0\}$이면 $|C| = 1$이므로 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (2)에 의해 (가)가 성립하고, $0$이 아닌 부호어가 없으므로 (나)도 성립한다.

(나)와 (다)가 같다: (3)을 $d = 2$에 쓰면 (나)는 "순증가인 모든 $s : \{1\} \to \{1, \dots, n\}$에 대하여 길이 $1$인 열 $\mathbf{h}_{s(1)}$이 일차독립"과 같다. 모든 $l$에서 $s(1) = l$인 이런 $s$가 있으므로, 이것은 모든 $l$에서 $\mathbf{h}_l$이 일차독립이라는 것이고, 생성과 일차독립의 (3)의 (iii)에 의해 모든 $l$에서 $\mathbf{h}_l \ne 0$이라는 것과 같다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[같은 두 열이 있는 이진 검사 행렬]
$F = \mathbb{Z}_2$에서
$$
H = \begin{pmatrix}
0 & 1 & 1 & 0 & 0 \\ 1 & 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 & 1
\end{pmatrix}
$$
이라 합시다. 영열이 없으므로 (5)에 의해 $\operatorname{Ker} T_H$는 $1$개 이하의 오류를 검출합니다. 그런데 첫째 열과 넷째 열이 모두 $(0, 1, 0)$이어서 이 두 열은 일차종속이고, (2)의 부호어는 $10010$입니다. 실제로 $H$에 곱하면 $(0,\ 1 + 1,\ 0) = (0, 0, 0)$입니다. 열 하나로 이루어진 일차종속인 열은 없으므로 (4)의 (i)에 의해 최소 거리는 $2$입니다.
:::

:::example[행보다 열이 하나 많은 행렬]
$F = \mathbb{Z}_5$에서
$$
H = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}
$$
이라 합시다. 열 $(1, 0)$, $(0, 1)$, $(1, 1)$은 모두 $0$이 아니고, 어느 두 열도 일차독립입니다. 예를 들어 $\alpha(1, 0) + \beta(1, 1) = (\alpha + \beta, \beta) = 0$이면 $\beta = 0$이고 $\alpha = 0$입니다. 다른 두 쌍도 같은 계산입니다. 그러므로 (3)에 의해 $0$이 아닌 부호어의 무게는 모두 $3$ 이상이고, 세 열은 $1 \cdot (1, 0) + 1 \cdot (0, 1) + 4 \cdot (1, 1) = (5, 5) = (0, 0)$으로 일차종속이어서 $114$가 무게 $3$인 부호어입니다. $\operatorname{rank} H = 2$이므로 (4)의 (ii)의 등호가 성립하는 예입니다.
:::

:::counterexample[일차종속인 세 열과 무게가 2인 부호어]
(2)의 부호어의 무게는 고른 열의 개수보다 작을 수 있습니다. $F = \mathbb{Z}_2$에서
$$
H = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
의 세 열은 첫째와 둘째가 같으므로 일차종속입니다. 그런데 $\operatorname{Ker} T_H = \{000, 110\}$이어서 무게가 $3$인 부호어는 없고, (2)가 주는 부호어는 무게가 $2$인 $110$입니다. 그래서 (4)의 (i)은 일차종속인 열 모음의 크기 가운데 **가장 작은 것**을 최소 거리로 봅니다.
:::

## 확인 질문

:::check[$H$에 영열이 하나 있으면 $\operatorname{Ker} T_H$의 최소 거리는 얼마인가?]
$l$번째 열이 $0$이면 (1)의 (i)에 의해 $He_l = 0$이므로 $e_l$은 무게가 $1$인 부호어입니다. 따라서 $\operatorname{Ker} T_H \ne \{0\}$이고, 무게는 늘 $1$ 이상이므로 최소 거리는 $1$입니다. (5)에 의해 한 개의 오류도 검출하지 못합니다.
:::

:::check[행이 $m$개인 행렬의 핵인 선형 부호가 $\{0\}$이 아니면 최소 거리는 얼마를 넘지 못하는가?]
$m + 1$입니다. [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (2)의 (iii)에 의해 $\operatorname{rank} H \le m$이므로 (4)의 (ii)에서 $d_{\min}(C) \le m + 1$입니다.
:::
