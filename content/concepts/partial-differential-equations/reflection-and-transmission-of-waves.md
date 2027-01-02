---
title: 두 매질의 경계에서의 반사와 투과
title_en: Reflection and Transmission of Waves at an Interface
aliases: [반사와 투과, 반사 계수, 투과 계수, 무반사 층, 사분의 일 파장 층, reflection coefficient, transmission coefficient, quarter-wave layer]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35R05", "74J20"]
level: grad
summary: 성질이 다른 두 줄을 이은 곳에 온 파동은 일부는 되돌아오고 일부는 지나간다. 그 비율이 파동 임피던스만으로 정해짐을 보이고, 에너지의 나뉨, 일반 초깃값의 해, 반사를 없애는 사분의 일 파장 층을 구한다.
requires: [wave-equation-with-variable-coefficients, travel-time-coordinates, general-solution-of-the-wave-equation, derivative-and-monotonicity, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, oriented-integral, change-of-variables, cosine-and-sine]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.7절 첫 문단과 그림 2.5 (p.160); 2.8.2절 (pp.171–173); Exercise 2.9 (p.176)"
    checked: original
    note: "속도가 다른 두 매질의 경계에서 파동이 반사된 것과 투과한 것으로 나뉜다는 설명과 수치 실험이 여기에 있다. 2.8.2절의 프로그램과 그림 2.5 는 속도가 다른 구간을 가운데에 끼운 것이어서 (4)의 층과 같은 배치이다. Exercise 2.9 는 속도가 다른 두 매질을 지나는 파동을 계산하게 한다. 반사와 투과의 계수, 에너지, 일반 초깃값, 층에 대한 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\rho_1, \rho_2, p_1, p_2$는 양수이고 $i \in \{1, 2\}$에서
$$
c_i = \sqrt{p_i/\rho_i}, \qquad Z_i = \sqrt{\rho_ip_i}
$$
라 하자. $c_i$는 전파 속도이고 $Z_i$는 [[travel-time-coordinates|주행 시간 좌표]]의 파동 임피던스이다. $p_i = Z_ic_i$이다.

**이어진 두 줄의 해.** $x \le 0$과 $x \ge 0$에서 각각 두 번 연속미분가능하고($x = 0$에서는 그쪽에서만 잰 편도함수를 쓴다) 다음을 만족하는 연속함수 $u : \mathbb{R}^2 \to \mathbb{R}$를 이 항목에서 **해**라 한다. 점은 $(x, t)$로 쓰고 $\partial_t$는 시각 $t$에 대한 편도함수이다.

- $x < 0$에서 $\rho_1\,\partial_t\partial_t u = p_1\,\partial_1\partial_1 u$, $x > 0$에서 $\rho_2\,\partial_t\partial_t u = p_2\,\partial_1\partial_1 u$이다.
- 모든 $t$에서 $p_1\,\partial_1 u(0-, t) = p_2\,\partial_1 u(0+, t)$이다. $0-$와 $0+$는 왼쪽과 오른쪽에서 잰 값이다.

$$
\mathsf{r} = \frac{Z_1 - Z_2}{Z_1 + Z_2}, \qquad \mathsf{t} = \frac{2Z_1}{Z_1 + Z_2}
$$
를 왼쪽에서 온 파동의 **반사 계수**(reflection coefficient)와 **투과 계수**(transmission coefficient)라 한다. $\mathsf{t} = 1 + \mathsf{r}$이다. 다음이 성립한다.

1. (**반사파와 투과파**) $F : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \begin{cases} F(t - \frac{x}{c_1}) & \\ \ + \mathsf{r}\,F(t + \frac{x}{c_1}) & (x \le 0) \\ \mathsf{t}\,F(t - \frac{x}{c_2}) & (x \ge 0) \end{cases}
   \end{aligned}
   $$
   는 해이다. 거꾸로 두 번 연속미분가능한 $F, G, H : \mathbb{R} \to \mathbb{R}$로 $x \le 0$에서 $F(t - x/c_1) + G(t + x/c_1)$, $x \ge 0$에서 $H(t - x/c_2)$인 함수가 해이고, 어떤 실수보다 작은 모든 수에서 $F = G = H = 0$이면 $G = \mathsf{r}F$, $H = \mathsf{t}F$이다.
