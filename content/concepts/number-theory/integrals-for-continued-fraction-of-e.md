---
title: e 의 연분수에 쓰는 세 적분
title_en: Three Integrals for the Continued Fraction of e
aliases: [에르미트의 적분과 e 의 연분수, 세 적분의 점화식, integrals for the continued fraction of e]
kind: lemma
field: number-theory
msc: ["11A55", "26A42"]
level: undergrad
summary: 다항함수 xⁿ(x − 1)ⁿ 과 거기에 x 나 x − 1 을 한 번 더 곱한 함수에 지수함수를 곱해 0 부터 1 까지 적분하고 n! 로 나눈 세 수를 정한다. 세 수는 부분적분에서 나오는 간단한 점화식을 만족하고, 절댓값이 e/n! 이하여서 0 으로 간다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, power-of-a-real-number, factorial-from-zero, limit-of-sequence, continuously-differentiable, exponential-function, real-power, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: cohn-continued-fraction-of-e
    loc: "2절 PROOF OF THE EXPANSION, 적분의 정의와 Proposition 1 의 증명의 식 (2)–(4) (PDF p.2), 증명 뒤의 한 문장과 Theorem 1 의 증명의 첫 문장 (PDF p.3); 3절 MOTIVATION, n! 로 나누는 까닭을 말하는 문단 (PDF p.6)"
    checked: original
    note: "세 적분 A_n, B_n, C_n 의 정의와 기호, (1)의 세 값, (2)의 세 점화식은 출처의 것이다. 점화식은 (i), (ii), (iii)이 차례로 출처의 (2), (3), (4)이다. 출처는 두 함수의 도함수를 적는 등식을 양쪽 적분해 (2)와 (3)을 얻고, PDF p.3 에서 'The recurrences (2) and (3) can also be proved by integration by parts.' 라고 덧붙인다. 이 항목은 앞의 길을 따르고, 끝점에서 함수가 0 이 되는 까닭과 n = 1 일 때를 적었다. (3)의 자리에 출처가 적은 것은 'Clearly A_n, B_n, and C_n tend to 0' 이라는 문장이다. PDF p.6 은 n! 로 나눈 xⁿ(x − 1)ⁿ 의 n계 도함수의 계수가 정수라는 것이 계승이 나타나는 까닭이라고 적는다. 확인 질문 '피적분함수를 n! 로 나누지 않으면 어떻게 되는가?' 가 같은 물음을 점화식 쪽에서 다룬다."
  - ref: stein-elementary-number-theory
    loc: "5.4절 The Continued Fraction of e, 5.4.3 소절 A Related Sequence of Integrals (pp.109–110)"
    checked: original
    note: "출처의 T_n 은 이 항목의 A_n 과 같은 적분이다. 출처는 T_0 = e − 1, T_1 = e − 3 을 계산하고, 부분적분을 두 번 하여 A_n 만으로 된 점화식 T_n = 2(2n − 1)T_{n−1} + T_{n−2} 를 얻는다. 확인 질문 'A_n 만으로 된 점화식을 만들 수 있는가?' 가 이 식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수 $e = \exp(1)$과 $e^x = \exp(x)$는 [[real-power|양수의 실수 거듭제곱]]의 것, 거듭제곱 $t^n$($t^0 = 1$)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것, 계승 $n!$($0! = 1$)은 [[factorial-from-zero|0부터의 계승]]의 것, 적분은 [[riemann-integral|리만 적분]]의 것이다.

$0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
A_n &= \int_0^1 \frac{x^n (x - 1)^n}{n!}\, e^x\,dx, \\
B_n &= \int_0^1 \frac{x^{n+1} (x - 1)^n}{n!}\, e^x\,dx, \\
C_n &= \int_0^1 \frac{x^n (x - 1)^{n+1}}{n!}\, e^x\,dx
\end{aligned}
$$
로 정한다. 세 적분의 피적분함수는 $\mathbb{R}$ 위의 연속미분가능한 함수이므로 적분이 정해진다. $A_n$, $B_n$, $C_n$은 이 항목과 이 항목을 인용하는 곳에서 쓰는 이름이다. 교대군 $A_n$과는 글자만 같다.

1. (처음 값) $A_0 = e - 1$, $B_0 = 1$, $C_0 = 2 - e$이다.
2. (점화식)
   - (i) $n \ge 1$이면 $A_n = -B_{n-1} - C_{n-1}$이다.
   - (ii) $n \ge 1$이면 $B_n = -2n A_n + C_{n-1}$이다.
   - (iii) $n \ge 0$이면 $C_n = B_n - A_n$이다.
