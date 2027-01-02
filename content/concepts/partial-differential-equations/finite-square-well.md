---
title: 깊이가 유한한 우물
title_en: The Finite Square Well
aliases: [유한 사각 우물, 사각 우물의 묶인 상태, 유한 퍼텐셜 우물, finite square well, bound states of a rectangular well, finite potential well]
kind: proposition
field: partial-differential-equations
msc: ["81Q05", "34L15", "34L40"]
level: grad
summary: 폭이 2a 이고 깊이가 V₀ 인 네모난 우물에 묶인 상태를 모두 찾는다. 에너지는 초월방정식의 근이고, 그 개수는 2a√(2V₀)/π 이상인 가장 작은 정수이다. 아무리 얕은 우물에도 묶인 상태가 하나는 있지만, 벽에 붙은 반쪽 우물은 충분히 깊어야 묶는다.
requires: [scattering-by-a-one-dimensional-potential, derivative-and-monotonicity, intermediate-value-theorem]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "2장, Bound states in rectangular well (pp.32–35), 식 (49)–(68)과 Problem 2.2 (pp.39–42), 식 (86)–(98)"
    checked: original
    note: "본문의 절은 한쪽 벽을 원점에 둔 우물에서 이어 붙이는 조건을 풀어 직선과 사인, 코사인의 절댓값이 만나는 점으로 에너지를 찾고, 준위가 짝과 홀로 번갈아 나온다고 적는다(p.35). Problem 2.2 는 원점에 대칭인 같은 우물을 짝함수 해와 홀함수 해로 나누어 조건 (91), (93)을 얻고, 원과 두 곡선의 교점으로 근을 찾으며, 우물이 깊어질 때의 극한 (98)을 적는다. 짝함수인 상태가 늘 있고 홀함수인 상태에는 깊이의 하한이 있다는 말도 있다. (2)의 개수, (3)의 부등식, (5)–(7)의 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[32.1], 식 (32.2), (32.3) (p.160), [32.2] (p.161)"
    checked: original
    note: "원점에서 디리클레 조건을 둔 네모 우물의 묶인 상태를 이음매의 로그 도함수로 구하는 식이 이 항목의 (5)와 같은 문제이다. 깊이가 아주 작으면 묶인 상태가 없다는 말(p.161)은 반례 '벽에 붙은 얕은 우물은 묶지 못한다'와 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a > 0$, $V_0 > 0$이고 $|x| < a$이면 $V(x) = -V_0$, $|x| \ge a$이면 $V(x) = 0$이라 하자. 실수 $E$에 대하여 $-\frac12\psi'' + V\psi = E\psi$의 [[scattering-by-a-one-dimensional-potential|해]] $\psi$가 영함수가 아니고 $\int_{\mathbb{R}}|\psi|^2 < \infty$이면 $\psi$를 에너지가 $E$인 **묶인 상태**(bound state)라 한다. 이것이 있는 $E$를 **묶인 상태의 에너지**라 한다.

$-V_0 < E < 0$이면 $k = \sqrt{2(E + V_0)}$, $k' = \sqrt{-2E}$로 둔다. 그러면 $k^2 + k'^2 = 2V_0$이다. $Z = a\sqrt{2V_0}$으로 쓴다.

다음이 성립한다.

1. (**에너지의 조건**) 묶인 상태의 에너지는 모두 $-V_0 < E < 0$을 만족한다. 이런 $E$에 대하여
   - (i) 짝함수인 묶인 상태가 있는 것은 정확히 $\cos(ka) \ne 0$이고 $k\tan(ka) = k'$일 때이다.
   - (ii) 홀함수인 묶인 상태가 있는 것은 정확히 $\sin(ka) \ne 0$이고 $-k\cot(ka) = k'$일 때이다.
   - (iii) 에너지마다 묶인 상태는 상수배를 빼면 하나뿐이고, 짝함수이거나 홀함수이다.
