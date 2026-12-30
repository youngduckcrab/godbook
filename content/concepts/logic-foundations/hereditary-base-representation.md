---
title: 유전적 b진 표현
title_en: "Hereditary Base-b Representation"
aliases: [유전적 진법 표현, 완전한 b진 표현, 밑을 바꾸는 함수, hereditary base-n notation, complete base-b representation]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "자연수의 b진 표현에서 지수까지 다시 b진으로 적는 유전적 표현을 재귀로 다루어, 밑 b 를 ω 로 바꾼 서수 T_b(n) 과 밑을 d 로 바꾼 정수 S_{b,d}(n) 을 정하고, 둘 다 순서를 지키며 밑을 바꾸어도 서수가 그대로임을 증명한다."
requires: [self-pairing-set, order-type-in-a-hartogs-set, nested-hartogs-sets, finite-ordinals-and-omega, ordinal-addition, ordinal-multiplication, ordinal-exponentiation, cantor-normal-form, comparison-of-cantor-normal-forms, epsilon-zero, well-ordered-set, transfinite-recursion-theorem, strong-induction, mathematical-induction, division-theorem, well-ordering-principle, prime-number, power-of-a-real-number]
sources:
  - ref: rathjen-goodstein-revisited
    loc: "2절 Cantor normal forms, 식 (2), Definition 2.1, p.5; Lemma 2.2 (ii), Lemma 2.3, p.6"
    checked: original
    note: "출처는 표현을 기호의 열로 보고 밑을 모든 곳에서 바꾸는 것으로 정하며, 성질은 자명하거나 앞 보조정리에서 나온다고만 적는다. 이 항목은 두 함수를 재귀로 정하고 성질을 증명한다. 출처의 S 는 m > 0 에서 정하고 이 항목은 0 에서의 값을 0 으로 둔다. (4)의 순증가는 Lemma 2.3 (iv)이다. p.5 의 T₃(34) = T₄(265) = ω^ω + ω · 2 + 1 은 (5)의 등식의 보기이다."
  - ref: afp-ordinals-goodstein-hydra
    loc: "encode, less_imp_encode_less, decode, decode_encode, encode_decode_exp_0, Goodstein_Sequence.thy:92, 197, 318, 486, 510"
    checked: original
    note: "출처는 밑으로 나눈 나머지를 낮은 자리부터 떼어 내는 재귀로 서수를 만들고, 거꾸로 가는 함수를 따로 둔다. 이 항목은 가장 높은 자리부터 떼어 낸다. less_imp_encode_less 가 (4)에, decode_encode 와 encode_decode_exp_0 이 (5)에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$b \ge 2$인 정수를 잡자. 정수의 거듭제곱 $b^k$($k \ge 0$)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고 $b^0 = 1$이다. $X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하고, $H(X)$의 순서는 [[order-type-in-a-hartogs-set|순서형과 서수]], 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 표준형은 [[cantor-normal-form|칸토어 표준형]], $\varepsilon_0$은 [[epsilon-zero|ε₀]]의 것이라 하자. 다음이 성립한다.

1. (가장 높은 자리) $n \ge 1$이 정수이면
   $$
   \begin{gathered}
   n = b^k c + r, \\
   k \ge 0, \ \ 1 \le c < b, \ \ 0 \le r < b^k
   \end{gathered}
   $$
   인 정수 $k, c, r$이 정확히 한 벌 있다. $k$는 $b^k \le n$인 가장 큰 정수이고, $k < n$이고 $r < n$이다. 이 $k, c, r$을 $n$의 **밑 $b$에서의 첫 자리**라 부른다.
2. ($b$진 표현) $n \ge 0$이 정수이면
   $$
   \begin{gathered}
   n = b^{k_1} c_1 + \dots + b^{k_m} c_m, \\
   k_1 > \dots > k_m \ge 0, \ \ 1 \le c_i < b
   \end{gathered}
   $$
   인 정수 $m \ge 0$과 $k_i, c_i$가 정확히 한 벌 있다. $n = 0$이면 $m = 0$이고 오른쪽은 빈 합 $0$이다. $n$과 $n'$이 서로 다른 $0$ 이상의 정수이면 지수 $k$의 계수($k$가 지수로 나오지 않으면 $0$)가 서로 다른 가장 큰 $k$가 있고, $n < n'$인 것은 정확히 그 $k$에서 $n$의 계수가 $n'$의 계수보다 작을 때이다.
