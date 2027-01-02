---
title: 한 변수의 높은 진동수 근사
title_en: High-Frequency Solutions in One Dimension
aliases: [1차원의 기하광학 근사, 변하는 매질 속의 높은 진동수 파동, 전환점과 에어리 함수, one-dimensional WKB approximation, high-frequency asymptotics for a sound-speed profile, turning point]
kind: theorem
field: partial-differential-equations
msc: ["34E20", "34E05", "35J05"]
level: grad
summary: 소리의 속도가 자리마다 다른 한 변수의 매질에서, 파수가 클 때 해가 기하광학의 식에 얼마나 가까운지를 상수가 드러난 부등식으로 증명한다. 어림이 파수의 어느 차수까지 정확한지와 양 끝이 묶인 구간의 공명을 보고, 굴절률이 0 이 되는 점에서는 식이 무너지고 에어리 함수가 대신한다는 것을 본다.
requires: [airy-function, linear-equation-of-order-n, variation-of-parameters, gronwall-inequality, airy-function-asymptotics]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "General First Order Partial Differential Equations 절의 예, characteristics.tex:1346–1397"
    checked: original
    note: "두 변수에서 굴절률이 변하는 헬름홀츠 방정식을 적고 k 가 크다는 말의 뜻을 파장과 렌즈의 크기로 설명한다. 이 항목의 방정식은 그 한 변수의 꼴이고 출처의 n² 이 q 이다. 진술의 상수와 증명은 이 사이트에서 썼다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "4장 식 (26)–(28) pp.79–80, 문제 4.2 pp.87–88"
    checked: original
    note: "일차원 슈뢰딩거 방정식의 WKB 해이다. 식 (27)이 (2)의 어림한 함수와 같은 꼴이다. 반례 '전환점까지 식을 그대로 쓰기'는 전환점에서 식이 성립하지 않는다는 pp.79–80 의 설명과 같은 발상이고, 문제 4.2 의 방정식 y″ + xy = 0 은 (5)의 방정식에서 k = 1 로 두고 x 의 부호를 바꾼 것이다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[40.1] 식 (40.1)–(40.3) p.193"
    checked: original
    note: "같은 꼴을 되비치는 파동을 무시하는 어림으로 얻고, 진폭의 제곱이 연속 방정식을 만족한다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $1$이고 $k > 0$이다. $\alpha < \beta$이고 $q : [\alpha, \beta] \to (0, \infty)$는 두 번 연속미분가능하다. $x$에서 소리의 속도가 $c(x)$이고 기준 속도가 $c_0$인 매질에서는 $q = c_0^2/c^2$이고, 진동하는 압력의 진폭 $y$는
$$
y'' + k^2q(x)y = 0 \qquad (\mathrm{H}_q)
$$
를 만족한다(밀도는 일정하다고 한다). 해는 두 번 연속미분가능한 복소수값 함수에서 찾는다. 다음과 같이 쓴다.
$$
\begin{aligned}
\eta(x) &= q(x)^{-1/4}, \\
\xi(x) &= \int_\alpha^x\sqrt{q(s)}\,ds, \\
T &= \xi(\beta), \\
Q &= \int_\alpha^\beta|\eta(x)\eta''(x)|\,dx
\end{aligned}
$$
$\xi(x)$는 $\alpha$에서 $x$까지 소리가 가는 시간에 $c_0$을 곱한 것이다. 다음이 성립한다.

1. (**가는 시간을 좌표로**) $p : [0, T] \to \mathbb{R}$를 $p(\xi(x)) = -\eta(x)^3\eta''(x)$로 정하면 $p$는 연속이고 $\int_0^T|p| = Q$이다. 두 번 연속미분가능한 $v : [0, T] \to \mathbb{C}$에 대하여 $y(x) = \eta(x)v(\xi(x))$가 $(\mathrm{H}_q)$의 해인 것은 정확히 $[0, T]$에서
   $$
   v'' + k^2v = p\,v
   $$
   일 때이고, $(\mathrm{H}_q)$의 해는 모두 이 꼴이다.