2. (**에너지의 나뉨**) $-1 < \mathsf{r} < 1$, $0 < \mathsf{t} < 2$이고
   $$
   Z_1\mathsf{r}^2 + Z_2\mathsf{t}^2 = Z_1
   $$
   이다. $F'$이 $[t_1, t_2]$ 밖에서 $0$이면 (1)의 해에서 $\frac12\rho_i(\partial_t u)^2 + \frac12p_i(\partial_1 u)^2$을 적분한 에너지는, $t \le t_1$일 때 $x \le 0$에서 $Z_1\int F'^2$이고 $x \ge 0$에서 $0$이며, $t \ge t_2$일 때 $x \le 0$에서 $Z_1\mathsf{r}^2\int F'^2$, $x \ge 0$에서 $Z_2\mathsf{t}^2\int F'^2$이다. 적분은 $[t_1, t_2]$에서 한다.
3. (**두 극단과 모양**) $\mathsf{r} = 0$인 것은 정확히 $Z_1 = Z_2$일 때이고, $\mathsf{r} > 0$인 것은 정확히 $Z_1 > Z_2$일 때이다. $Z_1$을 고정하면 $Z_2$가 한없이 커질 때 $\mathsf{r}$은 $-1$, $\mathsf{t}$는 $0$으로 가고, $Z_2$가 $0$으로 갈 때 $\mathsf{r}$은 $1$, $\mathsf{t}$는 $2$로 간다. 길이가 $\ell$인 구간에 걸친 들어오는 파동은 길이가 $\ell c_2/c_1$인 구간에 걸친 투과파가 된다.
4. (**사이에 낀 층**) $\rho_3, p_3 > 0$, $c_3 = \sqrt{p_3/\rho_3}$, $Z_3 = \sqrt{\rho_3p_3}$이고 $L > 0$, $\omega > 0$, $\theta = \omega L/c_2$라 하자. $x < 0$, $0 < x < L$, $x > L$의 계수가 차례로 첨자 $1$, $2$, $3$의 것이고 $x = 0$과 $x = L$에서 위와 같은 조건을 만족하는 해를 생각한다. $x \le 0$에서 $\cos(\omega(t - x/c_1))$이고 $x \ge L$에서 두 번 연속미분가능한 $W$로 $W(t - (x - L)/c_3)$ 꼴인 해, 곧 **반사파가 없는 해**가 있는 것은 정확히
   $$
   \begin{aligned}
   &(\sin\theta = 0\text{ 또는 }Z_2^2 = Z_1Z_3)\text{이고} \\
   &(\cos\theta = 0\text{ 또는 }Z_1 = Z_3)
   \end{aligned}
   $$
   일 때이다. 특히 $Z_2 = \sqrt{Z_1Z_3}$이고 $L = \pi c_2/(2\omega)$(층에서의 파장의 $\frac14$)이면 반사파가 없고, 이때 $W(t) = \frac{Z_1}{Z_2}\sin\omega t$이다.
5. (**일반 초깃값**) $f, g : \mathbb{R} \to \mathbb{R}$가 연속이고, $x \le 0$과 $x \ge 0$에서 각각 $f$는 두 번, $g$는 한 번 연속미분가능하다고 하자. 모든 $x$에서 $u(x, 0) = f(x)$, $\partial_t u(x, 0) = g(x)$인 해 $u$가 있는 것은 정확히
   $$
   \begin{aligned}
   p_1f'(0-) &= p_2f'(0+), \\
   p_1g'(0-) &= p_2g'(0+), \\
   c_1^2f''(0-) &= c_2^2f''(0+)
   \end{aligned} \qquad (\ast)
   $$
   일 때이고, 그때 해는 하나뿐이다. $\mathsf{g}(x) = \int_0^x g$라 하고 $s \ge 0$에서
   $$
   \begin{aligned}
   A(s) &= \tfrac12\bigl(f(-c_1s) \\
   &\qquad - \mathsf{g}(-c_1s)/c_1\bigr), \\
   C(s) &= \tfrac12\bigl(f(c_2s) \\
   &\qquad + \mathsf{g}(c_2s)/c_2\bigr)
   \end{aligned}
   $$
   로 두면 $t \ge 0$일 때 경계에서의 값은
   $$
   u(0, t) = \frac{2Z_1A(t) + 2Z_2C(t)}{Z_1 + Z_2}
   $$
   이다.
