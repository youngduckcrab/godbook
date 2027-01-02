---
title: 리우빌–그린 어림 (WKB)
title_en: The Liouville–Green (WKB) Approximation
aliases: [WKB 어림, 준고전 어림, 리우빌-그린 근사, WKB approximation, Liouville–Green approximation, semiclassical approximation]
kind: theorem
field: partial-differential-equations
msc: ["34E20", "81Q20", "34E05"]
level: grad
summary: 퍼텐셜이 파장에 견주어 천천히 변할 때 정상상태의 방정식의 해를 지수함수와 운동량의 제곱근으로 적는 방법이다. 버린 항의 크기를 적분 하나로 누르는 오차 부등식을 증명하고, 전환점에서 왜 막히는지, 벽 사이에 갇힌 입자의 에너지를 얼마나 정확히 주는지를 밝힌다.
requires: [linear-equation-of-order-n, gronwall-inequality, airy-function, airy-function-asymptotics]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "4장 (pp.75–88), 식 (10)–(29), (33)–(43); 문제 4.1 (pp.84–87), 문제 4.2 (pp.87–88)"
    checked: original
    note: "출처는 해를 작은 매개변수의 형식적 급수로 적어 식 (27)을 얻는다(pp.76–79). 쓸 수 있는 조건은 p.78, 전환점은 p.79, 이음식 (29)는 p.80 에 있고 이음식의 증명은 다른 책에 미룬다(p.81). 어림한 함수가 만족하는 방정식과 계수의 변화율로 오차를 재는 방법은 pp.81–84 에 있고, 문제 4.2 는 그것으로 y″ + xy = 0 의 오차가 x^(−3/2) 의 크기라고 어림한다. 반례 '전환점까지 밀고 갈 수는 없습니다'는 이 문제와 같은 대상이다. 전환점 둘 사이의 양자화 조건은 문제 4.1 의 식 (49)이다. 이 항목의 오차 부등식 (1), (2)와 (4)–(6)의 증명은 이 사이트에서 썼다. 이음식은 퍼텐셜이 일차함수일 때만 (5)로 증명했다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[40.1] The WKB approximation (p.193–194)"
    checked: original
    note: "같은 어림을 되비치는 파동을 무시하는 것으로 설명하는 곳이다. 설명만 견주었다. 예시 '상수인 퍼텐셜에서는 정확합니다'는 퍼텐셜의 바닥이 평평하면 식이 정확해진다는 p.193 의 말과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a < b$는 실수이고 $f : [a, b] \to \mathbb{R}$는 두 번 연속미분가능하며 값이 모두 양수라 하자. $\Lambda > 0$이고
$$
\begin{aligned}
F(x) &= f(x)^{-1/4}, \\
S(x) &= \int_a^x \sqrt{f(t)}\,dt, \\
\mathcal{V} &= \int_a^b |F(t)F''(t)|\,dt
\end{aligned}
$$
로 둔다. $\Lambda$가 클 때 $y'' = \mp\Lambda^2fy$의 해를 $Fe^{\pm i\Lambda S}$나 $Fe^{\pm\Lambda S}$로 어림하는 것을 **리우빌–그린 어림**(Liouville–Green approximation) 또는 **WKB 어림**이라 한다.

- **쓸 수 있는 때.** 정상상태의 방정식 $-\frac12h^2\psi'' + V\psi = E\psi$에서 $h > 0$이 작고, 보려는 구간에서 $E - V$가 $0$에서 떨어져 있으며 $V$가 두 번 연속미분가능할 때.
- **첫째 단계.** $f = 2|E - V|$, $\Lambda = \frac1h$로 놓고 $\sqrt f$와 그 적분 $S$를 구한다.
- **둘째 단계.** $E > V$이면 (1)의, $E < V$이면 (2)의 두 해를 적는다.
- **셋째 단계.** $\mathcal{V}$를 계산하거나 위에서 눌러 오차를 읽는다.
- **안 되는 때.** $V(x) = E$인 **전환점**(turning point)의 둘레에서는 $\mathcal{V}$가 한없이 커진다((4)). 전환점 양쪽의 어림을 잇는 것은 따로 해야 하고, 여기서는 $V$가 일차함수일 때만 한다((5)).

