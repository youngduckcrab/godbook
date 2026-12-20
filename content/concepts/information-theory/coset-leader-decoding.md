---
title: 잉여류 복호
title_en: Coset decoding
aliases: [증후 복호, 표준 복호, 복호표, coset decoding, syndrome decoding, standard decoding]
kind: theorem
proof: full
field: information-theory
msc: ["94B05", "94B35"]
level: undergrad
summary: 받은 단어 r 이 속한 잉여류 r + C 에서 해밍 무게가 가장 작은 원소 z 를 오류로 보고 r − z 로 되돌리는 잉여류 복호를 정의한다. 그 결과는 r 의 증후만으로 찾을 수 있고, 결과 전체는 가장 가까운 부호어 전체와 늘 같다. 선형 부호가 t 개 이하의 오류를 정정하면 해밍 무게가 t 이하인 단어는 서로 다른 잉여류에 들어 있고 자기 잉여류의 해밍 무게가 가장 작은 원소로 하나뿐이어서, 오류가 t 개 이하이면 잉여류 복호가 보낸 부호어 하나만을 낸다.
requires: [set, function, injective-surjective-bijective, finite-set, field, integers-modulo-n, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, block-code-and-minimum-distance, hamming-distance, hamming-weight, error-detecting-and-correcting-capability, nearest-codeword-decoding, linear-code, minimum-distance-of-linear-code, parity-check-matrix, syndrome, cosets-of-a-linear-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Example 8.4, p.94, Maximum-Likelihood Decoding 소절 첫 문단, p.94; 8.4절 Efficient Decoding 의 Coset Decoding 소절, Example 8.39, Table 8.40, Example 8.41 앞의 coset leader 정의, Example 8.41, Table 8.42, Proposition 8.43, Example 8.44, p.107–108; 8.6절 Exercises 14, 15, p.111"
    checked: original
    note: "출처는 이진 선형 부호에서 받은 단어 r 이 속한 잉여류의 coset leader e 를 찾아 r 을 r + e 로 복호하는 방법을 'coset decoding' 이라 부르고(이진이므로 r + e = r − e), 그것이 maximum-likelihood decoding 이라는 근거로 'An n-tuple of least weight in a coset is called a coset leader' 를 든다. Example 8.41 은 Table 8.40 의 잉여류에서 해밍 무게가 가장 작은 대표를 골라 r = (01111) 을 복호하고, Table 8.42 는 증후와 coset leader 를 짝지은 decoding table 이다. Proposition 8.43 과 Example 8.44 는 증후로 잉여류를 찾으면 잉여류 전체를 적지 않아도 된다는 것을 말한다. 출처는 해밍 무게가 가장 작은 원소가 여럿인 잉여류(Table 8.40 의 (10100) + C 와 (00110) + C)에서 하나를 골라 쓴다('we have chosen a representative of the least possible weight for each coset'). 이 항목은 하나를 고르지 않고 결과 전체를 정의한다. 출처는 8.1절 Maximum-Likelihood Decoding 소절(p.94)에서 'a received n-tuple is decoded into a codeword that is closest to it' 인 복호를 maximum-likelihood decoding 이라 부르고, Coset Decoding 소절에서 'In maximum-likelihood decoding we expect the error e to be as small as possible; that is, e will have the least weight' 라고 적어 coset leader 를 그것과 잇는다. 이 항목의 (3)은 이 연결을 결과 전체의 같음으로 진술하고 증명한 것이고, (4)는 정정 능력 t 안에서는 결과가 하나뿐이고 보낸 부호어라는 진술이다. 같은 소절(p.94)은 반복 부호에서 (001) 을 받으면 (000) 에서 한 자리 오류인지 (111) 에서 두 자리 오류인지 받은 단어로는 가릴 수 없다고 적는다. 예시 '반복 부호의 복호표' 의 r = 101 을 111 로 되돌리는 것은 출처 Example 8.4(p.94)의 'if a (101) is received ... The originally transmitted codeword must have been (111)' 과 같다. Exercise 14 는 {000, 111} 의 잉여류를 모두 적고 잉여류마다 대응하는 한 자리 오류를 말하라고 하는데('Give the single transmission error, if any, to which each coset corresponds'), 예시 '반복 부호의 복호표' 가 같은 부호에서 증후마다 해밍 무게가 가장 작은 단어를 적은 것이다. Exercise 15 는 주어진 행렬들이 정하는 선형 부호들의 잉여류와 decoding table 을 만들라고 하고, 그 힌트(부록 B, p.324)는 (a)에 대해 'A decoding table does not exist for C since this is only a single error-detecting code' 라고 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이고, 잉여류 $r + C$와 "$D$의 해밍 무게가 가장 작은 원소"는 [[cosets-of-a-linear-code|선형 부호의 잉여류]]의 것이며, 해밍 거리 $d_{\mathrm{H}}$, 해밍 무게 $\operatorname{wt}$, "$t$개 이하의 오류를 정정한다", "가장 가까운 부호어"는 [[hamming-distance|해밍 거리]], [[hamming-weight|해밍 무게]], [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]], [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 것이다. 검사 행렬과 증후는 [[parity-check-matrix|검사 행렬]]과 [[syndrome|증후]]의 것이다.

**잉여류 복호.** $F$가 유한체, $n$이 자연수, $C$가 $F$ 위의 길이 $n$인 선형 부호이고 $r \in F^n$이라 하자. 부호어 $c \in C$가 **$r$을 잉여류 복호한 결과**(a result of coset decoding of $r$)인 것은 정확히 $r - c$가 잉여류 $r + C$의 해밍 무게가 가장 작은 원소일 때이다. 곧 받은 단어 $r$이 속한 잉여류에서 해밍 무게가 가장 작은 원소 $z$를 오류로 보고 $r$을 $r - z$로 되돌리는 것을 **잉여류 복호**(coset decoding)라 한다. 해밍 무게가 가장 작은 원소가 여럿이면 결과도 여럿일 수 있으므로, 이 항목은 결과를 하나 고르지 않고 결과 전체를 말한다.

다음이 성립한다. 아래에서 $F$, $n$, $C$, $r$은 위와 같고 $k$는 $C$의 차원이다.

1. (결과와 잉여류의 원소) $c \in C$이면 $r - c \in r + C$이다. 모든 $c \in C$에서 $c$를 $r - c$로 보내는 함수 $C \to r + C$는 전단사이고, 그 역함수는 $z$를 $r - z$로 보낸다. 따라서 $c \in C$가 $r$을 잉여류 복호한 결과인 것은 정확히 $c = r - z$이고 $z$가 $r + C$의 해밍 무게가 가장 작은 원소일 때이다. $r$을 잉여류 복호한 결과는 하나 이상 있고, $r + C$의 해밍 무게가 가장 작은 원소가 하나뿐이면 결과도 하나뿐이다.
2. (증후로 찾기) $k < n$이고 $H \in M_{(n-k) \times n}(F)$가 $C$의 검사 행렬이라 하자. $z \in F^n$이 $r + C$의 해밍 무게가 가장 작은 원소인 것은 정확히 $Hz = Hr$이고, $Hx = Hr$인 모든 $x \in F^n$에서 $\operatorname{wt}(z) \le \operatorname{wt}(x)$일 때이다. 따라서 $r$을 잉여류 복호한 결과는 정확히, 증후가 $Hr$인 단어 가운데 해밍 무게가 가장 작은 것 $z$에 대한 $r - z$이고, 그런 $z$의 모임은 $r$의 증후 $Hr$만으로 정해진다.
3. (가장 가까운 부호어와 같다) $c \in C$가 $r$을 잉여류 복호한 결과인 것은 정확히 $c$가 $C$에서 $r$에 가장 가까운 부호어일 때이다.
4. (정정 능력 안에서) $t$가 $0$ 이상인 정수이고 $C$가 $t$개 이하의 오류를 정정한다고 하자.
   - (i) $x \in F^n$이고 $\operatorname{wt}(x) \le t$이면, $x$와 다른 모든 $y \in x + C$에서 $\operatorname{wt}(y) \ge 2t + 1 - \operatorname{wt}(x) \ge t + 1$이다. 따라서 $x$는 $x + C$의 해밍 무게가 가장 작은 원소이고, 그런 원소는 $x$ 하나뿐이다.
   - (ii) $x, x' \in F^n$이 서로 다르고 $\operatorname{wt}(x) \le t$, $\operatorname{wt}(x') \le t$이면 $x + C \ne x' + C$이다. $k < n$이고 $H$가 $C$의 검사 행렬이면 $Hx \ne Hx'$이다.
   - (iii) $c \in C$, $z \in F^n$, $\operatorname{wt}(z) \le t$이고 $r = c + z$이면, $z$는 $r + C$의 해밍 무게가 가장 작은 원소 가운데 하나뿐인 것이고, $r$을 잉여류 복호한 결과는 $c$ 하나뿐이다. 이 $c$는 $C$에서 $r$에 가장 가까운 부호어 가운데 하나뿐인 것이다.