:::

:::english
Let $\rho_1, \rho_2, p_1, p_2$ be positive and, for $i \in \{1, 2\}$,
$$
c_i = \sqrt{p_i/\rho_i}, \qquad Z_i = \sqrt{\rho_ip_i}.
$$
Here $c_i$ is the speed of propagation and $Z_i$ is the wave impedance of the entry on travel-time coordinates. We have $p_i = Z_ic_i$.

**Solutions for two joined strings.** In this entry a **solution** is a continuous function $u : \mathbb{R}^2 \to \mathbb{R}$ that is twice continuously differentiable on each of $x \le 0$ and $x \ge 0$ (at $x = 0$ with partial derivatives taken from that side only) and satisfies the following. Points are written $(x, t)$, and $\partial_t$ is the partial derivative in the time $t$.

- $\rho_1\,\partial_t\partial_t u = p_1\,\partial_1\partial_1 u$ for $x < 0$, and $\rho_2\,\partial_t\partial_t u = p_2\,\partial_1\partial_1 u$ for $x > 0$.
- $p_1\,\partial_1 u(0-, t) = p_2\,\partial_1 u(0+, t)$ for all $t$, where $0-$ and $0+$ denote values from the left and from the right.

The numbers
$$
\mathsf{r} = \frac{Z_1 - Z_2}{Z_1 + Z_2}, \qquad \mathsf{t} = \frac{2Z_1}{Z_1 + Z_2}
$$
are called the **reflection coefficient** and the **transmission coefficient** for waves coming from the left. We have $\mathsf{t} = 1 + \mathsf{r}$. The following hold.

1. (**Reflected and transmitted waves**) If $F : \mathbb{R} \to \mathbb{R}$ is twice continuously differentiable, then
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \begin{cases} F(t - \frac{x}{c_1}) & \\ \ + \mathsf{r}\,F(t + \frac{x}{c_1}) & (x \le 0) \\ \mathsf{t}\,F(t - \frac{x}{c_2}) & (x \ge 0) \end{cases}
   \end{aligned}
   $$
   is a solution. Conversely, if $F, G, H : \mathbb{R} \to \mathbb{R}$ are twice continuously differentiable, the function equal to $F(t - x/c_1) + G(t + x/c_1)$ for $x \le 0$ and to $H(t - x/c_2)$ for $x \ge 0$ is a solution, and $F = G = H = 0$ at all numbers below some real number, then $G = \mathsf{r}F$ and $H = \mathsf{t}F$.
2. (**Splitting of the energy**) We have $-1 < \mathsf{r} < 1$, $0 < \mathsf{t} < 2$ and
   $$
   Z_1\mathsf{r}^2 + Z_2\mathsf{t}^2 = Z_1.
   $$
   If $F'$ vanishes outside $[t_1, t_2]$, then for the solution in (1) the energy, the integral of $\frac12\rho_i(\partial_t u)^2 + \frac12p_i(\partial_1 u)^2$, equals $Z_1\int F'^2$ on $x \le 0$ and $0$ on $x \ge 0$ when $t \le t_1$, and equals $Z_1\mathsf{r}^2\int F'^2$ on $x \le 0$ and $Z_2\mathsf{t}^2\int F'^2$ on $x \ge 0$ when $t \ge t_2$. The integrals are over $[t_1, t_2]$.
