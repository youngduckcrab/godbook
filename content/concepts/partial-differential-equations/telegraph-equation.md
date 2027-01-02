---
title: 전신 방정식
title_en: The Telegraph Equation
aliases: [전신선 방정식, 전송선 방정식, 일그러지지 않는 전송선, telegraph equation, telegrapher's equation, transmission line equation, distortionless line]
kind: theorem
field: partial-differential-equations
msc: ["35L15", "35L05", "35B40"]
level: grad
summary: 저항과 누설이 있는 긴 전선의 전압이 만족하는 전신 방정식을 다룬다. 지수함수를 곱해 일계 시간 미분을 없애면 파동방정식에 상수배 항이 붙은 것이 된다. 저항과 누설의 비율이 맞으면 신호가 줄어들기만 하고 모양은 지킨다는 것, 에너지가 줄어든다는 것, 긴 물결은 열처럼 퍼진다는 것을 보인다.
requires: [wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, klein-gordon-equation, derivative-and-monotonicity, parameter-integrals-over-open-sets, dispersion-relation]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "7.6절의 전신 방정식 (pp.100–101)"
    checked: original
    note: "출처는 n = 1 이고 b = 0 인 꼴 u_tt − γ²u_xx + 2λ̂u_t = 0 을 전신 방정식이라 하고, 지수함수를 넣어 근의 실수부가 0 이하라는 것을 보여 감쇠하는 파동방정식이라고도 부른다. p.101 의 근의 식은 (5)의 근의 식과 같다. 회로에서 나오는 일반 꼴과 (1)–(5)의 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.7.8절, 식 (2.61) (p.167); Problem 2.32 (pp.243–244)"
    checked: original
    note: "감쇠 항 bu_t 를 더한 1차원 파동방정식이다. Problem 2.32 는 양 끝을 묶은 구간에서 변수를 분리해 e^{−bt/2} 이 곱해진 사인 급수를 얻게 한다. 이 지수함수가 (1)에서 일계 시간 미분을 없앨 때 나오는 것이다. 출처의 b 는 이 항목의 a + b 에 해당한다."
  - ref: zuazua-exact-controllability-wave-equation
    loc: "1.2절, 식 (1.11)–(1.21) (pp.5–6)"
    checked: original
    note: "유계인 영역의 디리클레 조건에서 감쇠 항 a(x)y′ 이 있으면 에너지가 줄고, a 가 어떤 양수 이상이면 지수함수로 줄어든다는 것을 보인다. 에너지를 미분하는 계산은 b = 0 인 (4)와 통한다. 이 항목의 공간은 전체 공간이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $c$는 양의 실수이고 $a$, $b$는 $0$ 이상인 실수이다. $\mathbb{R}^n \times I$에서의 해와 초깃값, $\operatorname{grad}$, $\operatorname{lap}$은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, $I$는 $0$을 품고 점을 둘 이상 갖는 구간이다. 방정식
$$
\begin{aligned}
&\partial_t\partial_tu + (a + b)\,\partial_tu + ab\,u \\
&\quad = c^2\operatorname{lap} u
\end{aligned} \quad (\ast)
$$
를 **전신 방정식**(telegraph equation)이라 한다. $(\ast)$의 해는 $-(a + b)\partial_tu - ab\,u$를 외력으로 보았을 때의 해를 말한다. $a = b = 0$이면 파동방정식이다. 초깃값이 같은 해는 하나뿐이다([[finite-propagation-speed-of-waves|파동의 유한한 전파 속도]]의 (2)).

다음이 성립한다.

1. (**일계 시간 미분을 없애기**) $u : \mathbb{R}^n \times I \to \mathbb{R}$가 함수이고
   $$
   v(x, t) = e^{(a + b)t/2}u(x, t)
   $$
   라 하자. $u$가 $(\ast)$의 해인 것은 정확히 $v$가
   $$
   \begin{aligned}
   &\partial_t\partial_tv = c^2\operatorname{lap} v \\
   &\quad + \Bigl(\frac{a - b}{2}\Bigr)^2v
   \end{aligned} \quad (\ast\ast)
   $$
   의 해일 때이다. $u$의 초깃값이 $f$, $g$이면 $v$의 초깃값은 $f$와 $g + \frac{a + b}{2}f$이다.
2. (**일그러지지 않는 선**) $a = b$이면 $(\ast)$의 해는 정확히 파동방정식의 해 $w$로 $u(x, t) = e^{-at}w(x, t)$라 적히는 함수이다. 특히 $n = 1$이고 $F : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하면 $e^{-at}F(x - ct)$와 $e^{-at}F(x + ct)$는 해이다.
   거꾸로 $n = 1$, $I = \mathbb{R}$이고, 영함수가 아닌 두 번 연속미분가능한 $F$가 어떤 구간 밖에서 $0$이며, 실수 $\gamma$가 있어 $e^{-\gamma t}F(x - ct)$가 $(\ast)$의 해이면 $a = b = \gamma$이다.
3. (**줄에서의 식**) $n = 1$이고 $f : \mathbb{R} \to \mathbb{R}$가 두 번, $g : \mathbb{R} \to \mathbb{R}$가 한 번 연속미분가능하다고 하자. $q = \bigl(\frac{a - b}{2}\bigr)^2$으로 두고 $k_q$는 [[klein-gordon-equation|클라인–고르돈 방정식]]의 것이라 하자. 초깃값이 $f$, $g$인 $\mathbb{R} \times \mathbb{R}$에서의 $(\ast)$의 하나뿐인 해는, $\gamma(y) = g(y) + \frac{a + b}{2}f(y)$로 쓰면
   $$
   \begin{aligned}
   &e^{(a + b)t/2}u(x, t) \\
   &\ = \frac{f(x + ct) + f(x - ct)}{2} \\
   &\quad + \frac{1}{2c}\int_{x - ct}^{x + ct} \bigl(\gamma(y)\,k_q(x - y, t) \\
   &\qquad\quad + f(y)\,\partial_tk_q(x - y, t)\bigr)\,dy
   \end{aligned}
   $$
   로 정해진다.
4. (**에너지의 감소**) $u$가 $\mathbb{R}^n \times I$에서 $(\ast)$의 해이고 초깃값이 어떤 공 밖에서 $0$이라 하자.
   $$
   \begin{aligned}
   &\mathcal{E}(t) = \int_{\mathbb{R}^n} \Bigl(\frac{1}{2}(\partial_tu)^2 \\
   &\quad + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2 \\
   &\quad + \frac{ab}{2}u^2\Bigr)(x, t)\,dx
   \end{aligned}
   $$
   로 정한 $\mathcal{E}$는 $I$에서 연속미분가능하고
   $$
   \begin{aligned}
   &\mathcal{E}'(t) \\
   &\ = -(a + b)\int_{\mathbb{R}^n} \partial_tu(x, t)^2\,dx \\
   &\ \le 0
   \end{aligned}
   $$
   이다. 따라서 $\mathcal{E}$는 [[derivative-and-monotonicity|단조감소]]이다.
5. (**긴 물결은 열처럼 줄어든다**) $n = 1$, $a > 0$, $b = 0$이라 하자. $\xi$가 실수이고 $p = 2\pi c|\xi| \le \frac{a}{2}$이면, $e^{2\pi ix\xi + \lambda t}$의 실수부와 허수부가 모두 $(\ast)$의 해인 복소수 $\lambda$는 두 실수
   $$
   \lambda_\pm = -\frac{a}{2} \pm \sqrt{\frac{a^2}{4} - p^2}
   $$
   뿐이다. $-a \le \lambda_- \le -\frac{a}{2}$이고
   $$
   \Bigl| \lambda_+ + \frac{p^2}{a} \Bigr| \le \frac{4p^4}{a^3}
   $$
   이다. $-\frac{p^2}{a} = -\frac{4\pi^2c^2\xi^2}{a}$은 $e^{2\pi ix\xi + \lambda t}$이 확산의 방정식 $\partial_tw = \frac{c^2}{a}\,\partial_1\partial_1w$를 만족하게 하는 $\lambda$의 값이다.
:::

:::english
Let $n$ be a natural number, $c > 0$, $a, b \ge 0$, and let $I$ be an interval containing $0$ with at least two points. The equation $(\ast)$: $\partial_t\partial_tu + (a + b)\partial_tu + ab\,u = c^2\operatorname{lap} u$ is the telegraph equation. Its solutions are solutions of the wave equation with $-(a + b)\partial_tu - ab\,u$ regarded as the forcing term. For $a = b = 0$ it is the wave equation. Solutions with the same initial data are equal.

1. (**Removing the first time derivative**) Let $u : \mathbb{R}^n \times I \to \mathbb{R}$ and $v(x, t) = e^{(a + b)t/2}u(x, t)$. Then $u$ solves $(\ast)$ exactly when $v$ solves $(\ast\ast)$: $\partial_t\partial_tv = c^2\operatorname{lap} v + (\frac{a - b}{2})^2v$. If $u$ has initial data $f$, $g$, then $v$ has initial data $f$ and $g + \frac{a + b}{2}f$.
2. (**Distortionless line**) If $a = b$, the solutions of $(\ast)$ are exactly the functions $e^{-at}w(x, t)$ with $w$ a solution of the wave equation. In particular, for $n = 1$ and $F$ twice continuously differentiable, $e^{-at}F(x - ct)$ and $e^{-at}F(x + ct)$ are solutions. Conversely, let $n = 1$, $I = \mathbb{R}$, and let $F$ be twice continuously differentiable, not identically zero, and zero outside some interval. If $e^{-\gamma t}F(x - ct)$ solves $(\ast)$ for some real $\gamma$, then $a = b = \gamma$.
3. (**Formula on the line**) Let $n = 1$, $f$ twice and $g$ once continuously differentiable, $q = (\frac{a - b}{2})^2$, and let $k_q$ be as in the entry on the Klein–Gordon equation. With $\gamma(y) = g(y) + \frac{a + b}{2}f(y)$, the unique solution of $(\ast)$ on $\mathbb{R} \times \mathbb{R}$ with initial data $f$, $g$ is determined by $e^{(a + b)t/2}u(x, t) = \frac12(f(x + ct) + f(x - ct)) + \frac{1}{2c}\int_{x - ct}^{x + ct} (\gamma(y)k_q(x - y, t) + f(y)\partial_tk_q(x - y, t))\,dy$.
4. (**Decay of energy**) Let $u$ solve $(\ast)$ on $\mathbb{R}^n \times I$ with initial data vanishing outside some ball. Then $\mathcal{E}(t) = \int (\frac12(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2 + \frac{ab}{2}u^2)\,dx$ is continuously differentiable on $I$ and $\mathcal{E}'(t) = -(a + b)\int \partial_tu(x, t)^2\,dx \le 0$. Hence $\mathcal{E}$ is decreasing.
5. (**Long waves decay like heat**) Let $n = 1$, $a > 0$, $b = 0$. If $\xi$ is real and $p = 2\pi c|\xi| \le \frac{a}{2}$, the only complex $\lambda$ for which the real and imaginary parts of $e^{2\pi ix\xi + \lambda t}$ both solve $(\ast)$ are the real numbers $\lambda_\pm = -\frac{a}{2} \pm \sqrt{\frac{a^2}{4} - p^2}$. Moreover $-a \le \lambda_- \le -\frac{a}{2}$ and $|\lambda_+ + \frac{p^2}{a}| \le \frac{4p^4}{a^3}$. Here $-\frac{p^2}{a} = -\frac{4\pi^2c^2\xi^2}{a}$ is the value of $\lambda$ for which $e^{2\pi ix\xi + \lambda t}$ satisfies the diffusion equation $\partial_tw = \frac{c^2}{a}\partial_1\partial_1w$.
:::

## 직관

긴 전선에 신호를 보낸다고 합시다. 길이당 저항을 $\mathrm{R}$, 인덕턴스를 $\mathrm{L}$, 두 선 사이로 새는 정도를 $\mathrm{G}$, 전기 용량을 $\mathrm{C}$라 하면 전압 $V$와 전류 $J$는
$$
\begin{aligned}
\mathrm{L}\,\partial_tJ + \mathrm{R}J &= -\partial_xV, \\
\mathrm{C}\,\partial_tV + \mathrm{G}V &= -\partial_xJ
\end{aligned}
$$
를 만족합니다. 둘째 식을 $t$로, 첫째 식을 $x$로 미분해 $J$를 없애면 $V$가 $(\ast)$를 만족하고, $a = \mathrm{R}/\mathrm{L}$, $b = \mathrm{G}/\mathrm{C}$, $c^2 = 1/(\mathrm{L}\mathrm{C})$입니다. $a$는 저항이, $b$는 누설이 신호를 줄이는 빠르기입니다.

신호가 줄어드는 것은 받는 쪽에서 키우면 됩니다. 곤란한 것은 모양이 뭉개지는 것입니다. 점과 선이 서로 번지면 읽을 수가 없습니다. (1)은 뭉개짐의 크기를 정하는 것이 $a$나 $b$가 아니라 둘의 차라는 것을 말합니다. 저항만 있는 선보다, 일부러 누설을 늘려 두 비율을 맞춘 선이 신호를 더 깨끗이 전합니다. 실제로는 새게 하는 대신 인덕턴스를 늘려 $\mathrm{R}/\mathrm{L}$을 낮춥니다.

(5)는 저항만 있는 선에서 오래 지난 뒤에 무엇이 남는지를 짐작하게 합니다. 짧은 물결은 떨면서 $e^{-at/2}$으로 사라지고, 긴 물결만 천천히 사라집니다. 그 빠르기가 확산 계수 $c^2/a$인 열방정식의 것과 거의 같습니다. 그러니 오래된 신호는 파동이 아니라 번지는 얼룩처럼 보이리라고 짐작할 수 있습니다. 해 전체가 열방정식의 해에 가까워진다는 정리는 이 강의에서 증명하지 않습니다.

## 증명

:::idea
모두 (1)에서 나옵니다. 마찰의 항은 지수함수를 곱하면 사라지고, 그 대가로 상수배의 항이 남습니다. (2)는 그 상수가 $0$인 경우이고 (3)은 상수배의 항이 있는 줄의 식을 그대로 쓴 것입니다.
:::

:::hint
$u = e^{-st}v$를 넣고 $\partial_tv$의 계수가 $0$이 되게 $s$를 정하세요.
:::

:::hint
(5)에서는 $\lambda_+ = -\dfrac{p^2}{\frac{a}{2} + \sqrt{\frac{a^2}{4} - p^2}}$으로 고쳐 쓰면 어림하기 쉽습니다.
:::

:::proof
**(1).** $s = \frac{a + b}{2}$라 하자. $e^{st}$은 매끄럽고 $0$이 되지 않으므로 $u$와 $v$의 한쪽이 해의 정의에 있는 매끄러움의 조건을 만족하면 다른 쪽도 그렇다. $u = e^{-st}v$를 $I$의 안쪽에서 미분하면
$$
\begin{aligned}
&\partial_t\partial_tu + 2s\,\partial_tu + ab\,u \\
&\ = e^{-st}\bigl(\partial_t\partial_tv - 2s\,\partial_tv + s^2v \\
&\qquad + 2s\,\partial_tv - 2s^2v + ab\,v\bigr) \\
&\ = e^{-st}\bigl(\partial_t\partial_tv - (s^2 - ab)v\bigr)
\end{aligned}
$$
이고 $\operatorname{lap} u = e^{-st}\operatorname{lap} v$이다. $s^2 - ab = (\frac{a - b}{2})^2$이다. 초깃값은 $v = e^{st}u$와 $\partial_tv = e^{st}(\partial_tu + su)$에 $t = 0$을 넣은 것이다.

**(2).** $a = b$이면 $s = a$이고 $(\ast\ast)$는 파동방정식이다. $F(x \mp ct)$는 파동방정식의 해이다(여러 차원의 파동방정식의 (3)의 (i)).

거꾸로 $u = e^{-\gamma t}F(x - ct)$가 해라 하자. $(\ast)$에 넣고 $e^{\gamma t}$을 곱하면 모든 실수 $z = x - ct$에서
$$
\begin{aligned}
&c\,(2\gamma - a - b)F'(z) \\
&\quad + (\gamma^2 - (a + b)\gamma + ab)F(z) = 0
\end{aligned}
$$
이다($c^2F''$은 지워진다). 첫째 계수를 $\alpha$, 둘째 계수를 $\beta$라 하자. $\alpha \ne 0$이면 $F' = -\frac{\beta}{\alpha}F$이므로 $e^{\beta z/\alpha}F(z)$의 도함수가 $0$이고 이 함수는 상수이다. $F$가 어떤 구간 밖에서 $0$이므로 $F = 0$이 되어 가정에 어긋난다. 따라서 $\alpha = 0$이고, $F$가 영함수가 아니므로 $\beta = 0$이다. $\gamma = \frac{a + b}{2}$를 $\beta = (\gamma - a)(\gamma - b) = 0$에 넣으면 $-(\frac{a - b}{2})^2 = 0$이므로 $a = b = \gamma$이다.

**(3).** (1)에 의해 $v = e^{(a + b)t/2}u$는 $\partial_t\partial_tv = c^2\partial_1\partial_1v + qv$의 해이고 초깃값은 $f$와 $\gamma$이다. $\gamma$는 연속미분가능하므로 클라인–고르돈 방정식의 (6)을 쓴다.

**(4).** 전파 속도의 (3)을 $(\ast)$에 쓰면($\partial_tu$와 $u$의 계수는 $-(a + b)$와 $-ab$이다) $t$가 $I$에 포함되는 닫힌구간을 움직이는 동안 $u(\cdot, t)$는 한 공 밖에서 $0$이고, 공을 조금 키우면 $\partial_tu(\cdot, t)$도 그렇다. 따라서 $h = -(a + b)\partial_tu - ab\,u$는 전파 속도의 (4)의 가정을 만족하고, $\int (\frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2)$은 연속미분가능하며 도함수가 $\int h\,\partial_tu$이다. $I$의 점마다 그 점을 품고 $I$에서 열린 유계 구간에서 $\frac{ab}{2}\int u^2$의 도함수는 $ab\int u\,\partial_tu$이고 연속이다([[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4). 끝 시각에서도 $\partial_tu$가 $t$에 대한 도함수이다). 더하면 $ab\int u\,\partial_tu$가 지워진다.

**(5).** $(\ast)$에 $e^{2\pi ix\xi + \lambda t}$을 넣으면 $\lambda^2 + a\lambda + p^2 = 0$을 얻고([[dispersion-relation|분산 관계]]의 $(\ast\ast)$에서 $a$를 $\frac{a}{2}$로, $\mu$를 $0$으로 둔 것이다), $p \le \frac{a}{2}$이므로 근은 진술의 두 실수이다. $d = \frac{a}{2} + \sqrt{\frac{a^2}{4} - p^2}$으로 두면 $\frac{a}{2} \le d \le a$이고 $\lambda_- = -d$, $\lambda_+\lambda_- = p^2$이므로 $\lambda_+ = -\frac{p^2}{d}$이다. $\lambda_+ + \lambda_- = -a$에서 $a - d = -\lambda_+ = \frac{p^2}{d} \le \frac{2p^2}{a}$이다. 그러므로
$$
\begin{aligned}
&\Bigl| \lambda_+ + \frac{p^2}{a} \Bigr| = p^2\,\frac{a - d}{ad} \\
&\ \le p^2 \cdot \frac{2p^2}{a} \cdot \frac{2}{a^2} = \frac{4p^4}{a^3}
\end{aligned}
$$
이다. $\partial_tw = \frac{c^2}{a}\partial_1\partial_1w$에 지수함수를 넣으면 $\lambda = -\frac{4\pi^2c^2\xi^2}{a}$이다.
:::

## 예시와 반례

:::example[비율을 맞춘 선과 맞추지 않은 선]
$c = 1$이고 처음 모양이 $f$, 처음 속도가 $g = -f' - \frac{a + b}{2}f$인 신호를 보냅시다. $\gamma = -f'$이므로 마찰이 없을 때 오른쪽으로만 가는 신호를 $e^{-(a + b)t/2}$으로 줄인 것과 처음에 같습니다.

$a = b = 1$이면 답은 정확히 $e^{-t}f(x - t)$입니다. $a = 2$, $b = 0$이어도 $\frac{a + b}{2} = 1$이므로 앞머리는 똑같이 $e^{-t}$으로 줄어듭니다. 그러나 $q = 1$이어서 (3)의 적분이 남고, 앞머리가 지나간 자리에 꼬리가 끌립니다. 앞머리가 줄어드는 빠르기는 같은데 모양은 지켜지지 않습니다.
:::

:::example[긴 물결의 근]
$a = 1$, $b = 0$, $c = 1$이라 합시다. $p = 0.1$이면 $\lambda_+ = -\frac{1}{2} + \sqrt{0.24} = -0.010102$이고 $-p^2/a = -0.01$입니다. 차는 $0.000102$로 $4p^4/a^3 = 0.0004$보다 작습니다. $p = \frac{1}{2}$이면 $\lambda_+ = -\frac{1}{2}$이고 $-p^2/a = -\frac{1}{4}$입니다. 차 $\frac{1}{4}$은 어림의 오른쪽과 같습니다.
:::

:::counterexample[에너지가 줄어든다고 제곱의 적분이 줄어드는 것은 아니다]
$n = 1$, $b = 0$, $a > 0$이라 합시다. $f = 0$이고 $g \ne 0$이 어떤 구간 밖에서 $0$이면 $\int u(x, 0)^2\,dx = 0$이지만 곧바로 양수가 됩니다. 처음에 움직이는 쪽에 있던 에너지가 모양으로 옮겨 가기 때문입니다. $b = 0$이면 $\mathcal{E}$에 $u^2$의 항이 없어 $\mathcal{E}$는 이것을 막지 못합니다.
:::

:::counterexample[마찰이 있어도 에너지가 지수함수로 줄지 않을 수 있다]
$n = 1$, $b = 0$, $a > 0$에서 $\lambda_+$는 $\xi$가 $0$으로 갈 때 $0$으로 갑니다. 물결마다 지수함수로 줄어들지만 아주 긴 물결은 얼마든지 천천히 줄어들므로, 모든 물결에 통하는 하나의 빠르기 $e^{-\varepsilon t}$은 없습니다. $a$와 $b$가 모두 양수이면 사정이 다릅니다. $\xi = 0$에서도 근은 $-a$와 $-b$입니다.
:::

## 확인 질문

:::check[$n = 1$, $a = b$이고 초깃값이 $f$, $g$이면 해를 달랑베르 식처럼 적을 수 있습니까?]
네. $v = e^{at}u$가 초깃값이 $f$, $g + af$인 파동방정식의 해이므로 $u = e^{-at}\bigl(\frac{1}{2}(f(x + ct) + f(x - ct)) + \frac{1}{2c}\int_{x - ct}^{x + ct} (g + af)\,dy\bigr)$입니다.
:::

:::check[$a > 0$, $b = 0$이고 $u$가 $x$에 무관하면 해는 무엇입니까? 시간이 지나면 어떻게 됩니까?]
$u'' + au' = 0$이므로 $u(t) = \alpha + \beta e^{-at}$입니다. 시간이 지나면 $0$이 아니라 상수 $\alpha$로 갑니다. 이 항목의 에너지의 감소는 초깃값이 어떤 공 밖에서 $0$인 경우의 말이므로 이 해에는 쓰지 않습니다.
:::
