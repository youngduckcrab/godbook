---
title: 유한 연분수의 예
title_en: Examples of Finite Continued Fractions
aliases: [유한 연분수의 계산 예, 67/24의 연분수, 수렴분수 표, examples of finite continued fractions]
kind: proposition
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 세 유리수 67/24, −17/5, 7/30 을 유클리드 호제법으로 유한 단순 연분수로 펼치고, 수렴분수의 분자·분모 표, 행렬식 항등식, 수렴분수가 값의 아래위를 오가는 모습, 두 표현, 뒤집기 공식, 첫 항에 정수를 더하기와 역수를 실제 수로 확인한다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, division-theorem, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, convergents-alternate, continued-fraction-reversal, rationals-as-finite-continued-fractions]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.1절 The Definition (pp.94–95); 5.2절 Finite Continued Fractions, 5.2.2 소절 The Sequence of Partial Convergents 첫머리 (p.99), Proposition 5.2.14 의 증명 (p.101); 5.3절, 5.3.1 소절, Example 5.3.1 (p.102); 5.2절, SAGE Example 5.2.3 (p.96), SAGE Example 5.2.9 (p.98), SAGE Example 5.2.11 (p.99); 5.8절 Exercises, 5.1 (p.121); 1.1.2 소절, Algorithm 1.1.12 와 그 뒤 문단 (p.5)
    checked: original
    note: "5.1절(pp.94–95)은 [1, 2] = 3/2, [3, 7, 15, 1, 292] = 103993/33102, [2, 1, 2, 1, 1, 4, 1, 1, 6] = 1264/465 를 예로 들고, 5.3.1 소절의 Example 5.3.1(p.102)은 8/3 = [2, 1, 2] 를 연분수 절차로 계산한다. 5.2.2 소절 첫머리(p.99)는 [2, 1, 2, 1, 1, 4, 1, 1, 6] 의 수렴분수를 모두 적고 짝수 번째와 홀수 번째의 순서를 보이며, 이 항목의 (2)가 67/24 의 수렴분수를 순서대로 늘어놓는 것과 같은 발상이다. 이 항목이 (1), (3), (4)에서 호제법의 나눗셈을 적어 항을 얻는 방식은 Proposition 5.2.14 의 증명(p.101)이 a = b·a0 + r1, b = r1·a1 + r2, … 로 항을 얻는 방식과 같다. SAGE Example 5.2.3(p.96)은 17/23 = [0, 1, 2, 1, 5] 와 6/23 = [0, 3, 1, 5] 를 계산하며 (4)의 7/30 = [0; 4, 3, 2] 와 같은 종류의 계산이다. SAGE Example 5.2.11(p.99)은 [1, 2, 3, 4, 5] 의 pn, qn 을 늘어놓고, SAGE Example 5.2.9(p.98)는 π 의 연분수에서 pn q_{n−1} − qn p_{n−1} 의 값 1, −1, 1, … 을 계산하며, (2)의 p_k, q_k 와 p_k q_{k−1} − p_{k−1} q_k 의 표와 같은 발상이다. 연습문제 5.1(p.121)은 pn/p_{n−1} = [an, …, a0], qn/q_{n−1} = [an, …, a1] 을 보이라고 하며, (2)의 67/14 = [4; 1, 3, 1, 2], 24/5 = [4; 1, 3, 1] 과 (4)의 p_3/p_2, q_3/q_2 가 그 식을 수에 대어 본 것이다. Algorithm 1.1.12 뒤 문단(p.5)은 음수를 양수로 나눌 때에도 나머지를 양수로 만든다고 적으며, 반례 '나머지가 음수인 나눗셈 $-17 = (-3) \\cdot 5 - 2$' 와 같은 발상이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 简单连分数 소절, continued-fraction.md:62–70; 连分数表示的求法 소절, continued-fraction.md:88–96; 性质, 52; 连项式 소절의 反序定理와 倒数定理, 394–432"
    checked: original
    note: "62–70행의 예는 5/3 = [1, 1, 1, 1] = [1, 1, 2] 로 한 유리수의 두 표현을 보이며, 이 항목의 (1)의 둘째 문장과 (3)의 둘째 문장이 같은 종류의 계산이다. 88–96행은 유리수 p/q 의 항을 a_k = ⌊p_k/q_k⌋ 로 구하는 것이 호제법이라고 적는다. 52행과 倒数定理(427–432행)는 x > 1 이면 x⁻¹ = [0, a_0, a_1, …] 이라고 적으며 (4)의 7/30 = [0; 4, 3, 2] 가 이 꼴이다. 反序定理(396–406행)는 p_k/p_{k−1} = [a_k, …, a_0], q_k/q_{k−1} = [a_k, …, a_1] 과 a_0 = 0 인 경우를 적으며, (2)와 (4)의 뒤집은 연분수가 그 식을 수에 대어 본 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 나눗셈의 몫과 나머지는 [[division-theorem|나눗셈 정리]], $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유한 연분수와 그 값은 [[finite-continued-fraction|유한 연분수]]의 것, $p_k$, $q_k$와 수렴분수는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것, 끝항이 $1$이 아닌 표현과 끝항이 $1$인 표현은 [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 것이다.

