---
title: 주항
title_en: Prime Implicants
aliases: [극대 부분정육면체, prime implicant]
kind: definition
field: computer-science
msc: ["06E30", "94C11"]
level: undergrad
summary: 글자를 하나라도 지우면 더는 함축항이 아닌 함축항을 주항이라 한다. 모든 함축항은 어떤 주항에 덮이고, 함수의 값이 1인 점은 주항들만으로 모두 덮인다.
requires: [finite-set, function, set, set-operations, subset, well-ordering-principle, boolean-function, boolean-term-and-implicant]
proof: full
sources:
  - ref: udovenko-denseqmc
    loc: "2절 Definitions and notation, 정의 3, PDF 4쪽; 1절 Introduction, PDF 1–2쪽; 명제 1의 증명, PDF 5쪽"
    checked: original
    note: "출처는 어떤 진약수(proper divisor)도 함축항이 아닌 함축항을 prime 이라 정의한다. 약수라는 말을 따로 정하지는 않는데, 곱을 이루는 글자 가운데 일부만 남긴 곱으로 읽으면 이 항목의 정의와 같다. 이 항목은 부분정육면체의 포함으로 정의하고, 글자를 하나씩만 지워 보아도 된다는 것을 (1)에서 증명한다. 출처는 1절에서 주항 전체의 집합이 함수의 식 하나를 준다고 적고((3)), 명제 1의 증명에서 늘 1인 함수의 주항은 1 하나뿐이라고 적는다((4)의 (ii)). 예시 '다수결의 주항'의 세 주항은 1절의 다수결 식의 세 곱이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f$는 $n$변수 [[boolean-function|불 함수]]이다. 항, 부분정육면체 $Q(s)$, 글자 수 $\ell(s)$, $s[i := c]$, 함축항은 [[boolean-term-and-implicant|곱항과 함축항]]의 것이다.

$f$의 함축항 $s$가 $f$의 **주항**(prime implicant)인 것은 정확히, $Q(s) \subseteq Q(t)$인 $f$의 함축항 $t$가 $s$ 자신뿐일 때이다.

다음이 성립한다.

1. (글자를 하나씩 지워 보기) $f$의 함축항 $s$가 주항인 것은 정확히 $s_i \ne {*}$인 어느 $i$에서도 $s[i := {*}]$가 $f$의 함축항이 아닐 때이다.
2. (주항으로 넓히기) $s$가 $f$의 함축항이면 $Q(s) \subseteq Q(t)$인 $f$의 주항 $t$가 있다. $s$가 주항이 아니면 그런 $t$는 모두 $\ell(t) < \ell(s)$를 만족한다.
3. (주항이 모두 덮는다) $f^{-1}(\{1\})$은 $f$의 주항 $t$의 $Q(t)$를 모두 합한 집합이다. 곧 점 $a$에서 $f(a) = 1$인 것은 정확히 $a \in Q(t)$인 주항 $t$가 있을 때이다.
4. (끝의 경우)
   - (i) $f = 0$이면 주항이 없다.
   - (ii) $f = 1$이면 주항은 모든 자리가 ${*}$인 항 하나뿐이다.
   - (iii) $f^{-1}(\{1\})$에 꼭 한 자리만 다른 두 점이 없으면 $f$의 주항은 정확히 $f^{-1}(\{1\})$의 점들이다.
:::

:::english
Let $n$ be a natural number and $f$ a Boolean function of $n$ variables. Terms, subcubes $Q(s)$, the number of literals $\ell(s)$, $s[i := c]$ and implicants are as defined earlier.

An implicant $s$ of $f$ is a **prime implicant** of $f$ exactly when $s$ itself is the only implicant $t$ of $f$ with $Q(s) \subseteq Q(t)$.

The following hold.

1. (Deleting one literal at a time) An implicant $s$ of $f$ is prime exactly when for no $i$ with $s_i \ne {*}$ is $s[i := {*}]$ an implicant of $f$.
2. (Enlarging to a prime implicant) If $s$ is an implicant of $f$, then there is a prime implicant $t$ of $f$ with $Q(s) \subseteq Q(t)$. If $s$ is not prime, then every such $t$ satisfies $\ell(t) < \ell(s)$.
3. (Prime implicants cover everything) $f^{-1}(\{1\})$ is the union of the sets $Q(t)$ over all prime implicants $t$ of $f$. That is, $f(a) = 1$ for a point $a$ exactly when there is a prime implicant $t$ with $a \in Q(t)$.
4. (Extreme cases)
   - (i) If $f = 0$, there is no prime implicant.
   - (ii) If $f = 1$, the only prime implicant is the term with ${*}$ in every position.
   - (iii) If $f^{-1}(\{1\})$ contains no two points that differ in exactly one position, then the prime implicants of $f$ are exactly the points of $f^{-1}(\{1\})$.
:::

## 직관