3. (크기) $n \ge 0$이면 $|A_n|$, $|B_n|$, $|C_n|$은 모두 $\dfrac{e}{n!}$ 이하이다. 따라서 $n$번째 항이 $A_n$, $B_n$, $C_n$인 세 수열은 모두 $0$으로 수렴한다.
:::

:::english
Here $e = \exp(1)$, $e^x = \exp(x)$, $t^0 = 1$ and $0! = 1$. For an integer $n \ge 0$ define
$$
\begin{aligned}
A_n &= \int_0^1 \frac{x^n (x - 1)^n}{n!}\, e^x\,dx, \\
B_n &= \int_0^1 \frac{x^{n+1} (x - 1)^n}{n!}\, e^x\,dx, \\
C_n &= \int_0^1 \frac{x^n (x - 1)^{n+1}}{n!}\, e^x\,dx .
\end{aligned}
$$
The integrands are continuously differentiable on $\mathbb{R}$, so the integrals are defined. The names $A_n$, $B_n$, $C_n$ are used only in this entry and in entries citing it; $A_n$ is unrelated to the alternating group.

1. (Initial values) $A_0 = e - 1$, $B_0 = 1$, $C_0 = 2 - e$.
2. (Recurrences)
   - (i) If $n \ge 1$, then $A_n = -B_{n-1} - C_{n-1}$.
   - (ii) If $n \ge 1$, then $B_n = -2n A_n + C_{n-1}$.
   - (iii) If $n \ge 0$, then $C_n = B_n - A_n$.
3. (Size) If $n \ge 0$, then $|A_n|$, $|B_n|$ and $|C_n|$ are all at most $e/n!$. Hence the three sequences with $n$th terms $A_n$, $B_n$, $C_n$ all converge to $0$.
:::

## 직관

$x^n(x - 1)^n$은 $0$과 $1$에서 $n$번씩 겹쳐 $0$이 되는 다항함수입니다. 여기에 $e^x$을 곱해 부분적분을 되풀이하면 끝점의 값만 남습니다. 미분할 때 생기는 계승이 분모의 $n!$을 지우므로 남는 값은 정수에 $e$나 $1$을 곱한 것들이고, 세 적분은 모두 $qe - p$ 꼴($p$, $q$는 정수)이 됩니다. 한편 $[0, 1]$에서 피적분함수는 $n!$로 나눈 만큼 작습니다. 정수 $p$, $q$로 만든 $qe - p$가 작다는 것은 $p/q$가 $e$에 가깝다는 뜻입니다.

세 적분을 함께 다루는 까닭은 점화식에 있습니다. $A_n$만 보면 두 칸 앞까지 거슬러 가는 식이 되지만, 사이에 $B_n$과 $C_n$을 끼워 넣으면 한 단계가 "앞의 것 몇 배에 그 앞의 것을 더하기"라는 모양이 됩니다. 이것은 연분수의 분자와 분모가 만족하는 점화식의 모양이고, 곱하는 수 $1$, $2n$, $1$이 그대로 연분수의 항이 됩니다.

## 증명

:::idea
(iii)은 $x - 1$을 한 번 곱해 펼친 것이다. (i)과 (ii)는 곱 $x^n(x-1)^n e^x$과 $x^n(x-1)^{n+1}e^x$을 미분하고 $0$부터 $1$까지 적분한다. $n \ge 1$이면 두 곱은 양 끝에서 $0$이므로 도함수의 적분은 $0$이다.
:::

:::hint[(i)에서 미분할 함수]
$u(x) = \dfrac{x^n (x - 1)^n}{n!}\,e^x$을 미분하면 세 항이 나온다. 세 항의 적분은 각각 무엇인가?
:::

:::hint[(ii)에서 남는 항]
$n x^{n-1}(x - 1)^{n+1}$은 세 적분의 피적분함수가 아니다. 인수 $x - 1$ 하나를 분배해 아는 두 꼴로 나눠 보라.
:::

:::proof
"연속미분"은 [[continuously-differentiable|연속미분가능한 함수]]를, "거듭제곱"은 [[power-of-a-real-number|실수의 거듭제곱]]을 가리킨다.

