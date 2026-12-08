---
title: 연분수 전개의 수렴
title_en: Convergence of the Continued Fraction Expansion
aliases: [전개는 그 수로 수렴한다, 연분수 전개의 값, 전개 과정의 값과 완전몫, the expansion converges to the number]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 실수 x 의 연분수 전개가 멈추지 않으면 그 항이 이루는 무한 단순 연분수의 값은 x 이다. 수렴분수와 x 의 차는 1/k 보다 작아진다. 또 전개 과정의 n번째 값 ξₙ 은 그 무한 단순 연분수의 n번째 완전몫 rₙ 과 같으므로, 꼬리 공식과 오차 식을 x 와 ξₙ 으로 쓸 수 있다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, archimedean-property, sequence, limit-of-sequence, limit-is-unique, mathematical-induction, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.3절 Infinite Continued Fractions, 5.3.2 소절 Convergence of Infinite Continued Fractions, Theorem 5.3.10 과 그 증명 (pp.106–107), Corollary 5.3.11 (p.107); 5.5절, Theorem 5.5.5 의 (⇐) 증명 (p.113)
    checked: original
    note: "Theorem 5.3.10(p.106)은 실수 x 가 연분수 절차가 낸 (무한일 수도 있는) 단순 연분수 [a0, a1, a2, …] 의 값이라고 진술한다. 증명(pp.106–107)은 열이 유한하면 Lemma 5.3.5 로 끝내고, 무한하면 Lemma 5.3.5 와 Proposition 5.2.5 로 x = ((1/t_n)p_n + p_{n−1})/((1/t_n)q_n + q_{n−1}) 을 쓴 뒤 x − c_n = (−1)^n/(q_n((1/t_n)q_n + q_{n−1})) 을 계산하고 |x − c_n| < 1/(q_n(a_{n+1}q_n + q_{n−1})) = 1/(q_n q_{n+1}) ≤ 1/(n(n+1)) → 0 을 적는다. 이 항목의 (1)은 같은 계산을 더 약한 1/(q_k(ξ_{k+1}q_k + q_{k−1})) < 1/k 로 끝낸다. 출처의 1/t_n 이 이 항목의 ξ_{n+1} 이고, 이 항목의 (2)는 그것이 꼬리 [a_{n+1}; a_{n+2}, …] 의 값과 같다는 것을 진술한다. Corollary 5.3.11(p.107)은 단순 연분수의 값 x 에 대해 |x − p_m/q_m| < 1/(q_m q_{m+1}) 을 진술하며 (3)의 위 끝과 같다. Theorem 5.5.5 의 (⇐) 증명(p.113)은 이차 무리수 α 의 연분수 전개 [a0, a1, …] 에 대해 r_n = [a_n, a_{n+1}, …] 로 두고 α = [a0, …, a_{n−1}, r_n] 이라고 적으며, 이것은 (2)의 ξ_n = r_n 을 쓴 것이다. 같은 증명은 Theorem 5.3.10 의 증명에서 |α − p_{n−1}/q_{n−1}| < 1/(q_n q_{n−1}) 을 다시 불러 쓴다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 渐近分数 소절 첫머리, continued-fraction.md:113; 误差估计 소절, 517–557; 纯循环连分数 소절의 예, 1679–1703"
    checked: original
    note: "113행은 실수의 수렴분수를 그 연분수 표현의 앞부분으로 정하고 수렴분수의 열이 x 로 수렴한다고 적으며, 이 항목의 (1)과 같은 내용이다. 517–528행의 误差 명제는 x 의 k번째 余项 r_{k+1} 로 오차를 적고, 530–557행의 증명은 x = [a_0, …, a_k, r_{k+1}] 에서 시작한다. 이 항목의 (3)이 같은 식을 전개 과정의 값 ξ_{k+1} 로 적은 것이다. OI 는 余项 r_k 를 무한 연분수의 꼬리의 값(35행)과 계산 과정의 값(76–86행) 두 가지로 쓰고 둘이 같다는 것을 76행에서 r_k = [a_k, r_{k+1}] 로 바로 쓴다. 1679–1703행의 예는 √74 의 전개를 계산하고 그 余项 r_1, …, r_5 를 각각 순환 연분수로 적으며, 예 '$\\sqrt{6}$의 수렴분수' 의 전개 계산과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 거듭제곱 $(-1)^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 수열의 수렴과 $\lim_{n \to \infty}$는 [[limit-of-sequence|수열의 극한]]의 것이다. 유한 연분수와 그 값은 [[finite-continued-fraction|유한 연분수]]의 것, $p_k$, $q_k$는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이고, 무한 단순 연분수와 그 값, 수렴분수 $c_k$는 [[infinite-continued-fraction|무한 단순 연분수]]의 것, 꼬리와 완전몫 $r_n$은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것이다. 전개 과정의 값 $\xi_n$, 연분수 전개의 항 $a_n$, 전개가 멈추는 것은 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이다.

