---
title: 볼록 유량의 리만 문제
title_en: The Riemann Problem for a Convex Flux
aliases: [리만 문제, 충격파와 희박파, Riemann problem, shock wave, rarefaction wave]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35L67"]
level: grad
summary: 한 점에서만 뛰는 계단을 초깃값으로 하는 보존법칙을 푼다. 유량함수가 볼록하면 내려가는 계단은 한 빠르기로 움직이는 충격파가 되고, 올라가는 계단은 유량함수의 도함수의 역함수로 적히는 부채꼴의 희박파가 된다. 오목한 유량함수에서는 둘이 바뀐다.
requires: [conservation-law, integrable-functions-continuous-in-time, rankine-hugoniot-condition, entropy-solution, entropy-condition-for-shocks, l1-contraction-for-entropy-solutions, derivative-and-monotonicity, derivative-of-inverse-function, inverse-of-strictly-monotone-function, mean-value-theorem, higher-derivative, nonuniqueness-of-weak-solutions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Rarefaction Waves 와 Shock Waves (612–792행)"
    checked: original
    note: "출처는 이계도함수가 양수인 유량함수에서 x/y 만의 함수인 해를 찾아 희박파를 얻고, 이어서 충격파를 다룬다. 이 항목의 문제와 두 식은 같다. 엔트로피 해라는 것과 하나뿐이라는 것은 앞 항목들의 정리로 확인했다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers.ipynb 칸 12–17, Traffic_flow.ipynb 칸 10–24"
    checked: original
    note: "버거스 방정식의 충격파와 희박파, 빨간불에서 막히는 줄과 파란불에서 풀리는 줄의 식을 (5)와 예에서 견주었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_T$, $G_T$와 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이다. $F : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능하고([[higher-derivative|고계 도함수]]), $a$와 $b$는 서로 다른 실수이며, $J$는 $a$와 $b$를 끝점으로 하는 닫힌구간이다.

**리만 문제.** $x < 0$이면 $f(x) = a$, $x \ge 0$이면 $f(x) = b$라 하자. 이 $f$를 초깃값으로 하는 [[conservation-law|보존법칙]] $\partial_2 u + \partial_1(F(u)) = 0$의 엔트로피 해를 구하는 문제를 왼쪽 값이 $a$, 오른쪽 값이 $b$인 **리만 문제**(Riemann problem)라 한다.

$J$의 모든 점에서 $F'' > 0$이거나 모든 점에서 $F'' < 0$이면 $F'$은 $J$에서 순단조이고 연속이다. 이때 $F'(J)$는 $F'(a)$와 $F'(b)$를 끝점으로 하는 닫힌구간이고, $F'$을 $J$로 제한한 것의 역함수를 $\Theta : F'(J) \to J$로 쓴다.

**충격파와 희박파.** $E_\infty$에서 두 함수를 정한다. 첫째는
$$
\begin{gathered}
s = \frac{F(a) - F(b)}{a - b}, \\
S(x, t) = \begin{cases} a & (x < st) \\ b & (x \ge st) \end{cases}
\end{gathered}
$$
이다. 둘째는 $F'(a) < F'(b)$일 때만 정하며, $R(x, 0) = f(x)$이고 $t > 0$에서
$$
\begin{aligned}
&R(x, t) = \\
&\ \begin{cases} a & (x < F'(a)t) \\ \Theta(x/t) & (F'(a)t \le x \le F'(b)t) \\ b & (x > F'(b)t) \end{cases}
\end{aligned}
$$
이다. 다음이 성립한다.

1. (**충격파**) $J$에서 $F'' > 0$이고 $a > b$이면 $S$는 초깃값이 $f$인 $E_\infty$ 위의 엔트로피 해이고, $F'(b) < s < F'(a)$이다.
2. (**희박파**) $J$에서 $F'' > 0$이고 $a < b$이면 $F'(a) < F'(b)$이고 $R$은 초깃값이 $f$인 $E_\infty$ 위의 엔트로피 해이다.
3. (유일성) (1), (2), (4)의 어느 경우이든, $0 < T \le \infty$이고 $v$가 $E_T$ 위의 엔트로피 해이며 $v(\cdot, 0)$이 $f$와 거의 같으면, $v$는 그 경우의 해를 $E_T$로 제한한 것과 거의 같다.
4. (오목한 유량함수) $J$에서 $F'' < 0$이라 하자. $a < b$이면 $S$가, $a > b$이면 $F'(a) < F'(b)$이고 $R$이, 초깃값이 $f$인 $E_\infty$ 위의 엔트로피 해이다. 앞의 경우에도 $F'(b) < s < F'(a)$이다.
5. (두 모형의 식)
   - (i) (버거스 방정식) $F(s) = \frac{1}{2}s^2$이면 $J$가 무엇이든 $F'' > 0$이다. $a > b$이면 충격파의 빠르기는 $\frac{a + b}{2}$이고, $a < b$이면 $at \le x \le bt$, $t > 0$에서 $R(x, t) = \frac{x}{t}$이다.
   - (ii) (교통 흐름) $v_m, \rho_m > 0$이고 $F(\rho) = v_m\rho(1 - \rho/\rho_m)$이면 $F'' < 0$이다. $a < b$이면 충격파의 빠르기는 $v_m\bigl(1 - \frac{a + b}{\rho_m}\bigr)$이다. $a > b$이면 $v_m(1 - \frac{2a}{\rho_m})t \le x \le v_m(1 - \frac{2b}{\rho_m})t$, $t > 0$에서
     $$
     R(x, t) = \frac{\rho_m}{2}\Bigl(1 - \frac{x}{v_mt}\Bigr)
     $$
     이다.
:::

:::english
$E_T$, $G_T$ and the phrase "almost equal" are those of the item on bounded functions continuous in time, and entropy solutions are those of the item on entropy pairs and entropy solutions. $F : \mathbb{R} \to \mathbb{R}$ is twice continuously differentiable, $a$ and $b$ are distinct real numbers, and $J$ is the closed interval with endpoints $a$ and $b$.

**The Riemann problem.** Let $f(x) = a$ for $x < 0$ and $f(x) = b$ for $x \ge 0$. The problem of finding the entropy solution of the conservation law $\partial_2 u + \partial_1(F(u)) = 0$ with this initial value $f$ is called the **Riemann problem** with left value $a$ and right value $b$.

If $F'' > 0$ at every point of $J$, or $F'' < 0$ at every point of $J$, then $F'$ is strictly monotone and continuous on $J$. In that case $F'(J)$ is the closed interval with endpoints $F'(a)$ and $F'(b)$, and the inverse of the restriction of $F'$ to $J$ is written $\Theta : F'(J) \to J$.

**Shock and rarefaction.** Two functions are defined on $E_\infty$. The first is
$$
\begin{gathered}
s = \frac{F(a) - F(b)}{a - b}, \\
S(x, t) = \begin{cases} a & (x < st) \\ b & (x \ge st). \end{cases}
\end{gathered}
$$
The second is defined only when $F'(a) < F'(b)$; it has $R(x, 0) = f(x)$, and for $t > 0$
$$
\begin{aligned}
&R(x, t) = \\
&\ \begin{cases} a & (x < F'(a)t) \\ \Theta(x/t) & (F'(a)t \le x \le F'(b)t) \\ b & (x > F'(b)t). \end{cases}
\end{aligned}
$$
The following hold.

1. (**Shock wave**) If $F'' > 0$ on $J$ and $a > b$, then $S$ is an entropy solution on $E_\infty$ with initial value $f$, and $F'(b) < s < F'(a)$.
2. (**Rarefaction wave**) If $F'' > 0$ on $J$ and $a < b$, then $F'(a) < F'(b)$ and $R$ is an entropy solution on $E_\infty$ with initial value $f$.
3. (Uniqueness) In each of the cases of (1), (2) and (4), if $0 < T \le \infty$, $v$ is an entropy solution on $E_T$ and $v(\cdot, 0)$ is almost equal to $f$, then $v$ is almost equal to the restriction to $E_T$ of the solution of that case.
4. (Concave flux functions) Let $F'' < 0$ on $J$. If $a < b$, then $S$ is an entropy solution on $E_\infty$ with initial value $f$; if $a > b$, then $F'(a) < F'(b)$ and $R$ is one. In the former case $F'(b) < s < F'(a)$ again.
5. (Formulas for two models)
   - (i) (Burgers' equation) If $F(s) = \frac{1}{2}s^2$, then $F'' > 0$ whatever $J$ is. If $a > b$, the speed of the shock is $\frac{a + b}{2}$; if $a < b$, then $R(x, t) = \frac{x}{t}$ for $at \le x \le bt$, $t > 0$.
   - (ii) (Traffic flow) If $v_m, \rho_m > 0$ and $F(\rho) = v_m\rho(1 - \rho/\rho_m)$, then $F'' < 0$. If $a < b$, the speed of the shock is $v_m\bigl(1 - \frac{a + b}{\rho_m}\bigr)$. If $a > b$, then for $v_m(1 - \frac{2a}{\rho_m})t \le x \le v_m(1 - \frac{2b}{\rho_m})t$, $t > 0$,
     $$
     R(x, t) = \frac{\rho_m}{2}\Bigl(1 - \frac{x}{v_mt}\Bigr).
     $$
:::

## 직관

계단 하나로 된 초깃값은 길이의 단위를 바꾸어도 모양이 그대로입니다. $x$와 $t$를 같은 배율로 늘려도 방정식과 초깃값이 바뀌지 않으므로, 해가 하나라면 그 해도 바뀌지 않아야 합니다. 그래서 해는 $x/t$만의 함수입니다.

값 $k$는 빠르기 $F'(k)$로 움직이려 합니다. $F'$이 증가하고 계단이 내려가면 뒤의 큰 값이 앞의 작은 값보다 빠릅니다. 뒤가 앞을 밀어붙이므로 계단은 벌어지지 못하고, 두 빠르기 사이의 한 빠르기로 함께 갑니다. 계단이 올라가면 앞이 더 빨라서 틈이 생깁니다. 틈은 $a$와 $b$ 사이의 모든 값이 저마다의 빠르기로 퍼지면서 메웁니다. 시각 $t$에 자리 $x$에 와 있는 값은 $F'(k) = x/t$인 $k$이고, 이것이 $\Theta(x/t)$입니다.

## 증명

:::idea
후보가 이미 적혀 있으므로 확인만 하면 된다. 두 함수는 원점에서 나온 반직선들 밖에서 연속미분가능하다. 반직선 위에서는 랭킨–위고니오 조건과 올레이닉 조건을 보고, 부채꼴 안에서는 방정식에 직접 대입한다.
:::

:::hint
$\xi = x/t$라 두고 $\Theta(\xi)$를 방정식에 대입해 보라. $F'(\Theta(\xi)) = \xi$가 어디에 쓰이는가?
:::

:::proof
"RH"는 [[rankine-hugoniot-condition|랭킨–위고니오 조건]], "충격파"는 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 번호이다. 연속미분가능한 $F$는 국소 립시츠이다.

**$\Theta$.** $F'$은 연속미분가능하고 그 도함수 $F''$의 부호가 $J$에서 일정하므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순단조이다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 $F'(J)$는 구간이고, 단조이므로 끝점은 $F'(a)$와 $F'(b)$이다. [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $\Theta$는 연속미분가능하다. $F'' > 0$이면 $a < b$일 때, $F'' < 0$이면 $a > b$일 때 $F'(a) < F'(b)$이고, 나머지 두 경우에는 $F'(b) < F'(a)$이다.

**$S$의 확인.** $F'' > 0$, $a > b$이거나 $F'' < 0$, $a < b$라 하자. [[mean-value-theorem|평균값 정리]]에 의해 $a$와 $b$ 사이에 $s = F'(c)$인 $c$가 있고, $F'$이 순단조이므로 $s$는 $F'(a)$와 $F'(b)$ 사이에 있다. 이 두 경우에는 $F'(b) < F'(a)$이므로 $F'(b) < s < F'(a)$이다.

$Z$를 반직선 $x = st$, $t \ge 0$이라 하자. $S$는 $Z$ 밖에서 국소적으로 상수이고 두 쪽의 값은 $a$, $b$이므로, RH (1)의 (ii)에 의해 $Z$ 밖에서 조각마다 매끄럽다. $Z$ 밖에서 방정식이 성립하고 곡선점마다 $s(b - a) = F(b) - F(a)$이므로 RH (2)에 의해 $S$는 약한 해이다. $F$는 $J$에서 순볼록하거나 순오목하고, 앞의 것이면 $u^- = a > b = u^+$, 뒤의 것이면 $u^- < u^+$이다. 충격파 (4)에 의해 올레이닉 조건이 성립하므로 충격파 (1)에 의해 $S$는 엔트로피 해이다. $S(x, 0) = f(x)$는 식에서 바로 보인다.

**$R$의 확인.** $F'(a) < F'(b)$인 두 경우이다. $Z$를 두 반직선 $x = F'(a)t$, $x = F'(b)t$($t \ge 0$)의 합집합이라 하자. 두 반직선은 원점에서만 만난다. $R$의 값은 $J$에 들므로 $R$과 $F(R)$은 유계이다. $t > 0$인 부분에서 $\Theta(F'(a)) = a$, $\Theta(F'(b)) = b$이므로 $R$은 반직선을 지나면서도 연속이다. $t = 0$, $x \ne 0$인 점의 가까이에서는 $R$이 상수 $a$이거나 상수 $b$이다. 따라서 RH (1)의 (ii)에 의해 $R$은 $Z$ 밖에서 조각마다 매끄럽고, 모든 곡선점에서 도약은 $0$이다.

부채꼴 $F'(a)t < x < F'(b)t$, $t > 0$에서 $\xi = x/t$라 하면
$$
\begin{aligned}
&\partial_2R + F'(R)\,\partial_1R \\
&= -\frac{x}{t^2}\Theta'(\xi) + F'(\Theta(\xi))\,\frac{\Theta'(\xi)}{t} \\
&= \frac{\Theta'(\xi)}{t}(-\xi + \xi) = 0
\end{aligned}
$$
이다. $Z$ 밖의 나머지에서는 $R$이 국소적으로 상수이다. 도약이 $0$인 곡선점에서는 RH (3)에 의해 RH (2)의 (ii)가 성립하고 올레이닉 조건도 정의에 의해 성립한다. 그러므로 $R$은 약한 해이고, 충격파 (1)에 의해 엔트로피 해이다.

이것으로 (1), (2), (4)를 얻는다.

**(3).** $E_\infty$ 위의 엔트로피 해를 $E_T$로 제한한 것은 $E_T$ 위의 엔트로피 해이다. $C_c^1(G_T)$의 함수는 밖에서 $0$으로 늘려 $C_c^1(G_\infty)$의 함수가 되기 때문이다. 이제 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)를 쓴다.

**(5).** (i) $F' (s) = s$이므로 $\Theta(\xi) = \xi$이고, $\frac{a^2 - b^2}{2(a - b)} = \frac{a + b}{2}$이다. (ii) $F'' = -2v_m/\rho_m < 0$이고
$$
\begin{aligned}
&\frac{F(a) - F(b)}{a - b} \\
&\quad = v_m\Bigl(1 - \frac{a + b}{\rho_m}\Bigr)
\end{aligned}
$$
이다. $F'(\rho) = v_m(1 - 2\rho/\rho_m) = \xi$를 풀면 $\Theta(\xi) = \frac{\rho_m}{2}(1 - \xi/v_m)$이다.
:::

## 예시와 반례

:::example[빨간불과 파란불]
$v_m = \rho_m = 1$인 교통 흐름에서 신호등이 $x = 0$에 있다고 합시다. 빨간불에 막혀 멈춘 줄의 밀도는 $1$이고, 뒤에서 밀도 $\rho_0 \in (0, 1)$로 차들이 옵니다. 줄의 끝은 왼쪽 값이 $\rho_0$, 오른쪽 값이 $1$인 리만 문제이고 $\rho_0 < 1$이므로 충격파입니다. 그 빠르기는 $1 - \rho_0 - 1 = -\rho_0$이어서, 차가 많이 올수록 줄의 끝이 빨리 뒤로 밀립니다.

파란불로 바뀌면 왼쪽 값이 $1$, 오른쪽 값이 $0$인 문제가 되고 희박파가 생깁니다. $-t \le x \le t$에서 $\rho = \frac{1}{2}(1 - x/t)$입니다. 신호등 자리의 밀도는 늘 $\frac{1}{2}$이고 지나가는 양은 $F(\frac{1}{2}) = \frac{1}{4}$로, 이 길이 낼 수 있는 가장 큰 양입니다.

신호등에서 $x_0 > 0$만큼 뒤에 서 있던 차를 따라가 봅시다. 희박파의 왼쪽 끝이 닿는 시각 $t = x_0$까지 차는 움직이지 못합니다. 그 뒤의 빠르기는 $1 - \rho = \frac{1}{2}(1 + x/t)$이고, $x = t - 2\sqrt{x_0t}$가 $x(x_0) = -x_0$과
$$
\begin{aligned}
x'(t) &= 1 - \sqrt{x_0/t} \\
&= \tfrac{1}{2}\bigl(1 + x/t\bigr)
\end{aligned}
$$
를 만족합니다. 신호등을 지나는 시각은 $t = 4x_0$입니다.
:::

:::example[꺾은선 유량함수에서는 부채꼴이 계단으로 바뀐다]
$F(s) = |s|$이고 $a = -1$, $b = 1$이라 합시다. $F$는 볼록하지만 $0$에서 미분가능하지 않으므로 위의 정리를 쓸 수 없습니다. 사이의 값 $0$을 끼워 $x < -t$이면 $-1$, $-t \le x < t$이면 $0$, $x \ge t$이면 $1$인 함수를 봅시다. 두 도약의 빠르기는 $\frac{0 - 1}{0 - (-1)} = -1$과 $\frac{1 - 0}{1 - 0} = 1$이고, $F$는 $[-1, 0]$과 $[0, 1]$에서 저마다 일차식이므로 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 (4)에 의해 올레이닉 조건이 성립합니다. 이 함수는 엔트로피 해입니다. 도함수 $F'$이 두 값만 가지므로 퍼지는 파도 두 빠르기로만 나뉩니다.
:::

:::counterexample[이계도함수의 부호가 $J$ 안에서 바뀌면 두 식을 모두 쓸 수 없을 수 있다]
$F(s) = s^3$이고 $a = -1$, $b = 1$이라 합시다. $F'(-1) = F'(1) = 3$이므로 부채꼴 $F'(a)t \le x \le F'(b)t$는 반직선 하나로 줄고 $R$은 정해지지 않습니다. 충격파의 식은 빠르기 $s = 1$을 주지만, 현 $L(k) = k$와 견주면 $k = \frac{1}{2}$에서 $F(k) = \frac{1}{8} < \frac{1}{2} = L(k)$입니다. 올라가는 계단에는 $F \ge L$이 필요하므로 $S$는 엔트로피 해가 아닙니다.
:::

## 확인 질문

:::check[$F'' > 0$이고 $a < b$이며 $F'(a) \le 0 \le F'(b)$일 때 $t > 0$에서 $R(0, t)$는 어떤 값인가?]
$F'(k) = 0$인 $k$, 곧 $J$에서 $F$가 가장 작은 점입니다. 시각에 따라 변하지 않습니다. $F(R(0, t))$는 $J$에서의 $F$의 최솟값입니다.
:::

:::check[버거스 방정식에서 왼쪽 값이 $a$, 오른쪽 값이 $-a$인 리만 문제의 해는 $a > 0$일 때와 $a < 0$일 때 어떻게 다른가?]
$a > 0$이면 내려가는 계단이고 빠르기가 $0$이므로 초깃값이 그대로 남습니다. $a < 0$이면 올라가는 계단이어서 $|x| \le |a|t$에서 $x/t$인 희박파가 됩니다. 뒤의 경우에도 움직이지 않는 계단은 약한 해이지만, [[nonuniqueness-of-weak-solutions|약한 해가 유일하지 않은 예]]의 팽창 충격파와 같은 까닭으로 엔트로피 해가 아닙니다.
:::
