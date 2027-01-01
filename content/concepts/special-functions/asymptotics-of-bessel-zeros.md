---
title: 베셀 함수의 영점의 점근 공식
title_en: Asymptotics of the Zeros of Bessel Functions
aliases: [큰 번호의 베셀 영점, 맥마흔 전개, "asymptotic formula for Bessel zeros", "McMahon's expansion"]
kind: theorem
field: special-functions
msc: ["33C10", "34C10", "41A60"]
level: undergrad
summary: "차수 ν 가 −1 보다 크면 베셀 함수의 n 번째 양의 영점은 n 이 커질 때 (n + ν/2 − 1/4)π 에 다가간다. 번호가 하나도 밀리지 않는다는 것까지 증명하고, 1/n 크기의 다음 항과 영점에서의 도함수의 크기를 구한다. 차수가 −1 이하이면 번호가 정수만큼 밀린다."
requires: [bessel-function, zeros-of-bessel-functions, definition-of-pi, square-root-exists, derivative, limit-of-sequence, bessel-function-asymptotics, derivatives-of-cosine-and-sine, trigonometric-values-and-pi-estimates, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, interlacing-of-bessel-zeros, bessel-differential-equation, sturm-comparison-theorem, bessel-recurrence-relations, intermediate-value-theorem, derivative-and-monotonicity]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "5.5절 Oscillation theory, Problem 5.31 (p.175)"
    checked: original
    note: "베셀 방정식의 해의 점근식을 둘째 항까지 적는 연습문제이다. 이 항목은 그 식에서 위상을 정한 것(베셀 함수의 점근 전개)을 영점에 넣어 (1)과 (3)을 얻는다. 영점의 번호를 맞추는 논법은 이 항목에서 스투름 비교와 영점의 엇갈림으로 따로 적는다."
  - ref: langowski-nowak-bessel-zeros
    loc: "1절 Introduction (p.1); 2.2절 Facts and formulas concerning the Bessel functions (p.2)"
    checked: original
    note: "ν > −1 에서 양의 영점을 작은 것부터 세는 번호의 정의이다. 출처는 차수를 위 첨자로 적는다. 이 항목의 (2)의 첫 문장과 (3), (4)의 범위와 번호가 이것과 같다. p.1 은 차수가 −1/2 과 1/2 일 때의 영점 π(n − 1/2) 과 πn 을 적는데, 두 차수에서는 (3)의 어림이 등식이 된다. (2)의 증명은 차수 1/2 의 것을 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$는 [[bessel-function|베셀 함수]], 그 $n$번째 양의 영점 $j_{\nu,n}$은 [[zeros-of-bessel-functions|베셀 함수의 영점]]의 것이다. $\pi$는 [[definition-of-pi|원주율]], 제곱근은 [[square-root-exists]], 도함수는 [[derivative]], 수열의 수렴은 [[limit-of-sequence]]의 것이다. $\nu$는 실수, $n$은 자연수이고
$$
\beta_{\nu,n} = \Bigl(n + \frac{\nu}{2} - \frac14\Bigr)\pi
$$
로 둔다. $\nu > -1$이면 $\beta_{\nu,n} > 0$이다. 다음이 성립한다.

1. (모든 실수 차수) 정수 $m$이 정확히 하나 있어, $n$번째 항이 $j_{\nu,n} - \beta_{\nu,n}$인 수열이 $m\pi$로 수렴한다.
2. (**번호가 맞는다**) $\nu > -1$이면 (1)의 $m$은 $0$이다. 곧 $n$이 커질 때
   $$
   j_{\nu,n} - \Bigl(n + \frac{\nu}{2} - \frac14\Bigr)\pi
   $$
   는 $0$으로 수렴한다. $\nu = -p$이고 $p$가 자연수이면 (1)의 $m$은 $p$이다.
