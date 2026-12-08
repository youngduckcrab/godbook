---
title: 무한 연분수의 예
title_en: Examples of Infinite Continued Fractions
aliases: [황금비의 연분수, 제곱근 2의 연분수, 모든 항이 같은 연분수, 피보나치 수의 비, continued fraction of the golden ratio, continued fraction of square root of 2]
kind: proposition
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 모든 항이 자연수 n 인 무한 단순 연분수의 값은 (n + √(n² + 4))/2 이고 수렴분수는 qₖ₊₁/qₖ 이다. n = 1 이면 값은 황금비 (1 + √5)/2 이고 pₖ = Fₖ₊₂, qₖ = Fₖ₊₁ 이어서 피보나치 수의 비가 황금비로 수렴하며, 이 열의 분모가 모든 무한 단순 연분수 가운데 가장 작다. n = 2 에서 √2 의 연분수 전개 1, 2, 2, … 를 얻는다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, mathematical-induction, square-root-exists, fibonacci-numbers, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, rational-iff-terminating-expansion, uniqueness-of-continued-fraction-expansion]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5장 Continued Fractions 첫머리 (p.93); 5.3절 Infinite Continued Fractions, 5.3.1 소절, Example 5.3.2 (p.102); 5.5절 Quadratic Irrationals 첫머리 (p.111), 5.5.1 소절, Example 5.5.4 (p.112); 5.8절 Exercises, 연습문제 5.3 (p.121)
    checked: original
    note: "Example 5.3.2(p.102)는 (1 + √5)/2 에 연분수 절차를 써서 모든 항이 1 임을 얻고 (1 + √5)/2 = 1 + 1/(1 + 1/(1 + ⋯)) 을 적으며, 이 항목의 (2)의 값과 같다. 5.5절 첫머리(p.111)는 (1 + √5)/2 = [1, 1, 1, …] 를 다시 적고 √2 의 연분수를 [1, 2, 2, 2, 2, 2, …] 로 적으며 (3)과 같다. 연습문제 5.3(p.121)은 무한 연분수 [2, 1, 2, 1] 의 값을 구하라고 하며, (1)의 증명의 '꼬리가 자신과 같으므로 x = n + 1/x' 는 같은 발상이다. 5장 첫머리(p.93)는 (1 + √5)/2 를 golden ratio 라 부르고 무한 연분수 1 + 1/(1 + 1/(1 + ⋯)) 과 같다고 적는다. Example 5.5.4(p.112)는 [1, 2, 1, 2, …] 에서 α = 1 + 1/(2 + 1/α) 로 이차방정식을 얻어 값을 구하며, (1)의 증명과 같은 발상이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 渐近分数 소절의 예 '黄金分割比的渐近分数', continued-fraction.md:115–146; 误差估计 소절, 498"
    checked: original
    note: "115–146행의 예는 [1, 1, 1, …] 의 수렴분수가 F_{k+2}/F_{k+1} 임을 귀납으로 보일 수 있다고 적고, 피보나치 수의 일반항 공식으로 그 극한이 φ = (1 + √5)/2 임을 계산한다. 이 항목의 (2)의 첫 두 문장과 같은 내용이고, 이 항목은 극한을 무한 단순 연분수의 값과 꼬리의 등식 x = 1 + 1/x 로 구한다. 출처의 φ 를 이 항목은 α 로 쓴다. 498행은 q_k = a_k q_{k−1} + q_{k−2} 이므로 분모 q_k 가 피보나치 수열보다 느리지 않게 자란다고 적으며 (2)의 (iii)과 같은 내용이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것, 피보나치 수 $F_k$는 [[fibonacci-numbers|피보나치 수]]의 것이다. $p_k$, $q_k$는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이고, 무한 단순 연분수와 그 값, 수렴분수 $c_k$는 [[infinite-continued-fraction|무한 단순 연분수]]의 것, 연분수 전개는 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이다.