1. ($\tfrac{67}{24}$의 표현) $\dfrac{67}{24} = [2; 1, 3, 1, 4]$이고 이것이 끝항이 $1$이 아닌 표현이다. 끝항이 $1$인 표현은 $[2; 1, 3, 1, 3, 1]$이다.
2. ($\tfrac{67}{24}$의 수렴분수) $a_0, \dots, a_4 = 2, 1, 3, 1, 4$의 $p_k$, $q_k$는
   $$
   \begin{aligned}
   p_{-1}, \dots, p_4 &= 1, 2, 3, 11, 14, 67, \\
   q_{-1}, \dots, q_4 &= 0, 1, 1, 4, 5, 24
   \end{aligned}
   $$
   이다. $0 \le k \le 4$에서 $p_k q_{k-1} - p_{k-1} q_k$는 차례로 $-1, 1, -1, 1, -1$이고, 수렴분수는
   $$
   2 < \frac{11}{4} < \frac{67}{24} < \frac{14}{5} < 3
   $$
   의 순서로 놓인다. 또 $\dfrac{67}{14} = [4; 1, 3, 1, 2]$이고 $\dfrac{24}{5} = [4; 1, 3, 1] = [4; 1, 4]$이다.
3. ($-\tfrac{17}{5}$) $-\dfrac{17}{5} = [-4; 1, 1, 2] = [-4; 1, 1, 1, 1]$이고 앞의 것이 끝항이 $1$이 아닌 표현이다. $\left\lfloor -\dfrac{17}{5} \right\rfloor = -4$이고, $p_{-1}, \dots, p_3 = 1, -4, -3, -7, -17$, $q_{-1}, \dots, q_3 = 0, 1, 1, 2, 5$이다. 또 $\dfrac{3}{5} = -\dfrac{17}{5} + 4 = [0; 1, 1, 2]$이다.
4. ($\tfrac{7}{30}$과 그 역수) $\dfrac{30}{7} = [4; 3, 2]$이고 $\dfrac{7}{30} = [0; 4, 3, 2]$이다. $[0; 4, 3, 2]$의 $p_k$, $q_k$는 $p_{-1}, \dots, p_3 = 1, 0, 1, 3, 7$, $q_{-1}, \dots, q_3 = 0, 1, 4, 13, 30$이고, $\dfrac{p_3}{p_2} = \dfrac{7}{3} = [2; 3]$, $\dfrac{q_3}{q_2} = \dfrac{30}{13} = [2; 3, 4]$이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers, quotient and remainder are as in the division theorem, and $\lfloor x \rfloor$ is as in the entry on the floor function. Finite continued fractions and their values are as in the entry on finite continued fractions, $p_k$, $q_k$ and convergents are as in the entry on convergents, and representations whose last term is or is not $1$ are as in the entry on rational numbers as finite simple continued fractions.

