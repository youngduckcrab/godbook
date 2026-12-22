---
title: 헨젤 보조정리의 예
title_en: Examples of Hensel's Lemma
aliases: [p진 정수의 제곱근의 예, p진 정수의 n제곱, "examples of Hensel's lemma"]
kind: proposition
field: number-theory
msc: ["11S05", "11D88"]
level: undergrad
summary: 헨젤 보조정리를 구체적인 다항식에 쓴다. 5진 정수에서 −1 의 제곱근, 7진 정수에서 2 의 제곱근, 3진 정수에서 7 의 제곱근의 처음 다섯 자릿수를 구한다. p진 정수가 어떤 n제곱에 충분히 가까우면 스스로 n제곱이라는 것을 증명하고, 3진수체에서 4 는 세제곱이 아니지만 10 은 세제곱임을 보인다.
requires: [prime-number, p-adic-integers, p-adic-numbers, p-adic-expansion, periodic-p-adic-expansion, hensel-lemma-simple-roots, formal-derivative, hensel-lemma]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.2.3절 Square roots in Q_p (p.12)"
    checked: original
    note: "출처는 X² − c 에 헨젤 보조정리를 써서 제곱근을 구하는 방법을 일반적인 c 로 설명한다. (1), (2), (3)은 그 방법을 c = −1, 2, 7 에 쓴 것이다."
  - ref: semmes-p-adic-numbers
    loc: "p.10, 식 (64)–(68)과 그 뒤; p.11, 식 (69) 앞의 두 문단"
    checked: original
    note: "출처는 소수 q 에 대하여 X^q − a 의 도함수의 크기를 q 가 p 와 같을 때와 다를 때로 나누어 적고 헨젤 보조정리를 쓴다. (4)는 지수를 모든 자연수 n 으로 하고 출발점을 w 로 둔 것이다. p.11 은 q 가 p − 1 을 나눌 때 법 p 로 q제곱이면 q제곱이라는 것과, 2진 정수에서 1 과의 차가 8 의 배수이면 제곱이라는 것을 적는다. p.10 의 끝은 q 가 p 와 다르고 p − 1 을 나누지 않으면 X^q − a 가 언제나 근을 갖는다고 적는다. 이것과 p.11 의 앞의 것은 (4)의 (ii)의 경우이고, 뒤의 것은 (4)의 (i)에서 p = n = 2 인 경우이며 예시 '2진 정수에서 −7 의 제곱근'이 그 예이다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises 의 둘째 묶음, 연습문제 7, 8 (p.209)과 10 (p.209–210); 14.2.1절의 Fermat's Last Theorem in Z10 소절 (p.151)"
    checked: original
    note: "연습문제 7 과 10 은 10을 법으로 하는 어림을 한 자리씩 고쳐 10-adic 수의 세제곱근을 얻는다. (5)의 10 의 세제곱근과 종류가 같은 계산이다. p.151 은 그런 9 의 세제곱근의 끝자리들을 적는다. 연습문제 8 은 41 의 10-adic 제곱근 넷의 처음 다섯 자리를 묻는다. (1)–(3)에서 제곱근의 자릿수를 구하는 것과 같은 종류이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 합동은 [[p-adic-integers|p진 정수환]]의 것이고, $\mathbb{Q}_p$와 $|\cdot|_p$는 [[p-adic-numbers|p진수체]]의 것이다. $p$진 정수의 자릿수는 [[p-adic-expansion|p진 전개]]의 것이고 낮은 자리부터 적는다.