1. (모든 항이 같은 연분수) $n$을 자연수라 하고, $0$ 이상인 모든 $k$에서 $a_k = n$인 무한 단순 연분수를 $a$라 하자.
   - (i) $a$의 값은
     $$
     \begin{aligned}
     &[n; n, n, \dots] \\
     &\quad = \frac{n + \sqrt{n^2 + 4}}{2}
     \end{aligned}
     $$
     이다.
   - (ii) $-1$ 이상인 모든 $k$에서 $p_k = q_{k+1}$이다. 따라서 $0$ 이상인 모든 $k$에서 $c_k = \dfrac{q_{k+1}}{q_k}$이다.
2. (황금비) $\alpha = \dfrac{1 + \sqrt{5}}{2}$를 **황금비**(golden ratio)라 한다. 모든 항이 $1$인 무한 단순 연분수에 대하여 다음이 성립한다.
   - (i) 그 값은 $\alpha$이다. $-1$ 이상인 모든 $k$에서 $p_k = F_{k+2}$, $q_k = F_{k+1}$이고, 따라서 $k$번째 항이 $\dfrac{F_{k+2}}{F_{k+1}}$인 수열 $(c_k)_{k \ge 1}$은 $\alpha$로 수렴한다.
   - (ii) $0$ 이상인 모든 $k$에서
     $$
     \begin{aligned}
     \frac{1}{F_{k+1} F_{k+3}} &< \Bigl|\alpha - \frac{F_{k+2}}{F_{k+1}}\Bigr| \\
     &< \frac{1}{F_{k+1} F_{k+2}}
     \end{aligned}
     $$
     이다.
   - (iii) 아무 무한 단순 연분수의 $q_k$도 $0$ 이상인 모든 $k$에서 $q_k \ge F_{k+1}$이다. 곧 모든 항이 $1$인 열의 $q_k$는 같은 번호의 $q_k$ 가운데 가장 작다.
3. ($\sqrt{2}$의 전개) $[2; 2, 2, \dots] = 1 + \sqrt{2}$이고, $\sqrt{2}$의 연분수 전개는 $1, 2, 2, 2, \dots$($0$번째 항이 $1$이고 $k \ge 1$에서 $k$번째 항이 $2$)이다. 그 수렴분수 $c_0, \dots, c_4$는 $1, \tfrac{3}{2}, \tfrac{7}{5}, \tfrac{17}{12}, \tfrac{41}{29}$이다.
:::

:::english
Arithmetic and order of real numbers, square roots, Fibonacci numbers $F_k$, $p_k$ and $q_k$, infinite simple continued fractions with their values and convergents $c_k$, and the continued fraction expansion are as in the corresponding entries.

1. (Continued fractions with all terms equal) Let $n$ be a natural number and $a$ the infinite simple continued fraction with $a_k = n$ for all $k \ge 0$. (i) Its value is $[n; n, n, \dots] = (n + \sqrt{n^2 + 4})/2$. (ii) $p_k = q_{k+1}$ for all $k \ge -1$; hence $c_k = q_{k+1}/q_k$ for all $k \ge 0$.
2. (The golden ratio) The number $\alpha = (1 + \sqrt{5})/2$ is called the **golden ratio**. For the infinite simple continued fraction all of whose terms are $1$: (i) its value is $\alpha$; $p_k = F_{k+2}$ and $q_k = F_{k+1}$ for all $k \ge -1$, so the sequence $(c_k)_{k \ge 1}$ with $k$th term $F_{k+2}/F_{k+1}$ converges to $\alpha$; (ii) for every $k \ge 0$,
   $$
   \begin{aligned}
   \frac{1}{F_{k+1} F_{k+3}} &< \Bigl|\alpha - \frac{F_{k+2}}{F_{k+1}}\Bigr| \\
   &< \frac{1}{F_{k+1} F_{k+2}};
   \end{aligned}
   $$
   (iii) for every infinite simple continued fraction, $q_k \ge F_{k+1}$ for all $k \ge 0$; that is, the $q_k$ of the sequence of all $1$'s is the smallest among all $q_k$ with the same index.