다음이 성립한다.

1. (**진동하는 쪽의 오차**) $y'' = -\Lambda^2fy$의 해 $y_{+}$, $y_{-} : [a, b] \to \mathbb{C}$가 하나씩 있어
   $$
   \begin{aligned}
   y_{\pm}(x) &= F(x)e^{\pm i\Lambda S(x)} \\
   &\quad \cdot \bigl(1 + \varepsilon_{\pm}(x)\bigr), \\
   \varepsilon_{\pm}(a) &= \varepsilon_{\pm}'(a) = 0
   \end{aligned}
   $$
   이고, 모든 $x \in [a, b]$에서
   $$
   \begin{aligned}
   |\varepsilon_{\pm}(x)| &\le e^{\mathcal{V}/\Lambda} - 1, \\
   |\varepsilon_{\pm}'(x)| &\le \Lambda\sqrt{f(x)}\,\bigl(e^{\mathcal{V}/\Lambda} - 1\bigr)
   \end{aligned}
   $$
   이다. $y_{+}$와 $y_{-}$는 일차독립이고 $y_{-} = \overline{y_{+}}$이다.
2. (**지수함수인 쪽의 오차**) $y'' = \Lambda^2fy$의 해 $z_{+}$, $z_{-} : [a, b] \to \mathbb{R}$가 하나씩 있어
   $$
   \begin{aligned}
   z_{\pm}(x) &= F(x)e^{\pm\Lambda S(x)} \\
   &\quad \cdot \bigl(1 + \delta_{\pm}(x)\bigr)
   \end{aligned}
   $$
   이고 $\delta_{+}(a) = \delta_{+}'(a) = 0$, $\delta_{-}(b) = \delta_{-}'(b) = 0$이다. 모든 $x \in [a, b]$에서 $|\delta_{\pm}(x)| \le e^{\mathcal{V}/(2\Lambda)} - 1$이다.
3. (**고전역학의 말로 읽기**) $[a, b]$에서 $E > V$이고 $p = \sqrt{2(E - V)}$, $f = p^2$, $\Lambda = \frac1h$이면 $F = p^{-1/2}$이고 (1)의 해는
   $$
   |y_{\pm}(x)|^2 = \frac{|1 + \varepsilon_{\pm}(x)|^2}{p(x)}
   $$
   를 만족한다.
