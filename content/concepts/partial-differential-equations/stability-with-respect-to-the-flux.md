---
title: 유량에 대한 안정성
title_en: Stability with Respect to the Flux
aliases: [유량함수에 대한 연속성, stability with respect to the flux, flux perturbation]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35B35"]
level: grad
summary: 유량함수를 조금 바꾸면 엔트로피 해가 얼마나 달라지는지를 적분으로 어림한다. 차이는 초깃값의 차이에, 시각과 두 유량함수의 차의 립시츠 상수와 초깃값의 전변동을 곱한 것을 더한 값을 넘지 않는다. 유량함수를 꺾은선으로 바꾸어 푼 해의 오차를 여기서 얻는다.
requires: [integrable-functions-continuous-in-time, entropy-solution, kruzkov-doubling-of-variables, l1-contraction-for-entropy-solutions, bounds-for-entropy-solutions, total-variation-on-the-line, lipschitz-continuity, integral-on-an-open-set, wave-interactions, front-tracking]
proof: full
sources:
  - ref: venkatesh-front-tracking
    loc: "3.2 절과 Theorem 3.3 (p.14–16)"
    checked: original
    note: "출처는 꺾은선 유량함수의 해에서 극한으로 가면서 전변동의 상한과 콤팩트성을 쓴다. 이 항목은 두 유량함수의 해의 거리를 직접 어림한다. 진술의 틀은 변수 겹치기에서 흔히 쓰는 것이고, 증명은 앞 항목들을 이어 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 양의 실수이거나 $\infty$이고 $E_T$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. 국소 립시츠와 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이고, 립시츠 상수는 [[lipschitz-continuity|립시츠 연속]]의 것이며, 전변동 $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다. $F, G : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고, $u$는 초깃값이 $f$인 $E_T$ 위의 $F$의 엔트로피 해, $v$는 초깃값이 $g$인 $E_T$ 위의 $G$의 엔트로피 해이다. $u$와 $v$의 값은 모두 닫힌구간 $[\alpha, \beta]$에 든다. $[\alpha, \beta]$에서의 $F$의 립시츠 상수를 $\Lambda$, $F - G$의 립시츠 상수를 $\ell$이라 한다.

1. (**두 유량함수의 비교**) $\operatorname{TV}(g) < \infty$이면, $a \le b$이고 $0 \le t < T$일 때
   $$
   \begin{aligned}
   &\int_a^b |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{a - \Lambda t}^{b + \Lambda t} |f(x) - g(x)|\,dx \\
   &\qquad + t\,\ell\,\operatorname{TV}(g)
   \end{aligned}
   $$
   이다. $|u - v|$와 $|f - g|$를 $(u - v)^+$와 $(f - g)^+$로 바꾼 것도, $(v - u)^+$와 $(g - f)^+$로 바꾼 것도 성립한다.
2. (유량함수의 열) $\operatorname{TV}(f) < \infty$이고, 모든 자연수 $m$에서 $F_m : \mathbb{R} \to \mathbb{R}$가 국소 립시츠이며 $u_m$이 초깃값이 $f$인 $E_T$ 위의 $F_m$의 엔트로피 해이고 값이 모두 $[\alpha, \beta]$에 든다고 하자. $\ell_m$이 $[\alpha, \beta]$에서의 $F_m - F$의 립시츠 상수이면, $0 \le t < T$일 때 $u_m(\cdot, t) - u(\cdot, t)$는 $\mathbb{R}$에서 절대적분가능하고
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_m(x, t) - u(x, t)|\,dx \\
   &\quad \le t\,\ell_m\operatorname{TV}(f)
   \end{aligned}
   $$
   이다. 따라서 $\ell_m \to 0$이면 모든 $0 < T' < T$에서 왼쪽은 $0 \le t \le T'$에 고르게 $0$으로 간다.
:::

:::english
$T$ is a positive real number or $\infty$, and $E_T$ is that of the item on bounded functions continuous in time. Locally Lipschitz functions and entropy solutions are those of the item on entropy pairs and entropy solutions, Lipschitz constants are those of the item on Lipschitz continuity, and the total variation $\operatorname{TV}$ is that of the item on the total variation of a function. $F, G : \mathbb{R} \to \mathbb{R}$ are locally Lipschitz, $u$ is an entropy solution of $F$ on $E_T$ with initial value $f$, and $v$ is an entropy solution of $G$ on $E_T$ with initial value $g$. All values of $u$ and $v$ lie in the closed interval $[\alpha, \beta]$. On $[\alpha, \beta]$, $\Lambda$ is a Lipschitz constant of $F$ and $\ell$ one of $F - G$.

