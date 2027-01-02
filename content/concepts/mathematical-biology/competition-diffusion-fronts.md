---
title: 경쟁하는 두 종의 진행파
title_en: Travelling Waves of Two Competing Species
aliases: [경쟁 확산 방정식의 진행파, 로트카–볼테라 경쟁 확산, 두 종의 경계, competition-diffusion system, competition wave, Lotka–Volterra competition front]
kind: theorem
field: mathematical-biology
msc: ["92D25", "35C07", "35K57"]
level: grad
summary: 서로를 강하게 밀어내는 두 종이 퍼지는 방정식에서 두 종의 땅의 경계가 움직이는 진행파를 정의하고, 빠르기의 부호가 누가 이기는지를 뜻함을 밝힌다. 식으로 적히는 진행파 하나와 두 종을 맞바꾸는 대칭, 진행파 둘 사이에 든 해가 계속 그 사이에 있다는 것을 증명한다.
requires: [competitive-lotka-volterra-classification, comparison-for-reaction-diffusion-systems, reaction-diffusion-equation, minimal-speed-of-monostable-waves, chain-rule]
proof: full
sources:
  - ref: kenne-sign-of-the-wave-speed
    loc: "1절 식 (1.1) (p.1), 식 (1.2)–(1.4) (p.2), Theorem 1.1 (p.3), 3절 Theorem 3.1 (p.5), 5절 Proposition 5.1 (p.15), Proposition 5.2와 그 뒤 (p.16)"
    checked: original
    note: "출처의 k 가 이 항목의 α 이고, 좌표 ξ = x − ct 와 양 끝의 상태, 빠르기의 부호의 뜻은 이 항목과 같다. Proposition 5.1 이 (3), Proposition 5.2 가 (4)이고, (5)의 논증은 출처가 Proposition 5.2 뒤에서 d = 1 일 때 빠르기가 0 이라고 한 것과 같다. 출처는 빠르기가 하나뿐이라는 것을 Theorem 3.1 로 쓰고, 이 항목은 그것을 가정으로 둔다. 직관에서 말한 빠르기의 부호의 정리는 Theorem 1.1이다. (6)은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\alpha > 1$이고 $d > 0$이다. 직선 위에서 퍼지며 경쟁하는 두 종의 [[reaction-diffusion-equation|반응확산 연립방정식]]
$$
\begin{aligned}
\partial_tu &= \partial_1\partial_1u + u(1 - u - \alpha v), \\
\partial_tv &= d\,\partial_1\partial_1v \\
&\quad + v(1 - v - \alpha u)
\end{aligned}
$$
를 생각한다. $u$, $v$는 두 종의 밀도이고, $d$는 첫째 종에 견준 둘째 종의 확산계수이다.

**경쟁하는 두 종의 진행파.** $c$가 실수이고 $U$, $V$가 $\mathbb{R}$에서 두 번 연속미분가능하며 모든 $z$에서
$$
\begin{aligned}
&U'' + cU' + U(1 - U - \alpha V) = 0, \\
&dV'' + cV' + V(1 - V - \alpha U) = 0
\end{aligned}
$$
이고 $U' < 0 < V'$이며, $(U, V)$가 $z \to -\infty$일 때 $(1, 0)$으로, $z \to \infty$일 때 $(0, 1)$로 수렴하면, $(U, V)$를 확산계수의 비 $d$, 빠르기 $c$의 **진행파**라 한다.

1. (확산이 없을 때) 반응만 남긴 방정식 $u' = u(1 - u - \alpha v)$, $v' = v(1 - v - \alpha u)$에서 $(1, 0)$과 $(0, 1)$은 모두 점근 안정이다.
2. (**빠르기의 부호의 뜻**) $U$, $V$가 두 번 연속미분가능하면, $(U(x - ct), V(x - ct))$가 $\mathbb{R}^2$에서 위의 방정식을 만족하는 것은 정확히 $U$, $V$가 정의의 두 식을 만족할 때이다. $(U, V)$가 진행파이면 $0 < U < 1$, $0 < V < 1$이다. $c > 0$이면 각 $x$에서 $t \to \infty$일 때 $(u, v) \to (1, 0)$이고, $c < 0$이면 $(u, v) \to (0, 1)$이다. 곧 $c > 0$이면 첫째 종이, $c < 0$이면 둘째 종이 상대의 땅을 차지한다.
3. (**식으로 적는 진행파**) $\alpha = \dfrac{11}{6}$, $d = \dfrac{11}{2}$이면, $\phi(z) = \dfrac{1}{1 + e^{z/\sqrt6}}$으로 정한
   $$
   U = \phi^2, \quad V = 1 - \phi
   $$
   는 빠르기 $c = -\dfrac{\sqrt6}{12}$의 진행파이다.