아래에서 $x$는 실수이고, $x$의 전개는 멈추지 않는다고 하자. 실수의 연분수 전개의 (5)에 의해 $x$의 연분수 전개 $a_0, a_1, a_2, \dots$는 무한 단순 연분수이다. 이것을 $a$라 하고, $p_k$, $q_k$, $c_k$는 $a$의 것, $r_n$은 $a$의 $n$번째 완전몫이다.

1. (전개의 값) $1$ 이상인 모든 $k$에서 $|x - c_k| < \dfrac{1}{k}$이다. 따라서 수열 $(c_k)_{k \ge 1}$은 $x$로 수렴하고
   $$
   [a_0; a_1, a_2, \dots] = x
   $$
   이다.
2. (전개 과정의 값과 완전몫) $0$ 이상인 모든 $n$에서 $\xi_n = r_n$이다. 곧 $\xi_n$은 $a$의 $n$번째 꼬리 $a_n, a_{n+1}, \dots$의 값이고, 이 꼬리는 $\xi_n$의 연분수 전개이다.
3. (오차) $0$ 이상인 모든 $n$에서
   $$
   x - c_n = \frac{(-1)^n}{q_n(\xi_{n+1} q_n + q_{n-1})}
   $$
   이고
   $$
   \begin{aligned}
   \frac{1}{q_n (q_n + q_{n+1})} &< |x - c_n| \\
   &< \frac{1}{q_n q_{n+1}}
   \end{aligned}
   $$
   이다.
:::

:::english
Arithmetic, order, absolute value and powers $(-1)^n$ of real numbers, convergence of sequences, finite continued fractions, $p_k$ and $q_k$, infinite simple continued fractions with their values and convergents $c_k$, tails and complete quotients $r_n$, and the values $\xi_n$ of the expansion process, the terms $a_n$ and stopping of the expansion are as in the corresponding entries.

Let $x$ be a real number whose expansion does not stop. Then the continued fraction expansion $a_0, a_1, a_2, \dots$ of $x$ is an infinite simple continued fraction; call it $a$, and let $p_k$, $q_k$, $c_k$ be those of $a$ and $r_n$ its $n$th complete quotient.

1. (Value of the expansion) For every $k \ge 1$, $|x - c_k| < 1/k$. Hence $(c_k)_{k \ge 1}$ converges to $x$ and $[a_0; a_1, a_2, \dots] = x$.
2. (Values of the process and complete quotients) For every $n \ge 0$, $\xi_n = r_n$; that is, $\xi_n$ is the value of the $n$th tail $a_n, a_{n+1}, \dots$ of $a$, and this tail is the continued fraction expansion of $\xi_n$.
3. (Error) For every $n \ge 0$,
   $$
   x - c_n = \frac{(-1)^n}{q_n(\xi_{n+1} q_n + q_{n-1})}
   $$
   and $\dfrac{1}{q_n(q_n + q_{n+1})} < |x - c_n| < \dfrac{1}{q_n q_{n+1}}$.