1. ($\widehat{\mathbb{Z}}_5$에서 $-1$의 제곱근) $z^2 = -1$이고 $z \equiv 2 \pmod{5}$인 $z \in \widehat{\mathbb{Z}}_5$가 정확히 하나 있다. $z \equiv 2057 \pmod{5^5}$이고 $z$의 처음 다섯 자릿수는 $2, 1, 2, 1, 3$이다. $\mathbb{Q}_5$에서 $x^2 = -1$의 해는 $z$와 $-z$뿐이다.
2. ($\widehat{\mathbb{Z}}_7$에서 $2$의 제곱근) $z^2 = 2$이고 $z \equiv 3 \pmod{7}$인 $z \in \widehat{\mathbb{Z}}_7$이 정확히 하나 있다. $z \equiv 4567 \pmod{7^5}$이고 $z$의 처음 다섯 자릿수는 $3, 1, 2, 6, 1$이다. $\mathbb{Q}_7$에서 $x^2 = 2$의 해는 $z$와 $-z$뿐이다.
3. ($\widehat{\mathbb{Z}}_3$에서 $7$의 제곱근) $z^2 = 7$이고 $z \equiv 1 \pmod{3}$인 $z \in \widehat{\mathbb{Z}}_3$이 정확히 하나 있다. $z \equiv 175 \pmod{3^5}$이고 $z$의 처음 다섯 자릿수는 $1, 1, 1, 0, 2$이다. $\mathbb{Q}_3$에서 $x^2 = 7$의 해는 $z$와 $-z$뿐이다.
4. ($n$제곱에 가까운 수) $n$이 자연수이고 $u, w \in \widehat{\mathbb{Z}}_p$이며 $|w|_p = 1$이고
   $$
   |u - w^n|_p < |n|_p^2
   $$
   이라 하자. 그러면 $z^n = u$이고 $|z - w|_p < |n|_p$인 $z \in \widehat{\mathbb{Z}}_p$가 정확히 하나 있고, $|z - w|_p = |u - w^n|_p / |n|_p$이다. 특히 다음이 성립한다.
   - (i) $|u - 1|_p < |n|_p^2$이면 $u$는 $\widehat{\mathbb{Z}}_p$의 어떤 원소의 $n$제곱이다.
   - (ii) $p \nmid n$이고 $w \in \widehat{\mathbb{Z}}_p$가 $|w|_p = 1$, $u \equiv w^n \pmod{p}$를 만족하면 $u$는 $\widehat{\mathbb{Z}}_p$의 어떤 원소의 $n$제곱이다.
5. ($\mathbb{Q}_3$의 세제곱) $x^3 = 4$인 $x \in \mathbb{Q}_3$은 없다. $z^3 = 10$이고 $|z - 4|_3 = \dfrac{1}{9}$인 $z \in \widehat{\mathbb{Z}}_3$은 정확히 하나 있다.
:::

:::english
Let $p$ be a prime number. The ring of $p$-adic integers $\widehat{\mathbb{Z}}_p$ and its congruences are those of the entry on $p$-adic integers, and $\mathbb{Q}_p$ and $|\cdot|_p$ are those of the entry on $p$-adic numbers. Digits of $p$-adic integers are those of the $p$-adic expansion, written from the lowest place upward.

1. (Square roots of $-1$ in $\widehat{\mathbb{Z}}_5$) There is exactly one $z \in \widehat{\mathbb{Z}}_5$ with $z^2 = -1$ and $z \equiv 2 \pmod{5}$. We have $z \equiv 2057 \pmod{5^5}$, and the first five digits of $z$ are $2, 1, 2, 1, 3$. The only solutions of $x^2 = -1$ in $\mathbb{Q}_5$ are $z$ and $-z$.
2. (Square roots of $2$ in $\widehat{\mathbb{Z}}_7$) There is exactly one $z \in \widehat{\mathbb{Z}}_7$ with $z^2 = 2$ and $z \equiv 3 \pmod{7}$. We have $z \equiv 4567 \pmod{7^5}$, and the first five digits of $z$ are $3, 1, 2, 6, 1$. The only solutions of $x^2 = 2$ in $\mathbb{Q}_7$ are $z$ and $-z$.
3. (Square roots of $7$ in $\widehat{\mathbb{Z}}_3$) There is exactly one $z \in \widehat{\mathbb{Z}}_3$ with $z^2 = 7$ and $z \equiv 1 \pmod{3}$. We have $z \equiv 175 \pmod{3^5}$, and the first five digits of $z$ are $1, 1, 1, 0, 2$. The only solutions of $x^2 = 7$ in $\mathbb{Q}_3$ are $z$ and $-z$.
4. (Numbers close to an $n$th power) Let $n$ be a natural number and let $u, w \in \widehat{\mathbb{Z}}_p$ satisfy $|w|_p = 1$ and
   $$
   |u - w^n|_p < |n|_p^2.
   $$
   Then there is exactly one $z \in \widehat{\mathbb{Z}}_p$ with $z^n = u$ and $|z - w|_p < |n|_p$, and $|z - w|_p = |u - w^n|_p / |n|_p$. In particular the following hold.
   - (i) If $|u - 1|_p < |n|_p^2$, then $u$ is the $n$th power of an element of $\widehat{\mathbb{Z}}_p$.
   - (ii) If $p \nmid n$ and $w \in \widehat{\mathbb{Z}}_p$ satisfies $|w|_p = 1$ and $u \equiv w^n \pmod{p}$, then $u$ is the $n$th power of an element of $\widehat{\mathbb{Z}}_p$.