1. (**Comparison of two flux functions**) If $\operatorname{TV}(g) < \infty$, then for $a \le b$ and $0 \le t < T$
   $$
   \begin{aligned}
   &\int_a^b |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{a - \Lambda t}^{b + \Lambda t} |f(x) - g(x)|\,dx \\
   &\qquad + t\,\ell\,\operatorname{TV}(g).
   \end{aligned}
   $$
   The same holds with $|u - v|$ and $|f - g|$ replaced by $(u - v)^+$ and $(f - g)^+$, and also by $(v - u)^+$ and $(g - f)^+$.
2. (Sequences of flux functions) Let $\operatorname{TV}(f) < \infty$, and for every natural number $m$ let $F_m : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz and let $u_m$ be an entropy solution of $F_m$ on $E_T$ with initial value $f$ and with all values in $[\alpha, \beta]$. If $\ell_m$ is a Lipschitz constant of $F_m - F$ on $[\alpha, \beta]$, then for $0 \le t < T$ the function $u_m(\cdot, t) - u(\cdot, t)$ is absolutely integrable on $\mathbb{R}$ and
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_m(x, t) - u(x, t)|\,dx \\
   &\quad \le t\,\ell_m\operatorname{TV}(f).
   \end{aligned}
   $$
   Hence if $\ell_m \to 0$, then for every $0 < T' < T$ the left side tends to $0$ uniformly in $0 \le t \le T'$.
:::

## 직관

높이가 $w$인 도약 하나가 두 유량함수에서 저마다의 빠르기로 움직인다고 합시다. 빠르기의 차이는 현의 기울기의 차이이므로 $\ell$ 이하이고, 시각 $t$에는 두 도약의 자리가 $\ell t$까지 벌어집니다. 그 사이의 넓이는 $\ell tw$입니다. 도약마다 이만큼씩 어긋나므로 모두 더하면 $t\ell$에 높이의 합, 곧 전변동을 곱한 것이 됩니다.

차이를 재는 것이 $F - G$의 크기가 아니라 립시츠 상수인 까닭도 여기서 보입니다. 유량함수에 상수를 더해도 해는 그대로이고, 해를 움직이는 것은 기울기입니다.

## 증명

:::idea
두 해의 차 $w = |u - v|$는 변수 겹치기의 부등식을 작은 오차와 함께 만족한다. 그 오차가 전변동으로 눌리므로, 오차를 허용한 원뿔에서의 어림에 넣는다.
:::

