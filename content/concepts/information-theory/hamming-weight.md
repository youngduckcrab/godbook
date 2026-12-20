---
title: 해밍 무게
title_en: Hamming Weight
aliases: [무게, Hamming weight, weight of a word]
kind: definition
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 체 F 위의 Fⁿ 의 원소 x 의 해밍 무게 wt(x) 는 x_i ≠ 0 인 번호 i 의 개수이다. wt(x) = d_H(x, 0) 이고 d_H(x, y) = wt(x − y) 라는 것, 0 이 아닌 스칼라배와 덧셈 역원이 무게를 바꾸지 않는다는 것, 해밍 거리가 평행이동과 0 이 아닌 스칼라배로 바뀌지 않는다는 것, 무게의 삼각부등식 wt(x + y) ≤ wt(x) + wt(y), 그리고 F = ℤ₂ 이면 d_H(x, y) = wt(x + y) 라는 것을 보인다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, ring, field, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, hamming-distance]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Block Codes 소절, 무게의 정의, p.96; Example 8.10, p.96; Proposition 8.11 의 1, p.96; 8.2절 Linear Codes, Lemma 8.17, p.99; 8.6절 Exercises 4, 16, p.109, 111"
    checked: original
    note: "출처는 이진 단어 x 의 무게 w(x) 를 'the number of 1s in x' 로 정의하고 바로 'Clearly, w(x) = d(x, 0)' 이라 적으며, 이것이 Proposition 8.11 의 1 이다. Lemma 8.17 은 이진 n-튜플에서 w(x + y) = d(x, y) 를 진술하고 ℤ₂ 의 덧셈으로 증명한다. Exercise 16 은 이진 n-튜플에서 (a) w(x) = d(x, 0), (b) d(x, y) = d(x + z, y + z), (c) d(x, y) = w(x − y) 를 증명하라고 한다. 이 항목은 아무 체 F 에서 무게를 '0 이 아닌 좌표의 개수' 로 정의한다. F = ℤ₂ 이면 이것은 출처의 '1 의 개수' 와 같고((6)), Lemma 8.17 은 (6)의 마지막 등식, Exercise 16 의 세 등식은 (1)과 (4)의 (i)이다. 1 + 1 ≠ 0 인 체(예: ℤ₃)에서는 x − y 와 x + y 가 다를 수 있어 거리는 (1)처럼 x − y 의 무게로 적는다. 예시 '이진 단어의 무게와 거리' 는 Example 8.10 과 Exercise 4 처럼 이진 단어의 무게를 세는 계산이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
[[field|체]] $F$의 원소 $0$, $1$, 합, 곱, 덧셈 역원 $-\alpha$는 [[ring|환]]의 표기이다. $F^n$, 좌표 $x_i$, 합 $x + y$, 스칼라배 $cx$, 덧셈 역원 $-x$, $x - y$, 영벡터 $0$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이고, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이며, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다.

**해밍 무게.** $F$가 체이고 $n$이 자연수라 하자. $x \in F^n$에 대하여 정수
$$
\operatorname{wt}(x) = \bigl|\{i \in \{1, \dots, n\} : x_i \ne 0\}\bigr|
$$
를 $x$의 **해밍 무게**(Hamming weight)라 한다. 집합 $\{i : x_i \ne 0\}$은 $\{1, \dots, n\}$의 부분집합이므로 유한집합이고([[hamming-distance|해밍 거리]]의 (1)과 같은 까닭), 이 정수가 정해진다.

다음이 성립한다. 아래에서 $F$는 체, $n$은 자연수, $x$, $y$, $z$는 $F^n$의 원소, $c$는 $F$의 원소이다.

1. (거리와의 관계) $\operatorname{wt}(x) = d_{\mathrm{H}}(x, 0)$이고 $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x - y)$이다.
2. (값의 범위) $\operatorname{wt}(x)$는 $0 \le \operatorname{wt}(x) \le n$인 정수이고, $\operatorname{wt}(x) = 0$인 것은 정확히 $x = 0$일 때이다.
3. (스칼라배)
   - (i) $\operatorname{wt}(-x) = \operatorname{wt}(x)$이다.
   - (ii) $c \ne 0$이면 $\operatorname{wt}(cx) = \operatorname{wt}(x)$이다.
4. (거리의 불변성)
   - (i) (평행이동) $d_{\mathrm{H}}(x + z, y + z) = d_{\mathrm{H}}(x, y)$이다.
   - (ii) (스칼라배) $c \ne 0$이면 $d_{\mathrm{H}}(cx, cy) = d_{\mathrm{H}}(x, y)$이다.