3. (밑을 바꾸는 함수) $d \ge b$를 정수라 하자. 함수 $T_b : \{n \in \mathbb{Z} : n \ge 0\} \to H(X)$와 $S_{b,d} : \{n \in \mathbb{Z} : n \ge 0\} \to \{n \in \mathbb{Z} : n \ge 0\}$으로서 $T_b(0) = 0$, $S_{b,d}(0) = 0$이고, $n \ge 1$이면 $n$의 밑 $b$에서의 첫 자리 $k, c, r$에 대하여
   $$
   \begin{aligned}
   T_b(n) &= \omega^{T_b(k)} \cdot c + T_b(r), \\
   S_{b,d}(n) &= d^{S_{b,d}(k)} c + S_{b,d}(r)
   \end{aligned}
   $$
   인 것이 각각 정확히 하나 있다.
4. (서수로 바꾸기) $T_b$는 순서를 엄격하게 지킨다. 곧 $n < n'$이면 $T_b(n) \prec T_b(n')$이다. $n$의 $b$진 표현이 (2)와 같으면 $T_b(n)$의 칸토어 표준형은 지수가 $T_b(k_1), \dots, T_b(k_m)$이고 계수가 $c_1, \dots, c_m$인 것이다. 모든 $n$에서 $T_b(n) \prec \varepsilon_0$이다. $0 \le n < b$이면 $T_b(n) = n$이고 $T_b(b) = \omega$이다.
5. (밑을 키우기) $d \ge b$이면 모든 $n \ge 0$에서
   $$
   T_d\bigl(S_{b,d}(n)\bigr) = T_b(n)
   $$
   이다. $S_{b,d}$는 순증가이고 $n \le S_{b,d}(n)$이다. $0 \le n < b$이면 $S_{b,d}(n) = n$이고, $n \ge b$이면 $S_{b,d}(n) \ge n + (d - b)$이다.
6. (집합을 키우기) $Y$도 짝지을 수 있는 집합이고 $|X| \le |Y|$이면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j_{X,Y}$는 $H(X)$에서 정한 $T_b(n)$을 $H(Y)$에서 정한 $T_b(n)$으로 보낸다.
:::

:::english
Let $b \ge 2$ be an integer. The integer powers $b^k$ ($k \ge 0$) are those of the entry on powers of real numbers, with $b^0 = 1$. Let $X$ be a self-pairing set. The order of $H(X)$, finite ordinals, $\omega$, Cantor normal forms and $\varepsilon_0$ are as in the entries cited above. The following hold.

1. (The leading place) For an integer $n \ge 1$ there is exactly one triple of integers $k, c, r$ with
   $$
   \begin{gathered}
   n = b^k c + r, \\
   k \ge 0, \ \ 1 \le c < b, \ \ 0 \le r < b^k.
   \end{gathered}
   $$
   Here $k$ is the greatest integer with $b^k \le n$, and $k < n$ and $r < n$. We call $k, c, r$ the **leading place of $n$ in base $b$**.
2. (Base-$b$ representation) For an integer $n \ge 0$ there are exactly one integer $m \ge 0$ and integers $k_i, c_i$ with
   $$
   \begin{gathered}
   n = b^{k_1} c_1 + \dots + b^{k_m} c_m, \\
   k_1 > \dots > k_m \ge 0, \ \ 1 \le c_i < b.
   \end{gathered}
   $$
   For $n = 0$ we have $m = 0$ and the right-hand side is the empty sum $0$. If $n$ and $n'$ are different integers $\ge 0$, there is a greatest $k$ at which their coefficients of exponent $k$ differ (the coefficient being $0$ if $k$ does not occur as an exponent), and $n < n'$ exactly when at this $k$ the coefficient of $n$ is less than that of $n'$.
3. (Functions changing the base) Let $d \ge b$ be an integer. There are exactly one function $T_b : \{n \in \mathbb{Z} : n \ge 0\} \to H(X)$ and exactly one function $S_{b,d} : \{n \in \mathbb{Z} : n \ge 0\} \to \{n \in \mathbb{Z} : n \ge 0\}$ with $T_b(0) = 0$, $S_{b,d}(0) = 0$ and, for $n \ge 1$ with leading place $k, c, r$ in base $b$,
   $$
   \begin{aligned}
   T_b(n) &= \omega^{T_b(k)} \cdot c + T_b(r), \\
   S_{b,d}(n) &= d^{S_{b,d}(k)} c + S_{b,d}(r).
   \end{aligned}
   $$