3. (**Extreme cases and shape**) $\mathsf{r} = 0$ if and only if $Z_1 = Z_2$, and $\mathsf{r} > 0$ if and only if $Z_1 > Z_2$. For fixed $Z_1$, as $Z_2$ grows without bound $\mathsf{r}$ tends to $-1$ and $\mathsf{t}$ to $0$, and as $Z_2$ tends to $0$, $\mathsf{r}$ tends to $1$ and $\mathsf{t}$ to $2$. An incoming wave occupying an interval of length $\ell$ becomes a transmitted wave occupying an interval of length $\ell c_2/c_1$.
4. (**A layer in between**) Let $\rho_3, p_3 > 0$, $c_3 = \sqrt{p_3/\rho_3}$, $Z_3 = \sqrt{\rho_3p_3}$, $L > 0$, $\omega > 0$ and $\theta = \omega L/c_2$. Consider solutions for which the coefficients on $x < 0$, $0 < x < L$, $x > L$ are those with index $1$, $2$, $3$ respectively and the conditions above hold at $x = 0$ and $x = L$. A solution equal to $\cos(\omega(t - x/c_1))$ for $x \le 0$ and of the form $W(t - (x - L)/c_3)$ with $W$ twice continuously differentiable for $x \ge L$, that is, a **solution without reflected wave**, exists if and only if
   $$
   \begin{aligned}
   &(\sin\theta = 0\text{ or }Z_2^2 = Z_1Z_3)\text{ and} \\
   &(\cos\theta = 0\text{ or }Z_1 = Z_3).
   \end{aligned}
   $$
   In particular there is no reflected wave if $Z_2 = \sqrt{Z_1Z_3}$ and $L = \pi c_2/(2\omega)$ (a quarter of the wavelength in the layer), and then $W(t) = \frac{Z_1}{Z_2}\sin\omega t$.
5. (**General initial data**) Let $f, g : \mathbb{R} \to \mathbb{R}$ be continuous and, on each of $x \le 0$ and $x \ge 0$, let $f$ be twice and $g$ once continuously differentiable. A solution $u$ with $u(x, 0) = f(x)$, $\partial_t u(x, 0) = g(x)$ for all $x$ exists if and only if
   $$
   \begin{aligned}
   p_1f'(0-) &= p_2f'(0+), \\
   p_1g'(0-) &= p_2g'(0+), \\
   c_1^2f''(0-) &= c_2^2f''(0+),
   \end{aligned} \qquad (\ast)
   $$
   and then it is unique. With $\mathsf{g}(x) = \int_0^x g$ and, for $s \ge 0$,
   $$
   \begin{aligned}
   A(s) &= \tfrac12\bigl(f(-c_1s) \\
   &\qquad - \mathsf{g}(-c_1s)/c_1\bigr), \\
   C(s) &= \tfrac12\bigl(f(c_2s) \\
   &\qquad + \mathsf{g}(c_2s)/c_2\bigr),
   \end{aligned}
   $$
   the value at the interface for $t \ge 0$ is
   $$
   u(0, t) = \frac{2Z_1A(t) + 2Z_2C(t)}{Z_1 + Z_2}.
   $$
:::

## 직관

가는 줄과 굵은 줄을 묶고 가는 쪽을 흔들면, 매듭에서 파동의 일부가 되돌아옵니다. 매듭에서 지켜야 할 것은 두 가지입니다. 줄이 끊어지지 않아야 하므로 높이가 이어지고, 매듭에는 질량이 없으므로 양쪽에서 당기는 힘 $p\,\partial_1 u$가 같습니다. 두 매질의 성질이 다르면 들어오는 파동 하나와 지나가는 파동 하나로는 대개 두 조건을 함께 맞출 수 없고, 되돌아오는 파동이 있어야 합니다.

한쪽으로 가는 파동에서 힘의 크기와 줄의 속도의 크기의 비는 그 매질의 임피던스 $Z$입니다. 두 쪽의 $Z$가 같으면 매듭은 아무것도 알아채지 못하고 반사가 없습니다. 속도 $c$가 달라도 그렇습니다. $Z_2$가 아주 크면 벽에 묶은 것과 같아 뒤집혀 돌아오고, 아주 작으면 끝이 자유로운 줄처럼 그대로 돌아옵니다.