5. (Cubes in $\mathbb{Q}_3$) There is no $x \in \mathbb{Q}_3$ with $x^3 = 4$. There is exactly one $z \in \widehat{\mathbb{Z}}_3$ with $z^3 = 10$ and $|z - 4|_3 = \dfrac{1}{9}$.
:::

## 직관

앞의 세 예는 같은 순서로 풉니다. 법 $p$에서 제곱근을 하나 찾고, 도함수 $2X$의 값이 $p$로 나누어떨어지지 않는지 봅니다. $p$가 홀수이고 찾은 제곱근이 $p$의 배수가 아니면 언제나 그렇습니다. 그러면 나머지 자릿수는 하나씩 정해지고, 구한 정수의 제곱을 계산하면 몇 자리까지 맞는지도 알 수 있습니다. 실수에는 $-1$의 제곱근이 없고 유리수에는 $2$와 $7$의 제곱근이 없으므로, 여기서 나오는 $p$진 정수는 모두 유리수가 아닙니다. 그래서 유리수에서와 달리 자릿수가 어느 자리부터 되풀이되는 일이 없습니다([[periodic-p-adic-expansion|유리수의 p진 전개]]의 (3)).

(4)는 $p$의 배수가 아닌 $p$진 정수의 $n$제곱에 충분히 가까운 수는 모두 $n$제곱이라는 말입니다. 얼마나 가까워야 하는지는 $n$에 $p$가 몇 번 들어 있는지에 달려 있습니다. $p$가 $n$을 나누지 않으면 법 $p$로 같기만 하면 되고, $p$가 $n$을 나누면 더 높은 자리까지 같다는 것을 가정합니다.

(5)의 두 수가 그 차이를 보여 줍니다. $4$와 $10$은 모두 법 $3$으로 $1$과 같지만 $4$는 세제곱이 아니고 $10$은 세제곱입니다. $10$은 $1$에서 $\dfrac{1}{9}$ 떨어져 있어서 $w = 1$로는 (4)를 쓸 수 없습니다. 법 $9$로 $1$인 세제곱 가운데 $10$에 더 가까운 $4^3 = 64$를 출발점으로 삼으면 됩니다.

## 증명

:::idea
(1), (2), (3)은 단순근 올리기를 이차식에 쓰고, 자릿수는 적어 둔 정수의 제곱을 계산해 확인합니다. (4)는 헨젤 보조정리를 $X^n - u$와 $w$에 씁니다. (5)의 앞부분은 법 $9$의 세제곱을 모두 구하면 됩니다.
:::

:::hint
$w^{n-1}$은 절댓값이 $1$이므로, $X^n - u$의 도함수의 $w$에서의 절댓값은 $|n|_p$입니다.
:::