3. (Expansion of $\sqrt{2}$) $[2; 2, 2, \dots] = 1 + \sqrt{2}$, and the continued fraction expansion of $\sqrt{2}$ is $1, 2, 2, 2, \dots$ ($0$th term $1$ and $k$th term $2$ for $k \ge 1$). Its convergents $c_0, \dots, c_4$ are $1, \tfrac{3}{2}, \tfrac{7}{5}, \tfrac{17}{12}, \tfrac{41}{29}$.
:::

## 직관

모든 항이 같은 연분수는 첫 항을 떼어도 자기 자신이 남습니다. 그래서 값 $x$가 $x = n + \dfrac{1}{x}$을 만족하고, 이차방정식 $x^2 - nx - 1 = 0$의 두 근 가운데 $n$보다 큰 쪽이 값입니다(다른 근은 음수입니다). 분자의 점화식과 분모의 점화식이 같은 항으로 굴러가므로 분자의 열은 분모의 열을 한 칸 당긴 것이고(1의 (ii)), 수렴분수는 이웃한 두 분모의 비입니다.

$n = 1$이면 분모의 점화식 $q_k = q_{k-1} + q_{k-2}$이 피보나치 수의 점화식이므로 수렴분수는 이웃한 피보나치 수의 비이고, 그 극한이 황금비입니다. 다른 연분수에서도 $q_k = a_k q_{k-1} + q_{k-2}$의 $a_k$($k \ge 1$)가 $1$ 이상이므로 분모가 이보다 느리게 자라지 않습니다(2의 (iii)). 오차의 위 끝이 $\dfrac{1}{q_k q_{k+1}}$이므로, 분모가 가장 느리게 자라는 황금비의 수렴분수는 같은 번호에서 오차의 위 끝이 가장 큽니다.

## 증명