:::

:::english
Linear codes, cosets $r + C$ and elements of least Hamming weight of a coset are as in the entries on linear codes and cosets of a linear code; Hamming distance and weight, correcting $t$ or fewer errors, nearest codewords, parity-check matrices and syndromes are as in their entries.

**Coset decoding.** Let $F$ be a finite field, $n$ a natural number, $C$ a linear code of length $n$ over $F$, and $r \in F^n$. A codeword $c \in C$ is **a result of coset decoding of $r$** exactly when $r - c$ is an element of least Hamming weight of the coset $r + C$. That is, **coset decoding** takes an element $z$ of least Hamming weight in the coset containing the received word $r$ as the error and returns $r - z$. Since there may be several such elements, this entry does not pick one but speaks of all results.

The following hold, where $k$ is the dimension of $C$.

1. (Results and coset elements) For $c \in C$, $r - c \in r + C$. The function $C \to r + C$ sending $c$ to $r - c$ is a bijection whose inverse sends $z$ to $r - z$. Hence $c$ is a result of coset decoding of $r$ exactly when $c = r - z$ for an element $z$ of least Hamming weight of $r + C$. There is at least one result, and if $r + C$ has only one element of least Hamming weight, there is only one result.
2. (Finding by the syndrome) Let $k < n$ and $H \in M_{(n-k) \times n}(F)$ a parity-check matrix of $C$. An element $z \in F^n$ is an element of least Hamming weight of $r + C$ exactly when $Hz = Hr$ and $\operatorname{wt}(z) \le \operatorname{wt}(x)$ for every $x$ with $Hx = Hr$. So the results are exactly $r - z$ for the words $z$ of least Hamming weight with syndrome $Hr$, and these $z$ depend only on $Hr$.
3. (Same as nearest codewords) $c \in C$ is a result of coset decoding of $r$ exactly when $c$ is a nearest codeword to $r$ in $C$.
4. (Within the correcting capability) Let $t \ge 0$ be an integer and suppose $C$ corrects $t$ or fewer errors.
   - (i) If $\operatorname{wt}(x) \le t$, then every $y \in x + C$ other than $x$ has $\operatorname{wt}(y) \ge 2t + 1 - \operatorname{wt}(x) \ge t + 1$. So $x$ is the only element of least Hamming weight of $x + C$.
   - (ii) Distinct $x, x'$ with $\operatorname{wt}(x), \operatorname{wt}(x') \le t$ have $x + C \ne x' + C$; if $k < n$ and $H$ is a parity-check matrix, $Hx \ne Hx'$.
   - (iii) If $c \in C$, $\operatorname{wt}(z) \le t$ and $r = c + z$, then $z$ is the only element of least Hamming weight of $r + C$, the only result of coset decoding of $r$ is $c$, and $c$ is the only nearest codeword to $r$ in $C$.
