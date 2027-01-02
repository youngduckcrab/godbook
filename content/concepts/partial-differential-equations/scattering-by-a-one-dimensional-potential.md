---
title: 1차원 퍼텐셜의 투과와 반사
title_en: Transmission and Reflection by a One-Dimensional Potential
aliases: [투과 계수와 반사 계수, 1차원 산란, 계단 퍼텐셜, 확률흐름의 보존, one-dimensional scattering, transmission and reflection coefficients, potential step]
kind: theorem
field: partial-differential-equations
msc: ["81U05", "34L25", "34L40"]
level: grad
summary: 양쪽 끝에서 상수가 되는 퍼텐셜에 평면파를 보내면 일부는 지나가고 일부는 되돌아온다. 투과 진폭과 반사 진폭이 하나로 정해진다는 것, 투과 계수와 반사 계수의 합이 1 이라는 것, 어느 쪽에서 보내도 투과 계수가 같다는 것을 상미분방정식만으로 증명한다.
requires: [schrodinger-equation-and-probability-current, piecewise-c1-function, derivative-of-complex-valued-function, linear-equation-of-order-n, derivative-and-monotonicity, mean-value-theorem]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "2장, The step potential (pp.24–29), 식 (6)–(32)"
    checked: original
    note: "(6)의 계단 퍼텐셜의 반사 진폭 (12)와 투과 진폭 (13)을 이어 붙이는 조건으로 계산하고, 반사 계수 (16)과 투과 계수 (17)에서 R + T = 1 을 확인한다(p.26). 두 계수를 확률흐름의 비로 얻는 계산은 p.27 에 있다. 높이보다 낮은 에너지에서 R = 1 이라는 계산과 계단 안으로 스며드는 파동(evanescent wave)은 pp.28–29 에 있다. 출처는 질량과 플랑크 상수를 남겨 두고, 이 항목은 둘을 없앤 방정식을 쓴다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[31.2] (p.151), 식 (31.12)–(31.14)"
    checked: original
    note: "들어오는 진폭과 나가는 진폭의 제곱의 합이 같다는 것과, 1차원에서 왼쪽에서 오른쪽으로의 투과가 오른쪽에서 왼쪽으로의 투과와 같다는 것을 말한다. 이 항목의 (3), (4)와 같은 내용이다. 일반의 퍼텐셜에 대한 (1)–(5)의 진술의 꼴과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**퍼텐셜과 해.** $V : \mathbb{R} \to \mathbb{R}$가 모든 유계 닫힌구간에서 [[piecewise-c1-function|조각마다 연속]]이고, 실수 $V_-$, $V_+$와 $a > 0$이 있어 $x \le -a$이면 $V(x) = V_-$, $x \ge a$이면 $V(x) = V_+$라 하자. $E$는 실수이다. 함수 $\psi : \mathbb{R} \to \mathbb{C}$가 방정식
$$
-\tfrac12\psi'' + V\psi = E\psi
$$
의 **해**라는 것은 $\psi$가 [[derivative-of-complex-valued-function|연속미분가능]]하고, $V$가 연속인 모든 점에서 $\psi'$이 미분가능하며 그 점에서 위의 식이 성립한다는 뜻이다. $V$가 뛰는 점에서는 $\psi$와 $\psi'$이 이어지는 것만 요구한다.