4. (To ordinals) $T_b$ preserves the order strictly. That is, $T_b(n) \prec T_b(n')$ if $n < n'$. If the base-$b$ representation of $n$ is as in (2), the Cantor normal form of $T_b(n)$ has exponents $T_b(k_1), \dots, T_b(k_m)$ and coefficients $c_1, \dots, c_m$. We have $T_b(n) \prec \varepsilon_0$ for all $n$. If $0 \le n < b$, then $T_b(n) = n$, and $T_b(b) = \omega$.
5. (Raising the base) If $d \ge b$, then
   $$
   T_d\bigl(S_{b,d}(n)\bigr) = T_b(n)
   $$
   for all $n \ge 0$. The function $S_{b,d}$ is strictly increasing and $n \le S_{b,d}(n)$. If $0 \le n < b$, then $S_{b,d}(n) = n$, and if $n \ge b$, then $S_{b,d}(n) \ge n + (d - b)$.
6. (Enlarging the set) If $Y$ is also a self-pairing set with $|X| \le |Y|$, then the map $j_{X,Y}$ of the entry on enlarging the set sends $T_b(n)$ formed in $H(X)$ to $T_b(n)$ formed in $H(Y)$.
:::

## 직관

$86$을 밑 $3$으로 적으면 $3^4 + 3 + 2$입니다. 지수 $4$는 $3$보다 크므로 이것도 밑 $3$으로 적으면 $3^{3 + 1} + 3 + 2$이고, 이제 식에 나오는 수는 모두 $3$ 이하입니다. 지수의 지수까지 이렇게 적은 것이 유전적 표현입니다. 이 식의 $3$을 모두 $\omega$로 바꾸면 서수 $\omega^{\omega + 1} + \omega + 2$이고, $3$을 모두 $4$로 바꾸면 정수 $4^{4 + 1} + 4 + 2 = 1030$입니다. $T_3$과 $S_{3,4}$가 하는 일이 이것입니다.

(5)의 등식은 식의 모양을 보면 당연합니다. $3$을 $4$로 바꾼 다음 $4$를 $\omega$로 바꾸는 것은 $3$을 바로 $\omega$로 바꾸는 것과 같습니다. 정수는 $86$에서 $1030$으로 크게 늘었지만 서수는 그대로입니다. 밑을 아무리 키워도 서수는 움직이지 않는다는 이 사실이 [[goodstein-theorem|굿스타인의 정리]]를 움직입니다.

(2)는 자연수를 밑 $b$로 적는 보통의 방법이고, $0$인 자릿수를 적지 않은 것입니다. $0$인 자릿수까지 포함해 자릿수의 함수로 적은 꼴은 [[glaisher-bijection|글레이셔의 전단사]]에도 있습니다. 증명에서는 식의 모양 대신 재귀를 씁니다. 첫 자리의 지수 $k$와 나머지 $r$이 모두 $n$보다 작으므로, $n$에서의 값을 더 작은 수에서의 값으로 정할 수 있습니다.

## 증명

:::idea
$b$진 표현과 칸토어 표준형은 비교하는 규칙이 같습니다. 그래서 지수들 사이의 순서가 지켜지면 전체의 순서도 지켜지고, 지수는 자기보다 작으므로 귀납법이 됩니다. $S_{b,d}$의 성질은 $T_b$와 $T_d$의 성질에서 나옵니다.
:::

:::hint
$k_1 > \dots > k_m$이 모두 $n$보다 작을 때, 귀납 가정에서 $T_b(k_1) \succ \dots \succ T_b(k_m)$이 나옵니다. 그러면 $\omega^{T_b(k_1)} \cdot c_1 + \dots$은 이미 표준형입니다.
:::

:::proof
"표준 (n)"은 [[cantor-normal-form|칸토어 표준형]], "비교 (n)"은 [[comparison-of-cantor-normal-forms|표준형의 비교와 계산]], "엡실론 (n)"은 [[epsilon-zero|ε₀]], "거듭제곱 (n)"은 [[power-of-a-real-number|실수의 거듭제곱]]의 번호이다. $b^k$은 자연수이고 $b^k < b^{k+1}$이다(거듭제곱 (7), (6)의 (iv)). 따라서 $k < l$이면 $b^k < b^l$이다. 또 $b^0 = 1 > 0$이고, $b^k > k$이면 $b^{k+1} \ge b^k + 1 > k + 1$이므로 모든 $k \ge 0$에서 $k < b^k$이다. 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z4)와 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**1의 증명.** $\{k \ge 0 : b^k \le n\}$은 $0$을 원소로 갖고, 이 집합의 $k$는 $k < b^k \le n$을 만족하므로 위로 유계이다. 정렬 원리의 4에 의해 최대 원소 $k$가 있고 $k < n$이다. [[division-theorem|나눗셈 정리]]로 $n = b^k c + r$, $0 \le r < b^k$라 쓰자. $c \le 0$이면 $n \le r < b^k$가 되고, $c \ge b$이면 $n \ge b^k b = b^{k+1}$이 되어 $k$의 선택에 어긋난다. 따라서 $1 \le c < b$이고 $r < b^k \le n$이다.