안경이나 렌즈의 코팅은 (4)의 층과 같은 생각을 씁니다. 층의 앞면과 뒷면에서 생긴 두 반사가 서로를 지우도록 층의 두께와 임피던스를 고릅니다. 두 반사가 정확히 지워지는 것은 두께에 맞는 특별한 진동수에서뿐입니다.

:::figure{name="reflection-and-transmission-of-waves" alt="경계의 왼쪽에는 뒤집힌 낮은 반사파가, 오른쪽에는 너비가 절반인 투과파가 있다. 아래 막대는 에너지의 9분의 1이 반사되고 9분의 8이 투과된 것을 나타낸다."}
$Z_1 = c_1 = 1$로 두고 왼쪽에서 높이가 약 $1$인 파동을 보냅니다. 처음 값은 장력이 같은 두 줄의 예시($Z_2 = 2$, $c_2 = \frac12$)입니다. 임피던스의 비를 바꾸면 반사파의 부호와 크기가 달라지고, 속도의 비만 바꾸면 반사파는 그대로이고 투과파의 너비만 달라집니다. 막대는 에너지가 나뉘는 비율입니다.
:::

## 증명

:::idea
각 반직선에서 해는 두 파동의 합이다. 이어지는 조건 두 개는 경계로 들어오는 두 파동으로 나가는 두 파동을 정하는 일차 연립방정식이다.
:::

:::hint
$p_i/c_i = Z_i$이므로 힘의 조건은 도함수의 일차식이 된다. 그것을 한 번 적분한다.
:::

:::hint
(5)에서는 처음 값이 $A$, $C$를 $s \ge 0$에서, 나머지 두 함수를 $s \le 0$에서 정한다. 경계의 조건으로 나머지 반쪽을 정하고 $s = 0$에서 이계도함수까지 이어지는지 본다.
:::

:::proof
**(1).** 각 반직선에서 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (1)에 의해 방정식이 성립한다. $F(t - x/c_1) + G(t + x/c_1)$과 $H(t - x/c_2)$로 된 함수가 해일 조건은 모든 $t$에서
$$
\begin{aligned}
&F(t) + G(t) = H(t), \\
&\frac{p_1}{c_1}\bigl(-F'(t) + G'(t)\bigr) \\
&\quad = -\frac{p_2}{c_2}H'(t)
\end{aligned} \qquad (1)
$$
이고, 둘째 식은 $Z_1(F' - G') = Z_2H'$이다. $G = \mathsf{r}F$, $H = \mathsf{t}F$이면 $1 + \mathsf{r} = \mathsf{t}$이고 $Z_1(1 - \mathsf{r}) = 2Z_1Z_2/(Z_1 + Z_2) = Z_2\mathsf{t}$이므로 둘 다 성립한다. 거꾸로 (1)이 성립하면 $H' = F' + G'$을 넣어 $(Z_1 + Z_2)G' = (Z_1 - Z_2)F'$을 얻고, $G - \mathsf{r}F$는 상수이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)). 충분히 작은 수에서 $0$이므로 $G = \mathsf{r}F$이고 $H = F + G = \mathsf{t}F$이다.

**(2).** $Z_1, Z_2 > 0$이므로 $|Z_1 - Z_2| < Z_1 + Z_2$이고 $0 < 2Z_1 < 2(Z_1 + Z_2)$이다. 또
$$
\begin{aligned}
&Z_1\mathsf{r}^2 + Z_2\mathsf{t}^2 \\
&\quad = \frac{Z_1\bigl((Z_1 - Z_2)^2 + 4Z_1Z_2\bigr)}{(Z_1 + Z_2)^2} \\
&\quad = Z_1
\end{aligned}
$$
이다. $K(t \mp x/c_i)$ 꼴의 한 파동에서는 $p_i/c_i^2 = \rho_i$이므로 $\frac12\rho_iK'^2 + \frac12p_iK'^2/c_i^2 = \rho_iK'^2$이고, 치환 적분과 $\rho_ic_i = Z_i$에 의해 그 에너지는 $Z_i$와 $K'^2$의 적분의 곱이다. $t \le t_1$이면 $x < 0$에서 $F'(t + x/c_1) = 0$이고 $x > 0$에서 $F'(t - x/c_2) = 0$이므로 들어오는 파동만 남고, $x \le 0$에서 $t - x/c_1$은 $t$ 이상의 모든 수를 지나므로 $[t_1, t_2]$를 모두 지난다. $t \ge t_2$이면 $x < 0$에서 $F'(t - x/c_1) = 0$이고, 반사파와 투과파의 인수는 $t$ 이하의 모든 수를 지난다.