두 해 $\varphi$, $\psi$에 대하여 $\operatorname{Wr}(\varphi, \psi) = \varphi\psi' - \varphi'\psi$로 쓰고, 해 $\psi$의 [[schrodinger-equation-and-probability-current|확률흐름]]을
$$
\mathfrak{j}_\psi = \operatorname{Im}(\overline{\psi}\psi')
$$
로 쓴다. 줄여서 **흐름**이라고도 한다. $E > V_-$이면 $k_- = \sqrt{2(E - V_-)}$, $E > V_+$이면 $k_+ = \sqrt{2(E - V_+)}$로 둔다.

다음이 성립한다.

1. (해 공간과 보존량) $x_0$이 실수이고 $c_0, c_1 \in \mathbb{C}$이면 $\psi(x_0) = c_0$, $\psi'(x_0) = c_1$인 해가 정확히 하나 있다. 따라서 해 전체는 $\mathbb{C}$ 위의 2차원 벡터공간이다. $\psi$가 해이면 $\overline{\psi}$도 해이다. $\operatorname{Wr}(\varphi, \psi)$와 $\mathfrak{j}_\psi$는 $x$에 따르지 않는 상수이고, $\varphi$와 $\psi$가 일차종속인 것은 정확히 $\operatorname{Wr}(\varphi, \psi) = 0$일 때이다.
2. (**투과 진폭과 반사 진폭**) $E > V_-$이고 $E > V_+$이면, 복소수 $\mathsf{t}$, $\mathsf{r}$가 있어
   $$
   \begin{aligned}
   &\psi(x) = e^{ik_-x} + \mathsf{r}e^{-ik_-x} \\
   &\qquad (x \le -a), \\
   &\psi(x) = \mathsf{t}e^{ik_+x} \quad (x \ge a)
   \end{aligned}
   $$
   인 해 $\psi$가 정확히 하나 있다. $\mathsf{t}$와 $\mathsf{r}$도 하나로 정해진다.
3. (**R + T = 1**) (2)에서 **투과 계수** $T = \frac{k_+}{k_-}|\mathsf{t}|^2$와 **반사 계수** $R = |\mathsf{r}|^2$에 대하여
   $$
   R + T = 1, \quad T > 0
   $$
   이다.
4. (어느 쪽에서 보내도 같다) (2)의 가정에서, $x \ge a$이면 $e^{-ik_+x} + \mathsf{r}'e^{ik_+x}$이고 $x \le -a$이면 $\mathsf{t}'e^{-ik_-x}$인 해도 정확히 하나 있고
   $$
   k_+\mathsf{t} = k_-\mathsf{t}', \quad \mathsf{r}' = -\overline{\mathsf{r}}\,\frac{\mathsf{t}}{\overline{\mathsf{t}}}
   $$
   이다. 따라서 오른쪽에서 보낸 파동의 투과 계수 $\frac{k_-}{k_+}|\mathsf{t}'|^2$과 반사 계수 $|\mathsf{r}'|^2$은 (3)의 $T$, $R$와 같다.
5. (모두 되돌아오는 에너지) $V_- < E < V_+$이고 $k' = \sqrt{2(V_+ - E)}$라 하자. 유계인 해 전체는 1차원이고, 그 가운데 $x \le -a$에서 $e^{ik_-x} + \mathsf{r}e^{-ik_-x}$ 꼴인 것이 정확히 하나 있다. 이 해는 어떤 $C \ne 0$에 대하여 $x \ge a$에서 $Ce^{-k'x}$이고, $|\mathsf{r}| = 1$이다.
6. (**계단**) $V_0$이 실수이고 $V(x) = 0$ ($x \le 0$), $V(x) = V_0$ ($x > 0$)이라 하자. $E > 0$이고 $E > V_0$이면 $k_- = \sqrt{2E}$, $k_+ = \sqrt{2(E - V_0)}$이고
   $$
   \begin{aligned}
   \mathsf{r} &= \frac{k_- - k_+}{k_- + k_+}, \quad \mathsf{t} = \frac{2k_-}{k_- + k_+}, \\
   T &= \frac{4k_-k_+}{(k_- + k_+)^2}
   \end{aligned}
   $$
   이다. $0 < E < V_0$이면 (5)의 $\mathsf{r}$는 $\dfrac{k_- - ik'}{k_- + ik'}$이다.
:::