**피적분함수.** 연속미분 (4)에 의해 $0$ 이상인 모든 정수 $j$에서 $x$에서의 값이 $x^j$인 함수와 $x - 1$인 함수는 $\mathbb{R}$ 위의 연속미분가능한 함수이고, 연속미분 (5)에 의해 $(x - 1)^j$인 함수도 그렇다. $j \ge 1$이면 두 거듭제곱의 도함수의 값은 $j x^{j-1}$과 $j (x - 1)^{j-1}$이다. [[real-power|양수의 실수 거듭제곱]]의 (5)와 [[exponential-function|지수함수]]의 (3)에 의해 $e^x$은 연속미분가능하고 도함수는 자신이다. 따라서 연속미분 (3)에 의해 이런 함수들의 곱과 상수배는 연속미분가능하고, 연속미분 (1)에 의해 그 함수와 도함수는 $[0, 1]$에서 적분가능하다. 특히 $A_n$, $B_n$, $C_n$이 정해진다.

$w : \mathbb{R} \to \mathbb{R}$가 연속미분가능하면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)을 $[0, 1]$에 쓰면
$$
\int_0^1 w'(x)\,dx = w(1) - w(0) \qquad (*)
$$
이다. 아래에서 적분을 합과 상수배로 나누는 것은 [[linearity-of-the-integral|적분의 선형성]]의 (4)이다.

**(2)의 (iii)의 증명.** 거듭제곱 (1)에 의해 $(x - 1)^{n+1} = (x - 1)^n (x - 1)$이므로
$$
\begin{aligned}
&x^n (x - 1)^{n+1} \\
&\quad = x^{n+1} (x - 1)^n - x^n (x - 1)^n
\end{aligned}
$$
이다. $e^x / n!$을 곱해 적분하면 $C_n = B_n - A_n$이다.

**(1)의 증명.** $n = 0$이면 $x^0 = (x - 1)^0 = 1$이고 $0! = 1$이다. $(*)$를 $w(x) = e^x$에 쓰면 $A_0 = e - 1$이다. $w(x) = (x - 2)e^x$으로 두면 $w'(x) = e^x + (x - 2)e^x = (x - 1)e^x$이므로 $C_0 = w(1) - w(0) = -e + 2$이다. (iii)에 의해 $B_0 = A_0 + C_0 = 1$이다.

**(2)의 (i)의 증명.** $n \ge 1$이라 하고
$$
u(x) = \frac{x^n (x - 1)^n}{n!}\, e^x
$$
로 둔다. [[factorial-from-zero|0부터의 계승]]의 (4)에 의해 $\dfrac{n}{n!} = \dfrac{1}{(n - 1)!}$이므로 곱의 도함수는
$$
\begin{aligned}
u'(x) &= \frac{x^{n-1} (x - 1)^n}{(n - 1)!}\, e^x \\
&\quad + \frac{x^n (x - 1)^{n-1}}{(n - 1)!}\, e^x \\
&\quad + \frac{x^n (x - 1)^n}{n!}\, e^x
\end{aligned}
$$
이다. $n = 1$일 때도 $x^0 = (x - 1)^0 = 1$로 읽으면 맞다. 세 항의 적분은 차례로 $C_{n-1}$, $B_{n-1}$, $A_n$이다. $n \ge 1$이므로 $0^n = 0$이고 $u(0) = u(1) = 0$이다. $(*)$에 의해 $C_{n-1} + B_{n-1} + A_n = 0$이다.

**(2)의 (ii)의 증명.** $n \ge 1$이라 하고
$$
v(x) = \frac{x^n (x - 1)^{n+1}}{n!}\, e^x
$$
으로 둔다. 곱의 도함수는
$$
\begin{aligned}
v'(x) &= \frac{n\, x^{n-1} (x - 1)^{n+1}}{n!}\, e^x \\
&\quad + \frac{(n + 1)\, x^n (x - 1)^n}{n!}\, e^x \\
&\quad + \frac{x^n (x - 1)^{n+1}}{n!}\, e^x
\end{aligned}
$$
이다. 첫 항에서 $(x - 1)^{n+1} = (x - 1)^n \cdot x - (x - 1)^n$이므로
$$
\begin{aligned}
&\frac{n\, x^{n-1} (x - 1)^{n+1}}{n!} \\
&\quad = \frac{n\, x^n (x - 1)^n}{n!} - \frac{x^{n-1} (x - 1)^n}{(n - 1)!}
\end{aligned}
$$
이다. 따라서 $v'$의 적분은 $(nA_n - C_{n-1}) + (n + 1)A_n + C_n$이다. $n \ge 1$이므로 $v(0) = v(1) = 0$이고, $(*)$에 의해
$$
(2n + 1) A_n + C_n - C_{n-1} = 0
$$
이다. (iii)의 $C_n = B_n - A_n$을 넣으면 $2n A_n + B_n - C_{n-1} = 0$이다.

