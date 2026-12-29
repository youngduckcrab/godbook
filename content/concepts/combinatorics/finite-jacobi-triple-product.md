---
title: 야코비 삼중곱의 유한한 꼴
title_en: The Finite Form of the Jacobi Triple Product
aliases: ["유한 야코비 삼중곱", "유한 삼중곱 등식", "맥마흔의 등식", "finite Jacobi triple product identity", "finite triple product", "MacMahon's identity"]
kind: theorem
field: combinatorics
msc: ["05A30", "33D15", "11B65"]
level: undergrad
summary: "두 방향으로 뻗는 유한한 곱을 q-이항계수를 계수로 갖는 합으로 펼치는 등식을 아무 가환환에서 증명한다. q-이항정리로 두 곱을 따로 펼친 뒤 q-반데르몽드 등식으로 계수를 모은다."
requires: [ring, q-shifted-factorial, q-binomial-coefficient, finite-sums-in-a-ring, field, finite-products-in-a-commutative-ring, q-binomial-theorem, q-vandermonde-identity, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.4. q-binomial coefficients, Exercise A.3.4.10, p. 555"
    checked: original
    note: "Exercise A.3.4.10 의 (a)가 (2)와 같은 등식이다. 출처는 정수 계수의 로랑 다항식환(부정원 z) 위의 멱급수환에서, 밑이 q² 이고 인수가 1 + q^{2i−1}z 와 1 + q^{2j−1}z^{−1} 인 꼴로 적고 이것을 MacMahon’s identity 라 부른다. 이 항목의 (2)에서 Q 를 q² 으로, z 를 q^{−1}z 로 바꾼 모양이다. 문제로 낸 것이어서 증명은 적혀 있지 않다. 같은 연습의 (b)는 극한을 취해 삼중곱 등식을 얻으라는 문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$S$는 단위원을 갖는 가환환([[ring|환]]의 뜻)이다. $x, Q \in S$와 $0$ 이상인 정수 $n$에 대한 $(x; Q)_n = (1 - x)(1 - xQ) \cdots (1 - xQ^{n-1})$은 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$는 [[q-binomial-coefficient|q-이항계수]]의 값이다. 합의 기호와 빈 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 가역원과 그 정수 거듭제곱은 [[field|가역원]]과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)의 것이다. $l$, $m$은 $0$ 이상인 정수이다. $n$이 정수이면 $n(n+1)/2$와 $n(n-1)/2$는 $0$ 이상인 정수이다.

1. (두 원소의 꼴) $x, y \in S$이고 $Q = xy$이면 다음이 성립한다.
   $$
   \begin{aligned}
   &(-x; Q)_m\, (-y; Q)_l \\
   &\quad = \sum_{n=0}^{m} x^n Q^{n(n-1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l+n}_{Q} \\
   &\qquad + \sum_{n=1}^{l} y^n Q^{n(n-1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l-n}_{Q}
   \end{aligned}
   $$
2. (가역원의 꼴) $Q \in S$이고 $z$가 $S$의 가역원이면 다음이 성립한다.
   $$
   \begin{aligned}
   &(-zQ; Q)_m\, (-z^{-1}; Q)_l \\
   &\quad = \sum_{n=-l}^{m} z^n Q^{n(n+1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l+n}_{Q}
   \end{aligned}
   $$
3. ($l = m$인 꼴) $Q \in S$이고 $z$가 $S$의 가역원이면 다음이 성립한다.
   $$
   \begin{aligned}
   &(-zQ; Q)_m\, (-z^{-1}; Q)_m \\
   &\quad = \sum_{n=-m}^{m} z^n Q^{n(n+1)/2} \genfrac{[}{]}{0pt}{}{2m}{m+n}_{Q}
   \end{aligned}
   $$
   왼쪽은 $1 \le j \le m$에 걸친 $(1 + zQ^j)(1 + z^{-1}Q^{j-1})$의 곱이다.
:::

:::english
$S$ is a commutative ring with unity (in the sense of the entry on rings). For $x, Q \in S$ and an integer $n \ge 0$, $(x; Q)_n = (1 - x)(1 - xQ) \cdots (1 - xQ^{n-1})$ is as in the entry on the $q$-Pochhammer symbol, and $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ is the value of the $q$-binomial coefficient. Sums and empty sums are as in the entry on finite sums in a ring; units and their integer powers are as in the entries on fields and on finite products in a commutative ring, (8). $l$ and $m$ are integers $\ge 0$. For an integer $n$, $n(n+1)/2$ and $n(n-1)/2$ are integers $\ge 0$.

1. (Two-element form) If $x, y \in S$ and $Q = xy$, then
   $$
   \begin{aligned}
   &(-x; Q)_m\, (-y; Q)_l \\
   &\quad = \sum_{n=0}^{m} x^n Q^{n(n-1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l+n}_{Q} \\
   &\qquad + \sum_{n=1}^{l} y^n Q^{n(n-1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l-n}_{Q}.
   \end{aligned}
   $$
2. (Unit form) If $Q \in S$ and $z$ is a unit of $S$, then
   $$
   \begin{aligned}
   &(-zQ; Q)_m\, (-z^{-1}; Q)_l \\
   &\quad = \sum_{n=-l}^{m} z^n Q^{n(n+1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l+n}_{Q}.
   \end{aligned}
   $$
3. (The case $l = m$) If $Q \in S$ and $z$ is a unit of $S$, then
   $$
   \begin{aligned}
   &(-zQ; Q)_m\, (-z^{-1}; Q)_m \\
   &\quad = \sum_{n=-m}^{m} z^n Q^{n(n+1)/2} \genfrac{[}{]}{0pt}{}{2m}{m+n}_{Q}.
   \end{aligned}
   $$
   The left-hand side is the product of $(1 + zQ^j)(1 + z^{-1}Q^{j-1})$ over $1 \le j \le m$.
:::

## 직관

[[q-binomial-theorem|q-이항정리]]는 $1 + x$, $1 + xQ$, $1 + xQ^2$, …처럼 한 방향으로 뻗는 곱을 펼칩니다. 여기서는 $z$의 거듭제곱을 올리는 인수 $1 + zQ^j$와 내리는 인수 $1 + z^{-1}Q^{j-1}$을 함께 곱합니다. 올리는 인수에서 $b$개, 내리는 인수에서 $a$개를 고르면 $z$의 지수는 $n = b - a$입니다.

지수 $n$을 정해 두면 $(a, b)$로 $(0, n)$, $(1, n + 1)$, $(2, n + 2)$, …가 모두 가능합니다. 이들이 내는 $Q$의 지수에서 공통인 부분 $n(n+1)/2$를 떼면 $ab$가 남고, $Q^{ab}$를 무게로 두 q-이항계수의 곱을 더하는 것은 바로 [[q-vandermonde-identity|q-반데르몽드 등식]]입니다. 그래서 $z^n$의 계수가 q-이항계수 하나로 모입니다.

(1)은 $z$와 $z^{-1}$ 대신 곱이 $Q$인 두 원소 $x$, $y$를 씁니다. $x$와 $y$는 가역이 아니어도 됩니다. $x = zQ$, $y = z^{-1}$로 두면 (2)가 되고, $x$와 $y$에 멱급수환의 원소 $uq^a$, $u^{-1}q^b$를 넣을 수도 있습니다.

## 증명

:::idea
두 곱을 q-이항정리로 따로 펼친 뒤 곱한다. $y^a x^b$에서 $xy = Q$인 쌍을 되도록 많이 묶어 $x$만 남거나 $y$만 남게 하고, 남은 지수 $n = b - a$가 같은 항끼리 모은다.
:::

:::hint
$b = a + n$이면 $\frac{a(a-1)}{2} + \frac{b(b-1)}{2} + a = \frac{n(n-1)}{2} + a(a + n)$이다.
:::

:::hint
$a$를 $0$부터 $l$까지 움직이며 $Q^{a(a+n)} \genfrac{[}{]}{0pt}{}{l}{a}_{Q} \genfrac{[}{]}{0pt}{}{m}{a+n}_{Q}$을 더한 것은 q-반데르몽드 등식의 (3)의 왼쪽이다.
:::

:::proof
이웃한 두 정수의 곱은 $0$ 이상인 짝수이므로 $n(n+1)/2$와 $n(n-1)/2$는 $0$ 이상인 정수이다.

**1의 증명.** $A = \{0, 1, \dots, l\}$, $B = \{0, 1, \dots, m\}$으로 둔다. [[q-binomial-theorem|q-이항정리]]의 (2)에 의해
$$
\begin{aligned}
&(-y; Q)_l = \sum_{a=0}^{l} Q^{a(a-1)/2} \genfrac{[}{]}{0pt}{}{l}{a}_{Q} y^a, \\
&(-x; Q)_m = \sum_{b=0}^{m} Q^{b(b-1)/2} \genfrac{[}{]}{0pt}{}{m}{b}_{Q} x^b
\end{aligned}
$$
이다. $(a, b) \in A \times B$에 대하여
$$
\begin{aligned}
t(a, b) &= Q^{a(a-1)/2 + b(b-1)/2} \\
&\quad \cdot \genfrac{[}{]}{0pt}{}{l}{a}_{Q} \genfrac{[}{]}{0pt}{}{m}{b}_{Q} y^a x^b
\end{aligned}
$$
로 두면, 두 합의 곱은 $\sum_{(a, b) \in A \times B} t(a, b)$이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)과 (10)). $(a, b) \in A \times B$이면 $-l \le b - a \le m$이다. 같은 항목의 (8)에 의해 이 합은, $-l \le n \le m$인 정수 $n$마다 $b - a = n$인 쌍 $(a, b)$에 걸친 $t(a, b)$의 합 $T_n$을 구해 모두 더한 것이다.

$n \ge 0$이라 하자. $b = a + n$이면 $xy = Q$이므로 $y^a x^b = (xy)^a x^n = Q^a x^n$이다. $Q$의 지수는
$$
\begin{aligned}
&\frac{a(a-1)}{2} + \frac{(a+n)(a+n-1)}{2} + a \\
&\quad = \frac{n(n-1)}{2} + a(a + n)
\end{aligned}
$$
이다. 실제로 왼쪽의 두 배는 $a^2 - a + a^2 + 2an + n^2 - a - n + 2a = 2a^2 + 2an + n^2 - n$이다. 따라서
$$
\begin{aligned}
&T_n = x^n Q^{n(n-1)/2} \\
&\quad \cdot \sum_{a} Q^{a(a+n)} \genfrac{[}{]}{0pt}{}{l}{a}_{Q} \genfrac{[}{]}{0pt}{}{m}{a+n}_{Q}
\end{aligned}
$$
이고, 합은 $0 \le a \le l$이고 $0 \le a + n \le m$인 정수 $a$ 전체에 걸친 것이다. [[q-vandermonde-identity|q-반데르몽드 등식]]의 (3)을 그 $m$, $n$, $s$를 각각 $l$, $m$, $n$으로 두고 쓰면 이 합은 $\genfrac{[}{]}{0pt}{}{m+l}{l+n}_{Q}$이다. 그러므로 $T_n = x^n Q^{n(n-1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l+n}_{Q}$이다.

$n < 0$이라 하고 $n' = -n$으로 두자. $1 \le n' \le l$이고 $a = b + n'$이므로 $y^a x^b = Q^b y^{n'}$이다. 위의 계산에서 $a$와 $b$의 역할을 바꾸면
$$
\begin{aligned}
&T_n = y^{n'} Q^{n'(n'-1)/2} \\
&\quad \cdot \sum_{b} Q^{b(b+n')} \genfrac{[}{]}{0pt}{}{m}{b}_{Q} \genfrac{[}{]}{0pt}{}{l}{b+n'}_{Q}
\end{aligned}
$$
이고, 합은 $0 \le b \le m$이고 $0 \le b + n' \le l$인 정수 $b$ 전체에 걸친 것이다. q-반데르몽드 등식의 (3)을 그 $m$, $n$, $s$를 각각 $m$, $l$, $n'$으로 두고 쓰면 이 합은 $\genfrac{[}{]}{0pt}{}{m+l}{m+n'}_{Q}$이다. $(m + l) - (m + n') = l - n'$이므로 [[q-binomial-coefficient|q-이항계수]]의 (3)과 (1)의 (ii)에 의해 이것은 $\genfrac{[}{]}{0pt}{}{m+l}{l-n'}_{Q}$와 같다. $T_n$을 $n \ge 0$인 것과 $n < 0$인 것으로 나누어 더하면 (1)이다.

**2의 증명.** $x = zQ$, $y = z^{-1}$로 두면 $xy = Q$이므로 (1)을 쓸 수 있다. $n \ge 0$이면
$$
\begin{aligned}
x^n Q^{n(n-1)/2} &= z^n Q^{n + n(n-1)/2} \\
&= z^n Q^{n(n+1)/2}
\end{aligned}
$$
이다. $1 \le n \le l$이면 $y^n Q^{n(n-1)/2} = z^{-n} Q^{(-n)(-n+1)/2}$이고, 곱해진 q-이항계수의 아래 번호는 $l - n = l + (-n)$이다. 그러므로 둘째 합은 $-l \le n \le -1$인 정수 $n$에 걸친 $z^n Q^{n(n+1)/2} \genfrac{[}{]}{0pt}{}{m+l}{l+n}_{Q}$의 합이고, 첫째 합과 합치면 (2)이다.

**3의 증명.** (2)에서 $l = m$으로 둔다. $(-zQ; Q)_m$은 $1 \le j \le m$에 걸친 $1 + zQ^j$의 곱이고 $(-z^{-1}; Q)_m$은 $1 + z^{-1}Q^{j-1}$의 곱이므로, 항별 곱(가환환의 유한 곱과 거듭제곱의 (5))에 의해 왼쪽은 진술의 곱이다.
:::

## 예시와 반례

:::example[$l = m = 1$인 경우]
(3)의 왼쪽은 $(1 + zQ)(1 + z^{-1}) = 1 + Q + zQ + z^{-1}$입니다. 오른쪽은 $n = -1, 0, 1$에서 $z^{-1} \genfrac{[}{]}{0pt}{}{2}{0}_{Q} + \genfrac{[}{]}{0pt}{}{2}{1}_{Q} + zQ \genfrac{[}{]}{0pt}{}{2}{2}_{Q}$이고, $\genfrac{[}{]}{0pt}{}{2}{1}_{Q} = 1 + Q$이므로 같습니다. 가운데 항 $1 + Q$는 아무것도 고르지 않은 $1$과 $zQ \cdot z^{-1} = Q$가 모인 것입니다.
:::

:::example[$l = 0$이면 q-이항정리]
$l = 0$이면 내리는 인수가 없고 (1)의 둘째 합은 빈 합입니다. 남는 등식은 $(-x; Q)_m = \sum_{n=0}^{m} x^n Q^{n(n-1)/2} \genfrac{[}{]}{0pt}{}{m}{n}_{Q}$, 곧 q-이항정리의 (2)입니다. 다만 (1)에서는 $Q = xy$인 $y$가 있어야 하므로, $x$가 $Q$를 나누지 않는 경우까지 q-이항정리를 되찾는 것은 아닙니다.
:::

:::example[가역이 아닌 두 원소]
$S = \mathbb{Z}$에서 $x = 2$, $y = 3$이면 $Q = 6$입니다. $m = l = 1$일 때 (1)의 왼쪽은 $(1 + 2)(1 + 3) = 12$이고, 오른쪽은 $\genfrac{[}{]}{0pt}{}{2}{1}_{6} + 2 \genfrac{[}{]}{0pt}{}{2}{2}_{6} + 3 \genfrac{[}{]}{0pt}{}{2}{0}_{6} = 7 + 2 + 3 = 12$입니다. $3$은 $\mathbb{Z}$의 가역원이 아니어서 $y = z^{-1}$로 쓸 수 없으므로 이 등식은 (2)의 꼴로 적을 수 없습니다. (1)을 따로 적은 까닭입니다.
:::

:::counterexample[$xy = Q$가 아닌 경우]
$S = \mathbb{Z}$, $m = l = 1$이고 $x = y = 1$, $Q = 2$라 하겠습니다. $(-x; Q)_1 (-y; Q)_1 = 2 \cdot 2 = 4$이지만 (1)의 오른쪽에 그대로 넣은 값은 $\genfrac{[}{]}{0pt}{}{2}{1}_{2} + 1 + 1 = 3 + 2 = 5$입니다. 두 인수에서 하나씩 고른 항 $xy$를 $Q$로 바꿀 수 없기 때문입니다.
:::

## 확인 질문

:::check[(3)에서 $z = -1$이면 무엇이 되는가?]
$m \ge 1$이면 왼쪽에 $1 + z^{-1}Q^0 = 0$인 인수가 있으므로 $\sum_{n=-m}^{m} (-1)^n Q^{n(n+1)/2} \genfrac{[}{]}{0pt}{}{2m}{m+n}_{Q} = 0$입니다. $m = 0$이면 왼쪽은 빈 곱 $1$이고 오른쪽도 $n = 0$인 항 $1$뿐입니다.
:::

:::check[(3)에 $Q = 1$, $z = 1$을 넣으면 어떤 등식인가?]
왼쪽은 $2^{2m}$이고, $\genfrac{[}{]}{0pt}{}{2m}{m+n}_{1}$은 이항계수 $C(2m, m + n)$이므로 $\sum_{n=-m}^{m} C(2m, m + n) = 2^{2m}$입니다. 원소가 $2m$개인 집합의 부분집합을 크기로 나누어 센 식입니다.
:::
