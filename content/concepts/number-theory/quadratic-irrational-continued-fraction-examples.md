---
title: 이차 무리수의 연분수의 예
title_en: Examples of Continued Fractions of Quadratic Irrationals
aliases: [2 + √7 의 연분수, (1 + √7)/2 의 연분수, √7 의 연분수, continued fraction of 2 + √7, continued fraction of square root of 7]
kind: proposition
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 라그랑주의 연분수 정리의 점화식으로 2 + √7 = [4; 1, 1, 1 이 되풀이], (1 + √7)/2 = [1; 1, 4, 1 이 되풀이], √7 = [2; 1, 1, 1, 4 가 1번부터 되풀이] 를 계산한다. 앞의 둘은 순순환이고 √7 은 아니며, 셋 모두 가장 작은 주기는 4 이다. 오일러의 이차식으로 값을 되찾고, 표준꼴을 바꾸면 P_k, Q_k 가 바뀌어도 항은 바뀌지 않음을 본다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, floor-function, continued-fraction-convergents, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, quadratic-irrational, quadratic-irrational-normal-form, periodic-continued-fraction, periodic-implies-quadratic-irrational, lagrange-continued-fraction-theorem]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, Definition 5.5.1 뒤의 문단 (p.111), 5.5.1 소절, Example 5.5.4 (p.112); 5.3절, Example 5.3.2 (p.102); 5.8절 Exercises, 연습문제 5.3, 5.4 (p.121)
    checked: original
    note: "Example 5.5.4(p.112)는 순순환 연분수 [1, 2, 1, 2, …] 의 값 α 를 α = 1 + 1/(2 + 1/α) 에서 2α² − 2α − 1 = 0 으로 풀어 (1 + √3)/2 를 얻는다. 이 항목의 (4)가 같은 방법(한 마디를 떼면 같은 값이 남는 등식)으로 값을 되찾으며, 다루는 수는 다르다. 연습문제 5.3(p.121)은 1, 2, 1 에 윗줄을 그은 주기 연분수 [2, 1, 2, 1] 의 값을 구하라고 하여 (4)와 같은 일을 시키고, 연습문제 5.4(p.121)는 (1 + √13)/2 의 연분수 전개를 구하라고 하여 (2)와 같은 꼴 (1 + √d)/2 의 수를 다룬다. p.111 은 √2 = [1, 2, 2, 2, …] 와 √389 = [19, 1, 2, 1, 1, 1, 1, 2, 1, 38, …] 를 적으며, 두 전개 모두 첫 항이 되풀이에서 빠지고 마디의 끝 항이 첫 항의 2배이다. (3)의 √7 = [2; 1, 1, 1, 4, …] 와 같은 모습이다. Example 5.3.2(p.102)는 (1 + √5)/2 의 전개를 분모를 유리화하며 손으로 계산하며, (1)–(3)의 계산과 같은 방법이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 二次无理数 소절의 예 '二次无理数', continued-fraction.md:1498–1512; 纯循环连分数 소절의 推论과 예 '例子：$\\sqrt{74}$ 的连分数展开', 1641–1705; Pell 方程, Pell 方程 소절, pell-equation.md:236–242, 范数为 ±4 的情形 소절의 예 3, 539–558"
    checked: original
    note: "예 '二次无理数'(1498–1512행)는 (x + y√n)/z 꼴의 이차 무리수를 먼저 표준꼴로 쓰고 점화식으로 aₖ = ⌊rₖ⌋ 를 계산하며, 주기를 찾으려고 (Pₖ, Qₖ) 가 처음 나온 번호를 저장한다고 적는다(1502행). 이 항목의 (1)–(3)이 같은 방법으로 손으로 계산하고, 출처의 풀이는 프로그램 코드로 주어진다. 1643–1674행의 推论은 무리수 √r 의 전개가 [⌊√r⌋, 마디 a₁, …, a_ℓ, 2⌊√r⌋ 에 윗줄] 이고 ⌊√r⌋ + √r 는 순순환이라는 것을 증명하며, (1)의 2 + √7 이 순순환이고 (3)의 √7 은 첫 항만 되풀이에서 빠진다는 것, 확인 질문 '$\\sqrt{7} + 2$와 $\\sqrt{7}$의 연분수 전개는 몇 번째 항부터 같은가?' 와 같은 내용이다. 예 '例子：$\\sqrt{74}$ 的连分数展开'(1679–1705행)는 √74 의 전개를 손으로 계산해 [8, 1, 1, 1, 1, 16 에 윗줄] 을 얻고 완전몫 r₁, …, r₅ 가 모두 순순환임을 적으며, (1)–(3)과 같은 방법이고 (2)의 (1 + √7)/2 가 2 + √7 의 완전몫으로 순순환이라는 것과 같은 모습이다. pell-equation.md 236–242행도 √D 의 전개를 같은 꼴로 적고 ℓ번째 완전몫이 ⌊√D⌋ + √D 라고 적는다. 같은 문서의 예 3(539–558행)은 (P₀, Q₀, D) = (1, 2, 13) 에서 시작한 (P_k, Q_k, a_k) 의 표를 적어, (2)의 (1, 2, 7) 과 같은 꼴의 시작점에서 같은 계산을 한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
