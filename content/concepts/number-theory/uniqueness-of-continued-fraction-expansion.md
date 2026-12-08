---
title: 무한 단순 연분수 표현의 유일성
title_en: Uniqueness of Infinite Simple Continued Fraction Representations
aliases: [연분수 표현의 유일성, 무리수의 연분수 표현은 하나뿐이다, 이어 붙인 값의 전개, uniqueness of continued fraction expansion]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 무한 단순 연분수의 값의 연분수 전개는 그 연분수 자신이고, 전개 과정의 값은 그 완전몫이다. 따라서 값이 같은 두 무한 단순 연분수는 같고, 모든 무리수는 정확히 하나의 무한 단순 연분수의 값이다. 유한 단순 연분수 뒤에 1 보다 큰 무리수 y 를 붙인 값의 전개는 그 유한 열로 시작하고 그다음 전개 과정의 값이 y 이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, mathematical-induction, square-root-exists, rational-and-irrational-numbers, floor-function, finite-continued-fraction, continued-fraction-convergents, rationals-as-finite-continued-fractions, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Theorem 5.5.5 의 (⇒) 증명 끝 (p.113); 5.8절 Exercises, 5.2 (p.121)
    checked: original
    note: "Theorem 5.5.5 의 (⇒) 증명 끝(p.113)은 무한 단순 연분수의 값에 연분수 절차를 쓰면 그 연분수가 돌아온다고 적고 이것으로 값이 유리수가 아님을 끌어낸다. 이 항목의 (1)이 같은 내용이고, 이 항목은 그것을 완전몫에 대한 귀납으로 증명한다. 연습문제 5.2(p.121)는 0 이 아닌 유리수가 정확히 두 가지로 유한 단순 연분수로 나타남을 보이라고 하며 1/3 = [0, 3] = [0, 2, 1] 을 들고, 확인 질문 '$\\tfrac{2}{7}$를 값으로 갖는 단순 연분수는 몇 개인가?' 의 유한 표현 부분과 같은 종류이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 简单连分数 소절, continued-fraction.md:72; 连分数表示的求法 소절, 88; 纯循环连分数 소절, 1677"
    checked: original
    note: "72행은 모든 무리수가 연분수로 하나뿐인 방식으로 표현된다고 적고, 88행은 연분수 계산 과정이 낳는 열 {a_k} 가 어떤 余项이 정수가 될 때까지 하나로 정해진다고 적는다. 이 항목의 (2)가 72행의 유일성이다. 推论의 증명(1677행)은 무리수의 연분수 표현이 하나뿐이라는 것을 써서 √r 의 두 표현의 항을 비교한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유한 연분수와 그 값, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, 무한 단순 연분수와 그 항, 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것, 꼬리와 완전몫은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것이다. 연분수 전개와 그 항, 전개 과정의 값 $\xi_n$, 전개가 멈추는 것은 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이다.

1. (값에서 열을 되찾기) $a$가 무한 단순 연분수 $a_0, a_1, a_2, \dots$이고 $x = [a_0; a_1, a_2, \dots]$이면, $x$의 전개는 멈추지 않고, $0$ 이상인 모든 $n$에서 $x$의 전개 과정의 $n$번째 값은 $a$의 $n$번째 완전몫이며 $x$의 연분수 전개의 $n$번째 항은 $a_n$이다. 곧 $x$의 연분수 전개는 $a$이다.
2. (유일성) 두 무한 단순 연분수의 값이 같으면 두 연분수는 같다. 곧 $0$ 이상인 모든 $k$에서 $k$번째 항이 같다. 모든 무리수 $x$에 대하여 값이 $x$인 무한 단순 연분수는 정확히 하나 있고, 그것은 $x$의 연분수 전개이다. 유리수를 값으로 갖는 무한 단순 연분수는 없다.
3. (이어 붙인 값의 전개) $l$을 $0$ 이상인 정수, $d_0, d_1, \dots, d_l$을 유한 단순 연분수, $y$를 $y > 1$인 무리수라 하고 $x = [d_0; d_1, \dots, d_l, y]$로 두자(항이 $l + 2$개인 유한 연분수의 값). 그러면 $x$는 무리수이고, $x$의 연분수 전개는 $0 \le k \le l$에서 $k$번째 항이 $d_k$이며, $x$의 전개 과정의 $(l + 1)$번째 값은 $y$이고, $0$ 이상인 모든 $n$에서 $x$의 연분수 전개의 $(l + 1 + n)$번째 항은 $y$의 연분수 전개의 $n$번째 항이다.
:::