:::english
Let $V : \mathbb{R} \to \mathbb{R}$ be piecewise continuous on every bounded closed interval, with $V = V_-$ for $x \le -a$ and $V = V_+$ for $x \ge a$, and let $E$ be real. A **solution** of $-\frac12\psi'' + V\psi = E\psi$ is a continuously differentiable $\psi : \mathbb{R} \to \mathbb{C}$ that satisfies the equation wherever $V$ is continuous. Write $\operatorname{Wr}(\varphi, \psi) = \varphi\psi' - \varphi'\psi$, call $\mathfrak{j}_\psi = \operatorname{Im}(\overline{\psi}\psi')$ the **probability current**, and put $k_\pm = \sqrt{2(E - V_\pm)}$ when $E > V_\pm$.

1. A solution is determined by $\psi(x_0)$ and $\psi'(x_0)$, which may be prescribed; the solutions form a complex vector space of dimension 2, closed under conjugation. $\operatorname{Wr}(\varphi, \psi)$ and $\mathfrak{j}_\psi$ are constant, and $\varphi, \psi$ are linearly dependent exactly when $\operatorname{Wr}(\varphi, \psi) = 0$.
2. (**Amplitudes**) If $E > V_-$ and $E > V_+$, exactly one solution equals $e^{ik_-x} + \mathsf{r}e^{-ik_-x}$ for $x \le -a$ and $\mathsf{t}e^{ik_+x}$ for $x \ge a$ with some complex $\mathsf{t}$, $\mathsf{r}$; these numbers are unique.
3. With the **transmission coefficient** $T = \frac{k_+}{k_-}|\mathsf{t}|^2$ and the **reflection coefficient** $R = |\mathsf{r}|^2$ one has $R + T = 1$ and $T > 0$.
4. Exactly one solution equals $e^{-ik_+x} + \mathsf{r}'e^{ik_+x}$ for $x \ge a$ and $\mathsf{t}'e^{-ik_-x}$ for $x \le -a$; moreover $k_+\mathsf{t} = k_-\mathsf{t}'$ and $\mathsf{r}' = -\overline{\mathsf{r}}\,\mathsf{t}/\overline{\mathsf{t}}$. Hence the coefficients for a wave sent from the right are the same $T$ and $R$.
5. If $V_- < E < V_+$ and $k' = \sqrt{2(V_+ - E)}$, the bounded solutions form a space of dimension 1, exactly one of them has the form $e^{ik_-x} + \mathsf{r}e^{-ik_-x}$ for $x \le -a$; it equals $Ce^{-k'x}$ with $C \ne 0$ for $x \ge a$, and $|\mathsf{r}| = 1$.
6. (**Step**) Let $V = 0$ for $x \le 0$ and $V = V_0$ for $x > 0$. If $E > 0$ and $E > V_0$, then $\mathsf{r} = \frac{k_- - k_+}{k_- + k_+}$, $\mathsf{t} = \frac{2k_-}{k_- + k_+}$ and $T = \frac{4k_-k_+}{(k_- + k_+)^2}$. If $0 < E < V_0$, the number $\mathsf{r}$ of (5) is $\frac{k_- - ik'}{k_- + ik'}$.
:::

## 직관

굵기가 다른 두 줄을 묶고 가는 쪽에서 파동을 보내면, 이음매에서 일부는 넘어가고 일부는 되돌아옵니다. 퍼텐셜이 바뀌는 곳은 양자역학의 파동에게 그런 이음매입니다. 이음매에서 지킬 것은 두 가지, $\psi$가 끊어지지 않는 것과 꺾이지 않는 것뿐입니다.

공식을 몰라도 되는 부분이 많습니다. 퍼텐셜이 가운데에서 아무리 복잡해도 흐름 $\mathfrak{j}$는 어디서나 같습니다. 왼쪽 끝에서 잰 흐름은 "들어온 몫에서 되돌아간 몫을 뺀 것"이고 오른쪽 끝에서 잰 흐름은 "지나간 몫"이므로, 둘을 같다고 놓은 식이 바로 $R + T = 1$입니다. $T$의 정의에 $\frac{k_+}{k_-}$가 붙는 까닭도 여기에 있습니다. 흐름은 진폭의 제곱에 $k$를 곱한 것이기 때문입니다.