2. (**개수**) 묶인 상태의 에너지는 유한 개이고, 그 개수 $N$은 $\dfrac{2Z}{\pi} = \dfrac{2a\sqrt{2V_0}}{\pi}$ 이상인 가장 작은 정수이다. 특히 $N \ge 1$이다. 에너지를 $E_1 < E_2 < \dots < E_N$으로 늘어놓으면 $E_j$의 $ka$는 $\frac{(j-1)\pi}{2}$보다 크고 $\frac{j\pi}{2}$보다 작다.
3. (무한히 깊은 우물과 비교) 모든 $j \le N$에서
   $$
   E_j + V_0 < \frac{j^2\pi^2}{8a^2}
   $$
   이다. $j$와 $a$를 고정하고 $V_0 \to \infty$로 보내면 $E_j + V_0 \to \dfrac{j^2\pi^2}{8a^2}$이다.
4. (**그려서 찾기**) $z = ka$로 두면 묶인 상태의 에너지는 $0 < z < Z$에서 곡선 $y = \sqrt{Z^2 - z^2}$이 곡선 $y = z\tan z$나 $y = -z\cot z$와 만나는 점에 하나씩 대응하고, $E = \dfrac{z^2}{2a^2} - V_0$이다.
5. (**벽에 붙은 우물**) $0 \le x < a$에서 $V = -V_0$, $x \ge a$에서 $V = 0$이라 하고 반직선 $[0, \infty)$에서 $-\frac12v'' + Vv = Ev$, $v(0) = 0$을 생각하자. 영함수가 아니고 $\int_0^\infty|v|^2 < \infty$인 해가 있는 에너지는 위의 $E_2, E_4, \dots$($E_j$의 $j$가 짝수인 것)와 같다. 따라서 그런 에너지가 있는 것은 정확히
   $$
   V_0a^2 > \frac{\pi^2}{8}
   $$
   일 때이다.
6. (마디의 수) $E_j$의 묶인 상태는 $j$가 홀수이면 짝함수, $j$가 짝수이면 홀함수이고, $\mathbb{R}$에서 정확히 $j - 1$번 $0$이 된다.
7. (문턱) $E \ge 0$이면 묶인 상태가 없다. $Z$가 $\frac{\pi}{2}$의 자연수배이면 $E = 0$에서 유계인 해가 있지만 제곱해서 적분할 수 없다.
:::

:::english
Let $V = -V_0$ for $|x| < a$ and $V = 0$ for $|x| \ge a$, with $a, V_0 > 0$. A nonzero solution of $-\frac12\psi'' + V\psi = E\psi$, $E$ real, with $\int_{\mathbb{R}}|\psi|^2 < \infty$ is called a **bound state** of energy $E$. For $-V_0 < E < 0$ put $k = \sqrt{2(E + V_0)}$ and $k' = \sqrt{-2E}$, so that $k^2 + k'^2 = 2V_0$, and let $Z = a\sqrt{2V_0}$.

1. All bound states have $-V_0 < E < 0$. An even one exists exactly when $\cos(ka) \ne 0$ and $k\tan(ka) = k'$, an odd one exactly when $\sin(ka) \ne 0$ and $-k\cot(ka) = k'$. For each energy the bound state is unique up to a constant factor and is even or odd.
2. (**Number**) The number $N$ of energies is the least integer that is at least $2Z/\pi = 2a\sqrt{2V_0}/\pi$; in particular $N \ge 1$. If $E_1 < \dots < E_N$, then $\frac{(j-1)\pi}{2} < ka < \frac{j\pi}{2}$ for $E_j$.
3. $E_j + V_0 < \frac{j^2\pi^2}{8a^2}$, and $E_j + V_0$ tends to this number as $V_0 \to \infty$ with $j$ and $a$ fixed.
4. With $z = ka$, the energies correspond to the points with $0 < z < Z$ at which $y = \sqrt{Z^2 - z^2}$ meets $y = z\tan z$ or $y = -z\cot z$, and $E = \frac{z^2}{2a^2} - V_0$.
5. (**Well against a wall**) On $[0, \infty)$ with $V = -V_0$ on $[0, a)$, $V = 0$ on $[a, \infty)$ and $v(0) = 0$, the energies with a nonzero square-integrable solution are $E_2, E_4, \dots$. One exists exactly when $V_0a^2 > \pi^2/8$.
6. The state of energy $E_j$ is even for odd $j$ and odd for even $j$, and has exactly $j - 1$ zeros in $\mathbb{R}$.
7. There is no bound state with $E \ge 0$. If $Z$ is a positive integer multiple of $\pi/2$, there is a bounded solution at $E = 0$, but it is not square integrable.
:::