**(3).** 처음 두 문장은 $\mathsf{r}$의 분자의 부호이고, 극한은 $\mathsf{r} = (Z_1/Z_2 - 1)/(Z_1/Z_2 + 1)$, $\mathsf{t} = 1 + \mathsf{r}$에서 나온다. $F$가 길이 $d$인 시간 구간에 걸치면 들어오는 파동은 길이 $c_1d$, 투과파는 길이 $c_2d$인 공간 구간에 걸친다.

**(4).** $0 \le x \le L$의 해는 $M_1(t - x/c_2) + M_2(t + x/c_2)$ 꼴이다. $x = 0$에서의 값 $\cos\omega t$와 힘 $-p_1\cdot\bigl(-\frac{\omega}{c_1}\bigr)\sin\omega t = Z_1\omega\sin\omega t$를 주면 $M_1 + M_2$와 $M_2' - M_1'$이 정해지므로 $M_1$, $M_2$는 서로 반대인 상수를 빼고 정해지고, 층에서의 해는 하나뿐이다. 그것은
$$
\begin{aligned}
u(x, t) &= \cos\omega t\,\cos\frac{\omega x}{c_2} \\
&\quad + \frac{Z_1}{Z_2}\sin\omega t\,\sin\frac{\omega x}{c_2}
\end{aligned}
$$
이다. 이 식은 방정식을 만족하고, $x = 0$에서 값이 $\cos\omega t$, 힘이 $p_2\cdot\frac{Z_1}{Z_2}\cdot\frac{\omega}{c_2}\sin\omega t = Z_1\omega\sin\omega t$이기 때문이다. $x = L$에서 높이가 이어지려면
$$
W(t) = \cos\theta\cos\omega t + \frac{Z_1}{Z_2}\sin\theta\sin\omega t
$$
여야 하고, 오른쪽의 힘은 $-Z_3W'(t)$이다. 왼쪽의 힘은 $Z_2\omega\bigl(-\sin\theta\cos\omega t + \frac{Z_1}{Z_2}\cos\theta\sin\omega t\bigr)$이다. 두 힘이 모든 $t$에서 같은 것은 $\sin\omega t$와 $\cos\omega t$의 계수가 각각 같은 것, 곧
$$
\begin{aligned}
Z_3\cos\theta &= Z_1\cos\theta, \\
\frac{Z_1Z_3}{Z_2}\sin\theta &= Z_2\sin\theta
\end{aligned}
$$
와 같다. 이것이 진술의 조건이다. $\theta = \frac{\pi}{2}$이면 첫 식은 늘 성립하고 둘째 식은 $Z_2^2 = Z_1Z_3$이다.

**(5).** *필요.* 해 $u$가 있으면 $u(0, t)$는 $t$의 함수로 두 번 연속미분가능하고, 그 이계도함수는 양쪽 방정식에 의해 $c_1^2\,\partial_1\partial_1 u(0-, t) = c_2^2\,\partial_1\partial_1 u(0+, t)$이다. $t = 0$에서 셋째 조건이 나온다. $p_1\,\partial_1 u(0-, t) = p_2\,\partial_1 u(0+, t)$에 $t = 0$을 넣으면 첫째 조건이고, $t$로 미분하고 $\partial_t\partial_1 u = \partial_1\partial_t u$를 쓴 뒤 $t = 0$을 넣으면 둘째 조건이다.