:::

## 직관

전개를 $k + 1$번 되풀이한 뒤의 식 $x = [a_0; \dots, a_k, \xi_{k+1}]$에서 마지막 자리의 $\xi_{k+1}$을 버리고 그 앞까지만 계산한 것이 수렴분수 $c_k$입니다. 버린 $\xi_{k+1}$은 $1$보다 크므로 $x$와 $c_k$의 차는 $\dfrac{1}{q_k^2}$보다 작고, $k \ge 1$에서는 $q_k \ge k$이므로 $\dfrac{1}{k}$보다 작습니다. 그래서 전개가 멈추지 않을 때 그 항이 이루는 무한 단순 연분수의 값은 처음의 $x$입니다.

전개 과정에서 "남은 수" $\xi_n$을 만드는 규칙 "바닥을 떼고 뒤집는다"는 완전몫이 따르는 규칙 $r_{n+1} = \dfrac{1}{r_n - a_n}$과 같습니다. 출발점이 $\xi_0 = x = r_0$로 같으므로 두 열은 처음부터 끝까지 같습니다(2). 그러면 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 꼬리 공식과 오차 식이 $\xi_n$으로 그대로 적힙니다(3). (1)이 먼저 와야 하는 까닭은 출발점 $r_0$이 $a$의 값이고, 그것이 $x$와 같다는 것이 (1)이기 때문입니다.

## 증명