$f^{-1}(\{1\}) = \{01, 10, 11\}$인 두 변수 함수 $f = x_1 \vee x_2$를 봅니다. 점 $11$만 덮는 항 $x_1 \wedge x_2$는 함축항이지만, $x_2$를 지운 $x_1$도 여전히 함축항입니다. 그러니 $x_2$는 쓸데없이 적은 글자입니다. $x_1$에서 글자를 더 지우면 늘 $1$인 식이 되어 $00$까지 덮으므로 더는 지울 수 없습니다. 이렇게 지울 글자가 없는 항 $1{*}$과 ${*}1$이 주항입니다.

주항은 $f$의 값이 $1$인 곳 안에서 더 키울 수 없는 부분정육면체입니다. 여기서 "더 키울 수 없다"와 "가장 크다"는 다릅니다. 크기가 서로 다른 주항이 함께 있을 수 있다는 것을 아래 예에서 봅니다.

(1)은 손으로 계산할 때 쓰는 확인법입니다. 정의대로라면 $Q(s)$를 포함하는 모든 부분정육면체를 살펴야 하지만, 글자를 하나만 지운 것들만 보면 됩니다. 글자를 여럿 지워도 함축항이면, 그 가운데 하나만 지운 것은 덮는 점이 더 적으므로 역시 함축항이기 때문입니다.

:::figure{name="prime-implicant" alt="값이 1인 다섯 점 011, 100, 101, 110, 111이 큰 주황 점으로 찍힌 정육면체. 주항 1∗∗은 네 점 100, 101, 110, 111의 면으로, 주항 ∗11은 011과 111을 잇는 모서리로 칠해져 있다."}
$3$변수 함수 $f$의 값이 $1$인 점(큰 주황 점)과 주항입니다. 주항은 점이 하나이면 고리, 둘이면 굵은 모서리, 넷이면 칠한 면으로 그렸습니다. 함수 번호를 이진법 여덟 자리로 적으면 $000, 001, \dots, 111$에서의 값이 차례로 나옵니다. 처음의 $31$번은 아래 반례의 $x_1 \vee (x_2 \wedge x_3)$이고, $23$번은 다수결입니다. 둘째 막대로 주항을 하나 고르면, 글자를 하나씩 지운 항이 어느 점 때문에 함축항이 아닌지((1))를 볼 수 있습니다.
:::

## 증명

:::idea
함축항을 키워 가면 글자가 줄어듭니다. 글자 수는 $0$ 이상인 정수이므로 글자가 가장 적은 것이 있고, 그것이 주항입니다.
:::

:::hint
(2)에서는 $Q(s) \subseteq Q(t)$인 함축항 $t$의 글자 수들만 모은 집합을 보세요. 가장 작은 수가 있습니까?
:::

:::proof
[[boolean-term-and-implicant|곱항과 함축항]]의 번호는 "항의 (1)"처럼 적는다.

**(1)** $s_i \ne {*}$이고 $s[i := {*}]$가 함축항인 $i$가 있다고 하자. 항의 (2)에 의해 $Q(s) \subseteq Q(s[i := {*}])$이고 $s[i := {*}] \ne s$이므로 $s$는 주항이 아니다.

거꾸로 $s$가 주항이 아니라고 하자. $Q(s) \subseteq Q(t)$이고 $t \ne s$인 함축항 $t$가 있다. 항의 (2)에 의해 $t_i \ne {*}$인 모든 $i$에서 $s_i = t_i$이므로, $t$와 $s$의 값이 다른 자리 $i$에서는 $t_i = {*}$이고 $s_i \ne {*}$이다. $t \ne s$이므로 그런 $i$가 있다. $u = s[i := {*}]$라 하자. $t_j \ne {*}$이면 $j \ne i$이고 $u_j = s_j = t_j$이므로 항의 (2)에 의해 $Q(u) \subseteq Q(t) \subseteq f^{-1}(\{1\})$이다. 따라서 $s[i := {*}]$는 함축항이다.

**(2)** $s$가 함축항이라 하고, $f$의 함축항 $t$ 가운데 $Q(s) \subseteq Q(t)$인 것의 글자 수 $\ell(t)$ 전체의 집합을 $D$라 하자. $\ell(s) \in D$이므로 $D$는 공집합이 아니고, $D$의 원소는 $0$ 이상이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 $D$에는 최소 원소가 있다. $t$를 글자 수가 그 최소 원소인 함축항으로서 $Q(s) \subseteq Q(t)$인 것이라 하자. $u$가 $Q(t) \subseteq Q(u)$인 함축항이면 $Q(s) \subseteq Q(u)$이므로 $\ell(t) \le \ell(u)$이고, 항의 (2)에 의해 $\ell(u) \le \ell(t)$이다. 따라서 $\ell(u) = \ell(t)$이고, 다시 항의 (2)에 의해 $u = t$이다. 그러므로 $t$는 주항이다.

$s$가 주항이 아니고 $t$가 $Q(s) \subseteq Q(t)$인 주항이면 $t \ne s$이다. 항의 (2)에 의해 $\ell(t) \le \ell(s)$이고 등호이면 $s = t$이므로 $\ell(t) < \ell(s)$이다.