3. (**다음 항**) $\nu > -1$이면 실수 $C$가 있어 모든 자연수 $n$에서
   $$
   \Bigl| j_{\nu,n} - \beta_{\nu,n} + \frac{4\nu^2 - 1}{8\beta_{\nu,n}} \Bigr| \le \frac{C}{n^2}
   $$
   이다.
4. (영점에서의 값) $\nu > -1$이면 $n$이 커질 때
   $$
   (-1)^{n-1}\sqrt{j_{\nu,n}}\,\operatorname{J}_{\nu+1}(j_{\nu,n})
   $$
   은 $\sqrt{\frac{2}{\pi}}$로 수렴한다. $\operatorname{J}_\nu'(j_{\nu,n}) = -\operatorname{J}_{\nu+1}(j_{\nu,n})$이므로 영점에서의 기울기의 크기도 이것으로 정해진다.

(3)의 $C$는 $\nu$로 정해진다. $\nu$와 상관없는 $C$가 있다고는 말하지 않는다. 정수가 아닌 $\nu < -1$에서는 (1)의 $m$의 값을 적지 않는다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$ and their $n$th positive zeros $j_{\nu,n}$ are those of their entries. The number $\pi$, square roots, derivatives and convergence of sequences are those of their entries. Let $\nu$ be a real number, $n$ a natural number, and put
$$
\beta_{\nu,n} = \Bigl(n + \frac{\nu}{2} - \frac14\Bigr)\pi .
$$
If $\nu > -1$, then $\beta_{\nu,n} > 0$. The following hold.

1. (All real orders) There is exactly one integer $m$ such that the sequence with $n$th term $j_{\nu,n} - \beta_{\nu,n}$ converges to $m\pi$.
2. (**The numbering matches**) If $\nu > -1$, then the $m$ in (1) is $0$. That is, as $n$ grows
   $$
   j_{\nu,n} - \Bigl(n + \frac{\nu}{2} - \frac14\Bigr)\pi
   $$
   converges to $0$. If $\nu = -p$ with $p$ a natural number, then the $m$ in (1) is $p$.
3. (**The next term**) If $\nu > -1$, there is a real number $C$ such that for every natural number $n$
   $$
   \Bigl| j_{\nu,n} - \beta_{\nu,n} + \frac{4\nu^2 - 1}{8\beta_{\nu,n}} \Bigr| \le \frac{C}{n^2} .
   $$
4. (Values at the zeros) If $\nu > -1$, then as $n$ grows
   $$
   (-1)^{n-1}\sqrt{j_{\nu,n}}\,\operatorname{J}_{\nu+1}(j_{\nu,n})
   $$
   converges to $\sqrt{\frac{2}{\pi}}$. Since $\operatorname{J}_\nu'(j_{\nu,n}) = -\operatorname{J}_{\nu+1}(j_{\nu,n})$, this also determines the size of the slope at the zeros.

The $C$ in (3) is determined by $\nu$. It is not claimed that $C$ can be chosen independently of $\nu$. For $\nu < -1$ not an integer, the value of $m$ in (1) is not stated.
:::

## 직관

$x$가 크면 $\operatorname{J}_\nu(x)$는 $\cos\bigl(x - \frac{\nu\pi}{2} - \frac{\pi}{4}\bigr)$에 작은 수를 곱한 것과 거의 같으므로, 영점은 코사인의 영점 가까이에 있습니다. 코사인의 영점은 간격이 $\pi$이고, 그것을 풀면 $\bigl(\text{정수} + \frac{\nu}{2} - \frac14\bigr)\pi$입니다.

여기까지로는 이 정수가 $n$인지 알 수 없습니다. 점근 공식은 $x$가 클 때의 말이라서, $0$과 그 먼 곳 사이에 영점이 몇 개 있었는지는 말해 주지 않습니다. 번호를 맞추려면 첫 영점에서 먼 곳까지 하나도 빠뜨리지 않고 세어야 합니다. $|\nu| < \frac12$에서는 간격이 늘 $\pi$보다 작고 첫 영점이 $\pi$를 넘지 않는다는 것에서 위로 밀릴 수 없음을 알고, 차수를 $1$ 올린 쪽에서는 간격이 늘 $\pi$보다 크다는 것에서 아래로 밀릴 수 없음을 압니다. 영점이 번갈아 놓이므로 두 차수의 밀린 수는 같고, 그래서 둘 다 $0$입니다.