1. (Representations of $67/24$) $67/24 = [2; 1, 3, 1, 4]$, and this is the representation whose last term is not $1$. The representation whose last term is $1$ is $[2; 1, 3, 1, 3, 1]$.
2. (Convergents of $67/24$) For $a_0, \dots, a_4 = 2, 1, 3, 1, 4$ we have $p_{-1}, \dots, p_4 = 1, 2, 3, 11, 14, 67$ and $q_{-1}, \dots, q_4 = 0, 1, 1, 4, 5, 24$. For $0 \le k \le 4$, $p_k q_{k-1} - p_{k-1} q_k$ is $-1, 1, -1, 1, -1$ in turn, and the convergents lie in the order $2 < 11/4 < 67/24 < 14/5 < 3$. Moreover $67/14 = [4; 1, 3, 1, 2]$ and $24/5 = [4; 1, 3, 1] = [4; 1, 4]$.
3. ($-17/5$) $-17/5 = [-4; 1, 1, 2] = [-4; 1, 1, 1, 1]$, and the first is the representation whose last term is not $1$. $\lfloor -17/5 \rfloor = -4$, $p_{-1}, \dots, p_3 = 1, -4, -3, -7, -17$ and $q_{-1}, \dots, q_3 = 0, 1, 1, 2, 5$. Moreover $3/5 = -17/5 + 4 = [0; 1, 1, 2]$.
4. ($7/30$ and its reciprocal) $30/7 = [4; 3, 2]$ and $7/30 = [0; 4, 3, 2]$. For $[0; 4, 3, 2]$ we have $p_{-1}, \dots, p_3 = 1, 0, 1, 3, 7$ and $q_{-1}, \dots, q_3 = 0, 1, 4, 13, 30$, and $p_3/p_2 = 7/3 = [2; 3]$, $q_3/q_2 = 30/13 = [2; 3, 4]$.
:::

## 직관

앞의 항목들의 진술을 실제 수에 대어 보는 항목입니다. 연분수의 항은 호제법의 몫이고(분모가 계속 줄어드는 나눗셈), 수렴분수의 분자·분모는 점화식으로 앞에서부터 한 줄씩 채우는 표가 됩니다. 표가 맞는지는 행렬식 항등식으로 바로 검산할 수 있습니다. 이웃한 두 열의 $p_k q_{k-1} - p_{k-1} q_k$가 $\pm 1$이 번갈아 나오지 않으면 어딘가 계산이 틀린 것입니다.

$-\tfrac{17}{5}$처럼 음수이면 첫 항은 바닥 $-4$이고 $-3$이 아닙니다. 나머지가 $0$ 이상이 되도록 나누기 때문입니다. $\tfrac{7}{30}$처럼 $1$보다 작은 양수이면 첫 항이 $0$이고, 나머지 항은 역수 $\tfrac{30}{7}$의 항과 같습니다.

## 증명