2. (**나아가는 두 파동**) $v_\pm$를 (1)의 방정식의 해로서 $v_\pm(0) = 1$, $v_\pm'(0) = \pm ik$인 것이라 하고 $y_\pm(x) = \eta(x)v_\pm(\xi(x))$라 하자. $[\alpha, \beta]$의 모든 $x$에서
   $$
   \begin{aligned}
   &\bigl|y_\pm(x) - \eta(x)e^{\pm ik\xi(x)}\bigr| \\
   &\quad \le \eta(x)\bigl(e^{Q/k} - 1\bigr)
   \end{aligned}
   $$
   이다. $y_- = \overline{y_+}$이고, $(\mathrm{H}_q)$의 해는 모두 복소수 $A$, $B$에 의해 $Ay_+ + By_-$ 꼴로 꼭 한 가지로 쓰인다.
3. (**차수는 $k^{-1}$이 맞다**) $[\alpha, \beta] = [1, 4]$이고 $q(x) = x^{-2}$, 곧 속도가 $x$에 비례한다고 하자. $\eta(x) = \sqrt{x}$, $\xi(x) = \ln x$, $T = \ln4$, $Q = \frac14\ln4$이고, $k \to \infty$일 때
   $$
   k\,\Bigl|\frac{y_+(x)}{\sqrt{x}} - e^{ik\ln x}\Bigr| \to \frac{\ln x}{8}
   $$
   이다. 따라서 (2)의 오른쪽의 $e^{Q/k} - 1$을 $k^{-1}$보다 빨리 작아지는 것으로 바꿀 수 없다.