(3)의 항은 베셀 함수의 점근 전개의 둘째 항이 영점을 옮기는 양입니다. $\nu > -1$일 때 $|\nu| > \frac12$이면 참된 영점이 $\beta_{\nu,n}$보다 조금 왼쪽에, $|\nu| < \frac12$이면 조금 오른쪽에 옵니다($n$이 충분히 클 때). $|\nu| = \frac12$이면 옮기는 양이 없고 실제로도 $j_{\nu,n} = \beta_{\nu,n}$입니다.

## 증명

:::idea
점근 공식에서 $j_{\nu,n}$이 코사인의 영점 가까이에 있다는 것과, 이웃한 영점의 간격이 $\pi$로 간다는 것에서 (1)을 얻는다. $m = 0$은 $|\nu| < \frac12$인 차수와 그보다 $1$ 큰 차수를 양쪽에서 견주어 얻는다.
:::

:::hint
$|\nu| < \frac12$이면 $v(x) = \sqrt{x}\,\operatorname{J}_\nu(x)$는 계수가 $1$보다 큰 방정식 $v'' + Q(x)v = 0$의 해이다. 길이가 $\pi$인 구간마다 영점이 있다.
:::

:::hint
$\nu > -1$이면 $j_{\nu,n} < j_{\nu+1,n} < j_{\nu,n+1}$이다. 두 차수의 $m$은 얼마나 다를 수 있는가?
:::

:::proof
$\omega_\nu(x) = x - \frac{\nu\pi}{2} - \frac{\pi}{4}$는 [[bessel-function-asymptotics|베셀 함수의 점근 전개]]의 것이고, $j_n = j_{\nu,n}$, $\beta_n = \beta_{\nu,n}$으로 줄여 쓴다. 베셀 함수의 영점의 (1)의 (iii)에 의해 $(j_n)$은 $\infty$로 발산하고, 그 항목의 (3)의 (iv)에 의해 $j_{n+1} - j_n$은 $\pi$로 수렴한다.