:::idea
나눗셈을 적어 [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 (2)로 항을 얻고, 점화식으로 표를 채운 뒤, 나머지 주장은 앞 항목들의 진술 번호에 수를 넣어 얻는다.
:::

:::proof
유한 연분수의 번호는 "연분수 (2)"처럼, [[continued-fraction-convergents|수렴분수와 점화식]]의 번호는 "점화식 (3)"처럼, [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 번호는 "행렬식 (1)"처럼, [[convergents-alternate|수렴분수의 교대]]의 번호는 "교대 (2)"처럼, [[continued-fraction-reversal|연분수의 뒤집기 공식]]의 번호는 "뒤집기 (3)"처럼, [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 번호는 "유리수 (2)"처럼 짚는다. 정수의 계산은 [[prime-number|소수]], [[well-ordering-principle|정렬 원리]], [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다.

**(1)** 나눗셈
$$
\begin{aligned}
67 &= 2 \cdot 24 + 19, & 24 &= 1 \cdot 19 + 5, \\
19 &= 3 \cdot 5 + 4, & 5 &= 1 \cdot 4 + 1, \\
4 &= 4 \cdot 1 + 0
\end{aligned}
$$
에서 나머지는 각각 나누는 수보다 작은 $0$ 이상인 정수이므로 [[division-theorem|나눗셈 정리]]의 몫과 나머지이다. 유리수 (2)를 $\tfrac{4}{1}$, $\tfrac{5}{4}$, $\tfrac{19}{5}$, $\tfrac{24}{19}$, $\tfrac{67}{24}$에 차례로 쓰면 $\tfrac{4}{1} = [4;]$, $\tfrac{5}{4} = [1; 4]$, $\tfrac{19}{5} = [3; 1, 4]$, $\tfrac{24}{19} = [1; 3, 1, 4]$, $\tfrac{67}{24} = [2; 1, 3, 1, 4]$이고 모두 끝항이 $1$이 아닌 표현이다. 유리수 (4)의 (i)에 의해 끝항이 $1$인 표현은 $[2; 1, 3, 1, 3, 1]$이다.

**(2)** 점화식의 정의에서
$$
\begin{aligned}
p_1 &= 1 \cdot 2 + 1 = 3, \\
p_2 &= 3 \cdot 3 + 2 = 11, \\
p_3 &= 1 \cdot 11 + 3 = 14, \\
p_4 &= 4 \cdot 14 + 11 = 67, \\
q_1 &= 1 \cdot 1 + 0 = 1, \\
q_2 &= 3 \cdot 1 + 1 = 4, \\
q_3 &= 1 \cdot 4 + 1 = 5, \\
q_4 &= 4 \cdot 5 + 4 = 24
\end{aligned}
$$
이다. $p_k q_{k-1} - p_{k-1} q_k$는 $k = 0, 1, 2, 3, 4$에서
$$
\begin{aligned}
&2 \cdot 0 - 1 \cdot 1 = -1, \\
&3 \cdot 1 - 2 \cdot 1 = 1, \\
&11 \cdot 1 - 3 \cdot 4 = -1, \\
&14 \cdot 4 - 11 \cdot 5 = 1, \\
&67 \cdot 5 - 14 \cdot 24 = -1
\end{aligned}
$$
이고, 행렬식 (1)의 $(-1)^{k+1}$과 같다. 수렴분수는 점화식 (3)에 의해 $c_0, \dots, c_4 = 2, 3, \tfrac{11}{4}, \tfrac{14}{5}, \tfrac{67}{24}$이다. 교대 (2)의 (ii)에 의해 $c_0 < c_2 < c_4$이고 $c_3 < c_1$이며, 교대 (2)의 (iii)을 짝수 $4$와 홀수 $3$에 쓰면 $c_4 < c_3$이다. 이것으로 위의 순서가 나온다.

뒤집기 (3)의 (i)을 $k = 4$에 쓰면($a_0 = 2 > 0$) $\dfrac{p_4}{p_3} = \dfrac{67}{14} = [4; 1, 3, 1, 2]$이고, 뒤집기 (3)의 (ii)에 의해 $\dfrac{q_4}{q_3} = \dfrac{24}{5} = [4; 1, 3, 1]$이다. 연분수 (3)의 (iii)에 의해 $[4; 1, 3, 1] = [4; 1, 4]$이다.

**(3)** $-17 = (-4) \cdot 5 + 3$, $5 = 1 \cdot 3 + 2$, $3 = 1 \cdot 2 + 1$, $2 = 2 \cdot 1 + 0$에서 (1)과 같이 유리수 (2)를 쓰면 $-\tfrac{17}{5} = [-4; 1, 1, 2]$이고 끝항이 $1$이 아닌 표현이다. 유리수 (4)의 (i)에 의해 다른 표현은 $[-4; 1, 1, 1, 1]$이다. 유리수 (3)의 마지막 문장에 의해 $\left\lfloor -\tfrac{17}{5} \right\rfloor = -4$이다. 점화식의 정의에서 $p_1 = 1 \cdot (-4) + 1 = -3$, $p_2 = 1 \cdot (-3) + (-4) = -7$, $p_3 = 2 \cdot (-7) + (-3) = -17$이고 $q_1 = 1$, $q_2 = 1 \cdot 1 + 1 = 2$, $q_3 = 2 \cdot 2 + 1 = 5$이다. 연분수 (4)를 $c = 4$에 쓰면 $[0; 1, 1, 2] = -\tfrac{17}{5} + 4 = \tfrac{3}{5}$이다.

**(4)** $30 = 4 \cdot 7 + 2$, $7 = 3 \cdot 2 + 1$, $2 = 2 \cdot 1 + 0$에서 (1)과 같이 $\tfrac{30}{7} = [4; 3, 2]$이다. 첫 항 $4$가 양수이므로 연분수 (2)의 마지막 문장에 의해 $[0; 4, 3, 2] = \left(\tfrac{30}{7}\right)^{-1} = \tfrac{7}{30}$이다. 점화식의 정의에서 $p_1 = 4 \cdot 0 + 1 = 1$, $p_2 = 3 \cdot 1 + 0 = 3$, $p_3 = 2 \cdot 3 + 1 = 7$이고 $q_1 = 4$, $q_2 = 3 \cdot 4 + 1 = 13$, $q_3 = 2 \cdot 13 + 4 = 30$이다. $a_0 = 0$이고 $k = 3 \ge 2$이므로 뒤집기 (3)의 (iii)에 의해 $\dfrac{p_3}{p_2} = \dfrac{7}{3} = [a_3; a_2] = [2; 3]$이고, 뒤집기 (3)의 (ii)에 의해 $\dfrac{q_3}{q_2} = \dfrac{30}{13} = [2; 3, 4]$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\tfrac{67}{24}$를 뒤에서부터 계산하기]
(1)의 값을 [[finite-continued-fraction|유한 연분수]]의 정의대로 뒤에서부터 계산하면
$$
\begin{aligned}
[1; 4] &= \tfrac{5}{4}, \\
[3; 1, 4] &= 3 + \tfrac{4}{5} = \tfrac{19}{5}, \\
[1; 3, 1, 4] &= 1 + \tfrac{5}{19} = \tfrac{24}{19}, \\
[2; 1, 3, 1, 4] &= 2 + \tfrac{19}{24} = \tfrac{67}{24}
\end{aligned}
$$
이어서, 호제법의 나머지 $19, 5, 4, 1$이 분수의 분자와 분모에 그대로 나타납니다.
:::

:::counterexample[나머지가 음수인 나눗셈 $-17 = (-3) \cdot 5 - 2$]
$-17 = (-3) \cdot 5 + (-2)$도 맞는 등식이지만 나머지 $-2$가 음수이므로 나눗셈 정리의 몫과 나머지가 아닙니다. 이것을 그대로 쓰면 $-\tfrac{17}{5} = -3 - \tfrac{2}{5} = -3 + \dfrac{1}{-5/2}$가 되어 둘째 항 자리에 음수 $-\tfrac{5}{2}$가 오므로 유한 단순 연분수가 나오지 않습니다. 첫 항은 바닥 $-4$이어야 합니다.
:::

## 확인 질문

:::check[(2)의 표에서 $\tfrac{14}{5}$와 $\tfrac{67}{24}$의 차는?]
[[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (3)의 (i)을 $k = 4$에 쓰면 $\dfrac{67}{24} - \dfrac{14}{5} = \dfrac{(-1)^5}{24 \cdot 5} = -\dfrac{1}{120}$입니다. 직접 통분해도 $\dfrac{335 - 336}{120} = -\dfrac{1}{120}$입니다.
:::

:::check[$-\tfrac{17}{5}$의 표현 가운데 마지막 번호가 짝수인 것은?]
$[-4; 1, 1, 2]$의 마지막 번호는 $3$, $[-4; 1, 1, 1, 1]$의 마지막 번호는 $4$이므로 $[-4; 1, 1, 1, 1]$입니다. 확인하면 $[1; 1] = 2$, $[1; 1, 1] = \tfrac{3}{2}$, $[1; 1, 1, 1] = \tfrac{5}{3}$, $-4 + \tfrac{3}{5} = -\tfrac{17}{5}$입니다.
:::