**(3)** 주항은 함축항이므로 주항 $t$의 $Q(t)$는 $f^{-1}(\{1\})$의 부분집합이다. 거꾸로 $f(a) = 1$이라 하자. 항의 (5)에 의해 $a$는 항이기도 하고 $Q(a) = \{a\} \subseteq f^{-1}(\{1\})$이므로 함축항이다. (2)에 의해 $Q(a) \subseteq Q(t)$인 주항 $t$가 있고 $a \in Q(t)$이다.

**(4)** (i) 항의 (1)에 의해 $Q(s)$는 공집합이 아니므로, $f^{-1}(\{1\}) = \emptyset$이면 함축항이 없다.

(ii) 모든 자리가 ${*}$인 항을 $e$라 하면 $Q(e) = \{0, 1\}^n = f^{-1}(\{1\})$이므로 $e$는 함축항이고, 모든 항 $s$에 대하여 $Q(s) \subseteq Q(e)$이다. $s$가 주항이면 정의에 의해 $s = e$이다. 또 (3)에 의해 주항이 있으므로 $e$는 주항이다.

(iii) $s$가 함축항이고 $s_i = {*}$인 $i$가 있다고 하자. $Q(s)$의 점 $a$를 잡고 $i$번째 값만 바꾼 점을 $b$라 하면 $b \in Q(s)$이므로 $a$와 $b$는 $f^{-1}(\{1\})$의 점이고 꼭 한 자리만 다르다. 이것은 가정에 어긋난다. 따라서 함축항에는 ${*}$가 없고, 항의 (5)에 의해 함축항은 정확히 $f^{-1}(\{1\})$의 점들이다. $a$가 그런 점이고 $a[i := {*}]$가 함축항이면 ${*}$가 있는 함축항이 생겨 방금 보인 것에 어긋나므로, (1)에 의해 $a$는 주항이다.
:::

## 예시와 반례

:::example[다수결의 주항]
세 값 가운데 $1$이 둘 이상이면 $1$인 함수의 함축항은 $011$, $101$, $110$, $111$, ${*}11$, $1{*}1$, $11{*}$입니다. (1)로 하나씩 확인합니다.

- $011$의 첫 글자를 지운 ${*}11$이 함축항이므로 $011$은 주항이 아닙니다. $101$, $110$, $111$도 각각 $1{*}1$, $11{*}$, ${*}11$로 넓어집니다.
- ${*}11$에서 둘째 글자를 지우면 ${*}{*}1$이고 $001$을 덮습니다. 셋째 글자를 지우면 ${*}1{*}$이고 $010$을 덮습니다. 두 점에서 함수의 값은 $0$이므로 ${*}11$은 주항입니다.
- $1{*}1$에서 글자를 지운 ${*}{*}1$과 $1{*}{*}$은 각각 $001$과 $100$을 덮고, $11{*}$에서 글자를 지운 ${*}1{*}$과 $1{*}{*}$은 각각 $010$과 $100$을 덮습니다. 둘 다 주항입니다.

주항은 ${*}11$, $1{*}1$, $11{*}$이고, 식으로는 $x_2 \wedge x_3$, $x_1 \wedge x_3$, $x_1 \wedge x_2$입니다.
:::

:::counterexample[글자 수가 서로 다른 주항]
$f = x_1 \vee (x_2 \wedge x_3)$이라 합시다. $f^{-1}(\{1\}) = \{011, 100, 101, 110, 111\}$입니다. $1{*}{*}$은 글자가 하나이고 점을 네 개 덮는 함축항입니다. 글자를 지우면 ${*}{*}{*}$이 되어 $000$을 덮으므로 주항입니다. ${*}11$은 $011$과 $111$만 덮지만, 글자를 지운 ${*}{*}1$과 ${*}1{*}$이 각각 $001$과 $010$을 덮으므로 역시 주항입니다. 점을 가장 많이 덮는 항만 주항인 것은 아닙니다.
:::

## 확인 질문

:::check[$f^{-1}(\{1\}) = \{000, 001, 111\}$인 함수의 주항은 무엇인가?]
$000$과 $001$은 마지막 자리만 다르므로 $00{*}$이 함축항입니다. 여기서 글자를 지우면 점이 네 개가 되어 $f^{-1}(\{1\})$에 들어갈 수 없으므로 주항입니다. $111$은 $000$과 세 자리, $001$과 두 자리가 달라 글자를 하나도 지울 수 없습니다. 주항은 $00{*}$과 $111$ 둘입니다.
:::

:::check[$f$의 서로 다른 두 주항 $s$, $t$에 대하여 $Q(s) \subseteq Q(t)$일 수 있는가?]
없습니다. $t$는 함축항이므로 $Q(s) \subseteq Q(t)$이면 $s$가 주항이라는 정의에 의해 $t = s$입니다. 두 집합이 겹칠 수는 있습니다. 다수결의 세 주항은 모두 $111$을 덮습니다.
:::