고전역학의 공과 다른 점이 둘 있습니다. 에너지가 계단보다 높아도 일부가 되돌아오고, 계단이 아래로 내려가는 곳에서도 되돌아옵니다. 그리고 에너지가 계단보다 낮으면 모두 되돌아오지만, 계단 안쪽으로 $e^{-k'x}$만큼 스며든 부분이 남습니다.

여기서 $T$와 $R$는 평면파 하나로 정한 수입니다. 평면파는 제곱해서 적분할 수 없으므로 입자 하나의 상태가 아닙니다. 파동 묶음을 보냈을 때 지나갈 확률이 $T$에 가깝다는 것은 이 항목에서 증명하지 않습니다.

## 증명

:::idea
오른쪽 끝에서 원하는 모양 $e^{ik_+x}$를 놓고 왼쪽으로 풀어 나간다. 왼쪽 끝에 도착하면 $\alpha e^{ik_-x} + \beta e^{-ik_-x}$가 되어 있다. 흐름이 보존되므로 $\alpha$는 $0$일 수 없고, $\alpha$로 나누면 된다.
:::

:::hint
$\overline{\psi}\psi' - \overline{\psi}'\psi = 2i\,\mathfrak{j}_\psi$이다. 그래서 론스키안 하나만 상수임을 보이면 된다.
:::

:::hint
(4)에서는 왼쪽에서 보낸 해와 오른쪽에서 보낸 해의 론스키안을 양쪽 끝에서 계산한다. 그다음 한쪽을 켤레로 바꾸어 한 번 더 한다.
:::

:::proof
**1의 증명.** $x_0$을 품는 구간 $[-b, b]$($b > a$)를 잡고, $V$가 그 위에서 점 $-b = x_1 < x_2 < \dots < x_m = b$에 대해 조각마다 연속이라 하자. 닫힌 조각 $[x_i, x_{i+1}]$마다 열린 조각에서 $V$와 같은 연속함수 $V_i$가 있다. 그 조각에서 실계수 방정식 $y'' - 2(V_i - E)y = 0$의 초깃값 문제는 조각의 어느 점에서 초깃값을 주어도 해가 정확히 하나이다([[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (i)). 계수가 실수이므로 실수부와 허수부를 따로 풀면 복소수 초깃값에서도 그렇다. $x_0$이 든 조각에서 시작하여 끝점에서의 값과 미분계수를 이웃 조각의 초깃값으로 넘겨 가면 $[-b, b]$에서 연속미분가능한 $\psi$를 얻는다. $V$가 연속인 점이 분할점 $x_i$이면 양쪽 조각의 $V_{i-1}(x_i)$, $V_i(x_i)$가 모두 $V(x_i)$이므로 $\psi'$의 양쪽 미분계수가 같고, 그 점에서도 방정식이 성립한다. 거꾸로 해를 조각에 제한하면 열린 조각에서 $\psi'' = 2(V_i - E)\psi$이고, 오른쪽이 닫힌 조각까지 연속이므로 [[mean-value-theorem|평균값 정리]]에 의해 $\psi'$은 끝점에서도 한쪽 미분계수를 가지며 그 값은 오른쪽의 값이다. 곧 조각마다의 방정식의 해이므로 초깃값으로 정해진다. $b$를 늘려 가면 $\mathbb{R}$ 전체의 해가 정확히 하나 나온다.

따라서 해 $\psi$를 $(\psi(x_0), \psi'(x_0))$으로 보내는 사상은 해 전체에서 $\mathbb{C}^2$으로의 선형 전단사이다. $V$와 $E$가 실수이므로 방정식의 켤레를 취하면 $\overline{\psi}$도 해이다.

$W = \operatorname{Wr}(\varphi, \psi)$는 연속이고, $V$가 연속인 점에서
$$
\begin{aligned}
W' &= \varphi\psi'' - \varphi''\psi \\
&= 2(V - E)(\varphi\psi - \varphi\psi) = 0
\end{aligned}
$$
이다. 유계 구간마다 유한 개의 점을 빼고 도함수가 $0$인 연속함수이므로 $W$는 상수이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 조각마다 실수부와 허수부에 쓴다). $\operatorname{Wr}(\overline{\psi}, \psi) = \overline{\psi}\psi' - \overline{\overline{\psi}\psi'} = 2i\,\mathfrak{j}_\psi$이므로 $\mathfrak{j}_\psi$도 상수이다. $W = 0$인 것은 $\mathbb{C}^2$의 두 벡터 $(\varphi, \varphi')(x_0)$, $(\psi, \psi')(x_0)$의 행렬식이 $0$인 것이고, 이것은 두 벡터가, 따라서 $\varphi$와 $\psi$가 일차종속이라는 것이다.

**준비.** 어떤 구간에서 $V$가 상수 $v$이고 $E > v$, $k = \sqrt{2(E - v)}$이면 거기서 해는 $\alpha e^{ikx} + \beta e^{-ikx}$ 꼴이다. 두 지수함수의 론스키안이 $-2ik \ne 0$이기 때문이다. 이때
$$
\begin{aligned}
&\overline{\psi}\psi' = ik\bigl(|\alpha|^2 - |\beta|^2\bigr) \\
&\quad + ik\bigl(\alpha\overline{\beta}e^{2ikx} - \overline{\alpha}\beta e^{-2ikx}\bigr)
\end{aligned}
$$
이고 둘째 항은 $ik$에 순허수를 곱한 실수이므로
$$
\mathfrak{j}_\psi = k\bigl(|\alpha|^2 - |\beta|^2\bigr) \quad (\dagger)
$$
이다. $E < v$이고 $k' = \sqrt{2(v - E)}$이면 해는 $\alpha e^{k'x} + \beta e^{-k'x}$ 꼴이다.

**2의 증명.** (1)에 의해 $x \ge a$에서 $e^{ik_+x}$인 해 $\chi$가 하나 있다. $x \le -a$에서 $\chi = \alpha e^{ik_-x} + \beta e^{-ik_-x}$라 하자. $\mathfrak{j}_\chi$를 양쪽 끝에서 $(\dagger)$로 계산하면
$$
k_-\bigl(|\alpha|^2 - |\beta|^2\bigr) = k_+ > 0
$$
이므로 $\alpha \ne 0$이다. $\psi = \chi/\alpha$는 $\mathsf{t} = 1/\alpha$, $\mathsf{r} = \beta/\alpha$로 (2)의 꼴이다. 거꾸로 (2)의 꼴인 해는 $x \ge a$에서 $\mathsf{t}\chi$와 같으므로 어디서나 $\mathsf{t}\chi$이고, 왼쪽 끝에서 $e^{ik_-x}$의 계수를 비교하면 $\mathsf{t}\alpha = 1$이다. 따라서 하나뿐이다.

**3의 증명.** (2)의 $\psi$의 흐름을 $(\dagger)$로 양쪽 끝에서 계산하면 $k_-(1 - |\mathsf{r}|^2) = k_+|\mathsf{t}|^2$이다. $k_-$로 나눈다. $\mathsf{t} = 1/\alpha \ne 0$이므로 $T > 0$이다.

**4의 증명.** $x$를 $-x$로 바꾼 퍼텐셜 $V(-x)$에 (2)를 쓰면 (4)의 해 $\tilde{\psi}$가 하나 있다. $\operatorname{Wr}(e^{ikx}, e^{-ikx}) = -2ik$이고 같은 함수끼리의 론스키안은 $0$이므로, $\operatorname{Wr}(\psi, \tilde{\psi})$를 $x \le -a$와 $x \ge a$에서 계산하면
$$
-2ik_-\mathsf{t}' = -2ik_+\mathsf{t}
$$
이다. $\overline{\psi}$는 $x \le -a$에서 $e^{-ik_-x} + \overline{\mathsf{r}}e^{ik_-x}$, $x \ge a$에서 $\overline{\mathsf{t}}e^{-ik_+x}$이므로 $\operatorname{Wr}(\overline{\psi}, \tilde{\psi})$에서는
$$
-2ik_-\overline{\mathsf{r}}\,\mathsf{t}' = 2ik_+\overline{\mathsf{t}}\,\mathsf{r}'
$$
이다. 앞의 식으로 $k_-\mathsf{t}'$을 $k_+\mathsf{t}$로 바꾸면 $\mathsf{r}' = -\overline{\mathsf{r}}\,\mathsf{t}/\overline{\mathsf{t}}$이다. 끝으로 $\frac{k_-}{k_+}|\mathsf{t}'|^2 = \frac{k_-}{k_+}\cdot\frac{k_+^2}{k_-^2}|\mathsf{t}|^2 = T$이고 $|\mathsf{r}'| = |\mathsf{r}|$이다.

**5의 증명.** $x \ge a$에서 $e^{-k'x}$인 해를 $\chi$라 하자. $\chi$와 $\overline{\chi}$는 $x \ge a$에서 같으므로 $\chi$는 실수값이고 $\mathfrak{j}_\chi = 0$이다. $x \le -a$에서 해는 모두 $\alpha e^{ik_-x} + \beta e^{-ik_-x}$ 꼴이어서 유계이고, $x \ge a$에서 $\alpha e^{k'x} + \beta e^{-k'x}$가 유계인 것은 정확히 $\alpha = 0$일 때이다. 따라서 유계인 해는 정확히 $\chi$의 상수배이다. $x \le -a$에서 $\chi = \alpha e^{ik_-x} + \beta e^{-ik_-x}$라 하면 $(\dagger)$에 의해 $|\alpha| = |\beta|$이고, $\chi \ne 0$이므로 $\alpha \ne 0$이다. $\chi/\alpha$가 구하는 해이고 $C = 1/\alpha$, $|\mathsf{r}| = |\beta/\alpha| = 1$이다.

**6의 증명.** $x = 0$의 양쪽에서 $V$가 상수이므로 (2)의 두 식은 각각 $x \le 0$과 $x \ge 0$에서 성립한다. $\psi$와 $\psi'$이 $0$에서 이어진다는 것은
$$
\begin{aligned}
1 + \mathsf{r} &= \mathsf{t}, \\
k_-(1 - \mathsf{r}) &= k_+\mathsf{t}
\end{aligned}
$$
이다. 이것을 풀면 $\mathsf{r}$와 $\mathsf{t}$가 나오고 $T = \frac{k_+}{k_-}|\mathsf{t}|^2$을 계산한다. $0 < E < V_0$이면 이어지는 조건은 $1 + \mathsf{r} = C$와 $ik_-(1 - \mathsf{r}) = -k'C$이고, $k_-(1 - \mathsf{r}) = ik'(1 + \mathsf{r})$에서 $\mathsf{r} = \frac{k_- - ik'}{k_- + ik'}$이다.
:::

## 예시와 반례

:::example[내려가는 계단에서도 되돌아온다]
$E = \frac12$이고 $V_0 = -\frac32$이면 $k_- = 1$, $k_+ = 2$입니다. $\mathsf{r} = -\frac13$이므로 $R = \frac19$, $T = \frac89$입니다. 거꾸로 $E = 2$, $V_0 = \frac32$인 올라가는 계단에서는 $k_- = 2$, $k_+ = 1$이어서 $\mathsf{r} = \frac13$이고 $R$와 $T$는 앞과 같습니다. 두 계단은 바닥을 맞추면 서로 좌우를 바꾼 것이므로 (4)가 말하는 대로입니다.
:::

:::example[플랑크 상수는 남지 않는다]
(6)의 $T$는 $E$와 $V_0$을 같은 수로 곱해도 바뀌지 않습니다. 단위를 되살려 $k_\pm$에 $\sqrt{m}/\hbar$가 붙어도 분자와 분모에서 지워집니다. 그래서 플랑크 상수를 아무리 작게 보아도 계단에서의 반사는 사라지지 않습니다. 퍼텐셜이 한 점에서 뛴다는 가정이, 파장이 아무리 짧아도 파장보다 급한 변화를 뜻하기 때문입니다.
:::

:::counterexample[투과 진폭의 크기가 1보다 클 수 있다]
$|\mathsf{t}|^2$을 그대로 투과 계수로 읽으면 안 됩니다. $E = 2$, $V_0 = \frac32$이면 $\mathsf{t} = \frac43$이어서 $|\mathsf{t}|^2 > 1$이지만 $T = \frac12 \cdot \frac{16}{9} = \frac89$입니다. 오른쪽에서는 파동이 느려서 같은 흐름을 나르는 데 더 큰 진폭이 필요합니다.
:::

:::counterexample[에너지가 오른쪽 높이와 같을 때]
$E = V_+$이면 (2)도 (5)도 적용되지 않습니다. 이때 $x \ge a$에서 해는 $A + Bx$이고 지나가는 파동이라고 부를 것이 없습니다. 계단에서 $E = V_0 > 0$이면 유계인 해는 오른쪽에서 상수이고, $1 + \mathsf{r} = A$, $1 - \mathsf{r} = 0$이므로 $\mathsf{r} = 1$, $A = 2$입니다. 그 상수는 진폭이 $2$인데도 흐름은 $0$입니다.
:::

## 확인 질문

:::check[퍼텐셜이 어디서나 상수이면 투과 진폭과 반사 진폭은 얼마입니까?]
$e^{ik_-x}$가 그대로 해이므로 $\mathsf{t} = 1$, $\mathsf{r} = 0$입니다. 퍼텐셜이 $[-a, a]$ 안에서만 달라졌다면 일반으로 $\mathsf{t}$는 크기뿐 아니라 편각도 $1$과 달라집니다.
:::

:::check[퍼텐셜을 복소수값으로 두면 증명의 어디가 무너집니까?]
론스키안이 상수라는 것은 그대로입니다. 그러나 $\overline{\psi}$가 더는 같은 방정식의 해가 아니어서 $\mathfrak{j}_\psi$가 상수라는 결론이 나오지 않습니다. $V$가 연속인 점에서 $\mathfrak{j}' = 2(\operatorname{Im} V)|\psi|^2$이므로 허수부의 부호에 따라 흐름이 줄거나 늘고, $R + T = 1$도 일반으로 성립하지 않습니다.
:::