## 직관

줄의 양 끝을 단단히 묶으면 정해진 높이의 소리만 납니다. 우물은 줄을 단단한 벽 대신 부드러운 스펀지에 묶은 것과 같습니다. 파동이 우물 바깥으로 $e^{-k'|x|}$만큼 스며들 수 있어서, 같은 모양의 파동이 조금 더 넓은 자리를 차지하고 그만큼 에너지가 낮아집니다. (3)의 부등식이 그것입니다.

얕은 우물에는 높은 진동이 들어갈 자리가 없습니다. 우물 안에서 파동의 위상은 많아야 $2Z$만큼 돌아가고, 반 바퀴 $\pi$마다 새로운 상태가 하나씩 생깁니다. 그래서 개수가 $\frac{2Z}{\pi}$를 올림한 수입니다.

가장 낮은 상태는 아무리 얕은 우물에도 있습니다. 마디가 없는 상태는 안에서 살짝만 구부러져도 바깥의 완만한 감소와 이어질 수 있기 때문입니다. 그러나 벽에 붙은 우물에서는 벽에서 $0$으로 출발해야 하므로, 우물 안에서 적어도 사분의 일 바퀴를 돌아 내리막으로 접어들어야 바깥과 이어집니다. 그래서 충분히 깊어야 합니다.

:::figure{name="finite-square-well" alt="위 그림은 깊이 8인 네모 우물과 그 안의 세 준위이다. 준위마다 묶인 상태의 그래프가 그려져 있고 아래부터 마디가 0개, 1개, 2개이다. 아래 그림에서는 반지름 4인 사분원이 짝함수의 곡선과 두 번, 홀함수의 곡선과 한 번 만난다."}
$a = 1$인 우물입니다. 위에는 준위 $E_j$의 높이마다 묶인 상태를 그렸습니다. 아래는 (4)의 그림으로, 원은 $y = \sqrt{Z^2 - z^2}$, 짝은 $y = z\tan z$, 홀은 $y = -z\cot z$입니다. 깊이 $V_0$을 키우면 원이 커지고, $Z$가 $\frac\pi2$의 자연수배를 넘을 때마다 만나는 점과 준위가 하나씩 늘어납니다. 준위의 값은 방정식을 수치로 푼 것입니다.
:::

## 증명

:::idea
우물이 대칭이므로 짝함수와 홀함수를 따로 찾는다. $z = ka$의 축을 길이 $\frac\pi2$인 토막으로 자르면, 토막마다 한쪽은 $0$에서 $\infty$로 늘고 다른 쪽은 준다.
:::

:::hint
$E \le -V_0$일 때는 $|\psi|^2$의 미분계수가 단조증가한다는 것을 쓴다.
:::

:::proof
**준비.** $|x| \ge a$의 한쪽에서 해는 $E < 0$이면 $\alpha e^{k'x} + \beta e^{-k'x}$, $E = 0$이면 $\alpha + \beta x$, $E > 0$이면 $\alpha e^{i\kappa x} + \beta e^{-i\kappa x}$($\kappa = \sqrt{2E}$)이다. $E > 0$일 때
$$
\begin{aligned}
&\int_a^b |\psi|^2 \\
&\ = (|\alpha|^2 + |\beta|^2)(b - a) + O(1)
\end{aligned}
$$
($b \to \infty$)이므로, $E \ge 0$이면 반직선에서 제곱해서 적분할 수 있는 것은 $0$뿐이다. 이때 $\psi$는 $\psi(a) = \psi'(a) = 0$이므로 어디서나 $0$이다([[scattering-by-a-one-dimensional-potential|1차원 퍼텐셜의 투과와 반사]]의 (1)). $E < 0$이면 $x \ge a$에서 제곱해서 적분할 수 있는 것은 정확히 $\beta e^{-k'x}$이다.