:::idea
(1)의 (i)은 첫 번째 꼬리가 열 자신이라는 것에서 $x = n + \dfrac{1}{x}$을 얻고, $x > n$으로 근을 고른다. (ii)와 (2)의 (i)은 두 칸씩 보는 귀납이다. (2)의 (ii)는 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (5)에 $q_k = F_{k+1}$을 넣은 것이고, (3)은 첫 항에서 $1$을 빼고 [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (1)을 쓴다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (6)의 (ii)"처럼, 수렴분수와 점화식의 번호는 "점화식 (6)"처럼, 행렬식 항등식 항목의 번호는 "행렬식 (5)의 (iii)"처럼, [[infinite-continued-fraction|무한 단순 연분수]]의 번호는 "무한 (2)"처럼, 꼬리 항목의 번호는 "꼬리 (3)"처럼, 제곱근의 존재의 번호는 "제곱근 (2)"처럼, 피보나치 수의 번호는 "피보나치 (7)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다. 무한 단순 연분수의 $p_k$, $q_k$는 점화식 (6)의 것이다.

**(1)** (i) $x = [n; n, n, \dots]$로 두자. $a$의 $1$번째 꼬리는 $k$에서의 값이 $a_{1+k} = n = a_k$인 함수이므로 $a$와 같고, 그 값 $r_1$은 $x$이다. 꼬리 (3)을 $0$번째 완전몫 $r_0 = x$에 쓰면
$$
x = n + \frac{1}{x}
$$
이다. 무한 (2)에 의해 $n < x$이고 $n \ge 1$이므로 $x > 0$이다. 양변에 $x$를 곱해 정리하면 $x^2 - nx - 1 = 0$이다.

$s = \sqrt{n^2 + 4}$로 두고 $t_1 = \dfrac{n + s}{2}$, $t_2 = \dfrac{n - s}{2}$로 두자. $s s = n^2 + 4$이므로
$$
t_1 + t_2 = n, \quad t_1 t_2 = \frac{n^2 - s^2}{4} = -1
$$
이고, (K1)–(K9)에 의해 $x^2 - nx - 1 = (x - t_1)(x - t_2)$이다. $0 \le n^2 < n^2 + 4$이므로 제곱근 (2)에 의해 $n = \sqrt{n n} < s$이고, 따라서 $t_2 < 0 < x$이며 $x - t_2 \ne 0$이다. $(x - t_1)(x - t_2) = 0$의 양변에 $(x - t_2)^{-1}$을 곱하면 $x = t_1$이다.

(ii) $k \ge 0$에서 "$p_{k-1} = q_k$이고 $p_k = q_{k+1}$"을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $p_{-1} = 1 = q_0$이고, $p_0 = a_0 = n$, $q_1 = a_1 q_0 + q_{-1} = n$이다. $k$에서 성립하면
$$
\begin{aligned}
p_{k+1} &= n p_k + p_{k-1} \\
&= n q_{k+1} + q_k = q_{k+2}
\end{aligned}
$$
이므로 $k + 1$에서도 성립한다. 따라서 $-1$ 이상인 모든 $k$에서 $p_k = q_{k+1}$이고, $c_k = \dfrac{p_k}{q_k} = \dfrac{q_{k+1}}{q_k}$이다.

**(2)** (i) (1)의 (i)을 $n = 1$에 쓰면 $\sqrt{1 + 4} = \sqrt{5}$이므로 값은 $\alpha$이다. $k \ge 0$에서 "$q_{k-1} = F_k$이고 $q_k = F_{k+1}$"을 귀납으로 보인다. 피보나치 수는 정수이고 (K7)에 의해 실수이다(피보나치 (7)). $k = 0$이면 $q_{-1} = 0 = F_0$, $q_0 = 1 = F_1$이다. $k$에서 성립하면 $q_{k+1} = 1 \cdot q_k + q_{k-1} = F_{k+1} + F_k = F_{k+2}$(피보나치 수의 정의)이므로 $k + 1$에서도 성립한다. 따라서 $k \ge -1$에서 $q_k = F_{k+1}$이고, (1)의 (ii)에 의해 $p_k = q_{k+1} = F_{k+2}$이다. 무한 (1)에 의해 $(c_k)_{k \ge 1}$은 값 $\alpha$로 수렴하고, $c_k = \dfrac{F_{k+2}}{F_{k+1}}$이다.

(ii) 꼬리 (5)를 이 열에 쓰면 $\dfrac{1}{q_k(q_k + q_{k+1})} < |\alpha - c_k| < \dfrac{1}{q_k q_{k+1}}$이다. $q_k = F_{k+1}$, $q_{k+1} = F_{k+2}$이고 피보나치 수의 정의에 의해 $q_k + q_{k+1} = F_{k+1} + F_{k+2} = F_{k+3}$이므로 (ii)의 부등식이 나온다.

(iii) 행렬식 (6)에 의해 행렬식 (5)의 (iii)은 아무 무한 단순 연분수의 모든 $k \ge 0$에서 성립하고, 그것은 $q_k \ge F_{k+1}$이다. (i)에 의해 모든 항이 $1$인 열에서는 등호이다.

**(3)** (1)의 (i)을 $n = 2$에 쓰면 $[2; 2, 2, \dots] = \dfrac{2 + \sqrt{8}}{2}$이다. $2 \cdot 2 = 4$이고 $2 \ge 0$이므로 제곱근 (1)의 유일성에 의해 $\sqrt{4} = 2$이고, 제곱근 (2)에 의해 $\sqrt{8} = \sqrt{4}\sqrt{2} = 2\sqrt{2}$이다. 따라서 $[2; 2, 2, \dots] = 1 + \sqrt{2}$이다. 무한 (4)를 $m = -1$에 쓰면 첫 항만 $2 - 1 = 1$로 바꾼 열 $1, 2, 2, \dots$는 무한 단순 연분수이고 그 값은 $\sqrt{2}$이다. 무한 단순 연분수 표현의 유일성의 (1)에 의해 이 열은 $\sqrt{2}$의 연분수 전개이다.

이 열의 $p_k$, $q_k$는 점화식으로 $p_{-1}, \dots, p_4 = 1, 1, 3, 7, 17, 41$, $q_{-1}, \dots, q_4 = 0, 1, 2, 5, 12, 29$이다($p_1 = 2 \cdot 1 + 1$, $p_2 = 2 \cdot 3 + 1$, $p_3 = 2 \cdot 7 + 3$, $p_4 = 2 \cdot 17 + 7$, $q_1 = 2 \cdot 1 + 0$, $q_2 = 2 \cdot 2 + 1$, $q_3 = 2 \cdot 5 + 2$, $q_4 = 2 \cdot 12 + 5$). 따라서 $c_0, \dots, c_4$는 $1, \tfrac{3}{2}, \tfrac{7}{5}, \tfrac{17}{12}, \tfrac{41}{29}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{2}$의 수렴분수 $\tfrac{41}{29}$의 오차]
(3)의 열에서 $q_4 = 29$이고 $q_5 = 2 \cdot 29 + 12 = 70$입니다. 꼬리 항목의 (5)를 $k = 4$에 쓰면
$$
\frac{1}{29 \cdot 99} < \Bigl|\sqrt{2} - \frac{41}{29}\Bigr| < \frac{1}{29 \cdot 70},
$$
곧 $\tfrac{1}{2871} < |\sqrt{2} - \tfrac{41}{29}| < \tfrac{1}{2030}$입니다. 실제로 $\sqrt{2} = 1.414213\cdots$, $\tfrac{41}{29} = 1.413793\cdots$이고 차는 $0.000420\cdots$입니다. $4$가 짝수이므로 $\tfrac{41}{29}$는 $\sqrt{2}$보다 작습니다. 분모가 $29$인 분수로 $\sqrt{2}$를 소수 셋째 자리까지 맞힌 셈입니다.
:::