:::proof
**(1).** $V = \operatorname{TV}(g)$로 둔다. $v$는 $G$의 엔트로피 해이고 초깃값의 전변동이 유한하므로, [[bounds-for-entropy-solutions|엔트로피 해의 최대 원리와 변동]]의 (3)의 (ii)에 의해 모든 $t \in (0, T)$, $h > 0$, $R > 0$에서
$$
\begin{aligned}
&\int_{-R}^{R} |v(x + h, t) \\
&\qquad - v(x, t)|\,dx \le Vh
\end{aligned}
$$
이다. 따라서 [[kruzkov-doubling-of-variables|크루시코프의 변수 겹치기]]의 (3)에 의해, $w = |u - v|$와 $z = q_F(u, v)$는 $0 \le \psi$인 모든 $\psi \in C_c^1(G_T)$에서
$$
\begin{aligned}
&\int_{G_T} (w\,\partial_2\psi + z\,\partial_1\psi) \\
&\quad \ge -\ell V\int_0^T \sup_{x \in \mathbb{R}} \psi(x, t)\,dt
\end{aligned}
$$
를 만족한다. $w$와 $z$는 $u$, $v$의 연속함수이므로 시각에 이어지는 유계함수의 (1)에 의해 $\mathfrak{B}_T$의 원소이고, $w \ge 0$이며 $|z| \le \Lambda w$이다. [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (7)을 $\Lambda_0 = \Lambda$, $C = \ell V$, $t_0 = 0$, $t_1 = t$로 쓰면 첫 부등식이 나온다.

$w = (u - v)^+$, $z = q_F^+(u, v)$일 때와 $w = (v - u)^+$, $z = q_F^+(v, u)$일 때에도 변수 겹치기의 (3)이 같은 오른쪽을 주고 $|z| \le \Lambda w$이므로 같은 논법이 통한다.

**(2).** (1)에서 $u$ 자리에 $u_m$, $F$ 자리에 $F_m$을, $v$와 $G$ 자리에 $u$와 $F$를 넣는다. 두 초깃값이 같으므로 모든 $R > 0$에서
$$
\begin{aligned}
&\int_{-R}^{R} |u_m(x, t) - u(x, t)|\,dx \\
&\quad \le t\,\ell_m\operatorname{TV}(f)
\end{aligned}
$$
이다. 오른쪽은 $R$에 따르지 않으므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (3)의 (i)에 의해 $u_m(\cdot, t) - u(\cdot, t)$는 절대적분가능하고 $\mathbb{R}$ 위의 적분도 같은 수 이하이다. $0 \le t \le T'$이면 오른쪽은 $T'\ell_m\operatorname{TV}(f)$ 이하이다.
:::

## 예시와 반례

:::example[두 수송방정식에서는 등호가 성립한다]
$F(s) = cs$, $G(s) = c's$이고 $c > c'$이며, $f = g$가 $x < 0$에서 $1$, $x \ge 0$에서 $0$이라 합시다. 두 해는 $f(x - ct)$와 $f(x - c't)$입니다. 둘은 $c't \le x < ct$에서만 다르고 거기서 차가 $1$이므로 $\int_{\mathbb{R}} |u - v|(x, t)\,dx = (c - c')t$입니다. $\ell = c - c'$이고 $\operatorname{TV}(g) = 1$이므로 (1)의 오른쪽도 $(c - c')t$입니다.
:::

:::example[버거스 방정식을 꺾은선으로 바꾼 오차]
$F(s) = \frac{1}{2}s^2$이고, $n$이 자연수이며 $F_n$이 $0, \frac{1}{n}, \dots, 1$에서 $F$와 같은 꺾은선이라 합시다. $[0, 1]$의 밖에서는 두 함수가 같다고 둡니다. 한 칸에서 $F_n$의 기울기는 그 칸의 가운데에서의 $F'$의 값이므로 $[0, 1]$에서 $F_n - F$의 기울기는 절댓값이 $\frac{1}{2n}$ 이하입니다. 초깃값이 $0 \le x < 1$에서 $1$, 나머지에서 $0$이면 전변동은 $2$이고, (2)에 의해 시각 $t$의 오차는 $\frac{t}{n}$ 이하입니다.

$n = 2$, $t = 4$에서 견주어 봅시다. [[wave-interactions|파의 만남을 따라가는 방법]]의 (다)에 의해 버거스 방정식의 해는 $0 \le x < 2\sqrt{2}$에서 $\frac{x}{4}$입니다. [[front-tracking|파면 추적]]으로 얻는 $F_2$의 해는 $1 \le x < 3$에서 $\frac{1}{2}$입니다. 차의 적분은
$$
\begin{aligned}
&\int_0^1 \frac{x}{4}\,dx \\
&\ + \int_1^{2\sqrt{2}} \Bigl|\frac{x}{4} - \frac{1}{2}\Bigr|\,dx \\
&\ + \frac{3 - 2\sqrt{2}}{2} \\
&= \frac{13}{4} - 2\sqrt{2} \approx 0.42
\end{aligned}
$$
이고, 어림은 $\frac{4}{2} = 2$입니다.
:::

:::counterexample[전변동을 빼고 유량함수의 차이만으로 누를 수는 없다]
$n$이 자연수이고 $f = g$에서 $f(x) = \sin(nx)$라 합시다. $F(s) = \frac{\pi}{n}s$이고 $G = 0$이면 $v(x, t) = \sin(nx)$이고 $u(x, 1) = \sin(nx - \pi) = -\sin(nx)$입니다. 따라서
$$
\begin{aligned}
&\int_{-\pi}^{\pi} |u(x, 1) - v(x, 1)|\,dx \\
&= 2\int_{-\pi}^{\pi} |\sin(nx)|\,dx = 8
\end{aligned}
$$
입니다. $\ell = \frac{\pi}{n}$은 $n$을 키우면 $0$으로 가지만 차이는 줄지 않습니다. 이 초깃값은 전변동이 무한합니다.
:::

## 확인 질문

:::check[$f$와 $g$ 가운데 $f$의 전변동만 유한하면 (1)을 어떻게 쓸 수 있는가?]
$u$와 $v$의 구실을 바꿉니다. 그러면 오른쪽은 $\int_{a - \Lambda't}^{b + \Lambda't} |f - g| + t\,\ell\operatorname{TV}(f)$가 되고, $\Lambda'$은 $[\alpha, \beta]$에서의 $G$의 립시츠 상수입니다. $F$의 것을 그대로 쓸 수는 없지만 $\Lambda' = \Lambda + \ell$로 잡으면 됩니다.
:::

:::check[$F$와 $G$가 $[\alpha, \beta]$에서 상수만큼만 다르면 (1)은 무엇을 말하는가?]
$\ell = 0$으로 잡을 수 있으므로 두 해의 차이는 초깃값의 차이만으로 눌립니다. $f = g$이면 두 해는 거의 같습니다. 유량함수에 상수를 더해도 해가 바뀌지 않는다는 것과 맞습니다.
:::