*해의 꼴.* 파동방정식의 일반해의 (2)를 두 열린 반평면에 쓰면, 해는 두 번 연속미분가능한 $A, B, C, D : \mathbb{R} \to \mathbb{R}$로
$$
\begin{aligned}
x \le 0 :\ &A(t - x/c_1) \\
&\ + B(t + x/c_1), \\
x \ge 0 :\ &C(t + x/c_2) \\
&\ + D(t - x/c_2)
\end{aligned} \qquad (2)
$$
로 적힌다($x = 0$에서는 연속에 의해). 거꾸로 이런 함수가 초깃값이 $f$, $g$인 해인 것은 다음 둘이 성립하는 것과 같다. 첫째, 처음 값: $s \ge 0$에서
$$
\begin{aligned}
A(s) + B(-s) &= f(-c_1s), \\
A'(s) + B'(-s) &= g(-c_1s), \\
C(s) + D(-s) &= f(c_2s), \\
C'(s) + D'(-s) &= g(c_2s)
\end{aligned}
$$
이다. 둘째, 경계: 모든 $t$에서
$$
\begin{aligned}
A + B &= C + D, \\
Z_1(B' - A') &= Z_2(C' - D')
\end{aligned} \qquad (3)
$$
이다. $A$에 상수를 더하고 $B$에서 빼도, $C$와 $D$에서 그렇게 해도 (2)의 함수는 같으므로 $A(0) = B(0)$, $C(0) = D(0)$이라 해도 된다. 그러면 처음 값의 조건은 적분해서
$$
\begin{aligned}
2A(s) &= \bigl(f - \tfrac{1}{c_1}\mathsf{g}\bigr)(-c_1s), \\
2B(-s) &= \bigl(f + \tfrac{1}{c_1}\mathsf{g}\bigr)(-c_1s), \\
2C(s) &= \bigl(f + \tfrac{1}{c_2}\mathsf{g}\bigr)(c_2s), \\
2D(-s) &= \bigl(f - \tfrac{1}{c_2}\mathsf{g}\bigr)(c_2s)
\end{aligned} \qquad (4)
$$
($s \ge 0$)와 같다. 네 함수의 $0$에서의 값은 모두 $\frac12f(0)$이므로 (3)의 둘째 식은 $Z_1(B - A) = Z_2(C - D)$와 같다. 첫 식과 함께 풀면 $t \ge 0$에서
$$
\begin{aligned}
B &= \frac{(Z_1 - Z_2)A + 2Z_2C}{Z_1 + Z_2}, \\
D &= \frac{2Z_1A + (Z_2 - Z_1)C}{Z_1 + Z_2}
\end{aligned} \qquad (5)
$$
이고, $t \le 0$에서는 $A$, $C$를 $B$, $D$로 적는, (5)에서 $A$와 $B$, $C$와 $D$를 맞바꾼 식이다. 그러므로 네 함수는 $f$, $g$로 정해지고, 해는 많아야 하나이다. $t \ge 0$에서 $u(0, t) = A(t) + B(t)$에 (5)를 넣으면 진술의 식이다.

*충분.* $(\ast)$가 성립한다고 하고 (4), (5)와 그 맞바꾼 식으로 $A$, $B$, $C$, $D$를 정한다. 각 함수는 $s \ge 0$과 $s \le 0$에서 두 번 연속미분가능하고 $0$에서 값이 이어진다. 이제 $0$에서 일계와 이계도함수가 이어지는지만 보면 된다. $f_1 = c_1f'(0-)$, $f_2 = c_2f'(0+)$라 하면 $Z_1c_1 = p_1$, $Z_2c_2 = p_2$이므로 첫째 조건은 $Z_1f_1 = Z_2f_2$이다. (4)에서 $0$의 한쪽 미분계수는
$$
\begin{aligned}
2A' &= g(0) - f_1, & 2B' &= g(0) + f_1, \\
2C' &= g(0) + f_2, & 2D' &= g(0) - f_2
\end{aligned}
$$
이다. 이 네 수는 (3)의 두 식을 미분한 $A' + B' = C' + D'$과 $Z_1(B' - A') = Z_2(C' - D')$을 만족한다. 이 두 식은 $A'$, $C'$으로 $B'$, $D'$을, 또 $B'$, $D'$으로 $A'$, $C'$을 하나로 정하므로, (5)와 그 맞바꾼 식에서 나오는 다른 쪽 미분계수도 같은 수이다. 이계도함수에서는 $g(0)$의 구실을 $c_1^2f''(0-) = c_2^2f''(0+)$가, $f_1$, $f_2$의 구실을 $c_1g'(0-)$, $c_2g'(0+)$가 한다. 부호는 $A''$과 $D''$에서 $c_ig'$ 앞이 음수이고 $B''$과 $C''$에서 양수여서 앞과 같고, 필요한 식 $Z_1c_1g'(0-) = Z_2c_2g'(0+)$는 둘째 조건이다. 따라서 네 함수는 $\mathbb{R}$에서 두 번 연속미분가능하고 (2)는 해이다.
:::