4. (**두 종을 맞바꾸기**) $(U, V)$가 비 $d$, 빠르기 $c$의 진행파이면
   $$
   \begin{aligned}
   \tilde U(z) &= V(-\sqrt d\,z), \\
   \tilde V(z) &= U(-\sqrt d\,z)
   \end{aligned}
   $$
   는 같은 $\alpha$에 대하여 비 $\dfrac1d$, 빠르기 $-\dfrac{c}{\sqrt d}$의 진행파이다.
5. ($d = 1$) $d = 1$이고 빠르기 $c$의 진행파가 있으면 빠르기 $-c$의 진행파도 있다. 따라서 $d = 1$에서 진행파의 빠르기가 하나뿐이면 그 빠르기는 $0$이다.
6. (**두 진행파 사이에 머문다**) $(U, V)$가 진행파이고 $s_1 \le s_2$, $T > 0$이라 하자. $u$, $v$는 $\mathbb{R} \times [0, T]$에서 연속이고 유계이며 $0$ 이상이고, $\mathbb{R} \times (0, T]$에서 연속인 $\partial_tu$, $\partial_tv$, $\partial_1\partial_1u$, $\partial_1\partial_1v$를 갖고 위의 방정식을 만족한다고 하자. 모든 $x$에서
   $$
   \begin{aligned}
   U(x - s_1) &\le u(x, 0), \\
   u(x, 0) &\le U(x - s_2), \\
   V(x - s_1) &\ge v(x, 0), \\
   v(x, 0) &\ge V(x - s_2)
   \end{aligned}
   $$
   이면, 모든 $x$와 $0 \le t \le T$에서
   $$
   \begin{aligned}
   &U(x - s_1 - ct) \le u(x, t), \\
   &u(x, t) \le U(x - s_2 - ct), \\
   &V(x - s_1 - ct) \ge v(x, t), \\
   &v(x, t) \ge V(x - s_2 - ct)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\alpha > 1$ and $d > 0$. Consider two competing species spreading on the line: $\partial_tu = \partial_1\partial_1u + u(1 - u - \alpha v)$, $\partial_tv = d\,\partial_1\partial_1v + v(1 - v - \alpha u)$. Here $u$, $v$ are the densities and $d$ is the diffusion coefficient of the second species relative to the first.

**Travelling wave of two competing species.** Let $c$ be real and $U$, $V$ twice continuously differentiable on $\mathbb{R}$ with $U'' + cU' + U(1 - U - \alpha V) = 0$, $dV'' + cV' + V(1 - V - \alpha U) = 0$ and $U' < 0 < V'$ everywhere, and $(U, V) \to (1, 0)$ as $z \to -\infty$, $(U, V) \to (0, 1)$ as $z \to \infty$. Then $(U, V)$ is called a **travelling wave** with diffusion ratio $d$ and speed $c$.

