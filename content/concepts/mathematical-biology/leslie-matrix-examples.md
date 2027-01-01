---
title: 레슬리 행렬의 예
title_en: Examples of Leslie Matrices
aliases: [레슬리 행렬의 예시, 두 나이의 레슬리 행렬, 피보나치 수와 레슬리 행렬, examples of Leslie matrices]
kind: proposition
field: mathematical-biology
msc: ["92D25", "11B39"]
level: undergrad
summary: 작은 레슬리 행렬에서 성장률, 안정 나이 분포, 번식가를 직접 구한다. 나이가 둘이면 성장률을 제곱근으로 적을 수 있고, 가장 간단한 경우에 피보나치 수가 나온다. 나이가 셋인 원시인 예와 세 걸음마다 제자리로 돌아오는 예를 계산하고, 순재생산수가 더 커도 성장률은 더 작을 수 있음을 보인다.
requires: [leslie-matrix, stable-age-distribution, net-reproduction-number, irreducible-nonnegative-matrix, standard-basis, fibonacci-numbers, order-properties-of-reals, finite-sum-of-reals, square-root-exists, mathematical-induction, binet-formula]
proof: full
sources:
  - ref: li-schneider-perron-frobenius
    loc: "5절의 레슬리 모형을 다룬 문단과 식 (14), p.10"
    checked: original
    note: "출처의 식 (14)는 레슬리 행렬의 오일러–로트카 방정식의 왼쪽이고, 이 항목의 예는 그 식에 수를 넣어 계산한 것이다. 예의 수는 계산을 보이려고 만든 것이다. 출처 p.10 은 성장률을 구하려면 다항식의 양수인 근을 찾아야 하지만, 성장률을 정해진 값으로 맞추려면 출생을 나타내는 행렬을 수 하나로 나누면 된다고 적는다. 둘째 확인 질문이 그 값이 1 인 경우이다."
  - ref: teschl-ode-dynamical-systems
    loc: "10.3절의 Problem 10.8 (p.286)"
    checked: original
    note: "출처의 문제는 x(m) = x(m − 1) + x(m − 2), x(1) = x(2) = 1 로 정한 피보나치 수의 명시적인 식을 구하라는 것이다. (2)는 같은 점화식을 나이가 둘인 레슬리 행렬로 적어 성장률과 번식가를 구한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 순재생산수의 등호 조건을 진술에 올리고 원시성 판정을 위수로 증명했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
레슬리 행렬 $L$과 $b_k$, $s_k$, $l_k$, $\varphi$는 [[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]]의 것이고, $r = \operatorname{spr}(L)$은 그 페론 근이다. 안정 나이 분포, 나이 비율, 번식가와 $x(t) = L^tx(0)$은 [[stable-age-distribution|안정 나이 분포와 번식가]]의 것, 순재생산수 $R_0 = \sum_{k=1}^{n} b_kl_k$는 [[net-reproduction-number|순재생산수와 성장률]]의 (5)의 것이다. 원시 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 것이고, $e_1$은 [[standard-basis|표준기저]]의 첫째 원소이다. 아래의 수는 모두 계산을 보이려고 만든 것이다.

1. (나이가 둘인 경우) $n = 2$이고 $b_1 \ge 0$, $b_2 > 0$, $s_1 > 0$이면
   $$
   r = \frac{b_1 + \sqrt{b_1^2 + 4b_2s_1}}{2}
   $$
   이고 $R_0 = b_1 + b_2s_1$이다. $L$이 원시인 것은 정확히 $b_1 > 0$일 때이다.
2. (피보나치 수) $b = (1, 1)$, $s_1 = 1$, $x(0) = e_1$이라 하자. $F_t$를 [[fibonacci-numbers|피보나치 수]]라 하면 $0$ 이상인 모든 정수 $t$에서
   $$
   x(t) = (F_{t+1}, F_t)
   $$
   이고, $r = \frac{1 + \sqrt{5}}{2}$, $R_0 = 2$이다. 번식가는 $u = (1, 1/r)$이고 모든 $t \ge 0$에서 $F_{t+1} + F_t/r = r^t$이다.