**1의 증명.** 베셀 함수의 점근 전개의 (1)에 $x = j_n$을 넣고 $\sqrt{\frac{\pi x}{2}}$를 곱하면, 실수 $C_1$이 있어 $j_n \ge 1$인 모든 $n$에서 $|\cos\omega_\nu(j_n)| \le \frac{C_1}{j_n}$이다. 정수 $q_n$을 $\delta_n = \omega_\nu(j_n) - \bigl(q_n - \frac12\bigr)\pi$가 $-\frac{\pi}{2} < \delta_n \le \frac{\pi}{2}$이도록 잡는다. 이때
$$
\cos\omega_\nu(j_n) = (-1)^{q_n}\sin\delta_n
$$
이다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), (2)). $0 \le y \le \frac{\pi}{2}$이면 $y^2 < \bigl(\frac85\bigr)^2 < 3$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)) $\sin y \ge y - \frac{y^3}{6} \ge \frac{y}{2}$이다([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (iii)). 따라서
$$
|\delta_n| \le 2|\sin\delta_n| \le \frac{2C_1}{j_n}
$$
이고 $(\delta_n)$은 $0$으로 수렴한다. $j_{n+1} - j_n = (q_{n+1} - q_n)\pi + \delta_{n+1} - \delta_n$이 $\pi$로 수렴하므로 정수 $q_{n+1} - q_n$은 $1$로 수렴하고, 충분히 큰 모든 $n$에서 $1$이다. 그러므로 정수 $m$이 있어 충분히 큰 모든 $n$에서 $q_n = n + m$이고
$$
\begin{aligned}
j_n &= \Bigl(n + m - \frac12\Bigr)\pi \\
&\quad + \frac{\nu\pi}{2} + \frac{\pi}{4} + \delta_n \\
&= \beta_n + m\pi + \delta_n
\end{aligned}
$$
이다. 이것이 (1)이고, 극한은 하나이므로 $m$도 하나이다. 이 $m$을 $m(\nu)$로 쓴다.

**2의 증명.** *이웃한 차수.* $\nu > -1$이면 [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]의 (2)에 의해 $0 < j_{\nu+1,n} - j_{\nu,n} < j_{\nu,n+1} - j_{\nu,n}$이다. 가운데는 $\bigl(m(\nu + 1) - m(\nu) + \frac12\bigr)\pi$로, 오른쪽은 $\pi$로 수렴하므로 $0 \le m(\nu + 1) - m(\nu) + \frac12 \le 1$이고, 정수인 $m(\nu + 1) - m(\nu)$는 $0$이다. $-1$보다 큰 실수는 모두 $-\frac12 < \nu \le \frac12$인 $\nu$와 정수만큼 다르고, 둘 가운데 작은 것부터 $1$씩 올라가는 차수는 모두 $-1$보다 크다. 그러므로 이 범위의 $\nu$에서 $m(\nu) = 0$을 보이면 된다.

*$\nu = \frac12$.* 베셀 함수의 영점의 (3)의 (ii)에 의해 $j_{1/2,n} = n\pi = \beta_{1/2,n}$이므로 $m\bigl(\frac12\bigr) = 0$이다.

*$-\frac12 < \nu < \frac12$, 위쪽.* [[bessel-differential-equation|베셀 방정식]]의 (4)에 의해 $v(x) = \sqrt{x}\,\operatorname{J}_\nu(x)$는 $(0, \infty)$ 위에서 $v'' + Q(x)v = 0$, $Q(x) = 1 + \frac{1/4 - \nu^2}{x^2} > 1$의 해이다. [[sturm-comparison-theorem|스투름 비교 정리]]의 (4)의 (i)에서 그 항목의 $m$을 $1$로 두면 모든 $p > 0$에서 $v$는 $[p, p + \pi]$에 영점을 가지므로 $j_{\nu,1} \le p + \pi$이고, 따라서 $j_{\nu,1} \le \pi$이다. 베셀 함수의 영점의 (3)의 (i)에 의해 이웃한 영점의 간격은 $\pi$보다 작으므로 모든 $n$에서 $j_{\nu,n} \le n\pi$이다. $j_{\nu,n} - n\pi$의 극한은 $\bigl(m(\nu) + \frac{\nu}{2} - \frac14\bigr)\pi$이므로 이것은 $0$ 이하이고, $\frac{\nu}{2} - \frac14 > -\frac12$이므로 $m(\nu) < \frac12$, 곧 $m(\nu) \le 0$이다.

*$-\frac12 < \nu < \frac12$, 아래쪽.* 차수 $\nu + 1$은 $\frac12$보다 크므로 베셀 함수의 영점의 (3)의 (iii)에 의해 그 이웃한 영점의 간격은 $\pi$보다 크고, 그 항목의 (2)의 (i)에 의해 $j_{\nu+1,1} > 2\sqrt{\nu + 2} > 2\sqrt{\tfrac32} > \frac{12}{5}$이다. 그러므로 모든 $n$에서
$$
\begin{aligned}
j_{\nu+1,n} - n\pi &\ge j_{\nu+1,1} - \pi \\
&> \frac{12}{5} - \frac{16}{5} = -\frac45
\end{aligned}
$$
이다. 왼쪽의 극한은 $\bigl(m(\nu + 1) + \frac{\nu}{2} + \frac14\bigr)\pi$이고 $\frac{\nu}{2} + \frac14 < \frac12$이므로 $\bigl(m(\nu + 1) + \frac12\bigr)\pi > -\frac45$이다. $\pi > 3$이므로 $m(\nu + 1) + \frac12 > -\frac{4}{15}$이고, 정수 $m(\nu + 1)$은 $0$ 이상이다. 앞에서 보인 것에 의해 $m(\nu) = m(\nu + 1) \ge 0$이다. 따라서 $m(\nu) = 0$이다.

*음의 정수.* $p$가 자연수이면 베셀 함수의 영점의 (1)의 (iv)에 의해 $j_{-p,n} = j_{p,n}$이고 $\beta_{p,n} - \beta_{-p,n} = p\pi$이다. $m(p) = 0$이므로 $m(-p) = p$이다.

**3의 증명.** $\nu > -1$이라 하고 $a = \frac{4\nu^2 - 1}{8}$로 두자. (2)에 의해 충분히 큰 $n$에서 $q_n = n$이고 $j_n = \beta_n + \delta_n$이다. 이때 $\cos\omega_\nu(j_n) = (-1)^n\sin\delta_n$이고 $\sin\omega_\nu(j_n) = (-1)^{n-1}\cos\delta_n$이므로, 베셀 함수의 점근 전개의 (3)에서 $N = 1$, $x = j_n$으로 두면 실수 $C_2$가 있어
$$
\Bigl| \sin\delta_n + \frac{a}{j_n}\cos\delta_n \Bigr| \le \frac{C_2}{j_n^2}
$$
이다. 코사인과 사인의 도함수의 (4)에 의해 $|\sin\delta_n - \delta_n| \le \frac{|\delta_n|^3}{6}$이고 $|1 - \cos\delta_n| \le \frac{\delta_n^2}{2}$이며 $|\delta_n| \le \frac{2C_1}{j_n}$이므로, 어떤 실수 $C_3$으로
$$
\Bigl| \delta_n + \frac{a}{j_n} \Bigr| \le \frac{C_3}{j_n^2}
$$
이다. 또 $\bigl|\frac{1}{j_n} - \frac{1}{\beta_n}\bigr| = \frac{|\delta_n|}{j_n\beta_n}$이다. $\beta_n > \bigl(n - \frac34\bigr)\pi \ge \frac{n\pi}{4}$이고 충분히 큰 $n$에서 $j_n \ge \frac{\beta_n}{2}$이므로, 어떤 실수 $C$로 충분히 큰 모든 $n$에서 $\bigl|\delta_n + \frac{a}{\beta_n}\bigr| \le \frac{C}{n^2}$이다. $\delta_n = j_n - \beta_n$이므로 이것이 (3)이다. 나머지 유한 개의 $n$에서는 $C$를 키우면 된다.

**4의 증명.** $\omega_{\nu+1}(x) = \omega_\nu(x) - \frac{\pi}{2}$이므로 $\cos\omega_{\nu+1}(x) = \sin\omega_\nu(x)$이다. 베셀 함수의 점근 전개의 (1)을 차수 $\nu + 1$에 쓰고 $x = j_n$을 넣어 $\sqrt{j_n}$을 곱하면, 실수 $C_4$가 있어 충분히 큰 $n$에서
$$
\begin{aligned}
&\Bigl| \sqrt{j_n}\,\operatorname{J}_{\nu+1}(j_n) \\
&\quad - \sqrt{\frac{2}{\pi}}\,(-1)^{n-1}\cos\delta_n \Bigr| \\
&\quad \le \frac{C_4}{j_n}
\end{aligned}
$$
이다. $(\delta_n)$이 $0$으로 수렴하므로 $\cos\delta_n$은 $1$로 수렴하고 (4)를 얻는다. 도함수의 등식은 베셀 함수의 영점의 엇갈림의 (3)이다.
:::

## 예시와 반례

:::example[$\operatorname{J}_0$의 영점]
$\nu = 0$이면 $\beta_{0,n} = \bigl(n - \frac14\bigr)\pi$이고 (3)의 어림은 $\beta_{0,n} + \frac{1}{8\beta_{0,n}}$입니다.

| $n$ | $\beta_{0,n}$ | 다음 항까지 | $j_{0,n}$ |
|---|---|---|---|
| $1$ | $2.35619$ | $2.40925$ | $2.40483$ |
| $2$ | $5.49779$ | $5.52052$ | $5.52008$ |
| $3$ | $8.63938$ | $8.65385$ | $8.65373$ |
| $4$ | $11.78097$ | $11.79158$ | $11.79153$ |

첫 영점에서도 둘째 어림의 오차는 $0.005$보다 작습니다.
:::

:::example[$x = \tan x$의 해]
$\operatorname{J}_{3/2}$의 양의 영점은 $x = \tan x$의 양의 해입니다([[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)). $\nu = \frac32$이면 $\beta_{\nu,n} = \bigl(n + \frac12\bigr)\pi$이고 $\frac{4\nu^2 - 1}{8} = 1$이므로, $n$번째 해는

$$
\Bigl(n + \frac12\Bigr)\pi - \frac{1}{(n + \frac12)\pi}
$$

에 가깝고 차는 $\frac{1}{n^2}$의 상수배 이하입니다. $n = 1$일 때 이 값은 $4.5002$쯤이고 실제 해는 $4.4934$쯤입니다.
:::

:::counterexample[차수가 $-1$보다 작을 때의 번호]
(2)의 첫 문장에서 $\nu > -1$이라는 가정을 빼면 $\nu = -\frac32$에서 거짓이 됩니다. 베셀 함수의 점화식과 반정수 차수의 (5)에 의해 $\operatorname{J}_{-3/2}(x) = -\sqrt{\frac{2}{\pi x}}\bigl(\sin x + \frac{\cos x}{x}\bigr)$이므로 양의 영점은 $f(x) = x\sin x + \cos x$의 양의 영점입니다. $f'(x) = x\cos x$이므로 $f$는 $\bigl[0, \frac{\pi}{2}\bigr]$에서 순증가하고 $f(0) = 1$이어서 여기에는 영점이 없습니다. 그 뒤로는 $\bigl[(n - \frac12)\pi, (n + \frac12)\pi\bigr]$마다 $f$가 단조이고 두 끝에서 부호가 다르므로, 영점이 정확히 하나 있습니다. 그것이 $j_{-3/2,n}$입니다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4), [[intermediate-value-theorem|사잇값 정리]]). $\beta_{-3/2,n} = (n - 1)\pi$이므로 차는 $\frac{\pi}{2}$와 $\frac{3\pi}{2}$ 사이에 있고, (1)의 $m$은 $1$입니다.
:::

## 확인 질문

:::check[(3)만으로 충분히 큰 $n$에서 $j_{\nu,n+1} - j_{\nu,n}$이 $\pi$보다 큰지 작은지 알 수 있는가?]
알 수 없습니다. (3)에서 간격은 $\pi + \frac{4\nu^2 - 1}{8}\bigl(\frac{1}{\beta_{\nu,n}} - \frac{1}{\beta_{\nu,n+1}}\bigr)$과 $\frac{1}{n^2}$의 상수배 이하만큼 다릅니다. 그런데 괄호 안도 $\frac{\pi}{\beta_{\nu,n}\beta_{\nu,n+1}}$로 $\frac{1}{n^2}$ 크기이므로 오차에 묻힙니다. 간격과 $\pi$의 크기 비교는 [[zeros-of-bessel-functions|베셀 함수의 영점]]의 (3)이 스투름 비교로 따로 보인 것입니다.
:::

:::check[$\nu = 10$일 때 첫 영점을 $\beta_{10,1}$로 어림해도 되는가?]
좋은 어림이 아닙니다. $\beta_{10,1} = 5.75\pi$는 $18.06$쯤이지만 $j_{10,1}$은 $14.48$쯤입니다. (2)와 (3)은 차수를 정해 두고 번호를 키울 때의 말이고, 차수가 크면 번호도 그만큼 커야 어림이 좋아집니다.
:::