**1의 증명.** 앞의 말에 의해 $E < 0$이다. $E \le -V_0$이면 어디서나 $V - E \ge 0$이다. $f = |\psi|^2$은 연속미분가능하고 $|x| \ne a$에서
$$
\begin{aligned}
f'' &= 2|\psi'|^2 + 2\operatorname{Re}(\overline{\psi}\psi'') \\
&= 2|\psi'|^2 + 4(V - E)|\psi|^2 \ge 0
\end{aligned}
$$
이므로 연속함수 $f'$은 단조증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)을 세 조각에 쓴다). 어떤 점 $x_0$에서 $p = f'(x_0) > 0$이면 $x \ge x_0$에서 $f' \ge p$이므로 $f(x) \ge p(x - x_0)$이고, $p < 0$이면 $x \le x_0$에서 $f' \le p$이므로 $f(x) \ge |p|(x_0 - x)$이다. 어느 쪽이든 $\int f = \infty$이다. 따라서 $f$는 상수이고, 적분이 유한하므로 $0$이다. 이것은 $\psi \ne 0$에 어긋난다. 따라서 $-V_0 < E < 0$이다.

(iii) $E < 0$인 묶인 상태는 $x \ge a$에서 $\beta e^{-k'x}$이므로, 두 묶인 상태는 $x \ge a$에서, 따라서 어디서나 서로 상수배이다. $\psi$가 묶인 상태이면 $\psi(-x)$도 그렇다. $\psi(-x) = c\psi(x)$라 하면 두 번 써서 $c^2 = 1$이다. $c = 1$이면 짝함수, $c = -1$이면 홀함수이다.

(i) 짝함수인 해는 $\psi'(0) = 0$이므로 $|x| \le a$에서 $\cos(kx)$의 상수배이다. 거꾸로 $|x| \le a$에서 $\cos(kx)$인 해는 짝함수이다. 이것이 묶인 상태인 것은 정확히 $x \ge a$에서 $\beta e^{-k'x}$ 꼴일 때, 곧 $\psi'(a) = -k'\psi(a)$일 때이다. 이 조건은
$$
k\sin(ka) = k'\cos(ka)
$$
이다. $k, k' > 0$이므로 $\cos(ka) = 0$이면 $\sin(ka) = 0$이 되어 불가능하다. $\cos(ka)$로 나눈다. (ii) 홀함수인 해는 $|x| \le a$에서 $\sin(kx)$의 상수배이고, 조건은 $k\cos(ka) = -k'\sin(ka)$이다. 같은 까닭으로 $\sin(ka) \ne 0$이다.