4. (**에너지 흐름**) $[\alpha, \beta]$에서 $\operatorname{Im}(\overline{y_+}\,y_+') = k$이고, $e^{Q/k} < 2$이면
   $$
   \begin{aligned}
   &\bigl(2 - e^{Q/k}\bigr)^2 \\
   &\quad \le \sqrt{q(x)}\,|y_+(x)|^2 \le e^{2Q/k}
   \end{aligned}
   $$
   이다.
5. (**전환점**) $q(x) = -x$는 $x < 0$에서 양수이고 $x = 0$에서 $0$이다. $\mathbb{R}$ 위의 함수 $y(x) = \operatorname{Ai}(k^{2/3}x)$([[airy-function|에어리 함수]])는 $y'' - k^2xy = 0$의 해이고, $k$와 $x$에 상관없는 실수 $C$가 있어 $k^{2/3}|x| \ge 2$인 모든 $x < 0$에서
   $$
   \begin{aligned}
   &\Bigl|\sqrt\pi\,k^{1/6}|x|^{1/4}y(x) \\
   &\quad - \sin\Bigl(\frac23k|x|^{3/2} + \frac\pi4\Bigr)\Bigr| \\
   &\qquad \le \frac{C}{k|x|^{3/2}}
   \end{aligned}
   $$
   이다. $y(0) = \operatorname{Ai}(0) > 0$은 $k$와 상관없는 수이고, $x < 0$을 고정하면 $|y(x)|$는 $k^{-1/6}$의 상수배 이하이다. $0 < \delta < 1$일 때 구간 $[-1, -\delta]$에서 $Q = \frac{5}{24}(\delta^{-3/2} - 1)$이다.
6. (**양 끝이 묶인 구간의 공명**) $y(\alpha) = y(\beta) = 0$이고 영함수가 아닌 $(\mathrm{H}_q)$의 해가 있는 $k$를 공명 파수라 하자.
   - (i) $k$가 공명 파수이고 $\varepsilon = e^{Q/k} - 1 < 1$이면 $0$ 이상인 어떤 정수 $m$에 대하여 $|kT - m\pi| \le \frac\pi2\varepsilon$이다.
   - (ii) $m$이 자연수이고 $k_m^- = (m - \frac12)\frac{\pi}{T}$에서 $e^{Q/k_m^-} < 2$이면, $\bigl((m - \frac12)\frac\pi T, (m + \frac12)\frac\pi T\bigr)$에 공명 파수가 있다.
:::

:::english
The space dimension is $1$ and $k > 0$. Let $\alpha < \beta$ and let $q : [\alpha, \beta] \to (0, \infty)$ be twice continuously differentiable. In a medium with sound speed $c(x)$ at $x$ and reference speed $c_0$ we have $q = c_0^2/c^2$, and the amplitude $y$ of a time-harmonic pressure satisfies
$$
y'' + k^2q(x)y = 0 \qquad (\mathrm{H}_q)
$$
(the density is taken to be constant). Solutions are sought among twice continuously differentiable complex-valued functions. Write
$$
\begin{aligned}
\eta(x) &= q(x)^{-1/4}, \\
\xi(x) &= \int_\alpha^x\sqrt{q(s)}\,ds, \\
T &= \xi(\beta), \\
Q &= \int_\alpha^\beta|\eta(x)\eta''(x)|\,dx .
\end{aligned}
$$
$\xi(x)$ is $c_0$ times the travel time of sound from $\alpha$ to $x$. The following hold.

1. (**Travel time as coordinate**) Define $p : [0, T] \to \mathbb{R}$ by $p(\xi(x)) = -\eta(x)^3\eta''(x)$. Then $p$ is continuous and $\int_0^T|p| = Q$. For twice continuously differentiable $v : [0, T] \to \mathbb{C}$ the function $y(x) = \eta(x)v(\xi(x))$ solves $(\mathrm{H}_q)$ if and only if, on $[0, T]$,
   $$
   v'' + k^2v = p\,v ,
   $$
   and every solution of $(\mathrm{H}_q)$ has this form.
2. (**Two travelling waves**) Let $v_\pm$ be the solutions of the equation in (1) with $v_\pm(0) = 1$, $v_\pm'(0) = \pm ik$, and $y_\pm(x) = \eta(x)v_\pm(\xi(x))$. For all $x$ in $[\alpha, \beta]$
   $$
   \begin{aligned}
   &\bigl|y_\pm(x) - \eta(x)e^{\pm ik\xi(x)}\bigr| \\
   &\quad \le \eta(x)\bigl(e^{Q/k} - 1\bigr) .
   \end{aligned}
   $$
   We have $y_- = \overline{y_+}$, and every solution of $(\mathrm{H}_q)$ can be written in exactly one way as $Ay_+ + By_-$ with complex $A$, $B$.
3. (**The order $k^{-1}$ is right**) Let $[\alpha, \beta] = [1, 4]$ and $q(x) = x^{-2}$, so that the speed is proportional to $x$. Then $\eta(x) = \sqrt{x}$, $\xi(x) = \ln x$, $T = \ln4$, $Q = \frac14\ln4$, and as $k \to \infty$
   $$
   k\,\Bigl|\frac{y_+(x)}{\sqrt{x}} - e^{ik\ln x}\Bigr| \to \frac{\ln x}{8} .
   $$
   Hence $e^{Q/k} - 1$ on the right-hand side of (2) cannot be replaced by something that decreases faster than $k^{-1}$.
4. (**Energy flux**) On $[\alpha, \beta]$ we have $\operatorname{Im}(\overline{y_+}\,y_+') = k$, and if $e^{Q/k} < 2$ then
   $$
   \begin{aligned}
   &\bigl(2 - e^{Q/k}\bigr)^2 \\
   &\quad \le \sqrt{q(x)}\,|y_+(x)|^2 \le e^{2Q/k} .
   \end{aligned}
   $$
5. (**Turning point**) $q(x) = -x$ is positive for $x < 0$ and $0$ at $x = 0$. The function $y(x) = \operatorname{Ai}(k^{2/3}x)$ on $\mathbb{R}$ (Airy function) solves $y'' - k^2xy = 0$, and there is a real number $C$, independent of $k$ and $x$, such that for all $x < 0$ with $k^{2/3}|x| \ge 2$
   $$
   \begin{aligned}
   &\Bigl|\sqrt\pi\,k^{1/6}|x|^{1/4}y(x) \\
   &\quad - \sin\Bigl(\frac23k|x|^{3/2} + \frac\pi4\Bigr)\Bigr| \\
   &\qquad \le \frac{C}{k|x|^{3/2}} .
   \end{aligned}
   $$
   $y(0) = \operatorname{Ai}(0) > 0$ does not depend on $k$, while for fixed $x < 0$, $|y(x)|$ is at most a constant times $k^{-1/6}$. For $0 < \delta < 1$, on the interval $[-1, -\delta]$ we have $Q = \frac{5}{24}(\delta^{-3/2} - 1)$.
6. (**Resonances of an interval held at both ends**) Call $k$ a resonant wavenumber if $(\mathrm{H}_q)$ has a solution with $y(\alpha) = y(\beta) = 0$ that is not the zero function.
   - (i) If $k$ is a resonant wavenumber and $\varepsilon = e^{Q/k} - 1 < 1$, then $|kT - m\pi| \le \frac\pi2\varepsilon$ for some integer $m \ge 0$.
   - (ii) If $m$ is a natural number and $e^{Q/k_m^-} < 2$ for $k_m^- = (m - \frac12)\frac{\pi}{T}$, then there is a resonant wavenumber in $\bigl((m - \frac12)\frac\pi T, (m + \frac12)\frac\pi T\bigr)$.
:::

## 직관

깊이에 따라 소리의 속도가 달라지는 바다를 생각합시다. 소리가 느린 곳에서는 물결이 촘촘하고 빠른 곳에서는 성깁니다. 거리 대신 소리가 가는 시간을 눈금으로 삼으면 물결의 간격이 고르게 됩니다. 이것이 좌표 $\xi$입니다.

간격을 고르게 만들어도 진폭은 남습니다. 에너지가 한쪽으로 꾸준히 흐르므로, 소리가 느린 곳에서는 에너지가 더 오래 머물 것 같지만 압력은 오히려 작아집니다. 흐름은 압력의 제곱에 $\sqrt{q}$를 곱한 것이어서 $\sqrt{q}$가 커지면 압력이 $q^{-1/4}$으로 줄어야 하기 때문입니다.

두 가지를 바로잡고 나면 방정식에 남는 것은 $p$뿐입니다. $p$는 매질이 얼마나 급하게 변하는지를 재고, $k$와 상관이 없습니다. 물결이 여러 번 도는 동안 매질이 거의 변하지 않으면 길을 가며 쌓이는 반사를 다 모아도 $Q/k$의 크기를 크게 넘지 않습니다.

$q$가 $0$으로 가는 점에서는 파장이 한없이 길어지므로 "한 파장 동안 매질이 거의 변하지 않는다"는 말이 통하지 않습니다. 식은 진폭이 무한하다고 하지만 실제 해의 크기는 유한합니다. 그 점에서 파동은 되돌아서고, 둘레의 모습은 에어리 함수가 적어 줍니다.

(2)의 부등식은 $k$가 크지 않아도 참입니다. 다만 $Q/k$가 작지 않으면 오른쪽이 커서 말해 주는 것이 없습니다.

## 증명

:::idea
$y = \eta\,v(\xi)$를 넣어 일계 도함수의 항이 없어지는 것을 본다. 남은 방정식을 $p\,v$를 원천으로 보아 적분방정식으로 적고 그론월 부등식을 쓴다. 공명은 해가 사인 함수에 가깝다는 것에서 나온다.
:::

:::hint[1]
$\xi' = \eta^{-2}$이다. $y'$과 $y''$을 $v$, $v'$, $v''$으로 적어 보라.
:::

:::hint[2]
$v_\pm$가 만족하는 적분방정식에서 먼저 $|v_\pm|$의 크기를 눌러라. 그것을 다시 적분에 넣으면 차의 크기가 나온다.
:::

:::hint[3]
(6)의 (ii)에서 $v(0) = 0$, $v'(0) = k$인 해의 $T$에서의 값을 $k$의 함수로 보라. 구간의 두 끝에서 부호가 어떤가?
:::

:::proof
**1의 증명.** $q$는 두 번 연속미분가능하고 양수이므로 $\eta$도 두 번 연속미분가능하고 양수이다. $\xi' = \sqrt q = \eta^{-2} > 0$이므로 $\xi : [\alpha, \beta] \to [0, T]$는 역함수를 갖고, $\xi$와 그 역함수는 두 번 연속미분가능하다. 따라서 $p$는 연속이고
$$
\begin{aligned}
&\int_0^T|p(\tau)|\,d\tau \\
&\quad = \int_\alpha^\beta\eta^3|\eta''|\,\eta^{-2}\,dx = Q
\end{aligned}
$$
이다. $y = \eta\,v(\xi)$이면
$$
y' = \eta'\,v(\xi) + \eta^{-1}v'(\xi)
$$
이고
$$
\begin{aligned}
y'' &= \eta''v(\xi) + \eta'\eta^{-2}v'(\xi) \\
&\quad - \eta^{-2}\eta'v'(\xi) + \eta^{-3}v''(\xi) \\
&= \eta''v(\xi) + \eta^{-3}v''(\xi)
\end{aligned}
$$
이다. $k^2qy = k^2\eta^{-3}v(\xi)$이므로
$$
\begin{aligned}
&\eta^3(y'' + k^2qy) \\
&\quad = v''(\xi) + k^2v(\xi) + \eta^3\eta''v(\xi)
\end{aligned}
$$
이고 첫째 주장이 나온다. 해 $y$가 주어지면 $v(\xi(x)) = y(x)/\eta(x)$로 정한 $v$가 두 번 연속미분가능하므로 해는 모두 이 꼴이다.

**2의 증명.** (있음) $v'' + (k^2 - p)v = 0$은 계수가 연속인 실수 계수의 이계 선형 방정식이므로 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]에 의해 $\mathsf{c}(0) = 1$, $\mathsf{c}'(0) = 0$인 실수값 해 $\mathsf{c}$와 $\mathsf{s}(0) = 0$, $\mathsf{s}'(0) = 1$인 실수값 해 $\mathsf{s}$가 $[0, T]$에 하나씩 있다. 복소수값 해는 실수부와 허수부가 해이므로 $v(0)$과 $v'(0)$으로 하나로 정해진다. 따라서 $v_\pm = \mathsf{c} \pm ik\mathsf{s}$이고 $v_- = \overline{v_+}$, $y_- = \overline{y_+}$이다. 해 $v$가 $Av_+ + Bv_-$인 것은 $A + B = v(0)$, $ik(A - B) = v'(0)$과 같고, 이 두 식의 해 $A$, $B$는 하나이다.

(크기) $v = v_\pm$, $e(\tau) = e^{\pm ik\tau}$라 하자. $v'' + k^2v = pv$를 오른쪽이 $pv$인 방정식으로 보자. 계수가 $k^2$인 동차 방정식의 핵은 $\frac1k\sin k(\tau - s)$이므로 [[variation-of-parameters|매개변수 변환법]]의 (1)의 (iii)을 실수부와 허수부에 쓰면
$$
\begin{aligned}
&v(\tau) = e(\tau) \\
&\quad + \frac1k\int_0^\tau\sin(k(\tau - s))\,p(s)v(s)\,ds
\end{aligned}
$$
이다. 따라서 $|v(\tau)| \le 1 + \int_0^\tau\frac{|p|}{k}|v|$이고, [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $P(\tau) = \frac1k\int_0^\tau|p|$로 쓰면 $|v(\tau)| \le e^{P(\tau)}$이다. 다시 넣으면 $P' = \frac{|p|}{k}$이므로
$$
\begin{aligned}
|v(\tau) - e(\tau)| &\le \int_0^\tau P'e^{P} \\
&= e^{P(\tau)} - 1 \\
&\le e^{Q/k} - 1 \qquad (\mathrm{a})
\end{aligned}
$$
이다. $\tau = \xi(x)$로 두고 $\eta(x)$를 곱한다.

**3의 증명.** $\eta = \sqrt x$, $\eta'' = -\frac14x^{-3/2}$이므로 $\eta\eta'' = -\frac{1}{4x}$이고 $p = \frac14$로 일정하다. $k > \frac12$일 때 $\kappa = \sqrt{k^2 - \frac14}$이라 하면 $v'' + \kappa^2v = 0$이므로
$$
\begin{aligned}
v_+(\tau) &= \cos\kappa\tau + \frac{ik}{\kappa}\sin\kappa\tau \\
&= e^{i\kappa\tau} + i\Bigl(\frac k\kappa - 1\Bigr)\sin\kappa\tau
\end{aligned}
$$
이다. $k - \kappa = \frac{1}{4(k + \kappa)}$이므로 $k(k - \kappa) \to \frac18$이고 $k\bigl(\frac k\kappa - 1\bigr) = \frac{k(k - \kappa)}{\kappa} \to 0$이다. 또
$$
\begin{aligned}
&k\,|e^{i\kappa\tau} - e^{ik\tau}| \\
&\quad = 2k\Bigl|\sin\frac{(k - \kappa)\tau}{2}\Bigr| \to \frac\tau8
\end{aligned}
$$
이다. $\tau = \ln x$로 두면 극한을 얻는다. $x = 4$에서 극한이 $\frac{\ln4}{8} > 0$이므로 마지막 말이 나온다.

**4의 증명.** $y = y_+$라 하면 $q$가 실수값이므로 $(\overline yy')' = |y'|^2 - k^2q|y|^2$의 허수부는 $0$이고 $\operatorname{Im}(\overline yy')$은 상수이다. 1의 $y'$의 식에서
$$
\begin{aligned}
&\overline yy' = \eta\eta'|v_+(\xi)|^2 \\
&\quad + \overline{v_+(\xi)}\,v_+'(\xi)
\end{aligned}
$$
이고 $x = \alpha$에서 허수부는 $\operatorname{Im}(ik) = k$이다. $\sqrt q\,|y|^2 = |v_+(\xi)|^2$이고 (a)에 의해 $2 - e^{Q/k} \le |v_+| \le e^{Q/k}$이다.

**5의 증명.** $\operatorname{Ai}''(z) = z\operatorname{Ai}(z)$이므로 $y''(x) = k^{4/3} \cdot k^{2/3}x\operatorname{Ai}(k^{2/3}x) = k^2xy(x)$이다. $X = k^{2/3}|x|$로 두면 $\frac23X^{3/2} = \frac23k|x|^{3/2}$이고 $X^{1/4} = k^{1/6}|x|^{1/4}$이므로 [[airy-function-asymptotics|에어리 함수의 점근식]]의 (2)가 부등식이다. $x < 0$을 고정하자. $k^{2/3}|x| \ge 2$이면 오른쪽은 $X^{-3/2}$의 상수배이므로 $2^{-3/2}C$ 이하이고, 따라서 $|y(x)|$는 $k^{-1/6}$의 상수배 이하이다. $k^{2/3}|x| < 2$이면 $|y(x)| \le \max_{[-2, 0]}|\operatorname{Ai}|$이고 $k^{-1/6} > (|x|/2)^{1/4}$이므로 역시 그렇다. $\operatorname{Ai}(0) > 0$은 에어리 함수의 (1)이다.

$x < 0$에서 $t = |x|$라 하면 $\eta = t^{-1/4}$, $\eta'' = \frac{5}{16}t^{-9/4}$이므로
$$
\begin{aligned}
Q &= \frac{5}{16}\int_\delta^1t^{-5/2}\,dt \\
&= \frac{5}{24}\bigl(\delta^{-3/2} - 1\bigr)
\end{aligned}
$$
이다.

**6의 증명.** $z_k = k\,\mathsf{s}$라 하자. $z_k$는 $z_k(0) = 0$, $z_k'(0) = k$인 (1)의 방정식의 해이고 $z_k = \frac{1}{2i}(v_+ - v_-)$이므로 (a)에 의해 $[0, T]$에서
$$
|z_k(\tau) - \sin k\tau| \le e^{Q/k} - 1 \qquad (\mathrm{b})
$$
이다. $y(\alpha) = 0$인 해는 $\eta\,z_k(\xi)$의 상수배이므로 $k$가 공명 파수인 것은 정확히 $z_k(T) = 0$일 때이다.

(i) (b)에서 $|\sin kT| \le \varepsilon < 1$이다. $m\pi$가 $kT$에 가장 가까운 $\pi$의 정수배이고 $d = |kT - m\pi|$이면 $0 \le d \le \frac\pi2$이고 $|\sin kT| = \sin d \ge \frac{2d}{\pi}$이다. $kT > 0$이므로 $m \ge 0$으로 잡을 수 있다.

(ii) $\psi(k) = z_k(T)$라 하자. $k_m^\pm = (m \pm \frac12)\frac\pi T$에서 $\sin(k_m^\pm T)$는 $1$과 $-1$이고 부호가 서로 다르다. $e^{Q/k} - 1$은 $k$에 대하여 단조감소이므로 두 끝에서 모두 $1$보다 작고, (b)에 의해 $\psi(k_m^-)$와 $\psi(k_m^+)$의 부호도 서로 다르다. $\psi$가 연속이면 중간값 정리에 의해 그 사이에 $\psi(k) = 0$인 $k$가 있다.

(연속) $k_0 > 0$을 고정하고 $k > 0$에 대하여 $D = \mathsf{s}_k - \mathsf{s}_{k_0}$라 하자. $\mathsf{s}_k$는 $k$에 대한 $\mathsf{s}$이다. $D(0) = D'(0) = 0$이고
$$
D'' + k_0^2D = pD + (k_0^2 - k^2)\mathsf{s}_k
$$
이다. 2의 적분의 식과 $|\mathsf{s}_k| = \frac1k|z_k| \le \frac1ke^{Q/k}$에서
$$
\begin{aligned}
&|D(\tau)| \le \frac{|k_0^2 - k^2|\,T}{k_0k}e^{Q/k} \\
&\qquad + \frac{1}{k_0}\int_0^\tau|p||D|
\end{aligned}
$$
이다. 그론월 부등식의 (1)에 의해 $|D(T)| \le \frac{|k_0^2 - k^2|T}{k_0k}e^{Q/k + Q/k_0}$이고 $k \to k_0$이면 $0$으로 간다. 따라서 $\psi(k) = k\,\mathsf{s}_k(T)$는 연속이다.
:::

## 예시와 반례

:::example[속도가 깊이에 비례하는 층의 공명]
(3)의 층에서 양 끝을 $0$으로 묶으면 공명 파수를 정확히 적을 수 있습니다. $v(0) = v(\ln4) = 0$이므로 $\kappa\ln4 = m\pi$이고
$$
k_m = \sqrt{\Bigl(\frac{m\pi}{\ln4}\Bigr)^2 + \frac14}
$$
입니다. $m = 1$이면 $k_1 \approx 2.3207$이고 식 $kT = m\pi$가 주는 값은 $2.2662$입니다. $m = 5$이면 $11.3419$와 $11.3309$입니다. $|kT - m\pi|$는 $m = 1$에서 약 $0.0756$이고, (6)의 (i)에서 오른쪽의 값은 약 $0.253$입니다.
:::

:::example[가로지르는 데 걸리는 시간만 중요하다]
$q$가 어떻게 변하든 높은 공명 파수는 $T$만으로 거의 정해집니다. (6)의 (i)에서 $m\pi/T$와의 차는 $\frac{\pi}{2T}(e^{Q/k} - 1)$ 이하이고 $k$가 커지면 $0$으로 갑니다. 속도가 어디에서 빠르고 어디에서 느린지는 이 첫째 어림에 나타나지 않습니다. $q$를 좌우로 뒤집은 층은 해도 좌우로 뒤집으면 되므로 공명 파수가 모두 같습니다.
:::

:::counterexample[전환점까지 식을 그대로 쓰기]
(5)에서 $x < 0$의 식의 진폭 $\pi^{-1/2}k^{-1/6}|x|^{-1/4}$은 $x \to 0$일 때 무한히 커집니다. 참인 해는 $x = 0$에서 $\operatorname{Ai}(0) \approx 0.355$입니다. (2)로 어림하려면 $Q/k$가 작아야 하는데 $[-1, -\delta]$에서 $Q$는 $\delta^{-3/2}$의 크기이므로 $\delta$가 $k^{-2/3}$보다 훨씬 커야 합니다. 그 안쪽에서는 (2)가 아무것도 말해 주지 않습니다.
:::

:::counterexample[진폭의 인수를 빼먹기]
위상만 맞추어 $y \approx e^{ik\xi(x)}$로 두면 $k$가 아무리 커도 오차가 줄지 않습니다. (3)의 층에서 $x = 4$이면 $|y_+| \to \eta(4) = 2$인데 $|e^{ik\xi}| = 1$입니다. 이 식은 (4)의 에너지 흐름도 지키지 못합니다.
:::

## 확인 질문

:::check[$q$가 상수이면 (2)의 부등식은 무엇을 말하나요?]
$\eta'' = 0$이므로 $Q = 0$이고 오른쪽이 $0$입니다. $y_\pm = q^{-1/4}e^{\pm ik\sqrt q(x - \alpha)}$가 정확한 해라는 말입니다.
:::

:::check[(5)의 사인 안에 있는 $\frac\pi4$는 어떤 뜻으로 읽을 수 있나요?]
전환점을 벽으로 보고 그 자리에서 $0$이 되는 파동이라면 $\sin\bigl(\frac23k|x|^{3/2}\bigr)$일 것입니다. 실제 파동은 전환점을 조금 넘어 들어갔다가 돌아오므로 그보다 위상이 $\frac\pi4$만큼 앞섭니다.
:::