:::counterexample[$t = 1 + \dfrac{1}{t}$의 음수인 근]
$\beta = \dfrac{1 - \sqrt{5}}{2} = -0.6180\cdots$도 $\beta = 1 + \dfrac{1}{\beta}$을 만족합니다($\beta^2 - \beta - 1 = 0$). 그러나 $\beta$는 모든 항이 $1$인 연분수의 값이 아닙니다. 그 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 (2)에 의해 $1$과 $2$ 사이에 있기 때문입니다. 등식 $x = n + \dfrac{1}{x}$만으로는 값이 정해지지 않고, $x > n$이라는 것으로 근을 골라야 합니다. 실제로 $\alpha\beta = -1$이고 $\alpha = 1 + \dfrac{1}{\alpha}$, $\beta^2 = \beta + 1$이므로 $-1 + \dfrac{1}{2 + 1/\alpha} = -1 + \dfrac{1}{1 + \alpha} = -1 + \dfrac{1}{\alpha^2} = -1 + \beta^2 = \beta$, 곧 $\beta = [-1; 2, \alpha]$입니다. $\alpha > 1$은 무한 단순 연분수의 값이라 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 무리수이므로, 무한 단순 연분수 표현의 유일성의 (3)과 (1)에 의해 $\beta$의 전개는 $-1, 2, 1, 1, 1, \dots$입니다.
:::

## 확인 질문

:::check[$\sqrt{5}$의 연분수 전개는?]
(1)의 (i)을 $n = 4$에 쓰면 $[4; 4, 4, \dots] = \dfrac{4 + \sqrt{20}}{2} = 2 + \sqrt{5}$입니다($\sqrt{20} = \sqrt{4}\sqrt{5} = 2\sqrt{5}$). 첫 항에서 $2$를 빼면 [[infinite-continued-fraction|무한 단순 연분수]]의 (4)에 의해 $2, 4, 4, 4, \dots$의 값이 $\sqrt{5}$이고, [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (1)에 의해 이것이 $\sqrt{5}$의 연분수 전개입니다.
:::

:::check[(2)에 의해 $\tfrac{13}{8}$과 황금비의 차는 어느 범위에 있는가?]
$\tfrac{13}{8} = \tfrac{F_7}{F_6}$이므로 $k = 5$입니다. $F_6 = 8$, $F_7 = 13$, $F_8 = 21$이므로 $\tfrac{1}{8 \cdot 21} < |\alpha - \tfrac{13}{8}| < \tfrac{1}{8 \cdot 13}$, 곧 $\tfrac{1}{168} < |\alpha - \tfrac{13}{8}| < \tfrac{1}{104}$입니다. 실제 차는 $1.625 - 1.6180\cdots = 0.00697\cdots$입니다.
:::