5. (무게의 삼각부등식)
   - (i) $\operatorname{wt}(x + y) \le \operatorname{wt}(x) + \operatorname{wt}(y)$이고 $\operatorname{wt}(x - y) \le \operatorname{wt}(x) + \operatorname{wt}(y)$이다.
   - (ii) $\operatorname{wt}(x) \le \operatorname{wt}(y) + d_{\mathrm{H}}(x, y)$이다.
6. (이진의 경우) $F = \mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]], [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3))라 하자. $\operatorname{wt}(x)$는 $x_i = [1]$인 번호 $i$의 개수이다. 또 $-x = x$이고 $x - y = x + y$이며, 따라서 $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x + y)$이다.
:::

:::english
The elements $0$, $1$, sums, products and additive inverses $-\alpha$ of a field $F$ are in the notation of rings. $F^n$, coordinates $x_i$, sums $x + y$, scalar multiples $cx$, additive inverses $-x$, $x - y$ and the zero vector $0$ are as in (3) of the entry on vector spaces over a field; the Hamming distance $d_{\mathrm{H}}$ is as in the entry on Hamming distance, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**Hamming weight.** Let $F$ be a field and $n$ a natural number. For $x \in F^n$ the integer
$$
\operatorname{wt}(x) = \bigl|\{i \in \{1, \dots, n\} : x_i \ne 0\}\bigr|
$$
is called the **Hamming weight** of $x$. The set $\{i : x_i \ne 0\}$ is a subset of $\{1, \dots, n\}$, hence finite (for the same reason as in (1) of the entry on Hamming distance), so this integer is defined.

The following hold, where $F$ is a field, $n$ a natural number, $x$, $y$, $z$ are elements of $F^n$ and $c$ is an element of $F$.

1. (Relation to distance) $\operatorname{wt}(x) = d_{\mathrm{H}}(x, 0)$ and $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x - y)$.
2. (Range of values) $\operatorname{wt}(x)$ is an integer with $0 \le \operatorname{wt}(x) \le n$, and $\operatorname{wt}(x) = 0$ exactly when $x = 0$.
3. (Scalar multiples)
   - (i) $\operatorname{wt}(-x) = \operatorname{wt}(x)$.
   - (ii) If $c \ne 0$, then $\operatorname{wt}(cx) = \operatorname{wt}(x)$.
4. (Invariance of distance)
   - (i) (Translation) $d_{\mathrm{H}}(x + z, y + z) = d_{\mathrm{H}}(x, y)$.
   - (ii) (Scalar multiples) If $c \ne 0$, then $d_{\mathrm{H}}(cx, cy) = d_{\mathrm{H}}(x, y)$.
5. (Triangle inequality for weights)
   - (i) $\operatorname{wt}(x + y) \le \operatorname{wt}(x) + \operatorname{wt}(y)$ and $\operatorname{wt}(x - y) \le \operatorname{wt}(x) + \operatorname{wt}(y)$.
   - (ii) $\operatorname{wt}(x) \le \operatorname{wt}(y) + d_{\mathrm{H}}(x, y)$.
6. (Binary case) Let $F = \mathbb{Z}_2$. Then $\operatorname{wt}(x)$ is the number of indices $i$ with $x_i = [1]$. Moreover $-x = x$ and $x - y = x + y$, and hence $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x + y)$.
:::

## 직관

해밍 무게는 단어에서 $0$이 아닌 자리의 개수, 곧 영벡터에서 얼마나 떨어져 있는가입니다. 두 단어 $x$, $y$가 다른 자리는 정확히 $x - y$가 $0$이 아닌 자리이므로, 거리는 차의 무게로 바뀝니다((1)). 거리를 셀 때 두 단어를 다 볼 필요 없이 차 하나만 보면 된다는 것이 뒤에서 선형 부호를 다룰 때 계산을 크게 줄여 줍니다.

(4)는 해밍 거리가 자리마다 "같은가 다른가"만 본다는 데서 나옵니다. 모든 자리에 같은 단어 $z$를 더하거나, $0$이 아닌 같은 스칼라 $c$를 곱해도, 같던 자리는 같고 다르던 자리는 다릅니다. $c = 0$이면 모든 자리가 $0$이 되어 이 말이 깨집니다.

이진 단어에서는 $1 + 1 = 0$이므로 빼기와 더하기가 같습니다. 그래서 출처처럼 이진 단어만 다루면 거리를 $\operatorname{wt}(x + y)$로 적어도 되지만, $1 + 1 \ne 0$인 체(예: $\mathbb{Z}_3$)에서는 $x + y$와 $x - y$가 다를 수 있어 (1)의 꼴로 적어야 합니다.