:::proof
**(1), (2), (3)의 증명.** $(p, d, c, b)$가 차례로 $(5, -1, 2, 2057)$, $(7, 2, 3, 4567)$, $(3, 7, 1, 175)$라 하고 $f = X^2 - d \in \widehat{\mathbb{Z}}_p[X]$라 하자. $f' = 2X$이다. $c^2 - d$는 차례로 $5$, $7$, $-6$이고 모두 $p$의 배수이므로 $[c]_p$와 $-[c]_p$는 법 $p$로 줄인 다항식 $\bar f$의 근이다. $2c$는 차례로 $4$, $6$, $2$이고 $p$의 배수가 아니므로 두 근에서 $\bar f$의 도함수의 값 $[2c]_p$, $-[2c]_p$는 $[0]_p$가 아니다. 곧 둘은 단순근이고, $[2c]_p \ne [0]_p$이므로 서로 다르다. $f$의 차수는 $2$이다. [[hensel-lemma-simple-roots|단순근 올리기]]의 (2)의 (i)에 의해 $z^2 = d$이고 $z \equiv c \pmod{p}$인 $z \in \widehat{\mathbb{Z}}_p$가 정확히 하나 있다. $-z$는 $-[c]_p$로 줄어드는 근이므로, 그 항목의 (3)의 (ii)에 의해 $f$의 $\mathbb{Q}_p$ 안의 근은 $z$와 $-z$뿐이다.

자릿수를 확인한다. 곱셈으로
$$
\begin{aligned}
2057^2 + 1 &= 4231250 = 5^5 \cdot 1354, \\
4567^2 - 2 &= 20857487 = 7^5 \cdot 1241, \\
175^2 - 7 &= 30618 = 3^5 \cdot 126
\end{aligned}
$$
이다. 곧 $f(b) \equiv 0 \pmod{p^5}$이다. 또
$$
\begin{aligned}
2057 &= 2 + 1 \cdot 5 + 2 \cdot 5^2 \\
&\quad + 1 \cdot 5^3 + 3 \cdot 5^4, \\
4567 &= 3 + 1 \cdot 7 + 2 \cdot 7^2 \\
&\quad + 6 \cdot 7^3 + 1 \cdot 7^4, \\
175 &= 1 + 1 \cdot 3 + 1 \cdot 3^2 \\
&\quad + 0 \cdot 3^3 + 2 \cdot 3^4
\end{aligned}
$$
이므로 $b \equiv c \pmod{p}$이다. [[hensel-lemma-simple-roots|단순근 올리기]]의 (2)의 (ii)에 의해 $z \equiv b \pmod{p^5}$이다. 위의 식은 $b$의 $p$진 전개가 적힌 다섯 자릿수와 그 뒤의 $0$으로 이루어진다는 것을 말한다. [[p-adic-expansion|p진 전개]]의 (3)의 (i)에 의해 $z$의 처음 다섯 자릿수는 $b$의 것과 같다.

**(4)의 증명.** $f = X^n - u \in \widehat{\mathbb{Z}}_p[X]$라 하자. $f' = n \cdot X^{n-1}$이므로([[formal-derivative|형식적 도함수]]의 (1), (2)) $f'(w) = nw^{n-1}$이고 $|f'(w)|_p = |n|_p$이다. $f(w) = w^n - u$이므로 가정은 $|f(w)|_p < |f'(w)|_p^2$이다. [[hensel-lemma|헨젤 보조정리]]의 (1)과 (2)의 (i)을 $a = w$에 쓰면 된다. (i)은 $w = 1$인 경우이다. (ii)에서는 $|n|_p = 1$이고([[p-adic-integers|p진 정수환]]의 (2)의 (iv)와 (i)), $u \equiv w^n \pmod{p}$는 $|u - w^n|_p < 1$과 같은 말이다.

**(5)의 증명.** $x \in \mathbb{Q}_3$이 $x^3 = 4$를 만족한다고 하자. $X^3 - 4$는 모닉이므로 [[hensel-lemma-simple-roots|단순근 올리기]]의 (4)에 의해 $x \in \widehat{\mathbb{Z}}_3$이고, 그 항목의 (1)의 (ii)에 의해 $b^3 \equiv 4 \pmod{9}$인 정수 $b$가 있다. $b = 3c + s$, $s \in \{0, 1, -1\}$이라 쓰면
$$
\begin{aligned}
b^3 &= 27c^3 + 27c^2 s + 9cs^2 + s^3 \\
&\equiv s^3 \pmod{9}
\end{aligned}
$$
이므로 $b^3$은 법 $9$로 $0$, $1$, $-1$ 가운데 하나와 합동이다. $4$는 셋 가운데 어느 것과도 합동이 아니므로 모순이다.