:::

## 직관

받은 단어 $r$을 보낸 부호어 $c$와 오류 $z$로 $r = c + z$라 쓰면, 가능한 오류 $z = r - c$의 모임은 $c$가 $C$를 돌 때 잉여류 $r + C$ 전체입니다((1)). 오류가 적게 나는 것이 그럴듯하다면 그 가운데 해밍 무게가 가장 작은 것을 오류로 짐작하는 것이 자연스럽고, 이것이 잉여류 복호입니다. 오류의 해밍 무게 $\operatorname{wt}(r - c)$는 $r$과 $c$의 해밍 거리이므로, 이 짐작은 가장 가까운 부호어를 고르는 것과 말만 다를 뿐 같은 일입니다((3)).

그러면 잉여류 복호가 더해 주는 것은 계산의 방법입니다. 가장 가까운 부호어를 찾으려면 부호어 $q^k$개와의 거리를 모두 재야 하지만, 잉여류 복호에서는 증후의 값마다 해밍 무게가 가장 작은 단어를 미리 적어 둔 표를 한 번 만들어 두면, 받은 단어마다 증후 하나를 계산해 표에서 찾기만 하면 됩니다((2)). 출처는 이 표를 복호표(decoding table)라 부릅니다.

결과가 늘 하나로 정해지지는 않습니다. 그러나 선형 부호가 $t$개 이하의 오류를 정정하면, 해밍 무게가 $t$ 이하인 단어는 저마다 다른 잉여류에 들어 있고 그 잉여류에서 해밍 무게가 가장 작은 단 하나의 원소입니다((4)의 (i), (ii)). 그래서 오류가 $t$개 이하이면 표가 고르는 단어가 바로 실제 오류이고 보낸 부호어를 되찾습니다((4)의 (iii)). 오류가 $t$개를 넘으면 결과가 여럿일 수도, 하나이면서 맞을 수도, 하나이면서 틀릴 수도 있습니다([[syndrome-decoding-examples|증후 복호의 예]]).