3. (나이가 셋인 원시인 예) $b = (0, 1, 5)$, $s = (1/2, 2/5)$이면 $L$은 원시이고 $R_0 = 3/2$이며, $r$은 $r^3 = \frac{1}{2}r + 1$을 만족하는 하나뿐인 양의 실수이고 $1.165 < r < 1.166$이다. 안정 나이 분포는 벡터 $\bigl(1, \frac{1}{2r}, \frac{1}{5r^2}\bigr)$을 그 성분의 합으로 나눈 것이다.
4. (세 걸음마다 제자리로 돌아오는 예) $b = (0, 0, 6)$, $s = (1/2, 1/3)$이면 $L^3 = I_3$, $r = R_0 = 1$이고 $L$은 원시가 아니다. 모든 $x(0)$과 $t \ge 0$에서 $x(t + 3) = x(t)$이다.
5. (순재생산수와 성장률의 순서) $b = (0, 4)$, $s_1 = 1$인 레슬리 행렬에서는 $R_0 = 4$, $r = 2$이고, $b = (2, 5/4)$, $s_1 = 1$인 레슬리 행렬에서는 $R_0 = 13/4$, $r = 5/2$이다. 앞의 것은 순재생산수가 더 크지만 성장률은 더 작다.
:::

:::english
The Leslie matrix $L$, the numbers $b_k$, $s_k$, $l_k$ and the function $\varphi$ are as in the item on Leslie matrices and the Euler–Lotka equation, and $r = \operatorname{spr}(L)$ is the Perron root. The stable age distribution, age proportions, reproductive values and $x(t) = L^tx(0)$ are as in the item on the stable age distribution, and the net reproduction number $R_0 = \sum_{k=1}^{n} b_kl_k$ is that of part (5) of the item on the net reproduction number. Primitive nonnegative matrices are as in the corresponding item, and $e_1$ is the first standard basis vector. All numbers below are made up to show the computation.

1. (Two ages) If $n = 2$ and $b_1 \ge 0$, $b_2 > 0$, $s_1 > 0$, then
   $$
   r = \frac{b_1 + \sqrt{b_1^2 + 4b_2s_1}}{2}
   $$
   and $R_0 = b_1 + b_2s_1$. The matrix $L$ is primitive if and only if $b_1 > 0$.
2. (Fibonacci numbers) Let $b = (1, 1)$, $s_1 = 1$ and $x(0) = e_1$. If $F_t$ denotes the Fibonacci numbers, then for every integer $t \ge 0$
   $$
   x(t) = (F_{t+1}, F_t),
   $$
   and $r = \frac{1 + \sqrt{5}}{2}$, $R_0 = 2$. The reproductive values are $u = (1, 1/r)$, and $F_{t+1} + F_t/r = r^t$ for all $t \ge 0$.
3. (A primitive example with three ages) If $b = (0, 1, 5)$ and $s = (1/2, 2/5)$, then $L$ is primitive, $R_0 = 3/2$, and $r$ is the only positive real number with $r^3 = \frac{1}{2}r + 1$; moreover $1.165 < r < 1.166$. The stable age distribution is the vector $\bigl(1, \frac{1}{2r}, \frac{1}{5r^2}\bigr)$ divided by the sum of its entries.
4. (An example that returns every three steps) If $b = (0, 0, 6)$ and $s = (1/2, 1/3)$, then $L^3 = I_3$, $r = R_0 = 1$, and $L$ is not primitive. For every $x(0)$ and $t \ge 0$ we have $x(t+3) = x(t)$.
5. (The order of net reproduction numbers and growth rates) For the Leslie matrix with $b = (0, 4)$, $s_1 = 1$ we have $R_0 = 4$ and $r = 2$; for the Leslie matrix with $b = (2, 5/4)$, $s_1 = 1$ we have $R_0 = 13/4$ and $r = 5/2$. The former has the larger net reproduction number but the smaller growth rate.
:::

## 직관

레슬리 행렬의 성장률은 오일러–로트카 방정식을 풀어 얻습니다. 나이가 $n$개이면 양변에 $\lambda^n$을 곱해 $n$차 방정식이 되므로, 나이가 둘일 때는 근의 공식으로 끝나고 셋부터는 대개 어림합니다.

(2)는 피보나치 수의 오래된 셈을 나이 두 개짜리 무리로 읽은 것입니다. 나이 $1$도 나이 $2$도 한 단위마다 새 단위 하나를 내놓고, 나이 $1$은 모두 나이 $2$가 됩니다. 한 걸음에 정확히 $r$배가 되는 것은 전체 수가 아니라 $F_{t+1} + F_t/r$처럼 번식가로 무게를 둔 합입니다.