## 증명

:::idea
(1)은 "$x_i \ne y_i$인 것은 정확히 $x_i - y_i \ne 0$일 때"라는 좌표마다의 사실이고, (3)(4)도 좌표마다 "$0$이 아닌가", "같은가"가 바뀌지 않는다는 것이다. (5)는 (1)과 (4)로 무게를 거리로 바꾸어 해밍 거리의 삼각부등식을 쓴다.
:::

:::proof
**(1)의 증명.** [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 영벡터의 좌표는 모두 $0$이므로 $\{i : x_i \ne 0\}$은 $x$와 $0$의 좌표가 다른 번호 전체의 집합이고, [[hamming-distance|해밍 거리]]의 정의에 의해 $\operatorname{wt}(x) = d_{\mathrm{H}}(x, 0)$이다. 같은 (3)의 (i)에 의해 $-y = (-y_1, \dots, -y_n)$이므로 $x - y = x + (-y)$의 $i$번째 좌표는 $x_i + (-y_i) = x_i - y_i$이다. $x_i = y_i$이면 $x_i - y_i = y_i - y_i = 0$이고, $x_i - y_i = 0$이면 $x_i = (x_i - y_i) + y_i = 0 + y_i = y_i$이다. 따라서 $x_i \ne y_i$인 것은 정확히 $(x - y)_i \ne 0$일 때이고, $x$와 $y$의 좌표가 다른 번호 전체의 집합은 $\{i : (x - y)_i \ne 0\}$이므로 $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x - y)$이다.

**(2)의 증명.** (1)과 [[hamming-distance|해밍 거리]]의 (1), (2)의 (i)에서 바로 나온다.

**(3)의 증명.** (ii)부터 보이자. [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (ii)에 의해 $(cx)_i = c x_i$이다. 같은 항목의 (3)의 (iv)에 의해 $F$는 $F$ 위의 벡터공간이므로 그 (1)을 $F$에 쓸 수 있다. $x_i = 0$이면 (1)의 (i)에 의해 $c x_i = 0$이고, $c x_i = 0$이면 (1)의 (ii)에 의해 $c = 0$이거나 $x_i = 0$인데 $c \ne 0$이므로 $x_i = 0$이다. 따라서 $\{i : (cx)_i \ne 0\} = \{i : x_i \ne 0\}$이고 $\operatorname{wt}(cx) = \operatorname{wt}(x)$이다.

(i): 같은 항목의 (1)의 (iii)에 의해 $-x = (-1)x$이다. $-1 = 0$이라면 $1 = 1 + 0 = 1 + (-1) = 0$이 되어 [[ring|환]]의 단위원의 조건 $1 \ne 0$과 어긋나므로 $-1 \ne 0$이다. 따라서 (ii)에 의해 $\operatorname{wt}(-x) = \operatorname{wt}(x)$이다.

**(4)의 증명.** (i): $(x + z)_i = x_i + z_i$, $(y + z)_i = y_i + z_i$이다. $x_i = y_i$이면 $x_i + z_i = y_i + z_i$이고, $x_i + z_i = y_i + z_i$이면 양쪽에 $-z_i$를 더해 $x_i = y_i$이다. 따라서 $x + z$와 $y + z$의 좌표가 다른 번호 전체의 집합은 $x$와 $y$의 좌표가 다른 번호 전체의 집합과 같고, 두 거리는 같다. (ii): $(cx)_i = c x_i$, $(cy)_i = c y_i$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)의 둘째 문장(을 $F$에 쓴 것)에 의해 $c \ne 0$이고 $c x_i = c y_i$이면 $x_i = y_i$이다. 거꾸로 $x_i = y_i$이면 $c x_i = c y_i$이다. 따라서 $cx$와 $cy$의 좌표가 다른 번호 전체의 집합은 $x$와 $y$의 그것과 같고, 두 거리는 같다.

**(5)의 증명.** (i): (4)의 (i)을 $x + y$, $0$, $z = -y$에 쓰면 $(x + y) + (-y) = x$, $0 + (-y) = -y$이므로 $d_{\mathrm{H}}(x + y, 0) = d_{\mathrm{H}}(x, -y)$이다. 따라서 (1), [[hamming-distance|해밍 거리]]의 (2)의 (iii)과 (ii), 이 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
\operatorname{wt}(x + y) &= d_{\mathrm{H}}(x, -y) \\
&\le d_{\mathrm{H}}(x, 0) + d_{\mathrm{H}}(0, -y) \\
&= \operatorname{wt}(x) + \operatorname{wt}(-y) \\
&= \operatorname{wt}(x) + \operatorname{wt}(y)
\end{aligned}
$$
이다. 이것을 $x$와 $-y$에 쓰고 (3)의 (i)을 쓰면 $\operatorname{wt}(x - y) \le \operatorname{wt}(x) + \operatorname{wt}(-y) = \operatorname{wt}(x) + \operatorname{wt}(y)$이다.