거꾸로 $k, c, r$이 조건을 만족하면 $b^k \le b^k c \le n$이고
$$
\begin{aligned}
n &< b^k c + b^k = b^k(c + 1) \\
&\le b^k b = b^{k+1}
\end{aligned}
$$
이므로 $k$는 $b^k \le n$인 가장 큰 정수이다. $k$가 정해지면 나눗셈 정리에 의해 $c$와 $r$도 정해진다.

**2의 증명.** 있고 하나뿐이라는 것을 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. 먼저 조건을 만족하는 표현의 지수가 모두 $K$보다 작으면 그 값이 $b^K$보다 작다는 것을 $m$에 대한 [[mathematical-induction|귀납법]]으로 본다. $m = 0$이면 $0 < b^K$이다. $m \ge 1$이면 둘째 항부터의 합은 지수가 $k_1$보다 작으므로 $b^{k_1}$보다 작고, 전체는 $b^{k_1}(c_1 + 1) \le b^{k_1 + 1} \le b^K$보다 작다.

$n = 0$이면 $m \ge 1$인 표현의 값은 $1$ 이상이므로 $m = 0$뿐이다. $n \ge 1$이면 $m \ge 1$이고, 방금 본 것에 의해 $k_1$, $c_1$과 둘째 항부터의 합 $r$은 (1)의 조건을 만족하므로 하나로 정해진다. $r < n$이므로 귀납 가정에 의해 나머지 항도 하나로 정해진다. 거꾸로 (1)의 $k, c, r$에 대하여 귀납 가정이 주는 $r$의 표현은, 지수가 $l$이면 $b^l \le r < b^k$이므로 $l < k$이다. 그 앞에 $k, c$를 붙이면 $n$의 표현이다.

$n \ne n'$이면 표현이 다르므로 계수가 다른 지수가 있고, 유한 개이므로 가장 큰 것 $k$가 있다. $k$보다 큰 지수의 항들의 합을 $s$라 하면 이것은 두 표현에서 같다. $k$에서의 계수를 $c$, $c'$이라 하고 $c < c'$이라 하면, $k$보다 작은 지수의 항들의 합은 $b^k$보다 작으므로
$$
\begin{aligned}
n &< s + b^k c + b^k = s + b^k(c + 1) \\
&\le s + b^k c' \le n'
\end{aligned}
$$
이다. $c > c'$이면 두 수를 바꾸어 $n' < n$이다.