(5)는 순재생산수와 성장률이 서로 다른 자로 잰 값임을 보여 줍니다. 두 가게가 있다고 합시다. 한 가게는 두 걸음 뒤에 한꺼번에 네 배를 돌려주고, 다른 가게는 다음 걸음에 두 배를, 그다음 걸음에 조금 더를 돌려줍니다. 돌려받는 총액은 첫 가게가 크지만, 일찍 받은 것을 다시 맡길 수 있으므로 불어나는 속도는 둘째 가게가 빠릅니다. 두 수가 $1$의 같은 쪽에 있다는 것만으로는 이런 비교를 할 수 없습니다.

## 증명

:::idea
모두 오일러–로트카 방정식에 수를 넣는 계산이다. 양수인 근은 하나뿐이므로, 양수 하나가 방정식을 만족하는 것을 확인하면 그것이 성장률이다.
:::

:::hint
$n = 2$인 오일러–로트카 방정식의 양변에 $\lambda^2$을 곱해 보세요.
:::

:::proof
"레슬리 (k)"는 [[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]], "분포 (k)"는 [[stable-age-distribution|안정 나이 분포와 번식가]]의 번호이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 계산하고 $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]이다.

**(1)의 증명.** $l = (1, s_1)$이므로 $R_0 = b_1 + b_2s_1$이고, 양의 실수 $\lambda$에 대하여 $\varphi(\lambda) = 1$의 양변에 $\lambda^2$을 곱하면
$$
\lambda^2 = b_1\lambda + b_2s_1
$$
이다. $D = b_1^2 + 4b_2s_1 > b_1^2$이므로 [[square-root-exists|제곱근의 존재]]의 (1)과 (2)에 의해 $\sqrt{D} > b_1 \ge 0$이고 $\rho = (b_1 + \sqrt{D})/2$는 양수이다. $(2\rho - b_1)^2 = D$를 펼치면 $4\rho^2 - 4b_1\rho = 4b_2s_1$이므로 $\rho$는 위의 방정식을 만족한다. 레슬리 (3)에 의해 $r = \rho$이다. $b_2 > 0$이므로, $b_1 > 0$이면 $1$과 $2$를 모두 나누는 자연수는 $1$뿐이고 $b_1 = 0$이면 $2$가 $b_k > 0$인 모든 $k$를 나눈다. 레슬리 (5)에 의해 $L$이 원시인 것은 정확히 $b_1 > 0$일 때이다.

**(2)의 증명.** $Lx = (x_1 + x_2, x_1)$이다. $x(0) = (1, 0) = (F_1, F_0)$이고, $x(t) = (F_{t+1}, F_t)$이면 $x(t + 1) = (F_{t+1} + F_t, F_{t+1}) = (F_{t+2}, F_{t+1})$이므로 [[mathematical-induction|수학적 귀납법]]에 의해 모든 $t \ge 0$에서 성립한다. $r$과 $R_0$는 (1)에 $b_1 = b_2 = s_1 = 1$을 넣은 것이다. 분포 (1)에 의해 $u_2 = b_2r^{-1} = 1/r$이고 $u_1 = 1$이다. $\langle u, x(0) \rangle = 1$이므로 분포 (2)에 의해 $F_{t+1} + F_t/r = r^t$이다.

**(3)의 증명.** $l_2 = 1/2$, $l_3 = 1/5$이므로 $R_0 = 1/2 + 1 = 3/2$이다. $b_k > 0$인 $k$는 $2$와 $3$이고 둘을 모두 나누는 자연수는 $3 - 2 = 1$도 나누므로 $1$뿐이다. 레슬리 (5)에 의해 $L$은 원시이다. 양의 실수 $\lambda$에 대하여
$$
\lambda^3\varphi(\lambda) = \frac{1}{2}\lambda + 1
$$
이므로 레슬리 (3)에 의해 $r$은 $\lambda^3 = \frac{1}{2}\lambda + 1$인 하나뿐인 양의 실수이고, $\frac{1}{2}\lambda + 1 > \lambda^3$이면 $\lambda < r$, $\frac{1}{2}\lambda + 1 < \lambda^3$이면 $\lambda > r$이다.
$$
\begin{aligned}
1.165^3 &= 1.581167\ldots < 1.5825, \\
1.166^3 &= 1.585242\ldots > 1.583
\end{aligned}
$$
이므로 $1.165 < r < 1.166$이다. 레슬리 (3)의 페론 벡터는 $w = \bigl(1, \frac{1}{2r}, \frac{1}{5r^2}\bigr)$이고, 이것을 성분의 합으로 나눈 것이 안정 나이 분포이다.