:::english
Arithmetic and order of real numbers, rational and irrational numbers, the floor, finite continued fractions and finite simple continued fractions, infinite simple continued fractions with their terms and values, tails and complete quotients, and the continued fraction expansion with its terms, the values $\xi_n$ of the process and stopping are as in the corresponding entries.

1. (Recovering the sequence from its value) If $a$ is an infinite simple continued fraction $a_0, a_1, a_2, \dots$ and $x = [a_0; a_1, a_2, \dots]$, then the expansion of $x$ does not stop, and for every $n \ge 0$ the $n$th value of the expansion process of $x$ is the $n$th complete quotient of $a$ and the $n$th term of the continued fraction expansion of $x$ is $a_n$. That is, the continued fraction expansion of $x$ is $a$.
2. (Uniqueness) Two infinite simple continued fractions with the same value are equal, that is, their $k$th terms agree for every $k \ge 0$. For every irrational number $x$ there is exactly one infinite simple continued fraction with value $x$, namely the continued fraction expansion of $x$. No infinite simple continued fraction has a rational value.
3. (Expansion of a concatenated value) Let $l \ge 0$ be an integer, $d_0, d_1, \dots, d_l$ a finite simple continued fraction and $y > 1$ an irrational number, and put $x = [d_0; d_1, \dots, d_l, y]$ (the value of a finite continued fraction with $l + 2$ terms). Then $x$ is irrational, the $k$th term of the continued fraction expansion of $x$ is $d_k$ for $0 \le k \le l$, the $(l + 1)$th value of the expansion process of $x$ is $y$, and for every $n \ge 0$ the $(l + 1 + n)$th term of the expansion of $x$ is the $n$th term of the expansion of $y$.
:::

## 직관

무한 단순 연분수의 값 $x$가 주어지면 첫 항은 $x$의 바닥으로 정해져 있습니다. [[infinite-continued-fraction|무한 단순 연분수]]의 (2)가 값이 $a_0$과 $a_0 + 1$ 사이에 엄격하게 놓인다고 말하기 때문입니다. 첫 항을 떼고 남은 부분을 뒤집은 수는 다음 꼬리의 값이고, 그 바닥이 다시 다음 항입니다. 그래서 값에서 거꾸로 전개를 하면 원래의 항이 하나씩 그대로 나옵니다(1). 값이 같은 두 무한 단순 연분수는 둘 다 같은 수의 전개이므로 같습니다(2).

유리수에서는 사정이 다릅니다. 끝항이 $1$이 아닌 표현의 마지막 항 $a_n$을 $a_n - 1, 1$로 바꿔도 값이 그대로여서 유한 단순 연분수 표현은 둘입니다. 무한 단순 연분수에서는 꼬리의 값이 늘 정수가 아니어서 "끝항"이 없으므로, 이런 일이 생기지 않습니다.

(3)은 연분수의 일부만 알 때 쓰는 꼴입니다. $x$가 $[d_0; \dots, d_l, y]$ 꼴로 적히고 마지막 자리의 $y$가 $1$보다 큰 무리수이면, $x$의 전개는 $d_0, \dots, d_l$로 시작하고 그 뒤는 $y$의 전개입니다. $y > 1$이 빠지면 성립하지 않습니다(아래 반례).

## 증명