**3의 증명.** $0$ 이상인 정수 전체는 보통의 순서로 [[well-ordered-set|정렬집합]]이다([[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (i)과 정렬집합의 (5)의 (i)). [[transfinite-recursion-theorem|초한 재귀 정리]]의 $W$를 이것으로, $Y$를 $H(X)$로 두고 함수 $G$를 다음과 같이 정한다. 시작 마디에서 정해진 함수 $h$의 정의역이 어떤 $n \ge 1$에서 $\{0, \dots, n - 1\}$이면, $n$의 밑 $b$에서의 첫 자리 $k, c, r$에 대하여 $G(h) = \omega^{h(k)} \cdot c + h(r)$이다. (1)에 의해 $k, r < n$이므로 $h(k)$와 $h(r)$이 있고, $n$은 $h$의 정의역에서 하나로 정해진다. 그 밖의 $h$에서는 $G(h) = 0$이다. 초한 재귀 정리가 주는 함수가 $T_b$이고, 진술의 조건을 만족하는 함수는 이것뿐이다. $S_{b,d}$는 $G(h) = d^{h(k)} c + h(r)$로 두면 같은 방법으로 나온다.

(3)의 식을 $n$, $r$, 그 나머지의 차례로 되풀이해 쓰면, $n$의 $b$진 표현이 (2)와 같을 때
$$
\begin{aligned}
T_b(n) = {}&\omega^{T_b(k_1)} \cdot c_1 \\
&+ \dots + \omega^{T_b(k_m)} \cdot c_m, \\
S_{b,d}(n) = {}&d^{S_{b,d}(k_1)} c_1 \\
&+ \dots + d^{S_{b,d}(k_m)} c_m
\end{aligned}
$$
이다. 실제로 $n$의 첫 자리의 나머지 $r$의 표현은 둘째 항부터이므로 $m$에 대한 귀납법으로 나온다(서수의 합의 묶는 차례는 표준 (1)). 이 두 식을 **펼친 식**이라 부르자.

**4의 증명.** 모든 $n \ge 0$에서 "$n' < n'' \le n$이면 $T_b(n') \prec T_b(n'')$이다"를 $n$에 대한 강한 귀납법으로 보인다. $n$보다 작은 수에서 성립한다고 하면 $n'' = n$인 경우만 보면 된다. $n' < n$이라 하자. $n$의 지수는 (1)에 의해 모두 $n$보다 작고, $n'$의 지수는 $n'$보다 작으므로 역시 $n$보다 작다. 귀납 가정에 의해 $T_b$는 $n$보다 작은 수들에서 순서를 엄격하게 지키므로, $n$과 $n'$의 펼친 식에서 지수는 엄격하게 작아지고, 계수는 자연수이다. 곧 두 펼친 식은 칸토어 표준형이다. (2)에 의해 두 $b$진 표현의 계수가 다른 가장 큰 지수 $k$가 있고 거기서 $n'$의 계수가 작다. $T_b$가 $n$보다 작은 수들에서 순서를 엄격하게 지키므로, 두 표준형의 계수가 다른 가장 큰 자리는 $T_b(k)$이고 거기서 $T_b(n')$의 계수가 작다. 비교 (1)의 (i)에 의해 $T_b(n') \prec T_b(n)$이다.

표준형에 관한 문장은 이제 $T_b$가 순서를 엄격하게 지키므로 펼친 식에서 나온다. $T_b(n) \prec \varepsilon_0$은 강한 귀납법으로 보인다. $T_b(0) = 0$이고, $n \ge 1$이면 귀납 가정에 의해 $T_b(n)$의 표준형의 지수가 모두 $\varepsilon_0$보다 작으므로 엡실론 (3)에 의해 $T_b(n) \prec \varepsilon_0$이다.

$1 \le n < b$이면 $n = b^0 n + 0$이므로 $T_b(n) = \omega^0 \cdot n = n$이다. $b = b^1 \cdot 1 + 0$이고 $1 < b$이므로 $T_b(b) = \omega^{T_b(1)} \cdot 1 = \omega^1 = \omega$이다([[ordinal-exponentiation|서수의 거듭제곱]]의 (4), [[ordinal-multiplication|서수의 곱]]의 (3)).

**5의 증명.** 등식을 강한 귀납법으로 보인다. $n = 0$이면 양쪽이 $0$이다. $n \ge 1$이고 $n$의 $b$진 표현이 (2)와 같다고 하자. $k_i < n$이므로 귀납 가정에 의해 $T_d(S_{b,d}(k_i)) = T_b(k_i)$이고, (4)에 의해 이 서수들은 $i$가 커질 때 엄격하게 작아진다. $T_d$도 (4)에 의해 순서를 엄격하게 지키므로 $S_{b,d}(k_1) > \dots > S_{b,d}(k_m)$이다. $1 \le c_i < b \le d$이므로 $S_{b,d}(n)$의 펼친 식은 $S_{b,d}(n)$의 $d$진 표현이다. $T_d$의 펼친 식에 의해
$$
\begin{aligned}
&T_d\bigl(S_{b,d}(n)\bigr) \\
&= \omega^{T_d(S_{b,d}(k_1))} \cdot c_1 \\
&\quad + \dots + \omega^{T_d(S_{b,d}(k_m))} \cdot c_m \\
&= T_b(n)
\end{aligned}
$$
이다.

$n < n'$이면 $T_d(S_{b,d}(n)) = T_b(n) \prec T_b(n') = T_d(S_{b,d}(n'))$이고 $T_d$가 순서를 엄격하게 지키므로 $S_{b,d}(n) < S_{b,d}(n')$이다. 곧 $S_{b,d}$는 순증가이다. 정수 값을 갖는 순증가 함수에서는 $n$이 $1$ 커질 때 값이 $1$ 이상 커지므로, $l \ge 0$이면 $S_{b,d}(n + l) \ge S_{b,d}(n) + l$이다. $n = 0$으로 두면 $S_{b,d}(l) \ge l$이다. $1 \le n < b$이면 $S_{b,d}(n) = d^0 n = n$이고, $S_{b,d}(b) = d^{S_{b,d}(1)} = d$이므로 $n \ge b$이면 $S_{b,d}(n) \ge d + (n - b)$이다.

**6의 증명.** $j_{X,Y}(0) = 0$이고, $j_{X,Y}$는 표준형의 지수를 $j_{X,Y}$로 옮기고 계수를 그대로 둔다(표준 (6)). 따라서 $n$의 첫 자리 $k, r$에서 성립하면 $n$에서도 성립하고, 강한 귀납법으로 결론이 나온다.
:::

## 예시와 반례

:::example[$100$]
밑 $3$에서 $100 = 3^4 + 3^2 \cdot 2 + 1$이고 $4 = 3 + 1$입니다. 따라서
$$
\begin{aligned}
T_3(100) &= \omega^{\omega + 1} + \omega^2 \cdot 2 + 1, \\
S_{3,4}(100) &= 4^5 + 4^2 \cdot 2 + 1 = 1057
\end{aligned}
$$
입니다. $86 < 100$이고 $1030 < 1057$이며 $\omega^{\omega + 1} + \omega + 2 \prec \omega^{\omega + 1} + \omega^2 \cdot 2 + 1$입니다.
:::

:::example[밑이 $2$일 때]
밑 $2$에서는 계수가 모두 $1$입니다. $11 = 2^3 + 2 + 1$이고 $3 = 2 + 1$이므로 $T_2(11) = \omega^{\omega + 1} + \omega + 1$이고 $S_{2,3}(11) = 3^4 + 3 + 1 = 85$입니다. $2$ 자신은 밑이므로 $T_2(2) = \omega$이고 $S_{2,3}(2) = 3$입니다.
:::

:::counterexample[지수를 그대로 두면 서수가 달라진다]
지수는 두고 밑만 바꾸면 $86 = 3^4 + 3 + 2$는 $4^4 + 4 + 2 = 262$가 됩니다. $262$를 밑 $4$에서 읽으면 $4^4 + 4 + 2$이고 지수 $4$가 밑과 같으므로 $T_4(262) = \omega^\omega + \omega + 2$입니다. 이것은 $T_3(86) = \omega^{\omega + 1} + \omega + 2$와 다릅니다. (5)의 등식은 지수까지 바꾸어야 성립합니다.
:::

:::counterexample[$T_b$의 값이 되지 않는 서수]
$T_3$의 표준형에 나오는 계수는 $3$보다 작으므로 $\omega \cdot 3$은 $T_3$의 값이 아닙니다. 밑을 키우면 $T_4(12) = \omega \cdot 3$입니다.
:::

## 확인 질문

:::check[$T_5(30)$과 $S_{5,6}(30)$은?]
$30 = 5^2 + 5$이고 $2 < 5$이므로 $T_5(30) = \omega^2 + \omega$이고 $S_{5,6}(30) = 6^2 + 6 = 42$입니다.
:::

:::check[$S_{b,b}$는 어떤 함수인가?]
항등함수입니다. (3)의 재귀식에 $d = b$를 넣으면 $S_{b,b}(n) = n$이 그 식을 만족하고, 그런 함수는 하나뿐입니다.
:::