이차 무리수, 표준꼴, $(P_0, Q_0, D)$에서 시작한 $P_k$, $Q_k$는 [[quadratic-irrational|이차 무리수]], [[quadratic-irrational-normal-form|이차 무리수의 표준꼴]], [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 것이고, 주기, 가장 작은 주기, 순순환과 윗줄 기호는 [[periodic-continued-fraction|주기 연분수]]의 것이다. 아래에서 각 수의 $a_k$, $r_k$는 그 수의 연분수 전개의 항과 완전몫이다.

1. ($2 + \sqrt{7}$) $(P_0, Q_0, D) = (2, 1, 7)$에서 시작한 $P_k$, $Q_k$와 항은
   $$
   \begin{aligned}
   k = 0&: (2, 1), \ a_0 = 4, \\
   k = 1&: (2, 3), \ a_1 = 1, \\
   k = 2&: (1, 2), \ a_2 = 1, \\
   k = 3&: (1, 3), \ a_3 = 1, \\
   k = 4&: (2, 1)
   \end{aligned}
   $$
   이고 $r_4 = r_0$이다. 따라서 $2 + \sqrt{7} = [\overline{4; 1, 1, 1}]$은 순순환이고 가장 작은 주기는 $4$이다. 같은 열을 $[4; \overline{1, 1, 1, 4}]$로도 쓸 수 있다.
2. ($\tfrac{1 + \sqrt{7}}{2}$) $(P_0, Q_0, D) = (1, 2, 7)$에서 시작한 $P_k$, $Q_k$는 차례로 $(1, 2)$, $(1, 3)$, $(2, 1)$, $(2, 3)$, $(1, 2)$이고, $\dfrac{1 + \sqrt{7}}{2} = [\overline{1; 1, 4, 1}]$은 순순환이며 가장 작은 주기는 $4$이다. 이 수는 $2 + \sqrt{7}$의 둘째 완전몫이다.
3. ($\sqrt{7}$) $(P_0, Q_0, D) = (0, 1, 7)$에서 시작한 $P_k$, $Q_k$는 차례로 $(0, 1)$, $(2, 3)$, $(1, 2)$, $(1, 3)$, $(2, 1)$, $(2, 3)$이고 $r_5 = r_1$이다. 따라서 $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$이고 가장 작은 주기는 $4$이며, $\sqrt{7}$의 연분수 전개는 순순환이 아니다.
4. (이차식으로 되찾기) [[periodic-implies-quadratic-irrational|주기 연분수는 이차 무리수 (오일러)]]의 (1)의 이차식은 $[\overline{4; 1, 1, 1}]$에 대해 $3t^2 - 12t - 9$, $[\overline{1; 1, 4, 1}]$에 대해 $6t^2 - 6t - 9$이다. 앞의 것의 근은 $2 \pm \sqrt{7}$, 뒤의 것의 근은 $\dfrac{1 \pm \sqrt{7}}{2}$이다.
5. (표준꼴을 바꾸기) $\dfrac{1 + \sqrt{7}}{2} = \dfrac{2 + \sqrt{28}}{4}$이고 $(P_0, Q_0, D) = (2, 4, 28)$도 표준꼴의 조건을 만족한다. 여기서 시작한 $P_k$, $Q_k$는 (2)의 것의 $2$배이고, 항 $a_k$는 (2)와 같다.
:::

:::english
Quadratic irrationals, the normal form, the $P_k$, $Q_k$ starting from $(P_0, Q_0, D)$, periods, the least period, pure periodicity and the bar notation are as in the corresponding entries. Below, $a_k$ and $r_k$ are the terms and complete quotients of the continued fraction expansion of each number.

1. ($2 + \sqrt{7}$) The $P_k$, $Q_k$ starting from $(P_0, Q_0, D) = (2, 1, 7)$ and the terms are
   $$
   \begin{aligned}
   k = 0&: (2, 1), \ a_0 = 4, \\
   k = 1&: (2, 3), \ a_1 = 1, \\
   k = 2&: (1, 2), \ a_2 = 1, \\
   k = 3&: (1, 3), \ a_3 = 1, \\
   k = 4&: (2, 1),
   \end{aligned}
   $$
   and $r_4 = r_0$. Hence $2 + \sqrt{7} = [\overline{4; 1, 1, 1}]$ is purely periodic with least period $4$. The same sequence can also be written $[4; \overline{1, 1, 1, 4}]$.
2. ($\tfrac{1 + \sqrt{7}}{2}$) The $P_k$, $Q_k$ starting from $(P_0, Q_0, D) = (1, 2, 7)$ are $(1, 2)$, $(1, 3)$, $(2, 1)$, $(2, 3)$, $(1, 2)$ in turn, and $\dfrac{1 + \sqrt{7}}{2} = [\overline{1; 1, 4, 1}]$ is purely periodic with least period $4$. This number is the second complete quotient of $2 + \sqrt{7}$.
3. ($\sqrt{7}$) The $P_k$, $Q_k$ starting from $(P_0, Q_0, D) = (0, 1, 7)$ are $(0, 1)$, $(2, 3)$, $(1, 2)$, $(1, 3)$, $(2, 1)$, $(2, 3)$ in turn, and $r_5 = r_1$. Hence $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$ with least period $4$, and the continued fraction expansion of $\sqrt{7}$ is not purely periodic.
4. (Recovering the quadratic) The quadratic of (1) in the entry on Euler's theorem is $3t^2 - 12t - 9$ for $[\overline{4; 1, 1, 1}]$ and $6t^2 - 6t - 9$ for $[\overline{1; 1, 4, 1}]$. The roots of the former are $2 \pm \sqrt{7}$, those of the latter $\dfrac{1 \pm \sqrt{7}}{2}$.
5. (Changing the normal form) $\dfrac{1 + \sqrt{7}}{2} = \dfrac{2 + \sqrt{28}}{4}$, and $(P_0, Q_0, D) = (2, 4, 28)$ also satisfies the conditions of the normal form. The $P_k$, $Q_k$ starting from it are twice those of (2), and the terms $a_k$ are the same as in (2).
:::

## 직관

라그랑주의 정리의 점화식은 손으로 돌릴 수 있는 기계입니다. 두 정수 $(P, Q)$를 넣으면 $a = \left\lfloor \dfrac{P + \sqrt{D}}{Q} \right\rfloor$를 내놓고 다음 쌍 $(aQ - P, \tfrac{D - (aQ - P)^2}{Q})$로 넘어갑니다. 쌍이 처음 다시 나오는 순간 전개가 되풀이되기 시작하므로, 무리수의 소수점 아래를 끝없이 계산하는 대신 정수 쌍 몇 개만 적으면 됩니다.

세 수 $2 + \sqrt{7}$, $\dfrac{1 + \sqrt{7}}{2}$, $\sqrt{7}$은 같은 고리 $(2, 1) \to (2, 3) \to (1, 2) \to (1, 3) \to (2, 1)$의 서로 다른 자리에서 출발합니다. 앞의 둘은 고리 위에서 출발해 처음부터 되풀이하고, $\sqrt{7}$은 고리 밖의 $(0, 1)$에서 한 걸음 걸어 고리에 들어서므로 첫 항 $2$만 되풀이에서 빠집니다.

## 증명

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 번호는 "라그랑주 (2)"처럼, [[periodic-continued-fraction|주기 연분수]]의 번호는 "주기 (4)"처럼 짚는다.

**바닥의 계산.** $4 < 7 < 9$이므로 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $2 < \sqrt{7} < 3$이다. 따라서
$$
\begin{gathered}
4 < 2 + \sqrt{7} < 5, \quad 1 < \frac{2 + \sqrt{7}}{3} < 2, \\
1 < \frac{1 + \sqrt{7}}{2} < 2, \quad 1 < \frac{1 + \sqrt{7}}{3} < 2
\end{gathered}
$$
이고, [[floor-function|바닥 함수]]의 정의에 의해 네 수의 바닥은 차례로 $4$, $1$, $1$, $1$이다. 또 $\sqrt{7} = \dfrac{0 + \sqrt{7}}{1}$의 바닥은 $2$이다.

**(1)** $1 \mid 7 - 4$이므로 $(2, 1, 7)$은 $2 + \sqrt{7}$의 표준꼴이다. 라그랑주 (2)에 의해 $a_k = \left\lfloor \dfrac{P_k + \sqrt{7}}{Q_k} \right\rfloor$, $P_{k+1} = a_k Q_k - P_k$, $Q_{k+1} = \dfrac{7 - P_{k+1}^2}{Q_k}$이다. $(P_0, Q_0) = (2, 1)$에서 $a_0 = 4$, $P_1 = 4 - 2 = 2$, $Q_1 = \dfrac{7 - 4}{1} = 3$이다. $a_1 = 1$이므로 $P_2 = 3 - 2 = 1$, $Q_2 = \dfrac{7 - 1}{3} = 2$이다. $a_2 = 1$이므로 $P_3 = 2 - 1 = 1$, $Q_3 = \dfrac{7 - 1}{2} = 3$이다. $a_3 = 1$이므로 $P_4 = 3 - 1 = 2$, $Q_4 = \dfrac{7 - 4}{3} = 1$이다. 라그랑주 (1)에 의해 $r_4 = \dfrac{2 + \sqrt{7}}{1} = r_0$이고, 주기 (4)에 의해 전개는 $0$부터 주기 $4$를 갖는다. 주기 (1)에 의해 이 열은 $[\overline{4; 1, 1, 1}]$이다.

가장 작은 주기 $\ell_1$은 주기 (3)(ii)에 의해 $4$의 약수이므로 $1$, $2$, $4$ 가운데 하나이고, 주기 (3)에 의해 $0$부터 통한다. $\ell_1 = 1$이면 $a_1 = a_0$, $\ell_1 = 2$이면 $a_2 = a_0$이어야 하지만 $a_1 = a_2 = 1 \ne 4 = a_0$이다. 따라서 $\ell_1 = 4$이다. 주기 (2)(ii)에 의해 이 열은 $1$부터도 주기 $4$를 가지므로, 주기 (1)에 의해 $[4; \overline{1, 1, 1, 4}]$로도 쓸 수 있다.

**(2)** $2 \mid 7 - 1$이므로 $(1, 2, 7)$은 $\dfrac{1 + \sqrt{7}}{2}$의 표준꼴이다. (1)과 같은 계산으로 $a_0 = 1$, $(P_1, Q_1) = (1, 3)$, $a_1 = 1$, $(P_2, Q_2) = (2, 1)$, $a_2 = 4$, $(P_3, Q_3) = (2, 3)$, $a_3 = 1$, $(P_4, Q_4) = (1, 2)$이다. 따라서 $r_4 = r_0$이고 전개는 $[\overline{1; 1, 4, 1}]$이다. 가장 작은 주기가 $1$이면 $a_2 = a_1$, $2$이면 $a_2 = a_0$이어야 하지만 $a_2 = 4$이고 $a_0 = a_1 = 1$이므로, (1)과 같은 이유로 가장 작은 주기는 $4$이다. (1)의 계산에서 $2 + \sqrt{7}$의 둘째 완전몫은 $\dfrac{P_2 + \sqrt{7}}{Q_2} = \dfrac{1 + \sqrt{7}}{2}$이다.

**(3)** $1 \mid 7 - 0$이므로 $(0, 1, 7)$은 $\sqrt{7}$의 표준꼴이다. $a_0 = 2$, $(P_1, Q_1) = (2, \tfrac{7 - 4}{1}) = (2, 3)$이고, 이 뒤로는 (1)의 $k = 1, 2, 3, 4$의 계산과 같아서 $(P_2, Q_2) = (1, 2)$, $(P_3, Q_3) = (1, 3)$, $(P_4, Q_4) = (2, 1)$, $(P_5, Q_5) = (2, 3)$이고 $a_1 = a_2 = a_3 = 1$, $a_4 = 4$이다. 따라서 $r_5 = r_1$이고 주기 (4)에 의해 전개는 $1$부터 주기 $4$를 가지므로 $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$이다.

가장 작은 주기 $\ell_1$은 $4$의 약수이고 주기 (3)(i)에 의해 $1$부터 통한다. $\ell_1 = 1$이면 $a_4 = a_3$, $\ell_1 = 2$이면 $a_4 = a_2$이어야 하지만 $a_4 = 4 \ne 1$이다. 따라서 $\ell_1 = 4$이다. 전개가 순순환이면 주기 (3)에 의해 주기 $4$가 $0$부터 통해 $a_4 = a_0$이어야 하지만 $a_4 = 4 \ne 2 = a_0$이다. 따라서 순순환이 아니다.

**(4)** $4, 1, 1, 1$의 수렴분수는 $p_0 = 4$, $p_1 = 5$, $p_2 = 9$, $p_3 = 14$, $q_0 = 1$, $q_1 = 1$, $q_2 = 2$, $q_3 = 3$이므로 오일러 (1)의 이차식은 $3t^2 + (2 - 14)t - 9 = 3t^2 - 12t - 9 = 3(t^2 - 4t - 3)$이고, $t^2 - 4t - 3 = (t - 2)^2 - 7 = (t - 2 - \sqrt{7})(t - 2 + \sqrt{7})$이다. $1, 1, 4, 1$의 수렴분수는 $p_0 = 1$, $p_1 = 2$, $p_2 = 9$, $p_3 = 11$, $q_0 = 1$, $q_1 = 1$, $q_2 = 5$, $q_3 = 6$이므로 이차식은 $6t^2 + (5 - 11)t - 9 = 6t^2 - 6t - 9$이고,
$$
\begin{aligned}
6t^2 - 6t - 9 &= \tfrac{3}{2}\bigl((2t - 1)^2 - 7\bigr) \\
&= 6\Bigl(t - \tfrac{1 + \sqrt{7}}{2}\Bigr) \\
&\quad \cdot \Bigl(t - \tfrac{1 - \sqrt{7}}{2}\Bigr)
\end{aligned}
$$
이다.

**(5)** $\sqrt{28} = \sqrt{4 \cdot 7} = 2\sqrt{7}$([[square-root-exists|제곱근의 존재]]의 (2))이므로 $\dfrac{2 + \sqrt{28}}{4} = \dfrac{2 + 2\sqrt{7}}{4} = \dfrac{1 + \sqrt{7}}{2}$이다. $28$은 제곱수가 아니고($25 < 28 < 36$, 제곱수가 아닌 수의 제곱근은 무리수 (3)) $28 - 4 = 24 = 4 \cdot 6$이므로 $(2, 4, 28)$은 표준꼴의 조건을 만족한다. (2)의 쌍을 $(P_k, Q_k)$라 하면 $\dfrac{2P_k + \sqrt{28}}{2Q_k} = \dfrac{2P_k + 2\sqrt{7}}{2Q_k} = r_k$이고 $2P_k$, $2Q_k$는 유리수이며 $2Q_k \ne 0$이므로, 라그랑주 (1)의 유일성에 의해 $(2, 4, 28)$에서 시작한 쌍은 $(2P_k, 2Q_k)$이다. 항 $a_k$는 수 $\dfrac{1 + \sqrt{7}}{2}$의 연분수 전개의 항이므로 표준꼴을 어떻게 잡든 같다. $\blacksquare$
:::

## 예시와 반례

:::counterexample[$2 + \sqrt{7}$에서 $a_1 = a_2$]
같은 항이 두 번 나왔다고 해서 거기서부터 되풀이가 시작되는 것은 아닙니다. $2 + \sqrt{7}$에서 $a_1 = a_2 = 1$이지만 $r_1 = \dfrac{2 + \sqrt{7}}{3}$과 $r_2 = \dfrac{1 + \sqrt{7}}{2}$은 다릅니다($(P_1, Q_1) = (2, 3) \ne (1, 2) = (P_2, Q_2)$이고 라그랑주 (1)의 쌍은 하나뿐이다). 실제로 $1$부터 주기 $1$을 가지려면 $a_4 = a_3$이어야 하는데 $a_4 = 4$, $a_3 = 1$입니다. 되풀이를 알리는 것은 항이 아니라 완전몫, 곧 쌍 $(P_k, Q_k)$가 다시 나오는 것입니다.
:::

## 확인 질문

:::check[$2 + \sqrt{7}$의 셋째 완전몫 $r_3$에서 $\dfrac{1}{r_3 - a_3}$을 계산하면?]
(1)에서 $r_3 = \dfrac{1 + \sqrt{7}}{3}$이고 $a_3 = 1$이므로 $r_3 - 1 = \dfrac{\sqrt{7} - 2}{3}$이고, $(\sqrt{7} - 2)(\sqrt{7} + 2) = 3$이므로
$$
\frac{1}{r_3 - 1} = \frac{3}{\sqrt{7} - 2} = \sqrt{7} + 2
$$
입니다. 이것이 $r_4 = r_0$이고, 전개가 처음으로 돌아왔다는 뜻입니다.
:::

:::check[$\sqrt{7} + 2$와 $\sqrt{7}$의 연분수 전개는 몇 번째 항부터 같은가?]
(1)과 (3)에서 $2 + \sqrt{7}$의 항은 $4, 1, 1, 1, 4, \dots$, $\sqrt{7}$의 항은 $2, 1, 1, 1, 4, \dots$이고, $k \ge 1$인 모든 항이 같습니다. 두 수의 차가 정수 $2$이므로 $r_1 = \dfrac{1}{x - \lfloor x \rfloor}$이 두 수에서 같은 $\dfrac{2 + \sqrt{7}}{3}$이기 때문입니다. 그래서 주기 (2)(iii)에 의해 두 전개의 주기는 같고, 다른 것은 첫 항과 되풀이가 시작되는 번호뿐입니다.
:::