1. (Without diffusion) For the reaction equation $u' = u(1 - u - \alpha v)$, $v' = v(1 - v - \alpha u)$ both $(1, 0)$ and $(0, 1)$ are asymptotically stable.
2. (**Meaning of the sign of the speed**) For twice continuously differentiable $U$, $V$, the pair $(U(x - ct), V(x - ct))$ satisfies the system on $\mathbb{R}^2$ exactly when $U$, $V$ satisfy the two equations of the definition. If $(U, V)$ is a travelling wave, then $0 < U < 1$ and $0 < V < 1$. If $c > 0$, then for each $x$, $(u, v) \to (1, 0)$ as $t \to \infty$; if $c < 0$, then $(u, v) \to (0, 1)$. So the first species takes the other's land if $c > 0$, and the second does if $c < 0$.
3. (**A wave in closed form**) If $\alpha = 11/6$ and $d = 11/2$, then with $\phi(z) = 1/(1 + e^{z/\sqrt6})$ the pair $U = \phi^2$, $V = 1 - \phi$ is a travelling wave with speed $c = -\sqrt6/12$.
4. (**Exchanging the species**) If $(U, V)$ is a travelling wave with ratio $d$ and speed $c$, then $\tilde U(z) = V(-\sqrt d\,z)$, $\tilde V(z) = U(-\sqrt d\,z)$ is, for the same $\alpha$, a travelling wave with ratio $1/d$ and speed $-c/\sqrt d$.
5. ($d = 1$) If $d = 1$ and there is a wave with speed $c$, there is also one with speed $-c$. Hence if the speed of travelling waves for $d = 1$ is unique, it is $0$.
6. (**Staying between two waves**) Let $(U, V)$ be a travelling wave, $s_1 \le s_2$ and $T > 0$. Let $u$, $v$ be continuous, bounded and nonnegative on $\mathbb{R} \times [0, T]$, with continuous $\partial_tu$, $\partial_tv$, $\partial_1\partial_1u$, $\partial_1\partial_1v$ on $\mathbb{R} \times (0, T]$, satisfying the system there. If $U(x - s_1) \le u(x, 0) \le U(x - s_2)$ and $V(x - s_1) \ge v(x, 0) \ge V(x - s_2)$ for all $x$, then $U(x - s_1 - ct) \le u(x, t) \le U(x - s_2 - ct)$ and $V(x - s_1 - ct) \ge v(x, t) \ge V(x - s_2 - ct)$ for all $x$ and $0 \le t \le T$.
:::

## 직관

회색 다람쥐와 붉은 다람쥐처럼 같은 것을 먹는 두 종이 이웃한 숲을 나누어 살고 있다고 합시다. $\alpha > 1$이면 상대가 자기 종보다 더 방해가 됩니다. 이미 자리를 잡은 쪽이 유리하므로, 섞여 사는 대신 왼쪽은 첫째 종, 오른쪽은 둘째 종의 땅이 됩니다. 물음은 그 경계가 어느 쪽으로 움직이는가입니다.

두 종은 확산계수만 다르고 나머지는 똑같은 처지입니다. 그래서 (4)의 대칭이 있습니다. 두 종의 이름을 바꾸고 좌우를 뒤집은 다음, 새 첫째 종의 확산계수가 $1$이 되도록 길이의 단위를 바꾸면 같은 꼴의 방정식이 됩니다. 확산계수가 같으면 어느 쪽도 유리할 까닭이 없으므로 경계가 서 있으리라고 짐작됩니다. (5)는 이 짐작이 어디까지 증명되고 어디서 유일성이 필요한지를 가립니다.

(3)에서는 둘째 종이 $5.5$배 잘 퍼지고, 둘째 종이 이깁니다. 일반으로 빠르기의 부호는 $1 - d$의 부호와 같다는 것이 알려져 있습니다. 많이 움직이는 쪽이 이긴다는 뜻입니다. 이 사이트에서는 증명하지 않습니다.

(6)은 진행파가 자나 울타리로 쓰인다는 뜻입니다. 경쟁하는 방정식에서는 "첫째 종이 더 많고 둘째 종이 더 적다"는 순서가 시간이 지나도 뒤집히지 않습니다. 그래서 처음에 두 진행파 사이에 끼어 있으면 계속 끼어 있고, 경계는 진행파와 같은 빠르기로 움직입니다.

## 증명

:::idea
(3)과 (4)는 대입이다. (6)은 진행파 자신이 방정식의 해라는 것과 경쟁의 순서가 유지된다는 비교 정리를 합친 것이다.
:::

:::hint
(3)에서는 $k = 1/\sqrt6$으로 두고 $\phi' = -k\phi(1 - \phi)$를 써서 모두 $\phi$의 다항식으로 바꾸세요.
:::