:::idea
(1)은 전개 과정의 값 $\xi_n$과 완전몫 $r_n$이 같다는 것을 $n$에 대한 귀납으로 보인다. 출발점은 $\xi_0 = x = r_0$이고, 두 열이 모두 "바닥을 떼고 뒤집는다"를 따른다는 것은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (3)과 [[continued-fraction-algorithm|실수의 연분수 전개]]의 (1)이다. (2)는 (1)과 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]에서, (3)은 꼬리의 (2)의 이어 붙이기에 (1)을 쓴다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (1)의 (v)"처럼, 연분수의 꼬리와 완전몫의 번호는 "꼬리 (3)"처럼, 실수의 연분수 전개의 번호는 "전개 (1)"처럼, [[expansion-converges-to-number|연분수 전개의 수렴]]의 번호는 "수렴 (1)"처럼, 유리수와 멈추는 전개의 번호는 "멈춤 (1)"처럼, 바닥 함수의 번호는 "바닥 (1)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다.

**(1)** $x$의 전개 과정의 값을 $\xi_n$, $a$의 완전몫을 $r_n$이라 하자. $0$ 이상인 모든 $n$에서 $\xi_n = r_n$임을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 꼬리 항목의 정의에 의해 $r_0 = x = \xi_0$이다. $\xi_n = r_n$이라 하자. 꼬리 (3)에 의해 $r_n$은 정수가 아니고 $\lfloor r_n \rfloor = a_n$이며 $r_{n+1} = \dfrac{1}{r_n - a_n}$이다. 따라서 $\xi_n$은 정수가 아니고 $\lfloor \xi_n \rfloor = a_n$이므로, 전개 (1)의 (ii)에 의해 $\xi_{n+1} = \dfrac{1}{\xi_n - a_n} = r_{n+1}$이다.

따라서 모든 $n \ge 0$에서 $\xi_n = r_n$은 정수가 아니므로 집합 $\{n \ge 0 : \xi_n \in \mathbb{Z}\}$는 공집합이고, 전개는 멈추지 않는다. $x$의 연분수 전개의 $n$번째 항은 $\lfloor \xi_n \rfloor = \lfloor r_n \rfloor = a_n$이다.

**(2)** $a$, $b$가 무한 단순 연분수이고 값이 같다고 하고, 그 값을 $x$라 하자. (1)을 $a$와 $b$에 쓰면 $0$ 이상인 모든 $k$에서 $a_k$와 $b_k$는 둘 다 $x$의 연분수 전개의 $k$번째 항이므로 $a_k = b_k$이다.

$x$가 무리수이면 멈춤 (4)에 의해 $x$의 연분수 전개는 값이 $x$인 무한 단순 연분수이다. 값이 $x$인 무한 단순 연분수가 또 있으면 앞 문단에 의해 그것은 $x$의 연분수 전개와 같다. 마지막 문장은 멈춤 (1)이다.

**(3)** $y$는 무리수이므로 멈춤 (4)에 의해 $y$의 연분수 전개 $b_0, b_1, b_2, \dots$는 값이 $y$인 무한 단순 연분수이다. $y > 1$이고 $1$은 정수이므로 바닥 (1)의 (i)에 의해 $1 \le \lfloor y \rfloor$이고, 전개 (1)의 (i)에 의해 $b_0 = \lfloor y \rfloor$이므로 $b_0$은 자연수이다.