**2와 4의 증명.** $z = ka$로 두면 $k' > 0$이므로 $k'a = \sqrt{Z^2 - z^2}$이고, $-V_0 < E < 0$은 $0 < z < Z$와 같다. (1)의 두 조건은
$$
\begin{aligned}
z\tan z &= \sqrt{Z^2 - z^2}, \\
-z\cot z &= \sqrt{Z^2 - z^2}
\end{aligned}
$$
이 되고 이것이 (4)이다. 자연수 $j$에 대하여 $I_j$를 열린구간 $\bigl(\frac{(j-1)\pi}{2}, \frac{j\pi}{2}\bigr)$라 하자. $z > 0$에서 $z\tan z > 0$인 것은 정확히 $z$가 $j$가 홀수인 어떤 $I_j$에 들 때이고, $-z\cot z > 0$인 것은 정확히 $j$가 짝수인 어떤 $I_j$에 들 때이다. $0 < z < Z$에서 오른쪽은 양수이므로 근은 이 토막들 안에만 있다. 이 토막들에서
$$
\begin{aligned}
(z\tan z)' &= \frac{\sin z\cos z + z}{(\cos z)^2}, \\
(-z\cot z)' &= \frac{z - \sin z\cos z}{(\sin z)^2}
\end{aligned}
$$
이고, $z > 0$이면 $|\sin z\cos z| = \frac12|\sin(2z)| < z$이므로 둘 다 양수이다. 따라서 $I_j$에서 해당하는 왼쪽 함수는 순증가하고, $I_j$의 왼쪽 끝에서 $0$으로, 오른쪽 끝에서 $\infty$로 간다. 오른쪽 함수 $\sqrt{Z^2 - z^2}$은 $[0, Z]$에서 연속이고 순감소하며 $Z$에서 $0$이다.

$\frac{(j-1)\pi}{2} \ge Z$이면 $I_j$에 $z < Z$인 점이 없다. $\frac{(j-1)\pi}{2} < Z$이면 왼쪽에서 오른쪽을 뺀 차는 $I_j$의 왼쪽 끝 근처에서 음수이고, $\min\bigl(Z, \frac{j\pi}{2}\bigr)$ 근처에서 양수이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 근이 있다. 차가 순증가하므로 하나뿐이다. 따라서 근의 개수는 $j - 1 < \frac{2Z}{\pi}$인 자연수 $j$의 개수이고, 이것은 $\frac{2Z}{\pi}$ 이상인 가장 작은 정수이다. $E$는 $z$의 순증가함수이므로 $j$번째 토막의 근이 $E_j$를 준다.

**3의 증명.** $E_j$의 근을 $z_j$라 하면 $E_j + V_0 = \frac{z_j^2}{2a^2}$이고 $z_j < \frac{j\pi}{2}$이다. $0 < \varepsilon < \frac\pi2$이라 하자. $I_j$에서 $z \le \frac{j\pi}{2} - \varepsilon$인 곳의 왼쪽 함수는 어떤 수 $B$를 넘지 않는다. $Z^2 > B^2 + \frac{j^2\pi^2}{4}$이면 이런 $z$에서 오른쪽 함수가 $B$보다 크므로 $z_j > \frac{j\pi}{2} - \varepsilon$이다. $V_0 \to \infty$이면 $Z \to \infty$이므로 $z_j \to \frac{j\pi}{2}$이다.

**6의 증명.** $j$의 홀짝과 짝함수, 홀함수의 대응은 (2)의 증명에서 보았다. $|x| \ge a$에서는 $\psi$가 $0$이 되지 않는다. $j = 2m + 1$이면 $z_j = ka$는 $m\pi$와 $m\pi + \frac\pi2$ 사이에 있고, $0 < x < a$에서 $\cos(kx) = 0$인 것은 $kx = \frac\pi2, \frac{3\pi}2, \dots, m\pi - \frac\pi2$의 $m$개이다. $x = 0$에서는 $0$이 아니므로 모두 $2m = j - 1$개이다. $j = 2m + 2$이면 $ka$는 $m\pi + \frac\pi2$와 $(m + 1)\pi$ 사이에 있고, $0 < x < a$에서 $\sin(kx) = 0$인 것은 $kx = \pi, \dots, m\pi$의 $m$개이다. $x = 0$까지 모두 $2m + 1 = j - 1$개이다.