:::proof
**(1).** [[competitive-lotka-volterra-classification|경쟁 모형의 네 가지 결말]]의 (1)의 (iii)에서 $\rho = 1$, $a = b = \alpha > 1$로 둔 것이다.

**(2).** $z = x - ct$로 쓰면 [[chain-rule|연쇄법칙]]에 의해 $\partial_tu = -cU'(z)$, $\partial_1\partial_1u = U''(z)$이고 $v$도 같다. $(x, t)$가 $\mathbb{R}^2$를 움직이면 $z$는 모든 실수를 지나므로 두 조건은 같다. 진행파이면 $U$는 순감소하며 극한이 $1$과 $0$이고 $V$는 순증가하며 극한이 $0$과 $1$이므로 값은 모두 $(0, 1)$에 든다. $x$를 고정하고 $t \to \infty$로 보내면 $c > 0$일 때 $x - ct \to -\infty$, $c < 0$일 때 $x - ct \to \infty$이다.

**(3).** $k = \tfrac{1}{\sqrt6}$이라 하자. $\phi' = -k\phi(1 - \phi)$이다. $V = 1 - \phi$이면 $V' = k\phi(1 - \phi) > 0$이고 $V'' = -k^2\phi(1 - \phi)(1 - 2\phi)$이다. $1 - V - \alpha U = \phi - \alpha\phi^2$이므로 둘째 식의 왼쪽은
$$
\begin{aligned}
\phi(1 - \phi)\bigl(&-dk^2(1 - 2\phi) + ck \\
&+ 1 - \alpha\phi\bigr)
\end{aligned}
$$
이다. $dk^2 = \tfrac{11}{12}$, $ck = -\tfrac1{12}$, $\alpha = \tfrac{11}{6}$이므로 괄호의 상수항은 $-\tfrac{11}{12} - \tfrac1{12} + 1 = 0$이고 $\phi$의 계수는 $\tfrac{11}{6} - \tfrac{11}{6} = 0$이다.

$U = \phi^2$이면 $U' = -2k\phi^2(1 - \phi) < 0$이고
$$
U'' = 2k^2\phi^2(1 - \phi)(2 - 3\phi)
$$
이다. 또 $1 - U - \alpha V = 1 - \phi^2 - \alpha(1 - \phi) = (1 - \phi)(1 + \phi - \alpha)$이므로 첫째 식의 왼쪽은
$$
\begin{aligned}
\phi^2(1 - \phi)\bigl(&2k^2(2 - 3\phi) - 2ck \\
&+ 1 + \phi - \alpha\bigr)
\end{aligned}
$$
이다. $2k^2 = \tfrac13$이므로 괄호는 $\tfrac23 - \phi + \tfrac16 + 1 + \phi - \tfrac{11}{6} = 0$이다. $\phi$는 $-\infty$에서 $1$로, $\infty$에서 $0$으로 가므로 양 끝의 상태도 맞다.

**(4).** $\tilde c = -\tfrac{c}{\sqrt d}$라 하자. $y = -\sqrt d\,z$로 쓰면 $\tilde U'(z) = -\sqrt d\,V'(y)$, $\tilde U''(z) = d\,V''(y)$이고 $\tilde c\,\tilde U'(z) = cV'(y)$이다. 따라서
$$
\begin{aligned}
&\tilde U'' + \tilde c\,\tilde U' + \tilde U(1 - \tilde U - \alpha\tilde V) \\
&\ = \bigl(dV'' + cV' \\
&\qquad + V(1 - V - \alpha U)\bigr)(y) = 0
\end{aligned}
$$
이다. 또 $\tfrac1d\tilde V''(z) = U''(y)$이고 $\tilde c\,\tilde V'(z) = cU'(y)$이므로 둘째 식은 $(U, V)$의 첫째 식이 된다. $\tilde U' < 0 < \tilde V'$이고, $z \to -\infty$이면 $y \to \infty$이므로 $(\tilde U, \tilde V) \to (1, 0)$, $z \to \infty$이면 $(0, 1)$이다.