(ii): (1)과 해밍 거리의 삼각부등식과 대칭에 의해 $\operatorname{wt}(x) = d_{\mathrm{H}}(x, 0) \le d_{\mathrm{H}}(x, y) + d_{\mathrm{H}}(y, 0) = d_{\mathrm{H}}(x, y) + \operatorname{wt}(y)$이다.

**(6)의 증명.** [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\mathbb{Z}_2 = \{[0], [1]\}$이고 $[0] \ne [1]$이므로, $x_i \ne [0]$인 것은 정확히 $x_i = [1]$일 때이다. 같은 항목의 (4)에 의해 $-[0] = [0]$이고 $-[1] = [2 - 1] = [1]$이므로 $\mathbb{Z}_2$의 모든 원소 $a$에서 $-a = a$이다. 따라서 $-x = (-x_1, \dots, -x_n) = x$이고 $x - y = x + (-y) = x + y$이다. 마지막 등식은 (1)에서 나온다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓴다.

:::example[원소가 다섯인 체에서의 스칼라배]
$F = \mathbb{Z}_5$, $n = 4$에서 $x = (3, 0, 4, 1)$이면 $0$이 아닌 좌표가 첫째, 셋째, 넷째이므로 $\operatorname{wt}(x) = 3$입니다. $2x = (1, 0, 3, 2)$이고 $-x = (2, 0, 1, 4)$인데, 둘 다 $0$인 좌표가 둘째 하나뿐이어서 무게가 $3$입니다. (3)이 말하는 대로 $0$이 아닌 스칼라를 곱해도 $0$인 자리는 그대로입니다.
:::

:::example[이진 단어의 무게와 거리]
$F = \mathbb{Z}_2$, $n = 5$에서 $x = (1, 1, 0, 1, 0)$, $y = (0, 1, 1, 1, 1)$이면 $\operatorname{wt}(x) = 3$, $\operatorname{wt}(y) = 4$입니다. $x + y = (1, 0, 1, 0, 1)$이므로 (6)에 의해 $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x + y) = 3$이고, 실제로 두 단어는 첫째, 셋째, 다섯째 좌표에서 다릅니다. 무게의 삼각부등식은 $3 \le 3 + 4$입니다.
:::

:::counterexample[원소가 셋인 체에서 합의 무게가 거리와 다른 두 단어]
$F = \mathbb{Z}_3$, $n = 2$에서 $x = (1, 0)$, $y = (2, 0)$이면 $x + y = (0, 0)$이므로 $\operatorname{wt}(x + y) = 0$이지만, $x \ne y$이므로 $d_{\mathrm{H}}(x, y) = 1$입니다. (1)대로 차를 쓰면 $x - y = (2, 0)$이고 $\operatorname{wt}(x - y) = 1$입니다. (6)의 등식 $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x + y)$는 $\mathbb{Z}_2$에서의 것입니다.
:::

:::counterexample[무게의 차로 거리를 재려는 시도]
$x, y \in F^n$에 정수 $|\operatorname{wt}(x) - \operatorname{wt}(y)|$를 주는 함수는 거리가 아닙니다. $F = \mathbb{Z}_2$, $n = 2$에서 $x = (1, 0)$, $y = (0, 1)$이면 두 무게가 모두 $1$이어서 이 값이 $0$이지만 $x \ne y$입니다. (5)의 (ii)와 그것을 $x$, $y$를 바꿔 쓴 것은 이 값이 $d_{\mathrm{H}}(x, y)$ 이하라는 것만 말해 줍니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_3$, $n = 5$에서 $(0, 2, 2, 0, 1)$의 해밍 무게는 얼마인가?]
$3$입니다. $0$이 아닌 좌표는 둘째, 셋째, 다섯째입니다.
:::

:::check[$F = \mathbb{Z}_2$에서 $\operatorname{wt}(x + y) < \operatorname{wt}(x) + \operatorname{wt}(y)$인 두 단어의 예는 무엇인가?]
$n = 1$에서 $x = y = (1)$이면 $x + y = (0)$이므로 $\operatorname{wt}(x + y) = 0 < 2 = \operatorname{wt}(x) + \operatorname{wt}(y)$입니다. 두 단어가 함께 $0$이 아닌 자리에서 합이 $0$이 될 수 있어 등호가 늘 성립하지는 않습니다.
:::