꼬리 (2)를 $d_0, \dots, d_l$과 $b$에 쓰면, $0 \le k \le l$에서 $k$번째 항이 $d_k$이고 $k \ge l + 1$에서 $k$번째 항이 $b_{k-l-1}$인 열 $e$는 무한 단순 연분수이고, 그 값은 $[d_0; \dots, d_l, y] = x$이다. 멈춤 (1)에 의해 $x$는 무리수이다. (1)을 $e$에 쓰면 $x$의 연분수 전개는 $e$이므로 $0 \le k \le l$에서 $k$번째 항은 $d_k$이고, $n \ge 0$에서 $(l + 1 + n)$번째 항은 $b_n$, 곧 $y$의 연분수 전개의 $n$번째 항이다. 또 (1)에 의해 $x$의 전개 과정의 $(l + 1)$번째 값은 $e$의 $(l + 1)$번째 완전몫, 곧 $e$의 $(l + 1)$번째 꼬리의 값이다. 이 꼬리는 $k$에서의 값이 $e_{l+1+k} = b_k$인 함수이므로 $b$와 같고, 그 값은 $y$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$3 - \sqrt{2}$의 연분수 전개]
$\sqrt{2}$는 무리수이고([[square-root-exists|제곱근의 존재]]의 (3)) $1 < \sqrt{2}$입니다. 유한 연분수의 값을 계산하면
$$
\begin{aligned}
[1; 1, \sqrt{2}] &= 1 + \cfrac{1}{1 + \cfrac{1}{\sqrt{2}}} \\
&= 1 + \frac{\sqrt{2}}{\sqrt{2} + 1}
\end{aligned}
$$
이고, $\dfrac{\sqrt{2}}{\sqrt{2} + 1} = \sqrt{2}(\sqrt{2} - 1) = 2 - \sqrt{2}$이므로 $[1; 1, \sqrt{2}] = 3 - \sqrt{2}$입니다. (3)을 $l = 1$, $d_0, d_1 = 1, 1$, $y = \sqrt{2}$에 쓰면 $3 - \sqrt{2}$의 전개는 $1, 1$로 시작하고 $\xi_2 = \sqrt{2}$이며, 그 뒤는 $\sqrt{2}$의 전개입니다. $\sqrt{2}$의 전개는 $\lfloor \sqrt{2} \rfloor = 1$, $\dfrac{1}{\sqrt{2} - 1} = \sqrt{2} + 1$, $\lfloor \sqrt{2} + 1 \rfloor = 2$, $\dfrac{1}{(\sqrt{2} + 1) - 2} = \sqrt{2} + 1$에서 $1, 2, 2, 2, \dots$이므로
$$
3 - \sqrt{2} = [1; 1, 1, 2, 2, 2, \dots]
$$
이고, (2)에 의해 값이 $3 - \sqrt{2} = 1.5857\cdots$인 무한 단순 연분수는 이것 하나뿐입니다.
:::

:::counterexample[$y = \sqrt{2} - 1$로 이어 붙인 $[1; 1, y]$]
(3)은 $y > 1$을 가정합니다. $y = \sqrt{2} - 1 = 0.4142\cdots$이면 $\dfrac{1}{y} = \sqrt{2} + 1$이므로
$$
\begin{aligned}
x = [1; 1, y] &= 1 + \frac{1}{1 + \sqrt{2} + 1} \\
&= 1 + \frac{1}{2 + \sqrt{2}} \\
&= 2 - \frac{\sqrt{2}}{2}
\end{aligned}
$$
이고 $x = 1.2928\cdots$입니다. $x$의 전개는 $a_0 = 1$, $\xi_1 = \dfrac{1}{x - 1} = 2 + \sqrt{2} = 3.414\cdots$에서 $a_1 = 3$이므로 $1, 3, \dots$로 시작합니다. 이어 붙인 열의 둘째 항 $1$과 다릅니다. 마지막 자리에 $0$과 $1$ 사이의 무리수가 오면, 그 역수의 바닥이 앞 항에 더해지기 때문입니다($1 + \tfrac{1}{y} = 3.414\cdots$).
:::

## 확인 질문

:::check[$b$가 무한 단순 연분수이고 그 값 $y$가 $y > 1$이면 $2 + \dfrac{1}{y}$의 연분수 전개는?]
$y$는 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 무리수이고, $2 + \dfrac{1}{y} = [2; y]$입니다. (3)을 $l = 0$, $d_0 = 2$에 쓰면 전개는 $2$로 시작하고 그 뒤는 $y$의 전개이며, (1)에 의해 $y$의 전개는 $b$입니다. 따라서 전개는 $2, b_0, b_1, b_2, \dots$입니다.
:::

:::check[$\tfrac{2}{7}$를 값으로 갖는 단순 연분수는 몇 개인가?]
무한 단순 연분수는 없습니다((2)의 마지막 문장). 유한 단순 연분수 표현은 $[0; 3, 2]$와 $[0; 3, 1, 1]$ 두 개입니다([[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 (4)). 따라서 모두 두 개입니다.
:::