## 증명

:::idea
(1)은 부호어를 빼는 것과 잉여류의 원소를 빼는 것이 서로 거꾸로라는 것이고, (2)는 잉여류가 증후로 정해진다는 것, (3)은 $\operatorname{wt}(r - c) = d_{\mathrm{H}}(r, c)$이다. (4)의 (i)은 $y - x$가 $0$이 아닌 부호어여서 해밍 무게가 $2t + 1$ 이상이라는 것과 해밍 무게의 삼각부등식이다.
:::

:::proof
**(1)의 증명.** $c \in C$이면 [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $-c = 0 - c \in C$이므로 $r - c = r + (-c) \in r + C$이다. 거꾸로 $z \in r + C$이면 $z = r + c'$인 $c' \in C$가 있고 $r - z = -c' \in C$이다. 따라서 $c$를 $r - c$로 보내는 함수 $C \to r + C$와 $z$를 $r - z$로 보내는 함수 $r + C \to C$가 정해지고, $r - (r - c) = c$, $r - (r - z) = z$이므로 서로의 역함수이다. 그러므로 둘 다 전단사이다([[injective-surjective-bijective|전사, 단사, 전단사]]).

$c$가 결과이면 $z = r - c$가 $r + C$의 해밍 무게가 가장 작은 원소이고 $c = r - z$이다. 거꾸로 $z$가 그런 원소이고 $c = r - z$이면 $c \in C$이고 $r - c = z$이므로 $c$는 결과이다. [[cosets-of-a-linear-code|선형 부호의 잉여류]]의 (1)에 의해 $r + C \in F^n/C$이고, 같은 항목의 (5)에 의해 $r + C$의 해밍 무게가 가장 작은 원소 $z$가 있으므로 결과 $r - z$가 있다. 그런 원소가 $z$ 하나뿐이면, 결과 $c$마다 $r - c$가 그런 원소이므로 $r - c = z$, 곧 $c = r - z$이다.

**(2)의 증명.** 선형 부호의 잉여류의 (4)의 (ii)를 $s = Hr$, $x_0 = r$로 쓰면 $r + C = \{x \in F^n : Hx = Hr\}$이다. 이 등식을 해밍 무게가 가장 작은 원소의 정의에 넣으면 첫 문장이 된다. 둘째 문장은 첫 문장과 (1)에서 나온다.

**(3)의 증명.** [[hamming-weight|해밍 무게]]의 (1)에 의해 모든 $c \in C$에서 $\operatorname{wt}(r - c) = d_{\mathrm{H}}(r, c)$이다. (1)의 전단사에 의해 $r + C$의 원소는 정확히 $c' \in C$에 대한 $r - c'$들이다. 따라서 $r - c$가 $r + C$의 해밍 무게가 가장 작은 원소인 것은 정확히 모든 $c' \in C$에서 $\operatorname{wt}(r - c) \le \operatorname{wt}(r - c')$, 곧 $d_{\mathrm{H}}(r, c) \le d_{\mathrm{H}}(r, c')$일 때이고, 이것이 [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 정의에서 $c$가 $C$에서 $r$에 가장 가까운 부호어라는 것이다.

**(4)의 증명.** (i) $y \in x + C$이고 $y \ne x$라 하자. $y = x + c'$인 $c' \in C$가 있고 $y \ne x$이므로 $c' \ne 0$이다. 따라서 $C \ne \{0\}$이고 선형 부호의 (1)의 (iv)에 의해 $k \ge 1$이다. $C$는 $t$개 이하의 오류를 정정하므로 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (3)의 (ii)에 의해 $\operatorname{wt}(c') \ge 2t + 1$이다. 해밍 무게의 (5)의 (i)에 의해
$$
2t + 1 \le \operatorname{wt}(c') = \operatorname{wt}(y - x) \le \operatorname{wt}(y) + \operatorname{wt}(x)
$$
이므로 $\operatorname{wt}(y) \ge 2t + 1 - \operatorname{wt}(x) \ge 2t + 1 - t = t + 1$이다. 그러므로 $x + C$의 모든 원소 $y$에서 $\operatorname{wt}(x) \le t < t + 1 \le \operatorname{wt}(y)$이거나 $y = x$이다. 따라서 $x$는 $x + C$의 해밍 무게가 가장 작은 원소이고, 다른 원소 $y$는 $\operatorname{wt}(y) > \operatorname{wt}(x)$여서 그렇지 않다($x \in x + C$는 선형 부호의 잉여류의 (2)).

(ii) $x + C = x' + C$라면 선형 부호의 잉여류의 (2)에 의해 $x' \in x + C$이고 $x' \ne x$이므로 (i)에 의해 $\operatorname{wt}(x') \ge t + 1$이 되어 가정과 어긋난다. 검사 행렬이 있으면 선형 부호의 잉여류의 (4)의 (i)에 의해 $Hx \ne Hx'$이다.