## 예시와 반례

:::example[장력이 같은 두 줄]
$p_1 = p_2$이면 $Z_i = p_1/c_i$이므로 $\mathsf{r} = (c_2 - c_1)/(c_2 + c_1)$, $\mathsf{t} = 2c_2/(c_1 + c_2)$입니다. $c_1 = 1$, $c_2 = \frac12$이면(오른쪽이 네 배 무거운 줄) $\mathsf{r} = -\frac13$, $\mathsf{t} = \frac23$입니다. 높이 $1$의 파동은 높이 $\frac13$인 뒤집힌 반사파와, 너비가 절반이고 높이가 $\frac23$인 투과파로 나뉩니다. 에너지로는 $\frac19$이 돌아오고 $\frac89$가 지나갑니다.
:::

:::example[높이가 더 커지는 투과파]
$Z_1 > Z_2$이면 $\mathsf{t} > 1$입니다. $Z_1 = 3$, $Z_2 = 1$이면 $\mathsf{t} = \frac32$이고 투과파는 들어온 파동보다 높습니다. 에너지는 늘지 않습니다. 투과한 에너지의 비율은 $Z_2\mathsf{t}^2/Z_1 = \frac34$이고 반사한 비율은 $\mathsf{r}^2 = \frac14$입니다. 가벼운 줄은 같은 에너지로 더 크게 흔들립니다.
:::

:::counterexample[속도가 다르면 반드시 반사한다는 추측]
$\rho_1 = 1$, $p_1 = 1$, $\rho_2 = \frac12$, $p_2 = 2$라 하면 $c_1 = 1$, $c_2 = 2$로 속도가 다르지만 $Z_1 = Z_2 = 1$이고 $\mathsf{r} = 0$입니다. 파동은 너비가 두 배로 늘어날 뿐 되돌아오지 않습니다. 거꾸로 $\rho_1 = p_1 = 1$, $\rho_2 = p_2 = 3$이면 속도는 둘 다 $1$이지만 $\mathsf{r} = -\frac12$입니다. 반사를 정하는 것은 속도가 아니라 임피던스입니다.
:::

## 확인 질문

:::check[오른쪽에서 온 파동의 반사 계수와 투과 계수는 무엇입니까? 왼쪽에서 온 것과 어떻게 다릅니까?]
첨자를 바꾸면 되므로 $(Z_2 - Z_1)/(Z_1 + Z_2) = -\mathsf{r}$와 $2Z_2/(Z_1 + Z_2) = 1 - \mathsf{r}$입니다. 반사 계수는 부호만 다르므로 반사하는 에너지의 비율은 어느 쪽에서 와도 같습니다. 증명의 식 (5)에서 $C$ 앞의 계수가 이 둘입니다.
:::

:::check[$Z_1 = Z_3$인 두 매질 사이에 임피던스가 다른 층을 끼웠습니다. 반사가 없는 진동수가 있습니까?]
있습니다. $Z_1 = Z_3$이면 (4)의 둘째 괄호는 늘 성립하고, $Z_2 \ne Z_1$이므로 첫째 괄호는 $\sin\theta = 0$입니다. $\omega L/c_2$가 $\pi$의 자연수 배, 곧 $L$이 층에서의 반파장의 자연수 배인 진동수에서 반사가 없습니다.
:::