:::idea
$x = [a_0; \dots, a_k, \xi_{k+1}]$(실수의 연분수 전개의 (5))에 [[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 (3)의 (iii)을 쓰면 $x - c_k$가 정확히 적히고, $\xi_{k+1} > 1$과 $q_k \ge k$로 어림한다. (2)는 $n$에 대한 귀납으로, 두 열이 같은 규칙 $\dfrac{1}{s - \lfloor s \rfloor}$을 따른다는 것을 쓴다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (6)의 (ii)"처럼, 수렴분수와 점화식의 번호는 "점화식 (6)"처럼, 행렬식 항등식 항목의 번호는 "행렬식 (3)의 (iii)"처럼, [[infinite-continued-fraction|무한 단순 연분수]]의 번호는 "무한 (1)"처럼, 연분수의 꼬리와 완전몫의 번호는 "꼬리 (3)"처럼, 실수의 연분수 전개의 번호는 "전개 (5)"처럼, 바닥 함수, 절댓값, 거듭제곱의 번호는 "바닥 (1)", "절댓값 (1)", "거듭제곱 (5)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다. $a$의 $p_k$, $q_k$는 점화식 (6)의 것이므로 $m \ge 0$이면 $-1 \le k \le m$에서 유한 단순 연분수 $a_0, \dots, a_m$의 것과 같고, 점화식 (2), (5), (6)에 의해 $k \ge 0$에서 $q_k$는 $1$ 이상인 정수이며 $q_{-1} = 0$이다. 행렬식 (6)에 의해 행렬식 (3), (5)는 모든 $k$에서 쓸 수 있다.

**(1)** $k \ge 0$이라 하자. 전개 (5)를 자연수 $k + 1$에 쓰면 $x = [a_0; a_1, \dots, a_k, \xi_{k+1}]$이고, 전개 (2)의 (ii)에 의해 $\xi_{k+1} > 1 > 0$이다. 행렬식 (3)의 (iii)을 유한 연분수 $a_0, \dots, a_k$와 $t = \xi_{k+1}$에 쓰면
$$
x - c_k = \frac{(-1)^k}{q_k(\xi_{k+1} q_k + q_{k-1})}
$$
이다. $E_k = q_k(\xi_{k+1} q_k + q_{k-1})$로 두자. $q_k \ge 1 > 0$이고 $\xi_{k+1} > 1$이므로 순서 (4)의 (i)에 의해 $\xi_{k+1} q_k > q_k$이고, $q_{k-1} \ge 0$이므로 $\xi_{k+1} q_k + q_{k-1} > q_k$이다. 다시 $q_k > 0$을 곱하면 $E_k > q_k q_k > 0$이다. 거듭제곱 (5)에 의해 $(-1)^k$는 $1$이거나 $-1$이므로 절댓값 (1), (3), (4)에 의해 $|x - c_k| = E_k^{-1}$이고, 순서 (6)의 (ii)에 의해 $|x - c_k| < (q_k q_k)^{-1}$이다.

이제 $k \ge 1$이라 하자. 행렬식 (5)의 (iii)에 의해 $q_k \ge k$이고, $q_k \ge 1$이므로 순서 (11)의 (i)에 의해 $q_k q_k \ge q_k \cdot 1 \ge k > 0$이다. 순서 (6)의 (ii)(등호이면 그대로)에 의해 $(q_k q_k)^{-1} \le k^{-1}$이므로 $|x - c_k| < \dfrac{1}{k}$이다.

$\varepsilon > 0$이라 하자. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $k$에서 $\dfrac{1}{k} < \varepsilon$이고, 그런 $k$에서 $|c_k - x| = |x - c_k| < \dfrac{1}{k} < \varepsilon$이다(절댓값 (3)). [[limit-of-sequence|수열의 극한]]의 정의에 의해 $(c_k)_{k \ge 1}$은 $x$로 수렴한다. 무한 (1)에 의해 이 수열의 극한이 $a$의 값이므로, [[limit-is-unique|극한의 유일성]]에 의해 $[a_0; a_1, a_2, \dots] = x$이다.

**(2)** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 꼬리 항목의 정의에 의해 $r_0$은 $a$의 값이고, (1)에 의해 그것은 $x = \xi_0$이다.

$\xi_n = r_n$이라 하자. 꼬리 (3)에 의해 $r_n$은 정수가 아니고 $\lfloor r_n \rfloor = a_n$이며 $r_{n+1} = \dfrac{1}{r_n - a_n}$이다. 따라서 $\xi_n$은 정수가 아니고, 전개 (1)의 (ii)에 의해
$$
\xi_{n+1} = \frac{1}{\xi_n - a_n} = \frac{1}{r_n - a_n} = r_{n+1}
$$
이다. 따라서 모든 $n \ge 0$에서 $\xi_n = r_n$이다.

완전몫의 정의에 의해 $r_n$은 $a$의 $n$번째 꼬리의 값이다. 전개 (6)을 $k = n$에 쓰면(전개가 멈추지 않으므로 $k$에 대한 조건은 없다) $\xi_n$의 전개는 멈추지 않고 그 $j$번째 항은 $a_{n+j}$이므로, $\xi_n$의 연분수 전개는 $a$의 $n$번째 꼬리와 모든 $j \ge 0$에서 값이 같다.

**(3)** (1)에 의해 $x$는 $a$의 값이고, (2)에 의해 $r_{n+1} = \xi_{n+1}$이다. 꼬리 (5)를 무한 단순 연분수 $a$에 쓰면 $D_n = r_{n+1} q_n + q_{n-1} = \xi_{n+1} q_n + q_{n-1}$로 두어 $x - c_n = \dfrac{(-1)^n}{q_n D_n}$이고, $\dfrac{1}{q_n(q_n + q_{n+1})} < |x - c_n| < \dfrac{1}{q_n q_{n+1}}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{6}$의 수렴분수]
$4 < 6 < 9$이므로 $2 < \sqrt{6} < 3$이고 $a_0 = 2$입니다. $(\sqrt{6} - 2)(\sqrt{6} + 2) = 2$를 쓰면
$$
\begin{aligned}
\xi_1 &= \frac{1}{\sqrt{6} - 2} = \frac{\sqrt{6} + 2}{2}, \\
\xi_2 &= \frac{1}{\xi_1 - 2} = \frac{2}{\sqrt{6} - 2} = \sqrt{6} + 2, \\
\xi_3 &= \frac{1}{\xi_2 - 4} = \frac{1}{\sqrt{6} - 2} = \xi_1
\end{aligned}
$$
이고, $2 < \xi_1 < \tfrac{5}{2}$, $4 < \xi_2 < 5$이므로 $a_1 = 2$, $a_2 = 4$입니다. $\xi_{n+1} = g(\xi_n)$이므로 귀납으로 모든 $n \ge 1$에서 $\xi_{n+2} = \xi_n$이고, 어떤 $\xi_n$도 정수가 아니어서 전개는 멈추지 않고 $2, 2, 4, 2, 4, \dots$입니다. 수렴분수는
$$
\begin{aligned}
p_{-1}, \dots, p_4 &= 1, 2, 5, 22, 49, 218, \\
q_{-1}, \dots, q_4 &= 0, 1, 2, 9, 20, 89
\end{aligned}
$$
에서 $2, \tfrac{5}{2}, \tfrac{22}{9}, \tfrac{49}{20}, \tfrac{218}{89}$이고, (1)에 의해 이 열은 $\sqrt{6} = 2.449489\cdots$로 다가갑니다. (3)을 $n = 3$에 쓰면 $\tfrac{1}{20 \cdot 109} < |\sqrt{6} - \tfrac{49}{20}| < \tfrac{1}{20 \cdot 89}$, 곧 $\tfrac{1}{2180} < |\sqrt{6} - \tfrac{49}{20}| < \tfrac{1}{1780}$이고, 실제 차는 $0.000510\cdots$입니다. $n = 3$이 홀수이므로 $\sqrt{6} - \tfrac{49}{20}$은 음수입니다($\tfrac{49}{20} = 2.45$).
:::

:::counterexample[멈춘 뒤의 $\xi_2$를 오차 식에 넣은 $\tfrac{1}{2}$]
$x = \tfrac{1}{2}$이면 $a_0 = 0$, $\xi_1 = 2$는 정수이므로 전개는 $N = 1$에서 멈추고 $0, 2$입니다. 정의에 의해 멈춘 뒤에도 $\xi_2 = g(2) = 2$로 값은 있습니다. 그러나 이것을 (3)의 식에 $n = 1$로 넣으면, $q_0 = 1$, $q_1 = 2$이므로 오른쪽은 $\dfrac{-1}{2(2 \cdot 2 + 1)} = -\dfrac{1}{10}$이고, 왼쪽은 $x - c_1 = \tfrac{1}{2} - [0; 2] = 0$입니다. (2), (3)은 전개가 멈추지 않는다는 가정 아래의 것이고, 멈춘 뒤의 $\xi_n$은 어떤 꼬리의 값도 아닙니다.
:::

## 확인 질문

:::check[$x$의 전개가 멈추지 않고 $a_1 = 5$이면 $|x - a_0|$는 어느 범위에 있는가?]
$c_0 = a_0$, $q_0 = 1$, $q_1 = a_1 = 5$이므로 (3)을 $n = 0$에 쓰면 $\tfrac{1}{1 \cdot 6} < |x - a_0| < \tfrac{1}{1 \cdot 5}$, 곧 $\tfrac{1}{6} < x - a_0 < \tfrac{1}{5}$입니다. 직접 보아도 $x - a_0 = \dfrac{1}{\xi_1}$이고 $a_1 = 5 < \xi_1 < 6$입니다.
:::

:::check[$x$의 전개가 멈추지 않을 때 수렴분수 $c_n$이 $x$와 같을 수 있는가?]
없습니다. (3)에 의해 $|x - c_n| > \dfrac{1}{q_n(q_n + q_{n+1})} > 0$입니다.
:::