**5의 증명.** $v$가 반직선의 그런 해이면 $x < 0$에서 $v(x) = -v(-x)$로 늘인다. $v(0) = 0$이므로 늘인 함수는 연속미분가능하고, 우물 전체의 홀함수인 묶인 상태이다. 거꾸로 홀함수인 묶인 상태를 $[0, \infty)$로 제한하면 그런 해이다. (6)에 의해 그 에너지는 $j$가 짝수인 $E_j$이다. 하나라도 있는 것은 $N \ge 2$일 때, 곧 $\frac{2Z}{\pi} > 1$일 때이다. 이것은 $8V_0a^2 > \pi^2$이다.

**7의 증명.** 첫 문장은 준비에서 보았다. $E = 0$이면 $|x| \le a$에서 $k = \sqrt{2V_0}$, $ka = Z$이다. $Z = \frac{j\pi}{2}$이고 $j$가 홀수이면 $\sin(kx)$의 미분계수가, $j$가 짝수이면 $\cos(kx)$의 미분계수가 $x = \pm a$에서 $0$이므로 바깥에서 상수로 이어진다.
:::

## 예시와 반례

:::example[상태가 셋인 우물]
$a = 1$, $V_0 = 8$이면 $Z = 4$이고 $\frac{2Z}{\pi} \approx 2.55$이므로 $N = 3$입니다. 방정식을 수치로 풀면 $z_1 \approx 1.2524$, $z_2 \approx 2.4746$, $z_3 \approx 3.5953$이고
$$
\begin{aligned}
E_1 &\approx -7.2158, \\
E_2 &\approx -4.9382, \\
E_3 &\approx -1.5369
\end{aligned}
$$
입니다. (3)의 위쪽 어림은 바닥에서 잰 높이로 $1.234$, $4.935$, $11.10$이고, 실제 높이는 $0.784$, $3.062$, $6.463$입니다.
:::

:::example[아주 얕은 우물]
$a = 1$이고 $V_0 = 0.1$이면 $Z \approx 0.447$이고 묶인 상태는 하나뿐입니다. $z_1 \approx 0.4101$이므로 $E_1 \approx -0.0159$입니다. $Z$가 작으면 $z\tan z \approx z^2$이므로 $k'a \approx Z^2$, 곧 $E_1 \approx -2a^2V_0^2$이고, 이 값은 $-0.02$입니다.
:::

:::counterexample[벽에 붙은 얕은 우물은 묶지 못한다]
$a = 1$, $V_0 = 1$이라 합시다. 전체 직선의 우물에는 묶인 상태가 하나 있습니다. 그러나 $V_0a^2 = 1 < \frac{\pi^2}{8} \approx 1.234$이므로 (5)의 반직선에는 하나도 없습니다.
:::

:::counterexample[깊이가 개수를 바꾸는 바로 그 값]
$Z = \frac\pi2$이면 $\frac{2Z}{\pi} = 1$이므로 $N = 1$입니다. 둘째 상태가 막 생기려는 순간이지만, 그 자리에 있는 것은 (7)의 $E = 0$인 해입니다. 이 해는 안에서 $\sin(kx)$이고 바깥에서 $\pm1$인 상수여서 어디에도 묶여 있지 않습니다. $\frac{2Z}{\pi}$보다 큰 정수의 최솟값으로 세면 이 경우에 하나가 더 나와 틀립니다.
:::

## 확인 질문

:::check[우물의 폭을 두 배로 하고 깊이를 4분의 1로 하면 묶인 상태의 수는 어떻게 됩니까?]
$Z = a\sqrt{2V_0}$이 바뀌지 않으므로 개수도 같습니다. 에너지는 $E = \frac{z^2}{2a^2} - V_0$이므로 모두 4분의 1이 됩니다.
:::

:::check[바닥 상태가 짝함수인 것을 계산 없이 알 수 있습니까?]
(6)에서 $E_1$의 상태는 한 번도 $0$이 되지 않습니다. 홀함수는 원점에서 $0$이므로 바닥 상태일 수 없고, (1)의 (iii)에 의해 짝함수입니다.
:::