$p = 3$, $n = 3$, $u = 10$, $w = 4$라 하자. $u - w^n = 10 - 64 = -54 = -2 \cdot 3^3$이므로 $|u - w^n|_3 = \dfrac{1}{27}$이고, 이것은 $|3|_3^2 = \dfrac{1}{9}$보다 작다. (4)에 의해 $z^3 = 10$이고 $|z - 4|_3 < \dfrac{1}{3}$인 $z \in \widehat{\mathbb{Z}}_3$이 정확히 하나 있고, $|z - 4|_3 = \dfrac{1/27}{1/3} = \dfrac{1}{9}$이다. $|z - 4|_3 = \dfrac{1}{9}$이면 $|z - 4|_3 < \dfrac{1}{3}$이므로 그런 $z$도 하나뿐이다.
:::

## 예시와 반례

:::example[2진 정수에서 −7 의 제곱근]
$p = 2$, $n = 2$, $u = -7$, $w = 1$이면 $|u - 1|_2 = |-8|_2 = \dfrac{1}{8}$이고 이것은 $|2|_2^2 = \dfrac{1}{4}$보다 작습니다. (4)의 (i)에 의해 $z^2 = -7$인 $z \in \widehat{\mathbb{Z}}_2$가 있습니다. $-7$은 음수이므로 실수의 제곱은 아닙니다.
:::

:::example[7진 정수에서 1 의 세제곱근]
$p = 7$, $n = 3$이면 $p \nmid n$입니다. $w = 1$, $2$, $4$의 세제곱 $1$, $8$, $64$가 모두 법 $7$로 $1$이므로, $u = 1$에 (4)를 세 번 쓰면 $1$, $2$, $4$에 각각 법 $7$로 합동인 세제곱근이 하나씩 나옵니다. $w = 1$에서 나오는 것은 $1$ 자신입니다. (4)의 유일성은 $w$ 가까이에서만 하는 말이고, $u$의 $n$제곱근이 $\widehat{\mathbb{Z}}_p$ 전체에 하나뿐이라는 말이 아닙니다.
:::

:::counterexample[3진 정수에서 −1 의 제곱근]
$X^2 + 1$은 $\mathbb{Q}_3$에 근이 없습니다. $0$, $1$, $2$의 제곱을 $3$으로 나눈 나머지는 $0$, $1$, $1$이고 $-1 \equiv 2$가 없습니다. [[hensel-lemma-simple-roots|단순근 올리기]]의 (1)의 (i)과 (4)를 쓰면 됩니다. 같은 다항식이 $\mathbb{Q}_5$에는 두 근을 갖습니다.
:::

:::counterexample[법 3 으로 1 인데 세제곱이 아닌 4]
$p = 3$, $n = 3$이면 $4 \equiv 1^3 \pmod{3}$이지만 (5)에 의해 $4$는 $\mathbb{Q}_3$의 세제곱이 아닙니다. (4)의 (ii)에서 $p \nmid n$이라는 가정을 뺄 수 없습니다. $|4 - 1|_3 = \dfrac{1}{3}$은 $|3|_3^2 = \dfrac{1}{9}$보다 작지 않으므로 (4)의 본문도 $w = 1$에 쓸 수 없습니다.
:::

## 확인 질문

:::check[5진 정수에서 −1 의 다른 제곱근의 처음 세 자릿수는 무엇인가?]
$3, 3, 2$입니다. (1)의 $z$는 법 $125$로 $2 + 1 \cdot 5 + 2 \cdot 25 = 57$이므로 $-z \equiv 125 - 57 = 68 \pmod{125}$이고 $68 = 3 + 3 \cdot 5 + 2 \cdot 25$입니다. $68^2 + 1 = 4625 = 125 \cdot 37$로 확인할 수 있습니다.
:::

:::check[n = 1 이면 (4)는 무엇을 말하는가?]
$|n|_p = 1$이므로 가정은 $|u - w|_p < 1$이고, 결론은 $z = u$가 그 조건을 만족하는 하나뿐인 수라는 것입니다. 새로운 내용이 없습니다. $n \ge 2$일 때 비로소 방정식을 푸는 문장이 됩니다.
:::