**(3)의 증명.** $0 \le x \le 1$이면 $|x| \le 1$, $|x - 1| \le 1$이므로 거듭제곱 (4)와 (6)의 (ii)에 의해 $x$와 $x - 1$의 거듭제곱의 절댓값은 모두 $1$ 이하이다. 또 지수함수의 (1), (2)에 의해 $0 < e^x \le e$이다. 따라서 $[0, 1]$에서 세 피적분함수의 절댓값은 모두 $e/n!$ 이하이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (5)와 (3), 그리고 상수함수의 적분([[riemann-integral|리만 적분]]의 (5))에 의해 세 적분의 절댓값은 모두 $e/n!$ 이하이다.

$n \ge 1$이면 $n! = (n - 1)! \cdot n \ge n$이고 $e < 3$이므로(양수의 실수 거듭제곱의 (8)) $e/n! < 3/n$이다. $\varepsilon$이 양의 실수이면 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 자연수 $M$이 있어 $M$ 이상인 모든 $n$에서 $1/n < \varepsilon/3$이고, 그런 $n$에서 세 수의 절댓값은 $\varepsilon$보다 작다. 따라서 세 수열은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[n = 1 과 n = 2 에서의 세 수]
(1)의 값에서 시작해 (2)를 (i), (ii), (iii)의 차례로 쓰면 다음을 얻습니다.

| $n$ | $A_n$ | $B_n$ | $C_n$ |
|---|---|---|---|
| $0$ | $e - 1$ | $1$ | $2 - e$ |
| $1$ | $e - 3$ | $8 - 3e$ | $11 - 4e$ |
| $2$ | $7e - 19$ | $87 - 32e$ | $106 - 39e$ |

$n = 1$인 줄은 $A_1 = -1 - (2 - e)$, $B_1 = -2(e - 3) + (2 - e)$, $C_1 = (8 - 3e) - (e - 3)$입니다. 소수로는 $A_2 = 0.0279\cdots$, $B_2 = 0.0149\cdots$, $C_2 = -0.0129\cdots$이고, (3)의 위 끝은 $e/2 = 1.359\cdots$입니다.
:::

:::counterexample[n = 0 에서 끝점의 값]
(i)의 증명은 $u(0) = u(1) = 0$을 썼습니다. $n = 0$이면 $x^0(x - 1)^0 = 1$이라서 $u(x) = e^x$이고 $u(1) - u(0) = e - 1$입니다. 끝점의 값이 지워지지 않으므로 이 계산으로는 $A_0$을 다른 적분과 이을 수 없습니다. 그래서 $n = 0$의 값은 (1)에서 따로 구합니다.
:::

## 확인 질문

:::check[피적분함수를 $n!$로 나누지 않으면 어떻게 되는가?]
$n!$로 나누지 않아도 적분은 작아집니다. $[0, 1]$에서 $|x(x - 1)| \le 1/4$이므로 $n!\,|A_n| \le e/4^n$입니다. 그러나 (i)의 양변에 $n!$을 곱하면 $n!\,A_n = -n\bigl((n-1)!\,B_{n-1} + (n-1)!\,C_{n-1}\bigr)$이 되어 $n$배가 끼어듭니다. $n!$로 나눈 덕분에 (i)과 (iii)에서 곱하는 수가 $1$과 $-1$뿐이고, 이것이 연분수의 점화식과 맞는 모양입니다.
:::

:::check[A_n 만으로 된 점화식을 만들 수 있는가?]
$n \ge 2$이면 만들 수 있습니다. (iii)을 $n - 1$에 써서 $C_{n-1} = B_{n-1} - A_{n-1}$을 (i)에 넣으면 $A_n = -2B_{n-1} + A_{n-1}$입니다. 여기에 (ii)의 $B_{n-1} = -2(n - 1)A_{n-1} + C_{n-2}$를 넣으면 $A_n = (4n - 3)A_{n-1} - 2C_{n-2}$입니다. 또 $A_{n-1} = -B_{n-2} - C_{n-2} = -2C_{n-2} - A_{n-2}$이므로 $-2C_{n-2} = A_{n-1} + A_{n-2}$입니다. 따라서 $A_n = 2(2n - 1)A_{n-1} + A_{n-2}$입니다. $n = 2$에서 확인하면 $6(e - 3) + (e - 1) = 7e - 19$입니다.
:::