(iii) $r - z = c \in C$이므로 선형 부호의 잉여류의 (2)에 의해 $r + C = z + C$이다. (i)을 $x = z$로 쓰면 $z$는 $z + C = r + C$의 해밍 무게가 가장 작은 원소 가운데 하나뿐인 것이다. (1)에 의해 결과는 $r - z = c$ 하나뿐이고, (3)에 의해 $C$에서 $r$에 가장 가까운 부호어도 $c$ 하나뿐이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_2$의 원소 $[0], [1]$을 $0, 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[반복 부호의 복호표]
$F = \mathbb{Z}_2$이고 $C = \{000, 111\}$이라 합시다. 검사 행렬로
$$
H = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}
$$
를 쓰면($Hx = (x_1 + x_2, x_1 + x_3)$이 $0$인 것은 정확히 $x_1 = x_2 = x_3$일 때이고 두 행이 일차독립이므로 $H$는 $C$의 검사 행렬입니다) 증후와 해밍 무게가 가장 작은 단어의 표는 다음과 같습니다.

| 증후 | $(0, 0)$ | $(1, 1)$ | $(1, 0)$ | $(0, 1)$ |
|---|---|---|---|---|
| 해밍 무게가 가장 작은 단어 | $000$ | $100$ | $010$ | $001$ |

[[cosets-of-a-linear-code|선형 부호의 잉여류]]의 예시 '반복 부호의 잉여류'의 네 잉여류가 이 네 증후에 하나씩 대응합니다. $r = 101$을 받으면 $Hr = (1, 0)$이고, 표에서 $010$을 찾아 $r - 010 = 111$로 복호합니다. 이 선형 부호는 최소 거리가 $3$이어서 한 개 이하의 오류를 정정하므로 (4)에 의해 오류가 하나 이하이면 이 결과가 보낸 부호어입니다.
:::

:::counterexample[결과가 둘인 받은 단어]
$F = \mathbb{Z}_2$이고 $C = \{0000, 1100, 0011, 1111\}$이라 합시다. 이 선형 부호의 최소 거리는 $2$입니다. $r = 1000$을 받으면 $r + C = \{1000, 0100, 1011, 0111\}$의 해밍 무게가 가장 작은 원소는 $1000$과 $0100$ 둘이므로, $r$을 잉여류 복호한 결과는 $r - 1000 = 0000$과 $r - 0100 = 1100$ 둘입니다. (3)대로 이 둘은 $r$에서 거리가 $1$인, $r$에 가장 가까운 부호어 전체입니다. 이 선형 부호는 한 개의 오류도 정정하지 못하므로 (4)를 $t = 1$에서 쓸 수 없습니다.
:::

## 확인 질문

:::check[(4)의 (i)에서 $\operatorname{wt}(x) \le t$가 아니라 $\operatorname{wt}(x) = t + 1$이면 $x$가 $x + C$의 해밍 무게가 가장 작은 원소라고 할 수 있는가?]
늘 그렇지는 않습니다. 반복 부호 $C = \{000, 111\}$($t = 1$)에서 $x = 110$은 해밍 무게가 $2 = t + 1$인데 $x + C = \{110, 001\}$에서 해밍 무게가 가장 작은 원소는 $001$입니다. 실제로 (i)의 어림은 $\operatorname{wt}(y) \ge 2t + 1 - \operatorname{wt}(x) = t$만 주어 $\operatorname{wt}(x)$보다 작은 $y$를 막지 못합니다.
:::

:::check[원소가 셋인 체 위의 길이 $5$, 차원 $2$인 선형 부호가 한 개 이하의 오류를 정정하면, 해밍 무게가 $1$ 이하인 단어는 몇 개의 서로 다른 잉여류에 들어 있는가?]
해밍 무게가 $0$인 단어 $1$개와, 자리 $5$개마다 $0$이 아닌 값 $2$개를 놓은 해밍 무게가 $1$인 단어 $10$개를 합한 $11$개가 (4)의 (ii)에 의해 서로 다른 잉여류 $11$개에 들어 있습니다. 잉여류는 모두 $3^{5-2} = 27$개이므로 나머지 $16$개 잉여류에는 해밍 무게가 $1$ 이하인 원소가 없습니다.
:::