**(5).** (4)에서 $d = 1$로 두면 빠르기가 $-c$인 진행파가 나온다. 빠르기가 하나뿐이면 $c = -c$이다.

**(6).** $i = 1, 2$에 대하여 $u_i(x, t) = U(x - s_i - ct)$, $v_i(x, t) = V(x - s_i - ct)$라 하자. 옮긴 진행파도 진행파이므로 (2)에 의해 $(u_i, v_i)$는 방정식의 해이고 값이 $(0, 1)$에 든다. $f_1(u, v) = u(1 - u - \alpha v)$, $f_2(u, v) = v(1 - v - \alpha u)$라 하면 볼록집합 $\{u \ge 0, v \ge 0\}$에서 $\partial_2f_1 = -\alpha u \le 0$이고 $\partial_1f_2 = -\alpha v \le 0$이다. 세 해는 모두 유계이고 값이 이 집합에 든다. 처음에 $u_1 \le u \le u_2$이고 $v_1 \ge v \ge v_2$이므로, [[comparison-for-reaction-diffusion-systems|연립방정식의 비교]]의 (3)을 두 번 쓰면 $[0, T]$에서 같은 부등식을 얻는다.
:::

## 예시와 반례

:::example[잘 퍼지는 쪽이 이기는 경계]
(3)에서 $c = -\tfrac{\sqrt6}{12} \approx -0.204$입니다. 시간이 $10$ 지나면 경계가 왼쪽으로 약 $2.04$ 움직입니다. $z = 0$에서 $(U, V) = (\tfrac14, \tfrac12)$로 둘의 합은 $\tfrac34$입니다. 경계에서는 두 종이 서로를 눌러 어느 쪽 땅에서보다 전체가 적습니다.
:::

:::example[맞바꾸어 얻는 진행파]
(4)를 (3)에 쓰면 $\alpha = \tfrac{11}{6}$, $d = \tfrac{2}{11}$일 때 빠르기
$$
\begin{aligned}
-\frac{c}{\sqrt{11/2}} &= \frac{\sqrt6}{12}\sqrt{\frac{2}{11}} \\
&= \frac{\sqrt{33}}{66} \approx 0.087
\end{aligned}
$$
인 진행파를 얻습니다. 이번에는 첫째 종이 잘 퍼지는 쪽이고, 빠르기가 양수이므로 첫째 종이 이깁니다. 모양은 $\tilde U(z) = 1 - \phi(-\sqrt{11/2}\,z)$와 $\tilde V(z) = \phi(-\sqrt{11/2}\,z)^2$입니다.
:::

:::counterexample[대칭만으로는 서 있다고 할 수 없다]
$d = 1$일 때 (5)의 앞부분은 빠르기 $0.3$과 $-0.3$의 진행파가 둘 다 있을 가능성을 막지 못합니다. 대칭인 방정식의 해가 저마다 대칭일 필요는 없기 때문입니다. 반응항이 $s(1 - s)$인 방정식 하나에서는 [[minimal-speed-of-monostable-waves|가장 느린 빠르기]] $2$ 이상의 모든 빠르기에 진행파가 있습니다. 빠르기가 하나뿐이라는 것은 따로 증명할 일입니다.
:::

## 확인 질문

:::check[이 항목의 진행파에서 c = 0.1이다. 지금 둘째 종이 사는 오른쪽 땅의 한 곳은 오랜 시간이 지나면 어떻게 되는가?]
첫째 종의 땅이 됩니다. $x$를 고정하면 $x - 0.1t \to -\infty$이므로 $(u, v) \to (1, 0)$입니다.
:::

:::check[(6)에서 u(x, 0) ≤ U(x − s₂)만 알고 v(x, 0)에 대해서는 아무것도 모른다면 u(x, t)의 위쪽 어림이 여전히 나오는가?]
이 논증으로는 나오지 않습니다. 비교 정리는 두 종의 순서를 함께 요구합니다. 둘째 종이 진행파보다 적으면 첫째 종이 더 잘 늘어나서 위쪽 어림을 넘을 수 있습니다.
:::