4. (**언제 작은가**) (3)에서 $\bigl(\frac hp\bigr)' = \dfrac{hV'}{p^3}$이다. 또 $V$가 $c$를 안에 갖는 구간에서 두 번 연속미분가능하고 $V(c) = E$, $V'(c) < 0$이라 하자. $b > c$이고 $(c, b]$에서 $V < E$이면, $0 < \delta < b - c$일 때 $[c + \delta, b]$에서 만든 $\mathcal{V}$를 $\mathcal{V}_\delta$로 쓰면 $\delta \to 0$일 때
   $$
   \delta^{3/2}\,\mathcal{V}_\delta \to \frac{5}{24\sqrt{2|V'(c)|}}
   $$
   이다. $V'(c) > 0$이고 $c$의 왼쪽에서 $V < E$일 때도 같다.
5. (**일차함수인 퍼텐셜**) $\beta > 0$, $c \in \mathbb{R}$이고 모든 $x \in \mathbb{R}$에서 $V(x) - E = \beta(x - c)$라 하자. $\mu = (2\beta/h^2)^{1/3}$이면 $\psi(x) = \operatorname{Ai}(\mu(x - c))$는 해이다. $q(x) = \sqrt{2\beta|x - c|}$, $T(x) = \frac23q(x)|x - c|$, $A = \pi^{-1/2}(2\beta h)^{1/6}$이라 하자. 실수 $C$가 있어, $h$, $\beta$, $c$가 무엇이든 $x < c$이고 $T(x) \ge 2h$이면
   $$
   \begin{aligned}
   &\Bigl|\psi(x) - \frac{A}{\sqrt{q(x)}} \\
   &\qquad \cdot \sin\Bigl(\frac{T(x)}{h} + \frac\pi4\Bigr)\Bigr| \\
   &\quad \le \frac{A}{\sqrt{q(x)}}\cdot\frac{Ch}{T(x)}
   \end{aligned}
   $$
   이고, $x > c$이면
   $$
   \begin{aligned}
   &\Bigl|\psi(x) - \frac{A}{2\sqrt{q(x)}}e^{-T(x)/h}\Bigr| \\
   &\quad \le \frac{A}{2\sqrt{q(x)}}e^{-T(x)/h}\cdot\frac{5h}{72\,T(x)}
   \end{aligned}
   $$
   이다.
6. (**벽 사이의 에너지**) $V : [a, b] \to \mathbb{R}$가 두 번 연속미분가능하고 $E > \max V$라 하자. $p$와 $\mathcal{V}$는 (3)의 것이고 $\varepsilon = e^{h\mathcal{V}} - 1 < \frac12$이라 하자. 영함수가 아닌 $\psi$가 $-\frac12h^2\psi'' + V\psi = E\psi$와 $\psi(a) = \psi(b) = 0$을 만족하면, $\psi$가 $(a, b)$에서 $0$이 되는 점은 유한 개이고 그 수를 $k - 1$이라 할 때
   $$
   \begin{aligned}
   &\Bigl|\int_a^b p(x)\,dx - \pi hk\Bigr| \\
   &\quad \le \frac\pi2h\bigl(e^{h\mathcal{V}} - 1\bigr)
   \end{aligned}
   $$
   이다. $E_* > \max V$를 고정하면 $E \ge E_*$인 모든 $E$에서 오른쪽은 $h \to 0$일 때 고르게 $O(h^2)$이다.
:::

:::english
Let $f > 0$ be $C^2$ on $[a, b]$, $\Lambda > 0$, $F = f^{-1/4}$, $S(x) = \int_a^x\sqrt f$, $\mathcal{V} = \int_a^b|FF''|$. Approximating solutions of $y'' = \mp\Lambda^2fy$ by $Fe^{\pm i\Lambda S}$ or $Fe^{\pm\Lambda S}$ is the **Liouville–Green (WKB) approximation**. It is used for $-\frac12h^2\psi'' + V\psi = E\psi$ with $\Lambda = 1/h$, $f = 2|E - V|$; it fails near turning points $V = E$.

1. (**Error, oscillatory case**) $y'' = -\Lambda^2fy$ has linearly independent solutions $y_\pm = Fe^{\pm i\Lambda S}(1 + \varepsilon_\pm)$ with $\varepsilon_\pm(a) = \varepsilon_\pm'(a) = 0$, $|\varepsilon_\pm| \le e^{\mathcal{V}/\Lambda} - 1$ and $|\varepsilon_\pm'| \le \Lambda\sqrt f(e^{\mathcal{V}/\Lambda} - 1)$.
2. (**Error, exponential case**) $y'' = \Lambda^2fy$ has solutions $z_\pm = Fe^{\pm\Lambda S}(1 + \delta_\pm)$ with zero data for $\delta_+$ at $a$ and for $\delta_-$ at $b$, and $|\delta_\pm| \le e^{\mathcal{V}/(2\Lambda)} - 1$.
3. (**Classical reading**) With $p = \sqrt{2(E - V)}$ and $\Lambda = 1/h$, $|y_\pm|^2 = |1 + \varepsilon_\pm|^2/p$.
4. (**When it is small**) $(h/p)' = hV'/p^3$. At a simple turning point $c$ the quantity $\mathcal{V}_\delta$ computed at distance at least $\delta$ from $c$ satisfies $\delta^{3/2}\mathcal{V}_\delta \to 5/(24\sqrt{2|V'(c)|})$.
5. (**Linear potential**) If $V - E = \beta(x - c)$, then $\operatorname{Ai}(\mu(x - c))$ with $\mu = (2\beta/h^2)^{1/3}$ is a solution. With $q = \sqrt{2\beta|x - c|}$, $T = \frac23q|x - c|$ and $A = \pi^{-1/2}(2\beta h)^{1/6}$ it equals $Aq^{-1/2}\sin(T/h + \pi/4)$ on the allowed side and $\frac12Aq^{-1/2}e^{-T/h}$ on the forbidden side, with relative errors $O(h/T)$.
6. (**Energies between walls**) Let $E > \max V$ and $e^{h\mathcal{V}} - 1 < \frac12$. If $\psi \ne 0$ solves the equation with $\psi(a) = \psi(b) = 0$ and has $k - 1$ zeros in $(a, b)$, then $|\int_a^bp - \pi hk| \le \frac\pi2h(e^{h\mathcal{V}} - 1)$, which is $O(h^2)$ uniformly for $E \ge E_* > \max V$.
:::

## 직관

퍼텐셜이 상수이면 해는 파장이 일정한 물결 $e^{\pm ipx/h}$입니다. 퍼텐셜이 아주 천천히 변하면 어떻게 되겠습니까? 눈앞의 몇 파장 안에서는 퍼텐셜이 거의 상수이므로, 물결은 그 자리의 운동량 $p(x)$에 맞는 파장으로 출렁일 것입니다. 그래서 위상은 $px$가 아니라 $\int p\,dx$로 쌓입니다.

진폭이 $p^{-1/2}$인 까닭은 확률의 흐름입니다. 정상상태에서는 어느 자리에서나 같은 양이 흘러야 합니다. 흐르는 양은 대략 (밀도) × (속도)이므로 밀도는 $1/p$에 비례합니다. 고전역학의 입자도 빠르게 지나가는 곳에는 짧게 머무릅니다.

버린 것은 되비친 파동입니다. 퍼텐셜이 변하는 곳에서는 조금씩 반사가 일어나는데, 그 양을 모두 모은 것이 $\mathcal{V}$에 $h$를 곱한 크기를 넘지 않는다는 것이 (1)입니다. 전환점에서는 입자가 멈추었다 돌아섭니다. 그곳에서는 파장이 한없이 길어지므로 "몇 파장 안에서는 상수"라는 말이 뜻을 잃습니다.

## 증명

:::idea
어림한 식을 $Y$라 하고 해를 $Yg$로 놓으면, $g$의 방정식에는 $F''$이 든 작은 항 하나만 남는다. 이것을 적분방정식으로 바꾸면 핵이 $\frac1\Lambda$로 눌리고 그론월 부등식이 끝낸다.
:::

:::hint
$Y = Fe^{i\Lambda S}$를 두 번 미분하면 일차의 항이 지워지고 $Y'' = \bigl(\frac{F''}{F} - \Lambda^2f\bigr)Y$가 된다.
:::

:::hint
(6)에서는 실수인 해를 $\operatorname{Im}y_{+}$로 적고, $y_{+}$의 편각이 순증가하는지 본다.
:::

:::proof
$F^{-4} = f$이므로 $S' = F^{-2}$이다.

**1의 증명.** $y_{+}$만 보면 된다. $f$가 실수값이므로 $\overline{y_{+}}$는 부호를 바꾼 것의 조건을 만족하고, 초깃값이 같은 해는 하나뿐이기 때문이다.

$Y = Fe^{i\Lambda S}$라 하자. $Y' = (F' + i\Lambda F^{-1})e^{i\Lambda S}$이고
$$
\begin{aligned}
Y'' &= \bigl(F'' - i\Lambda F^{-2}F' \\
&\qquad + i\Lambda F^{-2}F' - \Lambda^2F^{-3}\bigr)e^{i\Lambda S} \\
&= \Bigl(\frac{F''}{F} - \Lambda^2f\Bigr)Y
\end{aligned}
$$
이다. $y_{+}$를 $y_{+}(a) = Y(a)$, $y_{+}'(a) = Y'(a)$인 $y'' = -\Lambda^2fy$의 해라 하자. 실수부와 허수부에 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (i)을 쓰면 하나 있고 하나뿐이다. $Y$는 $0$이 되지 않으므로 $g = y_{+}/Y$가 두 번 연속미분가능하고 $g(a) = 1$, $g'(a) = 0$이다. $y_{+} = Yg$를 방정식에 넣으면 $Yg'' + 2Y'g' + \frac{F''}{F}Yg = 0$이고, $Y$를 곱하면
$$
\bigl(F^2e^{2i\Lambda S}g'\bigr)' = -FF''e^{2i\Lambda S}g
$$
이다. 적분하면
$$
\begin{aligned}
g'(x) &= -\frac{1}{F(x)^2}\int_a^x e^{-2i\Lambda(S(x) - S(t))} \\
&\qquad \cdot F(t)F''(t)g(t)\,dt
\end{aligned}
$$
이다. 이 식을 (가)라 하자. 이제
$$
\begin{aligned}
&K(x, t) = \frac{1 - e^{-2i\Lambda(S(x) - S(t))}}{2i\Lambda}, \\
&G(x) = 1 \\
&\ - \int_a^x K(x, t)F(t)F''(t)g(t)\,dt
\end{aligned}
$$
라 하자. $K(x, x) = 0$이고 $\partial_xK(x, t) = F(x)^{-2}e^{-2i\Lambda(S(x) - S(t))}$이다. $G$의 적분에서 $x$에만 달린 인수를 적분 밖으로 꺼내어 미분하면 $G' = g'$이고 $G(a) = 1 = g(a)$이므로 $G = g$이다. $t \le x$이면 $|K(x, t)| \le \frac1\Lambda$이다. 따라서
$$
\begin{aligned}
|g(x)| &\le 1 + \frac1\Lambda\int_a^x|FF''|\,|g|\,dt
\end{aligned}
$$
이고, $v(x) = \int_a^x|FF''|$라 하면 [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $|g(x)| \le e^{v(x)/\Lambda}$이다. $\varepsilon_{+} = g - 1$이므로
$$
\begin{aligned}
|\varepsilon_{+}(x)| &\le \frac1\Lambda\int_a^x v'(t)e^{v(t)/\Lambda}\,dt \\
&= e^{v(x)/\Lambda} - 1 \\
&\le e^{\mathcal{V}/\Lambda} - 1
\end{aligned}
$$
이다. (가)에서 $|g'(x)| \le F(x)^{-2}\int_a^xv'e^{v/\Lambda} \le \sqrt{f(x)}\,\Lambda(e^{\mathcal{V}/\Lambda} - 1)$이다.

일차독립은 $a$에서 본다. $c_1y_{+} + c_2y_{-} = 0$이면 $a$에서의 값에서 $c_1 + c_2 = 0$이고, 도함수의 값에서 $i\Lambda F(a)^{-1}(c_1 - c_2) = 0$이므로 $c_1 = c_2 = 0$이다.

**2의 증명.** $i\Lambda$를 $\Lambda$로 바꾸어 같은 계산을 한다. $Y = Fe^{\Lambda S}$이면 $Y'' = \bigl(\frac{F''}{F} + \Lambda^2f\bigr)Y$이고, $g = z_{+}/Y$는 핵이
$$
K(x, t) = \frac{1 - e^{-2\Lambda(S(x) - S(t))}}{2\Lambda}
$$
인 같은 적분방정식을 만족한다. $t \le x$이면 $0 \le K \le \frac{1}{2\Lambda}$이므로 어림이 나온다. 모두 실수값이다. $z_{-}$는 $x$를 $a + b - x$로 뒤집은 방정식에 이 결과를 쓰고 상수 $e^{-\Lambda S(b)}$을 곱하여 얻는다. $\mathcal{V}$는 뒤집어도 같다.

**3의 증명.** $|e^{\pm i\Lambda S}| = 1$이고 $F^2 = f^{-1/2} = \frac1p$이다.

**4의 증명.** $p^2 = 2(E - V)$를 미분하면 $pp' = -V'$이므로 $\bigl(\frac hp\bigr)' = -\frac{hp'}{p^2} = \frac{hV'}{p^3}$이다. $F = f^{-1/4}$에서
$$
FF'' = \frac{5}{16}f^{-5/2}(f')^2 - \frac14f^{-3/2}f''
$$
이다. 이 식을 (나)라 하자. $m = 2|V'(c)|$라 하자. $c$의 오른쪽에서 $r = x - c$로 쓰면 $r \to 0$일 때 $\frac{f}{r} \to m$, $f' \to m$이고 $f''$은 유계이다. 따라서 $r^{5/2}|FF''|$은 $\frac{5}{16}m^{-5/2}m^2 = \frac{5}{16\sqrt m}$로 간다. $\eta > 0$에 대하여 $0 < r \le r_0$에서 그 차가 $\eta$ 이하가 되게 $r_0$을 잡으면, $[c + r_0, b]$ 위의 적분은 $\delta$와 상관없는 수이고
$$
\int_\delta^{r_0}r^{-5/2}dr = \frac23\bigl(\delta^{-3/2} - r_0^{-3/2}\bigr)
$$
이므로, $\delta$가 충분히 작으면 $\delta^{3/2}\mathcal{V}_\delta$와 $\frac23\cdot\frac{5}{16\sqrt m} = \frac{5}{24\sqrt m}$의 차는 $2\eta$보다 작다. 다른 쪽은 $x$를 뒤집는다.

**5의 증명.** $h^2\mu^3 = 2\beta$이고 $\operatorname{Ai}''(s) = s\operatorname{Ai}(s)$이므로([[airy-function|에어리 함수]]의 (1))
$$
\begin{aligned}
\tfrac12h^2\psi''(x) &= \tfrac12h^2\mu^3(x - c)\psi(x) \\
&= (V(x) - E)\psi(x)
\end{aligned}
$$
이다. $s = \mu|x - c|$라 하면 $\mu^{3/2} = \frac{\sqrt{2\beta}}{h}$에서
$$
\frac23s^{3/2} = \frac{T(x)}{h}
$$
이다. 또 $\mu^{-1/4} = (2\beta)^{-1/12}h^{1/6}$이고 $q^{-1/2} = (2\beta)^{-1/4}|x - c|^{-1/4}$이므로 $\pi^{-1/2}s^{-1/4} = Aq(x)^{-1/2}$이다. $x > c$일 때의 부등식은 [[airy-function-asymptotics|에어리 함수의 점근 전개]]의 (1)에서 $N = 1$로 놓은 것이다. 오차는 $\frac{5}{48}s^{-3/2} = \frac{5}{48}\cdot\frac{2h}{3T}$이다. $x < c$일 때는 그 항목의 (2)이다. $T \ge 2h$이면 $s^{3/2} \ge 3 > 2^{3/2}$이므로 $s \ge 2$이고, 오차는 어떤 상수에 $s^{-3/2} = \frac{2h}{3T}$를 곱한 것 이하이다.

**6의 증명.** $\psi$의 실수부와 허수부도 같은 문제의 해이고, $a$에서 $0$인 해는 $a$에서의 도함수의 값으로 정해지므로 상수배를 빼면 하나뿐이다. $\Lambda = \frac1h$인 (1)의 $y_{+}$는 $y_{+}(a) = F(a)$가 실수이고 $\operatorname{Im}y_{+}'(a) \ne 0$이므로, $\psi$는 $\operatorname{Im}y_{+}$의 $0$이 아닌 상수배이다.

$g = 1 + \varepsilon_{+}$라 하자. $|g - 1| \le \varepsilon < 1$이므로 $\operatorname{Re}g > 0$이고 편각 $\arg g \in (-\frac\pi2, \frac\pi2)$가 연속미분가능하며 $|\arg g| \le \arcsin\varepsilon \le \frac\pi2\varepsilon$이다.
$$
\theta(x) = \frac1h\int_a^xp + \arg g(x)
$$
라 하면 $\operatorname{Im}y_{+} = F|g|\sin\theta$이고 $\theta(a) = 0$이다. $(\arg g)' = \operatorname{Im}\frac{g'}{g}$이므로 (1)에 의해
$$
\theta' \ge \frac ph\Bigl(1 - \frac{\varepsilon}{1 - \varepsilon}\Bigr) > 0
$$
이다. 따라서 $\theta$는 순증가하고, $\psi$는 $\theta$가 $\pi$의 정수배인 곳에서만 $0$이 된다. $\psi(b) = 0$이므로 $\theta(b) = \pi k'$인 자연수 $k'$이 있고, $(a, b)$에서 $\theta$는 $\pi, \dots, (k' - 1)\pi$를 한 번씩 지난다. 곧 $k' = k$이고
$$
\Bigl|\frac1h\int_a^bp - \pi k\Bigr| = |\arg g(b)| \le \frac\pi2\varepsilon
$$
이다.

$E \ge E_*$이면 $f = 2(E - V) \ge 2(E_* - \max V) > 0$이고 $f' = -2V'$, $f'' = -2V''$은 $E$와 상관없이 유계이므로, (나)에 의해 $\mathcal{V}$는 $E$와 상관없는 수 $M$ 이하이다. $e^{hM} - 1$은 $h \to 0$일 때 $O(h)$이다.
:::

:::remark[증명하지 않은 것]
양자역학 책에는 (5)의 위상 $\frac\pi4$를 일반의 전환점에 쓰는 **이음식**(connection formula)과, 거기서 나오는 $\int p\,dx = \pi h(k - \frac12)$라는 양자화 조건이 있습니다. 전환점 둘레에서 $V$를 일차함수로 바꾸어도 되는 까닭을 밝혀야 하는데, 이 항목에서는 증명하지 않았습니다. (6)은 전환점이 없고 양쪽에 벽이 있을 때의 것이어서 $\frac12$이 없습니다. 또 (6)은 고윳값이 만족하는 조건이고, 자연수 $k$마다 고윳값이 있다는 말은 아닙니다.
:::

## 예시와 반례

:::example[오차 부등식은 얼마나 정확합니까?]
$[0, 1]$에서 $f(x) = 1 + x^2$이면 $\mathcal{V}$는 약 $0.2154$입니다. $\Lambda = 10$일 때 (1)의 오차의 한계는 약 $0.0218$이고, 방정식을 수치로 풀어 잰 $|\varepsilon_{+}|$의 최댓값은 약 $0.0119$입니다. $\Lambda = 100$이면 각각 약 $0.00216$과 $0.00107$입니다. $\Lambda$가 열 배가 되면 오차는 약 십분의 일이 됩니다.
:::

:::example[기울어진 상자의 에너지]
$[0, 1]$에서 $V(x) = x$이고 $h = 0.1$입니다. $E > 1$이면
$$
\int_0^1 p\,dx = \frac{(2E)^{3/2} - (2E - 2)^{3/2}}{3}
$$
입니다. $k = 5$일 때 이 값이 $5\pi h$가 되는 $E$는 약 $1.75083$입니다. 안쪽에서 네 번 $0$이 되는 해의 에너지를 수치로 구하면 약 $1.74959$입니다. $k = 7$이면 $2.92670$과 $2.92642$로 더 가깝습니다. 에너지가 벽보다 높아질수록 $\mathcal{V}$가 작아지기 때문입니다.
:::

:::example[상수인 퍼텐셜에서는 정확합니다]
$f$가 상수이면 $F'' = 0$이므로 $\mathcal{V} = 0$이고 어림은 정확한 해입니다. (6)은 상자의 에너지 $E - V = \frac{\pi^2h^2k^2}{2(b - a)^2}$을 오차 없이 줍니다.
:::

:::counterexample[전환점까지 밀고 갈 수는 없습니다]
$f(x) = x$를 $[\delta, 1]$에서 보면 $\mathcal{V} = \frac{5}{24}(\delta^{-3/2} - 1)$입니다. $\Lambda = 10$, $\delta = 0.05$이면 (1)의 한계는 약 $5.3$이고, 수치로 잰 오차도 약 $1.5$여서 어림이 쓸모가 없습니다. 어림을 믿으려면 $h\delta^{-3/2}$이 작아야 하므로, 전환점에서 $h^{2/3}$보다 훨씬 멀리 떨어져 있어야 합니다.
:::

## 확인 질문

:::check[$\Lambda$를 고정하고 구간을 늘여도 어림이 좋습니까?]
$\int|FF''|$가 온 구간에서 유한하면 그렇습니다. 예를 들어 $f(x) = x$이면 $FF'' = \frac{5}{16}x^{-5/2}$이므로 $[1, \infty)$에서 적분이 유한하고, 오차의 한계는 구간을 아무리 늘여도 커지지 않습니다.
:::

:::check[(2)에서 줄어드는 해를 왜 $b$에서 시작합니까?]
$a$에서 시작하여 $g = z/(Fe^{-\Lambda S})$의 적분방정식을 만들면 핵이 $\frac{e^{2\Lambda(S(x) - S(t))} - 1}{2\Lambda}$이 되어 지수함수의 빠르기로 커집니다. 줄어드는 해에 커지는 해가 조금만 섞여도 곧 커지는 해가 이기기 때문입니다. $b$에서 거꾸로 오면 그런 일이 없습니다.
:::