**(4)의 증명.** $Lx = (6x_3, \frac{1}{2}x_1, \frac{1}{3}x_2)$이다. 두 번 더 곱하면
$$
\begin{aligned}
L^2x &= \Bigl(2x_2, 3x_3, \frac{1}{6}x_1\Bigr), \\
L^3x &= (x_1, x_2, x_3)
\end{aligned}
$$
이므로 $L^3 = I_3$이고 $x(t + 3) = x(t)$이다. $l_3 = 1/6$이므로 $R_0 = 1$이고 레슬리 (4)에 의해 $r = 1$이다. $b_k > 0$인 $k$는 $3$뿐이고 $3$이 그것을 나누므로 레슬리 (5)에 의해 $L$은 원시가 아니다.

**(5)의 증명.** (1)에 의한다. 첫째 행렬에서 $R_0 = 0 + 4 = 4$, $r = \sqrt{16}/2 = 2$이다. 둘째 행렬에서 $R_0 = 2 + 5/4 = 13/4$, $r = (2 + \sqrt{4 + 5})/2 = 5/2$이다.
:::

## 예시와 반례

:::example[이웃한 피보나치 수의 비]
(2)의 행렬은 $b_1 > 0$이므로 원시입니다. 나이 비율의 극한은 $w = (1, 1/r)$을 $1 + 1/r$로 나눈 것이고, $r^2 = r + 1$에서 $1 + 1/r = r$이므로 $(1/r, 1/r^2) \approx (0.618, 0.382)$입니다. 첫째 나이의 비율은 $F_{t+1}/(F_{t+1} + F_t) = F_{t+1}/F_{t+2}$이므로, 이웃한 두 피보나치 수의 비 $F_{t+2}/F_{t+1}$은 $r$로 수렴합니다. 이 수 $r$은 [[binet-formula|비네 공식]]의 $\alpha$입니다.
:::

:::example[(3)의 수로 본 나이 비율]
$r \approx 1.1654$이므로 $w \approx (1, 0.429, 0.147)$이고 성분의 합은 약 $1.576$입니다. 안정 나이 분포는 약 $(0.634, 0.272, 0.093)$입니다. $R_0 = 1.5$는 $r$보다 크고, 이것은 순재생산수와 성장률의 (4)의 (i)과 맞습니다.
:::

:::counterexample[전체 수가 오르내리는 예]
(4)의 행렬에서 $r = 1$이지만 전체 수까지 그대로인 것은 아닙니다. $x(0) = e_1$이면 전체 수는 $1$, $1/2$, $1/6$, $1$, …입니다. 원시가 아니므로 나이 비율도 전체 수의 배율도 수렴하지 않습니다. 전체 수의 배율은 $1/2$, $1/3$, $6$을 되풀이합니다.
:::

## 확인 질문

:::check[$n = 2$, $b_1 = 0$이면 나이 비율은 어떻게 움직이는가?]
$L^2x = (b_2s_1x_1, b_2s_1x_2)$이므로 $L^2 = b_2s_1I_2$이고, 두 걸음마다 나이 비율이 처음으로 돌아옵니다. $r = \sqrt{b_2s_1}$입니다. $x(0)$이 안정 나이 분포의 양수배일 때에만 비율이 늘 같고, 그렇지 않으면 두 값을 번갈아 가지므로 수렴하지 않습니다.
:::

:::check[(5)의 두 행렬에서 모든 $b_k$를 각각 얼마로 나누면 성장률이 $1$이 되는가?]
순재생산수와 성장률의 (2)에 의해 저마다의 $R_0$인 $4$와 $13/4$으로 나누면 됩니다. 성장률 $2$와 $5/2$로 나누는 것이 아닙니다. 실제로 $b = (0, 1)$, $s_1 = 1$이면 $r = 1$이고, $b = (8/13, 5/13)$, $s_1 = 1$이면 $8/13 + 5/13 = 1$이므로 $r = 1$입니다.
:::
